import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const viteCli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));

const mobileRegression = String.raw`
import json
import sys
from playwright.sync_api import sync_playwright

origin = sys.argv[1].rstrip('/')

def is_local(url):
    return url.startswith(origin) or url.startswith('data:') or url.startswith('blob:')

def measure(page):
    return page.evaluate("""() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      outsideViewport: [...document.querySelectorAll('body *')]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          const classNames = [...element.classList].join('.');
          return {
            selector: element.tagName.toLowerCase() + (classNames ? '.' + classNames : ''),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          };
        })
        .filter(({ left, right }) => left < -0.5 || right > window.innerWidth + 0.5),
    })""")

results = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)

    for width in (320, 390):
        context = browser.new_context(viewport={"width": width, "height": 844}, device_scale_factor=1)
        page = context.new_page()
        external_responses = []

        page.on('response', lambda response: external_responses.append(response.url) if not is_local(response.url) else None)
        page.route('**/*', lambda route: route.continue_() if is_local(route.request.url) else route.abort())
        page.goto(f'{origin}/procesos', wait_until='domcontentloaded')
        page.wait_for_selector('.fade-in')

        results.append({
            'viewport': width,
            'document': measure(page),
            'externalResponses': external_responses,
        })
        context.close()

    browser.close()

print(json.dumps(results))
`;

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function findOpenPort() {
  const server = createServer();

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: projectRoot,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.once('error', reject);
    child.once('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
        return;
      }
      reject(new Error(`${command} exited with ${code}\n${stdout}\n${stderr}`));
    });
  });
}

function startVite(port) {
  const child = spawn(process.execPath, [viteCli, '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: projectRoot,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';

  child.stdout.on('data', (chunk) => { output += chunk; });
  child.stderr.on('data', (chunk) => { output += chunk; });

  return { child, output: () => output };
}

async function waitForVite(server, origin) {
  const deadline = Date.now() + 20_000;

  while (Date.now() < deadline) {
    if (server.child.exitCode !== null) {
      throw new Error(`Vite exited before becoming ready.\n${server.output()}`);
    }

    try {
      const response = await fetch(`${origin}/procesos`);
      if (response.ok) return;
    } catch {
      // The local server is still starting.
    }

    await wait(100);
  }

  throw new Error(`Timed out waiting for local Vite.\n${server.output()}`);
}

async function stopVite(server) {
  const hasExited = () => server.child.exitCode !== null || server.child.signalCode !== null;
  if (hasExited()) return;

  const exited = once(server.child, 'exit');
  server.child.kill('SIGTERM');
  await Promise.race([exited, wait(1_000)]);

  if (!hasExited()) {
    await run('taskkill', ['/pid', String(server.child.pid), '/t', '/f']);
    await Promise.race([exited, wait(5_000)]);
  }

  assert.equal(hasExited(), true, `Vite did not stop.\n${server.output()}`);
}

test('keeps the procesos document within the 320px and 390px mobile viewports', { timeout: 60_000 }, async (t) => {
  assert.equal(existsSync(viteCli), true, 'the local Vite CLI is required for this browser regression');

  const port = await findOpenPort();
  const origin = `http://127.0.0.1:${port}`;
  const server = startVite(port);

  try {
    await waitForVite(server, origin);
    const { stdout } = await run('python', ['-c', mobileRegression, origin]);
    const results = JSON.parse(stdout);
    const failures = [];

    assert.deepEqual(results.map(({ viewport }) => viewport), [320, 390]);

    for (const result of results) {
      assert.deepEqual(result.externalResponses, [], `unexpected external responses at ${result.viewport}px`);
      if (result.document.scrollWidth !== result.document.innerWidth) {
        failures.push(`${result.viewport}px: scrollWidth ${result.document.scrollWidth}, innerWidth ${result.document.innerWidth}`);
      }
    }

    t.diagnostic(`Playwright procesos mobile evidence: ${JSON.stringify(results)}`);
    assert.deepEqual(failures, [], `procesos document must not horizontally scroll: ${JSON.stringify(results)}`);
  } finally {
    await stopVite(server);
  }
});

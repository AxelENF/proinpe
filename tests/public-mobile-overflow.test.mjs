import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const viteCli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const regression = String.raw`
import json
import sys
from playwright.sync_api import sync_playwright

origin = sys.argv[1].rstrip('/')
routes = ['/nosotros', '/contacto']

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    results = []
    for width in (320, 390):
        context = browser.new_context(viewport={'width': width, 'height': 844})
        page = context.new_page()
        page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) or route.request.url.startswith('data:') else route.abort())
        for route in routes:
            page.goto(f'{origin}{route}', wait_until='domcontentloaded')
            page.wait_for_selector('.fade-in')
            results.append({
                'width': width,
                'route': route,
                'innerWidth': page.evaluate('window.innerWidth'),
                'scrollWidth': page.evaluate('document.documentElement.scrollWidth'),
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

function startVite(port) {
  const child = spawn(process.execPath, [viteCli, '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: projectRoot,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });
  let output = '';
  child.stdout.on('data', (chunk) => { output += chunk; });
  child.stderr.on('data', (chunk) => { output += chunk; });
  return { child, output: () => output };
}

async function waitForVite(server, origin) {
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    if (server.child.exitCode !== null) throw new Error(server.output());
    try {
      if ((await fetch(`${origin}/nosotros`)).ok) return;
    } catch {
      // Vite is still starting.
    }
    await wait(100);
  }
  throw new Error(`Timed out waiting for Vite.\n${server.output()}`);
}

async function stopVite(server) {
  if (server.child.exitCode !== null || server.child.signalCode !== null) return;
  const exited = once(server.child, 'exit');
  server.child.kill('SIGTERM');
  await Promise.race([exited, wait(1_000)]);
  if (server.child.exitCode === null && server.child.signalCode === null) {
    const killer = spawn('taskkill', ['/pid', String(server.child.pid), '/t', '/f'], { windowsHide: true });
    await once(killer, 'close');
    await Promise.race([exited, wait(5_000)]);
  }
  assert.ok(server.child.exitCode !== null || server.child.signalCode !== null, 'Vite did not stop');
}

test('keeps Nosotros and Contacto within compact mobile viewports', { timeout: 60_000 }, async (t) => {
  assert.equal(existsSync(viteCli), true);
  const port = await findOpenPort();
  const origin = `http://127.0.0.1:${port}`;
  const server = startVite(port);

  try {
    await waitForVite(server, origin);
    const child = spawn('python', ['-c', regression, origin], { cwd: projectRoot, windowsHide: true });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    const [code] = await once(child, 'close');
    assert.equal(code, 0, stderr);
    const results = JSON.parse(stdout);
    t.diagnostic(`Playwright public mobile evidence: ${JSON.stringify(results)}`);
    assert.deepEqual(results.filter((item) => item.scrollWidth !== item.innerWidth), []);
  } finally {
    await stopVite(server);
  }
});

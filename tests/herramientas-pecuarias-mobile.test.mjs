import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const page = readFileSync(new URL('../src/pages/HerramientasPecuarias.jsx', import.meta.url), 'utf8');
const dashboard = readFileSync(new URL('../src/components/DashboardProductor.jsx', import.meta.url), 'utf8');
const stylesUrl = new URL('../src/herramientas-pecuarias.css', import.meta.url);
const viteCli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));

const browserRegression = String.raw`
import json
import sys
from playwright.sync_api import sync_playwright

origin = sys.argv[1].rstrip('/')

def is_local(url):
    return url.startswith(origin) or url.startswith('data:') or url.startswith('blob:')

def measure(page):
    return page.evaluate("""() => {
      const toolsTabs = document.querySelector('.tools-tabs');
      const animalSelector = document.querySelector('.animal-selector');
      const heights = (selector) => [...document.querySelectorAll(selector)]
        .map((element) => element.getBoundingClientRect().height);
      const overflowing = [...document.querySelectorAll('body *')]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            selector: element.tagName.toLowerCase() + '.' + [...element.classList].join('.'),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          };
        })
        .filter(({ right }) => right > window.innerWidth + 0.5);

      return {
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        toolTabs: {
          clientWidth: toolsTabs.clientWidth,
          scrollWidth: toolsTabs.scrollWidth,
          overflowX: getComputedStyle(toolsTabs).overflowX,
        },
        toolTabHeights: heights('.tools-tabs [role="tab"]'),
        animalTabHeights: heights('.animal-selector .tab-btn'),
        animalSelector: animalSelector && {
          clientWidth: animalSelector.clientWidth,
          scrollWidth: animalSelector.scrollWidth,
        },
        overflowing,
      };
    }""")

results = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)

    for width in (320, 390):
        context = browser.new_context(viewport={"width": width, "height": 844})
        page = context.new_page()
        external_responses = []

        page.on('response', lambda response: external_responses.append(response.url) if not is_local(response.url) else None)
        page.route('**/*', lambda route: route.continue_() if is_local(route.request.url) else route.abort())
        page.goto(f'{origin}/herramientas', wait_until='domcontentloaded')
        page.wait_for_selector('.tools-page')

        tool_tabs = page.locator('.tools-tabs [role="tab"]')
        animal_tabs = page.locator('.animal-selector .tab-btn')
        assert tool_tabs.count() == 3, tool_tabs.count()
        assert animal_tabs.count() == 3, animal_tabs.count()

        initial = measure(page)
        assert initial['toolTabs']['scrollWidth'] > initial['toolTabs']['clientWidth'], initial
        assert initial['toolTabs']['overflowX'] in ('auto', 'scroll'), initial
        assert all(height >= 44 for height in initial['toolTabHeights']), initial
        assert all(height >= 44 for height in initial['animalTabHeights']), initial
        assert initial['animalSelector']['scrollWidth'] <= initial['animalSelector']['clientWidth'], initial

        selections = []
        for index in range(3):
            tab = tool_tabs.nth(index)
            tab.click()
            page.wait_for_function(
                """index => [...document.querySelectorAll('.tools-tabs [role="tab"]')]
                    [index].getAttribute('aria-selected') === 'true'""",
                arg=index,
            )
            selected = measure(page)
            selections.append({
                'label': tab.inner_text(),
                'metrics': selected,
            })

        assert not external_responses, external_responses
        results.append({
            'viewport': width,
            'initial': initial,
            'selections': selections,
        })
        context.close()

    browser.close()

assert all(
    measurement['scrollWidth'] <= measurement['innerWidth']
    for result in results
    for measurement in [result['initial'], *(selection['metrics'] for selection in result['selections'])]
), results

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

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: projectRoot,
      windowsHide: true,
      ...options,
    });
    let stdout = '';
    let stderr = '';

    child.stdout?.on('data', (chunk) => { stdout += chunk; });
    child.stderr?.on('data', (chunk) => { stderr += chunk; });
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
    if (server.child.exitCode !== null) {
      throw new Error(`Vite exited before becoming ready.\n${server.output()}`);
    }

    try {
      const response = await fetch(`${origin}/herramientas`);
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

test('keeps the scoped source contract for the mobile tools layout', () => {
  assert.equal(existsSync(stylesUrl), true, 'the tools page needs a dedicated scoped stylesheet');

  const styles = readFileSync(stylesUrl, 'utf8');

  assert.match(page, /import '\.\.\/herramientas-pecuarias\.css';/);
  assert.match(page, /className="tools-page fade-in"/);
  assert.match(page, /className="[^"]*tools-shell/);
  assert.match(page, /className="tools-card"/);
  assert.match(dashboard, /className="dashboard-productor tools-dashboard fade-in"/);
  assert.match(dashboard, /className="[^"]*tools-dashboard-grid/);
  assert.match(dashboard, /className="animal-selector"/);
  assert.match(styles, /\.tools-page\s+\.tools-card[^{]*\{[^}]*min-width:\s*0/s);
  assert.match(styles, /\.tools-page\s+\.tools-dashboard-grid\s*>\s*\*[^{]*\{[^}]*min-width:\s*0/s);
  assert.match(styles, /@media\s*\(max-width:\s*600px\)[\s\S]*\.tools-page\s+\.tools-shell[\s\S]*padding-inline/s);
  assert.match(styles, /@media\s*\(max-width:\s*600px\)[\s\S]*\.tools-page\s+\.tools-tabs[\s\S]*overflow-x:\s*auto/s);
  assert.match(styles, /\.tools-page\s+\.tools-tabs\s+\.tab-btn\s*\{[^}]*min-height:\s*44px/s);
  assert.match(styles, /@media\s*\(max-width:\s*600px\)[\s\S]*\.tools-page\s+\.tools-dashboard-grid[\s\S]*grid-template-columns:\s*minmax\(0,\s*1fr\)/s);
});

test('keeps every tools tab interactive and contained at 320px and 390px', { timeout: 60_000 }, async (t) => {
  assert.equal(existsSync(viteCli), true, 'the local Vite CLI is required for this browser regression');

  const port = await findOpenPort();
  const origin = `http://127.0.0.1:${port}`;
  const server = startVite(port);

  try {
    await waitForVite(server, origin);
    const { stdout } = await run('python', ['-c', browserRegression, origin]);
    const result = JSON.parse(stdout);

    assert.equal(result.length, 2);
    assert.deepEqual(result.map(({ viewport }) => viewport), [320, 390]);
    t.diagnostic(`Playwright mobile evidence: ${JSON.stringify(result)}`);
  } finally {
    await stopVite(server);
  }
});

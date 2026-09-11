import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const navbarUrl = new URL('../src/components/Navbar.jsx', import.meta.url);
const stylesUrl = new URL('../src/navbar-mobile.css', import.meta.url);
const viteCli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));

const browserRegression = String.raw`
import json
import sys
from playwright.sync_api import sync_playwright

origin = sys.argv[1].rstrip('/')
results = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)

    for width in (390, 900):
        context = browser.new_context(viewport={"width": width, "height": 844})
        page = context.new_page()
        page.goto(f'{origin}/', wait_until='networkidle')

        toggle = page.get_by_role('button', name='Abrir menú de navegación')
        assert toggle.count() == 1, toggle.count()
        assert toggle.get_attribute('aria-expanded') == 'false'
        assert toggle.get_attribute('aria-controls') == 'mobile-navigation'
        toggle_height = toggle.evaluate('(element) => element.getBoundingClientRect().height')
        assert toggle_height >= 44

        toggle.click()
        openedToggle = page.get_by_role('button', name='Cerrar menú de navegación')
        menu = page.locator('#mobile-navigation')
        links = menu.get_by_role('link')
        assert openedToggle.get_attribute('aria-expanded') == 'true'
        assert menu.count() == 1, menu.count()
        assert links.count() == 7, links.count()

        link_heights = links.evaluate_all('(elements) => elements.map((element) => element.getBoundingClientRect().height)')
        assert all(height >= 44 for height in link_heights), link_heights
        results.append({"viewport": width, "toggleHeight": toggle_height, "linkHeights": link_heights})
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
    const child = spawn(command, args, { cwd: projectRoot, windowsHide: true });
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
      const response = await fetch(`${origin}/`);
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

test('keeps the mobile menu toggle named and linked to its controlled navigation', () => {
  const navbar = readFileSync(navbarUrl, 'utf8');

  assert.match(navbar, /aria-label=\{isMobileMenuOpen \? 'Cerrar menú de navegación' : 'Abrir menú de navegación'\}/);
  assert.match(navbar, /aria-expanded=\{isMobileMenuOpen\}/);
  assert.match(navbar, /aria-controls=\{mobileMenuId\}/);
  assert.match(navbar, /const mobileMenuId = 'mobile-navigation';/);
  assert.match(navbar, /<nav\s+id=\{mobileMenuId\}[\s\S]*className="mobile-menu fade-in"/);
});

test('keeps a scoped 44px touch-target contract for the mobile navigation', () => {
  assert.equal(existsSync(stylesUrl), true, 'Navbar needs its own mobile stylesheet');

  const styles = readFileSync(stylesUrl, 'utf8');
  assert.match(readFileSync(navbarUrl, 'utf8'), /import '\.\.\/navbar-mobile\.css';/);
  assert.match(styles, /@media\s*\(max-width:\s*900px\)[\s\S]*?\.mobile-menu-btn[^{]*\{[^}]*min-height:\s*44px/s);
  assert.match(styles, /@media\s*\(max-width:\s*900px\)[\s\S]*?\.mobile-menu\s+a[^{]*\{[^}]*min-height:\s*(?:4[4-9]|[5-9][0-9])px/s);
});

test('keeps the mobile toggle and every menu link at least 44px high at 390px and 900px', { timeout: 60_000 }, async (t) => {
  assert.equal(existsSync(viteCli), true, 'the local Vite CLI is required for this browser regression');

  const port = await findOpenPort();
  const origin = `http://127.0.0.1:${port}`;
  const server = startVite(port);

  try {
    await waitForVite(server, origin);
    const { stdout } = await run('python', ['-c', browserRegression, origin]);
    const result = JSON.parse(stdout);

    assert.deepEqual(result.map(({ viewport }) => viewport), [390, 900]);
    t.diagnostic(`Playwright mobile evidence: ${JSON.stringify(result)}`);
  } finally {
    await stopVite(server);
  }
});

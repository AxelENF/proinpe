import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const viteCli = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const productos = readFileSync(new URL('../src/pages/ProductosDetalle.jsx', import.meta.url), 'utf8');
const contacto = readFileSync(new URL('../src/pages/ContactoPage.jsx', import.meta.url), 'utf8');
const landing = readFileSync(new URL('../src/pages/LandingPage.jsx', import.meta.url), 'utf8');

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
      if ((await fetch(`${origin}/productos`)).ok) return;
    } catch {
      // Vite is still starting.
    }
    await wait(100);
  }
  throw new Error(`Timed out waiting for Vite.\n${server.output()}`);
}

async function stopVite(server) {
  if (server.child.exitCode !== null || server.child.signalCode !== null) return;
  server.child.kill('SIGTERM');
  await wait(250);
  if (server.child.exitCode === null && server.child.signalCode === null) {
    const killer = spawn('taskkill', ['/pid', String(server.child.pid), '/t', '/f'], { windowsHide: true });
    await new Promise((resolve) => killer.once('close', resolve));
  }
}

const browserProbe = String.raw`
import json
import sys
from playwright.sync_api import sync_playwright

origin = sys.argv[1].rstrip('/')

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    results = []
    for width in (320, 390):
        context = browser.new_context(viewport={'width': width, 'height': 844})
        page = context.new_page()
        page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) or route.request.url.startswith('data:') else route.abort())

        page.goto(f'{origin}/productos', wait_until='domcontentloaded')
        page.wait_for_selector('.productos-page')
        product = page.evaluate('''() => {
          const tabs = document.querySelector('.product-category-tabs');
          const toggle = document.querySelector('.product-detail-toggle');
          const title = document.querySelector('.product-detail-card h3');
          return {
            documentScrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            tabsOverflow: getComputedStyle(tabs).overflowX,
            tabsScrollWidth: tabs.scrollWidth,
            tabsClientWidth: tabs.clientWidth,
            tabMinHeight: Math.min(...[...tabs.querySelectorAll('button')].map((button) => button.getBoundingClientRect().height)),
            toggleMinHeight: toggle?.getBoundingClientRect().height ?? 0,
            cardCount: document.querySelectorAll('.product-detail-card').length,
            titleWidth: title?.getBoundingClientRect().width ?? 0,
          };
        }''')

        page.goto(f'{origin}/contacto', wait_until='domcontentloaded')
        page.wait_for_selector('.contacto-page')
        contact = page.evaluate('''() => ({
          documentScrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          phone: document.querySelector('a[href^="tel:"]')?.getBoundingClientRect().height ?? 0,
          email: document.querySelector('a[href^="mailto:"]')?.getBoundingClientRect().height ?? 0,
          submit: document.querySelector('.contacto-form-submit')?.getBoundingClientRect().width ?? 0,
          contentWidth: document.querySelector('.contacto-page .section-container')?.getBoundingClientRect().width ?? 0,
        })''')

        page.goto(f'{origin}/', wait_until='domcontentloaded')
        page.wait_for_selector('.b2b-table-scroll')
        comparison = page.evaluate('''() => {
          const rail = document.querySelector('.b2b-table-scroll');
          const hint = document.querySelector('.table-scroll-hint');
          return {
            documentScrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            railOverflow: getComputedStyle(rail).overflowX,
            railScrollWidth: rail.scrollWidth,
            railClientWidth: rail.clientWidth,
            hintDisplay: getComputedStyle(hint).display,
          };
        }''')
        results.append({'width': width, 'product': product, 'contact': contact, 'comparison': comparison})
        context.close()
    browser.close()

print(json.dumps(results))
`;

function runPython(origin) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.PYTHON ?? 'python', ['-c', browserProbe, origin], {
      cwd: projectRoot,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.once('error', reject);
    child.once('close', (code) => code === 0 ? resolve(stdout) : reject(new Error(stderr || stdout)));
  });
}

test('declares the mobile conversion affordances in the three public surfaces', () => {
  assert.match(productos, /className="productos-page/);
  assert.match(productos, /product-category-tabs/);
  assert.match(productos, /className="product-tabs-hint"/);
  assert.match(productos, /product-detail-card/);
  assert.match(productos, /className="product-detail-toggle"/);
  assert.match(contacto, /href="tel:\+522491031289"/);
  assert.match(contacto, /href="mailto:ventas@proinpe\.com\.mx"/);
  assert.match(contacto, /contacto-form-submit/);
  assert.match(landing, /className="table-scroll-hint"/);
  assert.match(landing, /aria-describedby="b2b-table-hint"/);
});

test('keeps product, contact and comparison actions usable on compact mobile screens', { timeout: 60_000 }, async (t) => {
  assert.equal(existsSync(viteCli), true);
  const port = await findOpenPort();
  const origin = `http://127.0.0.1:${port}`;
  const server = startVite(port);

  try {
    await waitForVite(server, origin);
    const results = JSON.parse(await runPython(origin));
    t.diagnostic(`P1 mobile conversion evidence: ${JSON.stringify(results)}`);
    const failures = [];
    const expect = (condition, message) => {
      if (!condition) failures.push(message);
    };

    for (const snapshot of results) {
      const { width, product, contact, comparison } = snapshot;
      expect(product.documentScrollWidth === width, `${width}px productos must not horizontally scroll the document`);
      expect(product.tabsOverflow === 'auto', `${width}px product categories must own horizontal scrolling`);
      expect(product.tabsScrollWidth > product.tabsClientWidth, `${width}px product categories must expose more options than fit inline`);
      expect(product.tabMinHeight >= 44, `${width}px product tabs must be at least 44px tall`);
      expect(product.toggleMinHeight >= 44, `${width}px product disclosure must be at least 44px tall`);
      expect(product.cardCount > 0, `${width}px productos must render technical cards`);
      expect(product.titleWidth <= width - 32, `${width}px product title must fit inside the card`);

      expect(contact.documentScrollWidth === width, `${width}px contacto must not horizontally scroll the document`);
      expect(contact.phone >= 44, `${width}px phone action must be thumb-sized`);
      expect(contact.email >= 44, `${width}px email action must be thumb-sized`);
      expect(contact.submit > 0 && contact.submit <= width - 32, `${width}px contact submit must fit the content column`);

      expect(comparison.documentScrollWidth === width, `${width}px comparison must not horizontally scroll the document`);
      expect(comparison.railOverflow === 'auto', `${width}px comparison must own horizontal scrolling`);
      expect(comparison.railScrollWidth > comparison.railClientWidth, `${width}px comparison must be horizontally scrollable`);
      expect(comparison.hintDisplay !== 'none', `${width}px comparison must show its scroll hint`);
    }

    assert.deepEqual(failures, [], `P1 mobile conversion contract failed: ${JSON.stringify(results)}`);
  } finally {
    await stopVite(server);
  }
});

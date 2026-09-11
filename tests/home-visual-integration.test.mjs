import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer, request } from 'node:http';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const pythonCommand = process.env.PYTHON ?? 'python';

function reservePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close((error) => error ? reject(error) : resolve(port));
    });
  });
}

function waitForServer(url, child) {
  return new Promise((resolve, reject) => {
    let done = false;
    const settle = (callback, value) => {
      if (done) return;
      done = true;
      clearTimeout(timeout);
      child.off('exit', onExit);
      callback(value);
    };
    const timeout = setTimeout(() => settle(reject, new Error(`Vite did not start at ${url}`)), 10000);
    const onExit = (code) => settle(reject, new Error(`Vite exited early (${code})`));
    const check = () => {
      const req = request(url, (response) => {
        response.resume();
        if (response.statusCode < 500) settle(resolve);
        else setTimeout(check, 100);
      });
      req.once('error', () => setTimeout(check, 100));
      req.end();
    };
    child.once('exit', onExit);
    check();
  });
}

async function withVite(callback) {
  const port = await reservePort();
  const child = spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: projectRoot, stdio: 'ignore' });
  const url = `http://127.0.0.1:${port}/`;
  try {
    await waitForServer(url, child);
    return await callback(url);
  } finally {
    if (child.exitCode === null && !child.killed) child.kill('SIGTERM');
  }
}

function runProbe(url) {
  const script = String.raw`
import json, os
from playwright.sync_api import sync_playwright
base = os.environ['PROINPE_TEST_URL']
def allow_local(route):
  route.continue_() if route.request.url.startswith(base) else route.abort()
def read(page):
  return page.evaluate("""() => {
    const ticker = document.querySelector('.proinpe-ticker');
    const hero = document.querySelector('.proinpe-experience__canvas');
    return {
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      pathname: location.pathname,
      headers: document.querySelectorAll('.navbar--editorial').length,
      shell: Boolean(document.querySelector('.navbar__shell')),
      headerPosition: getComputedStyle(document.querySelector('.navbar--editorial')).position,
      headerTop: Math.round(document.querySelector('.navbar--editorial').getBoundingClientRect().top),
      tickerTracks: ticker.querySelectorAll('.proinpe-ticker__track').length,
      tickerHiddenCopies: ticker.querySelectorAll('.proinpe-ticker__group[aria-hidden="true"]').length,
      tickerLines: new Set([...ticker.querySelectorAll('.proinpe-ticker__group:not([aria-hidden]) .proinpe-ticker__fact')].map((node) => Math.round(node.getBoundingClientRect().top))).size,
      slide: hero.querySelector('.proinpe-experience__rail-count').textContent.trim(),
      controls: hero.querySelectorAll('.proinpe-experience__rail-actions button').length,
      role: hero.getAttribute('aria-roledescription'),
    }
  }""")
with sync_playwright() as p:
  browser = p.chromium.launch(headless=True)
  output = []
  for width in (320, 390, 1100):
    context = browser.new_context(viewport={'width': width, 'height': 844})
    context.route('**/*', allow_local)
    page = context.new_page()
    page.goto(base, wait_until='domcontentloaded')
    page.locator('.proinpe-experience__canvas').wait_for(state='visible')
    before = read(page)
    page.evaluate('window.scrollTo(0, 600)')
    page.wait_for_timeout(100)
    before['headerTopAfterScroll'] = round(page.locator('.navbar--editorial').bounding_box()['y'])
    page.locator('.product-species-grid').scroll_into_view_if_needed()
    page.wait_for_timeout(900)
    before['catalogueCardsVisible'] = page.evaluate("""() => (
      [...document.querySelectorAll('.product-species-card')].every((card) => getComputedStyle(card).visibility === 'visible')
    )""")
    page.get_by_role('button', name='Siguiente').click()
    page.wait_for_timeout(100)
    after = read(page)
    item = {'before': before, 'after': after}
    if width == 1100:
      page.locator('.navbar__desktop-links a[href="/productos"]').click()
      page.wait_for_timeout(100)
      item['afterNavigation'] = {'pathname': page.evaluate("location.pathname")}
    output.append(item)
    context.close()
  browser.close()
print(json.dumps(output))
`;
  return new Promise((resolve, reject) => {
    const child = spawn(pythonCommand, ['-c', script], { cwd: projectRoot, env: { ...process.env, PROINPE_TEST_URL: url }, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.once('error', reject);
    child.once('close', (code) => code === 0 ? resolve(JSON.parse(stdout)) : reject(new Error(stderr || stdout)));
  });
}

test('keeps the autonomous hero, real header, one-line ticker, and mobile document boundaries', { timeout: 45000 }, async () => {
  const results = await withVite(runProbe);
  for (const { before, after, afterNavigation } of results) {
    assert.equal(before.headers, 1, `${before.width}px needs exactly one editorial header`);
    assert.equal(before.shell, true, `${before.width}px needs the unified header surface`);
    assert.equal(before.headerPosition, 'fixed', `${before.width}px home header must remain fixed`);
    assert.equal(before.headerTopAfterScroll, before.headerTop, `${before.width}px fixed header must stay at its top offset after scroll`);
    assert.equal(before.catalogueCardsVisible, true, `${before.width}px catalogue cards must remain visible after scrolling into their section`);
    assert.equal(before.tickerTracks, 1, `${before.width}px must render one ticker track`);
    assert.equal(before.tickerHiddenCopies, 1, `${before.width}px needs one hidden continuity group`);
    assert.equal(before.tickerLines, 1, `${before.width}px ticker must stay a single visible line`);
    assert.equal(before.controls, 2, `${before.width}px hero needs compact previous/next controls`);
    assert.equal(before.role, 'carrusel', `${before.width}px hero needs carousel semantics`);
    assert.equal(after.pathname, '/', `${before.width}px slide controls must not alter the route`);
    assert.notEqual(after.slide, before.slide, `${before.width}px Siguiente must advance the hero only`);
    if (before.width <= 390) assert.equal(before.documentWidth, before.width, `${before.width}px must not overflow horizontally`);
    if (afterNavigation) assert.equal(afterNavigation.pathname, '/productos', 'header links must navigate independently from hero slides');
  }
});

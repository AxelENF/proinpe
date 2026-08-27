import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { createServer, request } from 'node:http';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const navbar = readFileSync(new URL('../src/components/Navbar.jsx', import.meta.url), 'utf8');
const landing = readFileSync(new URL('../src/pages/LandingPage.jsx', import.meta.url), 'utf8');
const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const pythonCommand = process.env.PYTHON ?? 'python';

function reservePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close((error) => error ? reject(error) : resolve(port));
    });
  });
}

function waitForServer(url, viteProcess) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => finish(reject, new Error(`Vite did not become ready at ${url}`)), 10000);
    const onExit = (code, signal) => finish(reject, new Error(`Vite exited before it was ready (code ${code}, signal ${signal})`));

    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      viteProcess.off('exit', onExit);
      callback(value);
    };

    const retry = () => {
      if (!settled) setTimeout(check, 100);
    };

    const check = () => {
      const req = request(url, (response) => {
        response.resume();
        if (response.statusCode && response.statusCode < 500) finish(resolve);
        else retry();
      });
      req.once('error', retry);
      req.setTimeout(500, () => req.destroy());
      req.end();
    };

    viteProcess.once('exit', onExit);
    check();
  });
}

function stopProcess(process) {
  if (process.exitCode !== null || process.killed) return Promise.resolve();

  return new Promise((resolve) => {
    const forceStop = setTimeout(() => process.kill('SIGKILL'), 2000);
    process.once('exit', () => {
      clearTimeout(forceStop);
      resolve();
    });
    process.kill('SIGTERM');
  });
}

async function startVite() {
  const port = await reservePort();
  const viteProcess = spawn(process.execPath, [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: projectRoot,
    stdio: 'ignore',
  });
  const url = `http://127.0.0.1:${port}/`;

  try {
    await waitForServer(url, viteProcess);
  } catch (error) {
    await stopProcess(viteProcess);
    throw error;
  }

  return { viteProcess, url };
}

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: projectRoot,
      env: { ...process.env, ...options.env },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.once('error', reject);
    child.once('close', (code, signal) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`${command} exited with code ${code}, signal ${signal}: ${stderr || stdout}`));
    });
  });
}

const browserProbe = String.raw`
import json
import os
from playwright.sync_api import sync_playwright

base_url = os.environ["PROINPE_TEST_URL"]

def allow_local(route):
    url = route.request.url
    if url.startswith(base_url) or url.startswith("data:") or url.startswith("blob:"):
        route.continue_()
    else:
        route.abort()

def inspect_viewport(page):
    return page.evaluate("""() => {
      const inspectRail = (selector) => {
        const rail = document.querySelector(selector);
        const firstCard = rail.querySelector("article");
        const style = getComputedStyle(rail);
        return {
          clientWidth: rail.clientWidth,
          scrollWidth: rail.scrollWidth,
          overflowX: style.overflowX,
          firstCardWidth: firstCard.getBoundingClientRect().width,
        };
      };
      return {
        innerWidth: window.innerWidth,
        documentScrollWidth: document.documentElement.scrollWidth,
        product: inspectRail(".product-species-grid"),
        branches: inspectRail(".branch-grid"),
      };
    }""")

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    results = []
    for width in (320, 390, 768):
        context = browser.new_context(viewport={"width": width, "height": 844}, device_scale_factor=1)
        context.route("**/*", allow_local)
        page = context.new_page()
        page.goto(base_url, wait_until="domcontentloaded")
        page.wait_for_load_state("networkidle")
        page.locator(".product-species-grid").wait_for(state="visible")
        results.append(inspect_viewport(page))
        context.close()
    browser.close()

print(json.dumps(results))
`;

test('keeps the approved PROINPE logo source asset in the project', () => {
  assert.equal(existsSync(new URL('../public/images/proinpe-brand-logo.png', import.meta.url)), true);
});

test('uses the blue and yellow PROINPE logo version in the site header', () => {
  assert.equal(existsSync(new URL('../public/images/proinpe-brand-logo-blue-gold.png', import.meta.url)), true);
  assert.match(navbar, /className="brand-logo-image"/);
  assert.match(navbar, /src="\/images\/proinpe-brand-logo-blue-gold\.png"/);
});

test('renders the product assortment as a compact visual showcase instead of a full-width bag poster', () => {
  assert.match(landing, /className="[^"]*product-showcase/);
  assert.match(landing, /className="product-bag-visual"/);
  assert.match(landing, /className="product-species-grid"/);
  assert.doesNotMatch(landing, /className="prod-card-new" style=\{\{ marginBottom: '2rem'/);
});

test('renders the distribution network with dedicated high-contrast branch cards', () => {
  const start = landing.indexOf('/* COBERTURA Y SUCURSALES');
  const end = landing.indexOf('/* Tabla Comparativa');
  const networkMarkup = landing.slice(start, end);

  assert.match(networkMarkup, /className="section distribution-network"/);
  assert.match(networkMarkup, /className={`branch-card status-\$\{b\.status\}`}/);
  assert.doesNotMatch(networkMarkup, /className="glass-card"/);
});

test('does not expose inactive branches and retains the branch swipe hint', () => {
  const start = landing.indexOf('/* COBERTURA Y SUCURSALES');
  const end = landing.indexOf('/* Tabla Comparativa');
  const networkMarkup = landing.slice(start, end);

  assert.doesNotMatch(landing, /Punto Comercial Amozoc/);
  assert.match(networkMarkup, /className="branch-rail-hint"/);
});

test('keeps mobile rails inside the document and returns them to desktop grids', { timeout: 45000 }, async () => {
  const { viteProcess, url } = await startVite();

  try {
    const results = JSON.parse(await run(pythonCommand, ['-c', browserProbe], { env: { PROINPE_TEST_URL: url } }));
    const failures = [];
    const expect = (condition, message) => {
      if (!condition) failures.push(message);
    };

    for (const viewport of [320, 390]) {
      const result = results.find((snapshot) => snapshot.innerWidth === viewport);
      expect(Boolean(result), `expected a ${viewport}px browser snapshot`);
      if (!result) continue;

      expect(result.documentScrollWidth === result.innerWidth, `${viewport}px document must not horizontally scroll`);

      for (const [name, rail] of Object.entries({ product: result.product, branches: result.branches })) {
        const cardRatio = rail.firstCardWidth / result.innerWidth;
        expect(rail.scrollWidth > rail.clientWidth, `${viewport}px ${name} rail must overflow internally`);
        expect(rail.overflowX === 'auto', `${viewport}px ${name} rail must own horizontal scrolling`);
        expect(cardRatio >= 0.79 && cardRatio <= 0.89, `${viewport}px ${name} first card is ${(cardRatio * 100).toFixed(1)}% of the viewport; expected 79-89%`);
      }
    }

    const desktop = results.find((snapshot) => snapshot.innerWidth === 768);
    expect(Boolean(desktop), 'expected a desktop browser snapshot');

    if (desktop) {
      expect(desktop.innerWidth > 600, 'desktop viewport must exceed the mobile breakpoint');

      for (const [name, rail] of Object.entries({ product: desktop.product, branches: desktop.branches })) {
        expect(rail.overflowX !== 'auto', `desktop ${name} rail must not be horizontally scrollable`);
        expect(rail.scrollWidth === rail.clientWidth, `desktop ${name} rail must fit its grid`);
      }
    }

    assert.deepEqual(failures, [], `browser rail contract failed: ${JSON.stringify(results)}`);
  } finally {
    await stopProcess(viteProcess);
  }
});

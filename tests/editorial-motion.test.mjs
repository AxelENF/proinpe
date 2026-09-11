import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('defines scoped editorial motion primitives without a second animation runtime', () => {
  const blurPath = new URL('../src/components/BlurReveal.jsx', import.meta.url);
  const heroPath = new URL('../src/components/ScrollExpandHero.jsx', import.meta.url);

  assert.equal(existsSync(blurPath), true, 'BlurReveal must exist');
  assert.equal(existsSync(heroPath), true, 'ScrollExpandHero must exist');

  const blurReveal = source('src/components/BlurReveal.jsx');
  const scrollExpandHero = source('src/components/ScrollExpandHero.jsx');

  assert.match(blurReveal, /useGSAP/);
  assert.match(blurReveal, /prefers-reduced-motion/);
  assert.match(blurReveal, /splitText\(text, animateBy\)/);
  assert.doesNotMatch(blurReveal, /motion\/react|framer-motion/);
  assert.match(scrollExpandHero, /ScrollTrigger/);
  assert.match(scrollExpandHero, /clipPath/);
  assert.match(scrollExpandHero, /prefers-reduced-motion/);
  assert.match(scrollExpandHero, /scope:\s*rootRef/);
});

test('defines an autonomous PROINPE hero gallery with scoped GSAP lifecycle controls', () => {
  const heroPath = new URL('../src/components/ProinpeExperienceHero.jsx', import.meta.url);
  const cssPath = new URL('../src/components/proinpe-experience-hero.css', import.meta.url);

  assert.equal(existsSync(heroPath), true, 'ProinpeExperienceHero must exist');
  assert.equal(existsSync(cssPath), true, 'ProinpeExperienceHero styles must exist');

  const hero = source('src/components/ProinpeExperienceHero.jsx');
  const styles = source('src/components/proinpe-experience-hero.css');

  assert.match(hero, /useGSAP/);
  assert.match(hero, /contextSafe/);
  assert.match(hero, /AUTOPLAY_DELAY = 8000/);
  assert.match(hero, /SWIPE_THRESHOLD = 48/);
  assert.match(hero, /revertOnUpdate:\s*true/);
  assert.match(hero, /ArrowLeft/);
  assert.match(hero, /ArrowRight/);
  assert.match(hero, /aria-roledescription="carrusel"/);
  assert.match(hero, /Anterior/);
  assert.match(hero, /Siguiente/);
  assert.match(hero, /proinpe-plant-hero-documentary\.png/);
  assert.match(hero, /Tecamachalco/);
  assert.match(hero, /prefers-reduced-motion/);
  assert.doesNotMatch(hero, /proinpe-experience__nav/);
  assert.doesNotMatch(hero, /isMobileMenuOpen/);
  assert.doesNotMatch(hero, /react-router-dom/);
  assert.doesNotMatch(hero, /to="\/nosotros"/);
  assert.match(styles, /@media\s*\(max-width:\s*760px\)/);
  assert.match(styles, /touch-action:\s*pan-y/);
});

test('composes the homepage from the PROINPE experience rather than the faulty locations overlay', () => {
  const landing = source('src/pages/LandingPage.jsx');
  const hero = source('src/components/ProinpeExperienceHero.jsx');

  assert.match(landing, /<ProinpeExperienceHero/);
  assert.doesNotMatch(landing, /<FlowingLocations/);
  assert.match(hero, /proinpe-plant-hero-documentary\.png/);
  assert.equal(projectRoot.includes('PROINPE'), true);
});

test('registers the global GSAP reveal system once, outside the landing page', () => {
  const app = source('src/App.jsx');
  const landing = source('src/pages/LandingPage.jsx');

  assert.match(app, /useGsapAnimations\(\)/);
  assert.doesNotMatch(landing, /useGsapAnimations\(\)/);
});

test('renders the useful proof ribbon as one semantic ticker with a hidden continuity copy', () => {
  const landing = source('src/pages/LandingPage.jsx');
  const tickerPath = new URL('../src/components/ProinpeUtilityTicker.jsx', import.meta.url);
  const tickerCssPath = new URL('../src/components/proinpe-utility-ticker.css', import.meta.url);

  assert.equal(existsSync(tickerPath), true, 'ProinpeUtilityTicker must exist');
  assert.equal(existsSync(tickerCssPath), true, 'ProinpeUtilityTicker styles must exist');
  assert.match(landing, /<ProinpeUtilityTicker\s*\/>/);

  const ticker = source('src/components/ProinpeUtilityTicker.jsx');
  const styles = source('src/components/proinpe-utility-ticker.css');

  assert.match(ticker, /aria-label="Datos de confianza PROINPE"/);
  assert.match(ticker, /aria-hidden=\{hidden \|\| undefined\}/);
  assert.match(ticker, /ticker__track/);
  assert.match(ticker, /40 kg/);
  assert.match(styles, /@keyframes\s+proinpe-ticker-scroll/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test('keeps real route navigation in the editorial header instead of the hero gallery', () => {
  const hero = source('src/components/ProinpeExperienceHero.jsx');
  const navbar = source('src/components/Navbar.jsx');
  const app = source('src/App.jsx');
  const styles = source('src/components/proinpe-editorial-header.css');

  assert.match(navbar, /proinpe-brand-logo-blue-gold\.png/);
  assert.match(navbar, /navbar__desktop-links/);
  assert.match(navbar, /to="\/distribuidores"/);
  assert.match(app, /<Navbar variant=\{isHome \? 'overlay' : 'surface'\}/);
  assert.match(styles, /\.navbar__shell\s*\{/);
  assert.doesNotMatch(styles, /\.navbar__brand\s*\{[\s\S]*?border-right/);
  assert.doesNotMatch(hero, /proinpe-experience__nav-core/);
});

test('keeps the homepage navigation fixed while the hero and page scroll', () => {
  const styles = source('src/components/proinpe-editorial-header.css');

  assert.match(styles, /\.navbar\.navbar--editorial\.navbar--overlay\s*\{[\s\S]*?position:\s*fixed/);
});

test('uses container-relative widths instead of forced viewport widths for the public layout', () => {
  const globalStyles = source('src/index.css');
  const mobileStyles = source('src/landing-mobile.css');

  assert.doesNotMatch(globalStyles, /\.app-container\s*\{[\s\S]*?width:\s*100vw/);
  assert.doesNotMatch(mobileStyles, /\.landing-page\s*\{[\s\S]*?width:\s*100vw/);
});

test('keeps the visual quote as a demo and does not create or send a WhatsApp order', () => {
  const landing = source('src/pages/LandingPage.jsx');

  assert.doesNotMatch(landing, /https:\/\/wa\.me/);
  assert.doesNotMatch(landing, /NUEVO PEDIDO DIGITAL PROINPE/);
  assert.doesNotMatch(landing, /const orderId\s*=/);
});

test('does not schedule GSAP targets from the retired trust-bar implementation', () => {
  const landing = source('src/pages/LandingPage.jsx');

  assert.doesNotMatch(landing, /\.trust-item/);
  assert.doesNotMatch(landing, /trust-bar-track/);
});

test('presents FCR through a compact species scorecard while retaining the complete technical comparison', () => {
  const scorecardPath = new URL('../src/components/FcrSpeciesScorecard.jsx', import.meta.url);
  const cssPath = new URL('../src/components/fcr-species-scorecard.css', import.meta.url);
  const landing = source('src/pages/LandingPage.jsx');

  assert.equal(existsSync(scorecardPath), true, 'FcrSpeciesScorecard must exist');
  assert.equal(existsSync(cssPath), true, 'FcrSpeciesScorecard styles must exist');
  assert.match(landing, /import FcrSpeciesScorecard from '\.\.\/components\/FcrSpeciesScorecard'/);
  assert.match(landing, /<FcrSpeciesScorecard\s*\/>/);
  assert.doesNotMatch(landing, /TABLA FCR COMPARATIVA/);

  const scorecard = source('src/components/FcrSpeciesScorecard.jsx');
  const styles = source('src/components/fcr-species-scorecard.css');

  ['Porcino', 'Avícola', 'Bovino', 'Ovino'].forEach((species) => assert.match(scorecard, new RegExp(species)));
  assert.match(scorecard, /stage:/);
  assert.match(scorecard, /fcr:/);
  assert.match(scorecard, /protein:/);
  assert.match(scorecard, /<details/);
  assert.match(scorecard, /<summary>Ver comparación técnica completa<\/summary>/);
  assert.match(scorecard, /<table/);
  assert.doesNotMatch(scorecard, /useGSAP|gsap\./);
  assert.match(styles, /@media\s*\(max-width:\s*640px\)/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test('turns maquila into a visual plant-to-farm proof with optional technical detail', () => {
  const bridgePath = new URL('../src/components/PlantToFarm.jsx', import.meta.url);
  const cssPath = new URL('../src/components/plant-to-farm.css', import.meta.url);
  const landing = source('src/pages/LandingPage.jsx');

  assert.equal(existsSync(bridgePath), true, 'PlantToFarm must exist');
  assert.equal(existsSync(cssPath), true, 'PlantToFarm styles must exist');
  assert.match(landing, /import PlantToFarm from '\.\.\/components\/PlantToFarm'/);
  assert.match(landing, /<PlantToFarm\s*\/>/);
  assert.doesNotMatch(landing, /Maquila &amp; Contract Manufacturing B2B/);

  const bridge = source('src/components/PlantToFarm.jsx');
  const styles = source('src/components/plant-to-farm.css');

  assert.match(bridge, /proinpe-plant-hero-documentary\.png/);
  assert.match(bridge, /Planta/);
  assert.match(bridge, /Calidad/);
  assert.match(bridge, /Despacho/);
  assert.match(bridge, /50 T\/día/);
  assert.match(bridge, /<details/);
  assert.match(bridge, /<summary>Ver capacidades técnicas<\/summary>/);
  assert.match(bridge, /href="#simulador"/);
  assert.match(styles, /@media\s*\(max-width:\s*720px\)/);
});

test('closes the homepage with one image-led contact decision instead of another operation flow', () => {
  const landing = source('src/pages/LandingPage.jsx');
  const styles = source('src/landing-conversion.css');

  assert.match(landing, /conversion-close/);
  assert.match(landing, /livestock\.png/);
  assert.match(landing, /to="\/contacto"/);
  assert.match(landing, /Conversemos sobre la etapa que sigue/);
  assert.match(styles, /\.conversion-close\s*\{/);
  assert.match(styles, /@media\s*\(max-width:\s*640px\)/);
});

test('expands the documentary image system without adding a full-width header aura', () => {
  const hero = source('src/components/ProinpeExperienceHero.jsx');
  const evidence = source('src/components/ConversionEvidence.jsx');
  const headerStyles = source('src/components/proinpe-editorial-header.css');

  assert.match(hero, /proinpe-porcino-documentary\.png/);
  assert.match(evidence, /proinpe-porcino-documentary\.png/);
  assert.match(evidence, /proinpe-avicola-documentary\.png/);
  assert.match(evidence, /proinpe-control-calidad\.png/);
  assert.match(headerStyles, /\.navbar__shell\s*\{/);
  assert.match(headerStyles, /\.navbar__b2b-cta\s*\{/);
  assert.match(headerStyles, /\.navbar\.navbar--editorial\s*\{[\s\S]*?backdrop-filter:\s*none/);
  assert.doesNotMatch(headerStyles, /(^|\n)filter:\s*blur\(/);
  assert.doesNotMatch(headerStyles, /\.navbar\.navbar--editorial::before/);
});

test('keeps the header atmosphere inside its capsules and gives the evidence rail a concise impact message', () => {
  const evidence = source('src/components/ConversionEvidence.jsx');
  const landing = source('src/pages/LandingPage.jsx');
  const headerStyles = source('src/components/proinpe-editorial-header.css');

  assert.match(evidence, /conversion-evidence-impact/);
  assert.match(evidence, /El alimento correcto no llena inventario; acompaña decisiones productivas\./);
  assert.match(landing, /conversion-evidence-impact/);
  assert.match(landing, /scrollTrigger:\s*\{\s*trigger: '\.conversion-evidence-impact'/);
  assert.doesNotMatch(headerStyles, /\.navbar__shell::before|\.navbar__b2b-cta::before/);
  assert.match(headerStyles, /backdrop-filter: blur\(16px\)/);
});

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const landing = readFileSync(new URL('../src/pages/LandingPage.jsx', import.meta.url), 'utf8');
const experienceHero = readFileSync(new URL('../src/components/ProinpeExperienceHero.jsx', import.meta.url), 'utf8');
const evidenceUrl = new URL('../src/components/ConversionEvidence.jsx', import.meta.url);

test('defines the documentary hero and conversion evidence experience', () => {
  assert.equal(
    existsSync(new URL('../public/images/proinpe-plant-hero-documentary.png', import.meta.url)),
    true,
    'the approved documentary plant hero must be a project asset',
  );
  assert.match(experienceHero, /hero-documentary/);
  assert.match(landing, /ConversionEvidence/);
  assert.equal(existsSync(evidenceUrl), true, 'the evidence component must be present');
  if (!existsSync(evidenceUrl)) return;
  const evidence = readFileSync(evidenceUrl, 'utf8');
  assert.match(evidence, /conversion-evidence-rail/);
  assert.match(landing, /conversion-evidence-card/);
});

test('keeps the conversion evidence usable on compact screens', () => {
  const styles = readFileSync(new URL('../src/landing-conversion.css', import.meta.url), 'utf8');

  assert.match(styles, /@media \(max-width: 640px\)/);
  assert.match(styles, /scroll-snap-type:\s*x mandatory/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

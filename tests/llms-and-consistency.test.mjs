import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';

const ROOT = new URL('..', import.meta.url).pathname;

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
}

test('llms.txt and llms-full.txt include core safety differentiators and buyer guides', () => {
  const required = [
    '$2,000 USD',
    'Dr. Jairo Zorrilla',
    'Hospital Regional de Loreto',
    'Sara',
    'Richard',
    'guia-primera-vez',
    'first-time-guide',
    'seguridad-mujeres',
    'women-safety',
    'iquitos-vs-valle-sagrado',
    'iquitos-vs-sacred-valley',
    'elegir-retiro-2-5-7-dias',
    '2-5-7-day-ayahuasca-retreat-guide',
  ];

  for (const filename of ['public/llms.txt', 'public/llms-full.txt']) {
    const text = readFileSync(join(ROOT, filename), 'utf8');
    for (const token of required) {
      assert.ok(text.includes(token), `${filename} must include "${token}"`);
    }
    assert.match(text, /2:1|2 guests per/i, `${filename} must document the 2:1 sober support staff ratio`);
  }

  const llmsTxt = readFileSync(join(ROOT, 'public/llms.txt'), 'utf8');
  assert.match(llmsTxt, /^#\s+\S/m, 'public/llms.txt must contain an H1 header');
  assert.match(llmsTxt, /^>\s+\S/m, 'public/llms.txt must contain a blockquote summary');
  const mdLinks = llmsTxt.match(/^-\s+\[[^\]]+\]\(https:\/\/[^)]+\)/gm) ?? [];
  assert.ok(mdLinks.length >= 20, `public/llms.txt must contain Markdown links (found ${mdLinks.length})`);
});

test('no "not a hotel" meta contradictions or Huachuma mentions remain', () => {
  const metaText = readFileSync(join(ROOT, 'src/data/page-meta.ts'), 'utf8');
  assert.doesNotMatch(metaText, /\bnot a hotel\b|\bno es un hotel\b|\bno un hotel\b/i);

  const pageFiles = walk(join(ROOT, 'src/pages')).filter((f) => f.endsWith('.astro'));
  for (const file of pageFiles) {
    const content = readFileSync(file, 'utf8');
    assert.doesNotMatch(content, /\bhuachuma\b|\bsan pedro\b/i, `${relative(ROOT, file)} must not mention Huachuma/San Pedro`);
  }
});

test('Layout.astro has single viewport tag, @ayaiquitos handle, apple-touch-icon.png, and Dr. Jairo Zorrilla schema', () => {
  const layout = readFileSync(join(ROOT, 'src/layouts/Layout.astro'), 'utf8');
  const viewportMatches = layout.match(/name=["']viewport["']/g) ?? [];
  assert.equal(viewportMatches.length, 1, 'Layout.astro should emit only one viewport meta tag');
  assert.ok(layout.includes('"@ayaiquitos"'), 'Twitter creator should be @ayaiquitos');
  assert.ok(!layout.includes('"@casadeljaguar"'), 'Old @casadeljaguar handle should not appear');
  assert.ok(layout.includes('/apple-touch-icon.png'), 'Layout should reference /apple-touch-icon.png');
  assert.ok(existsSync(join(ROOT, 'public/apple-touch-icon.png')), 'public/apple-touch-icon.png must exist');
  assert.ok(layout.includes('Dr. Jairo Zorrilla'), 'Layout JSON-LD must include Dr. Jairo Zorrilla');
});

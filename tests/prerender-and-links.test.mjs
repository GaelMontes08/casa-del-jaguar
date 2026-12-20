import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';

const ROOT = new URL('..', import.meta.url).pathname;

function walk(dir, filter) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walk(full, filter));
    } else if (!filter || filter(full)) {
      results.push(full);
    }
  }
  return results.sort();
}

test('every static Astro page exports prerender = true and has a <main> landmark', () => {
  const pages = walk(join(ROOT, 'src/pages'), (f) => f.endsWith('.astro'));
  assert.ok(pages.length >= 50, `Expected at least 50 pages, found ${pages.length}`);

  for (const file of pages) {
    const rel = relative(ROOT, file);
    const content = readFileSync(file, 'utf8');
    assert.match(content, /export const prerender = true;/, `${rel} must export prerender = true`);
    assert.match(content, /<main\b/, `${rel} must contain a <main> landmark`);
    assert.doesNotMatch(
      content,
      /scroll-animations\.js/,
      `${rel} must not re-include scroll-animations.js (loaded once in Layout.astro)`,
    );
  }
});

test('all internal page hrefs include a trailing slash to avoid 301 redirect hops', () => {
  const files = walk(join(ROOT, 'src'), (f) => /\.(astro|ts|tsx)$/.test(f));
  const violations = [];

  for (const file of files) {
    const rel = relative(ROOT, file);
    const content = readFileSync(file, 'utf8');
    for (const match of content.matchAll(/href=(?:\{[^}]*\}|["'][^"']+["'])/g)) {
      const expr = match[0];
      if (expr.includes('translatePath')) continue;
      for (const literal of expr.matchAll(/['"](\/[a-zA-Z0-9/_-]+)['"]/g)) {
        const href = literal[1];
        if (
          href !== '/' &&
          !href.endsWith('/') &&
          !/\.[a-z0-9]+$/i.test(href) &&
          !href.startsWith('/api/')
        ) {
          violations.push(`${rel}: ${href}`);
        }
      }
    }
  }

  assert.deepEqual(violations, [], `Internal hrefs missing trailing slash:\n${violations.join('\n')}`);
});

test('dead components and legacy junk files remain deleted', () => {
  const deletedPaths = [
    'src/components/TestimonialVideos.astro',
    'src/components/OptimizedImage.astro',
    'src/components/CountrySelect.astro',
    'src/components/PhoneCodeSelect.astro',
    'public/sw.js',
    'buildlog.txt',
    '.eslintrc.js',
  ];
  for (const rel of deletedPaths) {
    assert.equal(existsSync(join(ROOT, rel)), false, `${rel} should remain deleted`);
  }
});

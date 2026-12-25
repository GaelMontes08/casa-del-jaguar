import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { pageMeta, resolveDocumentTitle } from '../src/data/page-meta.ts';
import { canonicalUrl, SITE_ORIGIN } from '../src/i18n/urls.ts';
import { localeSlugRedirect } from '../src/i18n/localized-routes.ts';
import { htmlRedirect } from '../src/utils/html-redirect.ts';

const PROMO = /NOVEMBER\d{4}|DECEMBER\d{4}|DICIEMBRE\d{4}/i;
const CURE = /\b(heal|healing|cure|cures|curing)\b|sanaci[oó]n|\b(sanar|curar|cura)\b/i;
const HOTEL = /\b(luxury|lujo|resort)\b/i;

const TYPO = '/en/aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca';
const CANON = '/en/awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca/';

test('core titles and descriptions fit the SERP and name the retreat', () => {
  for (const lang of ['en', 'es']) {
    for (const [key, entry] of Object.entries(pageMeta[lang])) {
      const title = resolveDocumentTitle(entry.title);
      const label = `${lang}.${key}`;
      assert.equal(title, entry.title, `${label} title should already include Iquitos`);
      assert.ok(
        title.length >= 50 && title.length <= 60,
        `${label} title is ${title.length} chars: ${title}`,
      );
      assert.ok(
        entry.description.length >= 140 && entry.description.length <= 155,
        `${label} description is ${entry.description.length} chars: ${entry.description}`,
      );
      assert.match(title, /casa del jaguar/i, label);
      assert.match(title, /ayahuasca/i, label);
      assert.match(title, /iquitos/i, label);
      const blob = `${title}\n${entry.description}`;
      assert.doesNotMatch(blob, PROMO, label);
      assert.doesNotMatch(blob, CURE, label);
      assert.doesNotMatch(blob, HOTEL, label);
      assert.doesNotMatch(blob, /zorrilla/i, `${label} meta should not lead with consulting doctor's name`);
    }
  }

  assert.match(pageMeta.en.home.title, /Casa del Jaguar/);
  assert.match(pageMeta.es.home.title, /Casa del Jaguar/);
  assert.match(pageMeta.en.home.description, /emotional weight/i);
  assert.match(pageMeta.es.home.description, /carga emocional/i);
  assert.match(pageMeta.en.home.description, /private rooms/i);
  assert.match(pageMeta.en.home.description, /\$2,000/);
  assert.match(pageMeta.en.safety.description, /2:1/);
  assert.match(pageMeta.es.safety.description, /2:1/);
  assert.match(pageMeta.en.pricing.description, /\$2,000/);
  assert.match(pageMeta.es.pricing.description, /\$2,000/);
});

test('titles that already name Casa del Jaguar do not gain a second brand', () => {
  const title = resolveDocumentTitle('How to Prepare | Casa del Jaguar Blog');
  assert.equal(title, 'How to Prepare | Casa del Jaguar Blog | Ayahuasca Iquitos');
  assert.equal(title.match(/Casa del Jaguar/g)?.length, 1);
});

test('canonical URLs stay on https://casadeljaguariquitos.com with a trailing slash', () => {
  assert.equal(SITE_ORIGIN, 'https://casadeljaguariquitos.com');
  assert.equal(canonicalUrl('/'), 'https://casadeljaguariquitos.com/');
  assert.equal(canonicalUrl('/pricing'), 'https://casadeljaguariquitos.com/pricing/');
  assert.equal(canonicalUrl('/en'), 'https://casadeljaguariquitos.com/en/');
  assert.equal(canonicalUrl('/en/pricing'), 'https://casadeljaguariquitos.com/en/pricing/');
  assert.equal(canonicalUrl('/robots.txt'), 'https://casadeljaguariquitos.com/robots.txt');
  assert.equal(canonicalUrl('/about'), 'https://casadeljaguariquitos.com/about/');
  assert.ok(!canonicalUrl('/en/pricing').includes('www.'));
  assert.ok(canonicalUrl('/en/pricing').startsWith('https://'));
});

test('app redirects fix the typo slug and trailing slashes without touching API or files', () => {
  assert.equal(htmlRedirect(TYPO), CANON);
  assert.equal(htmlRedirect(`${TYPO}/`), CANON);
  assert.equal(
    htmlRedirect('/aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca'),
    '/awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca/',
  );
  assert.equal(htmlRedirect('/aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca/'), '/awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca/');
  for (const path of ['/en', '/pricing', '/about', '/calendar', '/privacy', '/resort', '/booking', '/safety', '/faqs']) {
    assert.equal(htmlRedirect(path), `${path}/`, path);
  }
  assert.equal(htmlRedirect('/es/pricing'), '/pricing/');
  assert.equal(htmlRedirect('/es/about/'), '/about/');
  assert.equal(htmlRedirect('/pricing/'), null);
  assert.equal(htmlRedirect('/en/'), null);
  assert.equal(htmlRedirect('/'), null);
  assert.equal(htmlRedirect('/api/booking'), null);
  assert.equal(htmlRedirect('/api/contact'), null);
  assert.equal(htmlRedirect('/robots.txt'), null);
  assert.equal(htmlRedirect('/sitemap-index.xml'), null);
  assert.equal(htmlRedirect('/sw.js'), null);
  assert.equal(
    htmlRedirect('/img/aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca.webp'),
    null,
  );
  assert.equal(localeSlugRedirect(htmlRedirect('/first-time-guide')), '/guia-primera-vez/');
  assert.equal(localeSlugRedirect(htmlRedirect('/en/guia-primera-vez')), '/en/first-time-guide/');
  assert.equal(localeSlugRedirect(htmlRedirect('/women-safety')), '/seguridad-mujeres/');
  assert.equal(localeSlugRedirect(htmlRedirect('/en/iquitos-vs-valle-sagrado')), '/en/iquitos-vs-sacred-valley/');
});

function vercelDestination(pathname) {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.ok(config.redirects.every((rule) => rule.statusCode === 301));
  for (const rule of config.redirects) {
    if (rule.has || rule.source.includes(':path')) continue;
    if (rule.source === pathname) return rule.destination;
  }
  const slash = config.redirects.find((rule) => rule.source.startsWith('/:path('));
  assert.equal(slash?.destination, '/:path/');
  const pattern = slash.source.slice('/:path('.length, -1);
  const match = new RegExp(`^/(${pattern})$`).exec(pathname);
  return match ? `/${match[1]}/` : null;
}

test('vercel.json 301s the typo and the non-trailing-slash URLs from Search Console', () => {
  assert.equal(vercelDestination(TYPO), CANON);
  assert.equal(vercelDestination(`${TYPO}/`), CANON);
  assert.equal(
    vercelDestination('/aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca'),
    '/awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca/',
  );
  for (const path of [
    '/en',
    '/pricing',
    '/about',
    '/calendar',
    '/privacy',
    '/resort',
    '/booking',
    '/safety',
    '/faqs',
    '/en/pricing',
    '/en/about',
    '/en/calendar',
    '/en/privacy',
    '/en/resort',
    '/en/booking',
    '/en/safety',
    '/en/faqs',
    '/how-to-prepare-for-ayahuasca-ceremony-complete-guide',
    '/en/how-to-prepare-for-ayahuasca-ceremony-complete-guide',
  ]) {
    assert.equal(vercelDestination(path), `${path}/`, path);
  }
  assert.equal(vercelDestination('/blog'), '/blog/');
  assert.equal(vercelDestination('/en/diet'), '/en/diet/');
  assert.equal(vercelDestination('/api/booking'), null);
  assert.equal(vercelDestination('/api/contact'), null);
  assert.equal(vercelDestination('/robots.txt'), null);
  assert.equal(vercelDestination('/sitemap-index.xml'), null);
  assert.equal(vercelDestination('/sitemap-0.xml'), null);
  assert.equal(vercelDestination('/_astro/app.js'), null);
  assert.equal(vercelDestination('/sw.js'), null);
  assert.equal(vercelDestination('/og-image.jpg'), null);
  assert.equal(vercelDestination('/pricing/'), null);
  assert.equal(vercelDestination('/en/'), null);

  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  const www = config.redirects.find((rule) => rule.has);
  assert.equal(www.destination, 'https://casadeljaguariquitos.com/:path*');
  assert.equal(www.statusCode, 301);
});

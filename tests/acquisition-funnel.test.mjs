import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { blogMeta } from '../src/data/blog-meta.ts';

const ROOT = new URL('..', import.meta.url).pathname;

test('ConsentBanner implements Google Consent Mode v2 and blocks Hotjar on /booking/', () => {
  const banner = readFileSync(join(ROOT, 'src/components/ConsentBanner.astro'), 'utf8');
  assert.match(banner, /gtag\('consent',\s*'default'/, 'ConsentBanner must set Consent Mode v2 default state');
  assert.match(banner, /analytics_storage:\s*storageGranted\s*\?\s*'granted'\s*:\s*'denied'/, 'Default analytics_storage must be denied when ungranted');
  assert.match(banner, /gtag\('consent',\s*'update',\s*\{\s*analytics_storage:\s*'granted'\s*\}\)/, 'Accept must grant analytics_storage');
  assert.match(banner, /if\s*\(isBookingPage\(\)\s*\|\|\s*window\.hj\)\s*return;/, 'Hotjar loader must return immediately on /booking/');
});

test('analytics.js tracks $100 deposit, validated forms, and anonymous booking funnel milestones', () => {
  const analytics = readFileSync(join(ROOT, 'public/js/analytics.js'), 'utf8');
  assert.match(analytics, /defaultDepositValue\s*=\s*100\b/, 'Deposit value must default to $100 USD');
  assert.doesNotMatch(analytics, /retreatValue\s*=\s*2000/, 'Old hardcoded $2,000 purchase value must not remain');
  assert.match(analytics, /window\.trackFormSubmission\s*=\s*function/, 'window.trackFormSubmission must be exposed');
  assert.match(analytics, /booking_funnel_step/, 'Booking funnel milestones must be tracked');
  assert.match(analytics, /source_page:\s*currentSourcePage\(\)/, 'Analytics events must attach source_page');
});

test('BookingForm includes live progress bar, healthy quick-fill helpers, and WhatsApp deposit rescue', () => {
  const booking = readFileSync(join(ROOT, 'src/components/BookingForm.astro'), 'utf8');
  assert.ok(booking.includes('id="bookingProgressFill"'), 'BookingForm must include progress bar fill');
  assert.ok(booking.includes('id="bookingProgressPct"'), 'BookingForm must include progress percentage');
  assert.ok(booking.includes('id="noMedicationsBtn"'), 'BookingForm must include no-medications quick-fill chip');
  assert.ok(booking.includes('id="noDoctorBtn"'), 'BookingForm must include no-active-doctor quick-fill chip');
  assert.ok(booking.includes('id="doctorConditionNotice"'), 'BookingForm must guard doctor quick-fill when condition is yes');
  assert.ok(booking.includes('id="whatsappDepositRescue"'), 'Step 2 deposit screen must include WhatsApp rescue link');
});

test('Layout includes context-aware WhatsApp URL, mobile sticky CTA bar, and optional verification tags', () => {
  const layout = readFileSync(join(ROOT, 'src/layouts/Layout.astro'), 'utf8');
  assert.ok(layout.includes('resolveWhatsappMessage'), 'Layout must compute context-aware WhatsApp message');
  assert.ok(layout.includes('id="mobile-sticky-cta"'), 'Layout must render mobile sticky CTA bar on commercial pages');
  assert.ok(layout.includes('PUBLIC_GOOGLE_SITE_VERIFICATION'), 'Layout must support Google Search Console verification env');
  assert.ok(layout.includes('PUBLIC_BING_SITE_VERIFICATION'), 'Layout must support Bing Webmaster verification env');
});

test('Peru retreat cost guide, PrepKitLeadMagnet, and IndexNow key/script are configured', () => {
  assert.ok(existsSync(join(ROOT, 'src/components/PrepKitLeadMagnet.astro')), 'PrepKitLeadMagnet.astro must exist');
  assert.ok(existsSync(join(ROOT, 'src/pages/ayahuasca-retreat-cost-peru.astro')), 'ES cost guide must exist');
  assert.ok(existsSync(join(ROOT, 'src/pages/[lang]/ayahuasca-retreat-cost-peru.astro')), 'EN cost guide must exist');
  assert.ok(existsSync(join(ROOT, 'scripts/ping-indexnow.mjs')), 'scripts/ping-indexnow.mjs must exist');
  assert.ok(existsSync(join(ROOT, 'public/9bec739af6b2914dbed678482da2f352.txt')), 'IndexNow public key must exist');

  const costSeo = blogMeta['ayahuasca-retreat-cost-peru']?.seo;
  assert.ok(costSeo, 'blogMeta must register ayahuasca-retreat-cost-peru');
  for (const locale of ['es', 'en']) {
    assert.ok(costSeo[locale].title.length <= 60, `${locale} cost title <= 60 chars`);
    assert.ok(
      costSeo[locale].description.length >= 140 && costSeo[locale].description.length <= 155,
      `${locale} cost description 140-155 chars (got ${costSeo[locale].description.length})`,
    );
  }
});

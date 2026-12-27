import assert from 'node:assert/strict';
import test from 'node:test';
import {
  hreflangPair,
  localeSlugRedirect,
  localizedBare,
} from '../src/i18n/localized-routes.ts';

test('localized slugs pair Spanish and English paths', () => {
  assert.equal(localizedBare('/guia-primera-vez/', 'en'), '/first-time-guide/');
  assert.equal(localizedBare('/en/first-time-guide/', 'es'), '/guia-primera-vez/');
  assert.equal(localizedBare('/seguridad-mujeres', 'en'), '/women-safety/');
  assert.equal(localizedBare('/en/women-safety/', 'es'), '/seguridad-mujeres/');
  assert.equal(localizedBare('/iquitos-vs-valle-sagrado/', 'en'), '/iquitos-vs-sacred-valley/');
  assert.equal(localizedBare('/en/iquitos-vs-sacred-valley/', 'es'), '/iquitos-vs-valle-sagrado/');
  assert.equal(localizedBare('/elegir-retiro-2-5-7-dias/', 'en'), '/2-5-7-day-ayahuasca-retreat-guide/');
  assert.equal(localizedBare('/en/2-5-7-day-ayahuasca-retreat-guide/', 'es'), '/elegir-retiro-2-5-7-dias/');
});

test('shared slugs stay shared', () => {
  assert.equal(localizedBare('/en/safety/', 'es'), '/safety/');
  assert.equal(localizedBare('/safety/', 'en'), '/safety/');
  assert.equal(localizedBare('/en/', 'es'), '/');
  assert.equal(localizedBare('/', 'en'), '/');
});

test('wrong-locale slugs redirect and hreflang uses the real pair', () => {
  assert.equal(localeSlugRedirect('/first-time-guide/'), '/guia-primera-vez/');
  assert.equal(localeSlugRedirect('/en/guia-primera-vez/'), '/en/first-time-guide/');
  assert.equal(localeSlugRedirect('/2-5-7-day-ayahuasca-retreat-guide/'), '/elegir-retiro-2-5-7-dias/');
  assert.equal(localeSlugRedirect('/en/elegir-retiro-2-5-7-dias/'), '/en/2-5-7-day-ayahuasca-retreat-guide/');
  assert.equal(localeSlugRedirect('/guia-primera-vez/'), null);
  assert.equal(localeSlugRedirect('/en/first-time-guide/'), null);
  assert.deepEqual(hreflangPair('/en/women-safety/', 'https://casadeljaguariquitos.com'), [
    { lang: 'es', url: 'https://casadeljaguariquitos.com/seguridad-mujeres/' },
    { lang: 'en', url: 'https://casadeljaguariquitos.com/en/women-safety/' },
    { lang: 'x-default', url: 'https://casadeljaguariquitos.com/seguridad-mujeres/' },
  ]);
  assert.equal(hreflangPair('/safety/', 'https://casadeljaguariquitos.com'), null);
});

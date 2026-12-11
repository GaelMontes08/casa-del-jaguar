import assert from 'node:assert/strict';
import test from 'node:test';
import { APPLICATION_ID_PATTERN, createApplicationId, readArrivalDate } from '../src/utils/application.ts';
import { normalizePromoCode, recognizedPromoCode } from '../src/utils/promo.ts';

test('published promo codes are recognized in either language and any case', () => {
  assert.equal(recognizedPromoCode(' december2026 '), 'DECEMBER2026');
  assert.equal(recognizedPromoCode('Diciembre2026'), 'DICIEMBRE2026');
  assert.equal(normalizePromoCode('  diciembre2026  '), 'DICIEMBRE2026');
  assert.equal(recognizedPromoCode('NOVEMBER2026'), null);
  assert.equal(recognizedPromoCode(''), null);
  assert.equal(recognizedPromoCode('DECEMBER2026EXTRA'), null);
});

test('arrival date comes from separate day, month, and year fields', () => {
  const data = new FormData();
  data.set('arrivalDay', '15');
  data.set('arrivalMonth', '6');
  data.set('arrivalYear', '2030');
  assert.equal(readArrivalDate(data), '2030-06-15');

  const partial = new FormData();
  partial.set('arrivalDay', '2');
  assert.equal(readArrivalDate(partial), 'invalid');

  const swapped = new FormData();
  swapped.set('arrivalDay', '31');
  swapped.set('arrivalMonth', '02');
  swapped.set('arrivalYear', '2030');
  assert.equal(readArrivalDate(swapped), 'invalid');

  const empty = new FormData();
  assert.equal(readArrivalDate(empty), null);

  const legacy = new FormData();
  legacy.set('arrivalDate', '2030-06-15');
  assert.equal(readArrivalDate(legacy), '2030-06-15');
});

test('application references keep a stable shape', () => {
  assert.match(createApplicationId(new Date('2026-12-11T15:00:00Z')), /^CDJ-20261211-[A-F0-9]{8}$/);
  assert.equal(APPLICATION_ID_PATTERN.test('CDJ-20261211-ABCD1234'), true);
  assert.equal(APPLICATION_ID_PATTERN.test('CDJ-20261211-abcd1234'), false);
});

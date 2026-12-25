import assert from 'node:assert/strict';
import test from 'node:test';
import { DEPOSIT_USD, getProgramById, RETREAT_PROGRAMS } from '../src/data/programs.ts';
import { getDepartureDate } from '../src/utils/retreat-dates.ts';
import { buildBookingConfirmationEmail, buildBookingNotificationEmail } from '../src/utils/booking-emails.ts';

test('retreat programs define 2D/1N ($550, no floral bath), 5D/4N ($1,450), and 7D/6N ($2,000) with $100 deposit', () => {
  assert.equal(RETREAT_PROGRAMS.length, 3);
  assert.equal(DEPOSIT_USD, 100);

  const p2 = getProgramById('2d1n');
  assert.equal(p2.priceUsd, 550);
  assert.equal(p2.depositUsd, 100);
  assert.equal(p2.balanceUsd, 450);
  assert.equal(p2.counts.ceremonies, 1);
  assert.equal(p2.counts.nights, 1);
  assert.equal(p2.counts.floralBath, 0);
  assert.equal(p2.counts.massage, 0);

  const p5 = getProgramById('5d4n');
  assert.equal(p5.priceUsd, 1450);
  assert.equal(p5.depositUsd, 100);
  assert.equal(p5.balanceUsd, 1350);
  assert.equal(p5.counts.ceremonies, 3);
  assert.equal(p5.counts.nights, 4);
  assert.equal(p5.counts.floralBath, 1);

  const p7 = getProgramById('7d6n');
  assert.equal(p7.priceUsd, 2000);
  assert.equal(p7.depositUsd, 100);
  assert.equal(p7.balanceUsd, 1900);
  assert.equal(p7.counts.ceremonies, 4);
  assert.equal(p7.counts.nights, 6);
  assert.equal(p7.counts.floralBath, 1);
});

test('getDepartureDate supports 1, 4, and 6 nights and booking emails reflect selected program', () => {
  assert.equal(getDepartureDate('2026-06-10', 1), '2026-06-11');
  assert.equal(getDepartureDate('2026-06-10', 4), '2026-06-14');
  assert.equal(getDepartureDate('2026-06-10', 6), '2026-06-16');

  const payload = {
    locale: /** @type {'en'} */ ('en'),
    applicationId: 'CJ-TEST-2D',
    programId: /** @type {'2d1n'} */ ('2d1n'),
    firstName: 'Ana',
    lastName: 'Lopez',
    email: 'ana@example.com',
    fullPhone: '+51999111222',
    age: 34,
    medications: 'none',
    doctor: 'Dr. Smith',
    answers: {
      antidepressants: 'no',
      pregnancy: 'no',
      heart: 'no',
      bloodPressure: 'no',
      seizures: 'no',
      psychiatric: 'no',
      recentDrugs: 'no',
    },
    arrivalDate: '2026-06-10',
  };

  const conf = buildBookingConfirmationEmail(payload);
  assert.match(conf.html, /2 days and 1 night/i);
  assert.match(conf.html, /\$550 USD/);
  assert.match(conf.html, /\$100 USD/);
  assert.match(conf.html, /June 11, 2026/);

  const notif = buildBookingNotificationEmail(payload);
  assert.match(notif.html, /2 días y 1 noche/);
  assert.match(notif.html, /\$550 USD/);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBookingConfirmationEmail,
  buildBookingNotificationEmail,
} from '../src/utils/booking-emails.ts';
import { isAllowedOrigin } from '../src/utils/api-guard.ts';

const baseSample = {
  applicationId: 'CDJ-20261220-AB12',
  firstName: 'Alex',
  lastName: 'Morgan <script>',
  email: 'alex@example.com',
  fullPhone: '+15551234567',
  age: 34,
  medications: 'None',
  doctor: 'Dr. Smith',
  answers: {
    antidepressants: 'no',
    pregnancy: 'na',
    heart: 'no',
    bloodPressure: 'no',
    seizures: 'no',
    psychiatric: 'no',
    recentDrugs: 'no',
  },
  arrivalDate: '2027-01-15',
};

test('English booking applicants receive an English confirmation email with reference and doctor info', () => {
  const email = buildBookingConfirmationEmail({ ...baseSample, locale: 'en' });
  assert.match(email.subject, /Application Received/);
  assert.match(email.subject, /CDJ-20261220-AB12/);
  assert.match(email.html, /Thank you for your application, Alex/);
  assert.match(email.html, /Dr\. Jairo Zorrilla/);
  assert.doesNotMatch(email.html, /Gracias por tu/);
  assert.doesNotMatch(email.html, /esperás|tenés|Llamanos/i);
});

test('Spanish booking applicants receive neutral Peruvian Spanish (tuteo) confirmation email', () => {
  const email = buildBookingConfirmationEmail({ ...baseSample, locale: 'es' });
  assert.match(email.subject, /Confirmación de Solicitud/);
  assert.match(email.html, /Gracias por tu solicitud, Alex/);
  assert.match(email.html, /Dr\. Jairo Zorrilla/);
  assert.doesNotMatch(email.html, /esperás|tenés|Llamanos/i);
});

test('business notification email escapes HTML inputs and includes reference', () => {
  const email = buildBookingNotificationEmail({ ...baseSample, locale: 'en' });
  assert.match(email.subject, /CDJ-20261220-AB12/);
  assert.ok(email.html.includes('&lt;script&gt;'), 'HTML tags must be escaped');
  assert.ok(!email.html.includes('Morgan <script>'), 'Raw script tags must never appear');
  assert.match(email.html, /Inglés \(EN\)/);
});

test('isAllowedOrigin permits production domain, Vercel previews, localhost, and blocks foreign origins', () => {
  const req = (origin) =>
    new Request('https://casadeljaguariquitos.com/api/booking', {
      method: 'POST',
      headers: origin ? { origin } : {},
    });

  assert.equal(isAllowedOrigin(req('https://casadeljaguariquitos.com')), true);
  assert.equal(isAllowedOrigin(req('https://casa-del-jaguar-preview.vercel.app')), true);
  assert.equal(isAllowedOrigin(req('http://localhost:4321')), true);
  assert.equal(isAllowedOrigin(req(null)), true);
  assert.equal(isAllowedOrigin(req('https://evil-spammer.example')), false);
});

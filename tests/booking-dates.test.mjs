import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';

test('booking validates preferred dates and includes them in both emails', async () => {
  const originalFetch = globalThis.fetch;
  const originalInterval = globalThis.setInterval;
  const intervals = [];
  const emails = [];
  let server;

  try {
    globalThis.fetch = async (url, options) => {
      assert.match(String(url), /^https:\/\/api\.resend\.com\/emails$/);
      emails.push(JSON.parse(options.body));
      return new Response(JSON.stringify({ id: `mock-${emails.length}` }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    };
    globalThis.setInterval = (...args) => {
      const id = originalInterval(...args);
      intervals.push(id);
      return id;
    };
    server = await createServer({
      configFile: false,
      envFile: false,
      server: { middlewareMode: true },
      optimizeDeps: { noDiscovery: true, include: [] },
      resolve: { alias: { '@': path.resolve('src') } },
      define: {
        'import.meta.env.RESEND_API_KEY': JSON.stringify(
          're_calendar_test_only'
        ),
      },
    });
    const { POST } = await server.ssrLoadModule('/src/pages/api/booking.ts');
    let requestId = 0;
    const submit = async (arrival, extra = {}, headers = {}) => {
      const data = new FormData();
      for (const [key, value] of Object.entries({
        firstName: 'Calendar',
        lastName: 'Test',
        email: 'calendar-test@example.com',
        phone: '999123456',
        countryCode: '+51',
        honeypot: '',
        age: '34',
        medications: 'none',
        antidepressants: 'no',
        pregnancy: 'na',
        heart: 'no',
        bloodPressure: 'no',
        seizures: 'no',
        psychiatric: 'no',
        recentDrugs: 'no',
        doctor: 'Dr Ada Example',
      }))
        data.set(key, value);
      for (const [key, value] of Object.entries(extra)) data.set(key, value);
      if (arrival !== undefined) data.set('arrivalDate', arrival);
      return POST({
        request: new Request('http://localhost/api/booking', {
          method: 'POST',
          headers: { 'x-real-ip': `calendar-test-${requestId++}`, ...headers },
          body: data,
        }),
      });
    };

    for (const invalid of [
      '2026-02-30',
      '2000-01-01',
      '<script>',
      '9999-12-26',
    ]) {
      const response = await submit(invalid);
      assert.equal(response.status, 400);
      assert.equal((await response.json()).success, false);
    }
    assert.equal(emails.length, 0);

    const year = new Date().getUTCFullYear() + 2;
    const response = await submit(`${year}-12-29`);
    assert.equal(response.status, 200);
    const payload = await response.json();
    assert.equal(payload.success, true);
    assert.match(payload.applicationId, /^CDJ-\d{8}-[A-F0-9]{8}$/);
    assert.equal(emails.length, 2);
    for (const email of emails) {
      assert.ok(email.html.includes(`29 de diciembre de ${year}`));
      assert.ok(email.html.includes(`4 de enero de ${year + 1}`));
      assert.ok(email.html.includes('Fechas preferidas'));
      assert.ok(email.html.includes('sujetas a confirma'));
      assert.ok(email.html.includes(payload.applicationId));
    }

    const withParts = await submit(undefined, {
      arrivalDay: '29',
      arrivalMonth: '12',
      arrivalYear: String(year),
    });
    assert.equal(withParts.status, 200);
    assert.equal(emails.length, 4);
    assert.ok(emails[2].html.includes(`29 de diciembre de ${year}`));

    const partial = await submit(undefined, { arrivalDay: '2' });
    assert.equal(partial.status, 400);
    assert.equal((await partial.json()).success, false);

    const coded = await submit(undefined, { promoCode: ' diciembre2026 ' });
    assert.equal(coded.status, 200);
    const codedBody = await coded.json();
    assert.equal(codedBody.promoCode, undefined);
    assert.equal(emails.length, 6);
    for (const email of emails.slice(4)) {
      assert.ok(!email.html.includes('DICIEMBRE2026'));
      assert.ok(!email.html.includes('DECEMBER2026'));
      assert.ok(email.html.includes('$2,000 USD'));
      assert.ok(email.html.includes(codedBody.applicationId));
    }

    const stale = await submit(undefined, { promoCode: 'NOVEMBER2026<script>' });
    assert.equal(stale.status, 200);
    assert.equal(emails.length, 8);
    for (const email of emails.slice(6)) {
      assert.ok(!email.html.includes('NOVEMBER2026'));
      assert.ok(!email.html.includes('<script'));
      assert.ok(email.html.includes('$2,000 USD'));
      assert.ok(!email.html.includes('No se aplicó descuento'));
      assert.ok(!email.html.includes('No discount'));
    }

    const htmlResponse = await submit(undefined, {
      medications: 'UNIQUE_MED_SHOULD_NOT_LEAK',
      locale: 'en',
    }, { accept: 'text/html' });
    assert.equal(htmlResponse.status, 200);
    assert.match(htmlResponse.headers.get('content-type') || '', /text\/html/);
    const html = await htmlResponse.text();
    assert.equal(emails.length, 10);
    assert.ok(!html.includes('UNIQUE_MED_SHOULD_NOT_LEAK'));
    assert.match(html, /CDJ-\d{8}-[A-F0-9]{8}/);
    assert.ok(html.includes('paypal.com/sdk/js'));
    assert.ok(html.includes('$2,000 USD'));
    assert.ok(!html.includes('DECEMBER2026'));
    assert.ok(!html.includes('DICIEMBRE2026'));
    assert.ok(!html.includes('UNIQUE_MED_SHOULD_NOT_LEAK'));

    const noDates = await submit(undefined);
    assert.equal(noDates.status, 200);
    assert.equal(emails.length, 12);
    assert.ok(!emails[10].html.includes('Fechas preferidas'));
    assert.ok(!emails[11].html.includes('Fechas preferidas'));

    const nasty = new FormData();
    for (const [key, value] of Object.entries({
      firstName: 'A<b>na',
      lastName: 'Te"st',
      email: 'calendar-test@example.com',
      phone: '999123456',
      countryCode: '+51',
      honeypot: '',
      age: '34',
      medications: 'none <script>',
      antidepressants: 'no',
      pregnancy: 'no',
      heart: 'no',
      bloodPressure: 'no',
      seizures: 'no',
      psychiatric: 'no',
      recentDrugs: 'no',
      doctor: 'Dr "Quote"',
    })) nasty.set(key, value);
    const escaped = await POST({
      request: new Request('http://localhost/api/booking', {
        method: 'POST',
        headers: { 'x-real-ip': 'escape-test' },
        body: nasty,
      }),
    });
    assert.equal(escaped.status, 200);
    assert.equal(emails.length, 14);
    const fresh = emails.slice(12);
    const confirmation = fresh.find((email) =>
      email.to.includes('calendar-test@example.com')
    );
    const notification = fresh.find((email) =>
      email.to.includes('info@casadeljaguariquitos.com')
    );
    assert.ok(confirmation.html.includes('A&lt;b&gt;na'));
    assert.ok(!confirmation.html.includes('A<b>na'));
    assert.ok(notification.html.includes('A&lt;b&gt;na'));
    assert.ok(notification.html.includes('Te&quot;st'));
    assert.ok(!notification.html.includes('A<b>na'));
    assert.ok(confirmation.html.includes('tel:+51917811803'));
    assert.ok(!confirmation.html.includes('tel:+51999123456'));
  } finally {
    if (server) await server.close();
    for (const id of intervals) clearInterval(id);
    globalThis.fetch = originalFetch;
    globalThis.setInterval = originalInterval;
  }
});

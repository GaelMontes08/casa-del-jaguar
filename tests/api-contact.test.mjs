import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';
import {
  buildContactTriageRequest,
  buildContactTriageState,
  DEFAULT_TYPESAFE_MODEL,
  evaluateContactTriage,
  triageContactMessage,
} from '../src/utils/contact-triage.ts';
import { buildContactNotificationEmail } from '../src/utils/contact-emails.ts';

function makeAnswers(overrides = {}) {
  return {
    is_unsolicited_sales_pitch: { type: 'noul', noul: 0.05 },
    is_gibberish_or_bot_filler: { type: 'noul', noul: 0.02 },
    is_scam_or_phishing: { type: 'noul', noul: 0.01 },
    has_retreat_inquiry_intent: { type: 'noul', noul: 0.94 },
    inquiry_topic: {
      type: 'choice',
      choice: 'booking_dates',
      confidence: 0.85,
      probabilities: {
        medical_safety: 0.05,
        booking_dates: 0.82,
        pricing_logistics: 0.08,
        ceremonies_preparation: 0.04,
        press_partnership: 0.01,
      },
    },
    mentions_health_or_medication: { type: 'noul', noul: 0.05 },
    is_time_sensitive: { type: 'noul', noul: 0.1 },
    ...overrides,
  };
}

test('buildContactTriageState maps subject slugs and excludes email/phone PII', () => {
  const state = buildContactTriageState({
    name: '  Elena Vega  ',
    subject: 'retreat',
    message: '  Hello, I would like to know about May dates.  ',
    language: 'en',
  });

  assert.deepEqual(state, {
    sender_name: 'Elena Vega',
    selected_topic: 'Spiritual retreats (7-day program)',
    form_language: 'English',
    message: 'Hello, I would like to know about May dates.',
  });
  assert.equal('email' in state, false);
  assert.equal('phone' in state, false);
});

test('buildContactTriageRequest pins LTSafe model and bundles all 7 atomic questions', () => {
  const payload = buildContactTriageRequest({
    name: 'Carlos Ruiz',
    subject: 'ceremony',
    message: 'Quisiera saber si puedo participar tomando sertralina.',
    language: 'es',
  });

  assert.equal(payload.model, DEFAULT_TYPESAFE_MODEL);
  assert.deepEqual(Object.keys(payload.questions).sort(), [
    'has_retreat_inquiry_intent',
    'inquiry_topic',
    'is_gibberish_or_bot_filler',
    'is_scam_or_phishing',
    'is_time_sensitive',
    'is_unsolicited_sales_pitch',
    'mentions_health_or_medication',
  ]);
});

test('evaluateContactTriage truth table covers spam rejection, borderline review, and clean delivery', () => {
  const clearSpam = evaluateContactTriage(
    makeAnswers({
      is_unsolicited_sales_pitch: { type: 'noul', noul: 0.96 },
      has_retreat_inquiry_intent: { type: 'noul', noul: 0.08 },
    }),
    'en',
  );
  assert.equal(clearSpam.action, 'reject_spam');
  assert.deepEqual(clearSpam.flags.spamSignals, ['unsolicited_sales_pitch']);
  assert.equal(clearSpam.primaryTopic, 'general');
  assert.deepEqual(clearSpam.recommendedGuides, []);

  const contradictorySignals = evaluateContactTriage(
    makeAnswers({
      is_unsolicited_sales_pitch: { type: 'noul', noul: 0.88 },
      has_retreat_inquiry_intent: { type: 'noul', noul: 0.78 },
    }),
    'en',
  );
  assert.equal(contradictorySignals.action, 'deliver_review');
  assert.equal(contradictorySignals.priority, 'review');

  const borderlineSpam = evaluateContactTriage(
    makeAnswers({
      is_gibberish_or_bot_filler: { type: 'noul', noul: 0.52 },
      has_retreat_inquiry_intent: { type: 'noul', noul: 0.45 },
    }),
    'es',
  );
  assert.equal(borderlineSpam.action, 'deliver_review');
  assert.deepEqual(borderlineSpam.flags.borderlineSpamSignals, ['gibberish_or_bot_filler']);
  assert.equal(borderlineSpam.primaryTopic, 'general');

  const cleanMultiTopic = evaluateContactTriage(
    makeAnswers({
      inquiry_topic: {
        type: 'choice',
        choice: 'booking_dates',
        confidence: 0.55,
        probabilities: {
          medical_safety: 0.04,
          booking_dates: 0.62,
          pricing_logistics: 0.3,
          ceremonies_preparation: 0.03,
          press_partnership: 0.01,
        },
      },
      mentions_health_or_medication: { type: 'noul', noul: 0.91 },
    }),
    'es',
  );
  assert.equal(cleanMultiTopic.action, 'deliver');
  assert.equal(cleanMultiTopic.priority, 'high');
  assert.equal(cleanMultiTopic.primaryTopic, 'booking_dates');
  assert.deepEqual(cleanMultiTopic.secondaryTopics, ['pricing_logistics']);
  assert.ok(
    cleanMultiTopic.recommendedGuides.some((g) => g.url === 'https://casadeljaguariquitos.com/safety/'),
    'Health mentions should surface the Spanish safety guide',
  );
});

test('companion Noul gates Choice topic and low primary probability yields suggestedTopic', () => {
  const noInquiryIntent = evaluateContactTriage(
    makeAnswers({
      has_retreat_inquiry_intent: { type: 'noul', noul: 0.2 },
    }),
    'en',
  );
  assert.equal(noInquiryIntent.primaryTopic, 'general');
  assert.equal(noInquiryIntent.suggestedTopic, null);

  const ambiguousTopic = evaluateContactTriage(
    makeAnswers({
      inquiry_topic: {
        type: 'choice',
        choice: 'ceremonies_preparation',
        confidence: 0.2,
        probabilities: {
          medical_safety: 0.2,
          booking_dates: 0.25,
          pricing_logistics: 0.15,
          ceremonies_preparation: 0.38,
          press_partnership: 0.02,
        },
      },
    }),
    'en',
  );
  assert.equal(ambiguousTopic.primaryTopic, 'general');
  assert.equal(ambiguousTopic.suggestedTopic, 'ceremonies_preparation');
});

test('triageContactMessage surfaces API errors explicitly instead of fabricating answers', async () => {
  const failingClient = {
    systemOne() {
      return {
        withResponse: async () => {
          throw new Error('503 Service Unavailable');
        },
      };
    },
  };

  const result = await triageContactMessage(
    {
      name: 'Ana Lopez',
      subject: 'retreat',
      message: 'Hola, quiero saber precios para julio por favor.',
      language: 'es',
    },
    {
      apiKey: 'ts_test_key',
      client: failingClient,
    },
  );

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.match(result.error, /503/);
    assert.equal(result.requestPayload.state.sender_name, 'Ana Lopez');
  }
});

test('buildContactNotificationEmail escapes HTML and includes triage summary and error states', () => {
  const decision = evaluateContactTriage(
    makeAnswers({
      inquiry_topic: {
        type: 'choice',
        choice: 'medical_safety',
        confidence: 0.9,
        probabilities: {
          medical_safety: 0.92,
          booking_dates: 0.04,
          pricing_logistics: 0.02,
          ceremonies_preparation: 0.01,
          press_partnership: 0.01,
        },
      },
      mentions_health_or_medication: { type: 'noul', noul: 0.95 },
    }),
    'en',
  );

  const email = buildContactNotificationEmail({
    name: 'Sam <script>alert(1)</script>',
    email: 'sam@example.com',
    phone: '',
    subject: 'ceremony',
    message: 'I take Lexapro 10mg daily. Is the retreat safe for me?',
    language: 'en',
    triage: { status: 'ok', model: 'jev-1.16.0', decision },
  });

  assert.match(email.subject, /\[PRIORITY · HEALTH\] \[Medical \/ Safety\]/);
  assert.ok(email.html.includes('&lt;script&gt;'));
  assert.ok(!email.html.includes('<script>alert(1)</script>'));
  assert.ok(email.html.includes('Dr. Jairo Zorrilla'));
  assert.ok(email.html.includes('https://casadeljaguariquitos.com/en/safety/'));

  const errorEmail = buildContactNotificationEmail({
    name: 'Lucia Torres',
    email: 'lucia@example.com',
    phone: '+51999111222',
    subject: 'other',
    message: 'Quisiera consultar por disponibilidad para noviembre.',
    language: 'es',
    triage: { status: 'error', error: 'timeout' },
  });
  assert.match(errorEmail.subject, /\[SIN TRIAGE — REVISAR\]/);
  assert.ok(errorEmail.html.includes('Triage automático no disponible'));
});

test('POST /api/contact integrates TypeSafe triage, rejects clear spam, tags valid inquiries, and handles triage errors', async () => {
  const originalFetch = globalThis.fetch;
  const originalConsoleError = console.error;
  const originalConsoleInfo = console.info;
  let server;
  let nextTypesafeResponse;
  const typesafeRequests = [];
  const resendEmails = [];
  const resendContacts = [];

  try {
    console.error = () => {};
    console.info = () => {};
    globalThis.fetch = async (url, options = {}) => {
      const target = String(url);
      if (target.endsWith('/v1/systemone')) {
        typesafeRequests.push(JSON.parse(String(options.body)));
        return nextTypesafeResponse();
      }
      if (target === 'https://api.resend.com/emails') {
        resendEmails.push(JSON.parse(String(options.body)));
        return new Response(JSON.stringify({ id: `email-${resendEmails.length}` }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      if (target.startsWith('https://api.resend.com/audiences/')) {
        resendContacts.push(JSON.parse(String(options.body)));
        return new Response(JSON.stringify({ id: `contact-${resendContacts.length}` }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      throw new Error(`Unexpected fetch URL in test: ${target}`);
    };

    server = await createServer({
      configFile: false,
      envFile: false,
      server: { middlewareMode: true },
      optimizeDeps: { noDiscovery: true, include: [] },
      resolve: { alias: { '@': path.resolve('src') } },
      define: {
        'import.meta.env.RESEND_API_KEY': JSON.stringify('re_contact_test_only'),
        'import.meta.env.RESEND_AUDIENCE_ID': JSON.stringify('aud_test_only'),
        'import.meta.env.TYPESAFE_API_KEY': JSON.stringify('ts_contact_test_only'),
      },
    });

    const { POST } = await server.ssrLoadModule('/src/pages/api/contact.ts');
    const sendContact = (body) =>
      POST({
        request: new Request('https://casadeljaguariquitos.com/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            origin: 'https://casadeljaguariquitos.com',
          },
          body: JSON.stringify(body),
        }),
      });

    // 1. Clear spam is rejected with 400 and never emailed or synced to Resend audience.
    nextTypesafeResponse = () =>
      new Response(
        JSON.stringify({
          model: 'jev-1.16.0',
          answers: makeAnswers({
            is_unsolicited_sales_pitch: { type: 'noul', noul: 0.97 },
            has_retreat_inquiry_intent: { type: 'noul', noul: 0.04 },
          }),
          usage: { input_tokens: 420, output_tokens: 40 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );

    const spamRes = await sendContact({
      name: 'Growth Agency',
      email: 'seo@agency.example',
      subject: 'other',
      language: 'en',
      message: 'We can get casadeljaguariquitos.com to #1 on Google with 500 high-DA backlinks!',
    });
    assert.equal(spamRes.status, 400);
    assert.equal(resendEmails.length, 0);
    assert.equal(resendContacts.length, 0);
    assert.equal(typesafeRequests.length, 1);
    assert.equal(typesafeRequests[0].model, 'jev-1.16.0');
    assert.equal('email' in typesafeRequests[0].state, false);

    // 2. Genuine ALL-CAPS guest message (which the old heuristic blocked!) delivers cleanly with tags & audience sync.
    nextTypesafeResponse = () =>
      new Response(
        JSON.stringify({
          model: 'jev-1.16.0',
          answers: makeAnswers({
            inquiry_topic: {
              type: 'choice',
              choice: 'medical_safety',
              confidence: 0.91,
              probabilities: {
                medical_safety: 0.93,
                booking_dates: 0.04,
                pricing_logistics: 0.01,
                ceremonies_preparation: 0.01,
                press_partnership: 0.01,
              },
            },
            mentions_health_or_medication: { type: 'noul', noul: 0.94 },
          }),
          usage: { input_tokens: 430, output_tokens: 40 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );

    const capsGuestRes = await sendContact({
      name: 'Maria Gomez',
      email: 'maria@example.com',
      phone: '+51988111222',
      subject: 'ceremony',
      language: 'es',
      message: 'HOLA BUENAS TARDES, TOMO SERTRALINA 50MG Y QUIERO SABER SI PUEDO ASISTIR AL RETIRO.',
    });
    assert.equal(capsGuestRes.status, 200);
    assert.equal(resendEmails.length, 1);
    assert.equal(resendContacts.length, 1);
    assert.match(resendEmails[0].subject, /\[PRIORIDAD · SALUD\] \[Salud \/ Medicación\]/);
    assert.ok(resendEmails[0].html.includes('https://casadeljaguariquitos.com/safety/'));

    // 3. TypeSafe API failure delivers explicitly flagged for manual review and skips audience sync.
    nextTypesafeResponse = () =>
      new Response(JSON.stringify({ error: { message: 'upstream unavailable' } }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });

    const errRes = await sendContact({
      name: 'John Rivera',
      email: 'john@example.com',
      subject: 'retreat',
      language: 'en',
      message: 'Hi, I am planning to visit Iquitos in August and want to ask about private rooms.',
    });
    assert.equal(errRes.status, 200);
    assert.equal(resendEmails.length, 2);
    assert.equal(resendContacts.length, 1, 'Audience sync must be skipped when triage fails');
    assert.match(resendEmails[1].subject, /\[TRIAGE UNAVAILABLE — REVIEW\]/);
    assert.ok(resendEmails[1].html.includes('Automated triage unavailable'));
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
    console.info = originalConsoleInfo;
    if (server) await server.close();
  }
});

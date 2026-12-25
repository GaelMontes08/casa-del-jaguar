import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import {
  checkRateLimit,
  isAllowedOrigin,
  readEnv,
  verifyTurnstile,
} from '@/utils/api-guard';
import {
  buildContactNotificationEmail,
  type ContactEmailTriageState,
} from '@/utils/contact-emails';
import { triageContactMessage } from '@/utils/contact-triage';

export const prerender = false;

function jsonResponse(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!isAllowedOrigin(request)) {
      return jsonResponse(403, { error: 'Forbidden origin' });
    }

    const rate = await checkRateLimit(request, 'contact', 5, 60 * 60);
    if (!rate.allowed) {
      return jsonResponse(429, { error: 'Too many requests. Please try again later.' });
    }

    const apiKey = readEnv('RESEND_API_KEY');
    if (!apiKey || apiKey === 'placeholder') {
      return jsonResponse(500, { error: 'Email service not configured' });
    }

    const data = (await request.json()) as Record<string, unknown>;
    const name = String(data.name ?? '');
    const email = String(data.email ?? '');
    const phone = String(data.phone ?? '');
    const subject = String(data.subject ?? '');
    const message = String(data.message ?? '');
    const honeypot = String(data.honeypot ?? '');
    const language: 'es' | 'en' = data.language === 'en' ? 'en' : 'es';
    const turnstileToken = String(data['cf-turnstile-response'] ?? data.turnstileToken ?? '');

    if (honeypot) {
      return jsonResponse(200, { success: true, message: 'Message sent.' });
    }

    const turnstileOk = await verifyTurnstile(turnstileToken, request);
    if (!turnstileOk) {
      return jsonResponse(400, {
        error:
          language === 'en'
            ? 'Security check failed. Please refresh and try again.'
            : 'La verificación de seguridad falló. Recarga la página e inténtalo de nuevo.',
      });
    }

    if (!name || !email || !subject || !message) {
      return jsonResponse(400, { error: 'Missing required fields' });
    }

    const nameParts = name.trim().split(/\s+/).filter((p: string) => p.length > 0);
    if (nameParts.length < 2) {
      return jsonResponse(400, { error: 'Please enter your full name (first and last name)' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return jsonResponse(400, { error: 'Invalid email format' });
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 20) {
      return jsonResponse(400, { error: 'Message must be at least 20 characters' });
    }
    if (trimmedMessage.length > 2000) {
      return jsonResponse(400, { error: 'Message must not exceed 2000 characters' });
    }

    const isSpanish = language === 'es';
    const typesafeApiKey = readEnv('TYPESAFE_API_KEY');
    const typesafeModel = readEnv('TYPESAFE_DEFAULT_MODEL') || undefined;
    const typesafeBaseUrl = readEnv('TYPESAFE_BASE_URL') || undefined;

    let triageState: ContactEmailTriageState = { status: 'unconfigured' };
    let shouldSyncAudience = true;

    if (typesafeApiKey && typesafeApiKey !== 'placeholder') {
      const triageResult = await triageContactMessage(
        {
          name,
          subject,
          message: trimmedMessage,
          language,
        },
        {
          apiKey: typesafeApiKey,
          model: typesafeModel,
          baseURL: typesafeBaseUrl,
        },
      );

      if (!triageResult.ok) {
        console.error('TypeSafe contact triage failed:', {
          error: triageResult.error,
          requestPayload: triageResult.requestPayload,
        });
        triageState = { status: 'error', error: triageResult.error };
        shouldSyncAudience = false;
      } else {
        if (triageResult.decision.action === 'reject_spam') {
          console.info('Contact message rejected by TypeSafe triage:', {
            model: triageResult.model,
            requestId: triageResult.requestId,
            spamSignals: triageResult.decision.flags.spamSignals,
            scores: triageResult.decision.scores,
            requestPayload: triageResult.requestPayload,
          });
          return jsonResponse(400, {
            error: isSpanish
              ? 'Tu mensaje fue marcado como spam. Por favor revísalo e inténtalo de nuevo.'
              : 'Your message was flagged as spam. Please review and try again.',
          });
        }

        triageState = {
          status: 'ok',
          model: triageResult.model,
          decision: triageResult.decision,
        };
        shouldSyncAudience = triageResult.decision.action === 'deliver';
      }
    }

    const emailContent = buildContactNotificationEmail({
      name,
      email,
      phone,
      subject,
      message: trimmedMessage,
      language,
      triage: triageState,
    });

    const resend = new Resend(apiKey);
    const sendResult = await resend.emails.send({
      from: 'Casa del Jaguar <noreply@casadeljaguariquitos.com>',
      to: ['info@casadeljaguariquitos.com'],
      replyTo: email.trim(),
      subject: emailContent.subject,
      html: emailContent.html,
    });

    if (sendResult.error || !sendResult.data?.id) {
      console.error('Resend contact notification failed:', sendResult.error);
      return jsonResponse(502, {
        error: isSpanish
          ? 'No pudimos enviar tu mensaje en este momento. Inténtalo de nuevo o escríbenos por WhatsApp.'
          : 'Could not send your message right now. Please try again or message us on WhatsApp.',
      });
    }

    const audienceId = readEnv('RESEND_AUDIENCE_ID');
    if (audienceId && shouldSyncAudience) {
      try {
        await resend.contacts.create({
          email: email.trim(),
          firstName: nameParts[0],
          lastName: nameParts.slice(1).join(' '),
          audienceId,
        });
      } catch {
        // Audience sync is optional; do not fail the contact request.
      }
    }

    const successMessage = isSpanish
      ? 'Mensaje enviado exitosamente. Te contactaremos pronto.'
      : 'Message sent successfully. We will contact you soon.';

    return jsonResponse(200, {
      success: true,
      message: successMessage,
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return jsonResponse(500, {
      error: 'Failed to send message. Please try again later.',
    });
  }
};

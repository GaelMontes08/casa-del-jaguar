import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { escapeHtml } from '@/utils/html';
import {
  checkRateLimit,
  isAllowedOrigin,
  readEnv,
  verifyTurnstile,
} from '@/utils/api-guard';

export const prerender = false;

function isSpam(message: string): boolean {
  if ((message.match(/https?:\/\/|www\./gi) || []).length > 2) return true;
  const words = message.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  if (words.length > 10 && new Set(words).size / words.length < 0.3) return true;
  const letters = message.replace(/[^a-zA-Z]/g, '');
  if (letters.length > 20 && (message.match(/[A-Z]/g) || []).length / letters.length > 0.7) return true;
  return false;
}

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
    const language = data.language === 'en' ? 'en' : 'es';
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

    if (isSpam(trimmedMessage)) {
      return jsonResponse(400, {
        error: 'Your message was flagged as spam. Please review and try again.',
      });
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone.trim());
    const safeSubject = escapeHtml(subject.trim());
    const safeMessage = escapeHtml(trimmedMessage).replace(/\n/g, '<br>');

    const isSpanish = language === 'es';
    const safeSubjectLine = subject.replace(/[\r\n]/g, ' ').slice(0, 200);
    const emailSubject = isSpanish
      ? `Nuevo mensaje de contacto: ${safeSubjectLine}`
      : `New contact message: ${safeSubjectLine}`;

    const emailTemplate = isSpanish
      ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #D99D55; margin: 0; font-size: 24px;">Casa del Jaguar</h1>
            <p style="color: #666; margin: 5px 0 0 0;">Nuevo mensaje de contacto</p>
          </div>
          <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Información de contacto</h2>
            <p style="margin: 8px 0; color: #555;"><strong>Nombre:</strong> ${safeName}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #D99D55;">${safeEmail}</a></p>
            <p style="margin: 8px 0; color: #555;"><strong>Teléfono:</strong> ${safePhone || 'No proporcionado'}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Asunto:</strong> ${safeSubject}</p>
          </div>
          <div style="background-color: #fff; padding: 20px; border-left: 4px solid #D99D55;">
            <h3 style="color: #333; margin: 0 0 10px 0; font-size: 16px;">Mensaje:</h3>
            <p style="color: #555; line-height: 1.6; margin: 0;">${safeMessage}</p>
          </div>
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #999; font-size: 12px; margin: 0;">Este mensaje fue enviado desde el formulario de contacto de Casa del Jaguar</p>
          </div>
        </div>
      </div>
    `
      : `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #D99D55; margin: 0; font-size: 24px;">Casa del Jaguar</h1>
            <p style="color: #666; margin: 5px 0 0 0;">New contact message</p>
          </div>
          <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Contact Information</h2>
            <p style="margin: 8px 0; color: #555;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #D99D55;">${safeEmail}</a></p>
            <p style="margin: 8px 0; color: #555;"><strong>Phone:</strong> ${safePhone || 'Not provided'}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Subject:</strong> ${safeSubject}</p>
          </div>
          <div style="background-color: #fff; padding: 20px; border-left: 4px solid #D99D55;">
            <h3 style="color: #333; margin: 0 0 10px 0; font-size: 16px;">Message:</h3>
            <p style="color: #555; line-height: 1.6; margin: 0;">${safeMessage}</p>
          </div>
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #999; font-size: 12px; margin: 0;">This message was sent from the Casa del Jaguar contact form</p>
          </div>
        </div>
      </div>
    `;

    const resend = new Resend(apiKey);
    const sendResult = await resend.emails.send({
      from: 'Casa del Jaguar <noreply@casadeljaguariquitos.com>',
      to: ['info@casadeljaguariquitos.com'],
      replyTo: email.trim(),
      subject: emailSubject,
      html: emailTemplate,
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
    if (audienceId) {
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

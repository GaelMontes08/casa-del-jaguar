import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { checkRateLimit, isAllowedOrigin, readEnv } from '@/utils/api-guard';
import { escapeHtml } from '@/utils/html';

export const prerender = false;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!isAllowedOrigin(request)) {
      return new Response(JSON.stringify({ success: false, error: 'Forbidden origin' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      });
    }

    const rate = await checkRateLimit(request, 'newsletter', 5, 60 * 60);
    if (!rate.allowed) {
      return new Response(
        JSON.stringify({ success: false, error: 'Too many requests. Please try again later.' }),
        { status: 429, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
      );
    }

    const contentType = request.headers.get('content-type') ?? '';
    let payload: Record<string, unknown>;
    if (contentType.includes('application/json')) {
      payload = (await request.json()) as Record<string, unknown>;
    } else {
      const form = await request.formData();
      payload = Object.fromEntries(form.entries());
    }

    const locale = payload.locale === 'en' ? 'en' : 'es';
    const honeypot = String(payload.honeypot ?? '').trim();
    if (honeypot) {
      return new Response(
        JSON.stringify({
          success: true,
          message: locale === 'en' ? 'Subscribed.' : 'Suscripción confirmada.',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
      );
    }

    const email = String(payload.email ?? '').trim().toLowerCase();
    const firstName = String(payload.firstName ?? '').trim().slice(0, 80);
    const lastName = String(payload.lastName ?? '').trim().slice(0, 80);

    if (!email || !EMAIL_REGEX.test(email)) {
      return new Response(
        JSON.stringify({
          success: false,
          error: locale === 'en' ? 'Please enter a valid email address.' : 'Por favor, ingresa un correo electrónico válido.',
        }),
        { status: 400, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
      );
    }

    const apiKey = readEnv('RESEND_API_KEY');
    if (!apiKey || apiKey === 'placeholder') {
      return new Response(
        JSON.stringify({
          success: false,
          error: locale === 'en' ? 'Newsletter service is temporarily unavailable.' : 'El servicio de suscripción no está disponible en este momento.',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
      );
    }

    const resend = new Resend(apiKey);
    const audienceId = readEnv('RESEND_AUDIENCE_ID');

    if (audienceId) {
      const contactResult = await resend.contacts.create({
        email,
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        audienceId,
      });
      if (contactResult.error) {
        console.error('Resend newsletter contact error:', contactResult.error);
        return new Response(
          JSON.stringify({
            success: false,
            error: locale === 'en' ? 'Could not save your subscription. Please try again.' : 'No pudimos guardar tu suscripción. Inténtalo de nuevo.',
          }),
          { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
        );
      }
    } else {
      const notify = await resend.emails.send({
        from: 'Casa del Jaguar <noreply@casadeljaguariquitos.com>',
        to: ['info@casadeljaguariquitos.com'],
        subject: 'Nueva suscripción al boletín - Casa del Jaguar',
        html: `<p><strong>Correo:</strong> ${escapeHtml(email)}</p><p><strong>Nombre:</strong> ${escapeHtml(`${firstName} ${lastName}`.trim() || 'No proporcionado')}</p><p><strong>Idioma:</strong> ${locale.toUpperCase()}</p>`,
      });
      if (notify.error) {
        console.error('Resend newsletter notify error:', notify.error);
        return new Response(
          JSON.stringify({
            success: false,
            error: locale === 'en' ? 'Could not save your subscription. Please try again.' : 'No pudimos guardar tu suscripción. Inténtalo de nuevo.',
          }),
          { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
        );
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message:
          locale === 'en'
            ? 'Thank you for subscribing to Casa del Jaguar updates.'
            : 'Gracias por suscribirte al boletín de Casa del Jaguar.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
    );
  } catch (error) {
    console.error('Newsletter API error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Could not process subscription. Please try again later.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } },
    );
  }
};

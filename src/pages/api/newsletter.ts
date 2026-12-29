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
    const source = String(payload.source ?? 'website').trim().slice(0, 64) || 'website';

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
        subject: `Nueva suscripción Kit 14 Días (${source}) - Casa del Jaguar`,
        html: `<p><strong>Correo:</strong> ${escapeHtml(email)}</p><p><strong>Nombre:</strong> ${escapeHtml(`${firstName} ${lastName}`.trim() || 'No proporcionado')}</p><p><strong>Idioma:</strong> ${locale.toUpperCase()}</p><p><strong>Origen:</strong> ${escapeHtml(source)}</p>`,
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

    // Deliver the instant 14-Day Preparation, Dieta & Iquitos Packing Guide (non-blocking)
    try {
      const safeName = escapeHtml(firstName);
      const greeting =
        locale === 'en'
          ? safeName
            ? `Hello ${safeName},`
            : 'Hello,'
          : safeName
            ? `Hola ${safeName},`
            : 'Hola,';

      const welcomeSubject =
        locale === 'en'
          ? 'Your 14-Day Ayahuasca Preparation & Iquitos Packing Kit — Casa del Jaguar'
          : 'Tu Kit de Preparación de 14 Días y Equipaje para Iquitos — Casa del Jaguar';

      const welcomeHtml =
        locale === 'en'
          ? `<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1A110B;background:#FAF6EE;padding:28px;border-radius:14px;border:1px solid #E3D6C1;">
              <p style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9A6B12;margin:0 0 8px;">Casa del Jaguar · Calle Jaén 454, Iquitos</p>
              <h1 style="font-size:24px;line-height:1.25;margin:0 0 16px;color:#1A110B;">Your 14-Day Preparation &amp; Iquitos Packing Kit</h1>
              <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.65;margin:0 0 18px;">${greeting} Thank you for requesting our preparation checklist. Below is the core framework we share with guests before traveling to Iquitos.</p>
              <div style="background:#FFFFFF;border:1px solid #E5DAC8;border-radius:10px;padding:18px;margin:0 0 16px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
                <p style="margin:0 0 8px;font-weight:bold;color:#1A110B;">1. 14-Day Pre-Retreat Dieta</p>
                <p style="margin:0 0 10px;"><strong>Eat cleanly:</strong> steamed fish or poultry, quinoa, rice, oats, eggs, fresh vegetables, and low-acid fruits with minimal salt.</p>
                <p style="margin:0;"><strong>Pause for 14 days:</strong> alcohol, recreational substances, pork, cured/red meats, aged cheeses, fermented foods (soy sauce, kombucha), spicy chiles, excess caffeine, and refined sugar. Sexual abstinence 3 days before and 3 days after ceremony.</p>
              </div>
              <div style="background:#FFFFFF;border:1px solid #E5DAC8;border-radius:10px;padding:18px;margin:0 0 16px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
                <p style="margin:0 0 8px;font-weight:bold;color:#1A110B;">2. Medications &amp; Physician Screening (4–6 Weeks Ahead)</p>
                <p style="margin:0;">Never stop prescription medications (SSRIs, SNRIs, MAOIs, mood stabilizers, St. John's wort, 5-HTP) on your own—only with your prescribing doctor. Dr. Jairo Zorrilla reviews every intake application before we confirm a spot, and our $100 USD PayPal deposit is 100% refunded if your application cannot be approved.</p>
              </div>
              <div style="background:#FFFFFF;border:1px solid #E5DAC8;border-radius:10px;padding:18px;margin:0 0 20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
                <p style="margin:0 0 8px;font-weight:bold;color:#1A110B;">3. Iquitos Packing Essentials</p>
                <p style="margin:0;">Light breathable cotton clothing, unscented natural soap and deodorant during dieta days, a small flashlight/headlamp with red filter, journal, and clean crisp USD bills if paying your remaining balance in cash on arrival.</p>
              </div>
              <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7;margin:0 0 20px;">
                <strong>Bookmark the full interactive guides:</strong><br/>
                • <a href="https://casadeljaguariquitos.com/en/diet/" style="color:#8A5A00;">Searchable 14-Day Allowed &amp; Avoid Food Checker</a><br/>
                • <a href="https://casadeljaguariquitos.com/en/ayahuasca-retreat-packing-list-iquitos/" style="color:#8A5A00;">Complete Iquitos Packing List</a><br/>
                • <a href="https://casadeljaguariquitos.com/en/2-5-7-day-ayahuasca-retreat-guide/" style="color:#8A5A00;">2-Day ($550) vs. 5-Day ($1,450) vs. 7-Day ($2,000) Matcher</a><br/>
                • <a href="https://casadeljaguariquitos.com/en/booking/" style="color:#8A5A00;">Confidential Health Application ($100 Refundable Deposit)</a>
              </p>
              <p style="font-family:Arial,sans-serif;font-size:13px;line-height:1.6;color:#4A3A2E;margin:0;">Have a question about medications, dates, or shared-room pricing for two guests? Reply to this email or message us directly on WhatsApp at <a href="https://wa.me/51917811803" style="color:#8A5A00;">+51 917 811 803</a>.</p>
            </div>`
          : `<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1A110B;background:#FAF6EE;padding:28px;border-radius:14px;border:1px solid #E3D6C1;">
              <p style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9A6B12;margin:0 0 8px;">Casa del Jaguar · Calle Jaén 454, Iquitos</p>
              <h1 style="font-size:24px;line-height:1.25;margin:0 0 16px;color:#1A110B;">Tu Kit de Preparación de 14 Días y Equipaje para Iquitos</h1>
              <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.65;margin:0 0 18px;">${greeting} Gracias por solicitar nuestra guía práctica. Aquí tienes el resumen esencial que compartimos con cada huésped antes de viajar a Iquitos.</p>
              <div style="background:#FFFFFF;border:1px solid #E5DAC8;border-radius:10px;padding:18px;margin:0 0 16px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
                <p style="margin:0 0 8px;font-weight:bold;color:#1A110B;">1. Dieta Previa de 14 Días</p>
                <p style="margin:0 0 10px;"><strong>Sí puedes comer:</strong> pescado o aves al vapor o a la plancha, quinua, arroz, avena, huevos, verduras frescas y frutas suaves con muy poca sal.</p>
                <p style="margin:0;"><strong>Pausa por 14 días:</strong> alcohol, sustancias recreativas, cerdo, carnes rojas o embutidos, quesos maduros, fermentados (salsa de soya, kombucha), picante, exceso de cafeína y azúcar refinada. Abstinencia sexual 3 días antes y 3 días después de ceremonia.</p>
              </div>
              <div style="background:#FFFFFF;border:1px solid #E5DAC8;border-radius:10px;padding:18px;margin:0 0 16px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
                <p style="margin:0 0 8px;font-weight:bold;color:#1A110B;">2. Medicamentos y Revisión Médica (4 a 6 Semanas Antes)</p>
                <p style="margin:0;">Nunca suspendas medicamentos recetados (ISRS, antidepresivos, estabilizadores, hierba de San Juan, 5-HTP) por tu cuenta: consúltalo siempre con tu médico. El Dr. Jairo Zorrilla revisa cada solicitud antes de confirmar plaza, y el depósito de $100 USD es 100% reembolsable si no eres apto.</p>
              </div>
              <div style="background:#FFFFFF;border:1px solid #E5DAC8;border-radius:10px;padding:18px;margin:0 0 20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
                <p style="margin:0 0 8px;font-weight:bold;color:#1A110B;">3. Equipaje Esencial para Iquitos</p>
                <p style="margin:0;">Ropa ligera de algodón transpirable, jabón y desodorante naturales sin perfume fuerte, linterna pequeña con luz roja, cuaderno personal y billetes de USD en buen estado si abonas el saldo en efectivo al llegar.</p>
              </div>
              <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7;margin:0 0 20px;">
                <strong>Guarda nuestras guías interactivas completas:</strong><br/>
                • <a href="https://casadeljaguariquitos.com/diet/" style="color:#8A5A00;">Buscador interactivo de alimentos permitidos y a evitar</a><br/>
                • <a href="https://casadeljaguariquitos.com/ayahuasca-retreat-packing-list-iquitos/" style="color:#8A5A00;">Lista completa de equipaje para Iquitos</a><br/>
                • <a href="https://casadeljaguariquitos.com/elegir-retiro-2-5-7-dias/" style="color:#8A5A00;">Selector de 2 días ($550), 5 días ($1,450) o 7 días ($2,000)</a><br/>
                • <a href="https://casadeljaguariquitos.com/booking/" style="color:#8A5A00;">Solicitud confidencial de salud (depósito reembolsable de $100 USD)</a>
              </p>
              <p style="font-family:Arial,sans-serif;font-size:13px;line-height:1.6;color:#4A3A2E;margin:0;">¿Dudas sobre medicamentos, fechas o descuento en habitación compartida para 2 personas? Responde a este correo o escríbenos por WhatsApp al <a href="https://wa.me/51917811803" style="color:#8A5A00;">+51 917 811 803</a>.</p>
            </div>`;

      await resend.emails.send({
        from: 'Casa del Jaguar <noreply@casadeljaguariquitos.com>',
        replyTo: 'info@casadeljaguariquitos.com',
        to: [email],
        subject: welcomeSubject,
        html: welcomeHtml,
      });
    } catch (welcomeError) {
      console.warn('Newsletter welcome email could not be sent:', welcomeError);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message:
          locale === 'en'
            ? 'Check your inbox! We just sent your 14-Day Preparation & Iquitos Packing Kit.'
            : '¡Revisa tu correo! Te enviamos el Kit de Preparación de 14 Días y Equipaje para Iquitos.',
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

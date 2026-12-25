import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { createApplicationId, readArrivalDate } from '@/utils/application';
import { bookingPageHtml, type BookingHtmlOptions } from '@/utils/booking-html';
import { paypalPublicConfig } from '@/utils/paypal-public';
import {
  buildBookingConfirmationEmail,
  buildBookingNotificationEmail,
} from '@/utils/booking-emails';
import {
  checkRateLimit,
  isAllowedOrigin,
  readEnv,
  verifyTurnstile,
} from '@/utils/api-guard';
import { DEFAULT_PROGRAM_ID, isProgramId } from '@/data/programs';

export const prerender = false;

const BUSINESS_PHONE_TEL = '+51917811803';

function clientWantsHtml(request: Request): boolean {
  const accept = request.headers.get('accept') ?? '';
  return accept.includes('text/html') && !accept.includes('application/json');
}

function bookingResponse(
  request: Request,
  status: number,
  body: Record<string, unknown>,
  html?: Partial<BookingHtmlOptions>,
): Response {
  if (clientWantsHtml(request)) {
    const locale = html?.locale === 'en' ? 'en' : 'es';
    return new Response(
      bookingPageHtml({
        locale,
        ok: status >= 200 && status < 300,
        error: typeof body.error === 'string' ? body.error : html?.error,
        applicationId: html?.applicationId,
        clientId: html?.clientId,
        buttonId: html?.buttonId,
      }),
      {
        status,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex',
        },
      },
    );
  }

  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!isAllowedOrigin(request)) {
      return bookingResponse(request, 403, {
        success: false,
        error: 'Forbidden origin.',
      });
    }

    const rate = await checkRateLimit(request, 'booking', 5, 24 * 60 * 60);
    if (!rate.allowed) {
      return bookingResponse(request, 429, {
        success: false,
        rateLimitExceeded: true,
        error: 'You have reached today’s sending limit. Try again tomorrow.',
      });
    }

    const data = await request.formData();
    const locale: 'es' | 'en' = data.get('locale') === 'en' ? 'en' : 'es';

    const apiKey = readEnv('RESEND_API_KEY');
    if (!apiKey || apiKey === 'placeholder') {
      console.error('Resend is not configured. Please check your RESEND_API_KEY environment variable.');
      return bookingResponse(
        request,
        500,
        {
          success: false,
          error:
            locale === 'en'
              ? 'Email service is not configured. Please contact support.'
              : 'El servicio de correo no está configurado. Contáctanos por WhatsApp o teléfono.',
        },
        { locale },
      );
    }

    const honeypot = String(data.get('honeypot') ?? '');
    if (honeypot) {
      return bookingResponse(request, 200, { success: true }, { locale, ok: true });
    }

    const turnstileToken = String(data.get('cf-turnstile-response') ?? '');
    const turnstileOk = await verifyTurnstile(turnstileToken, request);
    if (!turnstileOk) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error:
            locale === 'en'
              ? 'Security check failed. Please refresh and try again.'
              : 'La verificación de seguridad falló. Recarga la página e inténtalo de nuevo.',
        },
        { locale },
      );
    }

    const firstName = String(data.get('firstName') ?? '').trim();
    const lastName = String(data.get('lastName') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const countryCode = String(data.get('countryCode') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const arrival = readArrivalDate(data);

    if (arrival === 'invalid') {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error:
            locale === 'en'
              ? 'Please choose a valid arrival date, today or later (Iquitos time).'
              : 'Elige una fecha de llegada válida, a partir de hoy (hora de Iquitos).',
        },
        { locale },
      );
    }
    const arrivalDate = arrival;

    if (!firstName || !lastName || !email || !phone || !countryCode) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error: locale === 'en' ? 'All fields are required' : 'Todos los campos son requeridos',
        },
        { locale },
      );
    }

    if (firstName.length < 2 || lastName.length < 2) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error:
            locale === 'en'
              ? 'Please write at least a first name and a last name'
              : 'Por favor escribe tu nombre y tu apellido',
        },
        { locale },
      );
    }

    const fullName = `${firstName} ${lastName}`;
    const nameLetters = fullName.replace(/[^a-zA-Z]/g, '');
    if (nameLetters.length > 4 && (fullName.match(/[A-Z]/g) || []).length / nameLetters.length > 0.7) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error: locale === 'en' ? 'Please enter a valid name' : 'Por favor ingresa un nombre válido',
        },
        { locale },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error: locale === 'en' ? 'Invalid email format' : 'Formato de correo inválido',
        },
        { locale },
      );
    }

    const age = Number(data.get('age'));
    if (!Number.isInteger(age) || age < 18 || age > 120) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error: locale === 'en' ? 'Age must be between 18 and 120' : 'La edad debe estar entre 18 y 120 años',
        },
        { locale },
      );
    }

    const medications = String(data.get('medications') ?? '').trim();
    const doctor = String(data.get('doctor') ?? '').trim();
    if (medications.length < 2 || doctor.length < 2) {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error:
            locale === 'en'
              ? 'Medications and doctor contact are required'
              : 'Los medicamentos y el contacto de tu médico son requeridos',
        },
        { locale },
      );
    }

    const yesNoFields = [
      'antidepressants',
      'heart',
      'bloodPressure',
      'seizures',
      'psychiatric',
      'recentDrugs',
    ] as const;
    const answers: Record<string, string> = {};
    for (const field of yesNoFields) {
      const value = String(data.get(field) ?? '');
      if (value !== 'yes' && value !== 'no') {
        return bookingResponse(
          request,
          400,
          {
            success: false,
            error:
              locale === 'en'
                ? 'Please answer every health question'
                : 'Por favor responde todas las preguntas de salud',
          },
          { locale },
        );
      }
      answers[field] = value;
    }

    const pregnancy = String(data.get('pregnancy') ?? '');
    if (pregnancy !== 'yes' && pregnancy !== 'no' && pregnancy !== 'na') {
      return bookingResponse(
        request,
        400,
        {
          success: false,
          error:
            locale === 'en'
              ? 'Please answer the pregnancy question'
              : 'Por favor responde la pregunta sobre embarazo o lactancia',
        },
        { locale },
      );
    }

    const rawProgram = String(data.get('program') ?? '').trim();
    const programId = isProgramId(rawProgram) ? rawProgram : DEFAULT_PROGRAM_ID;

    const applicationId = createApplicationId();
    const fullPhone = `${countryCode}${phone}`;
    const emailPayload = {
      locale,
      applicationId,
      programId,
      firstName,
      lastName,
      email,
      fullPhone,
      age,
      medications,
      doctor,
      answers: {
        antidepressants: answers.antidepressants,
        pregnancy,
        heart: answers.heart,
        bloodPressure: answers.bloodPressure,
        seizures: answers.seizures,
        psychiatric: answers.psychiatric,
        recentDrugs: answers.recentDrugs,
      },
      arrivalDate,
      businessPhoneTel: BUSINESS_PHONE_TEL,
    };

    const resend = new Resend(apiKey);
    const notificationContent = buildBookingNotificationEmail(emailPayload);
    const confirmationContent = buildBookingConfirmationEmail(emailPayload);

    const notificationResult = await resend.emails.send({
      from: 'Casa del Jaguar <noreply@casadeljaguariquitos.com>',
      to: ['info@casadeljaguariquitos.com'],
      replyTo: email,
      subject: notificationContent.subject,
      html: notificationContent.html,
    });

    if (notificationResult.error || !notificationResult.data?.id) {
      console.error('Resend booking notification failed:', notificationResult.error);
      return bookingResponse(
        request,
        502,
        {
          success: false,
          error:
            locale === 'en'
              ? 'We could not deliver your application right now. Please try again or message us on WhatsApp.'
              : 'No pudimos entregar tu solicitud en este momento. Inténtalo de nuevo o escríbenos por WhatsApp.',
        },
        { locale },
      );
    }

    let confirmationEmailId: string | null = null;
    try {
      const confirmationResult = await resend.emails.send({
        from: 'Casa del Jaguar <noreply@casadeljaguariquitos.com>',
        to: [email],
        replyTo: 'info@casadeljaguariquitos.com',
        subject: confirmationContent.subject,
        html: confirmationContent.html,
      });
      if (confirmationResult.error) {
        console.error('Resend booking confirmation failed:', confirmationResult.error);
      } else {
        confirmationEmailId = confirmationResult.data?.id ?? null;
      }
    } catch (confirmationError) {
      console.error('Resend booking confirmation threw:', confirmationError);
    }

    const audienceId = readEnv('RESEND_AUDIENCE_ID');
    if (audienceId) {
      try {
        await resend.contacts.create({
          email,
          firstName,
          lastName,
          audienceId,
        });
      } catch {
        // Audience sync is optional; do not fail the booking request.
      }
    }

    const paypal = paypalPublicConfig();
    return bookingResponse(
      request,
      200,
      {
        success: true,
        message:
          locale === 'en'
            ? 'Booking application sent successfully'
            : 'Solicitud de reserva enviada exitosamente',
        notificationId: notificationResult.data.id,
        confirmationId: confirmationEmailId,
        applicationId,
      },
      {
        locale,
        ok: true,
        applicationId,
        clientId: paypal.clientId,
        buttonId: paypal.buttonId,
      },
    );
  } catch (error) {
    console.error('Booking API error:', error);
    return bookingResponse(request, 500, {
      success: false,
      error: 'Failed to send booking request. Please try again.',
    });
  }
};

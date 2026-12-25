import { escapeHtml } from './html.ts';
import { formatRetreatDate, getDepartureDate } from './retreat-dates.ts';
import { DEFAULT_PROGRAM_ID, formatUsd, getProgramById, type ProgramId } from '../data/programs.ts';

export interface BookingEmailData {
  locale: 'es' | 'en';
  applicationId: string;
  programId?: ProgramId;
  firstName: string;
  lastName: string;
  email: string;
  fullPhone: string;
  age: number;
  medications: string;
  doctor: string;
  answers: {
    antidepressants: string;
    pregnancy: string;
    heart: string;
    bloodPressure: string;
    seizures: string;
    psychiatric: string;
    recentDrugs: string;
  };
  arrivalDate: string | null;
  businessPhoneTel?: string;
}

export function buildBookingNotificationEmail(data: BookingEmailData): {
  subject: string;
  html: string;
} {
  const program = getProgramById(data.programId ?? DEFAULT_PROGRAM_ID);
  const programPrice = formatUsd(program.priceUsd);
  const safeFirstName = escapeHtml(data.firstName);
  const safeLastName = escapeHtml(data.lastName);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.fullPhone);
  const safeMedications = escapeHtml(data.medications);
  const safeDoctor = escapeHtml(data.doctor);
  const safeRef = escapeHtml(data.applicationId);

  const preferredDatesHtml = data.arrivalDate
    ? `<div style="background: #fffbf0; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <strong>Fechas preferidas (sujetas a confirmación):</strong>
        <p>Llegada: ${escapeHtml(formatRetreatDate(data.arrivalDate, 'es'))}<br>
        Salida: ${escapeHtml(formatRetreatDate(getDepartureDate(data.arrivalDate, program.nights), 'es'))}<br>
        ${escapeHtml(program.es.duration)} (${escapeHtml(programPrice)})</p>
      </div>`
    : '';

  const healthRows = [
    ['Programa elegido', `${escapeHtml(program.es.duration)} — ${escapeHtml(program.es.name)} (${escapeHtml(programPrice)})`],
    ['Idioma del formulario', data.locale === 'en' ? 'Inglés (EN)' : 'Español (ES)'],
    ['Edad', String(data.age)],
    ['Medicamentos', safeMedications],
    ['Antidepresivos o IMAO', escapeHtml(data.answers.antidepressants)],
    ['Embarazo o lactancia', escapeHtml(data.answers.pregnancy)],
    ['Corazón', escapeHtml(data.answers.heart)],
    ['Presión arterial', escapeHtml(data.answers.bloodPressure)],
    ['Convulsiones', escapeHtml(data.answers.seizures)],
    ['Psicosis, bipolar o esquizofrenia', escapeHtml(data.answers.psychiatric)],
    ['Drogas recientes', escapeHtml(data.answers.recentDrugs)],
    ['Médico', safeDoctor],
  ]
    .map(
      ([label, value]) =>
        `<tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 0; color: #4A5568; font-weight: 600;">${label}</td><td style="padding: 8px 0; color: #2D3748;">${value}</td></tr>`,
    )
    .join('');

  return {
    subject: `Nueva Solicitud de Reserva (${data.applicationId}) - Casa del Jaguar`,
    html: `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f9fa; padding: 20px;">
        <div style="background: linear-gradient(135deg, #D99D55 0%, #B8854A 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">Casa del Jaguar</h1>
          <p style="color: #fffcf6; margin: 10px 0 0 0; font-size: 16px;">Nueva Solicitud de Reserva</p>
        </div>

        <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #2D3748; margin-bottom: 20px; font-size: 22px;">Detalles del Huésped</h2>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 12px 0; color: #4A5568; font-weight: 600; width: 30%;">Nombre:</td>
              <td style="padding: 12px 0; color: #2D3748;">${safeFirstName} ${safeLastName}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 12px 0; color: #4A5568; font-weight: 600;">Email:</td>
              <td style="padding: 12px 0; color: #2D3748;">
                <a href="mailto:${safeEmail}" style="color: #D99D55; text-decoration: none;">${safeEmail}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 12px 0; color: #4A5568; font-weight: 600;">Teléfono:</td>
              <td style="padding: 12px 0; color: #2D3748;">
                <a href="tel:${safePhone}" style="color: #D99D55; text-decoration: none;">${safePhone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 12px 0; color: #4A5568; font-weight: 600;">Fecha:</td>
              <td style="padding: 12px 0; color: #2D3748;">${new Date().toLocaleDateString('es-PE', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                timeZone: 'America/Lima',
              })}</td>
            </tr>
          </table>
          <p style="margin: 0 0 16px;"><strong>Referencia / Reference:</strong> ${safeRef}</p>
          <h2 style="color: #2D3748; margin: 24px 0 12px; font-size: 20px;">Solicitud de salud</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            ${healthRows}
          </table>
          <p style="color: #4A5568;">El retiro de ${escapeHtml(program.es.duration)} cuesta ${escapeHtml(programPrice)}. El saldo (${escapeHtml(formatUsd(program.balanceUsd))}) se paga al llegar. El depósito de $100 USD se devuelve si la solicitud se rechaza por seguridad. La plaza no está confirmada. El botón de PayPal no adjunta la referencia solo: el huésped debe usar el mismo nombre y el mismo correo, y pegar ${safeRef} si PayPal deja una nota.</p>
          ${preferredDatesHtml}

          <div style="background: #f7fafc; padding: 20px; border-radius: 8px; border-left: 4px solid #D99D55;">
            <p style="color: #4A5568; margin: 0; font-style: italic;">
              Recuerda contactar al huésped lo antes posible para confirmar la disponibilidad y coordinar la revisión médica del Dr. Jairo Zorrilla.
            </p>
          </div>

          <div style="text-align: center; margin-top: 30px;">
            <a href="mailto:${safeEmail}" style="background: #D99D55; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;">
              Responder al Huésped
            </a>
          </div>
        </div>

        <div style="text-align: center; margin-top: 20px; color: #718096; font-size: 14px;">
          <p>© ${new Date().getFullYear()} Casa del Jaguar Ayahuasca Ceremonies</p>
        </div>
      </div>
    `,
  };
}

export function buildBookingConfirmationEmail(data: BookingEmailData): {
  subject: string;
  html: string;
} {
  const program = getProgramById(data.programId ?? DEFAULT_PROGRAM_ID);
  const programPrice = formatUsd(program.priceUsd);
  const safeFirstName = escapeHtml(data.firstName);
  const safeRef = escapeHtml(data.applicationId);
  const phoneTel = data.businessPhoneTel ?? '+51917811803';
  const year = new Date().getFullYear();

  if (data.locale === 'en') {
    const preferredDatesHtml = data.arrivalDate
      ? `<div style="background: #fffbf0; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <strong>Preferred dates (subject to confirmation):</strong>
          <p>Arrival: ${escapeHtml(formatRetreatDate(data.arrivalDate, 'en'))}<br>
          Departure: ${escapeHtml(formatRetreatDate(getDepartureDate(data.arrivalDate, program.nights), 'en'))}<br>
          ${escapeHtml(program.en.duration)} (${escapeHtml(programPrice)})</p>
        </div>`
      : '';

    return {
      subject: `Application Received (${data.applicationId}) — Casa del Jaguar`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f9fa; padding: 20px;">
          <div style="background: linear-gradient(135deg, #D99D55 0%, #B8854A 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">Casa del Jaguar</h1>
            <p style="color: #fffcf6; margin: 10px 0 0 0; font-size: 16px;">Ayahuasca Ceremonies · Iquitos, Peru</p>
          </div>

          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #2D3748; margin-bottom: 20px; font-size: 22px;">
              Thank you for your application, ${safeFirstName}
            </h2>

            <p style="color: #4A5568; line-height: 1.6; margin-bottom: 20px;">
              We received your health application for the ${escapeHtml(program.en.duration)} ayahuasca retreat (${escapeHtml(programPrice)}). Dr. Jairo Zorrilla, a general doctor in Iquitos, will review it before your place is confirmed. The refundable $100 USD deposit reserves your spot once your application is accepted, and the remaining balance (${escapeHtml(formatUsd(program.balanceUsd))}) is paid when you arrive at the center. If the ceremony is not safe for you, we refund the $100 USD in full.
            </p>
            <p style="margin: 0 0 16px;"><strong>Application reference:</strong> ${safeRef}</p>
            <p style="color: #4A5568; line-height: 1.6;">
              On the application page you can pay the refundable $100 USD deposit via PayPal. Please use the same name and email address in PayPal, and paste your reference <strong>${safeRef}</strong> if PayPal shows a note field (the hosted button does not attach it automatically).
            </p>
            ${preferredDatesHtml}

            <div style="background: #f0fff4; padding: 20px; border-radius: 8px; border-left: 4px solid #38a169; margin: 20px 0;">
              <h3 style="color: #2f855a; margin: 0 0 10px 0; font-size: 18px;">What happens next</h3>
              <p style="color: #4A5568; margin: 0; line-height: 1.5;">
                Our team and Dr. Jairo Zorrilla will review your answers and reply within 24 hours to:
              </p>
            </div>

            <ul style="color: #4A5568; line-height: 1.6; margin: 20px 0; padding-left: 20px;">
              <li style="margin-bottom: 8px;">Review your health and medication history</li>
              <li style="margin-bottom: 8px;">Confirm availability and whether your spot is approved</li>
              <li style="margin-bottom: 8px;">Refund your $100 USD deposit in full if the ceremony is not safe for you</li>
            </ul>

            <div style="background: #fffbf0; padding: 20px; border-radius: 8px; border-left: 4px solid #D99D55; margin: 20px 0;">
              <h3 style="color: #B8854A; margin: 0 0 10px 0; font-size: 18px;">Important safety reminder</h3>
              <p style="color: #4A5568; margin: 0; line-height: 1.5;">
                Never stop any prescription medication on your own. If you take antidepressants, SSRIs, or other medications, always consult your prescribing doctor first.
              </p>
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #4A5568; margin-bottom: 20px;">If you have any urgent questions, reach us directly:</p>
              <a href="tel:${phoneTel}" style="background: #D99D55; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block; margin-right: 10px;">
                Call Us
              </a>
              <a href="mailto:info@casadeljaguariquitos.com" style="background: #2D3748; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;">
                Email Us
              </a>
            </div>
          </div>

          <div style="text-align: center; margin-top: 20px; color: #718096; font-size: 14px;">
            <p>© ${year} Casa del Jaguar Ayahuasca Ceremonies</p>
            <p>Calle Jaén 454, Iquitos, Loreto, Peru</p>
          </div>
        </div>
      `,
    };
  }

  const preferredDatesHtml = data.arrivalDate
    ? `<div style="background: #fffbf0; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
        <strong>Fechas preferidas (sujetas a confirmación):</strong>
        <p>Llegada: ${escapeHtml(formatRetreatDate(data.arrivalDate, 'es'))}<br>
        Salida: ${escapeHtml(formatRetreatDate(getDepartureDate(data.arrivalDate, program.nights), 'es'))}<br>
        ${escapeHtml(program.es.duration)} (${escapeHtml(programPrice)})</p>
      </div>`
    : '';

  return {
    subject: `Confirmación de Solicitud (${data.applicationId}) — Casa del Jaguar`,
    html: `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f9fa; padding: 20px;">
        <div style="background: linear-gradient(135deg, #D99D55 0%, #B8854A 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">Casa del Jaguar</h1>
          <p style="color: #fffcf6; margin: 10px 0 0 0; font-size: 16px;">Ceremonias de Ayahuasca · Iquitos, Perú</p>
        </div>

        <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #2D3748; margin-bottom: 20px; font-size: 22px;">
            Gracias por tu solicitud, ${safeFirstName}
          </h2>

          <p style="color: #4A5568; line-height: 1.6; margin-bottom: 20px;">
            Recibimos tu solicitud de salud para el retiro de ${escapeHtml(program.es.duration)} (${escapeHtml(programPrice)}). El Dr. Jairo Zorrilla, médico general en Iquitos, va a revisarla antes de confirmar la plaza. El depósito reembolsable de $100 USD reserva tu lugar cuando aceptamos la solicitud y el saldo (${escapeHtml(formatUsd(program.balanceUsd))}) se paga al llegar al centro. Si la ceremonia no es segura para ti, devolvemos los $100 USD completos.
          </p>
          <p style="margin: 0 0 16px;"><strong>Referencia de la solicitud:</strong> ${safeRef}</p>
          <p style="color: #4A5568; line-height: 1.6;">
            En la página de la solicitud puedes pagar el depósito reembolsable de $100 USD por PayPal. Usa el mismo nombre y el mismo correo en PayPal. Si PayPal permite escribir una nota, pega la referencia <strong>${safeRef}</strong> (el botón no la adjunta automáticamente).
          </p>
          ${preferredDatesHtml}

          <div style="background: #f0fff4; padding: 20px; border-radius: 8px; border-left: 4px solid #38a169; margin: 20px 0;">
            <h3 style="color: #2f855a; margin: 0 0 10px 0; font-size: 18px;">Tu solicitud ha sido enviada</h3>
            <p style="color: #4A5568; margin: 0; line-height: 1.5;">
              Nuestro equipo y el Dr. Jairo Zorrilla revisarán tus respuestas y se pondrán en contacto contigo dentro de las próximas 24 horas para:
            </p>
          </div>

          <ul style="color: #4A5568; line-height: 1.6; margin: 20px 0; padding-left: 20px;">
            <li style="margin-bottom: 8px;">Revisar tu historial de salud y medicamentos</li>
            <li style="margin-bottom: 8px;">Confirmarte disponibilidad y si la plaza puede aprobarse</li>
            <li style="margin-bottom: 8px;">Devolver los $100 USD si la rechazamos por seguridad</li>
          </ul>

          <div style="background: #fffbf0; padding: 20px; border-radius: 8px; border-left: 4px solid #D99D55; margin: 20px 0;">
            <h3 style="color: #B8854A; margin: 0 0 10px 0; font-size: 18px;">Recordatorio importante de seguridad</h3>
            <p style="color: #4A5568; margin: 0; line-height: 1.5;">
              No suspendas ningún medicamento por tu cuenta. Si tomas antidepresivos, ISRS u otros fármacos, consúltalo primero con el médico que te los recetó.
            </p>
          </div>

          <div style="text-align: center; margin-top: 30px;">
            <p style="color: #4A5568; margin-bottom: 20px;">Si tienes alguna pregunta urgente, contáctanos directamente:</p>
            <a href="tel:${phoneTel}" style="background: #D99D55; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block; margin-right: 10px;">
              Llámanos
            </a>
            <a href="mailto:info@casadeljaguariquitos.com" style="background: #2D3748; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; display: inline-block;">
              Correo
            </a>
          </div>
        </div>

        <div style="text-align: center; margin-top: 20px; color: #718096; font-size: 14px;">
          <p>© ${year} Casa del Jaguar Ayahuasca Ceremonies</p>
          <p>Calle Jaén 454, Iquitos, Loreto, Perú</p>
        </div>
      </div>
    `,
  };
}

import { escapeHtml } from './html.ts';
import {
  CONTACT_SUBJECT_LABELS,
  type ContactRoutingTopic,
  type ContactTriageDecision,
  type SpamSignal,
} from './contact-triage.ts';

export type ContactEmailTriageState =
  | { status: 'ok'; model: string; decision: ContactTriageDecision }
  | { status: 'error'; error: string }
  | { status: 'unconfigured' };

export interface ContactEmailData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  language: 'es' | 'en';
  triage: ContactEmailTriageState;
}

const TOPIC_LABELS_ES: Record<ContactRoutingTopic, string> = {
  medical_safety: 'Salud / Medicación',
  booking_dates: 'Fechas / Reserva',
  pricing_logistics: 'Precios / Logística',
  ceremonies_preparation: 'Ceremonias / Preparación',
  press_partnership: 'Prensa / Alianzas',
  general: 'Consulta General',
};

const TOPIC_LABELS_EN: Record<ContactRoutingTopic, string> = {
  medical_safety: 'Medical / Safety',
  booking_dates: 'Booking / Dates',
  pricing_logistics: 'Pricing / Logistics',
  ceremonies_preparation: 'Ceremonies / Preparation',
  press_partnership: 'Press / Partnership',
  general: 'General Inquiry',
};

const SPAM_SIGNAL_LABELS_ES: Record<SpamSignal, string> = {
  unsolicited_sales_pitch: 'oferta comercial / SEO no solicitada',
  gibberish_or_bot_filler: 'texto incoherente o relleno automático',
  scam_or_phishing: 'posible estafa o phishing',
};

const SPAM_SIGNAL_LABELS_EN: Record<SpamSignal, string> = {
  unsolicited_sales_pitch: 'unsolicited commercial / SEO pitch',
  gibberish_or_bot_filler: 'gibberish or bot filler',
  scam_or_phishing: 'possible scam or phishing',
};

function formatPercent(prob: number): string {
  return `${Math.round(prob * 100)}%`;
}

function buildSubjectPrefix(triage: ContactEmailTriageState, isSpanish: boolean): string {
  if (triage.status === 'unconfigured') return '';
  if (triage.status === 'error') {
    return isSpanish ? '[SIN TRIAGE — REVISAR] ' : '[TRIAGE UNAVAILABLE — REVIEW] ';
  }

  const { decision } = triage;
  const topicLabels = isSpanish ? TOPIC_LABELS_ES : TOPIC_LABELS_EN;
  const tags: string[] = [];

  if (decision.action === 'deliver_review') {
    tags.push(isSpanish ? 'REVISAR' : 'REVIEW');
  } else if (decision.priority === 'high') {
    if (decision.flags.mentionsHealthOrMedication === 'yes') {
      tags.push(isSpanish ? 'PRIORIDAD · SALUD' : 'PRIORITY · HEALTH');
    } else {
      tags.push(isSpanish ? 'URGENTE' : 'URGENT');
    }
  }

  tags.push(topicLabels[decision.primaryTopic]);
  return tags.map((tag) => `[${tag}]`).join(' ') + ' ';
}

function buildTriageCardHtml(triage: ContactEmailTriageState, isSpanish: boolean): string {
  if (triage.status === 'unconfigured') return '';

  if (triage.status === 'error') {
    return `
      <div style="background-color: #fffbeb; padding: 16px 20px; border-left: 4px solid #d97706; border-radius: 6px; margin-bottom: 20px;">
        <h3 style="color: #92400e; margin: 0 0 6px 0; font-size: 15px;">
          ${isSpanish ? 'Triage automático no disponible' : 'Automated triage unavailable'}
        </h3>
        <p style="color: #78350f; margin: 0; font-size: 13px; line-height: 1.5;">
          ${
            isSpanish
              ? 'TypeSafe no pudo analizar este mensaje. Revisa manualmente si es spam o si menciona medicamentos/fechas urgentes.'
              : 'TypeSafe could not evaluate this message. Please review manually for spam, medications, or urgent travel dates.'
          }
        </p>
      </div>
    `;
  }

  const { decision, model } = triage;
  const topicLabels = isSpanish ? TOPIC_LABELS_ES : TOPIC_LABELS_EN;
  const spamLabels = isSpanish ? SPAM_SIGNAL_LABELS_ES : SPAM_SIGNAL_LABELS_EN;

  const isReview = decision.action === 'deliver_review';
  const isHigh = decision.priority === 'high';
  const bg = isReview ? '#fffbeb' : isHigh ? '#fef2f2' : '#f0fdf4';
  const border = isReview ? '#d97706' : isHigh ? '#dc2626' : '#16a34a';
  const headingColor = isReview ? '#92400e' : isHigh ? '#991b1b' : '#166534';

  const primaryLabel = topicLabels[decision.primaryTopic];
  const secondaryText =
    decision.secondaryTopics.length > 0
      ? decision.secondaryTopics.map((topic) => topicLabels[topic]).join(', ')
      : null;
  const suggestedText = decision.suggestedTopic ? topicLabels[decision.suggestedTopic] : null;

  const notes: string[] = [];
  if (decision.flags.mentionsHealthOrMedication === 'yes') {
    notes.push(
      isSpanish
        ? `Menciona medicamentos o condiciones médicas (${formatPercent(decision.scores.mentionsHealthOrMedication)}) — coordinar con el Dr. Jairo Zorrilla.`
        : `Mentions medications or health conditions (${formatPercent(decision.scores.mentionsHealthOrMedication)}) — coordinate with Dr. Jairo Zorrilla.`,
    );
  }
  if (decision.flags.isTimeSensitive === 'yes') {
    notes.push(
      isSpanish
        ? `Indica viaje próximo o urgencia (${formatPercent(decision.scores.isTimeSensitive)}).`
        : `Indicates imminent travel or urgency (${formatPercent(decision.scores.isTimeSensitive)}).`,
    );
  }
  if (decision.flags.spamSignals.length > 0 || decision.flags.borderlineSpamSignals.length > 0) {
    const allSpam = [...decision.flags.spamSignals, ...decision.flags.borderlineSpamSignals].map(
      (s) => spamLabels[s],
    );
    notes.push(
      isSpanish
        ? `Requiere revisión manual de spam: ${allSpam.join(', ')}.`
        : `Manual spam review suggested: ${allSpam.join(', ')}.`,
    );
  }

  const notesHtml =
    notes.length > 0
      ? `<ul style="margin: 10px 0 0 0; padding-left: 18px; color: #374151; font-size: 13px; line-height: 1.5;">
          ${notes.map((note) => `<li style="margin-bottom: 4px;">${escapeHtml(note)}</li>`).join('')}
        </ul>`
      : '';

  const guidesHtml =
    decision.recommendedGuides.length > 0
      ? `<div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(0,0,0,0.08);">
          <p style="margin: 0 0 6px 0; font-size: 12px; font-weight: 600; color: #4b5563;">
            ${isSpanish ? 'Guías útiles para tu respuesta:' : 'Suggested links for your reply:'}
          </p>
          <p style="margin: 0; font-size: 13px; line-height: 1.6;">
            ${decision.recommendedGuides
              .map(
                (guide) =>
                  `<a href="${escapeHtml(guide.url)}" style="color: #B8854A; text-decoration: underline; margin-right: 12px;">${escapeHtml(guide.label)}</a>`,
              )
              .join('')}
          </p>
        </div>`
      : '';

  return `
    <div style="background-color: ${bg}; padding: 16px 20px; border-left: 4px solid ${border}; border-radius: 6px; margin-bottom: 20px;">
      <h3 style="color: ${headingColor}; margin: 0 0 8px 0; font-size: 15px;">
        ${isSpanish ? 'Resumen de Triage (TypeSafe)' : 'Triage Summary (TypeSafe)'}
      </h3>
      <p style="margin: 4px 0; color: #374151; font-size: 13px;">
        <strong>${isSpanish ? 'Tema detectado:' : 'Detected topic:'}</strong> ${escapeHtml(primaryLabel)}
        ${secondaryText ? ` · <strong>${isSpanish ? 'Temas secundarios:' : 'Secondary:'}</strong> ${escapeHtml(secondaryText)}` : ''}
        ${suggestedText ? ` · <strong>${isSpanish ? 'Sugerido:' : 'Closest:'}</strong> ${escapeHtml(suggestedText)}` : ''}
      </p>
      <p style="margin: 4px 0; color: #6b7280; font-size: 12px;">
        ${isSpanish ? 'Consulta genuina:' : 'Genuine inquiry:'} ${formatPercent(decision.scores.hasRetreatInquiryIntent)} ·
        ${isSpanish ? 'Salud:' : 'Health:'} ${formatPercent(decision.scores.mentionsHealthOrMedication)} ·
        ${isSpanish ? 'Urgencia:' : 'Urgency:'} ${formatPercent(decision.scores.isTimeSensitive)} ·
        ${isSpanish ? 'Modelo:' : 'Model:'} ${escapeHtml(model)}
      </p>
      ${notesHtml}
      ${guidesHtml}
    </div>
  `;
}

export function buildContactNotificationEmail(data: ContactEmailData): {
  subject: string;
  html: string;
} {
  const isSpanish = data.language === 'es';
  const safeName = escapeHtml(data.name.trim());
  const safeEmail = escapeHtml(data.email.trim());
  const safePhone = escapeHtml(data.phone.trim());
  const normalizedSubject = data.subject.trim().toLowerCase();
  const displaySubject = CONTACT_SUBJECT_LABELS[normalizedSubject] ?? data.subject.trim();
  const safeSubject = escapeHtml(displaySubject);
  const safeMessage = escapeHtml(data.message.trim()).replace(/\n/g, '<br>');

  const safeSubjectLine = data.subject.replace(/[\r\n]/g, ' ').trim().slice(0, 200);
  const prefix = buildSubjectPrefix(data.triage, isSpanish);
  const emailSubject = isSpanish
    ? `${prefix}Nuevo mensaje de contacto: ${safeSubjectLine}`
    : `${prefix}New contact message: ${safeSubjectLine}`;

  const triageCardHtml = buildTriageCardHtml(data.triage, isSpanish);

  const html = isSpanish
    ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #D99D55; margin: 0; font-size: 24px;">Casa del Jaguar</h1>
            <p style="color: #666; margin: 5px 0 0 0;">Nuevo mensaje de contacto</p>
          </div>
          ${triageCardHtml}
          <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Información de contacto</h2>
            <p style="margin: 8px 0; color: #555;"><strong>Nombre:</strong> ${safeName}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #D99D55;">${safeEmail}</a></p>
            <p style="margin: 8px 0; color: #555;"><strong>Teléfono:</strong> ${safePhone || 'No proporcionado'}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Asunto elegido:</strong> ${safeSubject}</p>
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
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #D99D55; margin: 0; font-size: 24px;">Casa del Jaguar</h1>
            <p style="color: #666; margin: 5px 0 0 0;">New contact message</p>
          </div>
          ${triageCardHtml}
          <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #333; margin: 0 0 15px 0; font-size: 18px;">Contact Information</h2>
            <p style="margin: 8px 0; color: #555;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #D99D55;">${safeEmail}</a></p>
            <p style="margin: 8px 0; color: #555;"><strong>Phone:</strong> ${safePhone || 'Not provided'}</p>
            <p style="margin: 8px 0; color: #555;"><strong>Selected subject:</strong> ${safeSubject}</p>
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

  return { subject: emailSubject, html };
}

import {
  choice,
  noul,
  TypeSafeClient,
  type RequestOptions,
  type SystemOneResult,
  type Usage,
} from '@typesafe-ai/sdk';

/**
 * Single source of truth for Casa del Jaguar contact-form triage with TypeSafe (Jev).
 *
 * Architecture:
 * - Jev produces atomic, calibrated judgments over the message state in one parallel request.
 * - Application code owns the truth table, thresholds, spam gate, and guide routing.
 * - API failures surface explicitly as `{ ok: false }` — never disguised as "not spam".
 */

/** Pinned LTSafe Jev release for predictable production thresholds. */
export const DEFAULT_TYPESAFE_MODEL = 'jev-1.16.0';

export const CONTACT_TRIAGE_THRESHOLDS = {
  noulYes: 0.7,
  noulNo: 0.3,
  topicPrimaryMin: 0.55,
  topicSecondaryMin: 0.25,
} as const;

export const CONTACT_SUBJECT_LABELS: Record<string, string> = {
  ceremony: 'Information about ayahuasca ceremonies',
  retreat: 'Spiritual retreats (7-day program)',
  integration: 'Integration sessions',
  excursions: 'Amazon excursions',
  other: 'Other inquiry',
};

export const CONTACT_TRIAGE_QUESTIONS = {
  is_unsolicited_sales_pitch: noul(
    'Is `message` an unsolicited commercial pitch, SEO or backlink offer, web-design sales message, or mass marketing promotion?',
    {
      true: 'The sender is trying to sell a service, promote an external website or product, offer SEO/marketing/link-building, or solicit B2B business from Casa del Jaguar.',
      false:
        'The sender is a prospective or past guest, traveler, journalist, or retreat-aligned collaborator writing about Casa del Jaguar or its retreats.',
    },
  ),
  is_gibberish_or_bot_filler: noul(
    'Is `message` nonsensical gibberish, random characters, keyword stuffing, or meaningless bot test filler?',
    {
      true: 'The text consists of random letters, incoherent machine-generated filler, repeated SEO keywords, or placeholder text with no real human request.',
      false:
        'The text is a coherent message written by a person, even if brief, informal, misspelled, or written in ALL CAPS.',
    },
  ),
  is_scam_or_phishing: noul(
    'Is `message` a scam, phishing attempt, cryptocurrency or investment solicitation, or fraudulent threat?',
    {
      true: 'The sender asks for money transfers, promotes crypto or financial schemes, impersonates a legal or platform authority to extract credentials or payments, or tries to lure staff to a suspicious link.',
      false:
        'The message is ordinary retreat communication, including normal questions about retreat pricing, deposits, refunds, or PayPal.',
    },
  ),
  has_retreat_inquiry_intent: noul(
    'Is `message` a genuine inquiry for Casa del Jaguar about its retreats, ceremonies, health safety, booking, pricing, excursions, media interviews, or partnerships?',
    {
      true: 'The sender is asking a question, requesting information, coordinating a stay, requesting a media or podcast interview, or proposing a legitimate collaboration with Casa del Jaguar.',
      false:
        'The message is unsolicited spam, gibberish, a scam, or asks about unrelated products or services that Casa del Jaguar does not offer.',
    },
  ),
  inquiry_topic: choice(
    'Which Casa del Jaguar topic is the sender primarily asking about in `message`?',
    {
      medical_safety:
        'Questions about medications (such as antidepressants, SSRIs, or supplements), medical conditions, mental health, dietary restrictions, or whether ayahuasca is safe for the sender.',
      booking_dates:
        'Checking retreat availability, choosing or changing arrival dates, group size, reserving a spot, or asking about an existing application or deposit.',
      pricing_logistics:
        'Questions about retreat cost, shared-room discounts, airport transfers, urban Iquitos location, cancellations, refunds, or what is included in the stay.',
      ceremonies_preparation:
        'Questions about how ayahuasca ceremonies work, shamans, first-time guidance, solo or women traveler safety, yoga, Hemi-Sync, integration sessions, or Amazon excursions.',
      press_partnership:
        'Media inquiries, filming, podcast interviews, referral partnerships, or volunteer and collaboration proposals.',
    },
  ),
  mentions_health_or_medication: noul(
    'Does `message` mention prescription medications, antidepressants, supplements, medical conditions, pregnancy, or psychiatric history?',
    {
      true: 'The sender mentions taking a medication or supplement, having a physical or mental health condition, being pregnant or nursing, or asks whether a specific health issue is safe with ayahuasca.',
      false:
        'The message does not mention any personal medication, medical condition, pregnancy, or psychiatric history.',
    },
  ),
  is_time_sensitive: noul(
    'Does `message` indicate imminent travel, an urgent deadline, an active booking problem, or acute personal distress needing a prompt reply?',
    {
      true: 'The sender is arriving soon, is already in Peru or Iquitos, reports a payment or booking problem, or expresses urgent distress.',
      false:
        'The sender is researching future dates or asking general informational questions with no stated time pressure.',
    },
  ),
} as const;

export type ContactTriageQuestions = typeof CONTACT_TRIAGE_QUESTIONS;
export type ContactTriageAnswers = SystemOneResult<ContactTriageQuestions>['answers'];
export type ContactInquiryTopic = keyof ContactTriageQuestions['inquiry_topic']['criteria'];
export type ContactRoutingTopic = ContactInquiryTopic | 'general';
export type SpamSignal = 'unsolicited_sales_pitch' | 'gibberish_or_bot_filler' | 'scam_or_phishing';
export type NoulBand = 'yes' | 'unsure' | 'no';

export interface ContactTriageInput {
  name: string;
  subject: string;
  message: string;
  language: 'es' | 'en';
}

export type ContactTriageState = {
  sender_name: string;
  selected_topic: string;
  form_language: 'Spanish' | 'English';
  message: string;
};

export interface ContactTriageRequestPayload {
  model: string;
  state: ContactTriageState;
  questions: ContactTriageQuestions;
}

export interface RecommendedGuide {
  label: string;
  url: string;
}

export interface ContactTriageDecision {
  action: 'reject_spam' | 'deliver_review' | 'deliver';
  priority: 'high' | 'review' | 'normal';
  primaryTopic: ContactRoutingTopic;
  suggestedTopic: ContactInquiryTopic | null;
  secondaryTopics: ContactInquiryTopic[];
  flags: {
    spamSignals: SpamSignal[];
    borderlineSpamSignals: SpamSignal[];
    hasRetreatInquiryIntent: NoulBand;
    mentionsHealthOrMedication: NoulBand;
    isTimeSensitive: NoulBand;
  };
  recommendedGuides: RecommendedGuide[];
  scores: {
    unsolicitedSalesPitch: number;
    gibberishOrBotFiller: number;
    scamOrPhishing: number;
    hasRetreatInquiryIntent: number;
    mentionsHealthOrMedication: number;
    isTimeSensitive: number;
    inquiryTopicChoice: ContactInquiryTopic;
    inquiryTopicProbabilities: Record<ContactInquiryTopic, number>;
  };
}

export type ContactTriageOutcome =
  | {
      ok: true;
      model: string;
      requestId: string | undefined;
      usage: Usage;
      requestPayload: ContactTriageRequestPayload;
      decision: ContactTriageDecision;
    }
  | {
      ok: false;
      error: string;
      requestPayload: ContactTriageRequestPayload;
    };

export function classifyNoul(probability: number): NoulBand {
  if (probability >= CONTACT_TRIAGE_THRESHOLDS.noulYes) return 'yes';
  if (probability <= CONTACT_TRIAGE_THRESHOLDS.noulNo) return 'no';
  return 'unsure';
}

/**
 * Build a minimal, human-readable state for Jev.
 * Intentionally excludes email address, phone number, IP, and tokens.
 */
export function buildContactTriageState(input: ContactTriageInput): ContactTriageState {
  const normalizedSubject = input.subject.trim().toLowerCase();
  return {
    sender_name: input.name.trim(),
    selected_topic: CONTACT_SUBJECT_LABELS[normalizedSubject] ?? input.subject.trim(),
    form_language: input.language === 'en' ? 'English' : 'Spanish',
    message: input.message.trim(),
  };
}

/** Build the exact TypeSafe request payload so callers can log and replay it verbatim. */
export function buildContactTriageRequest(
  input: ContactTriageInput,
  model: string = DEFAULT_TYPESAFE_MODEL,
): ContactTriageRequestPayload {
  return {
    model,
    state: buildContactTriageState(input),
    questions: CONTACT_TRIAGE_QUESTIONS,
  };
}

const SITE_ORIGIN = 'https://casadeljaguariquitos.com';

const GUIDE_CATALOG: Record<
  ContactInquiryTopic,
  Record<'es' | 'en', RecommendedGuide[]>
> = {
  medical_safety: {
    es: [
      { label: 'Seguridad y revisión médica', url: `${SITE_ORIGIN}/safety/` },
      { label: 'Dieta y preparación', url: `${SITE_ORIGIN}/diet/` },
      { label: 'Solicitud de salud', url: `${SITE_ORIGIN}/booking/` },
    ],
    en: [
      { label: 'Safety & medical screening', url: `${SITE_ORIGIN}/en/safety/` },
      { label: 'Diet & preparation', url: `${SITE_ORIGIN}/en/diet/` },
      { label: 'Health application', url: `${SITE_ORIGIN}/en/booking/` },
    ],
  },
  booking_dates: {
    es: [
      { label: 'Calendario de retiros', url: `${SITE_ORIGIN}/calendar/` },
      { label: 'Solicitud de salud y reserva', url: `${SITE_ORIGIN}/booking/` },
    ],
    en: [
      { label: 'Retreat calendar', url: `${SITE_ORIGIN}/en/calendar/` },
      { label: 'Health application & booking', url: `${SITE_ORIGIN}/en/booking/` },
    ],
  },
  pricing_logistics: {
    es: [
      { label: 'Precios e inclusiones', url: `${SITE_ORIGIN}/pricing/` },
      { label: 'Política de cancelación', url: `${SITE_ORIGIN}/cancellation/` },
      { label: 'Centro ceremonial y habitaciones', url: `${SITE_ORIGIN}/resort/` },
    ],
    en: [
      { label: 'Pricing & inclusions', url: `${SITE_ORIGIN}/en/pricing/` },
      { label: 'Cancellation policy', url: `${SITE_ORIGIN}/en/cancellation/` },
      { label: 'Ceremonial center & private rooms', url: `${SITE_ORIGIN}/en/resort/` },
    ],
  },
  ceremonies_preparation: {
    es: [
      { label: 'Ceremonias de ayahuasca', url: `${SITE_ORIGIN}/ayahuasca-ceremonies/` },
      { label: 'Guía para la primera vez', url: `${SITE_ORIGIN}/guia-primera-vez/` },
      { label: 'Mujeres y viajeros solos', url: `${SITE_ORIGIN}/seguridad-mujeres/` },
      { label: 'Excursiones amazónicas', url: `${SITE_ORIGIN}/excursions/` },
    ],
    en: [
      { label: 'Ayahuasca ceremonies', url: `${SITE_ORIGIN}/en/ayahuasca-ceremonies/` },
      { label: 'First-time guide', url: `${SITE_ORIGIN}/en/first-time-guide/` },
      { label: 'Women & solo travelers', url: `${SITE_ORIGIN}/en/women-safety/` },
      { label: 'Amazon excursions', url: `${SITE_ORIGIN}/en/excursions/` },
    ],
  },
  press_partnership: {
    es: [{ label: 'Sobre Casa del Jaguar', url: `${SITE_ORIGIN}/about/` }],
    en: [{ label: 'About Casa del Jaguar', url: `${SITE_ORIGIN}/en/about/` }],
  },
};

function selectRecommendedGuides(
  primaryTopic: ContactRoutingTopic,
  secondaryTopics: ContactInquiryTopic[],
  mentionsHealth: NoulBand,
  language: 'es' | 'en',
): RecommendedGuide[] {
  const topics: ContactInquiryTopic[] = [];
  if (mentionsHealth === 'yes' || primaryTopic === 'medical_safety') {
    topics.push('medical_safety');
  }
  if (primaryTopic !== 'general' && !topics.includes(primaryTopic)) {
    topics.push(primaryTopic);
  }
  for (const secondary of secondaryTopics) {
    if (!topics.includes(secondary)) {
      topics.push(secondary);
    }
  }

  const seen = new Set<string>();
  const guides: RecommendedGuide[] = [];
  for (const topic of topics) {
    for (const guide of GUIDE_CATALOG[topic][language]) {
      if (seen.has(guide.url)) continue;
      seen.add(guide.url);
      guides.push(guide);
      if (guides.length >= 4) return guides;
    }
  }
  return guides;
}

/**
 * Pure decision truth table over Jev's typed answers.
 *
 * Spam gate truth table:
 * - Any spam Noul >= 0.7 AND inquiry intent <= 0.3 -> reject_spam
 * - Any spam Noul >= 0.7 AND inquiry intent >  0.3 -> deliver_review (contradictory signals)
 * - Any spam Noul in (0.3, 0.7)                    -> deliver_review (unsettled band)
 * - All spam Nouls <= 0.3                          -> deliver
 *
 * Companion Noul gate for Choice topic:
 * - Only trust `inquiry_topic` when `has_retreat_inquiry_intent` is 'yes' (>= 0.7).
 * - Require top option probability >= 0.55 for `primaryTopic`; otherwise route as 'general'
 *   while passing the closest pick as `suggestedTopic`.
 */
export function evaluateContactTriage(
  answers: ContactTriageAnswers,
  language: 'es' | 'en',
): ContactTriageDecision {
  const salesProb = answers.is_unsolicited_sales_pitch.noul;
  const gibberishProb = answers.is_gibberish_or_bot_filler.noul;
  const scamProb = answers.is_scam_or_phishing.noul;
  const inquiryProb = answers.has_retreat_inquiry_intent.noul;
  const healthProb = answers.mentions_health_or_medication.noul;
  const urgentProb = answers.is_time_sensitive.noul;

  const spamEntries: [SpamSignal, number][] = [
    ['unsolicited_sales_pitch', salesProb],
    ['gibberish_or_bot_filler', gibberishProb],
    ['scam_or_phishing', scamProb],
  ];

  const spamSignals: SpamSignal[] = [];
  const borderlineSpamSignals: SpamSignal[] = [];
  for (const [signal, prob] of spamEntries) {
    const band = classifyNoul(prob);
    if (band === 'yes') spamSignals.push(signal);
    else if (band === 'unsure') borderlineSpamSignals.push(signal);
  }

  const hasRetreatInquiryIntent = classifyNoul(inquiryProb);
  const mentionsHealthOrMedication = classifyNoul(healthProb);
  const isTimeSensitive = classifyNoul(urgentProb);

  let action: ContactTriageDecision['action'];
  if (spamSignals.length > 0 && hasRetreatInquiryIntent === 'no') {
    action = 'reject_spam';
  } else if (spamSignals.length > 0 || borderlineSpamSignals.length > 0) {
    action = 'deliver_review';
  } else {
    action = 'deliver';
  }

  const topicAnswer = answers.inquiry_topic;
  const topChoice = topicAnswer.choice;
  const topChoiceProb = topicAnswer.probabilities[topChoice] ?? 0;

  let primaryTopic: ContactRoutingTopic = 'general';
  let suggestedTopic: ContactInquiryTopic | null = null;
  let secondaryTopics: ContactInquiryTopic[] = [];

  if (hasRetreatInquiryIntent === 'yes') {
    if (topChoiceProb >= CONTACT_TRIAGE_THRESHOLDS.topicPrimaryMin) {
      primaryTopic = topChoice;
      secondaryTopics = (
        Object.entries(topicAnswer.probabilities) as [ContactInquiryTopic, number][]
      )
        .filter(
          ([topic, prob]) =>
            topic !== topChoice && prob >= CONTACT_TRIAGE_THRESHOLDS.topicSecondaryMin,
        )
        .sort((a, b) => b[1] - a[1])
        .map(([topic]) => topic);
    } else {
      primaryTopic = 'general';
      suggestedTopic = topChoice;
    }
  }

  let priority: ContactTriageDecision['priority'];
  if (mentionsHealthOrMedication === 'yes' || isTimeSensitive === 'yes') {
    priority = 'high';
  } else if (
    action === 'deliver_review' ||
    mentionsHealthOrMedication === 'unsure' ||
    isTimeSensitive === 'unsure'
  ) {
    priority = 'review';
  } else {
    priority = 'normal';
  }

  const recommendedGuides =
    action === 'reject_spam'
      ? []
      : selectRecommendedGuides(primaryTopic, secondaryTopics, mentionsHealthOrMedication, language);

  return {
    action,
    priority,
    primaryTopic,
    suggestedTopic,
    secondaryTopics,
    flags: {
      spamSignals,
      borderlineSpamSignals,
      hasRetreatInquiryIntent,
      mentionsHealthOrMedication,
      isTimeSensitive,
    },
    recommendedGuides,
    scores: {
      unsolicitedSalesPitch: salesProb,
      gibberishOrBotFiller: gibberishProb,
      scamOrPhishing: scamProb,
      hasRetreatInquiryIntent: inquiryProb,
      mentionsHealthOrMedication: healthProb,
      isTimeSensitive: urgentProb,
      inquiryTopicChoice: topChoice,
      inquiryTopicProbabilities: { ...topicAnswer.probabilities },
    },
  };
}

export interface TriageContactOptions {
  apiKey: string;
  model?: string;
  baseURL?: string;
  timeoutMs?: number;
  client?: Pick<TypeSafeClient, 'systemOne'>;
  requestOptions?: RequestOptions;
}

/**
 * Call TypeSafe System One once for all contact triage judgments and run the decision table.
 * Errors are surfaced explicitly in `{ ok: false, error, requestPayload }`.
 */
export async function triageContactMessage(
  input: ContactTriageInput,
  options: TriageContactOptions,
): Promise<ContactTriageOutcome> {
  const model = options.model?.trim() || DEFAULT_TYPESAFE_MODEL;
  const requestPayload = buildContactTriageRequest(input, model);

  try {
    const client =
      options.client ??
      new TypeSafeClient({
        apiKey: options.apiKey,
        baseURL: options.baseURL?.trim() || undefined,
        defaultModel: model,
        timeout: options.timeoutMs ?? 8_000,
        compression: false,
      });

    const { data, requestId } = await client
      .systemOne(requestPayload, options.requestOptions)
      .withResponse();

    const decision = evaluateContactTriage(data.answers, input.language);

    return {
      ok: true,
      model: data.model,
      requestId,
      usage: data.usage,
      requestPayload,
      decision,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      ok: false,
      error: message,
      requestPayload,
    };
  }
}

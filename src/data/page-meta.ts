/**
 * Document titles and meta descriptions for core Spanish and English pages.
 * Layout copies these into <title>, meta description, og:title, and og:description.
 * Titles already include Ayahuasca, Iquitos, and Casa del Jaguar so the layout
 * does not append a second brand suffix.
 */
export type PageMeta = {
  title: string;
  description: string;
};

export type PageKey =
  | 'home'
  | 'ceremonies'
  | 'pricing'
  | 'safety'
  | 'booking'
  | 'faqs'
  | 'prepare'
  | 'about'
  | 'calendar'
  | 'privacy'
  | 'resort'
  | 'contact'
  | 'blog'
  | 'diet'
  | 'cancellation'
  | 'testimonials'
  | 'excursions'
  | 'way'
  | 'terms';

export const pageMeta: Record<'es' | 'en', Record<PageKey, PageMeta>> = {
  en: {
    home: {
      title: 'Ayahuasca Iquitos | Casa del Jaguar Ayahuasca Ceremonies',
      description:
        'Doctor-screened 7-day, 6-night ayahuasca retreat in Iquitos, Peru. Private rooms, 2:1 sober staff, $2,000 USD, and a $100 refundable deposit.',
    },
    ceremonies: {
      title: 'Ayahuasca Ceremonies in Iquitos, Peru | Casa del Jaguar',
      description:
        'Doctor-screened ayahuasca ceremonies in Iquitos with shamans and Denis Montes. 2:1 sober staff and a private room on the 7-day, 6-night retreat.',
    },
    pricing: {
      title: 'Ayahuasca Retreat Price in Iquitos | Casa del Jaguar',
      description:
        'Ayahuasca retreat in Iquitos: $2,000 USD for 7 days and 6 nights. Private room by default, $100 refundable deposit, screening by Dr. Jairo Zorrilla.',
    },
    safety: {
      title: 'Ayahuasca Safety Screening in Iquitos | Casa del Jaguar',
      description:
        'Dr. Jairo Zorrilla screens every ayahuasca application in Iquitos. Sober staff at 2:1, private rooms, and the $100 deposit is refunded if it is not safe.',
    },
    booking: {
      title: 'Book an Ayahuasca Retreat in Iquitos | Casa del Jaguar',
      description:
        'Apply for the 7-day ayahuasca retreat in Iquitos. Dr. Jairo Zorrilla reviews your health form. Private room, $2,000 USD, and a $100 refundable deposit.',
    },
    faqs: {
      title: 'Ayahuasca Retreat FAQs for Iquitos | Casa del Jaguar',
      description:
        'Answers on the Iquitos ayahuasca retreat: Dr. Jairo Zorrilla screens guests, private rooms, 2:1 sober staff, 7 days and 6 nights, and $2,000 USD.',
    },
    prepare: {
      title: 'Prepare for Ayahuasca in Iquitos | Casa del Jaguar',
      description:
        'How to prepare for ayahuasca in Iquitos: diet, medicines to declare, and what the 7-day retreat includes. Dr. Jairo Zorrilla screens each application.',
    },
    about: {
      title: 'About Casa del Jaguar Ayahuasca Ceremonies, Iquitos',
      description:
        'Casa del Jaguar is an ayahuasca retreat at Calle Jaén 454 in Iquitos, Peru. 7 days, private rooms, Dr. Jairo Zorrilla screening, and 2:1 sober staff.',
    },
    calendar: {
      title: 'Ayahuasca Retreat Dates in Iquitos | Casa del Jaguar',
      description:
        'Choose dates for the 7-day, 6-night ayahuasca retreat in Iquitos. Private rooms, $2,000 USD, and a $100 refundable deposit after Dr. Zorrilla screens you.',
    },
    privacy: {
      title: 'Privacy Policy | Casa del Jaguar Ayahuasca Iquitos',
      description:
        'How Casa del Jaguar handles personal data for its ayahuasca retreat in Iquitos, including the health application reviewed before a place is confirmed.',
    },
    resort: {
      title: 'Private Rooms for Ayahuasca in Iquitos | Casa del Jaguar',
      description:
        'Private rooms for the 7-day, 6-night ayahuasca retreat at Casa del Jaguar in Iquitos, Peru. Dedicated retreat booking, 2:1 sober staff, and screening.',
    },
    contact: {
      title: 'Contact Casa del Jaguar | Ayahuasca Retreat Iquitos',
      description:
        'Contact Casa del Jaguar about the ayahuasca retreat in Iquitos. 7 days, private rooms, screening by Dr. Jairo Zorrilla, and a $100 refundable deposit.',
    },
    blog: {
      title: 'Ayahuasca Blog from Iquitos | Casa del Jaguar Peru',
      description:
        'Notes on ayahuasca preparation and integration from Casa del Jaguar in Iquitos. 7-day retreats, private rooms, and screening by Dr. Jairo Zorrilla.',
    },
    diet: {
      title: 'Ayahuasca Diet before Iquitos, Peru | Casa del Jaguar',
      description:
        'The two-week diet before the ayahuasca retreat in Iquitos: foods to eat, foods to skip, and what to tell Dr. Jairo Zorrilla on your application.',
    },
    cancellation: {
      title: 'Ayahuasca Price and Deposit in Iquitos | Casa del Jaguar',
      description:
        'The Iquitos ayahuasca retreat is $2,000 USD with a $100 refundable deposit. See refund rules, private rooms, and what the 7-day, 6-night price includes.',
    },
    testimonials: {
      title: 'Ayahuasca Retreat Reviews in Iquitos | Casa del Jaguar',
      description:
        'Guest notes from the ayahuasca retreat at Casa del Jaguar in Iquitos. Private rooms, 7 days and 6 nights, and doctor screening before a place is confirmed.',
    },
    excursions: {
      title: 'Iquitos Ayahuasca Excursions | Casa del Jaguar Peru',
      description:
        'Two guided Amazon excursions are included in the 7-day ayahuasca retreat in Iquitos. Private rooms, $2,000 USD, and screening before you arrive.',
    },
    way: {
      title: 'The Casa del Jaguar Way | Ayahuasca Retreat Iquitos',
      description:
        'What a week at Casa del Jaguar in Iquitos includes: ceremonies, rest, integration, private rooms, 2:1 sober staff, and screening by Dr. Jairo Zorrilla.',
    },
    terms: {
      title: 'Terms | Casa del Jaguar Ayahuasca Retreat in Iquitos',
      description:
        'Terms for the ayahuasca retreat at Casa del Jaguar in Iquitos: health screening, the $2,000 USD price, the $100 deposit, and the 7-day, 6-night stay.',
    },
  },
  es: {
    home: {
      title: 'Ayahuasca en Iquitos | Casa del Jaguar Ayahuasca Ceremonies',
      description:
        'El Dr. Jairo Zorrilla revisa este retiro de ayahuasca de 7 días y 6 noches en Iquitos. Habitación privada, personal sobrio 2:1 y $2,000 USD.',
    },
    ceremonies: {
      title: 'Ceremonias de Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Ceremonias de ayahuasca en Iquitos con chamanes indígenas y Denis Montes. El Dr. Zorrilla revisa. Personal sobrio 2:1 y habitación privada, 7 días.',
    },
    pricing: {
      title: 'Precio de la Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Retiro de ayahuasca en Iquitos: $2,000 USD por 7 días y 6 noches. Habitación privada, depósito reembolsable de $100 y revisión del Dr. Jairo Zorrilla.',
    },
    safety: {
      title: 'Seguridad de Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'El Dr. Jairo Zorrilla revisa la solicitud de ayahuasca en Iquitos. Personal sobrio 2:1, habitación privada. Si no es seguro, devolvemos los $100 USD.',
    },
    booking: {
      title: 'Reserva de Ayahuasca en Iquitos, Perú | Casa del Jaguar',
      description:
        'Solicitud del retiro de ayahuasca de 7 días en Iquitos. La revisa el Dr. Jairo Zorrilla. Habitación privada, $2,000 USD y depósito reembolsable de $100.',
    },
    faqs: {
      title: 'Preguntas de Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Respuestas sobre el retiro de ayahuasca en Iquitos: revisión del Dr. Jairo Zorrilla, habitación privada, personal 2:1, 7 días y 6 noches, $2,000 USD.',
    },
    prepare: {
      title: 'Preparación para Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Cómo prepararse para la ayahuasca en Iquitos: dieta, qué declarar y qué incluye el retiro de 7 días. El Dr. Jairo Zorrilla revisa cada solicitud.',
    },
    about: {
      title: 'Sobre Casa del Jaguar | Ayahuasca en Iquitos, Perú',
      description:
        'Casa del Jaguar es un retiro de ayahuasca en Calle Jaén 454, Iquitos, Perú. 7 días, habitación privada, revisión del Dr. Jairo Zorrilla y personal 2:1.',
    },
    calendar: {
      title: 'Fechas de retiro Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Elige fechas del retiro de ayahuasca de 7 días y 6 noches en Iquitos. Habitación privada, $2,000 USD, depósito de $100. Revisa el Dr. Zorrilla.',
    },
    privacy: {
      title: 'Privacidad | Casa del Jaguar Ayahuasca en Iquitos, Perú',
      description:
        'Cómo Casa del Jaguar trata los datos personales del retiro de ayahuasca en Iquitos, Perú, incluida la solicitud que se lee antes de confirmar la plaza.',
    },
    resort: {
      title: 'Habitación privada y Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Habitación privada en el retiro de ayahuasca de Casa del Jaguar en Iquitos, Perú. Reserva propia de retiro, 7 días, personal 2:1 y revisión médica.',
    },
    contact: {
      title: 'Contacto | Casa del Jaguar Ayahuasca en Iquitos, Perú',
      description:
        'Contacta a Casa del Jaguar por el retiro de ayahuasca en Iquitos. 7 días, habitación privada, revisión del Dr. Jairo Zorrilla y depósito de $100.',
    },
    blog: {
      title: 'Blog de Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Notas de preparación e integración de ayahuasca desde Casa del Jaguar en Iquitos. Retiros de 7 días, habitación privada y revisión del Dr. Zorrilla.',
    },
    diet: {
      title: 'Dieta para la Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Dieta de dos semanas antes del retiro de ayahuasca en Iquitos: qué comer, qué evitar y qué decirle al Dr. Jairo Zorrilla en la solicitud de salud.',
    },
    cancellation: {
      title: 'Precio y depósito de Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'El retiro de ayahuasca en Iquitos cuesta $2,000 USD, con depósito reembolsable de $100. Reglas de reembolso, habitación privada y 7 días y 6 noches.',
    },
    testimonials: {
      title: 'Reseñas de Ayahuasca en Iquitos, Perú | Casa del Jaguar',
      description:
        'Notas de huéspedes del retiro de ayahuasca de Casa del Jaguar en Iquitos. Habitación privada, 7 días y 6 noches, y revisión antes de confirmar la plaza.',
    },
    excursions: {
      title: 'Excursiones y Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Dos excursiones amazónicas van incluidas en el retiro de ayahuasca de 7 días en Iquitos. Habitación privada, $2,000 USD y revisión antes de llegar.',
    },
    way: {
      title: 'El camino de Casa del Jaguar | Ayahuasca en Iquitos',
      description:
        'Qué incluye una semana en Casa del Jaguar, Iquitos: ceremonias, descanso, integración, habitación privada, personal 2:1 y revisión del Dr. Zorrilla.',
    },
    terms: {
      title: 'Términos | Casa del Jaguar Ayahuasca en Iquitos, Perú',
      description:
        'Términos del retiro de ayahuasca en Casa del Jaguar, Iquitos: revisión de salud, precio de $2,000 USD, depósito de $100 y estancia de 7 días.',
    },
  },
};

/** Final <title> and og:title. Avoids a second "Casa del Jaguar" when the page already names the brand. */
export function resolveDocumentTitle(title: string): string {
  const trimmed = title.trim().replace(/\s+/g, ' ');
  if (/iquitos/i.test(trimmed)) return trimmed;
  if (/casa del jaguar/i.test(trimmed)) return `${trimmed} | Ayahuasca Iquitos`;
  return `${trimmed} | Casa del Jaguar Iquitos`;
}

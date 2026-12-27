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
      title: 'Ayahuasca Retreat Iquitos | Casa del Jaguar (Since 2008)',
      description:
        'A guided alternative path for emotional weight, grief & repeating patterns. 2, 5 & 7-day Iquitos retreats, max 8 guests, private rooms, $550–$2,000.',
    },
    ceremonies: {
      title: 'Ayahuasca Ceremonies in Iquitos, Peru | Casa del Jaguar',
      description:
        'Guided ayahuasca ceremonies (1, 3, or 4 nights) with Shipibo shamans & Denis Montes. Work through grief & stuck patterns in a safe Iquitos maloca.',
    },
    pricing: {
      title: 'Ayahuasca Retreat Price in Iquitos | Casa del Jaguar',
      description:
        'Iquitos ayahuasca retreats from $550 to $2,000 USD (2, 5 & 7 days). Private room, 1–4 ceremonies, meals, integration & $100 USD refundable deposit.',
    },
    safety: {
      title: 'Ayahuasca Safety & Screening in Iquitos | Casa del Jaguar',
      description:
        'How Casa del Jaguar keeps ceremonies safe in Iquitos: thorough pre-retreat health screening, 2:1 sober support staff, small groups & nearby medical care.',
    },
    booking: {
      title: 'Book Your Ayahuasca Retreat in Iquitos | Casa del Jaguar',
      description:
        'Apply for our 2, 5, or 7-day ayahuasca retreat in Iquitos ($550–$2,000 USD). Complete confidential health intake first—$100 deposit is refundable.',
    },
    faqs: {
      title: 'Ayahuasca Retreat FAQs in Iquitos | Casa del Jaguar Peru',
      description:
        'Clear answers on our Iquitos ayahuasca retreats (2, 5 & 7 days): preparation, private rooms, small groups (max 8), safety & $550–$2,000 pricing.',
    },
    prepare: {
      title: 'Prepare for Ayahuasca in Iquitos | Casa del Jaguar Guide',
      description:
        'Prepare body and mind for your Iquitos ayahuasca retreat (2, 5, or 7 days): 14-day ceremonial diet, medication rules, intentions & packing checklist.',
    },
    about: {
      title: 'About Casa del Jaguar | Ayahuasca Retreat Iquitos (2008)',
      description:
        'Founded in 2008 in Iquitos, Casa del Jaguar pairs Shipibo tradition, Hemi-Sync & modern comfort to help release emotional weight and repeating patterns.',
    },
    calendar: {
      title: 'Ayahuasca Retreat Dates in Iquitos | Casa del Jaguar',
      description:
        'Choose dates for our 2, 5, or 7-day ayahuasca retreat in Iquitos. Small groups of max 8 guests, private A/C rooms, $550–$2,000 USD & $100 deposit.',
    },
    privacy: {
      title: 'Privacy Policy | Casa del Jaguar Ayahuasca Iquitos Peru',
      description:
        'How Casa del Jaguar protects your personal data and confidential health intake when you apply for our 2, 5, or 7-day ayahuasca retreat in Iquitos.',
    },
    resort: {
      title: 'Ayahuasca Sanctuary & Rooms Iquitos | Casa del Jaguar',
      description:
        'Rest comfortably between ceremonies in private rooms with A/C, Starlink WiFi & private bath at our urban Iquitos sanctuary—minutes from the airport.',
    },
    contact: {
      title: 'Contact Casa del Jaguar | Ayahuasca Retreat Iquitos Peru',
      description:
        'Questions about our 2, 5, or 7-day ayahuasca retreats in Iquitos? Message Casa del Jaguar via WhatsApp, email, or phone for guidance before applying.',
    },
    blog: {
      title: 'Ayahuasca Insights & Stories Iquitos | Casa del Jaguar',
      description:
        'Read honest articles on ayahuasca preparation, working through emotional blocks, Shipibo tradition & integration from Casa del Jaguar in Iquitos, Peru.',
    },
    diet: {
      title: 'Ayahuasca Diet Guide for Iquitos | Casa del Jaguar Peru',
      description:
        'Follow our 14-day ceremonial diet before arriving in Iquitos: foods to embrace, items to pause & practical tips so you enter ceremony clear and grounded.',
    },
    cancellation: {
      title: 'Ayahuasca Deposit & Refunds Iquitos | Casa del Jaguar',
      description:
        'Transparent booking rules for our 2, 5 & 7-day Iquitos retreats ($550–$2,000 USD): $100 refundable deposit, flexible rescheduling & clear refunds.',
    },
    testimonials: {
      title: 'Ayahuasca Retreat Reviews Iquitos | Casa del Jaguar Peru',
      description:
        'Read real guest stories from Casa del Jaguar in Iquitos: intimate 8-person groups, personal care from Denis Montes & lasting breakthroughs after ceremony.',
    },
    excursions: {
      title: 'Iquitos Ayahuasca Amazon Excursions | Casa del Jaguar',
      description:
        'Guided Amazon excursions included on 5- and 7-day integration days—explore the river, pink dolphins & reserves while sleeping comfortably in Iquitos.',
    },
    way: {
      title: 'The Casa del Jaguar Way | Ayahuasca Retreat Iquitos Peru',
      description:
        'See how our 2, 5 & 7-day method pairs ayahuasca ceremonies with Hemi-Sync, yoga & integration to help release grief, emotional weight & stuck patterns.',
    },
    terms: {
      title: 'Terms of Service | Casa del Jaguar Ayahuasca Iquitos Peru',
      description:
        'Clear retreat terms for Casa del Jaguar in Iquitos: eligibility, health screening, 2, 5 & 7-day pricing ($550–$2,000 USD), $100 deposit & guest rules.',
    },
  },
  es: {
    home: {
      title: 'Retiro de Ayahuasca en Iquitos | Casa del Jaguar (2008)',
      description:
        'Un camino alternativo para soltar carga emocional, duelo y patrones repetitivos. Retiros de 2, 5 y 7 días en Iquitos, máx. 8 personas, $550–$2,000.',
    },
    ceremonies: {
      title: 'Ceremonias de Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Ceremonias de ayahuasca (1, 3 o 4 noches) con chamanes shipibo y Denis Montes. Trabaja duelo, trauma y bloqueos en una maloca segura en Iquitos.',
    },
    pricing: {
      title: 'Precio del Retiro de Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Retiros de ayahuasca en Iquitos desde $550 hasta $2,000 USD (2, 5 y 7 días). Cuarto privado, 1 a 4 ceremonias, comidas y depósito reembolsable $100.',
    },
    safety: {
      title: 'Seguridad en Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Cómo cuidamos cada ceremonia en Iquitos: revisión de salud previa, personal de apoyo sobrio 2:1, grupos pequeños de máximo 8 y clínicas a pocos minutos.',
    },
    booking: {
      title: 'Reserva tu Retiro de Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Postula a nuestros retiros de 2, 5 o 7 días en Iquitos ($550–$2,000 USD). Completa tu ficha confidencial de salud; depósito de $100 reembolsable.',
    },
    faqs: {
      title: 'Preguntas de Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Respuestas claras sobre nuestros retiros en Iquitos (2, 5 y 7 días): preparación, cuartos privados, grupos de máx. 8, seguridad y precios $550–$2,000.',
    },
    prepare: {
      title: 'Preparación para Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Prepárate física y emocionalmente para tu retiro de ayahuasca en Iquitos: dieta de 14 días, medicamentos a declarar, intenciones y qué empacar.',
    },
    about: {
      title: 'Sobre Casa del Jaguar | Retiro de Ayahuasca en Iquitos',
      description:
        'Desde 2008 en Iquitos, Casa del Jaguar une tradición shipibo, Hemi-Sync y comodidad moderna para ayudarte a liberar carga emocional y patrones repetitivos.',
    },
    calendar: {
      title: 'Fechas de Retiro de Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Elige tus fechas preferidas para nuestros retiros de 2, 5 o 7 días en Iquitos. Grupos de máx. 8, habitación privada con A/C y precios $550–$2,000.',
    },
    privacy: {
      title: 'Política de Privacidad | Casa del Jaguar Ayahuasca Iquitos',
      description:
        'Cómo Casa del Jaguar protege tus datos personales y tu ficha confidencial de salud al postular a nuestros retiros de 2, 5 o 7 días en Iquitos, Perú.',
    },
    resort: {
      title: 'Santuario y Habitaciones Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Descansa entre ceremonias en habitaciones privadas con A/C, baño propio y WiFi Starlink en nuestro santuario urbano en Iquitos, a minutos del aeropuerto.',
    },
    contact: {
      title: 'Contacto | Casa del Jaguar Retiro de Ayahuasca en Iquitos',
      description:
        '¿Dudas sobre nuestros retiros de 2, 5 o 7 días en Iquitos? Escríbenos por WhatsApp, correo o teléfono para conversar sin compromiso antes de aplicar.',
    },
    blog: {
      title: 'Blog de Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Artículos sobre preparación para la ayahuasca, manejo de bloqueos emocionales, tradición shipibo e integración escritos desde Casa del Jaguar en Iquitos.',
    },
    diet: {
      title: 'Guía de Dieta para Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Sigue nuestra dieta ceremonial de 14 días antes de viajar a Iquitos: alimentos recomendados, qué evitar y consejos prácticos para llegar en equilibrio.',
    },
    cancellation: {
      title: 'Depósito y Cancelación Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Reglas transparentes para retiros de 2, 5 y 7 días en Iquitos ($550–$2,000 USD): depósito reembolsable de $100, cambio de fecha y reembolsos claros.',
    },
    testimonials: {
      title: 'Reseñas de Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Lee experiencias reales en Casa del Jaguar, Iquitos: grupos pequeños de 8 personas, guía cercana de Denis Montes y cambios duraderos tras el retiro.',
    },
    excursions: {
      title: 'Excursiones y Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Excursiones guiadas al Amazonas incluidas en retiros de 5 y 7 días: delfines rosados, río y reservas naturales descansando cómodamente en Iquitos.',
    },
    way: {
      title: 'El Método Casa del Jaguar | Retiro de Ayahuasca Iquitos',
      description:
        'Nuestro método de 2, 5 y 7 días une ceremonias de ayahuasca, Hemi-Sync, yoga e integración para liberar duelo, peso emocional y patrones repetitivos.',
    },
    terms: {
      title: 'Términos de Servicio | Casa del Jaguar Ayahuasca Iquitos',
      description:
        'Términos en Casa del Jaguar, Iquitos: requisitos de edad y salud, programas de 2, 5 y 7 días ($550–$2,000 USD), depósito de $100 y responsabilidades.',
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

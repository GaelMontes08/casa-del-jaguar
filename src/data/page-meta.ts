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
        'A guided alternative path for emotional weight, grief, trauma & repeating patterns. 7-day Iquitos ayahuasca retreat, max 8 guests, private rooms, $2,000.',
    },
    ceremonies: {
      title: 'Ayahuasca Ceremonies in Iquitos, Peru | Casa del Jaguar',
      description:
        'Four guided ayahuasca ceremonies with Shipibo shamans & Denis Montes. Work through grief, past trauma & stuck patterns in a safe, intimate Iquitos maloca.',
    },
    pricing: {
      title: 'Ayahuasca Retreat Price in Iquitos | Casa del Jaguar',
      description:
        '7-day, 6-night ayahuasca retreat in Iquitos for $2,000 USD. Private room, 4 ceremonies, 21 meals, integration & 2 Amazon excursions. $100 deposit.',
    },
    safety: {
      title: 'Ayahuasca Safety & Screening in Iquitos | Casa del Jaguar',
      description:
        'How Casa del Jaguar keeps ceremonies safe in Iquitos: thorough pre-retreat health screening, 2:1 sober support staff, small groups & nearby medical care.',
    },
    booking: {
      title: 'Book Your Ayahuasca Retreat in Iquitos | Casa del Jaguar',
      description:
        'Apply for our 7-day ayahuasca retreat in Iquitos ($2,000 USD). Complete your confidential health intake first—your $100 deposit is refundable if declined.',
    },
    faqs: {
      title: 'Ayahuasca Retreat FAQs in Iquitos | Casa del Jaguar Peru',
      description:
        'Clear answers on our Iquitos ayahuasca retreat: emotional preparation, private rooms, small groups (max 8), safety screening & $2,000 all-in pricing.',
    },
    prepare: {
      title: 'Prepare for Ayahuasca in Iquitos | Casa del Jaguar Guide',
      description:
        'Prepare body and mind for your Iquitos ayahuasca retreat: 14-day ceremonial diet, medication guidelines, setting intentions & what to pack for your 7 days.',
    },
    about: {
      title: 'About Casa del Jaguar | Ayahuasca Retreat Iquitos (2008)',
      description:
        'Founded in 2008 in Iquitos, Casa del Jaguar pairs Shipibo tradition, Hemi-Sync & modern comfort to help release emotional weight and repeating patterns.',
    },
    calendar: {
      title: 'Ayahuasca Retreat Dates in Iquitos | Casa del Jaguar',
      description:
        'Choose your preferred dates for our 7-day, 6-night ayahuasca retreat in Iquitos. Small groups of max 8 guests, private rooms, $2,000 USD & $100 deposit.',
    },
    privacy: {
      title: 'Privacy Policy | Casa del Jaguar Ayahuasca Iquitos Peru',
      description:
        'How Casa del Jaguar protects your personal information and confidential health intake details when you apply for our 7-day ayahuasca retreat in Iquitos.',
    },
    resort: {
      title: 'Ayahuasca Sanctuary & Rooms Iquitos | Casa del Jaguar',
      description:
        'Rest comfortably between ceremonies in private rooms with A/C, Starlink WiFi & private bath at our urban Iquitos sanctuary—minutes from the airport.',
    },
    contact: {
      title: 'Contact Casa del Jaguar | Ayahuasca Retreat Iquitos Peru',
      description:
        'Questions about our 7-day ayahuasca retreat in Iquitos? Message Casa del Jaguar via WhatsApp, email, or phone for honest guidance before you apply.',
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
        'Transparent booking terms for our $2,000 Iquitos ayahuasca retreat: $100 refundable deposit, flexible rescheduling & clear refund windows if plans change.',
    },
    testimonials: {
      title: 'Ayahuasca Retreat Reviews Iquitos | Casa del Jaguar Peru',
      description:
        'Read real guest stories from Casa del Jaguar in Iquitos: intimate 8-person groups, personal care from Denis Montes & lasting breakthroughs after ceremony.',
    },
    excursions: {
      title: 'Iquitos Ayahuasca Amazon Excursions | Casa del Jaguar',
      description:
        'Two guided Amazon excursions included on integration days—explore the river, native communities & medicinal plants while resting in Iquitos comfort.',
    },
    way: {
      title: 'The Casa del Jaguar Way | Ayahuasca Retreat Iquitos Peru',
      description:
        'Discover how our 7-day method pairs 4 ayahuasca ceremonies with Hemi-Sync, yoga & integration to help release grief, emotional weight & repeating patterns.',
    },
    terms: {
      title: 'Terms of Service | Casa del Jaguar Ayahuasca Iquitos Peru',
      description:
        'Clear retreat terms for Casa del Jaguar in Iquitos: eligibility, health screening requirements, $2,000 USD tuition, $100 deposit & guest responsibilities.',
    },
  },
  es: {
    home: {
      title: 'Retiro de Ayahuasca en Iquitos | Casa del Jaguar (2008)',
      description:
        'Un camino alternativo para soltar carga emocional, duelo, trauma y patrones repetitivos. Retiro de 7 días en Iquitos, máximo 8 personas, $2,000 USD.',
    },
    ceremonies: {
      title: 'Ceremonias de Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Cuatro ceremonias de ayahuasca con chamanes shipibo y Denis Montes. Trabaja duelo, trauma y bloqueos emocionales en una maloca íntima y segura en Iquitos.',
    },
    pricing: {
      title: 'Precio del Retiro de Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Retiro de ayahuasca de 7 días y 6 noches en Iquitos por $2,000 USD. Habitación privada, 4 ceremonias, 21 comidas, integración y 2 excursiones.',
    },
    safety: {
      title: 'Seguridad en Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Cómo cuidamos cada ceremonia en Iquitos: revisión de salud previa, personal de apoyo sobrio 2:1, grupos pequeños de máximo 8 y clínicas a pocos minutos.',
    },
    booking: {
      title: 'Reserva tu Retiro de Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Postula a nuestro retiro de ayahuasca de 7 días en Iquitos ($2,000 USD). Completa tu ficha confidencial de salud; el depósito de $100 es reembolsable.',
    },
    faqs: {
      title: 'Preguntas de Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Respuestas claras sobre el retiro de ayahuasca en Iquitos: preparación emocional, habitaciones privadas, grupos de máximo 8, seguridad y precio $2,000.',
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
        'Elige tus fechas preferidas para el retiro de ayahuasca de 7 días y 6 noches en Iquitos. Grupos de máximo 8, habitación privada y $2,000 USD.',
    },
    privacy: {
      title: 'Política de Privacidad | Casa del Jaguar Ayahuasca Iquitos',
      description:
        'Cómo Casa del Jaguar protege tus datos personales y tu ficha confidencial de salud al postular a nuestro retiro de ayahuasca de 7 días en Iquitos, Perú.',
    },
    resort: {
      title: 'Santuario y Habitaciones Ayahuasca Iquitos | Casa del Jaguar',
      description:
        'Descansa entre ceremonias en habitaciones privadas con A/C, baño propio y WiFi Starlink en nuestro santuario urbano en Iquitos, a minutos del aeropuerto.',
    },
    contact: {
      title: 'Contacto | Casa del Jaguar Retiro de Ayahuasca en Iquitos',
      description:
        '¿Dudas sobre nuestro retiro de ayahuasca de 7 días en Iquitos? Escríbenos por WhatsApp, correo o teléfono para conversar sin compromiso antes de aplicar.',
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
        'Reglas transparentes para el retiro de ayahuasca de $2,000 USD en Iquitos: depósito reembolsable de $100, cambio de fecha flexible y reembolsos claros.',
    },
    testimonials: {
      title: 'Reseñas de Ayahuasca en Iquitos | Casa del Jaguar Perú',
      description:
        'Lee experiencias reales en Casa del Jaguar, Iquitos: grupos pequeños de 8 personas, guía cercana de Denis Montes y cambios duraderos tras el retiro.',
    },
    excursions: {
      title: 'Excursiones y Ayahuasca en Iquitos | Casa del Jaguar',
      description:
        'Dos excursiones guiadas al Amazonas incluidas en tus días de integración: río, comunidades nativas y plantas medicinales descansando en Iquitos.',
    },
    way: {
      title: 'El Método Casa del Jaguar | Retiro de Ayahuasca Iquitos',
      description:
        'Nuestro retiro de 7 días une 4 ceremonias de ayahuasca, Hemi-Sync, yoga e integración para liberar duelo, peso emocional y patrones repetitivos.',
    },
    terms: {
      title: 'Términos de Servicio | Casa del Jaguar Ayahuasca Iquitos',
      description:
        'Términos del retiro de ayahuasca en Casa del Jaguar, Iquitos: requisitos de edad y salud, inversión de $2,000 USD, depósito de $100 y estadía de 7 días.',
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

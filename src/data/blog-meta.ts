export type BlogSeoEntry = {
  title: string;
  description: string;
};

export type BlogMetaEntry = {
  date: string;
  image: string;
  seo: {
    es: BlogSeoEntry;
    en: BlogSeoEntry;
  };
};

/** Dates, images, and SERP-sized SEO metadata used for BlogPosting, sitemap lastmod, and <head>. */
export const blogMeta: Record<string, BlogMetaEntry> = {
  'how-to-prepare-for-ayahuasca-ceremony-complete-guide': {
    date: '2025-09-20',
    image: '/img/how-to-prepare-for-ayahuasca-ceremony-complete-guide.webp',
    seo: {
      es: {
        title: 'Cómo Prepararse para Ayahuasca en Iquitos | Casa del Jaguar',
        description:
          'Guía completa para prepararte física y mentalmente antes de una ceremonia de ayahuasca en Iquitos: dieta de 14 días, medicamentos e intención.',
      },
      en: {
        title: 'How to Prepare for Ayahuasca in Iquitos | Casa del Jaguar',
        description:
          'Complete preparation guide before an ayahuasca ceremony in Iquitos: 14-day ceremonial diet, medication rules, mindset, and practical steps.',
      },
    },
  },
  'awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca': {
    date: '2025-09-30',
    image: '/img/aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca.webp',
    seo: {
      es: {
        title: 'Primer Encuentro con Ayahuasca de Denis | Casa del Jaguar',
        description:
          'La historia real del primer encuentro del Maestro Denis Montes con la ayahuasca a los 16 años en Iquitos, Perú, trabajando en la Amazonía.',
      },
      en: {
        title: "Denis Montes' First Ayahuasca Encounter | Casa del Jaguar",
        description:
          'Read the true story of Maestro Denis Montes’ first encounter with ayahuasca at age 16 in Iquitos, Peru, and how it shaped his path.',
      },
    },
  },
  'a-transformative-encounter-when-I-met-the-shaman-dan-reynolds': {
    date: '2025-09-30',
    image: '/img/master-denis-montes-and-master-dan-reynolds.webp',
    seo: {
      es: {
        title: 'Cuando Conocí a Dan Reynolds en Iquitos | Casa del Jaguar',
        description:
          'Cómo Denis Montes conoció al fundador Dan Reynolds en 2011 y continuó guiando las ceremonias de ayahuasca de Casa del Jaguar desde 2014.',
      },
      en: {
        title: 'Meeting Founder Dan Reynolds in Iquitos | Casa del Jaguar',
        description:
          'How Denis Montes met founder Dan Reynolds in 2011, trained beside him, and has led ayahuasca ceremonies at Casa del Jaguar since 2014.',
      },
    },
  },
  'my-first-ayahuasca-ceremony-with-master-dan': {
    date: '2025-09-30',
    image: '/img/first-ayahuasca-ceremony-between-denis-and-dan.webp',
    seo: {
      es: {
        title: 'Mi Primera Ceremonia con el Maestro Dan | Casa del Jaguar',
        description:
          'Relato de la primera ceremonia de ayahuasca de Denis Montes con Dan Reynolds en Iquitos: preparación, Hemi-Sync, visiones y aprendizaje.',
      },
      en: {
        title: 'My First Ayahuasca Ceremony with Dan | Casa del Jaguar',
        description:
          'Firsthand story of Denis Montes’ first ayahuasca ceremony with founder Dan Reynolds in Iquitos: Hemi-Sync, Shipibo tradition, and insight.',
      },
    },
  },
  'benefits-of-ceremonies-at-casa-del-jaguar': {
    date: '2025-10-02',
    image: '/img/benefits-of-ceremonies-at-casa-del-jaguar.webp',
    seo: {
      es: {
        title: 'Beneficios de Ceremonias en Iquitos | Casa del Jaguar',
        description:
          'Qué reportan los huéspedes tras las ceremonias de ayahuasca en Casa del Jaguar, Iquitos: claridad emocional, integración y acompañamiento 2:1.',
      },
      en: {
        title: 'Benefits of Ayahuasca Ceremonies Iquitos | Casa del Jaguar',
        description:
          'What guests report after small-group ayahuasca ceremonies in Iquitos: emotional clarity, grounded integration, private rooms & 2:1 support.',
      },
    },
  },
  'the-importance-of-integration-after-the-ceremony': {
    date: '2025-09-10',
    image: '/img/integration-after-ceremonies.webp',
    seo: {
      es: {
        title: 'Integración Después de la Ayahuasca | Casa del Jaguar',
        description:
          'Por qué la integración después de la ceremonia es clave para transformar las enseñanzas de tu retiro de ayahuasca en hábitos diarios reales.',
      },
      en: {
        title: 'Integration After an Ayahuasca Ceremony | Casa del Jaguar',
        description:
          'Why post-ceremony integration matters and practical habits to turn insights from your Iquitos ayahuasca retreat into lasting daily change.',
      },
    },
  },
  'amazonian-floral-baths-meaning-and-ritual': {
    date: '2026-12-28',
    image: '/img/bano-floral.webp',
    seo: {
      es: {
        title: 'Baños Florales Amazónicos en Iquitos | Casa del Jaguar',
        description:
          'Qué es un baño de florecimiento amazónico, qué plantas frescas se maceran y cómo acompaña nuestros retiros de 5 y 7 días en Iquitos.',
      },
      en: {
        title: 'Amazonian Floral Baths in Iquitos | Casa del Jaguar Blog',
        description:
          'What a traditional Amazonian floral bath is, which fresh rainforest plants are steeped, and why it is included in our 5- and 7-day retreats.',
      },
    },
  },
  'ceremonial-candles-in-amazonian-retreat-rituals': {
    date: '2026-12-27',
    image: '/img/blog-ceremonial-candles.webp',
    seo: {
      es: {
        title: 'Velas Ceremoniales e Integración | Casa del Jaguar Iquitos',
        description:
          'Cómo usar velas de cera natural en tu preparación e integración en casa, por qué la maloca trabaja en oscuridad y qué ceras evitar.',
      },
      en: {
        title: 'Ceremonial Candles & Integration | Casa del Jaguar Iquitos',
        description:
          'How natural beeswax candles support reflection and home integration, why our Iquitos maloca works in darkness, and which waxes to avoid.',
      },
    },
  },
  'handmade-botanical-soaps-for-ayahuasca-dieta': {
    date: '2026-12-26',
    image: '/img/blog-handmade-soaps.webp',
    seo: {
      es: {
        title: 'Jabones Artesanales para Dieta Ayahuasca | Casa del Jaguar',
        description:
          'Por qué elegir jabones artesanales sin perfumes sintéticos antes y durante tu retiro de ayahuasca en Iquitos y qué ingredientes son mejores.',
      },
      en: {
        title: 'Handmade Soaps for Ayahuasca Dieta | Casa del Jaguar',
        description:
          'Why unscented or handmade botanical soaps matter during the 14-day ayahuasca dieta in Iquitos, gentle Amazonian ingredients & packing tips.',
      },
    },
  },
  'kambo-amazonian-frog-secretion-guide-and-safety': {
    date: '2026-12-25',
    image: '/img/blog-kambo.webp',
    seo: {
      es: {
        title: 'Kambo en la Amazonía: Guía y Seguridad | Casa del Jaguar',
        description:
          'Qué es el Kambo (Phyllomedusa bicolor), su origen amazónico, diferencias con la ayahuasca, riesgos cardiovasculares y contraindicaciones.',
      },
      en: {
        title: 'Kambo Guide: Tradition & Safety Risks | Casa del Jaguar',
        description:
          'Safety-first guide to Kambo (Phyllomedusa bicolor): Amazonian origins, differences from ayahuasca, cardiovascular risks & contraindications.',
      },
    },
  },
  'is-ayahuasca-legal-in-peru': {
    date: '2026-12-29',
    image: '/img/centro-pileta.webp',
    seo: {
      es: {
        title: '¿Es Legal la Ayahuasca en Perú? Guía | Casa del Jaguar',
        description:
          'Marco legal de la ayahuasca en Perú (Patrimonio Cultural desde 2008), qué está permitido en Iquitos y reglas estrictas sobre aduanas y vuelos.',
      },
      en: {
        title: 'Is Ayahuasca Legal in Peru? 2026 Guide | Casa del Jaguar',
        description:
          'Clear legal guide to ayahuasca in Peru: 2008 Cultural Heritage status, participating safely in Iquitos, and strict airline & customs rules.',
      },
    },
  },
  'how-to-get-to-iquitos-for-ayahuasca-retreat': {
    date: '2026-12-29',
    image: '/img/excursiones.webp',
    seo: {
      es: {
        title: 'Cómo Llegar a Iquitos para tu Retiro | Casa del Jaguar',
        description:
          'Guía práctica de viaje a Iquitos (IQT): vuelos desde Lima, escalas recomendadas, llegada al aeropuerto y recojo privado incluido al centro.',
      },
      en: {
        title: 'How to Get to Iquitos for Ayahuasca | Casa del Jaguar',
        description:
          'Step-by-step travel guide to Iquitos (IQT): flights from Lima, smart layover timing, airport arrival & included pickup to Calle Jaén 454.',
      },
    },
  },
  'best-time-to-visit-iquitos-for-ayahuasca': {
    date: '2026-12-29',
    image: '/img/excursion-allpahuayo-mishana.webp',
    seo: {
      es: {
        title: 'Mejor Época para Viajar a Iquitos | Casa del Jaguar Perú',
        description:
          'Clima en Iquitos mes a mes: temporada de lluvias vs. seca, niveles del río Amazonas, mosquitos y cómo elegir fechas para tu retiro.',
      },
      en: {
        title: 'Best Time to Visit Iquitos for Ayahuasca | Casa del Jaguar',
        description:
          'Iquitos weather by season: high-water vs. low-water Amazon months, rainfall, humidity, excursions & how to pick ideal retreat dates.',
      },
    },
  },
  'ayahuasca-retreat-packing-list-iquitos': {
    date: '2026-12-29',
    image: '/img/habitacion-casa-del-jaguar1.webp',
    seo: {
      es: {
        title: 'Qué Empacar para Ayahuasca en Iquitos | Casa del Jaguar',
        description:
          'Lista práctica de equipaje para tu retiro en Iquitos: ropa ligera para la maloca, artículos de aseo sin perfume, documentos y qué dejar en casa.',
      },
      en: {
        title: 'Ayahuasca Packing List for Iquitos | Casa del Jaguar',
        description:
          'Practical packing checklist for Iquitos: breathable ceremony clothes, fragrance-free toiletries, travel documents, and what to leave at home.',
      },
    },
  },
  'ayahuasca-retreat-cost-peru': {
    date: '2026-12-29',
    image: '/img/maloca-ceremonial.webp',
    seo: {
      es: {
        title: 'Costo de un Retiro de Ayahuasca en Perú | Casa del Jaguar',
        description:
          '¿Cuánto cuesta un retiro de ayahuasca en Perú? Compara campamentos ($300–$600), centros privados en Iquitos ($550–$2,000 USD) y vuelos Lima–Iquitos.',
      },
      en: {
        title: 'Ayahuasca Retreat Cost in Peru (2026) | Casa del Jaguar',
        description:
          'How much does an ayahuasca retreat cost in Peru? Compare budget camps ($300–$600), private-room Iquitos stays ($550–$2,000 USD) & Lima flight costs.',
      },
    },
  },
};

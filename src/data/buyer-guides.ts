export type GuideLink = { href: string; label: string };

export type GuideNotice = {
  title: string;
  text: string;
  link?: { href: string; label: string };
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
  links?: GuideLink[];
};

export type GuideFaq = { question: string; answer: string };

export type ComparisonTable = {
  caption: string;
  headers: string[];
  rows: { topic: string; cells: string[] }[];
  footnote: string;
};

export type BuyerGuide = {
  id: 'first' | 'women' | 'compare';
  title: string;
  description: string;
  keywords: string;
  eyebrow: string;
  h1: string;
  lede: string;
  hero: { src: string; alt: string; width: number; height: number };
  notice?: GuideNotice;
  facts: { label: string; value: string }[];
  sections: GuideSection[];
  comparison?: ComparisonTable;
  faqHeading: string;
  faqs: GuideFaq[];
  ctaTitle: string;
  ctaText: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

const firstEs: BuyerGuide = {
  id: 'first',
  title: 'Guía para tu primera vez en un retiro de ayahuasca en Iquitos',
  description:
    'Qué esperar en tu primer retiro en Casa del Jaguar (2, 5 o 7 días en Iquitos): dieta de 14 días, evaluación de salud, ISRS, habitación privada, precios y preparación.',
  keywords:
    'primera vez ayahuasca, retiro ayahuasca Iquitos, guía primera vez, dieta ayahuasca, ISRS ayahuasca, Casa del Jaguar',
  eyebrow: 'Para quien viene por primera vez',
  h1: 'Guía para tu primera vez en un retiro de ayahuasca',
  lede:
    'Todo lo que necesitas saber en concreto antes de tu primer viaje a Iquitos: programas de 2, 5 o 7 días, preparación de dieta, evaluación de salud, qué ocurre en la ceremonia y cómo integrar al volver. Es un trabajo ceremonial y personal, nunca un tratamiento médico.',
  hero: {
    src: '/img/guide-first-hero.webp',
    alt: 'Santuario amazónico de madera iluminado con cálida luz de atardecer antes de la ceremonia',
    width: 1344,
    height: 756,
  },
  facts: [
    { label: 'Programas', value: '2, 5 o 7 días ($550 – $2,000 USD)' },
    { label: 'Ceremonias', value: '1, 3 o 4 noches con descanso intermedio' },
    { label: 'Grupo', value: 'Máximo 8 huéspedes por retiro' },
    { label: 'Depósito', value: '$100 USD reembolsables · saldo al llegar' },
    { label: 'Habitación', value: 'Privada con A/C por defecto' },
    { label: 'Respaldo', value: '2:1 personal sobrio · 8 min al hospital' },
  ],
  sections: [
    {
      id: 'semana',
      heading: 'Qué incluye la semana',
      paragraphs: [
        'El retiro es de 7 días y 6 noches en la ciudad de Iquitos, no en un lodge al que se llega en bote. El grupo es de máximo 8 personas. Te recogemos en el aeropuerto Coronel FAP Francisco Secada Vignetta y en pocos minutos estás en Calle Jaén 454.',
        'Hay 4 ceremonias de ayahuasca, con descanso entre una noche y la siguiente. Una ceremonia dura de 6 a 8 horas en la maloca. Puede haber visiones, emociones fuertes y purga física, como vómito o diarrea. Los chamanes cantan ícaros. Las ceremonias son en inglés. El Maestro Denis Montes traduce y dirige el programa. Chamanes indígenas las guían junto con él. Denis guía las ceremonias desde 2014.',
        'No publicamos un horario hora por hora. La semana se ordena alrededor de las ceremonias. Entre una y otra, el programa que ya está publicado incluye lo siguiente.',
      ],
      items: [
        '3 sesiones de yoga y meditación guiada, además de respiración y Hemi-Sync (un audio grabado para concentrarse en silencio)',
        'Un masaje y un baño de florecimiento',
        'Una ceremonia de rapé',
        'Talleres de integración, círculos para compartir y una conversación individual',
        '2 excursiones amazónicas guiadas en días sin ceremonia',
        '21 comidas alineadas con la dieta ceremonial',
        'Traslado de ida y vuelta al aeropuerto',
      ],
      links: [
        { href: '/excursions/', label: 'Ver las excursiones' },
        { href: '/iquitos-vs-valle-sagrado/', label: 'Iquitos, selva o Valle Sagrado' },
      ],
    },
    {
      id: 'dieta',
      heading: 'Preparación y dieta',
      paragraphs: [
        'La dieta empieza al menos 14 días antes de llegar. Puedes comer pescado fresco (no enlatado), pollo, arroz integral, quinoa, avena, fruta fresca, verduras frescas, agua e infusiones suaves.',
        'Se pide evitar carne roja (cerdo, res, cordero), lácteos, alcohol, drogas, sal en exceso, azúcar refinada, comida procesada, condimentos fuertes y picante, café, té negro, chocolate y alimentos fermentados. También se pide abstinencia sexual al menos 3 días antes de una ceremonia y 3 días después.',
        'No suspendas medicamentos por tu cuenta. Eso está en la sección de salud, y la decisión es entre tú y el médico que te los recetó.',
      ],
      links: [{ href: '/diet/', label: 'Lista completa de la dieta' }],
    },
    {
      id: 'salud',
      heading: 'Revisión médica y antidepresivos',
      paragraphs: [
        'El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud de salud antes de confirmar una plaza. Si la ceremonia no es segura para ti, te lo decimos y devolvemos el depósito de $100 USD. Enviar el formulario no reserva la plaza por sí solo.',
        'Si tomas antidepresivos o ISRS ahora, no podemos aceptarte. No los suspendas por tu cuenta. Habla con el médico que te los recetó. Cuando ese médico autoriza una pausa, el plazo que ya publicamos es en general de 4 a 6 semanas antes del retiro.',
        'Tampoco aceptamos IMAO, antipsicóticos o estabilizadores del ánimo en uso, un problema cardíaco grave, presión arterial alta no controlada, embarazo o lactancia, historial de psicosis, esquizofrenia o trastorno bipolar, epilepsia u otro trastorno convulsivo, ni enfermedad hepática grave. Declara también ansiolíticos, hierba de San Juan, 5-HTP y tramadol, con la dosis. Hay que tener 18 años o más.',
        'Esta revisión es un filtro de seguridad. Casa del Jaguar no es un hospital, no da seguro médico y no ofrece un tratamiento. Conviene traer un seguro de viaje que cubra una emergencia médica en Perú. Clínicas y hospitales de Iquitos quedan a minutos del centro.',
      ],
      links: [
        { href: '/safety/', label: 'Página de seguridad' },
        { href: '/booking/', label: 'Enviar la solicitud de salud' },
      ],
    },
    {
      id: 'apoyo',
      heading: 'Quién está en la ceremonia',
      paragraphs: [
        'En cada ceremonia hay personal de apoyo sobrio durante toda la noche. La proporción es de 2 huéspedes por cada miembro del equipo. Las ceremonias las guían chamanes indígenas junto con el Maestro Denis Montes.',
      ],
    },
    {
      id: 'habitacion',
      heading: 'Tu habitación',
      paragraphs: [
        'La habitación es privada por defecto. No te emparejamos con una persona desconocida. Solo se comparte si llegas con un amigo, una amiga o tu pareja. El centro tiene 4 habitaciones y recibe un máximo de 8 huéspedes.',
        'Cada habitación tiene aire acondicionado, televisor, wifi, baño privado, ventilador de techo y dos camas. No se fuma. Si eliges compartir con alguien que ya viene contigo, Casa del Jaguar te envía un descuento de habitación compartida y lo aplica antes de pagar el saldo al llegar. El monto de ese descuento queda por escrito. No publicamos otra cifra aquí.',
      ],
      links: [{ href: '/seguridad-mujeres/', label: 'Seguridad para mujeres y viajeros solos' }],
    },
    {
      id: 'precio',
      heading: 'Precio y cómo se paga',
      paragraphs: [
        'El retiro de 7 días y 6 noches cuesta $2,000 USD.',
        'El depósito reembolsable de $100 USD por PayPal reserva la plaza cuando aceptamos la solicitud. Si la rechazamos porque la ceremonia no es segura para ti, o si la retiras antes de confirmar la plaza, devolvemos los $100. El saldo se paga al llegar al centro. El descuento de habitación compartida, si corresponde, se aplica antes de ese saldo.',
        'El precio incluye la habitación, las comidas, 4 ceremonias, el traslado de aeropuerto y las dos excursiones del programa. No incluye vuelos, visa ni seguro de viaje.',
      ],
      links: [
        { href: '/pricing/', label: 'Ver precios' },
        { href: '/cancellation/', label: 'Depósito y cancelación' },
      ],
    },
    {
      id: 'integracion',
      heading: 'Integración',
      paragraphs: [
        'La semana deja tiempo entre ceremonias para talleres de integración, círculos para compartir y una conversación individual. Las dos excursiones son en días sin ceremonia.',
        'Después del retiro hay 3 sesiones de integración en línea, además de la guía digital de preparación que se envía antes de reservar y una sesión informativa de 1 a 1 con el equipo. La integración sigue siendo trabajo personal cuando vuelves a casa. No es una terapia ni un seguimiento clínico.',
      ],
      links: [
        { href: '/the-importance-of-integration-after-the-ceremony/', label: 'Sobre la integración' },
      ],
    },
  ],
  faqHeading: 'Preguntas de quien viene por primera vez',
  faqs: [
    {
      question: '¿Cuánto dura el retiro y qué incluye?',
      answer:
        'Ofrecemos tres duraciones en la ciudad de Iquitos: 2 días y 1 noche (1 ceremonia, 4 comidas, sin baño floral ni excursiones), 5 días y 4 noches (3 ceremonias, 13 comidas, masaje, baño floral, 2 yoga y 1 excursión) y 7 días y 6 noches (4 ceremonias, 21 comidas, masaje, baño floral, 3 yoga y 2 excursiones). Todos incluyen habitación privada A/C y traslado de aeropuerto, con máximo 8 personas.',
    },
    {
      question: '¿Qué dieta hay que seguir?',
      answer:
        'Al menos 14 días antes: pescado fresco, pollo, arroz integral, quinoa, avena, fruta, verduras, agua e infusiones suaves. Se evitan carne roja, lácteos, alcohol, drogas, café, picante y fermentados, entre otros. Se pide abstinencia sexual 3 días antes y 3 días después de una ceremonia.',
    },
    {
      question: '¿Puedo ir si tomo un ISRS o un antidepresivo?',
      answer:
        'No. Si los tomas ahora, no podemos aceptarte. No los suspendas por tu cuenta. Si el médico que te los recetó autoriza una pausa, el plazo habitual es de 4 a 6 semanas antes del retiro.',
    },
    {
      question: '¿Quién revisa mi solicitud de salud?',
      answer:
        'El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud antes de confirmar la plaza. Si la ceremonia no es segura, lo decimos y devolvemos el depósito de $100 USD. No es un tratamiento médico.',
    },
    {
      question: '¿Voy a compartir habitación con un desconocido?',
      answer:
        'No. La habitación es privada por defecto. Solo se comparte si llegas con un amigo, una amiga o tu pareja. En ese caso hay un descuento que Casa del Jaguar envía y aplica antes del saldo.',
    },
    {
      question: '¿Cuánto cuesta y cuándo se paga el resto?',
      answer:
        '2 días y 1 noche cuesta $550 USD; 5 días y 4 noches $1,450 USD; y 7 días y 6 noches $2,000 USD. Los tres se reservan con el mismo depósito reembolsable de $100 USD al aprobarse la solicitud, y el saldo se paga al llegar al centro.',
    },
    {
      question: '¿Cuántas personas de apoyo hay en la ceremonia?',
      answer:
        'En cada ceremonia hay personal de apoyo sobrio durante toda la noche. La proporción es de 2 huéspedes por cada miembro del equipo.',
    },
    {
      question: '¿Qué pasa después de volver a casa?',
      answer:
        'El retiro incluye 3 sesiones de integración en línea después de la semana, además de los talleres y la conversación individual durante la estadía. Sigue siendo trabajo personal. No es terapia ni un seguimiento clínico.',
    },
  ],
  ctaTitle: 'Si la semana encaja, el siguiente paso es la solicitud',
  ctaText:
    'La plaza se confirma después de la revisión de salud, no al enviar el formulario. Si no es segura para ti, devolvemos el depósito de $100 USD.',
  ctaPrimary: 'Enviar solicitud de salud',
  ctaSecondary: 'Leer la página de seguridad',
};

const womenEs: BuyerGuide = {
  id: 'women',
  title: 'Seguridad para mujeres y viajeros solos en Iquitos',
  description:
    'Habitación privada, personal sobrio en proporción 2 a 1, revisión del Dr. Jairo Zorrilla y llegada urbana en Iquitos para mujeres y viajeros solos en Casa del Jaguar.',
  keywords:
    'ayahuasca mujeres seguridad, viajar sola Iquitos, habitación privada ayahuasca, Casa del Jaguar seguridad',
  eyebrow: 'Antes de reservar',
  h1: 'Seguridad para mujeres y viajeros solos',
  lede:
    'Esta página responde lo que suelen preguntar las mujeres y quienes viajan solos antes de reservar. No es un retiro solo para mujeres. El grupo es mixto, de adultos de 18 años o más, con un máximo de 8 personas. Lo que sigue es cómo funciona la estadía para cualquier huésped.',
  hero: {
    src: '/img/guide-women-hero.webp',
    alt: 'Habitación privada tranquila con luz cálida de atardecer en un santuario amazónico de Iquitos',
    width: 1344,
    height: 756,
  },
  notice: {
    title: 'Qué no dice esta página',
    text: 'No hay aquí un nombre de facilitadora, una certificación ni un programa solo para mujeres. Eso no está publicado. Lo que sí está publicado es la habitación, el personal en la ceremonia, la revisión médica y la llegada.',
  },
  facts: [
    { label: 'Habitación', value: 'Privada. Nunca con una persona desconocida' },
    { label: 'En la ceremonia', value: '2 huéspedes por cada persona de apoyo sobria' },
    { label: 'Salud', value: 'La revisa el Dr. Jairo Zorrilla en Iquitos' },
    { label: 'Llegada', value: 'Recogida en el aeropuerto, dentro de la ciudad' },
    { label: 'Grupo', value: 'Máximo 8 adultos, en 4 habitaciones' },
    { label: 'Entorno', value: 'Ceremonial, no recreativo' },
  ],
  sections: [
    {
      id: 'habitacion',
      heading: 'Habitación privada por defecto',
      paragraphs: [
        'La habitación es tuya. No te emparejamos con una persona desconocida. Solo se comparte si llegas con un amigo, una amiga o tu pareja, alguien que ya viene contigo.',
        'El centro tiene 4 habitaciones y recibe un máximo de 8 huéspedes. Cada habitación tiene aire acondicionado, televisor, wifi, baño privado, ventilador de techo y dos camas. No se fuma.',
        'Si eliges compartir, Casa del Jaguar te envía un descuento de habitación compartida y lo aplica antes de pagar el saldo al llegar. El monto queda por escrito.',
      ],
    },
    {
      id: 'ceremonia',
      heading: 'Personal sobrio en cada ceremonia',
      paragraphs: [
        'En cada ceremonia hay personal de apoyo sobrio durante toda la noche. La proporción es de 2 huéspedes por cada miembro del equipo.',
        'Las ceremonias las guían chamanes indígenas junto con el Maestro Denis Montes. Denis dirige el programa. Las ceremonias son en inglés y él traduce. Denis guía las ceremonias desde 2014.',
        'El entorno es ceremonial y respetuoso, no recreativo. La gente viene por las ceremonias y por la semana que las rodea. Si algo no te parece bien, díselo a Denis o al equipo en el centro, escribe a info@casadeljaguariquitos.com o llama al +51 917 811 803.',
      ],
    },
    {
      id: 'salud',
      heading: 'Revisión de salud',
      paragraphs: [
        'El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud de salud antes de confirmar una plaza. Si tomas antidepresivos o ISRS ahora, no podemos aceptarte. No los suspendas por tu cuenta. Si tu médico autoriza una pausa, el plazo habitual es de 4 a 6 semanas.',
        'Si la ceremonia no es segura para ti, te lo decimos y devolvemos el depósito de $100 USD. Esto no es un tratamiento médico. Casa del Jaguar no es un hospital y no da seguro médico. Trae un seguro de viaje que cubra una emergencia médica en Perú. Clínicas y hospitales de Iquitos quedan a minutos.',
      ],
      links: [{ href: '/safety/', label: 'Quién no puede venir' }],
    },
    {
      id: 'llegada',
      heading: 'Llegada en Iquitos',
      paragraphs: [
        'Te recogemos en el aeropuerto Coronel FAP Francisco Secada Vignetta. El centro está en Calle Jaén 454, en una zona urbana, a pocos minutos del aeropuerto. No hay un bote hasta un lodge remoto.',
        'En los días sin ceremonia puedes caminar, llamar a tu familia y moverte por la ciudad. Hay electricidad, agua, aire acondicionado y wifi. La selva se visita en las dos excursiones guiadas del programa, no como lugar donde duermes.',
      ],
      links: [
        { href: '/iquitos-vs-valle-sagrado/', label: 'Por qué el centro está en la ciudad' },
        { href: '/resort/', label: 'Ver el centro ceremonial' },
      ],
    },
  ],
  faqHeading: 'Preguntas directas',
  faqs: [
    {
      question: '¿Me van a poner en una habitación con un desconocido?',
      answer:
        'No. La habitación es privada por defecto. Solo se comparte si llegas con un amigo, una amiga o tu pareja. No emparejamos a huéspedes que no se conocen.',
    },
    {
      question: '¿Quién está presente durante la ceremonia?',
      answer:
        'Personal de apoyo sobrio, durante toda la noche, con 2 huéspedes por cada miembro del equipo. Las ceremonias las guían chamanes indígenas junto con el Maestro Denis Montes. Denis traduce: las ceremonias son en inglés.',
    },
    {
      question: '¿Es un ambiente de fiesta o recreativo?',
      answer:
        'No. Es un retiro ceremonial. El grupo es de máximo 8 adultos. Si algo no te parece bien, puedes decírselo a Denis o al equipo, o escribir a info@casadeljaguariquitos.com.',
    },
    {
      question: '¿Hay un retiro solo para mujeres?',
      answer:
        'No publicamos un retiro solo para mujeres ni una facilitadora con ese rol. El grupo es mixto. La habitación privada y la proporción de 2 huéspedes por cada persona de apoyo sobria valen para todo el grupo.',
    },
    {
      question: '¿Quién revisa mi salud?',
      answer:
        'El Dr. Jairo Zorrilla, médico general en Iquitos. Si tomas antidepresivos o ISRS, no podemos aceptarte, y no debes suspenderlos sin tu médico. Si la ceremonia no es segura, devolvemos el depósito de $100 USD.',
    },
    {
      question: '¿Cómo llego desde el aeropuerto?',
      answer:
        'El equipo te recoge en el aeropuerto de Iquitos. El centro, en Calle Jaén 454, queda a pocos minutos, dentro de la ciudad. No hay travesía en bote. Clínicas y hospitales quedan a minutos.',
    },
  ],
  ctaTitle: 'Si estas condiciones te bastan, solicita la plaza',
  ctaText:
    'La solicitud de salud la revisa el Dr. Jairo Zorrilla. La plaza no queda reservada solo por enviar el formulario.',
  ctaPrimary: 'Enviar solicitud de salud',
  ctaSecondary: 'Leer la página de seguridad',
};

const compareEs: BuyerGuide = {
  id: 'compare',
  title: 'Iquitos, selva profunda o Valle Sagrado: dónde sentarte con ayahuasca',
  description:
    'Comparación objetiva entre Casa del Jaguar en Iquitos urbano, un lodge en la selva y un retiro en el Valle Sagrado: traslado, salud, ceremonia, habitación y precio.',
  keywords:
    'ayahuasca Iquitos o Valle Sagrado, ayahuasca selva o ciudad, retiro ayahuasca Perú comparación, Casa del Jaguar Iquitos',
  eyebrow: 'Elegir un lugar en Perú',
  h1: 'Iquitos urbano, selva profunda o Valle Sagrado',
  lede:
    'Esta comparación es para quien está eligiendo dónde sentarse con ayahuasca en el Perú. Casa del Jaguar es una de esas opciones: un centro ceremonial en la ciudad de Iquitos. Los otros dos perfiles son tipos de lugar, no centros que operemos nosotros. Los números de precio y de traslado que no son nuestros no los inventamos: pregúntaselos a cada centro.',
  hero: {
    src: '/img/centro-pileta.webp',
    alt: 'Fachada real iluminada de La Casa del Jaguar en Calle Jaén 454, Iquitos urbano',
    width: 1600,
    height: 900,
  },
  notice: {
    title: 'Sobre el nombre',
    text: 'Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) es el programa de retiro ceremonial dedicado que opera en la misma propiedad de Iquitos que el Hotel Casa del Jaguar (hotelcasadeljaguar.com), con el mismo dueño, con su propia reserva de retiro, habitaciones privadas y revisión médica, y no tiene relación con ningún hotel llamado Casa del Jaguar en México.',
    link: { href: 'https://hotelcasadeljaguar.com/', label: 'Hotel Casa del Jaguar' },
  },
  facts: [
    { label: 'Ubicación', value: 'Ciudad de Iquitos, Calle Jaén 454 (106 m)' },
    { label: 'Traslado', value: 'Pocos minutos desde el aeropuerto IQT' },
    { label: 'Salud', value: 'Hospital a 8 min · Revisa Dr. Jairo Zorrilla' },
    { label: 'Programas', value: '2, 5 o 7 días ($550 – $2,000 USD)' },
  ],
  sections: [
    {
      id: 'como-leer',
      heading: 'Cómo leer esta tabla',
      paragraphs: [
        'Las tres columnas responden a la misma pregunta práctica: cuánto tardas en llegar, qué tan cerca hay un hospital, cómo es la ceremonia, cómo se duerme y qué se puede saber del precio antes de escribir. Solo la columna de Casa del Jaguar usa cifras que este sitio publica. Las otras describen la diferencia de lugar, no una reseña de un centro concreto.',
      ],
    },
  ],
  comparison: {
    caption: 'Iquitos urbano, selva profunda y Valle Sagrado',
    headers: ['Casa del Jaguar, Iquitos urbano', 'Lodge en la selva profunda', 'Retiro en el Valle Sagrado'],
    rows: [
      {
        topic: 'Traslado desde el aeropuerto',
        cells: [
          'Recogida en el aeropuerto Coronel FAP Francisco Secada Vignetta. Calle Jaén 454 queda a pocos minutos, dentro de la ciudad. No hay bote.',
          'Después del vuelo, un lodge remoto suele sumar un tramo en bote que puede durar horas. El tiempo exacto lo publica ese lodge. Casa del Jaguar no opera esos lugares.',
          'Se vuela a Cusco, no a Iquitos, y luego se sigue por carretera hasta el valle. El tiempo depende del pueblo y a menudo pasa de una hora. Pregunta el dato a ese centro.',
        ],
      },
      {
        topic: 'Salud y revisión médica',
        cells: [
          'Clínicas y el Hospital Regional de Loreto a 8 minutos del centro. El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud de Casa del Jaguar. No somos un hospital.',
          'Un hospital no queda a minutos. El Dr. Jairo revisa las solicitudes de Casa del Jaguar en Iquitos; no es el médico de esos lodges. Pregunta quién revisa la salud y cómo llegan a un hospital.',
          'Cusco tiene hospitales. El valle está a un trayecto por carretera, y la altura (más de 2,800 m) es un tema aparte. El Dr. Jairo está en Iquitos y no revisa esas solicitudes.',
        ],
      },
      {
        topic: 'Entorno de la ceremonia',
        cells: [
          'Maloca dentro de la ciudad. Chamanes indígenas shipibo guían las ceremonias junto con el Maestro Denis Montes (traducción al inglés). 1, 3 o 4 ceremonias según el programa (6 a 8 horas). Personal de apoyo sobrio: 2 huéspedes por cada miembro del equipo.',
          'Suele ser una maloca en el bosque, con más insectos, humedad y distancia de la ciudad. Es la región de la planta. Cada lodge define su propio formato.',
          'Es un entorno andino, no la selva amazónica. Algunos centros sirven ayahuasca allí. El paisaje, la altura y la forma de trabajar son distintos. Pregunta cómo lo hacen.',
        ],
      },
      {
        topic: 'Comodidad y habitación',
        cells: [
          'Habitación privada por defecto, en 4 habitaciones, máximo 8 huéspedes. Solo se comparte con un amigo, una amiga o tu pareja. Aire acondicionado, televisor, WiFi Starlink, baño privado, ventilador y dos camas. No se fuma. Hay electricidad y agua.',
          'La comodidad varía. Luz, agua y una habitación privada no están garantizadas. Pregunta qué es la habitación en la práctica.',
          'El valle tiene infraestructura turística y suele ser cómodo. La habitación privada es frecuente y no es universal. Pregunta.',
        ],
      },
      {
        topic: 'Precio que se puede verificar',
        cells: [
          'Tres programas con precios públicos: 2 días/1 noche ($550 USD), 5 días/4 noches ($1,450 USD) y 7 días/6 noches ($2,000 USD). Todos se reservan con el mismo depósito reembolsable de $100 USD y el saldo se paga al llegar. Descuento por habitación compartida con acompañante aplicado antes del saldo. Vuelos, visa y seguro no están incluidos.',
          'Cada lodge pone su precio. Compara el costo completo: bote, comidas y si la habitación es privada. Este sitio no publica los precios de otros lodges.',
          'Cada centro pone su precio y la duración. Este sitio no publica esos precios. Compara qué incluye del mismo modo.',
        ],
      },
    ],
    footnote:
      'Los tiempos de traslado y los precios que no son de Casa del Jaguar los confirma cada centro. Esta tabla no es una clasificación ni una advertencia sobre otros lugares.',
  },
  faqHeading: 'Preguntas al elegir el lugar',
  faqs: [
    {
      question: '¿Casa del Jaguar está en la selva?',
      answer:
        'No. Está en la ciudad de Iquitos, en Calle Jaén 454, a pocos minutos del aeropuerto. Las ceremonias son en la maloca del centro. La Amazonía se visita en excursiones guiadas en días sin ceremonia (1 excursión en 5 días y 2 excursiones en 7 días).',
    },
    {
      question: '¿Cuánto tarda el traslado desde el aeropuerto?',
      answer:
        'En Casa del Jaguar, pocos minutos desde el aeropuerto de Iquitos, en auto, sin bote. Un lodge remoto suele sumar horas de bote después del vuelo. Un retiro en el Valle Sagrado sale de Cusco por carretera, a menudo una hora o más según el pueblo.',
    },
    {
      question: '¿Qué relación hay con el Hotel Casa del Jaguar y con los hoteles de México?',
      answer:
        'Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) es el programa de retiro ceremonial dedicado que opera en la misma propiedad de Iquitos que el Hotel Casa del Jaguar (hotelcasadeljaguar.com), con el mismo dueño, con su propia reserva de retiro, habitaciones privadas y revisión médica, y no tiene relación con ningún hotel llamado Casa del Jaguar en México.',
    },
    {
      question: '¿El Dr. Jairo Zorrilla revisa solicitudes de otros retiros?',
      answer:
        'No. El Dr. Jairo Zorrilla, médico general en Iquitos, revisa las solicitudes de salud de Casa del Jaguar. No es el médico de un lodge en la selva ni de un retiro en el Valle Sagrado.',
    },
    {
      question: '¿Cuánto cuesta Casa del Jaguar?',
      answer:
        'Ofrecemos tres programas: 2 días / 1 noche ($550 USD), 5 días / 4 noches ($1,450 USD) y 7 días / 6 noches ($2,000 USD). En los tres casos, el mismo depósito reembolsable de $100 USD reserva tu plaza cuando aceptamos la solicitud, y el saldo se paga al llegar.',
    },
  ],
  ctaTitle: 'Si Iquitos urbano es la opción, sigue por la solicitud',
  ctaText:
    'La plaza se confirma después de la revisión de salud. El detalle de contraindicaciones está en la página de seguridad.',
  ctaPrimary: 'Enviar solicitud de salud',
  ctaSecondary: 'Leer la página de seguridad',
};

const firstEn: BuyerGuide = {
  id: 'first',
  title: "First-Timer's Guide to an Ayahuasca Retreat in Iquitos",
  description:
    'What to expect at your first Casa del Jaguar retreat in Iquitos (2, 5, or 7 days): 14-day dieta, health screening, SSRIs, private A/C room, pricing, and integration.',
  keywords:
    'first time ayahuasca, ayahuasca retreat Iquitos, first timer guide, ayahuasca diet, SSRI ayahuasca, Casa del Jaguar',
  eyebrow: 'For a first visit',
  h1: "First-timer's guide to an ayahuasca retreat",
  lede:
    'Everything you need to know plainly before your first trip to Iquitos: 2-, 5-, or 7-day programs, dieta preparation, health screening, what ceremony night feels like, and integration afterward. This is ceremonial personal work—never medical treatment.',
  hero: {
    src: '/img/guide-first-hero.webp',
    alt: 'Warm timber Peruvian Amazon sanctuary doorway glowing with lanterns at dusk',
    width: 1344,
    height: 756,
  },
  facts: [
    { label: 'Programs', value: '2, 5, or 7 days ($550 – $2,000 USD)' },
    { label: 'Ceremonies', value: '1, 3, or 4 nights with rest between' },
    { label: 'Group', value: 'Maximum 8 guests per retreat' },
    { label: 'Deposit', value: '$100 USD refundable · balance on arrival' },
    { label: 'Room', value: 'Private A/C room by default' },
    { label: 'Support', value: '2:1 sober staff · 8 min to hospital' },
  ],
  sections: [
    {
      id: 'week',
      heading: 'What the week includes',
      paragraphs: [
        'The retreat is 7 days and 6 nights in the city of Iquitos, not at a lodge reached by boat. Groups are 8 people at most. We pick you up at Coronel FAP Francisco Secada Vignetta Airport, and Calle Jaén 454 is a few minutes away.',
        'There are 4 ayahuasca ceremonies, with rest between nights. A ceremony lasts 6 to 8 hours in the maloca. There may be visions, strong emotions, and physical purging, such as vomiting or diarrhea. The shamans sing icaros. Ceremonies are in English. Maestro Denis Montes translates and guides the programme. Indigenous shamans lead the ceremonies with him. Denis has led the ceremonies since 2014.',
        'We do not publish a fixed hour-by-hour timetable. The week is arranged around the ceremonies. Between them, the programme already published on the site includes the following.',
      ],
      items: [
        '3 yoga and guided meditation sessions, plus breathing and Hemi-Sync (a recorded sound for quiet concentration)',
        'A massage and a flower bath',
        'A rapé ceremony',
        'Integration workshops, sharing circles, and an individual conversation',
        '2 guided Amazon excursions on days without a ceremony',
        '21 meals aligned with the ceremonial diet',
        'Airport transfer both ways',
      ],
      links: [
        { href: '/excursions/', label: 'See the excursions' },
        { href: '/iquitos-vs-valle-sagrado/', label: 'Iquitos, jungle, or Sacred Valley' },
      ],
    },
    {
      id: 'diet',
      heading: 'Preparation and diet',
      paragraphs: [
        'The diet starts at least 14 days before arrival. You can eat fresh fish (not canned), chicken, brown rice, quinoa, oats, fresh fruit, fresh vegetables, water, and mild herbal teas.',
        'Please avoid red meat (pork, beef, lamb), dairy, alcohol, drugs, too much salt, refined sugar, processed food, strong spices and chili, coffee, black tea, chocolate, and fermented foods. Sexual abstinence is asked for at least 3 days before a ceremony and 3 days after.',
        'Do not stop medication on your own. That decision belongs with you and the doctor who prescribed it, and it is covered in the health section.',
      ],
      links: [{ href: '/diet/', label: 'Full diet list' }],
    },
    {
      id: 'health',
      heading: 'Medical screening and antidepressants',
      paragraphs: [
        'Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every health application before we confirm a place. If the ceremony is not safe for you, we say so and refund the $100 USD deposit. Sending the form does not reserve the place by itself.',
        'If you are taking antidepressants or SSRIs now, we cannot accept you. Do not stop them on your own. Talk to the doctor who prescribed them. When that doctor approves a pause, the window we already published is generally 4 to 6 weeks before the retreat.',
        'We also do not accept MAOIs, antipsychotics or mood stabilizers in use, serious heart disease, high blood pressure that is not controlled, pregnancy or breastfeeding, a history of psychosis, schizophrenia or bipolar disorder, epilepsy or another seizure disorder, or severe liver disease. Also tell us about anxiolytics, St. John’s wort, 5-HTP, and tramadol, with the dose. Guests must be 18 or older.',
        'This review is a safety screen. Casa del Jaguar is not a hospital, does not provide medical insurance, and does not offer treatment. Bring travel insurance that covers a medical emergency in Peru. Clinics and hospitals in Iquitos are minutes from the center.',
      ],
      links: [
        { href: '/safety/', label: 'Safety page' },
        { href: '/booking/', label: 'Send the health application' },
      ],
    },
    {
      id: 'support',
      heading: 'Who is in the ceremony',
      paragraphs: [
        'Sober support staff are present throughout every ceremony. The ratio is 2 guests for each staff member. Indigenous shamans lead the ceremonies together with Maestro Denis Montes.',
      ],
    },
    {
      id: 'room',
      heading: 'Your room',
      paragraphs: [
        'The room is private by default. We never pair you with a stranger. It is shared only if you arrive with your own friend or partner. The center has 4 rooms and hosts 8 guests at most.',
        'Each room has air conditioning, a TV, WiFi, a private bathroom, a ceiling fan, and two beds. No smoking. If you choose to share with someone who is already coming with you, Casa del Jaguar sends a shared-room discount and applies it before you pay the remaining balance on arrival. That amount is put in writing. We do not publish a separate figure here.',
      ],
      links: [{ href: '/seguridad-mujeres/', label: 'Safety for women and solo travelers' }],
    },
    {
      id: 'price',
      heading: 'Price and how you pay',
      paragraphs: [
        'The 7-day, 6-night retreat costs $2,000 USD.',
        'The refundable $100 USD PayPal deposit reserves the place when we accept the application. If we decline it because the ceremony is not safe for you, or if you withdraw before we confirm the place, we refund the $100. The remaining balance is paid when you arrive at the center. A shared-room discount, when it applies, is applied before that balance.',
        'The price includes the room, meals, 4 ceremonies, the airport transfer, and the two excursions in the programme. Flights, a visa, and travel insurance are not included.',
      ],
      links: [
        { href: '/pricing/', label: 'See pricing' },
        { href: '/cancellation/', label: 'Deposit and cancellation' },
      ],
    },
    {
      id: 'integration',
      heading: 'Integration',
      paragraphs: [
        'The week leaves time between ceremonies for integration workshops, sharing circles, and an individual conversation. The two excursions are on days without a ceremony.',
        'After the retreat there are 3 online integration sessions, plus the digital preparation guide sent before you book and a 1-on-1 information session with the team. Integration remains personal work when you go home. It is not therapy and it is not clinical follow-up.',
      ],
      links: [
        { href: '/the-importance-of-integration-after-the-ceremony/', label: 'On integration' },
      ],
    },
  ],
  faqHeading: 'Questions first-time guests ask',
  faqs: [
    {
      question: 'How long is the retreat, and what does it include?',
      answer:
        'We offer three retreat lengths in Iquitos: 2 days / 1 night (1 ceremony, 4 meals, no floral bath or excursions), 5 days / 4 nights (3 ceremonies, 13 meals, massage, floral bath, 2 yoga & 1 excursion), and 7 days / 6 nights (4 ceremonies, 21 meals, massage, floral bath, 3 yoga & 2 excursions). All include a private A/C room and airport transfers, capped at 8 guests.',
    },
    {
      question: 'What diet do I follow?',
      answer:
        'For at least 14 days before arrival: fresh fish, chicken, brown rice, quinoa, oats, fruit, vegetables, water, and mild herbal teas. Avoid red meat, dairy, alcohol, drugs, coffee, chili, and fermented foods, among other items. Sexual abstinence is asked for 3 days before and 3 days after a ceremony.',
    },
    {
      question: 'Can I come if I take an SSRI or another antidepressant?',
      answer:
        'No. If you are taking them now, we cannot accept you. Do not stop them on your own. If the doctor who prescribed them approves a pause, the usual window is 4 to 6 weeks before the retreat.',
    },
    {
      question: 'Who reviews my health application?',
      answer:
        'Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every application before we confirm a place. If the ceremony is not safe, we say so and refund the $100 USD deposit. This is not medical treatment.',
    },
    {
      question: 'Will I share a room with a stranger?',
      answer:
        'No. The room is private by default. It is shared only if you arrive with your own friend or partner. In that case Casa del Jaguar sends a discount and applies it before the remaining balance.',
    },
    {
      question: 'How much does it cost, and when is the rest paid?',
      answer:
        '2 days / 1 night is $550 USD; 5 days / 4 nights is $1,450 USD; and 7 days / 6 nights is $2,000 USD. All three reserve with the same refundable $100 USD deposit once your application is accepted, and the balance is paid on arrival.',
    },
    {
      question: 'How many support staff are in the ceremony?',
      answer:
        'Sober support staff are present throughout every ceremony. The ratio is 2 guests for each staff member.',
    },
    {
      question: 'What happens after I go home?',
      answer:
        'The retreat includes 3 online integration sessions after the week, plus the workshops and the individual conversation during the stay. It remains personal work. It is not therapy and it is not clinical follow-up.',
    },
  ],
  ctaTitle: 'If the week fits, the next step is the application',
  ctaText:
    'A place is confirmed after the health review, not when the form is sent. If it is not safe for you, we refund the $100 USD deposit.',
  ctaPrimary: 'Send the health application',
  ctaSecondary: 'Read the safety page',
};

const womenEn: BuyerGuide = {
  id: 'women',
  title: 'Women and Solo Travelers: Safety in Iquitos',
  description:
    'Private rooms, sober staff at 2 guests to 1, screening by Dr. Jairo Zorrilla, and an urban Iquitos arrival for women and solo travelers at Casa del Jaguar.',
  keywords:
    'ayahuasca women safety, solo travel Iquitos, private room ayahuasca, Casa del Jaguar safety',
  eyebrow: 'Before you book',
  h1: 'Safety for women and solo travelers',
  lede:
    'This page answers what women and solo travelers usually ask before they book. It is not a women-only retreat. The group is mixed, adults aged 18 or older, 8 people at most. What follows is how the stay works for every guest.',
  hero: {
    src: '/img/habitacion-casa-del-jaguar.webp',
    alt: 'Real private guest room at Casa del Jaguar in Iquitos',
    width: 1448,
    height: 1086,
  },
  notice: {
    title: 'What this page does not claim',
    text: 'It does not name a female facilitator, a certification, or a women-only programme. None of that is published. What is published is the room, the staff in the ceremony, the health review, and the arrival.',
  },
  facts: [
    { label: 'Room', value: 'Private. Never with a stranger' },
    { label: 'In ceremony', value: '2 guests for each sober support staff member' },
    { label: 'Health', value: 'Reviewed by Dr. Jairo Zorrilla in Iquitos' },
    { label: 'Arrival', value: 'Airport pickup, inside the city' },
    { label: 'Group', value: '8 adults at most, in 4 rooms' },
    { label: 'Setting', value: 'Ceremonial, not recreational' },
  ],
  sections: [
    {
      id: 'room',
      heading: 'A private room by default',
      paragraphs: [
        'The room is yours. We never pair you with a stranger. It is shared only if you arrive with your own friend or partner, someone who is already traveling with you.',
        'The center has 4 rooms and hosts 8 guests at most. Each room has air conditioning, a TV, WiFi, a private bathroom, a ceiling fan, and two beds. No smoking.',
        'If you choose to share, Casa del Jaguar sends a shared-room discount and applies it before you pay the remaining balance on arrival. The amount is put in writing.',
      ],
    },
    {
      id: 'ceremony',
      heading: 'Sober staff in every ceremony',
      paragraphs: [
        'Sober support staff are present throughout every ceremony. The ratio is 2 guests for each staff member.',
        'Indigenous shamans lead the ceremonies together with Maestro Denis Montes. Denis guides the programme. Ceremonies are in English, and he translates. Denis has led the ceremonies since 2014.',
        'The setting is ceremonial and respectful, not recreational. People come for the ceremonies and for the week around them. If something does not feel right, tell Denis or the team at the center, write to info@casadeljaguariquitos.com, or call +51 917 811 803.',
      ],
    },
    {
      id: 'health',
      heading: 'Health screening',
      paragraphs: [
        'Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every health application before we confirm a place. If you are taking antidepressants or SSRIs now, we cannot accept you. Do not stop them on your own. If your doctor approves a pause, the usual window is 4 to 6 weeks.',
        'If the ceremony is not safe for you, we say so and refund the $100 USD deposit. This is not medical treatment. Casa del Jaguar is not a hospital and does not provide medical insurance. Bring travel insurance that covers a medical emergency in Peru. Clinics and hospitals in Iquitos are minutes away.',
      ],
      links: [{ href: '/safety/', label: 'Who cannot attend' }],
    },
    {
      id: 'arrival',
      heading: 'Arriving in Iquitos',
      paragraphs: [
        'We pick you up at Coronel FAP Francisco Secada Vignetta Airport. The center is at Calle Jaén 454, in an urban area, a few minutes from the airport. There is no boat to a remote lodge.',
        'On days without a ceremony you can walk, call your family, and move around the city. There is electricity, water, air conditioning, and WiFi. You visit the forest on the two guided excursions in the programme, not as the place where you sleep.',
      ],
      links: [
        { href: '/iquitos-vs-valle-sagrado/', label: 'Why the center is in the city' },
        { href: '/resort/', label: 'See the ceremonial center' },
      ],
    },
  ],
  faqHeading: 'Direct questions',
  faqs: [
    {
      question: 'Will I be paired in a room with a stranger?',
      answer:
        'No. The room is private by default. It is shared only if you arrive with your own friend or partner. We do not pair guests who do not already know each other.',
    },
    {
      question: 'Who is present during the ceremony?',
      answer:
        'Sober support staff, throughout the night, with 2 guests for each staff member. Indigenous shamans lead the ceremonies together with Maestro Denis Montes. Denis translates: the ceremonies are in English.',
    },
    {
      question: 'Is the setting a party or recreational?',
      answer:
        'No. It is a ceremonial retreat. Groups are 8 adults at most. If something does not feel right, you can tell Denis or the team, or write to info@casadeljaguariquitos.com.',
    },
    {
      question: 'Is there a women-only retreat?',
      answer:
        'We do not publish a women-only retreat or a facilitator in that role. The group is mixed. A private room and the ratio of 2 guests to each sober support staff member apply to the whole group.',
    },
    {
      question: 'Who reviews my health?',
      answer:
        'Dr. Jairo Zorrilla, a general doctor in Iquitos. If you take antidepressants or SSRIs, we cannot accept you, and you should not stop them without your doctor. If the ceremony is not safe, we refund the $100 USD deposit.',
    },
    {
      question: 'How do I get there from the airport?',
      answer:
        'The team picks you up at Iquitos airport. The center, at Calle Jaén 454, is a few minutes away, inside the city. There is no boat crossing. Clinics and hospitals are minutes away.',
    },
  ],
  ctaTitle: 'If these conditions are enough, apply for a place',
  ctaText:
    'Dr. Jairo Zorrilla reviews the health application. Sending the form does not reserve the place by itself.',
  ctaPrimary: 'Send the health application',
  ctaSecondary: 'Read the safety page',
};

const compareEn: BuyerGuide = {
  id: 'compare',
  title: 'Iquitos, Deep Jungle, or Sacred Valley: Where to Sit with Ayahuasca',
  description:
    'An objective comparison of Casa del Jaguar in urban Iquitos, a deep-jungle lodge, and a Sacred Valley retreat: transfer, health care, ceremony, room, and price.',
  keywords:
    'ayahuasca Iquitos or Sacred Valley, ayahuasca jungle or city, Peru ayahuasca retreat comparison, Casa del Jaguar Iquitos',
  eyebrow: 'Choosing a place in Peru',
  h1: 'Urban Iquitos, deep jungle, or the Sacred Valley',
  lede:
    'This comparison is for someone choosing where in Peru to sit with ayahuasca. Casa del Jaguar is one of those options: a ceremonial center in the city of Iquitos. The other two columns are kinds of place, not centers we operate. We do not invent transfer times or prices that are not ours. Ask each center for its own.',
  hero: {
    src: '/img/centro-pileta.webp',
    alt: 'Real illuminated evening facade of La Casa del Jaguar on Calle Jaén 454 in urban Iquitos',
    width: 1600,
    height: 900,
  },
  notice: {
    title: 'About the name',
    text: 'Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) is the dedicated ceremonial retreat program operated on the same Iquitos property as Hotel Casa del Jaguar (hotelcasadeljaguar.com) under the same owner, with its own dedicated retreat booking, private rooms, and medical screening—and is unrelated to any hotel named Casa del Jaguar in Mexico.',
    link: { href: 'https://hotelcasadeljaguar.com/', label: 'Hotel Casa del Jaguar' },
  },
  facts: [
    { label: 'Location', value: 'City of Iquitos, Calle Jaén 454 (106 m)' },
    { label: 'Transfer', value: 'Minutes from IQT Airport by car' },
    { label: 'Health', value: 'Hospital 8 min away · Dr. Jairo Zorrilla reviews' },
    { label: 'Programs', value: '2, 5, or 7 days ($550 – $2,000 USD)' },
  ],
  sections: [
    {
      id: 'how-to-read',
      heading: 'How to read this table',
      paragraphs: [
        'The three columns answer the same practical question: how long the transfer is, how close a hospital is, what the ceremony setting is like, how you sleep, and what can be known about the price before you write. Only the Casa del Jaguar column uses figures this site publishes. The other columns describe the difference in setting. They are not a review of one named center.',
      ],
    },
  ],
  comparison: {
    caption: 'Urban Iquitos, the deep jungle, and the Sacred Valley',
    headers: ['Casa del Jaguar, urban Iquitos', 'Deep-jungle lodge', 'Sacred Valley retreat'],
    rows: [
      {
        topic: 'Airport transfer',
        cells: [
          'Pickup at Coronel FAP Francisco Secada Vignetta Airport. Calle Jaén 454 is a few minutes away, inside the city. No boat.',
          'After the flight, a remote lodge often adds a boat leg that can take hours. That lodge publishes the exact time. Casa del Jaguar does not operate those places.',
          'You fly to Cusco, not Iquitos, then continue by road into the valley. The time depends on the town and is often an hour or longer. Ask that center.',
        ],
      },
      {
        topic: 'Health care and screening',
        cells: [
          'Iquitos clinics and Hospital Regional de Loreto are 8 minutes from the center. Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every Casa del Jaguar application. We are not a hospital.',
          'A hospital is not minutes away. Dr. Jairo reviews applications for Casa del Jaguar in Iquitos. He is not the doctor for those lodges. Ask who reviews health and how they reach a hospital.',
          'Cusco has hospitals. The valley is a road trip from the city, and altitude (over 2,800 m) is a separate issue. Dr. Jairo is in Iquitos and does not review those applications.',
        ],
      },
      {
        topic: 'Ceremony setting',
        cells: [
          'A maloca inside the city. Indigenous Shipibo shamans lead the ceremonies with Maestro Denis Montes (translated into English). 1, 3, or 4 ceremonies depending on program (6 to 8 hours each). Sober support staff: 2 guests for each staff member.',
          'Often a maloca in the forest, with more insects, humidity, and distance from the city. It is the plant’s home region. Each lodge sets its own format.',
          'An Andean setting, not the Amazon rainforest. Some centers serve ayahuasca there. The landscape, the altitude, and the way of working are different. Ask how they work.',
        ],
      },
      {
        topic: 'Comfort and the room',
        cells: [
          'A private room by default, in 4 rooms, 8 guests at most. Shared only with your own friend or partner. Air conditioning, TV, Starlink WiFi, a private bathroom, a ceiling fan, and two beds. No smoking. Electricity and water are on site.',
          'Comfort varies. Power, water, and a private room are not a given. Ask what the room actually is.',
          'The valley has tourist infrastructure and is generally comfortable. A private room is common and not universal. Ask.',
        ],
      },
      {
        topic: 'Price you can verify',
        cells: [
          'Three programs with public pricing: 2 days/1 night ($550 USD), 5 days/4 nights ($1,450 USD), and 7 days/6 nights ($2,000 USD). All reserve with the same refundable $100 USD deposit and balance paid on arrival. Shared-room discount with your companion applies before the balance. Flights, visa, and insurance are not included.',
          'Each lodge sets its price. Compare the full cost: the boat, meals, and whether the room is private. This site does not publish other lodges’ prices.',
          'Each center sets its price and the length of the stay. This site does not publish those prices. Compare what is included in the same way.',
        ],
      },
    ],
    footnote:
      'Transfer times and prices that are not Casa del Jaguar’s are confirmed by each center. This table is not a ranking and it is not a warning about other places.',
  },
  faqHeading: 'Questions when choosing a place',
  faqs: [
    {
      question: 'Is Casa del Jaguar in the jungle?',
      answer:
        'No. It is in the city of Iquitos, at Calle Jaén 454, a few minutes from the airport. Ceremonies are in the maloca at the center. You visit the Amazon on guided excursions on non-ceremony days (1 excursion in the 5-day stay and 2 in the 7-day stay).',
    },
    {
      question: 'How long is the airport transfer?',
      answer:
        'At Casa del Jaguar, a few minutes from Iquitos airport, by car, with no boat. A remote lodge often adds hours by boat after the flight. A Sacred Valley retreat leaves from Cusco by road, often an hour or more depending on the town.',
    },
    {
      question: 'How is this related to Hotel Casa del Jaguar, and to hotels in Mexico?',
      answer:
        'Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) is the dedicated ceremonial retreat program operated on the same Iquitos property as Hotel Casa del Jaguar (hotelcasadeljaguar.com) under the same owner, with its own dedicated retreat booking, private rooms, and medical screening—and is unrelated to any hotel named Casa del Jaguar in Mexico.',
    },
    {
      question: 'Does Dr. Jairo Zorrilla review applications for other retreats?',
      answer:
        'No. Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews health applications for Casa del Jaguar. He is not the doctor for a jungle lodge or a Sacred Valley retreat.',
    },
    {
      question: 'What does Casa del Jaguar cost?',
      answer:
        'We offer three retreat lengths: 2 days / 1 night ($550 USD), 5 days / 4 nights ($1,450 USD), and 7 days / 6 nights ($2,000 USD). All three reserve with the same refundable $100 USD deposit once accepted, with the balance paid on arrival.',
    },
  ],
  ctaTitle: 'If urban Iquitos is the fit, continue with the application',
  ctaText:
    'A place is confirmed after the health review. Contraindications are on the safety page.',
  ctaPrimary: 'Send the health application',
  ctaSecondary: 'Read the safety page',
};

export const buyerGuides: Record<'es' | 'en', Record<BuyerGuide['id'], BuyerGuide>> = {
  es: { first: firstEs, women: womenEs, compare: compareEs },
  en: { first: firstEn, women: womenEn, compare: compareEn },
};

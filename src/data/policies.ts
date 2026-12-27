import { pageMeta } from './page-meta';

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type PolicyPage = {
  title: string;
  description: string;
  lede: string;
  sections: PolicySection[];
};

const dietEs: PolicyPage = {
  title: 'Dieta antes del retiro',
  description: pageMeta.es.diet.description,
  lede:
    'Durante al menos dos semanas antes de llegar, come simple. Esta es la dieta que pedimos. No suspendas medicamentos por tu cuenta: eso está en la página de seguridad, y la decisión es entre tú y tu médico.',
  sections: [
    {
      heading: 'Cuánto tiempo',
      paragraphs: [
        'Empieza al menos 14 días antes de tu llegada.',
      ],
    },
    {
      heading: 'Puedes comer',
      items: [
        'Pescado fresco, no enlatado',
        'Pollo',
        'Arroz integral, quinoa y avena',
        'Fruta fresca',
        'Verduras frescas',
        'Agua',
        'Infusiones de hierbas suaves',
      ],
    },
    {
      heading: 'Evita',
      items: [
        'Carne roja: cerdo, res, cordero',
        'Lácteos',
        'Alcohol y drogas',
        'Sal en exceso',
        'Azúcar refinada',
        'Comida procesada',
        'Condimentos fuertes y picante',
        'Café y té negro',
        'Chocolate',
        'Alimentos fermentados',
      ],
    },
    {
      heading: 'Relaciones sexuales',
      paragraphs: [
        'Pide abstinencia sexual al menos 3 días antes de la ceremonia y 3 días después. Es parte de la preparación que ya estaba en los términos.',
      ],
    },
  ],
};

const dietEn: PolicyPage = {
  title: 'Diet before the retreat',
  description: pageMeta.en.diet.description,
  lede:
    'For at least two weeks before you arrive, eat simply. This is the diet we ask for. Do not stop medication on your own. That decision belongs on the safety page, between you and your doctor.',
  sections: [
    {
      heading: 'How long',
      paragraphs: [
        'Start at least 14 days before arrival.',
      ],
    },
    {
      heading: 'You can eat',
      items: [
        'Fresh fish, not canned',
        'Chicken',
        'Brown rice, quinoa, and oats',
        'Fresh fruit',
        'Fresh vegetables',
        'Water',
        'Mild herbal teas',
      ],
    },
    {
      heading: 'Avoid',
      items: [
        'Red meat: pork, beef, lamb',
        'Dairy',
        'Alcohol and drugs',
        'Too much salt',
        'Refined sugar',
        'Processed food',
        'Strong spices and chili',
        'Coffee and black tea',
        'Chocolate',
        'Fermented foods',
      ],
    },
    {
      heading: 'Sex',
      paragraphs: [
        'We ask for sexual abstinence for at least 3 days before the ceremony and 3 days after. That rule was already in the terms.',
      ],
    },
  ],
};

const safetyEs: PolicyPage = {
  title: 'Seguridad y quién no puede venir',
  description: pageMeta.es.safety.description,
  lede:
    'La ayahuasca no es para todo el mundo. El Dr. Jairo Zorrilla, médico general en Iquitos, revisa todas las solicitudes de salud. Si la ceremonia no es segura para ti, te lo decimos y devolvemos el depósito de $100 USD. Esto es un retiro ceremonial de trabajo personal y espiritual. No es un tratamiento médico.',
  sections: [
    {
      heading: 'Antidepresivos e ISRS',
      paragraphs: [
        'Si tomas antidepresivos o ISRS ahora, no podemos aceptarte en la ceremonia. No los suspendas por tu cuenta. Habla con el médico que te los recetó. Cuando ese médico autoriza una pausa, el plazo que ya publicamos es en general de 4 a 6 semanas antes del retiro.',
        'El formulario de la solicitud pregunta esto al inicio de la sección de salud. Declara también IMAO, ansiolíticos, hierba de San Juan, 5-HTP y tramadol, con la dosis.',
      ],
    },
    {
      heading: 'Quién revisa la solicitud',
      paragraphs: [
        'El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud de salud antes de confirmar una plaza.',
      ],
    },
    {
      heading: 'Personal en la ceremonia',
      paragraphs: [
        'En cada ceremonia hay personal de apoyo sobrio durante toda la noche. La proporción es de 2 huéspedes por cada miembro del equipo.',
      ],
    },
    {
      heading: 'Quién puede solicitar',
      paragraphs: [
        'Adultos de 18 años o más. Cada solicitud se lee por separado. Completar el formulario no reserva la plaza.',
      ],
    },
    {
      heading: 'No podemos aceptarte si ahora mismo tienes',
      items: [
        'Antidepresivos en uso (ISRS, IMAO, tricíclicos)',
        'Antipsicóticos o estabilizadores del ánimo',
        'Un problema cardíaco grave, como insuficiencia cardíaca o arritmias',
        'Presión arterial alta no controlada',
        'Embarazo o lactancia',
        'Historial de psicosis, esquizofrenia o trastorno bipolar',
        'Epilepsia u otro trastorno convulsivo',
        'Enfermedad hepática grave',
      ],
    },
    {
      heading: 'Medicamentos',
      paragraphs: [
        'Si tomas antidepresivos, ansiolíticos u otros psicotrópicos, no los suspendas solo. Habla con el médico que te los recetó. Cuando un médico autoriza una pausa, el plazo habitual que ya publicábamos es de 4 a 6 semanas antes del retiro.',
        'También declara hierba de San Juan, 5-HTP y tramadol. Nombra todo lo que tomas, incluidas dosis y la fecha en que empezaste.',
      ],
    },
    {
      heading: 'Durante la semana',
      paragraphs: [
        'Las ceremonias las guían chamanes indígenas junto con el Maestro Denis Montes. Denis guía el programa completo. Las ceremonias son en inglés y Denis traduce.',
        'Casa del Jaguar está en la ciudad de Iquitos. Clínicas y hospitales quedan a minutos del centro. No somos un hospital y no damos seguro médico.',
        'Trae un seguro de viaje que cubra una emergencia médica en Perú. El centro no lo incluye.',
      ],
    },
  ],
};

const safetyEn: PolicyPage = {
  title: 'Safety and who cannot attend',
  description: pageMeta.en.safety.description,
  lede:
    'Ayahuasca is not for everyone. Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every health application. If the ceremony is not safe for you, we say so and refund the $100 USD deposit. This is a ceremonial retreat for personal and spiritual work. It is not medical treatment.',
  sections: [
    {
      heading: 'Antidepressants and SSRIs',
      paragraphs: [
        'If you are taking antidepressants or SSRIs now, we cannot accept you for the ceremony. Do not stop them on your own. Talk to the doctor who prescribed them. When that doctor approves a pause, the window we already published is generally 4 to 6 weeks before the retreat.',
        'The application form asks this at the start of the health section. Also tell us about MAOIs, anxiolytics, St. John’s wort, 5-HTP, and tramadol, with the dose.',
      ],
    },
    {
      heading: 'Who reviews the application',
      paragraphs: [
        'Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every health application before we confirm a place.',
      ],
    },
    {
      heading: 'Staff in the ceremony',
      paragraphs: [
        'Sober support staff are present throughout every ceremony. The ratio is 2 guests for each staff member.',
      ],
    },
    {
      heading: 'Who can apply',
      paragraphs: [
        'Adults aged 18 or older. Each application is read on its own. Sending the form does not reserve the place.',
      ],
    },
    {
      heading: 'We cannot accept you if you currently have',
      items: [
        'Antidepressants in use (SSRIs, MAOIs, tricyclics)',
        'Antipsychotics or mood stabilizers',
        'Serious heart disease, including heart failure or arrhythmias',
        'High blood pressure that is not controlled',
        'Pregnancy or breastfeeding',
        'A history of psychosis, schizophrenia, or bipolar disorder',
        'Epilepsy or another seizure disorder',
        'Severe liver disease',
      ],
    },
    {
      heading: 'Medication',
      paragraphs: [
        'If you take antidepressants, anxiolytics, or other psychiatric medicines, do not stop them on your own. Talk to the doctor who prescribed them. When a doctor approves a pause, the window we already published is generally 4 to 6 weeks before the retreat.',
        'Also tell us about St. John’s wort, 5-HTP, and tramadol. Name everything you take, including the dose and when you started.',
      ],
    },
    {
      heading: 'During the week',
      paragraphs: [
        'Ceremonies are led by indigenous shamans together with Maestro Denis Montes. Denis guides the whole programme. Ceremonies are in English, and Denis translates.',
        'Casa del Jaguar is in the city of Iquitos. Clinics and hospitals are minutes away. We are not a hospital, and we do not provide medical insurance.',
        'Bring travel insurance that covers a medical emergency in Peru. The retreat price does not include it.',
      ],
    },
  ],
};

const cancellationEs: PolicyPage = {
  title: 'Precio, depósito y cancelación',
  description: pageMeta.es.cancellation.description,
  lede:
    'Ofrecemos tres programas en Iquitos: 2 días/1 noche ($550 USD), 5 días/4 noches ($1,450 USD) y 7 días/6 noches ($2,000 USD). Los tres reservan con el mismo depósito reembolsable de $100 USD, habitación privada por defecto y máximo 8 personas.',
  sections: [
    {
      heading: 'Depósito',
      paragraphs: [
        'El depósito reembolsable de $100 USD por PayPal reserva la plaza cuando aceptamos la solicitud. Si la rechazamos porque la ceremonia no es segura para ti, devolvemos los $100 completos.',
        'Si retiras la solicitud antes de que confirmemos la plaza, también devolvemos los $100. El saldo restante se paga al llegar al centro en Iquitos.',
      ],
    },
    {
      heading: 'Después de confirmar',
      items: [
        'Más de 60 días antes de la llegada: reembolso del 90%',
        'Entre 30 y 60 días: reembolso del 50%',
        'Menos de 30 días: no hay reembolso. Puedes pasar la reserva a otra fecha sin costo extra',
        'Una emergencia médica documentada se revisa caso por caso',
      ],
    },
    {
      heading: 'Qué cubre el precio',
      paragraphs: [
        'El precio incluye la habitación privada con aire acondicionado, comidas según dieta ceremonial (4, 13 o 21 comidas), ceremonias de ayahuasca (1, 3 o 4 noches), traslado de ida y vuelta al aeropuerto de Iquitos, y en los programas de 5 y 7 días: masaje, baño floral, yoga y excursiones amazónicas guiadas (sin baño floral ni excursiones en el programa de 2 días). La habitación solo se comparte si vienes con un amigo, una amiga o tu pareja, aplicando un descuento por escrito antes del saldo.',
        'No incluyen vuelos, visa ni seguro de viaje.',
      ],
    },
  ],
};

const cancellationEn: PolicyPage = {
  title: 'Price, deposit, and cancellation',
  description: pageMeta.en.cancellation.description,
  lede:
    'We offer three retreat programs in Iquitos: 2 days/1 night ($550 USD), 5 days/4 nights ($1,450 USD), and 7 days/6 nights ($2,000 USD). All three reserve with the same refundable $100 USD deposit, a private room by default, and a maximum of 8 guests.',
  sections: [
    {
      heading: 'Deposit',
      paragraphs: [
        'The refundable $100 USD PayPal deposit reserves the place when we accept the application. If we decline it because the ceremony is not safe for you, we refund the $100 in full.',
        'If you withdraw the application before we confirm your place, we also refund the $100. The remaining balance is paid when you arrive at the center in Iquitos.',
      ],
    },
    {
      heading: 'After we confirm',
      items: [
        'More than 60 days before arrival: 90% refund',
        'Between 30 and 60 days: 50% refund',
        'Less than 30 days: no refund. You can move the booking to another date at no extra cost',
        'A documented medical emergency is reviewed case by case',
      ],
    },
    {
      heading: 'What the price covers',
      paragraphs: [
        'Pricing covers your private A/C room, ceremonial dieta meals (4, 13, or 21 meals), ayahuasca ceremonies (1, 3, or 4 nights), round-trip Iquitos airport transfers, plus massage, floral bath, yoga, and guided Amazon excursions on 5- and 7-day stays (no floral bath or excursions on the 2-day stay). Rooms are shared only if you arrive with your own friend or partner, with a written shared-room discount applied before paying your balance on arrival.',
        'Flights, visas, and travel insurance are not included.',
      ],
    },
  ],
};

export const policies = {
  es: { diet: dietEs, safety: safetyEs, cancellation: cancellationEs },
  en: { diet: dietEn, safety: safetyEn, cancellation: cancellationEn },
};

export type FaqItem = {
  question: string;
  /** Plain text used in FAQPage JSON-LD. */
  answer: string;
  /** HTML when the visible answer includes a link. */
  html?: string;
};

export type FaqSection = {
  title: string;
  items: FaqItem[];
};

const excursionsEs =
  'No. Casa del Jaguar está en una zona urbana de la ciudad de Iquitos, a pocos minutos del aeropuerto, y las ceremonias se realizan en nuestra maloca dentro del centro. No es un lodge remoto en la selva. Lo hacemos así porque clínicas y hospitales quedan cerca, hay electricidad y agua estables, y hay menos exposición a mosquitos y a condiciones extremas. La selva la vives con nosotros en excursiones guiadas durante tus días de integración.';

const activitiesEs =
  'Sí. En los retiros de 5 y 7 días hay yoga restaurativo, masaje terapéutico, baño floral amazónico, Hemi-Sync, talleres de integración y excursiones guiadas al Amazonas (1 excursión en 5 días y 2 en 7 días), siempre en días sin ceremonia. El programa de 2 días y 1 noche se enfoca en 1 ceremonia, habitación privada, 4 comidas e integración 1 a 1 (no incluye baño floral, masaje, yoga ni excursiones).';

const excursionsEn =
  'No. Casa del Jaguar is in an urban area of the city of Iquitos, minutes from the airport, and ceremonies take place in our maloca at the center. It is not a remote jungle lodge. We work this way because clinics and hospitals are close, electricity and water are stable, and there is less exposure to mosquitoes and extreme conditions. You see the jungle with us on guided excursions during integration days.';

const activitiesEn =
  'Yes. Our 5- and 7-day retreats include restorative yoga, therapeutic massage, a traditional floral bath, Hemi-Sync, integration workshops, and guided Amazon excursions (1 excursion on 5 days, 2 on 7 days), always on non-ceremony days. The 2-day, 1-night program focuses on 1 ceremony, private A/C room, 4 meals, and 1-on-1 integration (does not include floral bath, massage, yoga, or excursions).';

const safetyEs =
  'No es segura para todo el mundo. Si tomas antidepresivos o ISRS ahora, no podemos aceptarte. No los suspendas por tu cuenta. El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud de salud. En cada ceremonia hay personal de apoyo sobrio, con 2 huéspedes por cada miembro del equipo. Las ceremonias las guían chamanes indígenas junto con el Maestro Denis Montes. Denis guía las ceremonias desde 2014. Las ceremonias son en inglés y Denis traduce. Tampoco aceptamos embarazo, lactancia, IMAO en uso, antipsicóticos, problemas cardíacos graves, presión alta no controlada, psicosis, esquizofrenia, bipolar, epilepsia ni enfermedad hepática grave. Clínicas y hospitales de Iquitos quedan a minutos del centro. No es un tratamiento médico y no damos seguro médico.';

const safetyEn =
  'It is not safe for everyone. If you are taking antidepressants or SSRIs now, we cannot accept you. Do not stop them on your own. Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every health application. Sober support staff are present throughout every ceremony, with 2 guests for each staff member. Indigenous shamans lead the ceremonies together with Maestro Denis Montes. Denis has led the ceremonies since 2014. Ceremonies are in English, and Denis translates. We also do not accept pregnancy, breastfeeding, MAOIs in use, antipsychotics, serious heart disease, uncontrolled high blood pressure, psychosis, schizophrenia, bipolar disorder, epilepsy, or severe liver disease. Clinics and hospitals in Iquitos are minutes from the center. This is not medical treatment, and we do not provide medical insurance.';

export const faqs: Record<'es' | 'en', FaqSection[]> = {
  es: [
    {
      title: 'Preguntas Generales',
      items: [
        {
          question: '¿Tomas antidepresivos o ISRS?',
          answer:
            'Si los tomas ahora, no podemos aceptarte en la ceremonia. No los suspendas por tu cuenta. Habla con el médico que te los recetó. Si ese médico autoriza una pausa, el plazo habitual es de 4 a 6 semanas antes del retiro. El Dr. Jairo Zorrilla, médico general en Iquitos, revisa cada solicitud. En cada ceremonia hay personal de apoyo sobrio, con 2 huéspedes por cada miembro del equipo. Esto no es un tratamiento médico.',
        },
        {
          question: '¿Qué es la ayahuasca y para qué se utiliza?',
          answer:
            'La ayahuasca es una bebida de plantas que los pueblos indígenas de la Amazonía han usado durante generaciones. En Casa del Jaguar se trabaja en ceremonia, con un propósito personal y espiritual. No es un tratamiento médico ni sustituye a un médico o a un psiquiatra.',
        },
        {
          question: '¿Es seguro participar en ceremonias de ayahuasca?',
          answer: safetyEs,
          html: `${safetyEs} El detalle está en la <a href="/safety/" class="text-[#B8854A] underline">página de seguridad</a>.`,
        },
        {
          question: '¿Quién puede participar en los retiros?',
          answer:
            'Adultos de 18 años o más. Hay que completar la solicitud de salud. El grupo es de máximo 8 personas. Si la ceremonia no es segura para ti, no confirmamos la plaza y devolvemos el depósito de $100 USD.',
        },
        {
          question: '¿En qué idioma son las ceremonias?',
          answer:
            'Las ceremonias son en inglés. El Maestro Denis Montes traduce. El programa completo lo guía Denis, y las ceremonias las conduce junto con chamanes indígenas.',
        },
      ],
    },
    {
      title: 'Preparación',
      items: [
        {
          question: '¿Cómo debo prepararme antes del retiro?',
          answer:
            'Durante al menos dos semanas antes de llegar puedes comer pescado fresco, pollo, arroz integral, quinoa, avena, fruta, verduras, agua e infusiones suaves. Evita carne roja, lácteos, alcohol, drogas, sal en exceso, azúcar refinada, comida procesada, condimentos fuertes, café, té negro, chocolate y fermentados. Pedimos abstinencia sexual 3 días antes y 3 días después de la ceremonia.',
          html: `Durante al menos dos semanas antes de llegar puedes comer pescado fresco, pollo, arroz integral, quinoa, avena, fruta, verduras, agua e infusiones suaves. Evita carne roja, lácteos, alcohol, drogas, sal en exceso, azúcar refinada, comida procesada, condimentos fuertes, café, té negro, chocolate y fermentados. Pedimos abstinencia sexual 3 días antes y 3 días después de la ceremonia. La lista está en la <a href="/diet/" class="text-[#B8854A] underline">página de dieta</a>.`,
        },
        {
          question: '¿Qué medicamentos debo suspender?',
          answer:
            'No suspendas antidepresivos, ansiolíticos ni otros psicotrópicos sin tu médico. Si tu médico autoriza una pausa, el plazo habitual es de 4 a 6 semanas. Declara también hierba de San Juan, 5-HTP y tramadol.',
        },
      ],
    },
    {
      title: 'Ceremonias',
      items: [
        {
          question: '¿Cuántas ceremonias incluye el retiro?',
          answer:
            'Ofrecemos tres duraciones: el retiro de 2 días y 1 noche incluye 1 ceremonia; el de 5 días y 4 noches incluye 3 ceremonias; y nuestro programa principal de 7 días y 6 noches incluye 4 ceremonias de ayahuasca. Los retiros de 5 y 7 días incluyen además baño floral, masaje, yoga e integración diaria. El grupo es de máximo 8 personas y Denis traduce en inglés y español.',
        },
        {
          question: '¿Qué puedo esperar durante una ceremonia?',
          answer:
            'Las ceremonias duran de 6 a 8 horas. Puede haber visiones, emociones fuertes y purga física, como vómito o diarrea. Los chamanes cantan ícaros. Denis está en el programa y traduce lo que se dice en inglés.',
        },
      ],
    },
    {
      title: 'Alojamiento y Servicios',
      items: [
        {
          question: '¿Dónde se realizan las ceremonias? ¿Es en la selva?',
          answer: excursionsEs,
          html: `No. Casa del Jaguar está en una zona urbana de la ciudad de Iquitos, a pocos minutos del aeropuerto, y las ceremonias se realizan en nuestra maloca dentro del centro. No es un lodge remoto en la selva. Lo hacemos así porque clínicas y hospitales quedan cerca, hay electricidad y agua estables, y hay menos exposición a mosquitos y a condiciones extremas. La selva la vives con nosotros en <a href="/excursions/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">excursiones guiadas</a> durante tus días de integración.`,
        },
        {
          question: '¿Qué incluye el alojamiento?',
          answer:
            'La habitación es privada por defecto y solo se comparte si vienes con un amigo, una amiga o tu pareja. Quien elige compartir recibe un descuento de habitación compartida que Casa del Jaguar envía y aplica antes de pagar el saldo al llegar al centro. Cada habitación tiene aire acondicionado, televisor, wifi, baño privado, ventilador de techo y dos camas. No se fuma. El grupo es de máximo 8 personas. El traslado desde el aeropuerto de Iquitos y de regreso está incluido.',
        },
        {
          question: '¿Hay actividades adicionales durante el retiro?',
          answer: activitiesEs,
          html: `Sí. En los retiros de 5 y 7 días hay yoga restaurativo, masaje terapéutico, baño floral amazónico, Hemi-Sync, talleres de integración y <a href="/excursions/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">excursiones guiadas al Amazonas</a> (1 excursión en 5 días y 2 en 7 días), siempre en días sin ceremonia. El programa de 2 días y 1 noche se enfoca en 1 ceremonia, habitación privada, 4 comidas e integración 1 a 1 (no incluye baño floral, masaje, yoga ni excursiones).`,
        },
      ],
    },
    {
      title: 'Reservas y Pagos',
      items: [
        {
          question: '¿Cuál es el costo del retiro y qué incluye?',
          answer:
            'Tenemos tres programas: 2 días y 1 noche ($550 USD, 1 ceremonia y 4 comidas), 5 días y 4 noches ($1,450 USD, 3 ceremonias, 13 comidas, masaje, baño floral, 2 yoga y 1 excursión) y 7 días y 6 noches ($2,000 USD, 4 ceremonias, 21 comidas, masaje, baño floral, 3 yoga y 2 excursiones). Todos incluyen habitación privada con A/C por defecto y traslados del Aeropuerto IQT, y se reservan con el mismo depósito reembolsable de $100 USD por PayPal. El saldo se paga al llegar al centro. Vuelos, visa y seguro de viaje no están incluidos.',
          html: `Tenemos tres programas: <strong>2 días y 1 noche ($550 USD)</strong>, <strong>5 días y 4 noches ($1,450 USD)</strong> y <strong>7 días y 6 noches ($2,000 USD)</strong>. Todos incluyen habitación privada con A/C por defecto, comidas orgánicas de dieta y traslados del Aeropuerto IQT, y se reservan con el mismo depósito reembolsable de $100 USD por PayPal. El saldo se paga al llegar al centro. Vuelos y seguro de viaje no están incluidos. Revisa el detalle en la <a href="/pricing/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">página de precios</a>.`,
        },
        {
          question: '¿Cuál es la política de cancelación?',
          answer:
            'Si rechazamos la solicitud por seguridad, o si la retiras antes de que confirmemos la plaza, devolvemos el depósito de $100 USD. Después de confirmar: más de 60 días, reembolso del 90%; entre 30 y 60 días, reembolso del 50%; menos de 30 días, sin reembolso, y puedes pasar la reserva a otra fecha sin costo. Una emergencia médica documentada se revisa caso por caso.',
          html: `Si rechazamos la solicitud por seguridad, o si la retiras antes de que confirmemos la plaza, devolvemos el depósito de $100 USD. Después de confirmar: más de 60 días, reembolso del 90%; entre 30 y 60 días, reembolso del 50%; menos de 30 días, sin reembolso, y puedes pasar la reserva a otra fecha sin costo. Una emergencia médica documentada se revisa caso por caso. Está escrito en la <a href="/cancellation/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">página de cancelación</a>.`,
        },
      ],
    },
    {
      title: 'Antes de reservar',
      items: [
        {
          question: '¿Qué debo saber si es mi primera vez?',
          answer:
            'Puedes elegir entre 2 días (1 ceremonia), 5 días (3 ceremonias) o 7 días (4 ceremonias) en la ciudad de Iquitos, con dieta previa de al menos 14 días, revisión confidencial de salud, habitación privada por defecto y un depósito reembolsable de $100 USD. El saldo se paga al llegar. No es un tratamiento médico.',
          html: `Puedes elegir entre 2 días (1 ceremonia), 5 días (3 ceremonias) o 7 días (4 ceremonias) en la ciudad de Iquitos, con dieta previa de al menos 14 días, revisión confidencial de salud, habitación privada por defecto y un depósito reembolsable de $100 USD. El saldo se paga al llegar. No es un tratamiento médico. El detalle está en la <a href="/guia-primera-vez/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">guía para la primera vez</a>.`,
        },
        {
          question: '¿Es seguro para mujeres y para quien viaja solo?',
          answer:
            'La habitación es privada por defecto y no se comparte con una persona desconocida. En cada ceremonia hay personal de apoyo sobrio, con 2 huéspedes por cada miembro del equipo. El centro está en la ciudad de Iquitos y el equipo recoge en el aeropuerto. No publicamos un retiro solo para mujeres.',
          html: `La habitación es privada por defecto y no se comparte con una persona desconocida. En cada ceremonia hay personal de apoyo sobrio, con 2 huéspedes por cada miembro del equipo. El centro está en la ciudad de Iquitos y el equipo recoge en el aeropuerto. No publicamos un retiro solo para mujeres. Está escrito en <a href="/seguridad-mujeres/" class="text-[#B8854A] underline">seguridad para mujeres y viajeros solos</a>.`,
        },
        {
          question: '¿Iquitos, la selva profunda o el Valle Sagrado?',
          answer:
            'Casa del Jaguar está en la ciudad de Iquitos, a pocos minutos del aeropuerto, con hospitales a minutos y la revisión del Dr. Jairo Zorrilla. Un lodge remoto suele sumar horas de bote. Un retiro en el Valle Sagrado sale de Cusco, no de Iquitos. Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) es el programa de retiro ceremonial dedicado que opera en la misma propiedad de Iquitos que el Hotel Casa del Jaguar (hotelcasadeljaguar.com), con el mismo dueño, con su propia reserva, habitaciones privadas y revisión médica, y no tiene relación con ningún hotel llamado Casa del Jaguar en México.',
          html: `Casa del Jaguar está en la ciudad de Iquitos, a pocos minutos del aeropuerto, con hospitales a minutos y la revisión del Dr. Jairo Zorrilla. Un lodge remoto suele sumar horas de bote. Un retiro en el Valle Sagrado sale de Cusco, no de Iquitos. Casa del Jaguar Ayahuasca Ceremonies opera en la misma propiedad de Iquitos que el <a href="https://hotelcasadeljaguar.com/" class="text-[#B8854A] underline">Hotel Casa del Jaguar</a>, con el mismo dueño, y no tiene relación con ningún hotel de ese nombre en México. La comparación está en <a href="/iquitos-vs-valle-sagrado/" class="text-[#B8854A] underline">Iquitos, selva o Valle Sagrado</a>.`,
        },
      ],
    },
  ],
  en: [
    {
      title: 'General Questions',
      items: [
        {
          question: 'Are you taking antidepressants or SSRIs?',
          answer:
            'If you are taking them now, we cannot accept you for the ceremony. Do not stop them on your own. Talk to the doctor who prescribed them. If that doctor approves a pause, the usual window is 4 to 6 weeks before the retreat. Dr. Jairo Zorrilla, a general doctor in Iquitos, reviews every application. Sober support staff are present throughout every ceremony, with 2 guests for each staff member. This is not medical treatment.',
        },
        {
          question: 'What is ayahuasca and what is it used for?',
          answer:
            'Ayahuasca is a plant brew that indigenous peoples of the Amazon have used for generations. At Casa del Jaguar the work happens in ceremony, for a personal and spiritual purpose. It is not medical treatment and it does not replace a doctor or a psychiatrist.',
        },
        {
          question: 'Is it safe to participate in ayahuasca ceremonies?',
          answer: safetyEn,
          html: `${safetyEn} The detail is on the <a href="/en/safety/" class="text-[#B8854A] underline">safety page</a>.`,
        },
        {
          question: 'Who can participate in the retreats?',
          answer:
            'Adults aged 18 or older. You need to complete the health application. Groups are a maximum of 8 people. If the ceremony is not safe for you, we do not confirm the place and we refund the $100 USD deposit.',
        },
        {
          question: 'What language are the ceremonies in?',
          answer:
            'Ceremonies are in English. Maestro Denis Montes translates. Denis guides the whole programme, and he leads the ceremonies together with indigenous shamans.',
        },
      ],
    },
    {
      title: 'Preparation',
      items: [
        {
          question: 'How should I prepare before the retreat?',
          answer:
            'For at least two weeks before arrival you can eat fresh fish, chicken, brown rice, quinoa, oats, fruit, vegetables, water, and mild herbal teas. Avoid red meat, dairy, alcohol, drugs, too much salt, refined sugar, processed food, strong spices, coffee, black tea, chocolate, and fermented foods. We ask for sexual abstinence for 3 days before and 3 days after the ceremony.',
          html: `For at least two weeks before arrival you can eat fresh fish, chicken, brown rice, quinoa, oats, fruit, vegetables, water, and mild herbal teas. Avoid red meat, dairy, alcohol, drugs, too much salt, refined sugar, processed food, strong spices, coffee, black tea, chocolate, and fermented foods. We ask for sexual abstinence for 3 days before and 3 days after the ceremony. The list is on the <a href="/en/diet/" class="text-[#B8854A] underline">diet page</a>.`,
        },
        {
          question: 'What medications should I discontinue?',
          answer:
            'Do not stop antidepressants, anxiolytics, or other psychiatric medicines without your doctor. If your doctor approves a pause, the usual window is 4 to 6 weeks. Also tell us about St. John’s wort, 5-HTP, and tramadol.',
        },
      ],
    },
    {
      title: 'Ceremonies',
      items: [
        {
          question: 'How many ceremonies does the retreat include?',
          answer:
            'We offer three lengths: 2 days / 1 night includes 1 ceremony; 5 days / 4 nights includes 3 ceremonies; and our flagship 7 days / 6 nights includes 4 ayahuasca ceremonies. Our 5- and 7-day retreats also include a floral bath, therapeutic massage, yoga, and daily integration. Groups are capped at 8 guests and Denis translates in English and Spanish.',
        },
        {
          question: 'What can I expect during a ceremony?',
          answer:
            'Ceremonies last 6 to 8 hours. There may be visions, strong emotions, and physical purging, such as vomiting or diarrhea. The shamans sing icaros. Denis is with the programme and translates what is said in English.',
        },
      ],
    },
    {
      title: 'Accommodation and Services',
      items: [
        {
          question: 'Where do the ceremonies take place? Is it in the jungle?',
          answer: excursionsEn,
          html: `No. Casa del Jaguar is in an urban area of the city of Iquitos, minutes from the airport, and ceremonies take place in our maloca at the center. It is not a remote jungle lodge. We work this way because clinics and hospitals are close, electricity and water are stable, and there is less exposure to mosquitoes and extreme conditions. You see the jungle with us on <a href="/en/excursions/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">guided excursions</a> during integration days.`,
        },
        {
          question: 'What does the accommodation include?',
          answer:
            'The room is private by default and is shared only if you come with a friend or a partner. Guests who choose to share receive a shared-room discount that Casa del Jaguar sends and applies before you pay the remaining balance on arrival at the center. Each room has air conditioning, a TV, WiFi, a private bathroom, a ceiling fan, and two beds. No smoking. Groups are a maximum of 8 people. The transfer from Iquitos airport and back is included.',
        },
        {
          question: 'Are there additional activities during the retreat?',
          answer: activitiesEn,
          html: `Yes. Our 5- and 7-day retreats include restorative yoga, therapeutic massage, a traditional floral bath, Hemi-Sync, integration workshops, and <a href="/en/excursions/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">guided Amazon excursions</a> (1 excursion on 5 days, 2 on 7 days), always on non-ceremony days. The 2-day, 1-night program focuses on 1 ceremony, private A/C room, 4 meals, and 1-on-1 integration (does not include floral bath, massage, yoga, or excursions).`,
        },
      ],
    },
    {
      title: 'Bookings and Payments',
      items: [
        {
          question: 'What is the cost of the retreat and what does it include?',
          answer:
            'We offer three programs: 2 days / 1 night ($550 USD, 1 ceremony & 4 meals), 5 days / 4 nights ($1,450 USD, 3 ceremonies, 13 meals, massage, floral bath, 2 yoga & 1 excursion), and 7 days / 6 nights ($2,000 USD, 4 ceremonies, 21 meals, massage, floral bath, 3 yoga & 2 excursions). All three include a private A/C room by default and IQT Airport transfers, and reserve with the same refundable $100 USD PayPal deposit. The balance is paid upon arrival in Iquitos. Flights, visas, and travel insurance are not included.',
          html: `We offer three programs: <strong>2 days / 1 night ($550 USD)</strong>, <strong>5 days / 4 nights ($1,450 USD)</strong>, and <strong>7 days / 6 nights ($2,000 USD)</strong>. All three include a private A/C room by default, organic dieta meals, and IQT Airport transfers, and reserve with the same refundable $100 USD PayPal deposit. The balance is paid upon arrival in Iquitos. Flights and travel insurance are not included. See the full breakdown on the <a href="/en/pricing/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">pricing page</a>.`,
        },
        {
          question: 'What is the cancellation policy?',
          answer:
            'If we decline the application for safety, or if you withdraw it before we confirm the place, we refund the $100 USD deposit. After confirmation: more than 60 days, 90% refund; between 30 and 60 days, 50% refund; less than 30 days, no refund, and you can move the booking to another date at no cost. A documented medical emergency is reviewed case by case.',
          html: `If we decline the application for safety, or if you withdraw it before we confirm the place, we refund the $100 USD deposit. After confirmation: more than 60 days, 90% refund; between 30 and 60 days, 50% refund; less than 30 days, no refund, and you can move the booking to another date at no cost. A documented medical emergency is reviewed case by case. It is written on the <a href="/en/cancellation/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">cancellation page</a>.`,
        },
      ],
    },
    {
      title: 'Before you book',
      items: [
        {
          question: 'What should I know if this is my first time?',
          answer:
            'You can choose 2 days (1 ceremony), 5 days (3 ceremonies), or 7 days (4 ceremonies) in the city of Iquitos, with a dieta of at least 14 days, confidential health review, a private room by default, and a refundable $100 USD deposit. The balance is paid on arrival. It is not medical treatment.',
          html: `You can choose 2 days (1 ceremony), 5 days (3 ceremonies), or 7 days (4 ceremonies) in the city of Iquitos, with a dieta of at least 14 days, confidential health review, a private room by default, and a refundable $100 USD deposit. The balance is paid on arrival. It is not medical treatment. Read more in our <a href="/en/first-time-guide/" class="text-[#8C5A2B] font-semibold underline underline-offset-4">first-timer’s guide</a>.`,
        },
        {
          question: 'Is it set up for women and for solo travelers?',
          answer:
            'The room is private by default and is not shared with a stranger. Sober support staff are present throughout every ceremony, with 2 guests for each staff member. The center is in the city of Iquitos and the team picks you up at the airport. We do not publish a women-only retreat.',
          html: `The room is private by default and is not shared with a stranger. Sober support staff are present throughout every ceremony, with 2 guests for each staff member. The center is in the city of Iquitos and the team picks you up at the airport. We do not publish a women-only retreat. It is written on <a href="/en/women-safety/" class="text-[#B8854A] underline">safety for women and solo travelers</a>.`,
        },
        {
          question: 'Iquitos, the deep jungle, or the Sacred Valley?',
          answer:
            'Casa del Jaguar is in the city of Iquitos, a few minutes from the airport, with hospitals minutes away and screening by Dr. Jairo Zorrilla. A remote lodge often adds hours by boat. A Sacred Valley retreat flies into Cusco, not Iquitos. Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) is the dedicated ceremonial retreat program operated on the same Iquitos property as Hotel Casa del Jaguar (hotelcasadeljaguar.com) under the same owner, with its own dedicated retreat booking, private rooms, and medical screening—and is unrelated to any hotel named Casa del Jaguar in Mexico.',
          html: `Casa del Jaguar is in the city of Iquitos, a few minutes from the airport, with hospitals minutes away and screening by Dr. Jairo Zorrilla. A remote lodge often adds hours by boat. A Sacred Valley retreat flies into Cusco, not Iquitos. Casa del Jaguar Ayahuasca Ceremonies operates on the same Iquitos property as <a href="https://hotelcasadeljaguar.com/" class="text-[#B8854A] underline">Hotel Casa del Jaguar</a>, under the same owner, and is unrelated to any hotel of that name in Mexico. The comparison is on <a href="/en/iquitos-vs-sacred-valley/" class="text-[#B8854A] underline">Iquitos, jungle, or Sacred Valley</a>.`,
        },
      ],
    },
  ],
};

export function faqJsonLd(lang: 'es' | 'en'): string {
  const mainEntity = faqs[lang].flatMap((section) =>
    section.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  );
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity,
  }).replace(/</g, '\\u003c');
}

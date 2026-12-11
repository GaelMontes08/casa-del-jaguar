export const languages = {
  es: 'Español',
  en: 'English',
};

export const defaultLang = 'es';

const year = new Date().getFullYear();

export const ui = {
  es: {
    // Discount Banner
    'discount.text': 'DICIEMBRE2026: de $2,800 USD a $2,000 USD, hasta el 31 de diciembre de 2026.',
    'discount.call': 'Llame hoy mismo al',
    'discount.phone': '+51 917 811 803',
    
    // Navigation
    'nav.home': 'Inicio',
    'nav.about': 'Sobre Nosotros',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    
    // Homepage
    'home.title': 'Casa del Jaguar – Ayahuasca Iquitos | Retiro de 7 días',
    'home.subtitle': 'Retiro de ayahuasca de 7 días y 6 noches todo incluido en la ciudad de Iquitos. 4 ceremonias guiadas por el Maestro Denis Montes, habitación privada salvo que compartas con un amigo o tu pareja, excursiones amazónicas e integración. Es un trabajo ceremonial, no un tratamiento médico.',
    'home.cta.contact': 'Contactar',
    'home.cta.learn': 'Conocer más',
    'home.services.title': 'Nuestros Servicios',
    'home.services.ceremonies.title': 'Ceremonias de Ayahuasca',
    'home.services.ceremonies.desc': 'Ceremonias tradicionales guiadas por maestros experimentados en un ambiente seguro y sagrado.',
    'home.services.retreats.title': 'Retiros Espirituales',
    'home.services.retreats.desc': 'Programas de varios días de ceremonia, descanso e integración.',
    'home.services.support.title': 'Acompañamiento',
    'home.services.support.desc': 'Sesiones de integración y apoyo personalizado antes y después de las ceremonias.',
    'home.services.excursions.title': 'Excursiones Amazónicas',
    'home.services.excursions.desc': 'Salidas guiadas desde Iquitos en tus días de integración: río, comunidades y plantas medicinales.',
    
    // About page
    'about.title': 'Sobre Nosotros - Casa del Jaguar',
    'about.subtitle': 'Conoce nuestra historia, filosofía y compromiso con la medicina tradicional.',
    'about.keywords': 'casa del jaguar, ayahuasca, medicina tradicional, ceremonias, sanación, crecimiento espiritual, maestros, retiros, acompañamiento',
    'about.mission.title': 'Nuestra Misión',
    'about.mission.desc1': 'Casa del Jaguar es un centro dedicado a la medicina tradicional amazónica, donde ofrecemos ceremonias de ayahuasca en un ambiente seguro, sagrado y respetuoso de las tradiciones ancestrales.',
    'about.mission.desc2': 'Nuestro propósito es acompañar a las personas en sus procesos de sanación y crecimiento espiritual, honrando siempre la sabiduría de los pueblos originarios y la naturaleza.',
    'about.values.title': 'Nuestros Valores',
    'about.values.tradition': 'Respeto por las tradiciones ancestrales',
    'about.values.safety': 'Seguridad y bienestar de los participantes',
    'about.values.nature': 'Conexión profunda con la naturaleza',
    'about.values.growth': 'Crecimiento espiritual auténtico',
    'about.values.community': 'Comunidad y apoyo mutuo',
    'about.team.title': 'Nuestros Maestros',
    'about.philosophy.title': 'Nuestra Filosofía',
    'about.philosophy.desc1': 'Creemos en el poder sanador de la ayahuasca como medicina sagrada que nos conecta con nuestra esencia más profunda y con la sabiduría ancestral de los pueblos amazónicos.',
    'about.philosophy.desc2': 'Cada ceremonia es un espacio sagrado donde se honra tanto la tradición como las necesidades individuales de sanación, siempre en un ambiente de respeto, seguridad y amor incondicional.',
    
    // Contact page
    'contact.title': 'Contáctanos - Casa del Jaguar',
    'contact.subtitle': 'Estamos aquí para acompañarte en tu proceso de sanación. Contáctanos para más información.',
    'contact.keywords': 'contacto casa del jaguar, información ayahuasca, ceremonias, retiros espirituales, acompañamiento, sanación, crecimiento espiritual',
    'contact.form.title': 'Envíanos un mensaje',
    'contact.form.name': 'Nombre completo',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Teléfono',
    'contact.form.subject': 'Asunto',
    'contact.form.subject.placeholder': 'Selecciona un asunto',
    'contact.form.subject.ceremony': 'Información sobre ceremonias',
    'contact.form.subject.retreat': 'Retiros espirituales',
    'contact.form.subject.integration': 'Sesiones de integración',
    'contact.form.subject.excursions': 'Excursiones amazónicas',
    'contact.form.subject.other': 'Otro',
    'contact.form.message': 'Mensaje',
    'contact.form.message.placeholder': 'Cuéntanos sobre tu interés en nuestros servicios...',
    'contact.form.submit': 'Enviar mensaje',
    'contact.info.title': 'Información de contacto',
    'contact.info.hours': 'Horarios de atención',
    'contact.info.location': 'Ubicación',
    'contact.info.location.desc': 'Calle Jaén 454, Iquitos, Loreto, Perú<br />Zona urbana, a minutos del aeropuerto.',
    'contact.hours.weekdays': 'Lunes a Viernes: 9:00 AM - 6:00 PM',
    'contact.hours.saturday': 'Sábados: 10:00 AM - 4:00 PM',
    'contact.hours.sunday': 'Domingos: Cerrado',
    
    // Testimonials
    'testimonials.title': 'Testimonios',
    'testimonials.subtitle': 'Conoce las experiencias de transformación de quienes han participado en nuestras ceremonias de ayahuasca.',
    'testimonials.keywords': 'testimonios casa del jaguar, experiencias ayahuasca, sanación, transformación, ceremonias, retiros espirituales',
    'testimonials.stats.ceremonies': 'Ceremonias realizadas',
    'testimonials.stats.satisfaction': 'Satisfacción de participantes',
    'testimonials.stats.experience': 'Años de experiencia',
    'testimonials.cta.title': '¿Listo para tu propia transformación?',
    'testimonials.cta.subtitle': 'Únete a las personas que han encontrado sanación y crecimiento espiritual en Casa del Jaguar.',
    'testimonials.cta.contact': 'Contactar',
    'testimonials.cta.calendar': 'Ver Calendario',
    
    // Footer
    'footer.description': 'Centro de medicina tradicional especializado en ceremonias de ayahuasca para sanación y crecimiento espiritual.',
    'footer.links': 'Enlaces',
    'footer.contact': 'Contacto',
    'footer.copyright': `© ${year} Casa del Jaguar. Todos los derechos reservados.`,
  },
  en: {
    // Discount Banner
    'discount.text': 'DECEMBER2026: from $2,800 USD to $2,000 USD, through December 31, 2026.',
    'discount.call': 'Call today at',
    'discount.phone': '+51 917 811 803',
    
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    
    // Homepage
    'home.title': 'Casa del Jaguar – Ayahuasca Iquitos | 7-day retreat',
    'home.subtitle': '7-day, 6-night all-inclusive ayahuasca retreat in the city of Iquitos. 4 ceremonies guided by Master Denis Montes, a private room unless you share with a friend or partner, Amazon excursions and integration. It is ceremonial work, not medical treatment.',
    'home.cta.contact': 'Contact Us',
    'home.cta.learn': 'Learn More',
    'home.services.title': 'Our Services',
    'home.services.ceremonies.title': 'Ayahuasca Ceremonies',
    'home.services.ceremonies.desc': 'Traditional ceremonies guided by experienced masters in a safe and sacred environment.',
    'home.services.retreats.title': 'Spiritual Retreats',
    'home.services.retreats.desc': 'Multi-day programs of ceremony, rest, and integration.',
    'home.services.support.title': 'Support',
    'home.services.support.desc': 'Integration sessions and personalized support before and after ceremonies.',
    'home.services.excursions.title': 'Amazon Excursions',
    'home.services.excursions.desc': 'Guided outings from Iquitos on your integration days: river, communities and medicinal plants.',
    
    // About page
    'about.title': 'About Us - Casa del Jaguar',
    'about.subtitle': 'Learn about our history, philosophy, and commitment to traditional medicine.',
    'about.mission.title': 'Our Mission',
    'about.mission.desc1': 'Casa del Jaguar is a center dedicated to traditional Amazonian medicine, where we offer ayahuasca ceremonies in a safe, sacred environment that respects ancestral traditions.',
    'about.mission.desc2': 'Our purpose is to accompany people in their healing and spiritual growth processes, always honoring the wisdom of indigenous peoples and nature.',
    'about.values.title': 'Our Values',
    'about.values.tradition': 'Respect for ancestral traditions',
    'about.values.safety': 'Safety and well-being of participants',
    'about.values.nature': 'Deep connection with nature',
    'about.values.growth': 'Authentic spiritual growth',
    'about.values.community': 'Community and mutual support',
    'about.team.title': 'Our Masters',
    'about.philosophy.title': 'Our Philosophy',
    'about.philosophy.desc1': 'We believe in the healing power of ayahuasca as sacred medicine that connects us with our deepest essence and with the ancestral wisdom of Amazonian peoples.',
    'about.philosophy.desc2': 'Each ceremony is a sacred space where both tradition and individual healing needs are honored, always in an environment of respect, safety, and unconditional love.',
    
    // Contact page
    'contact.title': 'Contact Us - Casa del Jaguar',
    'contact.subtitle': 'We are here to accompany you in your healing process. Contact us for more information.',
    'contact.form.title': 'Send us a message',
    'contact.form.name': 'Full name',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Phone',
    'contact.form.subject': 'Subject',
    'contact.form.subject.placeholder': 'Select a subject',
    'contact.form.subject.ceremony': 'Ceremony information',
    'contact.form.subject.retreat': 'Spiritual retreats',
    'contact.form.subject.integration': 'Integration sessions',
    'contact.form.subject.excursions': 'Amazon excursions',
    'contact.form.subject.other': 'Other',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Tell us about your interest in our services...',
    'contact.form.submit': 'Send message',
    'contact.info.title': 'Contact information',
    'contact.info.hours': 'Office hours',
    'contact.info.location': 'Location',
    'contact.info.location.desc': 'Calle Jaén 454, Iquitos, Loreto, Peru<br />Urban area, minutes from the airport.',
    'contact.hours.weekdays': 'Monday to Friday: 9:00 AM - 6:00 PM',
    'contact.hours.saturday': 'Saturday: 10:00 AM - 4:00 PM',
    'contact.hours.sunday': 'Sunday: Closed',
    
    // Testimonials
    'testimonials.title': 'Testimonials - Casa del Jaguar',
    'testimonials.subtitle': 'Discover the transformative experiences of those who have participated in our ayahuasca ceremonies.',
    'testimonials.keywords': 'casa del jaguar testimonials, ayahuasca experiences, healing, transformation, ceremonies, spiritual retreats',
    'testimonials.stats.ceremonies': 'Ceremonies conducted',
    'testimonials.stats.satisfaction': 'Participant satisfaction',
    'testimonials.stats.experience': 'Years of experience',
    'testimonials.cta.title': 'Ready for your own transformation?',
    'testimonials.cta.subtitle': 'Join the people who have found healing and spiritual growth at Casa del Jaguar.',
    'testimonials.cta.contact': 'Contact Us',
    'testimonials.cta.calendar': 'View Calendar',
    
    // Footer
    'footer.description': 'Traditional medicine center specialized in ayahuasca ceremonies for healing and spiritual growth.',
    'footer.links': 'Links',
    'footer.contact': 'Contact',
    'footer.copyright': `© ${year} Casa del Jaguar. All rights reserved.`,
  },
} as const;

import { localizedBare } from './localized-routes.ts';

export const SITE_ORIGIN = 'https://casadeljaguariquitos.com';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.jpg`;
export const BUSINESS_PHONE_TEL = '+51917811803';
export const BUSINESS_PHONE_DISPLAY = '+51 917 811 803';
export const STREET_ADDRESS = 'Calle Jaén 454';
/** Share link https://share.google/nB3v4buPKUigPV5QO opens this local listing. */
export const GOOGLE_LISTING_URL =
  'https://www.google.com/search?kgmid=/g/11y1x9q_z0&q=Casa+del+Jaguar+-+Ayahuasca+Iquitos';
/** Maps Search URL for that same listing. A place-id redirect was blocked by a captcha. */
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Casa+del+Jaguar+-+Ayahuasca+Iquitos';
export const RETREATSMAP_PLACE_URL = 'https://retreatsmap.com/places/casa-del-jaguar';
export const RETREATSMAP_EVENT_URL =
  'https://retreatsmap.com/events/7-day-ayahuasca-holistic-wellness-retreat-in-iquitos-peru';
export const FACEBOOK_URL = 'https://www.facebook.com/ayahuascamadreiquitos';
export const X_URL = 'https://x.com/ayaiquitos';
export const DIARIO_LA_REGION_URL =
  'https://diariolaregion.com/cuando-el-espiritu-se-rompe-en-lugar-de-sanar-ayahuasca-asombro-y-el-equilibrio-sagrado-del-alma/';
export const BRAND_NAME = 'Casa del Jaguar – Ayahuasca Iquitos';
export const RETREAT_NAME = 'Casa del Jaguar Ayahuasca Ceremonies';
export const HOTEL_NAME = 'Hotel Casa del Jaguar';
export const HOTEL_ORIGIN = 'https://hotelcasadeljaguar.com';
/** Same owner and the same Iquitos property. Unrelated only to hotels of this name in Mexico. */
export const retreatHotelRelation = {
  en: 'Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) is the dedicated ceremonial retreat program operated on the same Iquitos property as Hotel Casa del Jaguar (hotelcasadeljaguar.com) under the same owner, with its own dedicated retreat booking, private rooms, and medical screening—and is unrelated to any hotel named Casa del Jaguar in Mexico.',
  es: 'Casa del Jaguar Ayahuasca Ceremonies (casadeljaguariquitos.com) es el programa de retiro ceremonial dedicado que opera en la misma propiedad de Iquitos que el Hotel Casa del Jaguar (hotelcasadeljaguar.com), con el mismo dueño, con su propia reserva de retiro, habitaciones privadas y revisión médica, y no tiene relación con ningún hotel llamado Casa del Jaguar en México.',
} as const;
export const LOGO_URL = `${SITE_ORIGIN}/cj-logo.webp`;

export function canonicalUrl(pathname: string): string {
  let path = pathname && pathname !== '' ? pathname : '/';
  if (!path.startsWith('/')) path = `/${path}`;
  const last = path.split('/').pop() ?? '';
  if (path !== '/' && !path.endsWith('/') && !last.includes('.')) path = `${path}/`;
  return new URL(path, SITE_ORIGIN).href;
}

/** Spanish is the default locale and x-default. English lives under /en. */
export function languageAlternates(pathname: string): { href: string; hrefLang: string }[] {
  const esPath = localizedBare(pathname || '/', 'es').split('#')[0];
  const enBare = localizedBare(pathname || '/', 'en').split('#')[0];
  const enPath = enBare === '/' ? '/en/' : `/en${enBare}`;
  const es = canonicalUrl(esPath);
  const en = canonicalUrl(enPath);
  return [
    { href: es, hrefLang: 'es' },
    { href: en, hrefLang: 'en' },
    { href: es, hrefLang: 'x-default' },
  ];
}

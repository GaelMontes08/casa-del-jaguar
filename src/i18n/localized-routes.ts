export type LocaleCode = 'es' | 'en';

/** Pages whose Spanish and English slugs differ. English paths omit the /en prefix. */
export const localizedRoutes: { es: string; en: string }[] = [
  { es: '/guia-primera-vez/', en: '/first-time-guide/' },
  { es: '/seguridad-mujeres/', en: '/women-safety/' },
  { es: '/iquitos-vs-valle-sagrado/', en: '/iquitos-vs-sacred-valley/' },
  { es: '/elegir-retiro-2-5-7-dias/', en: '/2-5-7-day-ayahuasca-retreat-guide/' },
];

function splitHash(path: string): { path: string; hash: string } {
  const index = path.indexOf('#');
  if (index < 0) return { path, hash: '' };
  return { path: path.slice(0, index), hash: path.slice(index) };
}

export function ensureSlash(path: string): string {
  const { path: raw, hash } = splitHash(path || '/');
  let bare = raw || '/';
  if (!bare.startsWith('/')) bare = `/${bare}`;
  if (bare !== '/' && !bare.endsWith('/')) {
    const last = bare.split('/').pop() ?? '';
    if (!last.includes('.')) bare = `${bare}/`;
  }
  return `${bare}${hash}`;
}

/** Path without /en or /es, with a trailing slash. A hash is kept. */
export function stripLocale(pathname: string): string {
  const { path, hash } = splitHash(ensureSlash(pathname));
  let bare = path;
  if (bare === '/es' || bare.startsWith('/es/')) bare = bare.replace(/^\/es/, '') || '/';
  if (bare === '/en' || bare.startsWith('/en/')) {
    bare = bare === '/en' || bare === '/en/' ? '/' : bare.slice(3);
  }
  if (!bare.startsWith('/')) bare = `/${bare}`;
  if (bare !== '/' && !bare.endsWith('/')) bare = `${bare}/`;
  return `${bare}${hash}`;
}

export function localizedBare(pathname: string, targetLang: string): string {
  const { path, hash } = splitHash(stripLocale(pathname));
  const route = localizedRoutes.find((item) => item.es === path || item.en === path);
  const lang: LocaleCode = targetLang === 'en' ? 'en' : 'es';
  const next = route ? route[lang] : path;
  return `${next}${hash}`;
}

/** 301 when a localized slug is opened under the other language. */
export function localeSlugRedirect(pathname: string): string | null {
  const { path } = splitHash(ensureSlash(pathname));
  for (const route of localizedRoutes) {
    if (path === route.en) return route.es;
    if (path === `/en${route.es}`) return `/en${route.en}`;
  }
  return null;
}

export function hreflangPair(
  pathname: string,
  origin: string,
): { lang: string; url: string }[] | null {
  const { path } = splitHash(stripLocale(pathname));
  const route = localizedRoutes.find((item) => item.es === path || item.en === path);
  if (!route) return null;
  const es = `${origin}${route.es}`;
  const en = `${origin}/en${route.en}`;
  return [
    { lang: 'es', url: es },
    { lang: 'en', url: en },
    { lang: 'x-default', url: es },
  ];
}

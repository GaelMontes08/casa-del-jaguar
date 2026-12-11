import { localizedBare } from './localized-routes.ts';
import { ui, defaultLang } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

type TranslationMap = Record<string, string>;

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    const langMessages = ui[lang] as TranslationMap;
    const defaultMessages = ui[defaultLang] as TranslationMap;
    return langMessages[key] || defaultMessages[key];
  }
}

export function getStaticPaths() {
  return [
    { params: { lang: 'en' } },
  ];
}

function withTrailingSlash(path: string): string {
  if (!path || path === '/') return '/';
  const hash = path.includes('#') ? path.slice(path.indexOf('#')) : '';
  const bare = hash ? path.slice(0, path.indexOf('#')) : path;
  if (bare === '/' || bare.endsWith('/')) return `${bare}${hash}`;
  const last = bare.split('/').pop() ?? '';
  if (last.includes('.')) return path;
  return `${bare}/${hash}`;
}

export function translatePath(path: string, lang: string): string {
  const mapped = localizedBare(withTrailingSlash(path), lang);
  const hashAt = mapped.indexOf('#');
  const hash = hashAt >= 0 ? mapped.slice(hashAt) : '';
  const bare = hashAt >= 0 ? mapped.slice(0, hashAt) : mapped;
  if (lang === defaultLang) return `${bare}${hash}`;
  if (bare === '/') return `/${lang}/${hash}`;
  return `/${lang}${bare}${hash}`;
}

export function getLocalizedPath(path: string, _currentLang: string, targetLang: string): string {
  return translatePath(path, targetLang);
}

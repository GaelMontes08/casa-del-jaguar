const TYPO_SLUG = 'aweking-to-the-divine-inaugural-encounter-with-mother-ayahuasca';
const CANONICAL_SLUG = 'awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca';

function isFilePath(pathname: string): boolean {
  const last = pathname.split('/').pop() ?? '';
  return last.includes('.');
}

/**
 * Single-hop path for legacy Spanish URLs, the misspelled blog slug, and
 * missing trailing slashes. File URLs (including the misspelled image filename)
 * and /api routes are left alone so assets and POST /api/booking keep working.
 * Returns null when the pathname is already canonical.
 */
export function htmlRedirect(pathname: string): string | null {
  let target = pathname || '/';

  if (target === '/es' || target === '/es/' || target.startsWith('/es/')) {
    target = target.replace(/^\/es(?=\/|$)/, '') || '/';
  }
  if (target === '/sobre-nosotros' || target === '/sobre-nosotros/') {
    target = '/about/';
  }
  if (!isFilePath(target) && target.includes(TYPO_SLUG)) {
    target = target.replaceAll(TYPO_SLUG, CANONICAL_SLUG);
  }
  if (!isFilePath(target) && !target.startsWith('/api') && target !== '/' && !target.endsWith('/')) {
    target = `${target}/`;
  }

  return target === pathname ? null : target;
}

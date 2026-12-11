import { defineMiddleware } from 'astro:middleware';
import { localeSlugRedirect } from './i18n/localized-routes';
import { htmlRedirect } from '@/utils/html-redirect';

/** Legacy paths, trailing slashes, the misspelled blog slug, and swapped guide slugs. */
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname, search } = context.url;
  let target = htmlRedirect(pathname) ?? pathname;
  target = localeSlugRedirect(target) ?? target;
  if (target !== pathname) return context.redirect(`${target}${search}`, 301);
  return next();
});

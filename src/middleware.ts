import { defineMiddleware } from 'astro:middleware';
import { htmlRedirect } from '@/utils/html-redirect';

/** One Spanish URL set, trailing slashes, and the old misspelled blog slug. */
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname, search } = context.url;
  const target = htmlRedirect(pathname);
  if (target) return context.redirect(`${target}${search}`, 301);
  return next();
});

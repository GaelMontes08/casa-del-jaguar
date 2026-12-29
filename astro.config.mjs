import { defineConfig } from 'astro/config';
import { hreflangPair } from './src/i18n/localized-routes.ts';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BUILD_DATE = new Date().toISOString();
const POST_DATES = {
  'how-to-prepare-for-ayahuasca-ceremony-complete-guide': '2025-09-20',
  'awakening-to-the-divine-inaugural-encounter-with-mother-ayahuasca': '2025-09-30',
  'a-transformative-encounter-when-I-met-the-shaman-dan-reynolds': '2025-09-30',
  'my-first-ayahuasca-ceremony-with-master-dan': '2025-09-30',
  'benefits-of-ceremonies-at-casa-del-jaguar': '2025-10-02',
  'the-importance-of-integration-after-the-ceremony': '2025-09-10',
  'amazonian-floral-baths-meaning-and-ritual': '2026-12-28',
  'ceremonial-candles-in-amazonian-retreat-rituals': '2026-12-27',
  'handmade-botanical-soaps-for-ayahuasca-dieta': '2026-12-26',
  'kambo-amazonian-frog-secretion-guide-and-safety': '2026-12-25',
  'is-ayahuasca-legal-in-peru': '2026-12-29',
  'how-to-get-to-iquitos-for-ayahuasca-retreat': '2026-12-29',
  'best-time-to-visit-iquitos-for-ayahuasca': '2026-12-29',
  'ayahuasca-retreat-packing-list-iquitos': '2026-12-29',
  'ayahuasca-retreat-cost-peru': '2026-12-29',
};

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  site: 'https://casadeljaguariquitos.com',
  // Accept both forms so a missed edge redirect does not 404. Canonical tags
  // and the 301 rules in vercel.json (plus src/middleware.ts) are what collapse
  // /pricing onto /pricing/. 'always' would also rewrite /api/booking.
  trailingSlash: 'ignore',
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== '/es' && !path.startsWith('/es/');
      },
      serialize(item) {
        const url = new URL(item.url);
        if (!url.pathname.endsWith('/')) url.pathname = `${url.pathname}/`;
        item.url = url.href;
        const slug = url.pathname.replace(/\/$/, '').split('/').pop();
        item.lastmod = (slug && POST_DATES[slug]) || BUILD_DATE;
        const alternates = hreflangPair(url.pathname, 'https://casadeljaguariquitos.com');
        if (alternates) item.links = alternates;
        return item;
      },
      i18n: {
        defaultLocale: 'es',
        locales: {
          es: 'es',
          en: 'en',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
      fallbackType: 'redirect'
    }
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@/components': path.resolve(__dirname, './src/components'),
        '@/layouts': path.resolve(__dirname, './src/layouts'),
        '@/pages': path.resolve(__dirname, './src/pages'),
        '@/i18n': path.resolve(__dirname, './src/i18n'),
        '@/styles': path.resolve(__dirname, './src/styles')
      }
    }
  }
});
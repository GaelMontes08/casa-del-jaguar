#!/usr/bin/env node
/**
 * Submits all canonical URLs from the built sitemap (or live sitemap) to IndexNow
 * (Bing, ChatGPT Search / Copilot, Yandex, Seznam) using the verified key in /public.
 *
 * Usage:
 *   npm run build && node scripts/ping-indexnow.mjs
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'casadeljaguariquitos.com';
const KEY = '9bec739af6b2914dbed678482da2f352';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = resolve(process.cwd(), 'dist/client/sitemap-0.xml');

if (!existsSync(SITEMAP_PATH)) {
  console.error(`Missing ${SITEMAP_PATH}. Run "npm run build" first.`);
  process.exit(1);
}

const xml = readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error('No <loc> URLs found in sitemap-0.xml.');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow...`);

const response = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow status: ${response.status} ${response.statusText}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}

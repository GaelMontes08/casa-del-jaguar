#!/usr/bin/env node
/**
 * Pings IndexNow (Bing, Yandex, Seznam, Naver & AI search crawlers)
 * with every canonical URL from Casa del Jaguar's generated sitemap.
 *
 * Usage:
 *   npm run indexnow              # Submits all sitemap URLs to api.indexnow.org
 *   npm run indexnow -- --dry-run # Prints discovered URLs without sending network request
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'casadeljaguariquitos.com';
const INDEXNOW_KEY = '9bec739af6b2914dbed678482da2f352';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const dryRun = process.argv.includes('--dry-run');

async function loadSitemapXml() {
  const candidates = [
    resolve('.vercel/output/static/sitemap-0.xml'),
    resolve('dist/client/sitemap-0.xml'),
    resolve('dist/sitemap-0.xml'),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return { source: candidate, xml: readFileSync(candidate, 'utf8') };
    }
  }

  const remoteUrl = `https://${HOST}/sitemap-0.xml`;
  const res = await fetch(remoteUrl);
  if (!res.ok) {
    throw new Error(`Could not find local sitemap-0.xml (run "npm run build" first) and remote fetch failed (${res.status}).`);
  }
  return { source: remoteUrl, xml: await res.text() };
}

function extractUrls(xml) {
  const urls = new Set();
  const regex = /<loc>(https:\/\/casadeljaguariquitos\.com\/[^<]*)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    urls.add(match[1].trim());
  }
  return Array.from(urls).sort();
}

async function main() {
  const keyFile = resolve(`public/${INDEXNOW_KEY}.txt`);
  if (!existsSync(keyFile)) {
    throw new Error(`Missing IndexNow verification key file at ${keyFile}`);
  }

  const { source, xml } = await loadSitemapXml();
  const urlList = extractUrls(xml);

  if (urlList.length === 0) {
    throw new Error(`No URLs found in sitemap (${source}).`);
  }

  console.log(`[IndexNow] Loaded ${urlList.length} canonical URLs from ${source}`);

  if (dryRun) {
    console.log('[IndexNow] --dry-run enabled. Sample URLs:');
    urlList.slice(0, 8).forEach((u) => console.log(`  • ${u}`));
    if (urlList.length > 8) console.log(`  ...and ${urlList.length - 8} more.`);
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  if (response.ok || response.status === 202) {
    console.log(`[IndexNow] Success (${response.status}): submitted ${urlList.length} URLs for ${HOST}.`);
  } else {
    const text = await response.text().catch(() => '');
    throw new Error(`[IndexNow] Submission failed with HTTP ${response.status}: ${text}`);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

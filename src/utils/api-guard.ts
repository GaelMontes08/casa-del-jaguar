/**
 * Shared server-side guards for API routes: env resolution, same-origin check,
 * optional Upstash Redis rate limiting, and optional Cloudflare Turnstile verification.
 */

export function readEnv(name: string): string {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (viteEnv?.[name] ?? process.env?.[name] ?? '').trim();
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return (
    request.headers.get('cf-connecting-ip')?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown'
  );
}

const ALLOWED_HOST_PATTERNS = [
  /^casadeljaguariquitos\.com$/i,
  /^www\.casadeljaguariquitos\.com$/i,
  /\.vercel\.app$/i,
  /^localhost$/i,
  /^127\.0\.0\.1$/,
];

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const { hostname } = new URL(origin);
    return ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(hostname));
  } catch {
    return false;
  }
}

export async function checkRateLimit(
  request: Request,
  scope: string,
  maxRequests: number,
  windowSeconds: number,
): Promise<{ allowed: boolean; remaining?: number }> {
  const url = readEnv('UPSTASH_REDIS_REST_URL');
  const token = readEnv('UPSTASH_REDIS_REST_TOKEN');
  if (!url || !token) return { allowed: true };

  const ip = clientIp(request);
  const key = `cdj:rl:${scope}:${ip}`;
  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['EXPIRE', key, String(windowSeconds), 'NX'],
      ]),
    });
    if (!response.ok) return { allowed: true };
    const results = (await response.json()) as { result?: number }[];
    const count = Number(results?.[0]?.result ?? 0);
    if (count > maxRequests) return { allowed: false, remaining: 0 };
    return { allowed: true, remaining: Math.max(0, maxRequests - count) };
  } catch {
    // Fail open if Redis is temporarily unreachable so real guests are not blocked.
    return { allowed: true };
  }
}

export async function verifyTurnstile(token: string, request: Request): Promise<boolean> {
  const secret = readEnv('TURNSTILE_SECRET_KEY');
  if (!secret) return true;
  if (!token) return false;

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: clientIp(request),
    });
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

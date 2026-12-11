/** Published December 2026 codes. Both languages are accepted. */
export const PROMO_CODES = ['DECEMBER2026', 'DICIEMBRE2026'] as const;

export const LIST_PRICE_USD = 2800;
export const PROMO_DISCOUNT_USD = 800;
export const PROMO_PRICE_USD = LIST_PRICE_USD - PROMO_DISCOUNT_USD;

export function normalizePromoCode(value: unknown): string {
  return String(value ?? '').trim().slice(0, 40).toUpperCase();
}

/** Canonical code when the visitor entered a published code, otherwise null. */
export function recognizedPromoCode(value: unknown): (typeof PROMO_CODES)[number] | null {
  const code = normalizePromoCode(value);
  if (!code) return null;
  return (PROMO_CODES as readonly string[]).includes(code)
    ? (code as (typeof PROMO_CODES)[number])
    : null;
}

/**
 * PayPal hosted-button deposit. The client id and button id are public.
 * PUBLIC_PAYPAL_CLIENT_ID and PUBLIC_PAYPAL_HOSTED_BUTTON_ID override the defaults.
 */
const DEFAULT_CLIENT_ID =
  'BAAqnRgF_bqrcvj73lm-_-FkvTMoG8dLJCVt9vpkjrb9eA0MxMX41H3LcaPS2G3z3GzQVFgO1_pGMM-FE0';
const DEFAULT_BUTTON_ID = 'CU3UYSHYEN2KJ';
const SAFE_ID = /^[A-Za-z0-9_-]{8,180}$/;

function pick(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return SAFE_ID.test(trimmed) ? trimmed : fallback;
}

export function paypalPublicConfig(): { clientId: string; buttonId: string } {
  return {
    clientId: pick(import.meta.env.PUBLIC_PAYPAL_CLIENT_ID, DEFAULT_CLIENT_ID),
    buttonId: pick(import.meta.env.PUBLIC_PAYPAL_HOSTED_BUTTON_ID, DEFAULT_BUTTON_ID),
  };
}

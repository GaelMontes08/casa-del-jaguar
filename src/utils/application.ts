import { isValidArrival } from './retreat-dates.ts';

export const APPLICATION_ID_PATTERN = /^CDJ-\d{8}-[A-F0-9]{8}$/;

export function createApplicationId(now = new Date()): string {
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, '');
  const suffix = crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
  return `CDJ-${stamp}-${suffix}`;
}

type FormSource = { get(name: string): unknown };

/**
 * Prefer the day / month / year fields. They cannot be swapped by the
 * browser locale. `arrivalDate` remains as a fallback for older clients.
 * Returns null when no date was sent, 'invalid' when the date is unusable.
 */
export function readArrivalDate(data: FormSource): string | null | 'invalid' {
  const day = String(data.get('arrivalDay') ?? '').trim();
  const month = String(data.get('arrivalMonth') ?? '').trim();
  const year = String(data.get('arrivalYear') ?? '').trim();
  const direct = data.get('arrivalDate');
  const partsUsed = day !== '' || month !== '' || year !== '';

  let value = '';
  if (partsUsed) {
    if (!/^\d{1,2}$/.test(day) || !/^\d{1,2}$/.test(month) || !/^\d{4}$/.test(year)) {
      return 'invalid';
    }
    value = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  } else if (typeof direct === 'string') {
    value = direct.trim();
  }

  if (!value) return null;
  if (!isValidArrival(value)) return 'invalid';
  return value;
}

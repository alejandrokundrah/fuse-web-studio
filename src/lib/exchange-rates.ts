import { FALLBACK_RATES, type Rates } from './money';

// Free daily rates, no key needed. Its terms require the credit link shown in the currency dialog.
const RATES_URL = 'https://open.er-api.com/v6/latest/USD';
const FRESH_FOR = 12 * 60 * 60 * 1000;
const RETRY_AFTER = 5 * 60 * 1000;

let cache: { rates: Rates; expires: number } | undefined;

export function parseRates(data: unknown): Rates | null {
 const body = data as { result?: unknown; rates?: unknown } | null;
 if (body?.result !== 'success' || !body.rates || typeof body.rates !== 'object') return null;
 const valid = Object.entries(body.rates).filter((entry): entry is [string, number] => /^[A-Z]{3}$/.test(entry[0]) && typeof entry[1] === 'number' && entry[1] > 0);
 return valid.length ? { ...Object.fromEntries(valid), USD: 1 } : null;
}

export async function getExchangeRates(): Promise<Rates> {
 if (cache && Date.now() < cache.expires) return cache.rates;
 try {
  const response = await fetch(RATES_URL, { signal: AbortSignal.timeout(3000) });
  const rates = response.ok ? parseRates(await response.json()) : null;
  if (rates) {
   cache = { rates, expires: Date.now() + FRESH_FOR };
   return rates;
  }
 } catch {
  // Fall through: the shop must still load when the rate service is down.
 }
 cache = { rates: cache?.rates ?? FALLBACK_RATES, expires: Date.now() + RETRY_AFTER };
 return cache.rates;
}

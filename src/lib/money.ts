import countryToCurrency from 'country-to-currency';

/** Currencies every visitor can pick, besides the one used in their country. */
export const currencies = ['USD', 'EUR', 'XOF'] as const;
/** An ISO 4217 code such as 'USD' or 'JPY'. */
export type Currency = string;
export type Language = 'en' | 'fr' | 'es';
const locales: Record<Language, string> = { en: 'en-US', fr: 'fr-FR', es: 'es-ES' };
/** Units of each currency per US dollar. */
export type Rates = Record<string, number>;

/** Used only when live rates cannot be loaded. The CFA franc is pegged to the euro. */
export const FALLBACK_RATES: Rates = { USD: 1, XOF: 612.69, EUR: 612.69 / 655.957 };

/** The currency of a country, or US dollars when we have no rate for it. */
export function currencyForCountry(countryCode: string | null, rates: Rates): Currency {
 const currency = (countryToCurrency as Record<string, string | undefined>)[countryCode ?? ''];
 return currency && rates[currency] ? currency : 'USD';
}

export function convert(usd: number, currency: Currency, rates: Rates) {
 const { maximumFractionDigits = 2 } = new Intl.NumberFormat('en-US', { style: 'currency', currency }).resolvedOptions();
 const factor = 10 ** maximumFractionDigits;
 return Math.round(usd * (rates[currency] ?? 1) * factor) / factor;
}
export function formatAmount(amount: number, currency: Currency, language: Language) {
 // A bare "$" or "£" is shared by many currencies, so only the three main ones use the short symbol.
 const short = (currencies as readonly string[]).includes(currency);
 return new Intl.NumberFormat(locales[language], {
  style: 'currency', currency, currencyDisplay: short ? 'narrowSymbol' : 'symbol',
  ...(Number.isInteger(amount) ? { minimumFractionDigits: 0 } : {}),
 }).format(amount);
}

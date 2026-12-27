export const currencies = ['USD', 'EUR', 'XOF'] as const;
export type Currency = (typeof currencies)[number];
export type Language = 'en' | 'fr';

/** CFA francs per US dollar (xe.com mid-market rate). Update before relying on it. */
export const XOF_PER_USD = 612.69;
export const RATE_DATE = '2026-12-27';
/** The CFA franc is pegged to the euro. */
const XOF_PER_EUR = 655.957;

export function convert(usd: number, currency: Currency) {
 if (currency === 'XOF') return Math.round(usd * XOF_PER_USD);
 if (currency === 'EUR') return Math.round((usd * XOF_PER_USD / XOF_PER_EUR) * 100) / 100;
 return usd;
}
export function formatAmount(amount: number, currency: Currency, language: Language) {
 return new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : 'en-US', {
  style: 'currency', currency, currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: currency === 'XOF' ? 0 : 2,
 }).format(amount);
}

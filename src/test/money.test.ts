import { describe, expect, it } from 'vitest';
import { parseRates } from '@/lib/exchange-rates';
import { convert, currencyForCountry, FALLBACK_RATES, formatAmount } from '@/lib/money';

const rates = { USD: 1, EUR: 0.9, XOF: 590, JPY: 150.4, NGN: 1500.5, KWD: 0.3071 };

describe('Local currency', () => {
 it('follows the visitor country', () => {
  expect(currencyForCountry('SN', rates)).toBe('XOF');
  expect(currencyForCountry('FR', rates)).toBe('EUR');
  expect(currencyForCountry('JP', rates)).toBe('JPY');
  expect(currencyForCountry('NG', rates)).toBe('NGN');
 });
 it('uses US dollars when the country or its rate is unknown', () => {
  expect(currencyForCountry(null, rates)).toBe('USD');
  expect(currencyForCountry('JP', FALLBACK_RATES)).toBe('USD');
 });
 it('rounds to the decimals each currency uses', () => {
  expect(convert(45, 'JPY', rates)).toBe(6768);
  expect(convert(45, 'XOF', rates)).toBe(26550);
  expect(convert(45, 'KWD', rates)).toBe(13.82);
  expect(formatAmount(45, 'USD', 'en')).toBe('$45');
  expect(formatAmount(45, 'CAD', 'en')).toBe('CA$45');
 });
 it('rejects a bad rate response', () => {
  expect(parseRates({ result: 'error' })).toBeNull();
  expect(parseRates(null)).toBeNull();
  expect(parseRates({ result: 'success', rates: { EUR: 0.9, BAD: -1 } })).toEqual({ EUR: 0.9, USD: 1 });
 });
});

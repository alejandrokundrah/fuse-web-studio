import { describe, expect, it } from 'vitest';
import { countries, countryFlag, searchCountries } from '@/lib/countries';
import { countryFlagImages } from '@/lib/country-flag-assets';

describe('Country selection', () => {
 it('has actual SVG artwork for every selectable country', () => {
  expect(countries.filter(country => !countryFlagImages[country.code])).toEqual([]);
  expect(Object.keys(countryFlagImages)).toHaveLength(250);
 });
 it('includes every ISO country and territory plus Kosovo with unique codes', () => {
  expect(countries).toHaveLength(250);
  expect(new Set(countries.map(country => country.code)).size).toBe(250);
  expect(countries.every(country => /^[A-Z]{2}$/.test(country.code) && country.name.length > 0)).toBe(true);
  for (const code of ['US', 'GB', 'IN', 'ZA', 'NZ', 'PS', 'TW', 'XK']) {
   expect(countries.some(country => country.code === code)).toBe(true);
  }
 });
 it('provides flag symbols for every country', () => {
  expect(countryFlag('US')).toBe('🇺🇸');
  expect(countries.every(country => Array.from(countryFlag(country.code)).length === 2)).toBe(true);
 });
 it('searches by name or country code without case sensitivity', () => {
  expect(searchCountries(' united kingdom ').map(country => country.code)).toEqual(['GB']);
  expect(searchCountries('nz').map(country => country.name)).toContain('New Zealand');
  expect(searchCountries('not-a-country')).toEqual([]);
  expect(searchCountries('')).toHaveLength(250);
 });
});
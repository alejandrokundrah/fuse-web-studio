import { countries } from './countries';

export function resolveVisitorCountry(metadataCountry: unknown, headerCountry: unknown): string | null {
 for (const value of [metadataCountry, headerCountry]) {
  if (typeof value !== 'string') continue;
  const code = value.trim().toUpperCase();
  if (countries.some(country => country.code === code)) return code;
 }
 return null;
}
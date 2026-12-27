import { describe, expect, it } from 'vitest';
import { resolveVisitorCountry } from '@/lib/visitor-country';

describe('Automatic visitor country', () => {
 it('uses visitor request country metadata before the country header', () => {
  expect(resolveVisitorCountry('IN', 'US')).toBe('IN');
 });
 it('uses a valid country header when metadata is unavailable', () => {
  expect(resolveVisitorCountry(undefined, 'gb')).toBe('GB');
 });
 it('does not invent a country when location is unavailable or unknown', () => {
  expect(resolveVisitorCountry(undefined, undefined)).toBeNull();
  expect(resolveVisitorCountry('XX', 'T1')).toBeNull();
  expect(resolveVisitorCountry('not-a-country', '')).toBeNull();
 });
});
import { describe, expect, it } from 'vitest';
import { filterProducts, products } from '@/lib/catalog';

describe('Collection browsing', () => {
 it('shows only women’s pieces for the women filter', () => {
  expect(filterProducts('women')).toHaveLength(5);
  expect(filterProducts('women').every(product => product.gender !== 'men')).toBe(true);
 });
 it('shows only men’s pieces for the men filter', () => {
  expect(filterProducts('men')).toHaveLength(2);
  expect(filterProducts('men').every(product => product.gender !== 'women')).toBe(true);
 });
 it('never repeats a photo across products', () => {
  expect(new Set(products.map(product => product.image)).size).toBe(products.length);
 });
 it('shows every piece for all or an unknown collection', () => {
  expect(filterProducts('all')).toEqual(products);
  expect(filterProducts('unknown')).toEqual(products);
 });
});

import { describe, expect, it } from 'vitest';
import { browseProducts, filterProducts, products } from '@/lib/catalog';

describe('Collection browsing', () => {
 it('shows only women’s pieces for the women filter', () => {
  expect(filterProducts('women')).toHaveLength(8);
  expect(filterProducts('women').every(product => product.gender !== 'men')).toBe(true);
 });
 it('shows only men’s pieces for the men filter', () => {
  expect(filterProducts('men')).toHaveLength(6);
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

describe('Search, categories and sorting', () => {
 const names = (query: Parameters<typeof browseProducts>[0]) => browseProducts(query).map(product => product.name);
 it('finds products by English or French words, ignoring case and accents', () => {
  expect(names({ q: 'CASQUETTE' })).toEqual(['Horizon Mesh Cap']);
  expect(names({ q: 'cap' })).toEqual(['Horizon Mesh Cap']);
  expect(names({ q: 'horizon jacket' })).toEqual(['Horizon Zip Jacket']);
  expect(names({ q: 'zzz' })).toEqual([]);
 });
 it('filters sets, accessories, sale and bestsellers', () => {
  expect(names({ category: 'sets' })).toEqual(['Bloom Seamless Set']);
  expect(names({ category: 'bottles' })).toEqual(['Trail Bottle']);
  expect(names({ category: 'belts' })).toEqual([]);
  const marked = products.map((product, index) => index === 0 ? { ...product, salePrice: 30 } : index === 1 ? { ...product, bestseller: true } : product);
  expect(browseProducts({ category: 'sale' }, marked)).toEqual([marked[0]]);
  expect(browseProducts({ category: 'bestsellers' }, marked)).toEqual([marked[1]]);
  expect(browseProducts({ sort: 'price-asc' }, marked)[0]).toBe(marked[0]);
 });
 it('sorts by name without changing the catalog order', () => {
  const before = products.map(product => product.id);
  expect(names({ sort: 'name' })[0]).toBe('Bloom Seamless Set');
  expect(products.map(product => product.id)).toEqual(before);
 });
 it('gives every product its own link', () => {
  expect(new Set(products.map(product => product.slug)).size).toBe(products.length);
 });
});

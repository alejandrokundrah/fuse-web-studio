import { describe, expect, it } from 'vitest';
import { addCartLine, cartKey, cartSubtotal, restoreCart, serializeCart, updateCartQuantity } from '@/lib/cart';
import { products, type Product } from '@/lib/catalog';

const product: Product = { id: 1, slug: 'top', type: 'top', description: { en: '', fr: '', es: '' }, name: 'Top', image: '', gender: 'women', price: 45 };
describe('Cart preview', () => {
 it('merges the same product and size while keeping different sizes separate', () => {
  const lines = addCartLine(addCartLine(addCartLine([], product, 'M', 2), product, 'M', 1), product, 'L', 1);
  expect(lines.map(line => [line.size, line.quantity])).toEqual([['M', 3], ['L', 1]]);
 });
 it('uses the selected quantities for the subtotal', () => {
  expect(cartSubtotal(addCartLine([], product, 'M', 3))).toBe(135);
  expect(cartSubtotal([])).toBe(0);
 });
 it('keeps preview quantities between one and ten', () => {
  const lines = addCartLine([], product, 'M', 10);
  expect(addCartLine(lines, product, 'M', 2)[0]?.quantity).toBe(10);
  expect(updateCartQuantity(lines, cartKey({ product, size: 'M' }), 0)[0]?.quantity).toBe(1);
  expect(updateCartQuantity(lines, cartKey({ product, size: 'M' }), 11)[0]?.quantity).toBe(10);
 });
});

describe('Saved bag', () => {
 it('restores what was saved', () => {
  const lines = addCartLine([], products.find(item => item.id === 11)!, 'L', 2);
  expect(restoreCart(serializeCart(lines))).toEqual(lines);
 });
 it('drops damaged or outdated entries', () => {
  expect(restoreCart('not json')).toEqual([]);
  expect(restoreCart('{}')).toEqual([]);
  expect(restoreCart(JSON.stringify([null, { id: 999, size: 'M', quantity: 1 }, { id: 12, size: 'XL', quantity: 1 }]))).toEqual([]);
 });
});

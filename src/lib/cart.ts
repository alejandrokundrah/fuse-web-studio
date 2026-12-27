import type { Product } from './catalog';

export type CartLine = { product: Product; size: string; quantity: number };
export function cartKey(line: Pick<CartLine, 'product' | 'size'>) {
 return `${line.product.id}:${line.size}`;
}
export function addCartLine(lines: CartLine[], product: Product, size: string, quantity: number): CartLine[] {
 const key = cartKey({ product, size });
 const existing = lines.find(line => cartKey(line) === key);
 return existing
  ? lines.map(line => cartKey(line) === key ? { ...line, quantity: Math.min(10, line.quantity + quantity) } : line)
  : [...lines, { product, size, quantity: Math.max(1, Math.min(10, quantity)) }];
}
export function updateCartQuantity(lines: CartLine[], key: string, quantity: number): CartLine[] {
 return lines.map(line => cartKey(line) === key ? { ...line, quantity: Math.max(1, Math.min(10, quantity)) } : line);
}
export function cartSubtotal(lines: CartLine[]) {
 return lines.reduce((total, line) => total + line.product.price * line.quantity, 0);
}
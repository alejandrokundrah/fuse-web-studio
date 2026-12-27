import { products, sizesFor, unitPrice, type Product } from './catalog';

export type CartLine = { product: Product; size: string; quantity: number };
const clamp = (quantity: number) => Math.max(1, Math.min(10, quantity));

export function cartKey(line: Pick<CartLine, 'product' | 'size'>) {
 return `${line.product.id}:${line.size}`;
}
export function addCartLine(lines: CartLine[], product: Product, size: string, quantity: number): CartLine[] {
 const key = cartKey({ product, size });
 const existing = lines.find(line => cartKey(line) === key);
 return existing
  ? lines.map(line => cartKey(line) === key ? { ...line, quantity: clamp(line.quantity + quantity) } : line)
  : [...lines, { product, size, quantity: clamp(quantity) }];
}
export function updateCartQuantity(lines: CartLine[], key: string, quantity: number): CartLine[] {
 return lines.map(line => cartKey(line) === key ? { ...line, quantity: clamp(quantity) } : line);
}
export function cartSubtotal(lines: CartLine[]) {
 return lines.reduce((total, line) => total + unitPrice(line.product) * line.quantity, 0);
}
/** Only ids, sizes and quantities are stored, so saved bags never keep stale prices. */
export function serializeCart(lines: CartLine[]) {
 return JSON.stringify(lines.map(({ product, size, quantity }) => ({ id: product.id, size, quantity })));
}
export function restoreCart(saved: string | null): CartLine[] {
 let data: unknown;
 try { data = JSON.parse(saved ?? '[]'); } catch { return []; }
 if (!Array.isArray(data)) return [];
 return data.reduce<CartLine[]>((lines, item: { id?: unknown; size?: unknown; quantity?: unknown } | null) => {
  const product = products.find(candidate => candidate.id === item?.id);
  const size = item?.size;
  const quantity = item?.quantity;
  if (!product || typeof size !== 'string' || !sizesFor(product).includes(size) || !Number.isInteger(quantity)) return lines;
  return addCartLine(lines, product, size, quantity as number);
 }, []);
}

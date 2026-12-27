import p1 from '@/assets/fuse-performance.asset.json';
import p2 from '@/assets/fuse-lilac.asset.json';
import p3 from '@/assets/fuse-hoodies.asset.json';
import p4 from '@/assets/fuse-performance.asset.json';
import p5 from '@/assets/fuse-lilac.asset.json';
import p6 from '@/assets/fuse-hoodies.asset.json';
import p7 from '@/assets/fuse-lilac.asset.json';
import p8 from '@/assets/fuse-hoodies.asset.json';
import male from '@/assets/fuse-shorts.asset.json';
import casual from '@/assets/fuse-hoodies.asset.json';

export type Product = { id: number; name: string; image: string; gender: 'women' | 'men'; price: number };
export const products: Product[] = [
 { id: 1, name: 'Signature performance top', image: p1.url, gender: 'women', price: 45 },
 { id: 2, name: 'Lilac active set', image: p2.url, gender: 'women', price: 45 },
 { id: 3, name: 'Everyday oversized hoodie', image: p3.url, gender: 'women', price: 45 },
 { id: 4, name: 'Black training top', image: p4.url, gender: 'women', price: 45 },
 { id: 5, name: 'Lilac ribbed shorts', image: p5.url, gender: 'women', price: 45 },
 { id: 6, name: 'Grey everyday layers', image: p6.url, gender: 'women', price: 45 },
 { id: 7, name: 'Lilac long-sleeve top', image: p7.url, gender: 'women', price: 45 },
 { id: 8, name: 'Relaxed grey hoodie', image: p8.url, gender: 'women', price: 45 },
 { id: 9, name: 'Men’s training shorts', image: male.url, gender: 'men', price: 45 },
 { id: 10, name: 'Men’s oversized hoodie', image: casual.url, gender: 'men', price: 45 },
];
export function filterProducts(gender: string) {
 return gender === 'men' || gender === 'women' ? products.filter(product => product.gender === gender) : products;
}

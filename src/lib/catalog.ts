import p1 from '@/assets/fuse-performance.webp';
import p2 from '@/assets/fuse-lilac.webp';
import p3 from '@/assets/fuse-hoodies.webp';
import p4 from '@/assets/fuse-performance.webp';
import p5 from '@/assets/fuse-lilac.webp';
import p6 from '@/assets/fuse-hoodies.webp';
import p7 from '@/assets/fuse-lilac.webp';
import p8 from '@/assets/fuse-hoodies.webp';
import male from '@/assets/fuse-shorts.webp';
import casual from '@/assets/fuse-hoodies.webp';
import jacketFront from '@/assets/fuse-jacket-front.webp';
import jacketBack from '@/assets/fuse-jacket-back.webp';
import jacketSide from '@/assets/fuse-jacket-side.webp';
import capFront from '@/assets/fuse-cap-front.webp';
import capSide from '@/assets/fuse-cap-side.webp';

export type Product = { id: number; name: string; image: string; gender: 'women' | 'men'; price: number; gallery?: string[]; sizes?: string[] };
export const products: Product[] = [
 { id: 11, name: 'Performance zip jacket', image: jacketFront, gallery: [jacketFront, jacketBack, jacketSide], gender: 'women', price: 45 },
 { id: 12, name: 'Performance mesh cap', image: capFront, gallery: [capFront, capSide], sizes: ['ONE SIZE'], gender: 'women', price: 45 },
 { id: 1, name: 'Signature performance top', image: p1, gender: 'women', price: 45 },
 { id: 2, name: 'Lilac active set', image: p2, gender: 'women', price: 45 },
 { id: 3, name: 'Everyday oversized hoodie', image: p3, gender: 'women', price: 45 },
 { id: 4, name: 'Black training top', image: p4, gender: 'women', price: 45 },
 { id: 5, name: 'Lilac ribbed shorts', image: p5, gender: 'women', price: 45 },
 { id: 6, name: 'Grey everyday layers', image: p6, gender: 'women', price: 45 },
 { id: 7, name: 'Lilac long-sleeve top', image: p7, gender: 'women', price: 45 },
 { id: 8, name: 'Relaxed grey hoodie', image: p8, gender: 'women', price: 45 },
 { id: 9, name: 'Men’s training shorts', image: male, gender: 'men', price: 45 },
 { id: 10, name: 'Men’s oversized hoodie', image: casual, gender: 'men', price: 45 },
];
export function filterProducts(gender: string) {
 return gender === 'men' || gender === 'women' ? products.filter(product => product.gender === gender) : products;
}

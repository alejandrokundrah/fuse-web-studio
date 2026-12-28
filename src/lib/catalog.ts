import tee from '@/assets/fuse-performance.webp';
import lilac from '@/assets/fuse-lilac.webp';
import hoodies from '@/assets/fuse-hoodies.webp';
import shorts from '@/assets/fuse-shorts.webp';
import bottles from '@/assets/fuse-bottles.webp';
import tealSide from '@/assets/fuse-teal-jacket-side.webp';
import tealFront from '@/assets/fuse-teal-jacket-front.webp';
import tealAngle from '@/assets/fuse-teal-jacket-angle.webp';
import packFront from '@/assets/fuse-backpack-front.webp';
import packSide from '@/assets/fuse-backpack-side.webp';
import packBack from '@/assets/fuse-backpack-back.webp';
import caseAngle from '@/assets/fuse-suitcase-angle.webp';
import caseBack from '@/assets/fuse-suitcase-back.webp';
import caseSide from '@/assets/fuse-suitcase-side.webp';
import bagsDuo from '@/assets/fuse-bags-duo.webp';
import hoodieFront from '@/assets/fuse-logo-hoodie-front.webp';
import hoodieRight from '@/assets/fuse-logo-hoodie-right.webp';
import hoodieLeft from '@/assets/fuse-logo-hoodie-left.webp';
import hoodieBack from '@/assets/fuse-logo-hoodie-back.webp';
import hoodieClose from '@/assets/fuse-logo-hoodie-close.webp';
import jacketFront from '@/assets/fuse-jacket-front.webp';
import jacketBack from '@/assets/fuse-jacket-back.webp';
import jacketSide from '@/assets/fuse-jacket-side.webp';
import capFront from '@/assets/fuse-cap-front.webp';
import capSide from '@/assets/fuse-cap-side.webp';
import zipFront from '@/assets/fuse-quarter-zip-front.webp';
import zipSide from '@/assets/fuse-quarter-zip-side.webp';
import zipBack from '@/assets/fuse-quarter-zip-back.webp';
import trainingFront from '@/assets/fuse-training-tee-front.webp';
import trainingSide from '@/assets/fuse-training-tee-side.webp';

export const accessoryCategories = ['caps', 'bottles', 'belts', 'bags', 'watches'] as const;
export const categories = ['sale', 'bestsellers', 'sets', ...accessoryCategories] as const;
export const sorts = ['featured', 'price-asc', 'price-desc', 'name'] as const;
export type Category = (typeof categories)[number];
export type Sort = (typeof sorts)[number];

export type Product = {
 id: number;
 slug: string;
 name: string;
 /** Only what the photos show. Add fabric, fit and care details once confirmed. */
 description: { en: string; fr: string; es: string };
 type: 'jacket' | 'top' | 'set' | 'hoodie' | 'shorts' | 'caps' | 'bottles' | 'bags';
 image: string;
 gender: 'women' | 'men' | 'unisex';
 /** Price in US dollars. */
 price: number;
 /** Set a lower price to list the product under Sale. */
 salePrice?: number;
 /** Set to true to list the product under Bestsellers. */
 bestseller?: boolean;
 gallery?: string[];
 sizes?: string[];
};

export const products: Product[] = [
 { id: 18, slug: 'momentum-quarter-zip', name: 'Momentum Quarter-Zip', description: { en: 'A dark grey long-sleeve top with a high collar, a quarter-length zip, thumbholes, a mesh panel down the back and a white FUSE logo on the front. The shorts, sunglasses and watch shown are not included.', fr: 'Haut à manches longues gris foncé à col montant, avec zip court, passe-pouces, empiècement en filet au dos et logo FUSE blanc devant. Le short, les lunettes et la montre photographiés ne sont pas inclus.', es: 'Camiseta de manga larga gris oscuro con cuello alto, cremallera corta, orificios para los pulgares, panel de malla en la espalda y logotipo FUSE blanco delante. Los shorts, las gafas y el reloj de la foto no están incluidos.' }, type: 'top', image: zipFront, gallery: [zipFront, zipSide, zipBack], gender: 'men', price: 45 },
 { id: 19, slug: 'momentum-training-tee', name: 'Momentum Training Tee', description: { en: 'A black short-sleeve crew-neck tee in a textured knit, with a small white FUSE logo on the chest. The shorts and sunglasses shown are not included.', fr: 'T-shirt noir à manches courtes et col rond en maille texturée, avec petit logo FUSE blanc sur la poitrine. Le short et les lunettes photographiés ne sont pas inclus.', es: 'Camiseta negra de manga corta y cuello redondo en punto texturizado, con un pequeño logotipo FUSE blanco en el pecho. Los shorts y las gafas de la foto no están incluidos.' }, type: 'top', image: trainingFront, gallery: [trainingFront, trainingSide], gender: 'men', price: 45 },
 { id: 17, slug: 'signature-logo-hoodie', name: 'Signature Logo Hoodie', description: { en: 'A heather grey pullover hoodie with a relaxed, oversized shape, dropped shoulders, a front pouch pocket, ribbed cuffs and hem, and large black FUSE logos on the front and back. The jeans shown are not included.', fr: 'Sweat à capuche gris chiné, coupe ample, épaules tombantes, poche kangourou, poignets et bas côtelés, avec grands logos FUSE noirs devant et au dos. Le jean photographié n’est pas inclus.', es: 'Sudadera con capucha gris jaspeado, de corte amplio, hombros caídos, bolsillo canguro, puños y bajo acanalados y grandes logotipos FUSE negros delante y detrás. Los vaqueros de la foto no están incluidos.' }, type: 'hoodie', image: hoodieFront, gallery: [hoodieFront, hoodieRight, hoodieLeft, hoodieBack, hoodieClose], gender: 'men', price: 45 },
 { id: 15, slug: 'transit-flap-backpack', name: 'Transit Flap Backpack', description: { en: 'A grey matte backpack with a clip-fastened flap, a zipped front pocket, side pockets, a top handle, padded shoulder straps with a chest strap and a tonal FUSE logo.', fr: 'Sac à dos gris mat à rabat avec fermeture à clip, poche avant zippée, poches latérales, poignée, bretelles rembourrées avec sangle de poitrine et logo FUSE ton sur ton.', es: 'Mochila gris mate con solapa de cierre a presión, bolsillo delantero con cremallera, bolsillos laterales, asa superior, tirantes acolchados con correa de pecho y logotipo FUSE en el mismo tono.' }, type: 'bags', image: packFront, gallery: [packFront, packSide, packBack, bagsDuo], sizes: ['ONE SIZE'], gender: 'unisex', price: 45 },
 { id: 16, slug: 'transit-spinner-suitcase', name: 'Transit Spinner Suitcase', description: { en: 'A grey matte suitcase with four double spinner wheels, a telescopic handle, a top carry handle, a zipped front pocket and a tonal FUSE logo.', fr: 'Valise grise mate à quatre roues doubles pivotantes, avec poignée télescopique, poignée de portage, poche avant zippée et logo FUSE ton sur ton.', es: 'Maleta gris mate con cuatro ruedas dobles giratorias, asa telescópica, asa superior, bolsillo delantero con cremallera y logotipo FUSE en el mismo tono.' }, type: 'bags', image: caseAngle, gallery: [caseAngle, caseBack, caseSide, bagsDuo], sizes: ['ONE SIZE'], gender: 'unisex', price: 45 },
 { id: 14, slug: 'summit-hooded-jacket', name: 'Summit Hooded Jacket', description: { en: 'A dark teal hooded pullover jacket with a relaxed, oversized shape, elasticated cuffs and a FUSE patch on the sleeve. The headband and sunglasses shown are not included.', fr: 'Veste à capuche à enfiler, bleu canard foncé, coupe ample, poignets élastiqués et écusson FUSE sur la manche. Le bandeau et les lunettes photographiés ne sont pas inclus.', es: 'Chaqueta con capucha sin abertura, verde azulado oscuro, de corte amplio, con puños elásticos y parche FUSE en la manga. La cinta y las gafas de sol de la foto no están incluidas.' }, type: 'jacket', image: tealSide, gallery: [tealSide, tealFront, tealAngle], gender: 'men', price: 45 },
 { id: 11, slug: 'horizon-zip-jacket', name: 'Horizon Zip Jacket', description: { en: 'A light blue-grey zip-up jacket with a high collar, textured panels on the sleeves, a flap across the upper back and the FUSE logo on the chest, sleeves and back.', fr: 'Veste zippée bleu-gris clair à col montant, avec empiècements texturés aux manches, rabat en haut du dos et logo FUSE sur la poitrine, les manches et le dos.', es: 'Chaqueta con cremallera gris azulado claro, cuello alto, paneles texturizados en las mangas, solapa en la parte alta de la espalda y logotipo FUSE en el pecho, las mangas y la espalda.' }, type: 'jacket', image: jacketFront, gallery: [jacketFront, jacketBack, jacketSide], gender: 'women', price: 45 },
 { id: 12, slug: 'horizon-mesh-cap', name: 'Horizon Mesh Cap', description: { en: 'A light blue-grey cap with perforated side panels, a curved brim and the FUSE logo on the front and side.', fr: 'Casquette bleu-gris clair à empiècements ajourés, visière courbée et logo FUSE devant et sur le côté.', es: 'Gorra gris azulado claro con laterales perforados, visera curva y logotipo FUSE delante y en el lateral.' }, type: 'caps', image: capFront, gallery: [capFront, capSide], sizes: ['ONE SIZE'], gender: 'women', price: 45 },
 { id: 1, slug: 'pulse-performance-tee', name: 'Pulse Performance Tee', description: { en: 'A fitted dark top in a textured knit, with a white FUSE logo across the chest.', fr: 'Haut ajusté foncé en maille texturée, avec logo FUSE blanc sur la poitrine.', es: 'Top ajustado oscuro de punto texturizado, con logotipo FUSE blanco en el pecho.' }, type: 'top', image: tee, gender: 'women', price: 45 },
 { id: 2, slug: 'bloom-seamless-set', name: 'Bloom Seamless Set', description: { en: 'A lilac set pairing a ribbed long-sleeve top with fitted shorts, with a white FUSE logo on the leg.', fr: 'Ensemble lilas composé d’un haut côtelé à manches longues et d’un short ajusté, avec logo FUSE blanc sur la jambe.', es: 'Conjunto lila de top acanalado de manga larga y shorts ajustados, con logotipo FUSE blanco en la pierna.' }, type: 'set', image: lilac, gender: 'women', price: 45 },
 { id: 3, slug: 'vision-oversized-hoodie', name: 'Vision Oversized Hoodie', description: { en: 'A sage-grey hoodie with a relaxed, oversized shape, a front pouch pocket and the FUSE logo on the chest.', fr: 'Sweat à capuche gris-vert, coupe ample, avec poche kangourou et logo FUSE sur la poitrine.', es: 'Sudadera con capucha gris verdoso, de corte amplio, con bolsillo canguro y logotipo FUSE en el pecho.' }, type: 'hoodie', image: hoodies, gender: 'unisex', price: 45 },
 { id: 9, slug: 'stride-training-shorts', name: 'Stride Training Shorts', description: { en: 'Navy training shorts with an elasticated waistband, a small side split at the hem and a FUSE logo on the leg.', fr: 'Short de sport bleu marine à taille élastiquée, petite fente latérale et logo FUSE sur la jambe.', es: 'Shorts de entrenamiento azul marino con cintura elástica, pequeña abertura lateral en el bajo y logotipo FUSE en la pierna.' }, type: 'shorts', image: shorts, gender: 'men', price: 45 },
 { id: 13, slug: 'trail-bottle', name: 'Trail Bottle', description: { en: 'A bottle with a carry loop, a contour-line pattern and the FUSE logo. Pictured in red and slate blue.', fr: 'Bouteille avec anse de transport, motif à lignes de relief et logo FUSE. Photographiée en rouge et en bleu ardoise.', es: 'Botella con asa, estampado de curvas de nivel y logotipo FUSE. Fotografiada en rojo y azul pizarra.' }, type: 'bottles', image: bottles, sizes: ['ONE SIZE'], gender: 'unisex', price: 45 },
];

export const unitPrice = (product: Product) => product.salePrice ?? product.price;
export const sizesFor = (product: Product) => product.sizes ?? ['XS', 'S', 'M', 'L', 'XL'];
export const defaultSize = (product: Product) => product.sizes?.[0] ?? 'M';

export function filterProducts(gender: string, list: Product[] = products) {
 return gender === 'men' || gender === 'women' ? list.filter(product => product.gender === gender || product.gender === 'unisex') : list;
}

const searchWords: Record<Product['type'], string> = {
 jacket: 'jacket veste chaqueta', top: 'top tee shirt t-shirt camiseta', set: 'set ensemble conjunto', hoodie: 'hoodie sweat sweatshirt sudadera',
 shorts: 'shorts short pantalon corto', caps: 'cap casquette gorra', bags: 'bag sac backpack dos suitcase luggage valise mochila bolso maleta', bottles: 'bottle bouteille gourde botella',
};
const plain = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

export type Query = { collection?: string | undefined; category?: Category | undefined; q?: string | undefined; sort?: Sort | undefined };

export function browseProducts({ collection = 'all', category, q = '', sort = 'featured' }: Query, list: Product[] = products) {
 const words = plain(q).split(/\s+/).filter(Boolean);
 const found = filterProducts(collection, list).filter(product => {
  if (category === 'sale' && product.salePrice === undefined) return false;
  if (category === 'bestsellers' && !product.bestseller) return false;
  if (category === 'sets' && product.type !== 'set') return false;
  if (category && !['sale', 'bestsellers', 'sets'].includes(category) && product.type !== category) return false;
  const text = plain(`${product.name} ${searchWords[product.type]}`);
  return words.every(word => text.includes(word));
 });
 if (sort === 'price-asc') return [...found].sort((a, b) => unitPrice(a) - unitPrice(b));
 if (sort === 'price-desc') return [...found].sort((a, b) => unitPrice(b) - unitPrice(a));
 if (sort === 'name') return [...found].sort((a, b) => a.name.localeCompare(b.name));
 return found;
}

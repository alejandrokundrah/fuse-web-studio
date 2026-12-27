import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Share2 } from 'lucide-react';
import { defaultSize, products, sizesFor, unitPrice, type Product } from '@/lib/catalog';
import { useStore } from '@/lib/store';
import { Shell } from '@/components/shell';
import { SwipeButton } from '@/components/swipe-button';

export const Route = createFileRoute('/products/$slug')({
 loader: ({ params }) => {
  if (!products.some(product => product.slug === params.slug)) throw notFound();
 },
 head: ({ params }) => {
  const product = products.find(candidate => candidate.slug === params.slug);
  const title = product ? `${product.name} — FUSE` : 'FUSE';
  const description = product ? product.description.en : 'FUSE — Wear the Vision.';
  return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }] };
 },
 notFoundComponent: MissingProduct,
 component: ProductPage,
});

function MissingProduct() {
 const { t } = useStore();
 return <Shell>{() => <div className="shop-empty"><p>{t('This product could not be found.')}</p><Link className="pill is-active" to="/" search={{ collection: 'all' }} hash="collections">{t('Back to the collection')}</Link></div>}</Shell>;
}

function ProductPage() {
 const { slug } = Route.useParams();
 const product = products.find(candidate => candidate.slug === slug);
 if (!product) return <MissingProduct />;
 // The key resets the chosen photo, size and quantity when moving between products.
 return <Shell>{() => <Detail key={product.id} product={product} />}</Shell>;
}

function Detail({ product }: { product: Product }) {
 const { t, price, add, language } = useStore();
 const [photo, setPhoto] = useState(product.image);
 const [size, setSize] = useState(defaultSize(product));
 const [quantity, setQuantity] = useState(1);
 const [shared, setShared] = useState('');
 const share = async () => {
  const url = window.location.href;
  try {
   if (navigator.share) await navigator.share({ title: product.name, url });
   else { await navigator.clipboard.writeText(url); setShared(t('Link copied')); }
  } catch (error) {
   if (!(error instanceof Error && error.name === 'AbortError')) setShared(`${t('Copy this link:')} ${url}`);
  }
 };
 return <>
  <p className="back-link"><Link className="pill" to="/" search={{ collection: 'all' }} hash="collections"><span className="arrow-circle small back"><ArrowLeft aria-hidden="true" strokeWidth={1.7} /></span>{t('Back to the collection')}</Link></p>
  <article className="product-page">
   <div className="detail-media"><img key={photo} className={`detail-image${product.type === 'bags' ? ' is-contained' : ''}`} src={photo} alt={product.name} />{product.gallery && <div className="detail-thumbs" role="group" aria-label={t('Product photos')}>{product.gallery.map((src, index) => <button key={src} aria-label={`${t('Show photo')} ${index + 1}`} aria-pressed={photo === src} onClick={() => setPhoto(src)}><img src={src} alt="" /></button>)}</div>}</div>
   <div className="detail-content"><span className="eyebrow">{t('FUSE COLLECTION')}</span><h1>{product.name}</h1><p className="showcase-note">{product.description[language]}</p><div className="detail-price">{product.salePrice !== undefined && <s>{price(product.price)} </s>}{price(unitPrice(product))}</div><span className="field-label">{t('EXPLORE A SIZE')}</span><div className="size-options">{sizesFor(product).map(value => <button className={`pill ${size === value ? 'is-active' : ''}`} aria-pressed={size === value} key={value} onClick={() => setSize(value)}>{t(value)}</button>)}</div>{!product.sizes && <Link className="size-guide-link" to="/info/$page" params={{ page: 'size-guide' }}>{t('Size guide')}</Link>}<div className="quantity-row"><span className="field-label">{t('QUANTITY')}</span><div><button aria-label={t('Decrease quantity')} disabled={quantity === 1} onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={16} /></button><output key={quantity} aria-label={t('Quantity')}>{quantity}</output><button aria-label={t('Increase quantity')} disabled={quantity === 10} onClick={() => setQuantity(q => Math.min(10, q + 1))}><Plus size={16} /></button></div></div><p className="availability"><Check size={15} /> {t('COLLECTION SHOWCASE')}</p><p className="showcase-note">{t('Preview only: prices, sizes, and stock are not confirmed. Checkout is not connected.')}</p><SwipeButton label={t('SWIPE TO ADD TO BAG')} onComplete={() => add(product, size, quantity)} /><button className="pill share-button" onClick={() => void share()}><Share2 size={14} aria-hidden="true" /> {t('Share this product')}</button><p className="showcase-note" role="status">{shared}</p></div>
  </article>
 </>;
}

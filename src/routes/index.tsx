import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { browseProducts, categories, sorts, unitPrice, type Sort } from '@/lib/catalog';
import { useStore } from '@/lib/store';
import { Shell } from '@/components/shell';
import { Arrow } from '@/components/arrow';
import heroLeft from '@/assets/fuse-hoodies.webp';
import heroRight from '@/assets/fuse-performance.webp';
import women from '@/assets/fuse-lilac.webp';
import men from '@/assets/fuse-shorts.webp';
import philosophy from '@/assets/fuse-hoodies.webp';
import campaign from '@/assets/fuse-performance.webp';
import summerMen from '@/assets/fuse-shorts.webp';
import sport from '@/assets/fuse-lilac.webp';
import blue from '@/assets/fuse-hoodies.webp';
import green from '@/assets/fuse-performance.webp';
import casual from '@/assets/fuse-bottles.webp';

const sortLabels: Record<Sort, string> = { featured: 'Featured', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', name: 'Name' };

export const Route = createFileRoute('/')({
 validateSearch: z.object({
  collection: z.string().default('women').catch('women'),
  category: z.enum(categories).optional().catch(undefined),
  q: z.string().max(60).optional().catch(undefined),
  sort: z.enum(sorts).optional().catch(undefined),
 }),
 errorComponent: () => <p>We couldn’t load FUSE. Please refresh the page.</p>,
 notFoundComponent: () => <p>This page could not be found.</p>,
 head: () => ({ meta: [
  { title: 'FUSE — Wear the Vision' },
  { name: 'description', content: 'FUSE — Wear the Vision. Explore activewear, everyday layers, and essentials made to move with you.' },
  { property: 'og:title', content: 'FUSE — Wear the Vision' },
  { property: 'og:description', content: 'FUSE — Wear the Vision. Activewear and everyday essentials.' },
  { property: 'og:type', content: 'website' },
  { name: 'twitter:card', content: 'summary_large_image' },
 ] }),
 component: Storefront,
});

function SectionHeading({ label, children, id }: { label: string; children: React.ReactNode; id?: string }) {
 return <div className="section-heading" id={id}><span className="eyebrow">{label}</span><h2>{children}</h2></div>;
}
function Storefront() {
 const { collection, category, q, sort } = Route.useSearch();
 const navigate = Route.useNavigate();
 const { t, price } = useStore();
 const active = collection === 'men' || collection === 'all' ? collection : 'women';
 const catalog = browseProducts({ collection: active, category, q, sort });
 const update = (changes: { collection?: string; category?: undefined; q?: string | undefined; sort?: Sort | undefined }, replace = false) => {
  void navigate({ search: prev => ({ ...prev, ...changes }), resetScroll: false, replace });
 };
 const choose = (value: string, scroll = false) => {
  update({ collection: value, category: undefined, q: undefined });
  if (scroll) document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
 };
 return <Shell>{openInfo => <>
    <section className="hero" aria-label="Wear the Vision">
     <div className="hero-photo hero-left"><img src={heroLeft} alt="FUSE oversized hoodies in soft grey" fetchPriority="high" width={1521} height={1920} /></div>
     <div className="hero-photo hero-right"><img src={heroRight} alt="FUSE black performance top with the signature logo" fetchPriority="high" width={1464} height={1920} /></div>
     <div className="hero-title"><h1>{['WEAR', 'THE', 'VISION'].map((word, index) => <span key={word}>{index > 0 && ' '}<span className="hero-word" style={{ animationDelay: `${150 + index * 180}ms` }}>{word}</span></span>)}</h1></div>
     <div className="shop-cutout"><button className="shop-button" onClick={() => choose('all', true)}>{t('SHOP NOW')}<Arrow /></button></div>
    </section>
    <section className="section about-section" id="about">
     <SectionHeading label={t('ABOUT US')}>{t('ACTIVEWEAR AND EVERYDAY STYLE.')}<br className="desktop-break" /> {t('ONE SHARED VISION.')}</SectionHeading>
     <div className="category-grid">
      <button className="category-card" onClick={() => choose('women', true)}><img src={women} alt="FUSE lilac activewear set" loading="lazy" /><h3 className="category-label">{t('WOMEN')}</h3><span className="category-arrow"><Arrow /></span></button>
      <button className="category-card" onClick={() => choose('men', true)}><img src={men} alt="FUSE navy training shorts" loading="lazy" /><h3 className="category-label">{t('MEN')}</h3><span className="category-arrow"><Arrow /></span></button>
     </div>
    </section>
    <section className="section collections-section" id="collections">
     <SectionHeading label={t('COLLECTIONS')}>{t('FOR INDIVIDUALS WHO MOVE')}<br className="desktop-break" /> {t('WITH PURPOSE. WITHOUT LIMITS.')}</SectionHeading>
     <div className="collection-toolbar"><div className="filters" role="group" aria-label={t('Filter collection')}>{['all', 'women', 'men'].map(value => <button key={value} className={`pill ${active === value && !category ? 'is-active' : ''}`} aria-pressed={active === value && !category} onClick={() => choose(value)}>{t(value.toUpperCase())}</button>)}</div><button className="pill view-all" onClick={() => update({ collection: 'all', category: undefined, q: undefined, sort: undefined })}>{t('VIEW ALL PRODUCTS')}</button></div>
     <div className="shop-tools">
      <input type="search" className="shop-search" aria-label={t('Search products')} placeholder={t('Search products')} value={q ?? ''} onChange={event => update({ q: event.target.value || undefined, collection: q ? active : 'all' }, true)} />
      <label className="shop-sort">{t('Sort by')}<select value={sort ?? 'featured'} onChange={event => update({ sort: sorts.find(value => value === event.target.value) })}>{sorts.map(value => <option key={value} value={value}>{t(sortLabels[value])}</option>)}</select></label>
     </div>
     <p className="showcase-note result-count" role="status">{category && <strong>{t(category.toUpperCase())} · </strong>}{catalog.length} {t(catalog.length === 1 ? 'product' : 'products')}</p>
     {catalog.length === 0 ? <div className="shop-empty"><p>{t(q ? 'No products match your search.' : category === 'sale' ? 'Nothing is on sale right now.' : category === 'bestsellers' ? 'Bestsellers will appear here once sales begin.' : 'Coming soon.')}</p><button className="pill is-active" onClick={() => update({ collection: 'all', category: undefined, q: undefined })}>{t('Clear filters')}</button></div>
     : <div className="product-grid">{catalog.map(product => <Link className="product-card" key={product.id} to="/products/$slug" params={{ slug: product.slug }} aria-label={`${t('View')} ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /><div className="product-caption"><span>{product.name}<br />{t('FUSE COLLECTION')}<br />{product.salePrice !== undefined && <s>{price(product.price)} </s>}<strong>{price(unitPrice(product))}</strong></span><Arrow /></div></Link>)}</div>}
    </section>
    <section className="section philosophy-section">
     <SectionHeading label={t('OUR PHILOSOPHY')}>{t('YOUR VISION. YOUR MOVEMENT.')}<br className="desktop-break" /> {t('YOUR EVERYDAY.')}</SectionHeading>
     <div className="philosophy-image"><img src={philosophy} alt="FUSE matching grey hoodies, styled together" loading="lazy" /><div className="story-cutout"><button className="shop-button" onClick={() => openInfo('about')}>{t('DISCOVER OUR STORY')}<Arrow small /></button></div></div>
    </section>
    <section className="section summer-section" id="summer">
     <SectionHeading label={t('THE FUSE EDIT')}>{t('FROM YOUR FIRST MOVE')}<br className="desktop-break" /> {t('TO YOUR EVERYDAY MOMENT')}</SectionHeading>
     <div className="summer-grid">{[
      { name: 'TRAINING SHORTS', image: summerMen, filter: 'men', className: 'summer-a' },
      { name: 'ACTIVE SETS', image: sport, filter: 'women', className: 'summer-b' },
      { name: 'EVERYDAY LAYERS', image: blue, filter: 'women', className: 'summer-tall' },
      { name: 'PERFORMANCE', image: green, filter: 'women', className: 'summer-c' },
      { name: 'DAILY ESSENTIALS', image: casual, filter: 'men', className: 'summer-d' },
     ].map(item => <button key={item.name} className={`summer-card ${item.className}`} onClick={() => choose(item.filter, true)} aria-label={`Explore ${item.name.toLowerCase()} collection`}><img src={item.image} alt={`${item.name.toLowerCase()} look`} loading="lazy" /><div className="product-caption"><span>{t(item.name)}<br />{t('COLLECTION')}</span><Arrow /></div></button>)}</div>
    </section>
    <section className="campaign"><img src={campaign} alt="FUSE signature performance top" loading="lazy" /><h2>WEAR THE VISION.<br />{t('MAKE YOUR MOVE.')}</h2><span className="campaign-note">{t('EXPERIENCE THE DIFFERENCE FIRSTHAND')}</span><div className="shop-cutout"><button className="shop-button" onClick={() => choose('all', true)}>{t('SHOP NOW')}<Arrow /></button></div></section>
  </>}</Shell>;
}

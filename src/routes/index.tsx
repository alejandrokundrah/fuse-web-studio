import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, Menu, ShoppingBasket, Minus, Plus, Check } from 'lucide-react';
import { z } from 'zod';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { filterProducts, products, type Product } from '@/lib/catalog';
import { addCartLine, cartKey, cartSubtotal, updateCartQuantity, type CartLine } from '@/lib/cart';
import { CountrySelector } from '@/components/country-selector';
import { getVisitorCountry } from '@/lib/visitor-country.functions';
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
import fuseLogo from '@/assets/fuse-logo-transparent.png';

export const Route = createFileRoute('/')({
 validateSearch: z.object({ collection: z.string().default('women').catch('women') }),
 loader: async () => {
  try { return await getVisitorCountry(); }
  catch { return { countryCode: null }; }
 },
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

function Arrow({ small = false }: { small?: boolean }) {
 return <span className={`arrow-circle${small ? ' small' : ''}`}><ArrowRight aria-hidden="true" strokeWidth={1.7} /></span>;
}
function SectionHeading({ label, children, id }: { label: string; children: React.ReactNode; id?: string }) {
 return <div className="section-heading" id={id}><span className="eyebrow">{label}</span><h2>{children}</h2></div>;
}
const faqItems = [
 ['What is FUSE?', 'FUSE — Wear the Vision. Explore activewear, relaxed layers, and everyday essentials.'],
 ['Where can I explore the collections?', 'Browse the Women, Men, or All filters in our collections section. Select any piece for a closer look.'],
 ['Can I place an order on this website?', 'You can preview a shopping cart, choose sizes, and update quantities. Checkout is not connected yet, so no orders or payments can be placed. The cart clears when you refresh.'],
 ['Are the prices and product details final?', 'The $45 prices follow the supplied design. Product names are descriptive showcase names; final availability and specifications have not been provided.'],
];
const information: Record<string, { title: string; text: string }> = {
 about: { title: 'Wear the Vision', text: 'Wear the Vision. FUSE brings activewear and everyday style together: confident movement, effortless layers, and a look that is your own.' },
 bag: { title: 'Your shopping bag', text: 'Our collections are ready to explore. This is a collection showcase; online ordering is not available yet.' },
 shipping: { title: 'Shipping information', text: 'Shipping destinations, delivery times, and return policies have not yet been provided. Online orders are not currently available on this website.' },
 terms: { title: 'Website information', text: 'This website showcases the FUSE collection. Displayed prices and descriptive product names are not a confirmed offer for sale. Online ordering is not available.' },
 contact: { title: 'Get in touch', text: 'Official contact details have not yet been provided. Please check the brand’s verified channels for enquiries.' },
 accessories: { title: 'Complete your look', text: 'This accessory is not currently included in this showcase. Explore our casual clothing and summer collections below.' },
 social: { title: 'Stay connected', text: 'Official social profile links have not yet been provided. Explore the latest looks in our summer collection.' },
};

function Storefront() {
 const { countryCode } = Route.useLoaderData();
 const { collection } = Route.useSearch();
 const navigate = Route.useNavigate();
 const active = collection === 'men' || collection === 'all' ? collection : 'women';
 const [ready, setReady] = useState(false);
 const [selected, setSelected] = useState<Product | null>(null);
 const [info, setInfo] = useState<string | null>(null);
 const [size, setSize] = useState('M');
 const [photo, setPhoto] = useState('');
 const [quantity, setQuantity] = useState(1);
 const [cart, setCart] = useState<CartLine[]>([]);
 const [cartOpen, setCartOpen] = useState(false);
 const [reviewing, setReviewing] = useState(false);
 const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
 const openCart = () => { setReviewing(false); setCartOpen(true); };
 useEffect(() => setReady(true), []);
 const catalog = filterProducts(active);
 const choose = (value: string, scroll = false) => {
  void navigate({ search: prev => ({ ...prev, collection: value }), resetScroll: false });
  if (scroll) document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
 };
 const openProduct = (product: Product) => { setSelected(product); setPhoto(product.image); setSize(product.sizes?.[0] ?? 'M'); setQuantity(1); };
 const currentInfo = info ? information[info] : undefined;
 return <>
  <div className="announcement">FUSE — WEAR THE VISION. MOVE WITH PURPOSE. MAKE IT YOURS.</div>
  <div className="page-shell">
   <header className="header">
    <nav className="main-nav" aria-label="Main navigation"><a className="pill" href="#collections">COLLECTIONS</a><a className="pill" href="#about">ABOUT</a><button className="pill" onClick={() => setInfo('faq')}>FAQ</button></nav>
    <a className="wordmark" href="#" aria-label="FUSE home"><img src={fuseLogo} alt="FUSE" width={190} height={95} /><span className="brand-tagline">WEAR THE VISION</span></a>
    <div className="header-actions"><CountrySelector detectedCountryCode={countryCode} /><button className="icon-button language" aria-label="Language: English" onClick={() => setInfo('language')}>EN</button><button className="icon-button" aria-label="Open menu" onClick={() => setInfo('menu')} data-testid={ready ? 'menu-ready' : 'menu-loading'}><Menu size={19} /></button><button className="icon-button cart-trigger" aria-label="Open shopping bag" onClick={openCart}><ShoppingBasket size={20} />{cartCount > 0 && <span className="cart-count" aria-label={`${cartCount} items in bag`}>{cartCount}</span>}</button></div>
   </header>
   <main>
    <section className="hero" aria-label="Wear the Vision">
     <div className="hero-photo hero-left"><img src={heroLeft} alt="FUSE oversized hoodies in soft grey" fetchPriority="high" width={1521} height={1920} /></div>
     <div className="hero-photo hero-right"><img src={heroRight} alt="FUSE black performance top with the signature logo" fetchPriority="high" width={1464} height={1920} /></div>
     <div className="hero-title"><h1>WEAR THE VISION</h1></div>
     <div className="shop-cutout"><button className="shop-button" onClick={() => choose('all', true)}>SHOP NOW<Arrow /></button></div>
    </section>
    <section className="section about-section" id="about">
     <SectionHeading label="ABOUT US">ACTIVEWEAR AND EVERYDAY STYLE.<br className="desktop-break" /> ONE SHARED VISION.</SectionHeading>
     <div className="category-grid">
      <button className="category-card" onClick={() => choose('women', true)}><img src={women} alt="FUSE lilac activewear set" loading="lazy" /><h3 className="category-label">WOMEN</h3><span className="category-arrow"><Arrow /></span></button>
      <button className="category-card" onClick={() => choose('men', true)}><img src={men} alt="FUSE navy training shorts" loading="lazy" /><h3 className="category-label">MEN</h3><span className="category-arrow"><Arrow /></span></button>
     </div>
    </section>
    <section className="section collections-section" id="collections">
     <SectionHeading label="COLLECTIONS">FOR INDIVIDUALS WHO MOVE<br className="desktop-break" /> WITH PURPOSE. WITHOUT LIMITS.</SectionHeading>
     <div className="collection-toolbar"><div className="filters" role="group" aria-label="Filter collection">{['all', 'women', 'men'].map(value => <button key={value} className={`pill ${active === value ? 'is-active' : ''}`} aria-pressed={active === value} onClick={() => choose(value)}>{value.toUpperCase()}</button>)}</div><button className="pill view-all" onClick={() => choose('all')}>VIEW ALL PRODUCTS</button></div>
     <div className="product-grid" aria-live="polite">{catalog.map(product => <button className="product-card" key={product.id} onClick={() => openProduct(product)} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /><div className="product-caption"><span>{product.name}<br />FUSE COLLECTION<br /><strong>${product.price}</strong></span><Arrow /></div></button>)}</div>
    </section>
    <section className="section philosophy-section">
     <SectionHeading label="OUR PHILOSOPHY">YOUR VISION. YOUR MOVEMENT.<br className="desktop-break" /> YOUR EVERYDAY.</SectionHeading>
     <div className="philosophy-image"><img src={philosophy} alt="FUSE matching grey hoodies, styled together" loading="lazy" /><div className="story-cutout"><button className="shop-button" onClick={() => setInfo('about')}>DISCOVER OUR STORY<Arrow small /></button></div></div>
    </section>
    <section className="section summer-section" id="summer">
     <SectionHeading label="THE FUSE EDIT">FROM YOUR FIRST MOVE<br className="desktop-break" /> TO YOUR EVERYDAY MOMENT</SectionHeading>
     <div className="summer-grid">{[
      { name: 'TRAINING SHORTS', image: summerMen, filter: 'men', className: 'summer-a' },
      { name: 'ACTIVE SETS', image: sport, filter: 'women', className: 'summer-b' },
      { name: 'EVERYDAY LAYERS', image: blue, filter: 'women', className: 'summer-tall' },
      { name: 'PERFORMANCE', image: green, filter: 'women', className: 'summer-c' },
      { name: 'DAILY ESSENTIALS', image: casual, filter: 'men', className: 'summer-d' },
     ].map(item => <button key={item.name} className={`summer-card ${item.className}`} onClick={() => choose(item.filter, true)} aria-label={`Explore ${item.name.toLowerCase()} collection`}><img src={item.image} alt={`${item.name.toLowerCase()} look`} loading="lazy" /><div className="product-caption"><span>{item.name}<br />COLLECTION</span><Arrow /></div></button>)}</div>
    </section>
    <section className="campaign"><img src={campaign} alt="FUSE signature performance top" loading="lazy" /><h2>WEAR THE VISION.<br />MAKE YOUR MOVE.</h2><span className="campaign-note">EXPERIENCE THE DIFFERENCE FIRSTHAND</span><div className="shop-cutout"><button className="shop-button" onClick={() => choose('all', true)}>SHOP NOW<Arrow /></button></div></section>
   </main>
   <footer>
    <div className="footer-main"><a className="wordmark footer-wordmark" href="#" aria-label="FUSE home"><img src={fuseLogo} alt="FUSE" width={190} height={95} /><span className="brand-tagline">WEAR THE VISION</span></a>
     <div><h4>SHOP NOW</h4>{['COLLECTIONS', 'SETS', 'SALE', 'BESTSELLERS'].map(label => <button key={label} onClick={() => choose('all', true)}>{label}</button>)}</div>
     <div><h4>SHOP NOW</h4><button onClick={() => choose('men', true)}>MALE</button><button onClick={() => choose('women', true)}>FEMALE</button><button onClick={() => choose('all', true)}>UNISEX</button></div>
     <div><h4>ACCESSORIES</h4>{['CAPS', 'BELTS', 'BAGS', 'WATCHES'].map(label => <button key={label} onClick={() => { const cap = products.find(product => product.id === 12); if (label === 'CAPS' && cap) openProduct(cap); else setInfo('accessories'); }}>{label}</button>)}</div>
     <div><h4>OUR COMPANY</h4><a href="#about">ABOUT US</a><button onClick={() => setInfo('terms')}>TERMS OF USE</button><button onClick={() => setInfo('contact')}>CONTACT US</button><button onClick={() => setInfo('shipping')}>SHIPPING TERMS</button></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} FUSE. All rights reserved.</span><div className="social-links">{['Facebook', 'Twitter', 'Youtube', 'Instagram', 'TikTok'].map(label => <button className="pill" key={label} onClick={() => setInfo('social')}>{label}</button>)}</div></div>
   </footer>
  </div>
  <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="product-dialog">{selected && <><div className="detail-media"><img className="detail-image" src={photo} alt={selected.name} />{selected.gallery && <div className="detail-thumbs" role="group" aria-label="Product photos">{selected.gallery.map((src, index) => <button key={src} aria-label={`Show photo ${index + 1}`} aria-pressed={photo === src} onClick={() => setPhoto(src)}><img src={src} alt="" /></button>)}</div>}</div><div className="detail-content"><span className="eyebrow">FUSE COLLECTION</span><DialogTitle>{selected.name}</DialogTitle><DialogDescription>Wear the Vision. Explore FUSE activewear and everyday style in our collection showcase.</DialogDescription><div className="detail-price">${selected.price}</div><span className="field-label">EXPLORE A SIZE</span><div className="size-options">{(selected.sizes ?? ['XS', 'S', 'M', 'L', 'XL']).map(value => <button className={`pill ${size === value ? 'is-active' : ''}`} aria-pressed={size === value} key={value} onClick={() => setSize(value)}>{value}</button>)}</div><div className="quantity-row"><span className="field-label">QUANTITY</span><div><button aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus size={16} /></button><output aria-label="Quantity">{quantity}</output><button aria-label="Increase quantity" disabled={quantity === 10} onClick={() => setQuantity(q => Math.min(10, q + 1))}><Plus size={16} /></button></div></div><p className="availability"><Check size={15} /> COLLECTION SHOWCASE</p><p className="showcase-note">Preview only: prices, sizes, and stock are not confirmed. Checkout is not connected.</p><button className="shop-button" onClick={() => { setCart(lines => addCartLine(lines, selected, size, quantity)); setSelected(null); openCart(); }}>ADD TO PREVIEW BAG<Arrow small /></button></div></>}</DialogContent></Dialog>
  <Dialog open={cartOpen} onOpenChange={setCartOpen}><DialogContent className="information-dialog cart-dialog">
   <DialogTitle>{reviewing ? 'Review your bag' : 'Your shopping bag'}</DialogTitle>
   <DialogDescription>Cart preview only. Products, prices, and sizes are not confirmed. Your bag clears when you refresh.</DialogDescription>
   {cart.length === 0 ? <div className="cart-empty"><ShoppingBasket size={38} aria-hidden="true" /><p>Your bag is empty.</p><button className="pill is-active" onClick={() => { setCartOpen(false); choose('all', true); }}>EXPLORE COLLECTIONS</button></div> : <>
    <ul className="cart-lines">{cart.map(line => <li className="cart-line" key={cartKey(line)}>
     <img src={line.product.image} alt={line.product.name} width={78} height={100} />
     <div className="cart-line-content"><p className="cart-line-name">{line.product.name}</p><p className="showcase-note">Size {line.size} · ${line.product.price.toFixed(2)} each</p>
      <div className="quantity-row"><div><button aria-label={`Decrease ${line.product.name} size ${line.size}`} disabled={line.quantity === 1} onClick={() => setCart(lines => updateCartQuantity(lines, cartKey(line), line.quantity - 1))}><Minus size={14} /></button><output aria-label={`${line.product.name} size ${line.size} quantity`}>{line.quantity}</output><button aria-label={`Increase ${line.product.name} size ${line.size}`} disabled={line.quantity === 10} onClick={() => setCart(lines => updateCartQuantity(lines, cartKey(line), line.quantity + 1))}><Plus size={14} /></button></div><strong>${(line.quantity * line.product.price).toFixed(2)}</strong></div>
      <button className="cart-remove" aria-label={`Remove ${line.product.name} size ${line.size}`} onClick={() => setCart(lines => lines.filter(item => cartKey(item) !== cartKey(line)))}>Remove</button>
     </div>
    </li>)}</ul>
    <div className="cart-summary" aria-live="polite"><span>Preview subtotal</span><strong data-testid="cart-subtotal">${cartSubtotal(cart).toFixed(2)}</strong></div>
    <p className="showcase-note">Shipping and taxes are not calculated. No payment will be taken.</p>
    {reviewing ? <><p className="checkout-pending" role="status">Checkout is not connected. Online ordering will be available after the store, products, and shipping are configured.</p><button className="pill is-active" disabled>CHECKOUT UNAVAILABLE</button><button className="pill" onClick={() => setReviewing(false)}>BACK TO BAG</button></> : <button className="shop-button cart-review" onClick={() => setReviewing(true)}>REVIEW BAG<Arrow small /></button>}
   </>}
  </DialogContent></Dialog>
  <Dialog open={info !== null} onOpenChange={open => { if (!open) setInfo(null); }}><DialogContent className="information-dialog">
   <DialogTitle>{info === 'faq' ? 'Frequently asked questions' : info === 'menu' ? 'Explore FUSE' : info === 'language' ? 'Website language' : currentInfo?.title ?? 'FUSE'}</DialogTitle>
   <DialogDescription>{info === 'faq' ? 'A few things to know about our collection showcase.' : info === 'menu' ? 'Find your everyday comfort.' : info === 'language' ? 'This website is currently available in English.' : currentInfo?.text}</DialogDescription>
   {info === 'faq' && <div className="faq-list">{faqItems.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={17} /></summary><p>{answer}</p></details>)}</div>}
   {info === 'menu' && <nav className="dialog-nav" aria-label="Explore navigation">{[['Collections', 'collections'], ['About us', 'about'], ['Summer trends', 'summer']].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setInfo(null)}>{label}<Arrow /></a>)}<button onClick={() => setInfo('faq')}>FAQ<Arrow /></button></nav>}
  </DialogContent></Dialog>
 </>;
}

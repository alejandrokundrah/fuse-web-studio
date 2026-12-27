import { Link } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { Menu, ShoppingBasket, Minus, Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cartKey } from '@/lib/cart';
import { currencies } from '@/lib/money';
import { accessoryCategories, type Category } from '@/lib/catalog';
import { useStore } from '@/lib/store';
import { useReveal } from '@/lib/use-reveal';
import { countryFlagImages } from '@/lib/country-flag-assets';
import { CountrySelector } from '@/components/country-selector';
import { Arrow } from '@/components/arrow';
import fuseLogo from '@/assets/fuse-logo-transparent.png';

const faqItems = [
 ['What is FUSE?', 'FUSE — Wear the Vision. Explore activewear, relaxed layers, and everyday essentials.'],
 ['Where can I explore the collections?', 'Browse the Women, Men, or All filters in our collections section. Select any piece for a closer look.'],
 ['Can I place an order on this website?', 'You can fill a shopping bag, choose sizes, and update quantities. Checkout is not connected yet, so no orders or payments can be placed.'],
 ['Are the prices and product details final?', 'No. Final prices, availability and specifications have not been provided.'],
] as const;
const information: Record<string, { title: string; text: string }> = {
 about: { title: 'Wear the Vision', text: 'Wear the Vision. FUSE brings activewear and everyday style together: confident movement, effortless layers, and a look that is your own.' },
 social: { title: 'Stay connected', text: 'Official social profile links have not yet been provided. Explore the latest looks in our summer collection.' },
};

export function Shell({ children }: { children: (openInfo: (key: string) => void) => ReactNode }) {
 const store = useStore();
 const { t, cart, cartOpen, setCartOpen } = store;
 useReveal();
 const [info, setInfo] = useState<string | null>(null);
 const [reviewing, setReviewing] = useState(false);
 const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
 const currentInfo = info ? information[info] : undefined;
 const shopLink = (label: string, search: { collection: string; category?: Category }) => <Link key={label} to="/" search={search} hash="collections">{t(label)}</Link>;
 const logo = (className: string) => <Link className={className} to="/" search={{ collection: 'women' }} aria-label={t('FUSE home')}><img src={fuseLogo} alt="FUSE" width={190} height={95} /><span className="brand-tagline">WEAR THE VISION</span></Link>;
 return <>
  <div className="announcement"><div className="ticker">{[0, 1].map(group => <div className="ticker-group" key={group} aria-hidden={group === 1}>{[0, 1, 2].map(copy => <span key={copy} aria-hidden={copy > 0}>{t('FUSE — WEAR THE VISION. MOVE WITH PURPOSE. MAKE IT YOURS.')}</span>)}</div>)}</div></div>
  <div className="page-shell">
   <header className="header">
    <nav className="main-nav" aria-label={t('Main navigation')}><Link className="pill" to="/" hash="collections" search={prev => ({ ...prev, collection: prev.collection ?? 'women' })}>{t('COLLECTIONS')}</Link><Link className="pill" to="/" hash="about" search={prev => ({ ...prev, collection: prev.collection ?? 'women' })}>{t('ABOUT')}</Link><button className="pill" onClick={() => setInfo('faq')}>{t('FAQ')}</button><Link className="pill" activeProps={{ className: 'is-active' }} to="/info/$page" params={{ page: 'contact' }}>{t('CONTACT')}</Link></nav>
    {logo('wordmark')}
    <div className="header-actions"><CountrySelector /><button className="icon-button language" aria-label={t('Language and currency')} onClick={() => setInfo('language')}>{store.language.toUpperCase()}</button><button className="icon-button" aria-label={t('Open menu')} onClick={() => setInfo('menu')} data-testid={store.ready ? 'menu-ready' : 'menu-loading'}><Menu size={19} /></button><button className="icon-button cart-trigger" aria-label={t('Open shopping bag')} onClick={() => setCartOpen(true)}><ShoppingBasket size={20} />{cartCount > 0 && <span key={cartCount} className="cart-count" aria-label={`${cartCount} ${t('items in bag')}`}>{cartCount}</span>}</button></div>
   </header>
   <main>{children(setInfo)}</main>
   <footer>
    <div className="footer-main">{logo('wordmark footer-wordmark')}
     <div><h4>{t('SHOP NOW')}</h4>{shopLink('COLLECTIONS', { collection: 'all' })}{shopLink('SETS', { collection: 'all', category: 'sets' })}{shopLink('SALE', { collection: 'all', category: 'sale' })}{shopLink('BESTSELLERS', { collection: 'all', category: 'bestsellers' })}</div>
     <div><h4>{t('SHOP BY')}</h4>{shopLink('MALE', { collection: 'men' })}{shopLink('FEMALE', { collection: 'women' })}{shopLink('UNISEX', { collection: 'all' })}</div>
     <div><h4>{t('ACCESSORIES')}</h4>{accessoryCategories.map(category => shopLink(category.toUpperCase(), { collection: 'all', category }))}</div>
     <div><h4>{t('OUR COMPANY')}</h4><Link to="/" hash="about" search={{ collection: 'women' }}>{t('ABOUT US')}</Link><Link to="/info/$page" params={{ page: 'terms' }}>{t('TERMS OF USE')}</Link><Link to="/info/$page" params={{ page: 'privacy' }}>{t('PRIVACY POLICY')}</Link><Link to="/info/$page" params={{ page: 'contact' }}>{t('CONTACT US')}</Link><Link to="/info/$page" params={{ page: 'shipping' }}>{t('SHIPPING TERMS')}</Link><Link to="/info/$page" params={{ page: 'returns' }}>{t('RETURNS')}</Link><Link to="/info/$page" params={{ page: 'size-guide' }}>{t('SIZE GUIDE')}</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} FUSE. {t('All rights reserved.')}</span><div className="social-links">{['Facebook', 'Twitter', 'Youtube', 'Instagram', 'TikTok'].map(label => <button className="pill" key={label} onClick={() => setInfo('social')}>{label}</button>)}</div></div>
   </footer>
  </div>
  <Dialog open={cartOpen} onOpenChange={open => { setCartOpen(open); if (!open) setReviewing(false); }}><DialogContent className="information-dialog cart-dialog">
   <DialogTitle>{t(reviewing ? 'Review your bag' : 'Your shopping bag')}</DialogTitle>
   <DialogDescription>{t('Cart preview only. Products, prices, and sizes are not confirmed. Your bag is saved on this device.')}</DialogDescription>
   {cart.length === 0 ? <div className="cart-empty"><ShoppingBasket size={38} aria-hidden="true" /><p>{t('Your bag is empty.')}</p><Link className="pill is-active" to="/" search={{ collection: 'all' }} hash="collections" onClick={() => setCartOpen(false)}>{t('EXPLORE COLLECTIONS')}</Link></div> : <>
    <ul className="cart-lines">{cart.map(line => <li className="cart-line" key={cartKey(line)}>
     <img src={line.product.image} alt={line.product.name} width={78} height={100} />
     <div className="cart-line-content"><p className="cart-line-name">{line.product.name}</p><p className="showcase-note">{t('Size')} {t(line.size)} · {store.money(store.unit(line.product))} {t('each')}</p>
      <div className="quantity-row"><div><button aria-label={`Decrease ${line.product.name} size ${line.size}`} disabled={line.quantity === 1} onClick={() => store.setQuantity(line, line.quantity - 1)}><Minus size={14} /></button><output aria-label={`${line.product.name} size ${line.size} quantity`}>{line.quantity}</output><button aria-label={`Increase ${line.product.name} size ${line.size}`} disabled={line.quantity === 10} onClick={() => store.setQuantity(line, line.quantity + 1)}><Plus size={14} /></button></div><strong>{store.money(line.quantity * store.unit(line.product))}</strong></div>
      <button className="cart-remove" aria-label={`${t('Remove')} ${line.product.name} ${t(line.size)}`} onClick={() => store.remove(line)}>{t('Remove')}</button>
     </div>
    </li>)}</ul>
    <div className="cart-summary" aria-live="polite"><span>{t('Preview subtotal')}</span><strong data-testid="cart-subtotal">{store.money(store.subtotal)}</strong></div>
    <p className="showcase-note">{t('Shipping and taxes are not calculated. No payment will be taken.')}</p>
    {reviewing ? <><p className="checkout-pending" role="status">{t('Checkout is not connected. Online ordering will be available after the store, products, and shipping are configured.')}</p><button className="pill is-active" disabled>{t('CHECKOUT UNAVAILABLE')}</button><button className="pill" onClick={() => setReviewing(false)}>{t('BACK TO BAG')}</button></> : <button className="shop-button cart-review" onClick={() => setReviewing(true)}>{t('REVIEW BAG')}<Arrow small /></button>}
   </>}
  </DialogContent></Dialog>
  <Dialog open={info !== null} onOpenChange={open => { if (!open) setInfo(null); }}><DialogContent className="information-dialog">
   <DialogTitle>{t(info === 'faq' ? 'Frequently asked questions' : info === 'menu' ? 'Explore FUSE' : info === 'language' ? 'Language and currency' : currentInfo?.title ?? 'FUSE')}</DialogTitle>
   <DialogDescription>{info === 'language' ? t('Prices in other currencies are approximate conversions from US dollars.') : t(info === 'faq' ? 'A few things to know about our collection showcase.' : info === 'menu' ? 'Find your everyday comfort.' : currentInfo?.text ?? '')}</DialogDescription>
   {info === 'faq' && <div className="faq-list">{faqItems.map(([question, answer]) => <details key={question}><summary>{t(question)}<Plus size={17} /></summary><p>{t(answer)}</p></details>)}</div>}
   {info === 'language' && <>
    <span className="field-label">{t('Language')}</span><div className="size-options" role="group" aria-label={t('Language')}>{([['en', 'English', 'GB'], ['fr', 'Français', 'FR'], ['es', 'Español', 'ES']] as const).map(([value, label, flag]) => <button key={value} className={`pill ${store.language === value ? 'is-active' : ''}`} aria-pressed={store.language === value} onClick={() => store.setLanguage(value)}><img className="country-flag" src={countryFlagImages[flag]} alt="" width={20} height={15} />{label}</button>)}</div>
    <span className="field-label">{t('Currency')}</span><div className="size-options" role="group" aria-label={t('Currency')}>{[...new Set<string>([store.localCurrency, ...currencies])].map(value => <button key={value} className={`pill ${store.currency === value ? 'is-active' : ''}`} aria-pressed={store.currency === value} onClick={() => store.setCurrency(value)}>{value === 'XOF' ? 'CFA (XOF)' : value}</button>)}</div>
    <p className="showcase-note"><a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Rates By Exchange Rate API</a></p>
   </>}
   {info === 'menu' && <nav className="dialog-nav" aria-label={t('Explore navigation')}>{[['Collections', 'collections'], ['About us', 'about'], ['Summer trends', 'summer']].map(([label = '', id = '']) => <Link key={id} to="/" hash={id} search={{ collection: 'women' }} onClick={() => setInfo(null)}>{t(label)}<Arrow /></Link>)}<button onClick={() => setInfo('faq')}>{t('FAQ')}<Arrow /></button><Link to="/info/$page" params={{ page: 'contact' }} onClick={() => setInfo(null)}>{t('Contact us')}<Arrow /></Link></nav>}
  </DialogContent></Dialog>
 </>;
}

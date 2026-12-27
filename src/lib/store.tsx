import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { addCartLine, cartKey, restoreCart, serializeCart, updateCartQuantity, type CartLine } from './cart';
import { unitPrice, type Product } from './catalog';
import { convert, currencies, formatAmount, type Currency, type Language } from './money';
import { fr } from './i18n';

// Storage can be blocked (private browsing, strict settings); the shop still works without it.
const read = (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* ignored */ } };

function useStoreValue() {
 const [ready, setReady] = useState(false);
 const [cart, setCart] = useState<CartLine[]>([]);
 const [cartOpen, setCartOpen] = useState(false);
 const [language, setLanguage] = useState<Language>('en');
 const [currency, setCurrency] = useState<Currency>('USD');

 // Read saved choices after mounting so server and browser render the same first page.
 useEffect(() => {
  setCart(restoreCart(read('fuse-bag')));
  setLanguage(read('fuse-language') === 'fr' ? 'fr' : 'en');
  setCurrency(currencies.find(value => value === read('fuse-currency')) ?? 'USD');
  setReady(true);
  const sync = (event: StorageEvent) => { if (event.key === 'fuse-bag') setCart(restoreCart(event.newValue)); };
  window.addEventListener('storage', sync);
  return () => window.removeEventListener('storage', sync);
 }, []);
 useEffect(() => { if (ready) write('fuse-bag', serializeCart(cart)); }, [ready, cart]);
 useEffect(() => { if (ready) { write('fuse-language', language); document.documentElement.lang = language; } }, [ready, language]);
 useEffect(() => { if (ready) write('fuse-currency', currency); }, [ready, currency]);

 const unit = (product: Product) => convert(unitPrice(product), currency);
 return {
  ready, cart, cartOpen, setCartOpen, language, setLanguage, currency, setCurrency,
  t: (text: string) => language === 'fr' ? fr[text] ?? text : text,
  money: (amount: number) => formatAmount(amount, currency, language),
  unit,
  price: (usd: number) => formatAmount(convert(usd, currency), currency, language),
  subtotal: cart.reduce((total, line) => total + unit(line.product) * line.quantity, 0),
  add: (product: Product, size: string, quantity: number) => { setCart(lines => addCartLine(lines, product, size, quantity)); setCartOpen(true); },
  setQuantity: (line: CartLine, quantity: number) => setCart(lines => updateCartQuantity(lines, cartKey(line), quantity)),
  remove: (line: CartLine) => setCart(lines => lines.filter(item => cartKey(item) !== cartKey(line))),
 };
}

const StoreContext = createContext<ReturnType<typeof useStoreValue> | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
 return <StoreContext.Provider value={useStoreValue()}>{children}</StoreContext.Provider>;
}
export function useStore() {
 const store = useContext(StoreContext);
 if (!store) throw new Error('useStore must be used inside StoreProvider');
 return store;
}

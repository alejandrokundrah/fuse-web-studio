import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { addCartLine, cartKey, restoreCart, serializeCart, updateCartQuantity, type CartLine } from './cart';
import { unitPrice, type Product } from './catalog';
import { convert, currencyForCountry, formatAmount, type Currency, type Language, type Rates } from './money';
import { es, fr } from './i18n';

// Storage can be blocked (private browsing, strict settings); the shop still works without it.
const read = (key: string) => { try { return window.localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { window.localStorage.setItem(key, value); } catch { /* ignored */ } };

function useStoreValue(detectedCountryCode: string | null, rates: Rates) {
 const [ready, setReady] = useState(false);
 const [cart, setCart] = useState<CartLine[]>([]);
 const [cartOpen, setCartOpen] = useState(false);
 const [language, setLanguage] = useState<Language>('en');
 // null means "follow the country"; a value is the visitor's own pick.
 const [chosenCountry, setChosenCountry] = useState<string | null>(null);
 const [chosenCurrency, setChosenCurrency] = useState<Currency | null>(null);
 const countryCode = chosenCountry ?? detectedCountryCode;
 const localCurrency = currencyForCountry(countryCode, rates);
 const currency = chosenCurrency && rates[chosenCurrency] ? chosenCurrency : localCurrency;

 // Read saved choices after mounting so server and browser render the same first page.
 useEffect(() => {
  setCart(restoreCart(read('fuse-bag')));
  const saved = read('fuse-language');
  setLanguage(saved === 'fr' || saved === 'es' ? saved : 'en');
  setChosenCountry(read('fuse-country') || null);
  setChosenCurrency(read('fuse-currency-choice') || null);
  setReady(true);
  const sync = (event: StorageEvent) => { if (event.key === 'fuse-bag') setCart(restoreCart(event.newValue)); };
  window.addEventListener('storage', sync);
  return () => window.removeEventListener('storage', sync);
 }, []);
 useEffect(() => { if (ready) write('fuse-bag', serializeCart(cart)); }, [ready, cart]);
 useEffect(() => { if (ready) { write('fuse-language', language); document.documentElement.lang = language; } }, [ready, language]);
 useEffect(() => { if (ready) write('fuse-country', chosenCountry ?? ''); }, [ready, chosenCountry]);
 useEffect(() => { if (ready) write('fuse-currency-choice', chosenCurrency ?? ''); }, [ready, chosenCurrency]);

 const unit = (product: Product) => convert(unitPrice(product), currency, rates);
 return {
  ready, cart, cartOpen, setCartOpen, language, setLanguage, currency, localCurrency, setCurrency: setChosenCurrency,
  countryCode, chosenCountry,
  // Picking a country switches prices to its currency.
  chooseCountry: (code: string) => { setChosenCountry(code); setChosenCurrency(null); },
  t: (text: string) => language === 'en' ? text : { fr, es }[language][text] ?? text,
  money: (amount: number) => formatAmount(amount, currency, language),
  unit,
  price: (usd: number) => formatAmount(convert(usd, currency, rates), currency, language),
  subtotal: cart.reduce((total, line) => total + unit(line.product) * line.quantity, 0),
  add: (product: Product, size: string, quantity: number) => { setCart(lines => addCartLine(lines, product, size, quantity)); setCartOpen(true); },
  setQuantity: (line: CartLine, quantity: number) => setCart(lines => updateCartQuantity(lines, cartKey(line), quantity)),
  remove: (line: CartLine) => setCart(lines => lines.filter(item => cartKey(item) !== cartKey(line))),
 };
}

const StoreContext = createContext<ReturnType<typeof useStoreValue> | null>(null);
export function StoreProvider({ detectedCountryCode, rates, children }: { detectedCountryCode: string | null; rates: Rates; children: ReactNode }) {
 return <StoreContext.Provider value={useStoreValue(detectedCountryCode, rates)}>{children}</StoreContext.Provider>;
}
export function useStore() {
 const store = useContext(StoreContext);
 if (!store) throw new Error('useStore must be used inside StoreProvider');
 return store;
}

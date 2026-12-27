import { useState } from 'react';
import { Check } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { countries, searchCountries, type Country } from '@/lib/countries';
import { useStore } from '@/lib/store';
import { countryFlagImages } from '@/lib/country-flag-assets';

export function CountrySelector({ detectedCountryCode }: { detectedCountryCode: string | null }) {
 const { t } = useStore();
 const [open, setOpen] = useState(false);
 const [query, setQuery] = useState('');
 const [manualCountry, setManualCountry] = useState<Country | null>(null);
 const selected = manualCountry ?? countries.find(country => country.code === detectedCountryCode) ?? null;
 const results = searchCountries(query);
 return <>
  <button className="icon-button country-trigger" aria-label={selected ? `${t('Choose country')}: ${selected.name}` : t('Choose country')} title={selected?.name ?? t('Choose country')} onClick={() => { setQuery(''); setOpen(true); }}>
   {selected ? <img className="country-flag" src={countryFlagImages[selected.code]} alt={`${selected.name} ${t('flag')}`} width={28} height={21} /> : <span className="language">—</span>}
  </button>
  <Dialog open={open} onOpenChange={setOpen}><DialogContent className="information-dialog country-dialog">
   <DialogTitle>{t('Choose your country')}</DialogTitle>
   <DialogDescription>{t('Choose from all countries and territories. This selection does not confirm shipping availability or change the website language.')}</DialogDescription>
   <p className="showcase-note">{selected ? `${t(manualCountry ? 'Selected country' : 'Detected country')}: ${selected.name}` : t('Your country could not be detected. Please choose it below.')}</p>
   <Input aria-label={t('Search countries')} placeholder={t('Search country or country code')} value={query} onChange={event => setQuery(event.target.value)} />
   <p className="showcase-note" role="status">{results.length} {t('countries and territories')}</p>
   <div className="country-list" role="group" aria-label={t('Countries and territories')}>
    {results.map(country => <button key={country.code} className={`country-option${selected?.code === country.code ? ' selected' : ''}`} aria-label={country.name} aria-pressed={selected?.code === country.code} onClick={() => { setManualCountry(country); setOpen(false); }}>
     <img className="country-flag" src={countryFlagImages[country.code]} alt={`${country.name} flag`} width={28} height={21} loading="lazy" /><span>{country.name}</span><span className="country-code">{country.code}</span>{selected?.code === country.code && <Check size={16} aria-hidden="true" />}
    </button>)}
    {results.length === 0 && <p className="showcase-note">{t('No countries found. Try another name or a two-letter country code.')}</p>}
   </div>
  </DialogContent></Dialog>
 </>;
}
import type { FormEvent } from 'react';
import { Arrow } from '@/components/arrow';
import photo from '@/assets/fuse-hoodies.webp';
import { contact, socials } from '@/lib/site-info';
import { contactMailto } from '@/lib/contact';
import { useStore } from '@/lib/store';

const dial = (number: string) => number.replace(/[^+\d]/g, '');

export function ContactDetails() {
 const { t } = useStore();
 const details = [
  ['Business name', contact.businessName, ''],
  ['Email', contact.email, `mailto:${contact.email}`],
  ['Phone', contact.phone, `tel:${dial(contact.phone)}`],
  ['WhatsApp', contact.whatsapp, `https://wa.me/${dial(contact.whatsapp).slice(1)}`],
  ...socials.map(({ name, handle, url }) => [name, handle, url]),
  ['Address', contact.address, ''],
 ].filter(([, value]) => value);
 function send(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  window.location.href = contactMailto(contact.email, String(data.get('name')), String(data.get('message')));
 }

 return <div className="contact-page">
  <div className="section-heading">
   <span className="eyebrow">{t('CONTACT US')}</span>
   <h1>{t('QUESTIONS ABOUT FUSE?')}<br />{t('TALK TO US.')}</h1>
  </div>
  {details.length
   ? <ul className="contact-tiles">{details.map(([label = '', value, href]) => {
      const content = <><span className="eyebrow">{t(label)}</span><strong>{value}</strong></>;
      return <li key={label}>{href ? <a className="contact-tile" href={href} {...(href.startsWith('https:') && { target: '_blank', rel: 'noopener noreferrer' })}>{content}<Arrow small /></a> : <div className="contact-tile">{content}</div>}</li>;
     })}</ul>
   : <p>{t('Official contact details have not been published yet.')}</p>}
  {contact.email && <section className="contact-panel">
   <img src={photo} alt="" />
   <form className="contact-form" onSubmit={send}>
    <h2>{t('Send us a message')}</h2>
    <label>{t('Your name')}<input name="name" autoComplete="name" required maxLength={80} /></label>
    <label>{t('Your message')}<textarea name="message" required maxLength={1500} rows={5} /></label>
    <button type="submit" className="shop-button">{t('SEND MESSAGE')}<Arrow small /></button>
    <p className="showcase-note">{t('This opens your email app with the message ready to send.')}</p>
   </form>
  </section>}
 </div>;
}

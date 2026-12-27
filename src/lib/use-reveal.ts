import { useEffect } from 'react';

const targets = '.section-heading, .category-card, .product-card, .summer-card, .philosophy-image, .campaign, .contact-tile, .contact-panel, .footer-main';

/** Lets blocks below the screen rise into view as the visitor scrolls to them. */
export function useReveal() {
 useEffect(() => {
  if (!window.IntersectionObserver || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
   const element = entry.target as HTMLElement;
   element.style.animationDelay = `${Math.min(index, 3) * 90}ms`;
   element.classList.add('is-visible');
   element.addEventListener('animationend', () => { element.classList.remove('reveal', 'is-visible'); element.style.animationDelay = ''; }, { once: true });
   observer.unobserve(element);
  }), { threshold: 0.12 });
  const hidden = [...document.querySelectorAll(targets)].filter(element => element.getBoundingClientRect().top > window.innerHeight);
  hidden.forEach(element => { element.classList.add('reveal'); observer.observe(element); });
  return () => { observer.disconnect(); hidden.forEach(element => element.classList.remove('reveal', 'is-visible')); };
 }, []);
}

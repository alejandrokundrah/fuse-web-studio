import { useEffect } from 'react';

const targets = '.section-heading, .category-card, .product-card, .summer-card, .philosophy-image, .campaign, .contact-tile, .contact-panel, .footer-main > *';

/** Animates blocks as the visitor scrolls to them, including ones added later by filtering. */
export function useReveal() {
 useEffect(() => {
  if (!window.IntersectionObserver || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new Set<Element>();
  const observer = new IntersectionObserver(entries => entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
   const element = entry.target as HTMLElement;
   element.style.animationDelay = `${Math.min(index, 3) * 120}ms`;
   element.classList.add('is-visible');
   const done = (event: AnimationEvent) => {
    if (event.target !== element) return;
    element.classList.remove('reveal', 'is-visible');
    element.style.animationDelay = '';
    element.removeEventListener('animationend', done);
   };
   element.addEventListener('animationend', done);
   observer.unobserve(element);
  }), { threshold: 0.12 });
  const hide = (element: Element) => { seen.add(element); element.classList.add('reveal'); observer.observe(element); };
  // On first load, leave what is already on screen alone so it does not flash.
  document.querySelectorAll(targets).forEach(element => { if (element.getBoundingClientRect().top > window.innerHeight) hide(element); });
  const added = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
   if (!(node instanceof Element)) return;
   if (node.matches(targets)) hide(node);
   node.querySelectorAll(targets).forEach(hide);
  })));
  const main = document.querySelector('main');
  if (main) added.observe(main, { childList: true, subtree: true });
  return () => { added.disconnect(); observer.disconnect(); seen.forEach(element => element.classList.remove('reveal', 'is-visible')); };
 }, []);
}

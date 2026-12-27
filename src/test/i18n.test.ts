import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { es, fr } from '@/lib/i18n';

describe.each([['French', fr], ['Spanish', es]])('%s translation', (_, dictionary) => {
 it('covers every fixed text the pages translate', () => {
  const files = ['src/components/shell.tsx', 'src/components/country-selector.tsx', 'src/routes/index.tsx', 'src/routes/products.$slug.tsx', 'src/routes/info.$page.tsx', 'src/components/contact-details.tsx', 'src/components/swipe-button.tsx'];
  const texts = files.flatMap(file => [...readFileSync(file, 'utf8').matchAll(/\bt\('([^']+)'\)/g)].map(match => match[1]!));
  expect(texts.filter(text => !dictionary[text])).toEqual([]);
 });
});

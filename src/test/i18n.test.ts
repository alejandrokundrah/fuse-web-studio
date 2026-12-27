import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { fr } from '@/lib/i18n';

describe('French translation', () => {
 it('covers every fixed text the pages translate', () => {
  const files = ['src/components/shell.tsx', 'src/components/country-selector.tsx', 'src/routes/index.tsx', 'src/routes/products.$slug.tsx', 'src/routes/info.$page.tsx'];
  const texts = files.flatMap(file => [...readFileSync(file, 'utf8').matchAll(/\bt\('([^']+)'\)/g)].map(match => match[1]!));
  expect(texts.filter(text => !fr[text])).toEqual([]);
 });
});

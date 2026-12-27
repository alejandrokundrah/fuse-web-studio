import { describe, expect, it } from 'vitest';
import { contactMailto } from '@/lib/contact';

describe('contact form', () => {
 it('keeps special characters inside the subject and body', () => {
  const url = new URL(contactMailto('shop@example.com', ' Awa & Co ', 'Size M? #2'));
  expect(url.pathname).toBe('shop@example.com');
  expect(url.searchParams.get('subject')).toBe('FUSE — Awa & Co');
  expect(url.searchParams.get('body')).toBe('Size M? #2\n\nAwa & Co');
 });
});

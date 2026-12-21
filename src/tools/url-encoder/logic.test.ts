import { describe, expect, it } from 'vitest';
import { decodeUrl, encodeUrl } from './logic';

describe('encodeUrl', () => {
  it('encodes reserved characters and spaces', () => {
    expect(encodeUrl('a b&c=d/é?')).toEqual({ ok: true, output: 'a%20b%26c%3Dd%2F%C3%A9%3F' });
  });

  it('encodes emoji as UTF-8', () => {
    expect(encodeUrl('🙂')).toEqual({ ok: true, output: '%F0%9F%99%82' });
  });

  it('uses + for spaces in form mode', () => {
    expect(encodeUrl('a b', { formEncoding: true })).toEqual({ ok: true, output: 'a+b' });
  });

  it('keeps a literal plus encoded in form mode', () => {
    expect(encodeUrl('a+b c', { formEncoding: true })).toEqual({ ok: true, output: 'a%2Bb+c' });
  });

  it('returns an empty string for empty input', () => {
    expect(encodeUrl('')).toEqual({ ok: true, output: '' });
  });

  it('fails gracefully on a lone surrogate', () => {
    const result = encodeUrl('\uD800');
    expect(result.ok).toBe(false);
  });
});

describe('decodeUrl', () => {
  it('decodes percent-encoded text', () => {
    expect(decodeUrl('a%20b%26c%3Dd%2F%C3%A9%3F')).toEqual({ ok: true, output: 'a b&c=d/é?' });
  });

  it('leaves + alone by default and converts it in form mode', () => {
    expect(decodeUrl('a+b')).toEqual({ ok: true, output: 'a+b' });
    expect(decodeUrl('a+b', { formEncoding: true })).toEqual({ ok: true, output: 'a b' });
    expect(decodeUrl('a%2Bb', { formEncoding: true })).toEqual({ ok: true, output: 'a+b' });
  });

  it('fails gracefully on a dangling percent sign', () => {
    expect(decodeUrl('100%').ok).toBe(false);
    expect(decodeUrl('%ZZ').ok).toBe(false);
  });

  it('fails gracefully on invalid UTF-8 sequences', () => {
    expect(decodeUrl('%E0%A4%A').ok).toBe(false);
    expect(decodeUrl('%C0%AF').ok).toBe(false);
  });

  it('round-trips arbitrary text', () => {
    const text = 'Hello, wörld! 你好 🙂 /path?x=1&y=2#frag';
    const encoded = encodeUrl(text);
    expect(encoded.ok).toBe(true);
    if (encoded.ok) expect(decodeUrl(encoded.output)).toEqual({ ok: true, output: text });
  });
});

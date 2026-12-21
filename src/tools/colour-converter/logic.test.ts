import { describe, expect, it } from 'vitest';
import {
  formatHsl,
  formatRgb,
  hslToRgb,
  parseHex,
  parseHsl,
  parseRgb,
  readableTextColour,
  rgbToHex,
  rgbToHsl,
} from './logic';

describe('parseHex', () => {
  it('parses 6-digit values with or without #', () => {
    expect(parseHex('#ff8000')).toEqual({ r: 255, g: 128, b: 0 });
    expect(parseHex('FF8000')).toEqual({ r: 255, g: 128, b: 0 });
  });

  it('expands 3-digit shorthand', () => {
    expect(parseHex('#f80')).toEqual({ r: 255, g: 136, b: 0 });
  });

  it('trims whitespace', () => {
    expect(parseHex('  #000  ')).toEqual({ r: 0, g: 0, b: 0 });
  });

  it('rejects invalid values', () => {
    for (const bad of ['', '#', '#ff', '#ffff', '#fffff', '#gggggg', '##fff', 'red', '#ff800000']) {
      expect(parseHex(bad)).toBeNull();
    }
  });
});

describe('parseRgb', () => {
  it('parses function and bare syntax', () => {
    expect(parseRgb('rgb(255, 128, 0)')).toEqual({ r: 255, g: 128, b: 0 });
    expect(parseRgb('255,128,0')).toEqual({ r: 255, g: 128, b: 0 });
    expect(parseRgb('255 128 0')).toEqual({ r: 255, g: 128, b: 0 });
    expect(parseRgb('RGB(1 2 3)')).toEqual({ r: 1, g: 2, b: 3 });
  });

  it('rounds decimals', () => {
    expect(parseRgb('0.4, 127.5, 254.6')).toEqual({ r: 0, g: 128, b: 255 });
  });

  it('rejects out-of-range, wrong count and junk', () => {
    for (const bad of ['256, 0, 0', '-1, 0, 0', '1, 2', '1, 2, 3, 4', 'a, b, c', '', 'rgb(1,2,3']) {
      expect(parseRgb(bad)).toBeNull();
    }
  });
});

describe('parseHsl', () => {
  it('parses function and bare syntax, with or without units', () => {
    expect(parseHsl('hsl(120, 100%, 50%)')).toEqual({ h: 120, s: 100, l: 50 });
    expect(parseHsl('120 100 50')).toEqual({ h: 120, s: 100, l: 50 });
    expect(parseHsl('120deg, 100%, 50%')).toEqual({ h: 120, s: 100, l: 50 });
  });

  it('wraps 360 to 0', () => {
    expect(parseHsl('360, 50%, 50%')).toEqual({ h: 0, s: 50, l: 50 });
  });

  it('rejects out-of-range and malformed input', () => {
    for (const bad of ['361, 50%, 50%', '0, 101%, 50%', '0, 50%, -1%', '0, 50%', 'x, y, z', '']) {
      expect(parseHsl(bad)).toBeNull();
    }
  });
});

describe('conversions', () => {
  it('rgbToHex pads and lowercases', () => {
    expect(rgbToHex({ r: 0, g: 0, b: 0 })).toBe('#000000');
    expect(rgbToHex({ r: 255, g: 128, b: 10 })).toBe('#ff800a');
  });

  it.each([
    [
      { r: 0, g: 0, b: 0 },
      { h: 0, s: 0, l: 0 },
    ],
    [
      { r: 255, g: 255, b: 255 },
      { h: 0, s: 0, l: 100 },
    ],
    [
      { r: 255, g: 0, b: 0 },
      { h: 0, s: 100, l: 50 },
    ],
    [
      { r: 0, g: 255, b: 0 },
      { h: 120, s: 100, l: 50 },
    ],
    [
      { r: 0, g: 0, b: 255 },
      { h: 240, s: 100, l: 50 },
    ],
    [
      { r: 128, g: 128, b: 128 },
      { h: 0, s: 0, l: 50 },
    ],
    [
      { r: 255, g: 128, b: 0 },
      { h: 30, s: 100, l: 50 },
    ],
  ])('rgbToHsl %j -> %j', (rgb, hsl) => {
    expect(rgbToHsl(rgb)).toEqual(hsl);
  });

  it.each([
    [
      { h: 0, s: 100, l: 50 },
      { r: 255, g: 0, b: 0 },
    ],
    [
      { h: 120, s: 100, l: 50 },
      { r: 0, g: 255, b: 0 },
    ],
    [
      { h: 240, s: 100, l: 50 },
      { r: 0, g: 0, b: 255 },
    ],
    [
      { h: 60, s: 100, l: 50 },
      { r: 255, g: 255, b: 0 },
    ],
    [
      { h: 180, s: 100, l: 50 },
      { r: 0, g: 255, b: 255 },
    ],
    [
      { h: 300, s: 100, l: 50 },
      { r: 255, g: 0, b: 255 },
    ],
    [
      { h: 0, s: 0, l: 100 },
      { r: 255, g: 255, b: 255 },
    ],
    [
      { h: 0, s: 0, l: 0 },
      { r: 0, g: 0, b: 0 },
    ],
  ])('hslToRgb %j -> %j', (hsl, rgb) => {
    expect(hslToRgb(hsl)).toEqual(rgb);
  });

  it('round-trips RGB -> HSL -> RGB within rounding error', () => {
    for (const rgb of [
      { r: 12, g: 200, b: 99 },
      { r: 250, g: 3, b: 77 },
      { r: 101, g: 102, b: 103 },
    ]) {
      const back = hslToRgb(rgbToHsl(rgb));
      expect(Math.abs(back.r - rgb.r)).toBeLessThanOrEqual(3);
      expect(Math.abs(back.g - rgb.g)).toBeLessThanOrEqual(3);
      expect(Math.abs(back.b - rgb.b)).toBeLessThanOrEqual(3);
    }
  });
});

describe('formatting and contrast', () => {
  it('formats CSS strings', () => {
    expect(formatRgb({ r: 1, g: 2, b: 3 })).toBe('rgb(1, 2, 3)');
    expect(formatHsl({ h: 10, s: 20, l: 30 })).toBe('hsl(10, 20%, 30%)');
  });

  it('chooses readable text colour', () => {
    expect(readableTextColour({ r: 255, g: 255, b: 255 })).toBe('#000000');
    expect(readableTextColour({ r: 0, g: 0, b: 0 })).toBe('#ffffff');
    expect(readableTextColour({ r: 255, g: 255, b: 0 })).toBe('#000000');
    expect(readableTextColour({ r: 0, g: 0, b: 128 })).toBe('#ffffff');
  });
});

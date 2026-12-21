export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export interface Hsl {
  h: number;
  s: number;
  l: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Parse "#abc", "abc", "#aabbcc" or "aabbcc". */
export function parseHex(input: string): Rgb | null {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(input.trim());
  if (!match) return null;
  let hex = match[1];
  if (hex.length === 3) {
    hex = Array.from(hex)
      .map((digit) => digit + digit)
      .join('');
  }
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}

/** Split "rgb(1, 2, 3)", "1, 2, 3" or "1 2 3" into numeric parts, or null when malformed. */
function parseTriplet(input: string, fn: 'rgb' | 'hsl'): number[] | null {
  let body = input.trim();
  const wrapped = new RegExp(`^${fn}a?\\((.*)\\)$`, 'i').exec(body);
  if (wrapped) body = wrapped[1];
  const parts = body
    .split(/[\s,]+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length !== 3) return null;
  const numbers: number[] = [];
  for (const part of parts) {
    const cleaned = part.replace(/%$/, '').replace(/deg$/i, '');
    if (!/^-?\d*\.?\d+$/.test(cleaned)) return null;
    numbers.push(Number(cleaned));
  }
  return numbers;
}

export function parseRgb(input: string): Rgb | null {
  const parts = parseTriplet(input, 'rgb');
  if (!parts) return null;
  const [r, g, b] = parts;
  if ([r, g, b].some((value) => value < 0 || value > 255)) return null;
  return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
}

export function parseHsl(input: string): Hsl | null {
  const parts = parseTriplet(input, 'hsl');
  if (!parts) return null;
  const [h, s, l] = parts;
  if (h < 0 || h > 360 || s < 0 || s > 100 || l < 0 || l > 100) return null;
  return { h: Math.round(h) % 360, s: Math.round(s), l: Math.round(l) };
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const part = (value: number) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0');
  return `#${part(r)}${part(g)}${part(b)}`;
}

export function rgbToHsl({ r, g, b }: Rgb): Hsl {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === red) h = ((green - blue) / delta) % 6;
    else if (max === green) h = (blue - red) / delta + 2;
    else h = (red - green) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }

  return { h: Math.round(h) % 360, s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToRgb({ h, s, l }: Hsl): Rgb {
  const sat = s / 100;
  const light = l / 100;
  const chroma = (1 - Math.abs(2 * light - 1)) * sat;
  const segment = (((h % 360) + 360) % 360) / 60;
  const x = chroma * (1 - Math.abs((segment % 2) - 1));
  const m = light - chroma / 2;

  const [red, green, blue]: [number, number, number] =
    segment < 1
      ? [chroma, x, 0]
      : segment < 2
        ? [x, chroma, 0]
        : segment < 3
          ? [0, chroma, x]
          : segment < 4
            ? [0, x, chroma]
            : segment < 5
              ? [x, 0, chroma]
              : [chroma, 0, x];

  return {
    r: Math.round((red + m) * 255),
    g: Math.round((green + m) * 255),
    b: Math.round((blue + m) * 255),
  };
}

export const formatRgb = ({ r, g, b }: Rgb) => `rgb(${r}, ${g}, ${b})`;

export const formatHsl = ({ h, s, l }: Hsl) => `hsl(${h}, ${s}%, ${l}%)`;

/** Black or white, whichever is more readable on top of the given colour (WCAG relative luminance). */
export function readableTextColour({ r, g, b }: Rgb): '#000000' | '#ffffff' {
  const channel = (value: number) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  // Contrast with white is 1.05 / (L + 0.05); with black it is (L + 0.05) / 0.05.
  return luminance > 0.179 ? '#000000' : '#ffffff';
}

import { useId, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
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
  type Rgb,
} from './logic';

type Format = 'hex' | 'rgb' | 'hsl';

const FORMATS: {
  id: Format;
  label: string;
  placeholder: string;
  hint: string;
  parse: (value: string) => Rgb | null;
}[] = [
  {
    id: 'hex',
    label: 'HEX',
    placeholder: '#2563eb',
    hint: 'Use 3 or 6 hex digits, e.g. #f80 or #ff8800.',
    parse: parseHex,
  },
  {
    id: 'rgb',
    label: 'RGB',
    placeholder: 'rgb(37, 99, 235)',
    hint: 'Use three numbers from 0 to 255, e.g. rgb(255, 136, 0).',
    parse: parseRgb,
  },
  {
    id: 'hsl',
    label: 'HSL',
    placeholder: 'hsl(221, 83%, 53%)',
    hint: 'Hue 0–360, saturation and lightness 0–100, e.g. hsl(32, 100%, 50%).',
    parse: (value) => {
      const hsl = parseHsl(value);
      return hsl ? hslToRgb(hsl) : null;
    },
  },
];

const draftsFrom = (rgb: Rgb): Record<Format, string> => ({
  hex: rgbToHex(rgb),
  rgb: formatRgb(rgb),
  hsl: formatHsl(rgbToHsl(rgb)),
});

const INITIAL: Rgb = { r: 37, g: 99, b: 235 };

export default function ColourConverter() {
  const pickerId = useId();
  const baseId = useId();
  const [rgb, setRgb] = useState<Rgb>(INITIAL);
  const [drafts, setDrafts] = useState<Record<Format, string>>(() => draftsFrom(INITIAL));
  const [errors, setErrors] = useState<Partial<Record<Format, string>>>({});

  function handleChange(format: Format, value: string) {
    const parsed = FORMATS.find((item) => item.id === format)?.parse(value) ?? null;
    if (parsed) {
      setRgb(parsed);
      // Update the other fields, but leave what the person is typing untouched.
      setDrafts({ ...draftsFrom(parsed), [format]: value });
      setErrors({});
    } else {
      setDrafts((current) => ({ ...current, [format]: value }));
      setErrors((current) => ({
        ...current,
        [format]:
          value.trim() === ''
            ? 'Enter a colour value.'
            : `Not a valid ${format.toUpperCase()} colour.`,
      }));
    }
  }

  function handlePicker(value: string) {
    const parsed = parseHex(value);
    if (!parsed) return;
    setRgb(parsed);
    setDrafts(draftsFrom(parsed));
    setErrors({});
  }

  const hex = rgbToHex(rgb);

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,260px)_1fr]">
      <div className="space-y-3">
        <div
          role="img"
          aria-label={`Colour preview: ${hex}`}
          className="flex h-40 items-end rounded-lg border border-zinc-400 p-3 font-mono text-sm dark:border-zinc-600"
          style={{ backgroundColor: hex, color: readableTextColour(rgb) }}
        >
          {hex}
        </div>
        <div>
          <label htmlFor={pickerId} className="label">
            Colour picker
          </label>
          <input
            id={pickerId}
            type="color"
            value={hex}
            onChange={(event) => handlePicker(event.target.value)}
            className="h-10 w-full cursor-pointer rounded-md border border-zinc-500 bg-transparent p-1"
          />
        </div>
      </div>

      <div className="space-y-4">
        {FORMATS.map((format) => {
          const inputId = `${baseId}-${format.id}`;
          const hintId = `${inputId}-hint`;
          const error = errors[format.id];
          return (
            <div key={format.id}>
              <label htmlFor={inputId} className="label">
                {format.label}
              </label>
              <div className="flex gap-2">
                <input
                  id={inputId}
                  type="text"
                  className={`field field-mono ${error ? 'field-invalid' : ''}`}
                  value={drafts[format.id]}
                  onChange={(event) => handleChange(format.id, event.target.value)}
                  placeholder={format.placeholder}
                  spellCheck={false}
                  autoComplete="off"
                  aria-invalid={Boolean(error)}
                  aria-describedby={hintId}
                />
                <CopyButton
                  text={drafts[format.id]}
                  label={`Copy ${format.label} value`}
                  disabled={Boolean(error)}
                />
              </div>
              <p
                id={hintId}
                role={error ? 'alert' : undefined}
                className={`mt-1 text-sm ${error ? 'error-text' : 'muted'}`}
              >
                {error ? `${error} ${format.hint}` : format.hint}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

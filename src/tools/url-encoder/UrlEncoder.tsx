import { ArrowLeftRight } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { decodeUrl, encodeUrl } from './logic';

type Mode = 'encode' | 'decode';

export default function UrlEncoder() {
  const ids = { input: useId(), output: useId(), error: useId() };
  const [mode, setMode] = useState<Mode>('encode');
  const [formEncoding, setFormEncoding] = useState(false);
  const [input, setInput] = useState('');

  const result = useMemo(
    () =>
      mode === 'encode' ? encodeUrl(input, { formEncoding }) : decodeUrl(input, { formEncoding }),
    [mode, input, formEncoding],
  );
  const output = result.ok ? result.output : '';
  const error = !result.ok && input !== '' ? result.error : null;

  function swap() {
    if (!result.ok) return;
    setInput(result.output);
    setMode(mode === 'encode' ? 'decode' : 'encode');
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <fieldset className="flex items-center gap-4">
          <legend className="sr-only">Mode</legend>
          {(['encode', 'decode'] as const).map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm font-medium"
            >
              <input
                type="radio"
                name="url-mode"
                value={value}
                checked={mode === value}
                onChange={() => setMode(value)}
                className="h-4 w-4 accent-blue-700"
              />
              {value === 'encode' ? 'Encode' : 'Decode'}
            </label>
          ))}
        </fieldset>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={formEncoding}
            onChange={(event) => setFormEncoding(event.target.checked)}
            className="h-4 w-4 accent-blue-700"
          />
          Form encoding (space ↔ +)
        </label>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={swap}
            disabled={!result.ok || output === ''}
          >
            <ArrowLeftRight size={16} aria-hidden="true" />
            Use output as input
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setInput('')}>
            Clear
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor={ids.input} className="label">
            {mode === 'encode' ? 'Text to encode' : 'Text to decode'}
          </label>
          <textarea
            id={ids.input}
            className={`field field-mono h-48 resize-y ${error ? 'field-invalid' : ''}`}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={error !== null}
            aria-describedby={error ? ids.error : undefined}
            placeholder={mode === 'encode' ? 'hello world & more' : 'hello%20world%20%26%20more'}
          />
          {error && (
            <p id={ids.error} role="alert" className="error-text mt-2 text-sm">
              {error}
            </p>
          )}
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor={ids.output} className="label !mb-0">
              Result
            </label>
            <CopyButton text={output} label="Copy result" />
          </div>
          <textarea
            id={ids.output}
            className="field field-mono h-48 resize-y"
            value={output}
            readOnly
            spellCheck={false}
            placeholder="Result appears here"
          />
        </div>
      </div>
      <p className="muted text-sm">
        Uses <code className="font-mono">encodeURIComponent</code> semantics, so reserved characters
        such as <code className="font-mono">/ ? &amp; =</code> are encoded. Paste a full URL only if
        you want it fully escaped.
      </p>
    </div>
  );
}

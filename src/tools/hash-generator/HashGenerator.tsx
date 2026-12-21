import { Info } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { HASH_ALGORITHMS, hashAll, isWebCryptoAvailable, type HashAlgorithm } from './logic';

type Hashes = Record<HashAlgorithm, string>;

const EMPTY: Hashes = { 'SHA-256': '', 'SHA-384': '', 'SHA-512': '' };

export default function HashGenerator() {
  const inputId = useId();
  const baseId = useId();
  const [input, setInput] = useState('');
  const [uppercase, setUppercase] = useState(false);
  const [hashes, setHashes] = useState<Hashes>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const available = isWebCryptoAvailable();

  useEffect(() => {
    if (!available) return;
    let cancelled = false;
    hashAll(input, uppercase)
      .then((result) => {
        if (cancelled) return;
        setHashes(result);
        setError(null);
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setError(reason instanceof Error ? reason.message : 'Hashing failed.');
      });
    return () => {
      cancelled = true;
    };
  }, [input, uppercase, available]);

  return (
    <div className="space-y-4">
      <aside className="card flex gap-3 p-4 text-sm" aria-label="Hashing is not encryption">
        <Info
          size={18}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
        />
        <p>
          <strong>Hashing is not encryption.</strong> A hash is a one-way fingerprint: you cannot
          get the original text back from it, and there is no key. Use hashes to check integrity,
          not to hide data. Plain SHA-2 hashes are also unsuitable for storing passwords; use a slow
          password hashing function such as Argon2, scrypt or bcrypt.
        </p>
      </aside>

      {!available && (
        <p role="alert" className="error-text text-sm">
          The Web Crypto API is not available. Use a modern browser and open this page over HTTPS or
          on localhost.
        </p>
      )}
      {error && (
        <p role="alert" className="error-text text-sm">
          {error}
        </p>
      )}

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor={inputId} className="label !mb-0">
            Text to hash
          </label>
          <button type="button" className="btn btn-secondary" onClick={() => setInput('')}>
            Clear
          </button>
        </div>
        <textarea
          id={inputId}
          className="field field-mono h-36 resize-y"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          spellCheck={false}
          autoComplete="off"
          placeholder="Type or paste text. It is hashed as UTF-8 and never leaves your browser."
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={uppercase}
          onChange={(event) => setUppercase(event.target.checked)}
          className="h-4 w-4 accent-blue-700"
        />
        Uppercase hex output
      </label>

      <div className="space-y-4">
        {HASH_ALGORITHMS.map((algorithm) => {
          const id = `${baseId}-${algorithm}`;
          return (
            <div key={algorithm}>
              <label htmlFor={id} className="label">
                {algorithm}
              </label>
              <div className="flex gap-2">
                <input
                  id={id}
                  type="text"
                  readOnly
                  className="field field-mono"
                  value={hashes[algorithm]}
                  placeholder="Hash appears here"
                />
                <CopyButton text={hashes[algorithm]} label={`Copy ${algorithm} hash`} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="muted text-sm">
        Computed with the browser&apos;s built-in Web Crypto API. An empty input produces the hash
        of the empty string.
      </p>
    </div>
  );
}

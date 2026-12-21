import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { copyToClipboard } from '@/lib/clipboard';

interface CopyButtonProps {
  text: string;
  /** Accessible name that says what is copied, e.g. "Copy RGB value". */
  label: string;
  disabled?: boolean;
  className?: string;
}

type Status = 'idle' | 'copied' | 'failed';

export function CopyButton({ text, label, disabled, className = '' }: CopyButtonProps) {
  const [status, setStatus] = useState<Status>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleClick() {
    const ok = await copyToClipboard(text);
    setStatus(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 1800);
  }

  return (
    <>
      <button
        type="button"
        className={`btn btn-secondary ${className}`}
        onClick={handleClick}
        disabled={disabled || text === ''}
        aria-label={label}
      >
        {status === 'copied' ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
        <span aria-hidden="true">{status === 'copied' ? 'Copied' : 'Copy'}</span>
      </button>
      <span role="status" className="sr-only">
        {status === 'copied' ? 'Copied to clipboard' : status === 'failed' ? 'Copy failed' : ''}
      </span>
    </>
  );
}

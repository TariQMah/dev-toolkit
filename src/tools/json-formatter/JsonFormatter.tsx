import { useId, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import {
  formatErrorLocation,
  formatJson,
  minifyJson,
  validateJson,
  type JsonIndent,
  type JsonResult,
} from './logic';

type Message = { kind: 'success' | 'error'; text: string } | null;

const INDENT_OPTIONS: { value: string; label: string }[] = [
  { value: '2', label: '2 spaces' },
  { value: '4', label: '4 spaces' },
  { value: 'tab', label: 'Tab' },
];

export default function JsonFormatter() {
  const ids = { input: useId(), output: useId(), indent: useId(), error: useId() };
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<JsonIndent>(2);
  const [message, setMessage] = useState<Message>(null);

  function run(result: JsonResult, successText: string, keepOutput = false) {
    if (result.ok) {
      if (!keepOutput) setOutput(result.output);
      setMessage({ kind: 'success', text: successText });
    } else {
      setOutput('');
      setMessage({ kind: 'error', text: formatErrorLocation(result.error) });
    }
  }

  function clearAll() {
    setInput('');
    setOutput('');
    setMessage(null);
  }

  const hasError = message?.kind === 'error';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => run(formatJson(input, indent), 'Formatted.')}
        >
          Format
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => run(minifyJson(input), 'Minified.')}
        >
          Minify
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => run(validateJson(input), 'Valid JSON.', true)}
        >
          Validate
        </button>
        <button type="button" className="btn btn-secondary" onClick={clearAll}>
          Clear
        </button>
        <div className="ml-auto">
          <label htmlFor={ids.indent} className="label">
            Indentation
          </label>
          <select
            id={ids.indent}
            className="field !w-auto"
            value={String(indent)}
            onChange={(event) =>
              setIndent(
                event.target.value === 'tab' ? 'tab' : (Number(event.target.value) as 2 | 4),
              )
            }
          >
            {INDENT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div aria-live="polite" className="min-h-6 text-sm">
        {message?.kind === 'success' && (
          <p className="text-green-800 dark:text-green-400">✓ {message.text}</p>
        )}
      </div>
      {hasError && (
        <p id={ids.error} role="alert" className="error-text -mt-3 text-sm">
          <strong>Invalid JSON:</strong> {message.text}
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor={ids.input} className="label">
            Input
          </label>
          <textarea
            id={ids.input}
            className={`field field-mono h-80 resize-y ${hasError ? 'field-invalid' : ''}`}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            autoComplete="off"
            placeholder='{"paste":"your JSON here"}'
            aria-invalid={hasError}
            aria-describedby={hasError ? ids.error : undefined}
          />
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor={ids.output} className="label !mb-0">
              Output
            </label>
            <CopyButton text={output} label="Copy JSON output" />
          </div>
          <textarea
            id={ids.output}
            className="field field-mono h-80 resize-y"
            value={output}
            readOnly
            spellCheck={false}
            placeholder="Result appears here"
          />
        </div>
      </div>
    </div>
  );
}

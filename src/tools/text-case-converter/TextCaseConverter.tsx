import { useId, useMemo, useState } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { CASE_OPTIONS, type CaseId } from './logic';

export default function TextCaseConverter() {
  const ids = { input: useId(), output: useId() };
  const [input, setInput] = useState('');
  const [caseId, setCaseId] = useState<CaseId>('upper');

  const selected = CASE_OPTIONS.find((option) => option.id === caseId) ?? CASE_OPTIONS[0];
  const output = useMemo(() => selected.convert(input), [selected, input]);

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="label">Convert to</legend>
        <div className="flex flex-wrap gap-2">
          {CASE_OPTIONS.map((option) => (
            <label
              key={option.id}
              className={`btn cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-600 ${
                caseId === option.id ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              <input
                type="radio"
                name="text-case"
                value={option.id}
                checked={caseId === option.id}
                onChange={() => setCaseId(option.id)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor={ids.input} className="label !mb-0">
              Input
            </label>
            <button type="button" className="btn btn-secondary" onClick={() => setInput('')}>
              Clear
            </button>
          </div>
          <textarea
            id={ids.input}
            className="field h-48 resize-y"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            placeholder="Type or paste text"
          />
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor={ids.output} className="label !mb-0">
              Result ({selected.label})
            </label>
            <CopyButton text={output} label="Copy result" />
          </div>
          <textarea
            id={ids.output}
            className="field h-48 resize-y"
            value={output}
            readOnly
            spellCheck={false}
            placeholder="Result appears here"
          />
        </div>
      </div>
      <p className="muted text-sm">
        camelCase, snake_case and kebab-case are applied to each line separately, so you can convert
        a list of names at once.
      </p>
    </div>
  );
}

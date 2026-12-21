import { Search } from 'lucide-react';
import { useId, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getCategory, searchTools, TOOL_CATEGORIES } from '@/registry';
import type { ToolCategoryId } from '@/types/tool';
import { ToolCard } from './ToolCard';

interface ToolDirectoryProps {
  /** Keep the query and category in the URL (?q=...&category=...) so results can be shared. */
  syncUrl?: boolean;
}

export function ToolDirectory({ syncUrl = false }: ToolDirectoryProps) {
  const searchId = useId();
  const [params, setParams] = useSearchParams();
  const [localQuery, setLocalQuery] = useState('');
  const [localCategory, setLocalCategory] = useState<ToolCategoryId | null>(null);

  const query = syncUrl ? (params.get('q') ?? '') : localQuery;
  const category = syncUrl ? (getCategory(params.get('category'))?.id ?? null) : localCategory;

  function update(nextQuery: string, nextCategory: ToolCategoryId | null) {
    if (!syncUrl) {
      setLocalQuery(nextQuery);
      setLocalCategory(nextCategory);
      return;
    }
    const next = new URLSearchParams();
    if (nextQuery) next.set('q', nextQuery);
    if (nextCategory) next.set('category', nextCategory);
    setParams(next, { replace: true });
  }

  const results = searchTools(query, category);
  const activeCategory = getCategory(category);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={searchId} className="label">
            Search tools
          </label>
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500"
            />
            <input
              id={searchId}
              type="search"
              className="field pl-9"
              placeholder="Try “json”, “hash” or “colour”"
              value={query}
              onChange={(event) => update(event.target.value, category)}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>

      <div role="group" aria-label="Filter by category" className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className={`btn ${category === null ? 'btn-primary' : 'btn-secondary'}`}
          aria-pressed={category === null}
          onClick={() => update(query, null)}
        >
          All
        </button>
        {TOOL_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`btn ${category === item.id ? 'btn-primary' : 'btn-secondary'}`}
            aria-pressed={category === item.id}
            onClick={() => update(query, item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <p role="status" className="muted mt-4 text-sm">
        {results.length === 0
          ? 'No tools match your search.'
          : `${results.length} ${results.length === 1 ? 'tool' : 'tools'}${
              activeCategory ? ` in ${activeCategory.name}` : ''
            }`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tool) => (
            <li key={tool.slug}>
              <ToolCard tool={tool} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted mt-3 text-sm">
          Missing something? Check the{' '}
          <Link className="link" to="/contribute">
            planned tools
          </Link>{' '}
          and consider building it.
        </p>
      )}
    </div>
  );
}

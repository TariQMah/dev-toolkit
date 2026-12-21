import { Bug, Lock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { BUG_REPORT_URL } from '@/lib/config';
import { getCategory, getToolBySlug } from '@/registry';
import NotFoundPage from './NotFoundPage';

export default function ToolPage() {
  const { slug } = useParams();
  const tool = getToolBySlug(slug);

  usePageMeta({
    title: tool ? `${tool.name}: free online tool` : 'Tool not found',
    description: tool ? `${tool.description} Runs locally in your browser. No sign-up.` : undefined,
    path: `/tools/${slug ?? ''}`,
    noindex: !tool,
  });

  if (!tool) return <NotFoundPage />;

  const Icon = tool.icon;
  const Component = tool.component;
  const category = getCategory(tool.category);

  return (
    <article>
      <nav aria-label="Breadcrumb" className="muted mb-4 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link className="link" to="/tools">
              Tools
            </Link>
          </li>
          {category && (
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <Link className="link" to={`/tools?category=${category.id}`}>
                {category.name}
              </Link>
            </li>
          )}
        </ol>
      </nav>

      <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight">
        <Icon size={28} aria-hidden="true" className="text-blue-700 dark:text-blue-400" />
        {tool.name}
      </h1>
      <p className="muted mt-2 max-w-2xl">{tool.description}</p>
      <p className="muted mt-2 flex items-center gap-2 text-sm">
        <Lock size={14} aria-hidden="true" /> Runs entirely in your browser. Your input is never
        uploaded.
      </p>

      <section aria-label={`${tool.name} tool`} className="mt-8">
        <Component />
      </section>

      <p className="muted mt-10 flex items-center gap-2 text-sm">
        <Bug size={14} aria-hidden="true" />
        <span>
          Found a bug or have an idea?{' '}
          <a className="link" href={BUG_REPORT_URL} target="_blank" rel="noopener noreferrer">
            Open an issue<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </span>
      </p>
    </article>
  );
}

import { Link } from 'react-router-dom';
import { getCategory } from '@/registry';
import type { ToolDefinition } from '@/types/tool';

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = tool.icon;
  const category = getCategory(tool.category);

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="card group flex h-full flex-col gap-2 p-4 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600"
    >
      <span className="flex items-center gap-2">
        <Icon size={18} aria-hidden="true" className="text-blue-700 dark:text-blue-400" />
        <span className="font-semibold group-hover:underline">{tool.name}</span>
      </span>
      <span className="muted text-sm">{tool.description}</span>
      {category && <span className="muted mt-auto pt-1 text-xs">{category.name}</span>}
    </Link>
  );
}

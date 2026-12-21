import type { ToolCategoryId, ToolDefinition } from '@/types/tool';
import { TOOL_CATEGORIES } from './categories';
import { TOOLS } from './tools';

export { TOOL_CATEGORIES, TOOLS };

export function getToolBySlug(slug: string | undefined): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function getCategory(id: string | null | undefined) {
  return TOOL_CATEGORIES.find((category) => category.id === id);
}

export function getToolsByCategory(id: ToolCategoryId): ToolDefinition[] {
  return TOOLS.filter((tool) => tool.category === id);
}

export function getFeaturedTools(): ToolDefinition[] {
  return TOOLS.filter((tool) => tool.featured);
}

/**
 * Case-insensitive search. Every whitespace-separated term must match the tool's name,
 * description, keywords or category name. Optionally restricted to one category.
 */
export function searchTools(query: string, category?: ToolCategoryId | null): ToolDefinition[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return TOOLS.filter((tool) => {
    if (category && tool.category !== category) return false;
    if (terms.length === 0) return true;
    const categoryName = getCategory(tool.category)?.name ?? '';
    const haystack = [tool.name, tool.description, categoryName, ...tool.keywords]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

import type { LucideIcon } from 'lucide-react';
import type { ComponentType, LazyExoticComponent } from 'react';

export type ToolCategoryId = 'data-formats' | 'text' | 'design' | 'security';

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  description: string;
}

export interface ToolDefinition {
  /** URL segment: /tools/<slug>. Lowercase letters, digits and hyphens only. */
  slug: string;
  name: string;
  description: string;
  category: ToolCategoryId;
  icon: LucideIcon;
  /** Lazy-loaded so each tool is its own chunk. */
  component: LazyExoticComponent<ComponentType>;
  /** Extra search terms (synonyms, related formats). */
  keywords: readonly string[];
  featured?: boolean;
}

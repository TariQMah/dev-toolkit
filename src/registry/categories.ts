import type { ToolCategory } from '@/types/tool';

export const TOOL_CATEGORIES: readonly ToolCategory[] = [
  {
    id: 'data-formats',
    name: 'Data & formats',
    description: 'Format, validate and encode structured data.',
  },
  { id: 'text', name: 'Text', description: 'Transform and clean up text.' },
  { id: 'design', name: 'Design', description: 'Work with colours and visual values.' },
  { id: 'security', name: 'Security', description: 'Hashing and other security helpers.' },
];

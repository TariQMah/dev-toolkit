import { ToolDirectory } from '@/components/ToolDirectory';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function AllToolsPage() {
  usePageMeta({
    title: 'All developer tools',
    description:
      'Browse every DevToolkit utility. Search by name or filter by category. All tools run locally in your browser.',
    path: '/tools',
  });

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">All tools</h1>
      <p className="muted mt-2 mb-6 max-w-2xl">Search by name or keyword, or filter by category.</p>
      <ToolDirectory syncUrl />
    </div>
  );
}

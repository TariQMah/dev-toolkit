import { Link, useLocation } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function NotFoundPage() {
  const { pathname } = useLocation();
  usePageMeta({ title: 'Page not found', path: pathname, noindex: true });

  return (
    <div className="py-8">
      <p className="muted font-mono text-sm">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="muted mt-3 max-w-xl">
        We could not find that page. The link may be wrong, or the tool may not exist yet. Tools we
        would like to add are listed on the contribution page.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          Go to home
        </Link>
        <Link to="/tools" className="btn btn-secondary">
          Browse tools
        </Link>
        <Link to="/contribute" className="btn btn-secondary">
          Suggest a tool
        </Link>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import {
  CONTRIBUTING_URL,
  ISSUES_URL,
  MAINTAINER,
  MAINTAINER_URL,
  REPO_URL,
  SITE_NAME,
} from '@/lib/config';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 text-sm sm:grid-cols-3">
        <div>
          <p className="font-mono font-semibold">{SITE_NAME}</p>
          <p className="muted mt-2">
            Free, open-source developer utilities. Everything runs in your browser.
          </p>
          <p className="muted mt-2">
            Maintained by{' '}
            <a className="link" href={MAINTAINER_URL} target="_blank" rel="noopener noreferrer">
              {MAINTAINER.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            . MIT licensed.
          </p>
        </div>
        <nav aria-label="Site">
          <p className="font-semibold">Site</p>
          <ul className="mt-2 space-y-1">
            <li>
              <Link className="link" to="/tools">
                All tools
              </Link>
            </li>
            <li>
              <Link className="link" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="link" to="/contribute">
                Contribute
              </Link>
            </li>
            <li>
              <Link className="link" to="/privacy">
                Privacy policy
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Open source">
          <p className="font-semibold">Open source</p>
          <ul className="mt-2 space-y-1">
            <li>
              <a className="link" href={REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub repository<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className="link" href={ISSUES_URL} target="_blank" rel="noopener noreferrer">
                Issues<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className="link" href={CONTRIBUTING_URL} target="_blank" rel="noopener noreferrer">
                Contributing guide<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

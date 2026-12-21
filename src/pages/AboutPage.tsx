import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { MAINTAINER, MAINTAINER_URL, REPO_URL, SITE_NAME } from '@/lib/config';

export default function AboutPage() {
  usePageMeta({
    title: 'About',
    description:
      'DevToolkit is a free, open-source collection of browser-based developer utilities, built and maintained in the open.',
    path: '/about',
  });

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">About {SITE_NAME}</h1>
      <div className="prose-page mt-6">
        <p>
          {SITE_NAME} is a collection of small developer utilities that run entirely in your
          browser. It exists so you can format some JSON, encode a URL or generate a hash without
          signing up, installing anything or sending your data to a server.
        </p>

        <h2>Principles</h2>
        <ul>
          <li>
            <strong>Local first.</strong> Tools process input on your device. There is no backend.
          </li>
          <li>
            <strong>Free and open.</strong> MIT licensed, no paywalls, no accounts.
          </li>
          <li>
            <strong>Small and focused.</strong> Each tool does one job and does it well.
          </li>
          <li>
            <strong>Accessible.</strong> We aim for WCAG 2.2 AA: keyboard operable, readable,
            screen-reader friendly.
          </li>
          <li>
            <strong>Welcoming to contributors.</strong> Each tool is isolated in its own folder so
            people can add or fix things without touching unrelated code.
          </li>
        </ul>

        <h2>Built with</h2>
        <p>
          React, TypeScript, Vite, Tailwind CSS and React Router. Tests use Vitest and React Testing
          Library. It is hosted as a static site.
        </p>

        <h2>Maintainer</h2>
        <p>
          {SITE_NAME} was started by {MAINTAINER.name} (
          <a className="link" href={MAINTAINER_URL} target="_blank" rel="noopener noreferrer">
            @{MAINTAINER.github}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          ), who maintains the project.
        </p>

        <h2>Get involved</h2>
        <p>
          The project is young and the tool list is short on purpose. See the{' '}
          <Link className="link" to="/contribute">
            contribution page
          </Link>{' '}
          for planned tools and how to help, or browse the{' '}
          <a className="link" href={REPO_URL} target="_blank" rel="noopener noreferrer">
            source code<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </div>
    </div>
  );
}

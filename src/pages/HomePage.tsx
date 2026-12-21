import { ArrowRight, CodeXml, Lock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon } from '@/components/GithubIcon';
import { ToolCard } from '@/components/ToolCard';
import { ToolDirectory } from '@/components/ToolDirectory';
import { usePageMeta } from '@/hooks/usePageMeta';
import { GOOD_FIRST_ISSUES_URL, REPO_URL, SITE_NAME } from '@/lib/config';
import { getFeaturedTools, getToolsByCategory, TOOL_CATEGORIES } from '@/registry';

export default function HomePage() {
  usePageMeta({
    description:
      'Free, open-source developer tools that run in your browser: JSON formatter, URL encoder, text case converter, colour converter and hash generator. No account, no tracking.',
    path: '/',
  });

  return (
    <div className="space-y-16">
      <section aria-labelledby="hero-title">
        <h1 id="hero-title" className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Developer tools that run in your browser
        </h1>
        <p className="muted mt-4 max-w-2xl text-lg">
          {SITE_NAME} is a free, open-source collection of small utilities. Open a tool and use it.
          There is no account, no install and no server: your input stays on your device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/tools" className="btn btn-primary">
            Browse tools <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={REPO_URL}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon /> View on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="featured-title">
        <h2 id="featured-title" className="text-xl font-semibold">
          Featured tools
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {getFeaturedTools().map((tool) => (
            <li key={tool.slug}>
              <ToolCard tool={tool} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="directory-title">
        <h2 id="directory-title" className="mb-4 text-xl font-semibold">
          Find a tool
        </h2>
        <ToolDirectory />
      </section>

      <section aria-labelledby="categories-title">
        <h2 id="categories-title" className="text-xl font-semibold">
          Categories
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOL_CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.id).length;
            return (
              <li key={category.id}>
                <Link
                  to={`/tools?category=${category.id}`}
                  className="card block h-full p-4 hover:border-zinc-400 dark:hover:border-zinc-600"
                >
                  <span className="font-semibold">{category.name}</span>
                  <span className="muted mt-1 block text-sm">{category.description}</span>
                  <span className="muted mt-2 block text-xs">
                    {count} {count === 1 ? 'tool' : 'tools'}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="privacy-title" className="card p-6">
        <h2 id="privacy-title" className="text-xl font-semibold">
          Private by design
        </h2>
        <ul className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <li className="flex gap-3">
            <Lock
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
            />
            <span>
              <strong>Processed locally.</strong> Tools run as JavaScript in your browser. What you
              type is never uploaded.
            </span>
          </li>
          <li className="flex gap-3">
            <ShieldCheck
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
            />
            <span>
              <strong>No accounts or tracking.</strong> No sign-up, no analytics, no advertising
              cookies.
            </span>
          </li>
          <li className="flex gap-3">
            <CodeXml
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-400"
            />
            <span>
              <strong>Open source.</strong> Read the code and check these claims yourself.
            </span>
          </li>
        </ul>
        <p className="mt-4 text-sm">
          <Link to="/privacy" className="link">
            Read the privacy policy
          </Link>
        </p>
      </section>

      <section aria-labelledby="contribute-title" className="card p-6">
        <h2 id="contribute-title" className="text-xl font-semibold">
          Help build it
        </h2>
        <p className="muted mt-2 max-w-2xl text-sm">
          {SITE_NAME} is built in the open and every tool lives in its own folder, so adding one is
          a small, focused change. Whether you are fixing a bug, improving accessibility, writing
          tests or building a new tool, there is room for you.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/contribute" className="btn btn-primary">
            How to contribute
          </Link>
          <a
            href={GOOD_FIRST_ISSUES_URL}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Good first issues
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
    </div>
  );
}

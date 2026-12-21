import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import {
  ADD_TOOL_GUIDE_URL,
  CONTRIBUTING_URL,
  GOOD_FIRST_ISSUES_URL,
  ISSUES_URL,
  NEW_TOOL_ISSUE_URL,
  REPO_URL,
  SITE_NAME,
} from '@/lib/config';
import { PLANNED_IMPROVEMENTS, PLANNED_TOOLS } from '@/registry/roadmap';

function External({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="link inline-flex items-center gap-1"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ExternalLink size={14} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const STEPS = [
  'Find an available issue, or propose a new one.',
  'Check that nobody else is already working on it.',
  'Comment to request assignment before you start.',
  'Fork the repository and clone your fork.',
  'Create a dedicated branch for the change.',
  'Implement the change and add or update tests.',
  'Open a focused pull request that follows the template.',
  'Respond to maintainer feedback and update your pull request.',
];

export default function ContributePage() {
  usePageMeta({
    title: 'Contribute',
    description:
      'Contribute to DevToolkit: add a developer tool, fix a bug, improve accessibility, write tests or improve the docs. Beginners welcome.',
    path: '/contribute',
  });

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Contribute to {SITE_NAME}</h1>
      <div className="prose-page mt-6">
        <p>
          {SITE_NAME} is open source and welcomes contributors of every experience level. You can
          add a tool, fix a bug, improve accessibility, write tests or sharpen the documentation.
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <External href={REPO_URL}>Repository</External>
          <External href={GOOD_FIRST_ISSUES_URL}>Good first issues</External>
          <External href={ISSUES_URL}>All issues</External>
          <External href={NEW_TOOL_ISSUE_URL}>Propose a tool</External>
        </p>

        <h2>How it works</h2>
        <ol>
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          You can hold up to <strong>three assigned issues</strong> at a time, as long as your
          existing assignments are making progress. If you can no longer work on something, say so
          on the issue so someone else can take it.
        </p>
        <p>
          Read the full <External href={CONTRIBUTING_URL}>contributing guide</External> and the{' '}
          <External href={ADD_TOOL_GUIDE_URL}>guide to adding a tool</External> before you start.
        </p>

        <h2>Planned tools</h2>
        <p>
          These tools are <strong>not implemented yet</strong>. They are opportunities for
          contributors. Open or claim an issue before building one.
        </p>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {PLANNED_TOOLS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <h2>Planned improvements</h2>
        <p>Also not implemented yet:</p>
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {PLANNED_IMPROVEMENTS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <h2>Code of conduct</h2>
        <p>
          Everyone taking part is expected to be respectful and constructive. See the code of
          conduct in the repository. Questions about privacy? Read the{' '}
          <Link className="link" to="/privacy">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

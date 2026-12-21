import { usePageMeta } from '@/hooks/usePageMeta';
import { ISSUES_URL, PRIVACY_LAST_UPDATED, SITE_NAME } from '@/lib/config';

export default function PrivacyPage() {
  usePageMeta({
    title: 'Privacy policy',
    description:
      'DevToolkit processes everything in your browser. We do not collect, store or transmit the data you enter into tools.',
    path: '/privacy',
  });

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Privacy policy</h1>
      <p className="muted mt-2 text-sm">Last updated: {PRIVACY_LAST_UPDATED}</p>
      <div className="prose-page mt-6">
        <p>
          The short version: {SITE_NAME} does not collect your data. The tools run in your browser,
          and what you type into them is not sent anywhere by this site.
        </p>

        <h2>Data you enter into tools</h2>
        <p>
          JSON, URLs, text, colours and hashes are processed locally with JavaScript. {SITE_NAME}{' '}
          has no backend and does not upload, log, store or transmit tool input or output. Clearing
          a tool or closing the tab discards it.
        </p>

        <h2>What is stored on your device</h2>
        <ul>
          <li>
            Your light or dark theme choice, saved in your browser&apos;s local storage under the
            key <code className="font-mono">devtoolkit-theme</code>. It never leaves your device.
          </li>
        </ul>
        <p>{SITE_NAME} does not set cookies.</p>

        <h2>Analytics and third parties</h2>
        <p>
          This site includes no analytics, advertising or tracking scripts, and loads no third-party
          fonts or scripts. Links to GitHub and other external sites are governed by those
          sites&apos; own policies.
        </p>

        <h2>Hosting</h2>
        <p>
          The site is served as static files by a hosting provider (Vercel for the official
          deployment). Like most web hosts, the provider may process technical request data such as
          IP address and user agent for security and operation. That is outside this project&apos;s
          control; see the host&apos;s privacy policy. If you run your own copy, your host&apos;s
          policy applies.
        </p>

        <h2>Changes and questions</h2>
        <p>
          If this policy changes, the date above will change and the change will appear in the
          project history. Questions can be raised as an{' '}
          <a className="link" href={ISSUES_URL} target="_blank" rel="noopener noreferrer">
            issue on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </div>
    </div>
  );
}

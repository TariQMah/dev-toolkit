import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { routes } from '@/App';
import { TOOLS } from '@/registry';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => {
  document.documentElement.classList.remove('dark');
  localStorage.clear();
});

afterEach(() => {
  document.title = '';
});

describe('routing', () => {
  it('renders the home page with hero, featured tools and contribution links', async () => {
    renderAt('/');
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Developer tools that run in your browser/,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Featured tools' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Categories' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Private by design' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Help build it' })).toBeInTheDocument();
    expect(document.title).toMatch(/DevToolkit/);
  });

  it.each(['/tools', '/about', '/contribute', '/privacy'])(
    'renders %s with exactly one h1',
    async (path) => {
      renderAt(path);
      expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    },
  );

  it.each(TOOLS)('renders the tool page for $slug', async (tool) => {
    renderAt(`/tools/${tool.slug}`);
    expect(await screen.findByRole('heading', { level: 1, name: tool.name })).toBeInTheDocument();
    expect(document.title).toContain(tool.name);
    expect(await screen.findByRole('region', { name: `${tool.name} tool` })).toBeInTheDocument();
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      expect.stringContaining(`/tools/${tool.slug}`),
    );
  });

  it('shows the 404 page for unknown tools and unknown routes', async () => {
    const first = renderAt('/tools/does-not-exist');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    first.dispose();
  });

  it('shows the 404 page for unknown routes', async () => {
    renderAt('/definitely/not/a/page');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to home' })).toHaveAttribute('href', '/');
  });

  it('navigates between pages with the main navigation', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const nav = await screen.findByRole('navigation', { name: 'Main' });
    await user.click(within(nav).getByRole('link', { name: 'Contribute' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Contribute to DevToolkit/ }),
    ).toBeInTheDocument();
  });
});

describe('content honesty', () => {
  it('labels planned tools as not implemented and links only to existing tool pages', async () => {
    renderAt('/contribute');
    expect((await screen.findAllByText(/not implemented yet/i)).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Base64 encoder and decoder')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Base64/ })).not.toBeInTheDocument();
    expect(screen.getByText(/three assigned issues/)).toBeInTheDocument();
  });
});

describe('tool directory', () => {
  it('filters by search text and announces the result count', async () => {
    const user = userEvent.setup();
    renderAt('/tools');
    await user.type(await screen.findByLabelText('Search tools'), 'hash');
    expect(screen.getByRole('status')).toHaveTextContent('1 tool');
    expect(screen.getByRole('link', { name: /Hash Generator/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /JSON Formatter/ })).not.toBeInTheDocument();
  });

  it('shows an empty state', async () => {
    const user = userEvent.setup();
    renderAt('/tools');
    await user.type(await screen.findByLabelText('Search tools'), 'qqqqzzzz');
    expect(screen.getByText('No tools match your search.')).toBeInTheDocument();
  });

  it('filters by category and keeps state in the URL', async () => {
    const user = userEvent.setup();
    const router = renderAt('/tools');
    await user.click(await screen.findByRole('button', { name: 'Design' }));
    expect(router.state.location.search).toBe('?category=design');
    expect(screen.getByRole('button', { name: 'Design' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('link', { name: /Colour Converter/ })).toHaveLength(1);
    expect(screen.queryByRole('link', { name: /Hash Generator/ })).not.toBeInTheDocument();
  });

  it('reads the category from the URL', async () => {
    renderAt('/tools?category=security&q=sha');
    expect(await screen.findByLabelText('Search tools')).toHaveValue('sha');
    expect(screen.getByRole('link', { name: /Hash Generator/ })).toBeInTheDocument();
  });
});

describe('theme', () => {
  it('toggles dark mode and remembers the choice', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const toggles = await screen.findAllByRole('button', { name: 'Switch to dark mode' });
    await user.click(toggles[0]);
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('devtoolkit-theme')).toBe('dark');
    expect(
      (await screen.findAllByRole('button', { name: 'Switch to light mode' })).length,
    ).toBeGreaterThan(0);
  });
});

describe('accessibility basics', () => {
  it('has a skip link, landmarks and labelled navigation', async () => {
    renderAt('/');
    expect(await screen.findByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
      'href',
      '#main',
    );
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  });

  it('opens and closes the mobile menu with correct aria state', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const button = await screen.findByRole('button', { name: 'Open menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await user.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('opens external links safely in a new tab', async () => {
    renderAt('/about');
    await screen.findByRole('heading', { level: 1 });
    const external = document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]');
    expect(external.length).toBeGreaterThan(0);
    for (const link of external) expect(link.rel).toContain('noopener');
  });
});

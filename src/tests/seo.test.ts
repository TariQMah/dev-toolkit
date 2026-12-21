import { describe, expect, it } from 'vitest';
import { buildRobots, buildSitemap, extractSlugs, STATIC_ROUTES } from '../../scripts/seo.mjs';

describe('seo helpers', () => {
  it('extracts slugs', () => {
    const source = `[\n  {\n    slug: 'a-b',\n  },\n  { slug: 'c', },\n  {\n    slug: 'd1',\n  },\n]`;
    expect(extractSlugs(source)).toEqual(['a-b', 'd1']);
  });

  it('builds a sitemap with static and tool URLs', () => {
    const xml = buildSitemap('https://example.com/', ['json-formatter'], '2026-12-20');
    expect(xml).toContain('<loc>https://example.com/</loc>');
    expect(xml).toContain('<loc>https://example.com/tools/json-formatter</loc>');
    expect(xml).toContain('<lastmod>2026-12-20</lastmod>');
    for (const route of STATIC_ROUTES.filter((route) => route !== '/')) {
      expect(xml).toContain(`<loc>https://example.com${route}</loc>`);
    }
    expect(xml).not.toContain('//tools');
  });

  it('builds robots.txt pointing at the sitemap', () => {
    expect(buildRobots('https://example.com/')).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n',
    );
  });
});

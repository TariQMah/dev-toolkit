import { describe, expect, it } from 'vitest';
import registrySource from './tools.ts?raw';
import {
  getCategory,
  getFeaturedTools,
  getToolBySlug,
  getToolsByCategory,
  searchTools,
  TOOL_CATEGORIES,
  TOOLS,
} from './index';
import { PLANNED_IMPROVEMENTS, PLANNED_TOOLS } from './roadmap';

describe('tool registry', () => {
  it('has the five initial tools and nothing else', () => {
    expect(TOOLS.map((tool) => tool.slug)).toEqual([
      'json-formatter',
      'url-encoder',
      'text-case-converter',
      'colour-converter',
      'hash-generator',
    ]);
  });

  it('has unique, URL-safe slugs', () => {
    const slugs = TOOLS.map((tool) => tool.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('gives every tool a name, description, icon, component and valid category', () => {
    for (const tool of TOOLS) {
      expect(tool.name.length).toBeGreaterThan(0);
      expect(tool.description.length).toBeGreaterThan(10);
      expect(tool.icon).toBeDefined();
      expect(tool.component).toBeDefined();
      expect(getCategory(tool.category)).toBeDefined();
    }
  });

  it('keeps every category non-empty', () => {
    for (const category of TOOL_CATEGORIES) {
      expect(getToolsByCategory(category.id).length).toBeGreaterThan(0);
    }
  });

  it('looks tools up by slug', () => {
    expect(getToolBySlug('hash-generator')?.name).toBe('Hash Generator');
    expect(getToolBySlug('nope')).toBeUndefined();
    expect(getToolBySlug(undefined)).toBeUndefined();
  });

  it('exposes featured tools', () => {
    expect(getFeaturedTools().length).toBeGreaterThan(0);
  });

  it('does not list planned tools as implemented', () => {
    expect(PLANNED_TOOLS.length).toBe(25);
    expect(PLANNED_IMPROVEMENTS.length).toBe(11);
    const names = TOOLS.map((tool) => tool.name.toLowerCase()).join(' ');
    expect(names).not.toMatch(/base64|uuid|qr code|jwt|cron/);
  });
});

describe('searchTools', () => {
  it('returns everything for an empty query', () => {
    expect(searchTools('')).toHaveLength(TOOLS.length);
    expect(searchTools('   ')).toHaveLength(TOOLS.length);
  });

  it('matches names, keywords and synonyms case-insensitively', () => {
    expect(searchTools('JSON').map((tool) => tool.slug)).toEqual(['json-formatter']);
    expect(searchTools('color').map((tool) => tool.slug)).toEqual(['colour-converter']);
    expect(searchTools('sha256').map((tool) => tool.slug)).toEqual(['hash-generator']);
    expect(searchTools('snake_case').map((tool) => tool.slug)).toEqual(['text-case-converter']);
  });

  it('requires every term to match', () => {
    expect(searchTools('json hash')).toHaveLength(0);
    expect(searchTools('url encode').map((tool) => tool.slug)).toEqual(['url-encoder']);
  });

  it('filters by category and combines with a query', () => {
    expect(searchTools('', 'security').map((tool) => tool.slug)).toEqual(['hash-generator']);
    expect(searchTools('json', 'security')).toHaveLength(0);
    expect(searchTools('', 'data-formats')).toHaveLength(2);
  });

  it('returns nothing for gibberish', () => {
    expect(searchTools('zzzzqqq')).toEqual([]);
  });
});

describe('sitemap source parsing', () => {
  it('can read every registry slug from tools.ts', async () => {
    const { extractSlugs } = await import('../../scripts/seo.mjs');
    expect(extractSlugs(registrySource)).toEqual(TOOLS.map((tool) => tool.slug));
  });
});

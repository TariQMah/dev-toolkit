// Pure helpers used at build time (see vite.config.ts) and by unit tests.

/** Static, indexable routes. Tool pages are discovered from the registry source. */
export const STATIC_ROUTES = ['/', '/tools', '/about', '/contribute', '/privacy'];

/** Extract tool slugs from the source of src/registry/tools.ts. */
export function extractSlugs(registrySource) {
  const slugs = [];
  for (const match of registrySource.matchAll(/^\s*slug:\s*'([a-z0-9-]+)'/gm)) {
    slugs.push(match[1]);
  }
  return slugs;
}

export function buildSitemap(siteUrl, slugs, lastmod) {
  const base = siteUrl.replace(/\/$/, '');
  const paths = [...STATIC_ROUTES, ...slugs.map((slug) => `/tools/${slug}`)];
  const urls = paths
    .map((path) => {
      const loc = path === '/' ? `${base}/` : `${base}${path}`;
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobots(siteUrl) {
  const base = siteUrl.replace(/\/$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

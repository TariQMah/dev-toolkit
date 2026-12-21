export const STATIC_ROUTES: string[];
export function extractSlugs(registrySource: string): string[];
export function buildSitemap(siteUrl: string, slugs: string[], lastmod: string): string;
export function buildRobots(siteUrl: string): string;

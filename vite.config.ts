import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { loadEnv, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import siteConfig from './site.config.json' with { type: 'json' };
import { buildRobots, buildSitemap, extractSlugs } from './scripts/seo.mjs';

/**
 * Replaces __SITE_URL__ in index.html and emits sitemap.xml and robots.txt using the
 * configured site URL (site.config.json, overridable with VITE_SITE_URL).
 */
function seoPlugin(siteUrl: string): Plugin {
  return {
    name: 'devtoolkit-seo',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      const registrySource = readFileSync(
        fileURLToPath(new URL('./src/registry/tools.ts', import.meta.url)),
        'utf8',
      );
      const lastmod = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemap(siteUrl, extractSlugs(registrySource), lastmod),
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots(siteUrl) });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || siteConfig.siteUrl).replace(/\/$/, '');

  return {
    plugins: [react(), tailwindcss(), seoPlugin(siteUrl)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/tests/setup.ts'],
      css: false,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/tests/**', 'src/**/*.test.{ts,tsx}', 'src/main.tsx', 'src/vite-env.d.ts'],
      },
    },
  };
});

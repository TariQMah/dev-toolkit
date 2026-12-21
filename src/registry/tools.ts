import { Braces, CaseSensitive, Hash, Link2, Palette } from 'lucide-react';
import { lazy } from 'react';
import type { ToolDefinition } from '@/types/tool';

/**
 * The tool registry. To add a tool, create src/tools/<slug>/ and add one entry below.
 * See docs/adding-a-tool.md.
 *
 * Keep `slug: '...'` on its own line: the build reads slugs from this file to generate
 * sitemap.xml (a unit test guards this).
 */
export const TOOLS: readonly ToolDefinition[] = [
  {
    slug: 'json-formatter',
    name: 'JSON Formatter & Validator',
    description: 'Format, minify and validate JSON with clear error messages.',
    category: 'data-formats',
    icon: Braces,
    component: lazy(() => import('@/tools/json-formatter/JsonFormatter')),
    keywords: ['json', 'pretty print', 'beautify', 'minify', 'lint', 'validate', 'indent'],
    featured: true,
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder & Decoder',
    description: 'Encode and decode URL components and query string values.',
    category: 'data-formats',
    icon: Link2,
    component: lazy(() => import('@/tools/url-encoder/UrlEncoder')),
    keywords: ['url', 'uri', 'percent encoding', 'query string', 'escape', 'unescape'],
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    description: 'Convert text to upper, lower, title, sentence, camel, snake or kebab case.',
    category: 'text',
    icon: CaseSensitive,
    component: lazy(() => import('@/tools/text-case-converter/TextCaseConverter')),
    keywords: ['uppercase', 'lowercase', 'title case', 'camelcase', 'snake_case', 'kebab-case'],
  },
  {
    slug: 'colour-converter',
    name: 'Colour Converter',
    description: 'Convert between HEX, RGB and HSL with a picker and live preview.',
    category: 'design',
    icon: Palette,
    component: lazy(() => import('@/tools/colour-converter/ColourConverter')),
    keywords: ['color', 'hex', 'rgb', 'hsl', 'picker', 'css'],
    featured: true,
  },
  {
    slug: 'hash-generator',
    name: 'Hash Generator',
    description: 'Generate SHA-256, SHA-384 and SHA-512 hashes locally with Web Crypto.',
    category: 'security',
    icon: Hash,
    component: lazy(() => import('@/tools/hash-generator/HashGenerator')),
    keywords: ['sha', 'sha256', 'sha384', 'sha512', 'checksum', 'digest', 'crypto'],
    featured: true,
  },
];

# DevToolkit

Free, open-source developer utilities that run entirely in your browser. No account, no subscription, no backend, no tracking.

> Status: first release (v0.1.0). Five tools are implemented. Everything else listed in [ROADMAP.md](ROADMAP.md) is **planned, not built**.

## Tools

| Tool                       | What it does                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------- |
| JSON Formatter & Validator | Format, minify and validate JSON with line/column errors and configurable indentation |
| URL Encoder & Decoder      | Encode/decode URL components, optional form encoding, graceful errors                 |
| Text Case Converter        | UPPER, lower, Title, Sentence, camelCase, snake_case, kebab-case                      |
| Colour Converter           | HEX, RGB and HSL with a colour picker, live preview and validation                    |
| Hash Generator             | SHA-256, SHA-384, SHA-512 via the Web Crypto API (hashing is not encryption)          |

## Quick start

Requires Node.js 22.12 or newer.

```bash
git clone https://github.com/faizan200991/dev-toolkit.git
cd dev-toolkit
npm ci
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command                 | Purpose                                         |
| ----------------------- | ----------------------------------------------- |
| `npm run dev`           | Start the dev server                            |
| `npm run lint`          | ESLint                                          |
| `npm run typecheck`     | TypeScript project check                        |
| `npm run test`          | Run all tests once (no watch mode; safe for CI) |
| `npm run test:watch`    | Tests in watch mode for local development       |
| `npm run test:coverage` | Tests with a V8 coverage report                 |
| `npm run build`         | Type-check and produce `dist/`                  |
| `npm run preview`       | Serve the production build locally              |
| `npm run format`        | Format with Prettier                            |

## Architecture

```
src/
├── components/   shared UI (CopyButton, ToolCard, Header, ...)
├── layouts/      RootLayout (skip link, header, footer, focus handling)
├── pages/        Home, All Tools, Tool, About, Contribute, Privacy, 404
├── registry/     typed tool registry, categories, search, roadmap data
├── tools/<slug>/ one folder per tool: logic.ts, <Tool>.tsx and tests
├── hooks/        useTheme, usePageMeta
├── lib/          config (URLs), clipboard
├── types/        shared types
├── styles/       Tailwind entry and component classes
└── tests/        test setup and app-level tests
scripts/          build-time SEO helpers (sitemap, robots)
docs/             contributor guides
```

Principles:

- **Logic is separate from UI.** Each tool's transformations live in a pure `logic.ts` that is unit-tested without React.
- **Tools are isolated.** Each tool is lazy-loaded and registered in one place, [`src/registry/tools.ts`](src/registry/tools.ts).
- **No backend.** Nothing a user types is sent anywhere.

Adding a tool takes one folder and one registry entry. See [docs/adding-a-tool.md](docs/adding-a-tool.md).

## Configuration

Repository and site URLs live in [`site.config.json`](site.config.json) and can be overridden at build time with `VITE_REPO_URL` and `VITE_SITE_URL` (see `.env.example`). They drive in-app links, canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`. Update them after publishing.

## Testing

```bash
npm run test            # unit + component tests
npm run test:coverage   # with coverage
```

Tests use Vitest and React Testing Library. Hash tests use reference digests verified against `sha256sum`, `sha384sum` and `sha512sum`.

## Deployment

The site is a static Vite build. See [docs/deployment.md](docs/deployment.md) for Vercel steps. `vercel.json` rewrites all paths to `index.html` so direct visits and refreshes of `/tools/<slug>` work.

## SEO note

DevToolkit is a client-side rendered single-page app. Google renders JavaScript, but indexing can be slower than for server-rendered pages, and some crawlers and social previews do not run JavaScript. Per-route titles and meta tags are set at runtime, so link previews on social platforms show the **home page** tags, not the tool's. A sitemap and robots.txt are generated at build time. Pre-rendering is tracked as a backlog item; see [ROADMAP.md](ROADMAP.md).

## Contributing

Contributions of every size are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/adding-a-tool.md](docs/adding-a-tool.md). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Zikrullah Faizan ([@faizan200991](https://github.com/faizan200991))

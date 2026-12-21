# Adding a new tool

A tool is one folder plus one registry entry. Nothing else should need to change.

Example: a `base64` tool.

## 1. Claim an issue

Request assignment first (see [CONTRIBUTING.md](../CONTRIBUTING.md)).

## 2. Create the folder

```
src/tools/base64/
├── logic.ts            pure functions, no React
├── logic.test.ts       unit tests for the functions
├── Base64.tsx          the UI (default export)
└── Base64.test.tsx     component tests
```

## 3. Write the logic first

Keep it pure and typed. Return a result object instead of throwing for bad user input:

```ts
export type Base64Result = { ok: true; output: string } | { ok: false; error: string };

export function encodeBase64(input: string): Base64Result {
  // ...
}
```

Test edge cases: empty input, unicode, malformed input, large input.

## 4. Build the UI

- Default-export a React component.
- Reuse `CopyButton` from `@/components/CopyButton` and classes such as `btn`, `field`, `label`, `muted`.
- Every control needs a visible label (`<label htmlFor>`), and errors need `role="alert"` plus `aria-invalid` / `aria-describedby` on the input.
- Support keyboard use, light/dark mode and a 375px-wide screen.
- Never send user input over the network.

## 5. Register it

Add an entry to [`src/registry/tools.ts`](../src/registry/tools.ts):

```ts
{
  slug: 'base64',
  name: 'Base64 Encoder & Decoder',
  description: 'Encode and decode Base64 text.',
  category: 'data-formats',
  icon: FileCode, // any lucide-react icon
  component: lazy(() => import('@/tools/base64/Base64')),
  keywords: ['base64', 'encode', 'decode'],
},
```

- `slug` must be on its own line (`slug: '...'`): the build reads it to generate the sitemap.
- Pick an existing category, or add one in `src/registry/categories.ts`.
- Remove the tool from the planned lists in `src/registry/roadmap.ts` and `ROADMAP.md`.

The tools directory, search, category filters, route (`/tools/base64`), page title and sitemap are all generated from the registry.

## 6. Verify

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

The registry tests check slug format and uniqueness automatically. Then open the tool at several widths and tab through it.

## 7. Open a pull request

Add a line to the `Unreleased` section of [CHANGELOG.md](../CHANGELOG.md) and fill in the PR template.

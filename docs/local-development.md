# Local development

## Requirements

- Node.js 22.12 or newer (`node -v`)
- npm 10+

## Setup

```bash
git clone https://github.com/<your-username>/dev-toolkit.git
cd dev-toolkit
npm ci
npm run dev
```

## Before you push

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

CI runs exactly these (plus `npm ci`) on every pull request and push to `main`.

## Tips

- `npm run test:watch` re-runs tests as you edit.
- `npm run preview` serves the production build, which is the best way to check routing and refresh behaviour.
- Copy `.env.example` to `.env.local` to override repository/site URLs.
- The Web Crypto API (used by the hash tool) needs HTTPS or `localhost`.
- Check both light and dark mode, and keyboard-only operation, for any UI change.

## Project layout

See the Architecture section of the [README](../README.md).

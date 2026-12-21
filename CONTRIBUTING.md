# Contributing to DevToolkit

Thanks for helping. Beginners are welcome; small, focused changes are the best kind.

## Workflow

1. **Find an available issue.** Browse [open issues](https://github.com/faizan200991/dev-toolkit/issues), starting with `good first issue`. No fitting issue? Open one first (or use the _New tool proposal_ template).
2. **Check whether somebody is already working on it.** Look at the assignee and the comments.
3. **Request assignment before starting.** Comment on the issue and wait for a maintainer to assign you. This avoids duplicated work.
4. **Fork and clone** the repository, then `npm ci`.
5. **Create a dedicated branch**, e.g. `feat/base64-tool` or `fix/json-error-column`.
6. **Implement and test.** Add or update tests. Run `npm run lint`, `npm run typecheck`, `npm run test` and `npm run build` before pushing.
7. **Submit a focused pull request** that solves one issue and fills in the template. Link the issue (`Closes #123`).
8. **Respond to maintainer feedback.** Push follow-up commits to the same branch.

### Assignment limits

You can hold **up to three assigned issues at a time**, provided your existing assignments are progressing. If you cannot continue an issue, comment so it can be reassigned. Assignments with no activity for about two weeks may be reassigned after a polite ping.

## Development setup

See [docs/local-development.md](docs/local-development.md). Requires Node.js 22.12+.

## Standards

- TypeScript strict mode; no `any` without a reason.
- Keep transformation logic in a pure `logic.ts`, separate from UI.
- Meet WCAG 2.2 AA where applicable: labelled controls, keyboard operability, visible focus, sufficient contrast, errors announced to screen readers, works in light and dark mode, respects reduced motion.
- **Privacy:** no analytics, tracking, network requests with user input, or third-party scripts and fonts. Tools process data locally.
- Avoid new dependencies. If one is truly needed, explain why in the PR.
- Do not add pages for tools that are not implemented.
- Format with Prettier (`npm run format`).

## Adding a tool

Follow [docs/adding-a-tool.md](docs/adding-a-tool.md). A tool PR should include: the tool folder, one registry entry, unit tests for the logic, a component test, and a CHANGELOG line.

## Commit and PR style

Short, imperative commit messages (`Add Base64 tool`). Keep PRs small. Screenshots help for UI changes.

## Questions

Open a [discussion or issue](https://github.com/faizan200991/dev-toolkit/issues). Be kind: see the [Code of Conduct](CODE_OF_CONDUCT.md).

# Contribution backlog

Starter issues for maintainers to create with GitHub CLI. Each reflects a real unimplemented feature or a limitation verified while building v0.1.0. Order is roughly by priority within each group; difficulty is a guide only.

## 1. Add Base64 encoder and decoder tool

- **Difficulty:** Easy
- **Labels:** good first issue, new-tool
- **Description:** Planned tool; see docs/adding-a-tool.md. Must handle UTF-8 text, not just Latin-1 (btoa alone fails on non-ASCII).
- **Acceptance criteria:** Encode/decode with URL-safe option; invalid Base64 shows an accessible error; logic tests cover unicode and padding; registered and removed from roadmap.

## 2. Add UUID generator tool

- **Difficulty:** Easy
- **Labels:** good first issue, new-tool
- **Description:** Use crypto.randomUUID() for v4 UUIDs.
- **Acceptance criteria:** Generate 1-100 UUIDs; copy one or all; uppercase and no-hyphen options; tests with a regex; keyboard accessible.

## 3. Add Unix timestamp converter

- **Difficulty:** Easy
- **Labels:** good first issue, new-tool
- **Description:** Convert between Unix time (seconds and milliseconds) and human-readable dates.
- **Acceptance criteria:** Auto-detect seconds vs ms; show UTC and local time; invalid input error; 'now' button; tests including negative and out-of-range values.

## 4. Add word and character counter

- **Difficulty:** Easy
- **Labels:** good first issue, new-tool
- **Description:** Count characters (with and without spaces), words, lines, sentences and estimated reading time.
- **Acceptance criteria:** Live counts; counts Unicode characters by code point; tests for empty, emoji and multi-line input.

## 5. Add Lorem Ipsum generator

- **Difficulty:** Easy
- **Labels:** good first issue, new-tool
- **Description:** Generate placeholder paragraphs, sentences or words.
- **Acceptance criteria:** Choose unit and count with sane limits; copy output; deterministic start with 'Lorem ipsum' option; tests.

## 6. Add number base converter

- **Difficulty:** Easy
- **Labels:** new-tool
- **Description:** Convert between binary, octal, decimal and hex.
- **Acceptance criteria:** Supports integers beyond 2^53 using BigInt; validates digits per base; negative numbers; tests for boundaries.

## 7. Add password generator

- **Difficulty:** Medium
- **Labels:** new-tool, security
- **Description:** Generate random passwords with crypto.getRandomValues.
- **Acceptance criteria:** Length 8-128; character-set toggles; no modulo bias (rejection sampling, tested); never uses Math.random; copy button.

## 8. Add JWT decoder

- **Difficulty:** Medium
- **Labels:** new-tool, security
- **Description:** Decode (not verify) JWT header and payload locally.
- **Acceptance criteria:** Handles base64url; shows exp/iat as dates; clear warning that signature is NOT verified; malformed token errors; tests.

## 9. Add colour contrast checker

- **Difficulty:** Medium
- **Labels:** new-tool, accessibility
- **Description:** Compute WCAG contrast ratio between two colours.
- **Acceptance criteria:** Reuse parseHex from the colour tool logic or move it to src/lib; show ratio and AA/AAA pass/fail for normal and large text; tests against known ratios (black/white = 21:1).

## 10. Add regular expression tester

- **Difficulty:** Hard
- **Labels:** new-tool
- **Description:** Test a JS regex against sample text with highlighted matches and capture groups.
- **Acceptance criteria:** Flags toggles; invalid pattern error; catastrophic-backtracking mitigation (e.g. run in a Web Worker with timeout); highlights accessible without relying on colour alone.

## 11. Add Markdown editor and preview

- **Difficulty:** Hard
- **Labels:** new-tool, security
- **Description:** Side-by-side Markdown editor and sanitized HTML preview.
- **Acceptance criteria:** Any parser dependency justified in the PR; output sanitized (no script execution, tested with XSS payloads); responsive layout.

## 12. Add CSV-to-JSON and JSON-to-CSV converters

- **Difficulty:** Medium
- **Labels:** new-tool
- **Description:** Two tools (or one tool with two modes) following RFC 4180.
- **Acceptance criteria:** Handles quoted fields, embedded commas/newlines; delimiter option; header row toggle; round-trip tests.

## 13. Add text difference checker

- **Difficulty:** Hard
- **Labels:** new-tool
- **Description:** Line-level and word-level diff of two texts.
- **Acceptance criteria:** Inline and side-by-side views; not colour-only; performance acceptable for 5k lines; tests.

## 14. Add QR code generator

- **Difficulty:** Hard
- **Labels:** new-tool
- **Description:** Generate QR codes locally and download as PNG or SVG.
- **Acceptance criteria:** No network requests; error correction level option; dependency choice justified; downloadable image has alt text in the UI.

## 15. Add cron expression helper

- **Difficulty:** Medium
- **Labels:** new-tool
- **Description:** Explain a cron expression in plain English and list the next run times.
- **Acceptance criteria:** Validates 5-field syntax; shows next 5 runs in the chosen timezone; tests for ranges, steps and names.

## 16. Return a real 404 status for unknown routes

- **Difficulty:** Medium
- **Labels:** enhancement, seo
- **Description:** Single-page apps on Vercel answer 200 for any URL (documented in docs/deployment.md).
- **Acceptance criteria:** Unknown paths return HTTP 404 on Vercel or the limitation is clearly mitigated; verified with curl -I; /tools/<slug> pages still return 200.

## 17. Pre-render static pages for SEO and social previews

- **Difficulty:** Hard
- **Labels:** enhancement, seo
- **Description:** Social platforms and some crawlers ignore JavaScript, so link previews show only home-page tags.
- **Acceptance criteria:** Per-route HTML with correct title, description, canonical and Open Graph tags emitted at build time; works with the current registry; documented.

## 18. Add JSON-LD structured data to tool pages

- **Difficulty:** Medium
- **Labels:** enhancement, seo
- **Description:** Add SoftwareApplication or WebApplication structured data per tool.
- **Acceptance criteria:** Valid JSON-LD generated from the registry; validated with Google's Rich Results test; no fabricated ratings or review counts.

## 19. Per-tool Open Graph images

- **Difficulty:** Medium
- **Labels:** enhancement, seo
- **Description:** Only a generic og-image.png exists.
- **Acceptance criteria:** Generated 1200x630 image per tool at build time (or documented manual process); registry-driven.

## 20. Add apple-touch-icon and PNG favicon fallbacks

- **Difficulty:** Easy
- **Labels:** good first issue, enhancement
- **Description:** Only favicon.svg exists; some platforms need PNG.
- **Acceptance criteria:** 180x180 apple-touch-icon and 32x32 PNG added and linked in index.html; web app manifest optional.

## 21. Add Prettier check to CI

- **Difficulty:** Easy
- **Labels:** good first issue, tooling
- **Description:** format:check exists but CI does not run it.
- **Acceptance criteria:** CI fails on unformatted files; repository is already formatted; CONTRIBUTING mentions it.

## 22. Add Playwright end-to-end smoke tests

- **Difficulty:** Medium
- **Labels:** testing
- **Description:** Current tests run in jsdom only. Add real-browser tests for each tool and for refreshing /tools/<slug>.
- **Acceptance criteria:** npm run test:e2e runs against vite preview; covers all five tools and the 404; runs in CI in a separate job.

## 23. Add automated axe-core accessibility tests

- **Difficulty:** Medium
- **Labels:** testing, accessibility
- **Description:** Accessibility was checked with a one-off axe scan, not in CI.
- **Acceptance criteria:** vitest-axe or Playwright+axe checks every route in light and dark mode; CI fails on violations.

## 24. Manual screen-reader audit

- **Difficulty:** Medium
- **Labels:** accessibility
- **Description:** No manual audit has been done. Test with NVDA, VoiceOver and TalkBack.
- **Acceptance criteria:** Findings documented in docs/accessibility.md with fixes or follow-up issues; covers copy confirmations, error announcements and the mobile menu.

## 25. Mobile menu: close on Escape and return focus

- **Difficulty:** Easy
- **Labels:** good first issue, accessibility
- **Description:** The mobile menu opens and closes but does not close on Escape or restore focus to the toggle.
- **Acceptance criteria:** Escape closes the menu and focuses the toggle; component test added.

## 26. Enforce test coverage thresholds

- **Difficulty:** Easy
- **Labels:** good first issue, testing
- **Description:** test:coverage reports but enforces nothing.
- **Acceptance criteria:** Reasonable thresholds set in vite.config.ts (based on a measured baseline) and the CI step runs coverage.

## 27. Add Dependabot and a weekly dependency update workflow

- **Difficulty:** Easy
- **Labels:** good first issue, tooling
- **Description:** Keep npm and GitHub Actions dependencies current.
- **Acceptance criteria:** dependabot.yml for npm and github-actions; grouped minor/patch updates.

## 28. Hash Generator: hash files locally

- **Difficulty:** Medium
- **Labels:** enhancement
- **Description:** Only typed text can be hashed.
- **Acceptance criteria:** Select a file and hash with SHA-256/384/512 without uploading; progress for large files; tests with a known file digest.

## 29. Hash Generator: add HMAC

- **Difficulty:** Medium
- **Labels:** enhancement, security
- **Description:** Support HMAC-SHA-256/384/512 using crypto.subtle.sign.
- **Acceptance criteria:** Key input labelled and not stored; tested against RFC 4231 vectors.

## 30. Hash Generator: move large-input hashing off the main thread

- **Difficulty:** Medium
- **Labels:** performance
- **Description:** Hashing runs on every keystroke on the main thread.
- **Acceptance criteria:** Debounce or use a Worker; typing stays responsive with a 10 MB input; tests unaffected.

## 31. JSON Formatter: sort keys and file upload/download

- **Difficulty:** Easy
- **Labels:** enhancement
- **Description:** Common formatter features are missing.
- **Acceptance criteria:** Sort-keys option; upload a .json file; download result; large-number precision limitation documented (JSON.parse loses precision above 2^53).

## 32. JSON Formatter: keep the UI responsive with multi-megabyte input

- **Difficulty:** Medium
- **Labels:** performance
- **Description:** Parsing and formatting run synchronously on the main thread, so very large documents freeze the page. (Extremely deep nesting is already handled and reports an error.)
- **Acceptance criteria:** A 20 MB document does not block typing or scrolling (Web Worker or chunking); a busy indicator is announced to screen readers; existing logic tests pass unchanged.

## 33. URL Encoder: parse a full URL into parts

- **Difficulty:** Medium
- **Labels:** enhancement
- **Description:** Only component encoding is supported.
- **Acceptance criteria:** Optional mode showing protocol, host, path, query params (decoded) using the URL API; invalid URL error; tests.

## 34. Colour Converter: support alpha, named colours and modern CSS colour syntax

- **Difficulty:** Medium
- **Labels:** enhancement
- **Description:** Only opaque HEX/RGB/HSL are supported.
- **Acceptance criteria:** 8-digit HEX, rgba/hsla and CSS named colours parse and display; slash syntax rgb(0 0 0 / 50%) accepted; tests.

## 35. Text Case Converter: smarter title case and acronyms

- **Difficulty:** Medium
- **Labels:** enhancement
- **Description:** Title case capitalises every word (including 'and', 'of'), and an all-caps run followed by lowercase like 'wORLD' splits as w + ORLD.
- **Acceptance criteria:** Optional AP/Chicago small-word handling; documented behaviour for mixed-case words; existing tests updated.

## 36. Text Case Converter: add PascalCase, CONSTANT_CASE and dot.case

- **Difficulty:** Easy
- **Labels:** good first issue, enhancement
- **Description:** Common developer cases are missing.
- **Acceptance criteria:** Three new options added to CASE_OPTIONS with tests; UI wraps cleanly at 375px.

## 37. Favourites and recently used tools

- **Difficulty:** Medium
- **Labels:** enhancement
- **Description:** Planned improvement.
- **Acceptance criteria:** Stored only in localStorage (failure-safe); shown on home; privacy policy updated to mention it; tests.

## 38. Keyboard shortcuts and a command palette

- **Difficulty:** Hard
- **Labels:** enhancement, accessibility
- **Description:** Planned improvement.
- **Acceptance criteria:** '/' focuses search; palette navigates to tools; discoverable help dialog; screen-reader tested; no conflicts with browser or tool shortcuts.

## 39. Progressive Web App and offline support

- **Difficulty:** Hard
- **Labels:** enhancement
- **Description:** Planned improvement; tools already work locally and could work offline.
- **Acceptance criteria:** Web app manifest and a service worker caching built assets; works offline after first load; update flow documented; Lighthouse PWA checks pass.

## 40. Internationalization groundwork

- **Difficulty:** Hard
- **Labels:** enhancement
- **Description:** UI strings are hard-coded in English.
- **Acceptance criteria:** Strings extracted behind a small typed i18n layer without a heavy dependency; language selector; one additional language as proof; lang attribute updates.

## 41. Add Lighthouse CI budget

- **Difficulty:** Medium
- **Labels:** performance, tooling
- **Description:** Performance has not been measured in CI.
- **Acceptance criteria:** Lighthouse CI on pull requests with budgets for performance, accessibility and best practices; results documented.

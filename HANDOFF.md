# HANDOFF

## 2026-11-28 12:20 · claude · deps/postcss-override · temporary fresh clone
- Done: raised the `postcss` override under `next` from 8.5.20 to 8.5.34 to clear the remaining medium advisory.
- Validated: `npm run verify` and `npm run audit:deps` pass locally (247 pytest, 3 web tests).
- Open / next: PR #7 (demo video link) is still left for Evaldas to decide.
- Risk: none beyond the hosting note in the entry below.

## 2026-11-28 12:00 · claude · deps/security-updates-2026-11 · temporary fresh clone
- Done: cleared the high and critical dependency advisories. `next` 16.4.6, `react`, `react-dom` and `react-server-dom-webpack` 19.3.1, `vite` 8.4.0, `wrangler` 4.169.0, `@cloudflare/vite-plugin` 1.70.2, `vinext` 1.4.7, `@vitejs/plugin-rsc` 0.5.39; `httpx2` and `httpcore2` 2.12.0, `certifi` 2026.11.20. `app/page.tsx` now spells out the full page title, because vinext 1.x follows Next.js: a layout title template does not apply to a page in the same route segment. `tests/web/rendered-html.test.mjs` gives Node an empty stand-in for `cloudflare:workers`. The `start` script now runs `vite preview`.
- Validated: `npm run verify` and `npm run audit:deps` pass locally (247 pytest, 3 web tests). `vite preview` serves `/` with 200, the expected title and the security headers.
- Open / next: Dependabot PRs #12 to #22 are superseded by this change. PR #7 (demo video link) is left for Evaldas to decide.
- Risk: not validated on OpenAI Sites hosting. Check a preview deploy before the next production deploy. `vinext start` no longer works under plain Node, because the built worker imports `cloudflare:workers`.

# Changelog — siro-admin-nuxt

## [Unreleased]

### Fixed
- Footer `CORE_VERSION` 1.6.4 → 1.6.7 (current sirosoft/core release,
  2026-12-24 security patch); README mock footer v1.6.2 → v1.6.7.
  README installer link pointed at the private siro-installer repo
  (404 for the public); now links to https://sirophp.com/install.
- `/favicon.svg` 404 root cause: `srcDir: "src/"` made Nuxt look for
  static assets in `src/public`, so repo-root `public/` (favicon.svg,
  logo.svg, `_headers`) never reached the build output. `nuxt.config.ts`
  now sets `dir.public` to `../public`.

### Changed
- Footer core version bumped 1.6.2 → 1.6.4 (siro-core v1.6.4 released
  2026-12-05). Live audit 2026-12-05 found admin-nuxt.sirophp.com still
  serving a stale 2026-09-18 build (footer core 1.0.6); redeploying
  master (PR #3/#4 + this) brings the corrected footer and favicon.

## [1.0.2] - 2026-12-02

### Fixed
- API contract (`docs/openapi.json`) restored to the real backend surface
  (SiroPHP skeleton 1.2.0 / siro-core 1.6.2): added the missing
  `/api/auth/verify-email/resend`, `/api/server/info` and `/api/upload/avatar`
  endpoints, removed the phantom `/api/health` (health lives at root
  `/health`, `/health/live`, `/health/ready`), documented the root health
  probes with their real response shapes, and added the
  `cf-turnstile-response` field the auth calls actually send.
- Footer status probe used `/health/ready` without a token, which the
  skeleton answers with 401 (that route requires auth) — the footer always
  reported the API as offline. It now probes the public `/health/live`.
  Footer versions corrected (app 1.0.2, core 1.6.2; were 1.0.1 / 1.0.6).
- SVG uploads are rejected client-side (matching the core 1.6.2 server
  allowlist, which dropped SVG as a stored-XSS vector) with a clear message
  naming the allowed types (jpg, jpeg, png, gif, webp), instead of failing
  with a bare 422.
- Fresh-clone `npm test` / `npm run lint` failed (missing generated
  `.nuxt/`): `pretest` / `prelint` now run `nuxt prepare` first.
- Lint is green again (0 errors): `import/first` exempted for Nuxt's
  `definePageMeta`-first convention, unused imports/vars removed,
  `any` replaced with real types, `require()` in `tailwind.config.ts`
  replaced with ESM imports.
- Verified against backend `sirosoft/core ^1.6.2` (was `^1.0.7`).

### Changed
- Regenerated `src/types/api.ts` from the corrected spec.
- Package version 1.0.2 (was 1.0.0; CHANGELOG already claimed 1.0.1).

## [1.0.1] - 2026-09-13

### Fixed (via backend)
- File uploads (`upload.service.ts`, multipart/form-data) were rejected
  with 415 by backends on sirosoft/core ≤1.0.6. Requires backend
  `sirosoft/core ^1.0.7` — no template code change needed (verified:
  vitest 39 green).

## [1.0.0] - 2026-06-15

### Added
- Initial release of Siro Admin Nuxt
- Enterprise dashboard with stats cards and charts
- JWT auth with access + refresh token rotation
- 6 full CRUD modules: Users, Orders, Products, Posts, Categories, Tags
- Rich text editor (Tiptap), image upload, dark mode
- TanStack Vue Query, Pinia state management
- Auto-generated OpenAPI types
- E2E tests with Playwright, unit tests with Vitest
- Docker support

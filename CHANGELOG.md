# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - Pending release

### Added

- Bun monorepo workspace (`apps/web`, `apps/api`, `apps/worker`) with strict TypeScript and `packageManager` pinned to `bun@1.4.4`.
- SvelteKit bilingual web interface (`en` / `es`) with Tailwind CSS v4 and an accessible language toggle.
- Elysia HTTP API with `GET /api/v1/health` returning `{"status":"ok"}` and OpenAPI documentation.
- Independent worker entry point (`apps/worker`) with `--check` mode requiring no Docker or database.
- Static analysis (`biome check`, `svelte-check`, `tsc --noEmit`), Bun API unit tests, and Playwright browser tests.
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) on `ubuntu-latest` with immutable action SHAs and failure artifact uploads.
- Playwright failure diagnostics with screenshots (`only-on-failure`), traces (`retain-on-failure`), and CI HTML reports.
- Repository documentation (`README.md`, `docs/`, and release notes in `docs/releases/0.1.0.md`).

### Changed

- Pinned `@types/bun` to `^1.4.5` in `apps/api` and `apps/worker` and aligned workspace and OpenAPI versions to `0.1.0`.
- Upgraded `actions/checkout` in CI to `v7.0.1` (`3d3c42e5aac5ba805825da76410c181273ba90b1`) to resolve the Node.js 20 deprecation warning.

### Fixed

- Synchronized `document.documentElement.lang` with the active application locale and updated the language toggle `aria-label` to communicate the language-switching action.
- Configured Playwright to use `channel: "chromium"` and `headless: true` for compatibility with Windows Smart App Control.

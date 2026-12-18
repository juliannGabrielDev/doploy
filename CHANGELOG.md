# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Bun monorepo workspace (`apps/web`, `apps/api`, `apps/worker`) with strict TypeScript and `packageManager` pinned to `bun@1.4.4`.
- SvelteKit bilingual web shell (`en` / `es`) with Tailwind CSS v4 and accessible language toggle.
- Elysia HTTP API with `GET /api/v1/health` and OpenAPI documentation.
- Independent worker entry point with `--check` mode (no Docker or database required).
- Static validation (`biome check`, `svelte-check`, `tsc --noEmit`), Bun API unit tests, and Playwright end-to-end tests.
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) on `ubuntu-latest` with pinned action SHAs and failure diagnostic artifact uploads.

### Changed

- Pinned `@types/bun` to `^1.4.5` in `apps/api` and `apps/worker` and aligned workspace and OpenAPI versions to `0.1.0`.

### Fixed

- Synchronized `document.documentElement.lang` with the active application locale and updated the language toggle `aria-label` to describe the switching action.
- Configured Playwright to use `channel: "chromium"` and `headless: true` for Windows compatibility, with failure screenshots, traces, and CI HTML reports.

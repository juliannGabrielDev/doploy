# Doploy

[![CI](https://github.com/juliannGabrielDev/doploy/actions/workflows/ci.yml/badge.svg)](https://github.com/juliannGabrielDev/doploy/actions/workflows/ci.yml)

Lightweight, open-source, self-hosted deployment platform for single-host Docker environments.

> **Status:** Development foundation (`0.1.0` prerelease). Not production-ready.

## Project Overview

Doploy is designed to manage Docker deployments, health checks, and rollbacks on a single host from one web interface.

- **Implemented:** Bun monorepo (`apps/web`, `apps/api`, `apps/worker`), bilingual SvelteKit shell (`en` / `es`) with Tailwind CSS v4, Elysia `GET /api/v1/health` with OpenAPI documentation, independent worker `--check` mode, static checks, unit tests, Playwright e2e tests, and GitHub Actions CI.
- **Under development:** Authentication, SQLite persistence, Dockerode `ContainerProvider`, deployment queue, Traefik routing, and live metrics.

## Prerequisites

- [Bun](https://bun.sh/) `1.4.4` (declared via `packageManager: "bun@1.4.4"`)
- Git
- Playwright Chromium browser (for end-to-end tests)

Docker and SQLite are **not** required for foundation validation.

## Fresh Installation

```bash
git clone https://github.com/juliannGabrielDev/doploy.git
cd doploy
bun install --frozen-lockfile
```

## Development

| Command | Description | Local URL / Behavior |
| --- | --- | --- |
| `bun run dev` | Run web, API, and worker in development mode | Starts all workspace dev scripts |
| `bun run dev:web` | Start SvelteKit dev server | `http://127.0.0.1:5173` |
| `bun run dev:api` | Start Elysia API server | `http://127.0.0.1:3001` (`/api/v1/health`, `/openapi`) |
| `bun run dev:worker` | Run worker entry point | Starts Bun in watch mode and prints the idle status. Use `bun run worker:check` for a one-shot check. |

## Validation

| Command | Purpose |
| --- | --- |
| `bun run check` | Run Biome lint/format, `svelte-check`, and `tsc --noEmit` across all workspaces |
| `bun run test` | Run Bun unit tests (`apps/api`) |
| `bun run build` | Build `@doploy/worker`, `@doploy/api`, and `@doploy/web` |
| `bun run worker:check` | Run worker `--check` mode without Docker or SQLite (exits `0`) |

## End-to-End Testing

Install the full Chromium browser before running Playwright tests:

- **Windows:** `bunx playwright install chromium`
- **Linux:** `bunx playwright install --with-deps chromium`

`playwright.config.ts` uses `channel: "chromium"` and `headless: true` to run full Chromium cleanly on Windows without relying on the standalone headless shell.

Build the web application before running preview-based end-to-end tests:

```bash
bun run build
bun run test:e2e
```

## Diagnostic Reports

Playwright captures diagnostics on failure:

- **Screenshots:** `test-results/<test-name>/test-failed-1.png` (`only-on-failure`)
- **Traces:** `test-results/<test-name>/trace.zip` (`retain-on-failure`)
- **HTML reports:** `playwright-report/index.html` (generated automatically in CI)

Inspect a local HTML report or trace:

```bash
bunx playwright show-report
bunx playwright show-trace <path-to-trace.zip>
```

To generate an HTML report locally:

```bash
bunx playwright test --reporter=html
```

## Continuous Integration

GitHub Actions ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs on `push` and `pull_request` to `main`, plus `workflow_dispatch`, on `ubuntu-latest` with Bun `1.4.4`:

1. `bun install --frozen-lockfile`
2. `bun run check`
3. `bun run test`
4. `bun run build`
5. `bun run worker:check`
6. `bunx playwright install --with-deps chromium`
7. `bun run test:e2e`

On failure, `playwright-report/` and `test-results/` are uploaded as workflow artifacts for 7 days.

## Dependency Policy

- `packageManager` is pinned to `bun@1.4.4` to match CI.
- `@types/bun` is pinned to `^1.4.5` in `apps/api` and `apps/worker` (avoiding floating `"latest"` tags).

## Project Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Development Standards](docs/DEVELOPMENT_STANDARDS.md)
- [Project Status](docs/PROJECT_STATUS.md)
- [Changelog](CHANGELOG.md)
- [Release Notes (v0.1.0)](docs/releases/0.1.0.md)

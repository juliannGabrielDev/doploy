# Doploy

Lightweight, open-source, self-hosted deployment platform for single-host Docker environments.

> **Status:** Under development (foundation workspace).

## Requirements

- [Bun](https://bun.sh/) (tested with `1.4.4`)

## Setup

Install workspace dependencies:

```bash
bun install
```

For reproducible installs from the lockfile:

```bash
bun install --frozen-lockfile
```

## Workspace Structure

- `apps/web` — SvelteKit + Tailwind CSS dashboard shell (English and Spanish UI)
- `apps/api` — Elysia HTTP API with `GET /api/v1/health` and OpenAPI documentation
- `apps/worker` — Background worker entry point with `--check` mode

## Commands

| Command | Description | Expected result |
| --- | --- | --- |
| `bun run dev` | Run web, API, and worker in development mode | Local dev servers start |
| `bun run check` | Run Biome, Svelte diagnostics, and TypeScript typechecks | Exits `0` with no errors |
| `bun run test` | Run Bun unit tests (`apps/api`) | All tests pass |
| `bun run test:e2e` | Run Playwright browser tests against `apps/web` preview | Language toggle test passes |
| `bun run build` | Build `apps/web`, `apps/api`, and `apps/worker` | Production artifacts created |
| `bun run worker:check` | Run worker check mode without Docker or SQLite | Exits `0` |

## Continuous Integration

GitHub Actions (`.github/workflows/ci.yml`) runs `bun install --frozen-lockfile`, `bun run check`, `bun run test`, `bun run build`, `bun run worker:check`, and `bun run test:e2e` on `ubuntu-latest` with Bun `1.4.4` and full Chromium.

### Failure Reports

Playwright captures screenshots (`only-on-failure`) and traces (`retain-on-failure`) under `test-results/`, and generates an HTML report under `playwright-report/` in CI. To inspect a local trace or HTML report:

```bash
bunx playwright show-report
```


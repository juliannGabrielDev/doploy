# Doploy | Project status

**2026-12-18 · DOPLOY-FIX-002 complete · Ready for release/0.1.0 commit (publication pending)**

## Verified implementation

- **Repository:** `https://github.com/juliannGabrielDev/doploy`
- **Verified `main` revision:** `823aa64a2ee65200b22b85c18e5d65b683bc7efa`
- **Merged pull request:** `https://github.com/juliannGabrielDev/doploy/pull/1` (`DOPLOY-FIX-001`)
- **Current branch:** `release/0.1.0` (branched from `823aa64a2ee65200b22b85c18e5d65b683bc7efa`)
- **Runtime:** Bun `1.4.4` (`packageManager: "bun@1.4.4"`)
- **Version:** `0.1.0` across root, `@doploy/web`, `@doploy/api`, `@doploy/worker`, OpenAPI metadata, and `bun.lock` workspace entries.

### Completed foundation tasks

- `DOPLOY-INIT-001` — Established Bun monorepo workspace, SvelteKit bilingual UI shell, Elysia `/api/v1/health` with OpenAPI, independent worker `--check` mode, static checks, unit tests, and Playwright setup.
- `DOPLOY-OPS-001` — Created `.github/workflows/ci.yml` for `ubuntu-latest` with Bun `1.4.4` and full Chromium.
- `DOPLOY-OPS-002` — Added Playwright failure diagnostics (screenshots, traces, CI HTML report), pinned GitHub Actions SHAs (`persist-credentials: false`), audited `.gitignore`, and performed pre-commit audit.
- `DOPLOY-AUDIT-001` — Independent foundation review identifying `AUDIT-001` through `AUDIT-005`.
- `DOPLOY-FIX-001` — Resolved all five audit findings (status reconciliation, `html[lang]` sync + accessible toggle label + keyboard e2e, pinned `@types/bun` + `packageManager`, `0.1.0` version alignment + `CHANGELOG.md`, complete `README.md`). Merged via PR `#1`.
- `DOPLOY-OPS-003` — Prepared `v0.1.0` release notes (`docs/releases/0.1.0.md`), versioned `CHANGELOG.md`, and updated `docs/ROADMAP.md`, `README.md`, and `docs/PROJECT_STATUS.md`.
- `DOPLOY-FIX-002` — Resolved Windows CRLF vs LF Biome failures by finalizing `.gitattributes` (`* text=auto eol=lf`, Windows script exceptions, binary rules), adding `.editorconfig`, setting `formatter.lineEnding: "lf"` in `biome.json`, normalizing 10 tracked CRLF files (pure `\r\n` → `\n`), auditing the 3 untracked task specs (`DOPLOY-FIX-001.md`, `DOPLOY-OPS-001.md`, `DOPLOY-OPS-002.md` — all classified `KEEP WITH CORRECTIONS` for EOL/trailing LF normalization), and documenting the cross-platform line-ending policy in `docs/DEVELOPMENT_STANDARDS.md`.

### Verified remote CI history

- **Post-merge `main` run (PR `#1`):** `https://github.com/juliannGabrielDev/doploy/actions/runs/50366038315` on `823aa64a2ee65200b22b85c18e5d65b683bc7efa` — Passed (`ubuntu-latest`, Bun `1.4.4`).
- **Previous CI run:** `https://github.com/juliannGabrielDev/doploy/actions/runs/50235670584` on `ac60b86283bebf4c086645773bc7e818a58dc592` — Passed; Node.js 20 deprecation warning resolved by upgrading `actions/checkout` to `v7.0.1`.
- **Windows Playwright resolution:** Resolved earlier via `channel: "chromium"` and `headless: true` in `playwright.config.ts`.

### Local verification (`DOPLOY-FIX-002`, 2026-12-18)

| Check | Command | Outcome |
| --- | --- | --- |
| Frozen-lockfile install | `bun install --frozen-lockfile` | Passed (`exit 0`) |
| Biome format & lint | `bun run check:biome` | Passed (`exit 0`, 0 errors) |
| Svelte diagnostics | `bun run check:svelte` | Passed (`0 errors, 0 warnings`) |
| TypeScript checks | `bun run typecheck` | Passed (`exit 0`) |
| Combined static checks | `bun run check` | Passed (`exit 0`) |
| Unit tests | `bun run test` (`bun test apps/api`) | Passed (`1 pass, 0 fail`) |
| Production builds | `bun run build` (`@doploy/worker`, `@doploy/api`, `@doploy/web`) | Passed (`exit 0`) |
| Worker check mode | `bun run worker:check` | Passed (`exit 0`, no Docker/DB) |
| Browser e2e | `bun run test:e2e` (`channel: "chromium"`, `headless: true`) | Passed (`1 passed`) |

### Release preparation status

- `docs/releases/0.1.0.md` and `CHANGELOG.md` are prepared on `release/0.1.0` and await commit, PR/merge, tagging (`v0.1.0`), and GitHub prerelease publication.
- No GitHub Release, tag, or package publication has occurred.

## Context handoff (for future agents)

- **Baseline:** `main` at `823aa64a2ee65200b22b85c18e5d65b683bc7efa` (CI run `50366038315` passed). Release prep edits are uncommitted on `release/0.1.0`.
- **Implemented:** Bun `1.4.4` monorepo with `apps/web` (SvelteKit 2 + Svelte 5 + Tailwind v4, `en`/`es` i18n with `html[lang]` sync), `apps/api` (Elysia `GET /api/v1/health` + OpenAPI `0.1.0`), `apps/worker` (`--check` exit `0`), Biome, `svelte-check`, `tsc`, Bun tests, Playwright e2e, and GitHub Actions CI.
- **Approved architecture:** Single-host Docker deployment platform with modular monolith (`apps/web`, `apps/api`, `apps/worker`), planned shared packages (`packages/database`, `packages/docker`, `packages/shared`, `packages/config`, `packages/ui`), SQLite + Drizzle ORM, Better Auth, Dockerode behind `ContainerProvider`, Traefik, REST + SSE.
- **Not yet implemented:** Authentication, SQLite/Drizzle persistence, Dockerode integration, deployment queue, rollback, Traefik routing, GitHub webhooks, Let's Encrypt TLS, live monitoring/metrics.
- **Key docs:** `AGENTS.md`, `README.md`, `CHANGELOG.md`, `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/TECH_STACK.md`, `docs/DEVELOPMENT_STANDARDS.md`, `docs/ROADMAP.md`, `docs/releases/0.1.0.md`.
- **Known limitations / deferred:** No license selected (do not add license text or badges). Linux test distribution, administrator/secret recovery procedures, and rollback image retention remain open.
- **Unverified assumptions:** `release/0.1.0` edits have not been pushed or executed on remote CI yet. SQLite, Better Auth, and Dockerode compatibility with Bun `1.4.4` remain unverified.
- **Next milestone (`0.2.0` prerequisites):** After publishing `v0.1.0` as a prerelease, start `0.2.0` (Core infrastructure) by validating SQLite + Drizzle migrations in a new `packages/database` workspace package, then Better Auth single-admin provisioning and encrypted secrets storage.

## Deferred decisions

License selection is pending. Do not add license text or select a package license. Linux distribution testing, recovery procedures, and rollback image retention remain open.

## Next action

Review `release/0.1.0`, commit and push to open a release PR to `main`, verify CI passes, update the `0.1.0` release date in `CHANGELOG.md` when publishing, and create the `v0.1.0` annotated tag and GitHub **prerelease**.

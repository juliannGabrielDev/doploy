# Doploy | Project status

**2026-12-18 · DOPLOY-FIX-001 implemented · Next target 0.1.0 (unreleased)**

## Verified implementation

- **Repository:** `https://github.com/juliannGabrielDev/doploy`
- **Completed foundation tasks:** `DOPLOY-INIT-001`, `DOPLOY-OPS-001`, `DOPLOY-OPS-002`, `DOPLOY-AUDIT-001`, `DOPLOY-FIX-001`
- **Audited baseline revision:** `ac60b86283bebf4c086645773bc7e818a58dc592` (`main`)
- **Current branch:** `fix/foundation-audit` (branched from `ac60b86283bebf4c086645773bc7e818a58dc592`)
- **Runtime:** Bun `1.4.4` (`packageManager: "bun@1.4.4"`)

### Previously verified remote CI

- **Run:** `https://github.com/juliannGabrielDev/doploy/actions/runs/50235670584` (on `ac60b86283bebf4c086645773bc7e818a58dc592`, `ubuntu-latest`, Bun `1.4.4`).
- All CI steps passed, and the Node.js 20 deprecation warning was resolved by upgrading `actions/checkout` to `v7.0.1`.
- **Windows Playwright resolution:** Resolved earlier by configuring `channel: "chromium"` and `headless: true` in `playwright.config.ts`.

### DOPLOY-FIX-001 changes awaiting remote verification

- **AUDIT-001:** Reconciled `docs/PROJECT_STATUS.md` with actual Git history and remote CI evidence.
- **AUDIT-002:** Synchronized `document.documentElement.lang` with the active locale in `apps/web/src/routes/+page.svelte`, improved toggle `aria-label` in `apps/web/src/lib/i18n.ts`, and extended `tests/e2e/language-toggle.spec.ts` (including `html[lang]` and keyboard `Enter` activation).
- **AUDIT-003:** Replaced `@types/bun: "latest"` with `"^1.4.5"` in `apps/api/package.json` and `apps/worker/package.json`, and added `"packageManager": "bun@1.4.4"` to root `package.json`.
- **AUDIT-004:** Aligned workspace and OpenAPI versions to `0.1.0` and added `CHANGELOG.md` (`[Unreleased]`).
- **AUDIT-005:** Updated `README.md` with full setup, development, validation, e2e, diagnostic, and CI documentation.

### Local verification (2026-12-18)

| Check | Command | Outcome |
| --- | --- | --- |
| Frozen-lockfile install | `bun install --frozen-lockfile` | Passed (`exit 0`) |
| Static checks | `bun run check` (`biome check .`, `svelte-check`, `tsc --noEmit`) | Passed (`exit 0`) |
| Unit tests | `bun run test` (`bun test apps/api`) | Passed (`1 pass, 0 fail`) |
| Production builds | `bun run build` (`@doploy/worker`, `@doploy/api`, `@doploy/web`) | Passed (`exit 0`) |
| Worker check mode | `bun run worker:check` | Passed (`exit 0`, no Docker/DB) |
| Browser e2e | `bun run test:e2e` (`channel: "chromium"`, `headless: true`) | Passed (`1 passed`) |

## Deferred decisions

License selection is pending. Do not add license text or select a package license. Linux distribution testing, recovery procedures and rollback image retention remain open.

## Next action

Commit and push `fix/foundation-audit`, open a pull request to `main`, and verify the resulting GitHub Actions `CI` run before proceeding to `0.1.0` release publication (`DOPLOY-OPS-003`).

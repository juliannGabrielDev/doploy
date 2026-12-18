# Doploy | Project status

**2026-12-17 · DOPLOY-OPS-002 implemented · Next target 0.1.0**

## Verified baseline

- **Date:** 2026-12-17
- **Task IDs:** `DOPLOY-INIT-001`, `DOPLOY-OPS-001`, `DOPLOY-OPS-002`
- **Inspected revision:** No Git commit history (`git rev-parse --short HEAD` failed; repository is ready for initial commit).
- **Runtime:** Bun `1.4.4` on Windows.

### Changed paths (DOPLOY-OPS-002)

- `playwright.config.ts`
- `.github/workflows/ci.yml`
- `.gitignore`
- `README.md`
- `docs/PROJECT_STATUS.md`

### Local verification results

| Check | Command | Outcome |
| --- | --- | --- |
| Frozen-lockfile install | `bun install --frozen-lockfile` | Passed (`exit 0`) |
| Static checks | `bun run check` (`biome check .`, `svelte-check`, `tsc --noEmit`) | Passed (`exit 0`) |
| Unit tests | `bun run test` (`bun test apps/api`) | Passed (`1 pass, 0 fail`) |
| Production builds | `bun run build` (`@doploy/worker`, `@doploy/api`, `@doploy/web`) | Passed (`exit 0`) |
| Worker check mode | `bun run worker:check` | Passed (`exit 0`, no Docker/DB) |
| Browser e2e | `bun run test:e2e` (`channel: "chromium"`, `headless: true`) | Passed (`1 passed`) |

### Playwright diagnostic verification

- Verified with a temporary controlled failure test under `CI=true`:
  - Screenshot captured: `test-results/.../test-failed-1.png`
  - Trace retained: `test-results/.../trace.zip`
  - HTML report generated: `playwright-report/index.html`
- Temporary failure fixture was removed afterward and `bun run test:e2e` passed.

### GitHub Actions dependency decisions

- `actions/checkout`: pinned to `11bd71901bbe5b1630ceea73d27597364c9af683` (`v4.2.2`) with `persist-credentials: false`.
- `oven-sh/setup-bun`: pinned to `0c5077e51419868618aeaa5fe8019c62421857d6` (`v2.2.0`).
- `actions/upload-artifact`: pinned to `65c4c4a1ddee5b72f698fdd19549f0f0fb45cf08` (`v4.6.0`) with `if-no-files-found: ignore` and `retention-days: 7`.

### Repository audit findings

- All tracked candidates (`git ls-files --others --exclude-standard`) are expected source, config, lockfile, and documentation files.
- `node_modules/`, `.svelte-kit/`, `dist/`, `build/`, `playwright-report/`, and `test-results/` are properly ignored.
- No secrets, credentials, or unintended binaries are present.

### Remaining risks

- Remote GitHub Actions execution on `ubuntu-latest` has not been observed yet (no commit/push performed).

## Deferred decisions

License selection is pending. Do not add license text or select a package license. Linux test distribution, recovery procedures and rollback image retention remain open.

## Next action

Create the initial commit and push to `main`, then verify the first GitHub Actions `CI` run on `ubuntu-latest` before marking `0.1.0` complete.

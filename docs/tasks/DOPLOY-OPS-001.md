# [DOPLOY-OPS-001] — Establish continuous integration and validate the foundation (L3)

## Role and project context

Act as a senior DevOps and TypeScript engineer working on
Doploy, an open-source, self-hosted deployment platform.

Read AGENTS.md and all relevant documentation under docs/
before modifying the repository.

## Current state

DOPLOY-INIT-001 has been implemented locally.

The reported environment uses Bun 1.4.4 on Windows.

The following checks passed locally:

- Frozen-lockfile installation.
- Biome and TypeScript checks.
- Svelte diagnostics.
- API unit tests.
- Production builds.
- HTTP health endpoint.
- Independent worker check mode.

Playwright failed to launch Chromium on Windows with:

browserType.launch: spawn UNKNOWN

Browser acceptance remains unverified.

Inspect the current working tree, Git history, existing
scripts and configuration before proceeding.

## Objective

Establish a reproducible GitHub Actions CI pipeline and
prepare the repository for the 0.1.0 foundation milestone.

## Requirements

1. Create .github/workflows/ci.yml.

2. Configure execution on pushes and pull requests
   targeting the default branch, plus workflow_dispatch.

3. Use a Linux runner and the project's tested Bun version.

4. Execute the following checks:

   bun install --frozen-lockfile
   bun run check
   bun run test
   bun run build
   bun run worker:check
   bun run test:e2e

5. Install Chromium and its required Linux dependencies
   using the project's installed Playwright version.

6. Review playwright.config.ts and ensure the web server
   starts automatically in CI without requiring Docker
   or a database.

7. Ensure browser tests verify both English and Spanish
   rendering and the language toggle.

8. Upload Playwright reports and diagnostic artifacts
   when browser tests fail.

9. Configure explicit job timeouts and concurrency controls.

10. Use minimal GitHub Actions permissions.

## Failure modes and security

- Do not suppress failing tests.
- Do not use continue-on-error to bypass validation.
- Do not introduce unnecessary secrets.
- Do not configure deployment or publishing workflows.
- Do not change application behavior solely to satisfy CI.
- Preserve existing user changes.

## Acceptance criteria

AC-001 — A valid GitHub Actions workflow exists.

AC-002 — Dependencies are installed using the committed
lockfile and the tested Bun version.

AC-003 — Static checks, unit tests, builds and worker
validation are included and enforce failure.

AC-004 — Browser tests are configured to run on Linux
with Chromium and verify both supported languages.

AC-005 — Failure diagnostics are available without
exposing sensitive information.

AC-006 — README.md and docs/PROJECT_STATUS.md reflect
the actual implementation and verification results.

## Boundaries

Do not implement authentication, SQLite, Docker integration,
deployment queues or additional product features.

Do not select a license.

Do not commit, push, tag, publish or deploy.

Do not claim that GitHub Actions passed unless a real
workflow execution has been observed.

Do not declare version 0.1.0 released.

## Deliverables and final report

- List changed files.
- Explain workflow design decisions.
- Report actual validation commands and outcomes.
- Distinguish local verification from remote CI execution.
- Report each acceptance criterion individually.
- Identify remaining blockers.
- Provide recommended Git commands for the initial commit
  and push, without executing them.
- Recommend the next smallest verifiable task.

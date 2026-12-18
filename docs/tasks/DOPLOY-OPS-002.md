# [DOPLOY-OPS-002] — Harden CI diagnostics and audit repository readiness before the initial commit (L3)

## Role and project context

Act as a senior DevOps and TypeScript engineer responsible
for repository quality, CI reliability and development
workflow security.

You are working on Doploy, an open-source, self-hosted
deployment platform.

Read AGENTS.md and all relevant documentation under docs/
before making changes.

Pay particular attention to:

- docs/PROJECT_CONTEXT.md
- docs/ARCHITECTURE.md
- docs/TECH_STACK.md
- docs/DEVELOPMENT_STANDARDS.md
- docs/PROJECT_STATUS.md
- docs/ROADMAP.md

Preserve existing architectural decisions and user changes.

## 1. Current state

The following tasks have been implemented locally:

- DOPLOY-INIT-001 — Foundation workspace.
- DOPLOY-OPS-001 — GitHub Actions CI workflow.

The current technology stack includes:

- Bun 1.4.4
- TypeScript
- SvelteKit
- Tailwind CSS
- Elysia
- Biome
- Playwright

All reported local validation commands currently pass.

Playwright uses the full Chromium browser through:

channel: "chromium"
headless: true

This configuration resolves a Windows Smart App Control
issue affecting the standalone Chromium Headless Shell.

Preserve this configuration.

The repository is expected to have no initial commit yet.
Verify this assumption before proceeding.

The current target is version 0.1.0.

## 2. Objective

Prepare the repository for its initial commit by completing
three independent improvements:

1. Improve Playwright failure diagnostics.
2. Review and harden GitHub Actions dependencies.
3. Audit .gitignore and repository contents.

Keep the implementation minimal, maintainable and
appropriate for the current project maturity.

## 3. Task A — Improve Playwright diagnostics

Inspect playwright.config.ts and the existing CI workflow.

Implement the following behavior:

- Use the list reporter during local development.
- Use both list and HTML reporters in CI.
- Prevent the HTML report from opening automatically in CI.
- Capture screenshots only when a test fails.
- Retain Playwright traces only when a test fails.
- Preserve the existing Chromium channel.
- Preserve headless execution.
- Preserve the existing webServer configuration unless
  a verified problem requires a change.

Use this configuration as a reference, adapting it to the
existing implementation:

reporter: process.env.CI
  ? [["list"], ["html", { open: "never" }]]
  : "list"

use: {
  channel: "chromium",
  headless: true,
  screenshot: "only-on-failure",
  trace: "retain-on-failure",
}

Ensure generated reports are compatible with the existing
GitHub Actions artifact upload paths.

Review the following directories:

- playwright-report/
- test-results/

Keep artifact retention at seven days.

Review whether if-no-files-found should use "warn"
instead of "ignore" when diagnostics are expected.

Avoid misleading warnings when a workflow fails before
Playwright has started.

Do not enable video recording or automatic test retries
unless justified by an existing requirement.

Do not introduce external reporting services.

### Diagnostic verification

Perform a controlled local failure test using a temporary
test fixture or another isolated mechanism.

Verify that:

- A failing test produces a screenshot.
- A failing test produces a trace.
- An HTML report is generated under CI conditions.
- Generated artifacts are stored in the expected paths.
- Successful validation still passes afterward.

Remove temporary test fixtures after verification.

Do not permanently weaken or modify existing assertions.

Use synthetic test data and avoid capturing sensitive
information.

## 4. Task B — Review GitHub Actions dependencies

Inspect .github/workflows/ci.yml.

The currently reported actions are:

- actions/checkout@v4
- oven-sh/setup-bun@v2
- actions/upload-artifact@v4

Consult the official upstream repositories, release notes
and GitHub documentation.

For each action:

1. Identify the currently configured version.
2. Identify the latest compatible stable release.
3. Review deprecation notices and runtime requirements.
4. Review relevant breaking changes.
5. Determine whether an upgrade is appropriate.
6. Pin the selected release to its verified full-length
   immutable Git commit SHA.
7. Add an inline comment identifying the human-readable
   release version.

Expected format:

uses: owner/action@<verified-full-commit-sha> # vX.Y.Z

Never invent commit SHAs, release versions or compatibility
claims.

Verify that every SHA belongs to the official upstream
repository and corresponds to the intended release.

If official release information cannot be verified,
preserve the existing reference and document the reason.

Do not blindly upgrade dependencies.

### Workflow requirements

Preserve the following behavior:

- Push events targeting main.
- Pull requests targeting main.
- Manual workflow dispatch.
- Minimal contents: read permissions.
- Concurrency cancellation.
- Existing 15-minute timeout.
- Ubuntu runner.
- Bun 1.4.4.
- Frozen-lockfile installation.
- Static checks.
- Unit tests.
- Production builds.
- Worker verification.
- Full Chromium installation.
- End-to-end tests.
- Failure artifact collection.

Review whether checkout should explicitly disable
credential persistence through persist-credentials: false.

Apply the change if compatible with the current workflow.

Do not introduce deployment jobs, publishing permissions,
new secrets or unrelated automation.

Do not add caching, matrix builds or Dependabot
configuration as part of this task.

## 5. Task C — Audit .gitignore

Inspect the existing .gitignore and the actual repository
structure before changing any patterns.

Ensure repository-specific generated files, dependencies,
temporary files and sensitive local configuration are
properly excluded.

Evaluate the following categories.

### Dependencies

- node_modules/
- Local package manager caches, if present.

### Build outputs

- dist/
- build/
- .svelte-kit/
- .vite/
- coverage/
- *.tsbuildinfo

### Playwright

- playwright-report/
- test-results/
- blob-report/
- playwright/.cache/

### Environment and secrets

- .env
- .env.*
- Local credentials.
- Private keys.
- Local authentication state.

Preserve intentional environment templates such as
.env.example.

### Logs and temporary files

- *.log
- Temporary development directories.
- Tool-generated cache directories.

### Operating system files

- .DS_Store
- Thumbs.db
- Desktop.ini

### Editors

Review IDE-specific files and distinguish personal
workspace settings from intentionally shared project
configuration.

Do not blanket-ignore useful shared editor configuration
without justification.

### Future infrastructure

Consider local SQLite databases, SQLite sidecar files,
local Docker volumes and development certificates where
applicable.

Avoid broad patterns that could accidentally exclude
future migration files, fixtures or infrastructure
configuration.

Only introduce patterns that are justified by the
repository or documented development plans.

### Files that must remain trackable

Explicitly verify that the following files and directories
remain eligible for version control:

- bun.lock
- package.json
- Workspace package.json files.
- TypeScript configuration files.
- Biome configuration.
- Playwright configuration.
- SvelteKit configuration.
- Source code.
- Test source files.
- .github/workflows/
- AGENTS.md
- README.md
- docs/
- .gitignore
- .env.example, if present.

Do not exclude lockfiles.

Do not ignore source directories or entire configuration
directories to conceal generated-file problems.

Organize .gitignore into clear, commented sections.

## 6. Pre-commit repository audit

Inspect the repository using read-only Git commands,
including:

git status --short --branch
git status --short --untracked-files=all
git ls-files --others --exclude-standard
git ls-files --cached
git status --ignored --short
git diff --check
git diff --cached --check

Use git check-ignore -v where appropriate to verify
individual ignore rules.

Account for a repository without Git history and for
untracked files that are invisible to git diff.

Review all files that would be included in the initial
commit.

Check for:

- Accidentally included dependencies.
- Generated build outputs.
- Test reports.
- Local environment configuration.
- Credentials and private keys.
- Hardcoded tokens.
- Machine-specific absolute paths.
- Unnecessary binary files.
- Unexpected large files.
- Temporary agent-generated files.
- Unrelated planning exports or archives.
- Missing essential project configuration.
- Inconsistent line endings or formatting.

Do not expose secret values in the report.

If credentials are discovered, report the affected path
and the type of sensitive material without printing its
contents.

Do not delete, move or overwrite user files during the
audit.

Report questionable files separately when a decision is
required.

## 7. Validation

Run all applicable validation commands:

bun install --frozen-lockfile
bun run check
bun run test
bun run build
bun run worker:check
bun run test:e2e

Additionally:

- Validate the workflow YAML with an appropriate existing
  tool when available.
- Verify the GitHub Actions references against their
  official releases.
- Verify Playwright failure artifact generation.
- Verify that generated files remain ignored after builds
  and tests.
- Verify that required source and configuration files
  remain trackable.
- Review the final repository inventory.

Do not install permanent development dependencies solely
for this audit.

Do not claim that remote GitHub Actions execution passed
without observing a real workflow run.

## 8. Acceptance criteria

AC-001 — Playwright provides useful failure diagnostics
through screenshots, traces and CI HTML reports.

AC-002 — Existing browser tests continue to pass using
full Chromium in headless mode.

AC-003 — GitHub Actions dependencies have been reviewed
against official sources and pinned to verified immutable
SHAs where possible.

AC-004 — The CI workflow preserves its existing validation
behavior and minimal permissions.

AC-005 — .gitignore excludes applicable generated files,
local configuration and sensitive development files.

AC-006 — Required source files, documentation, lockfiles
and configuration remain trackable.

AC-007 — The initial commit candidate inventory has been
reviewed for unintended files and sensitive information.

AC-008 — All applicable local validation commands pass.

AC-009 — Documentation accurately reflects the implemented
changes, validation evidence and outstanding work.

AC-010 — No Git staging, commit, push, tag, deployment or
release has been performed.

## 9. Documentation

Update docs/PROJECT_STATUS.md with:

- Task ID.
- Actual execution date.
- Inspected Git revision or absence of Git history.
- Changed files.
- Validation results.
- GitHub Actions dependency decisions.
- Playwright diagnostic verification.
- Repository audit findings.
- Remaining risks.
- Recommended next action.

Update README.md where necessary to explain how to run
tests and inspect failure reports.

Preserve existing verified project history.

Do not mark version 0.1.0 as released.

## 10. Strict boundaries

Do not:

- Execute git add.
- Create commits.
- Push changes.
- Create branches or tags.
- Modify Git remotes.
- Modify global Git configuration.
- Delete untracked user files.
- Disable Windows security controls.
- Select or add a license.
- Implement new application features.
- Introduce SQLite, Docker integration or authentication.
- Change the approved technology stack.
- Publish packages or deploy the application.
- Refactor unrelated application code.

## 11. Final report

Provide a structured report containing:

1. Executive summary.

2. Changed files and justification.

3. Playwright diagnostic verification results.

4. GitHub Actions dependency review table:
   - Action
   - Previous version
   - Selected version
   - Verified commit SHA
   - Official source
   - Reason for the decision

5. .gitignore changes and justification.

6. Initial commit audit:
   - Files eligible for inclusion.
   - Important ignored files.
   - Unexpected files.
   - Potential sensitive information.
   - Remaining concerns.

7. Validation command results.

8. Acceptance criteria matrix with Passed, Failed or
   Unverified status and supporting evidence.

9. Recommended Conventional Commit message.

10. Recommended Git commands for the initial commit
    and push, without executing them.

11. Final readiness verdict using exactly one of:

    READY FOR INITIAL COMMIT
    READY WITH OBSERVATIONS
    NOT READY FOR INITIAL COMMIT

Do not claim readiness if unresolved critical findings
remain.

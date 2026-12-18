# [DOPLOY-FIX-001] — Resolve foundation audit findings (L3)

## 1. Role and project context

Act as a senior software engineer responsible for
maintainability, accessibility, dependency management,
documentation and release readiness.

You are working on Doploy, an open-source, self-hosted
deployment platform for single-host Docker environments.

Your responsibility is to resolve all five findings from
the DOPLOY-AUDIT-001 foundation audit.

Keep changes focused, minimal and consistent with the
approved architecture.

Read the following files before modifying anything:

- AGENTS.md
- docs/PROJECT_CONTEXT.md
- docs/PROJECT_STATUS.md
- docs/ARCHITECTURE.md
- docs/TECH_STACK.md
- docs/DEVELOPMENT_STANDARDS.md
- docs/PROMPT_CONVENTIONS.md
- docs/ROADMAP.md
- README.md

Inspect the actual implementation before relying on
documented assumptions.

## 2. Current verified baseline

Previously audited revision:

ac60b86283bebf4c086645773bc7e818a58dc592

Repository:

https://github.com/juliannGabrielDev/doploy

Previously implemented tasks:

- DOPLOY-INIT-001 — Foundation workspace.
- DOPLOY-OPS-001 — Continuous integration.
- DOPLOY-OPS-002 — CI hardening and repository audit.
- DOPLOY-AUDIT-001 — Independent foundation review.

The latest previously verified CI execution was:

https://github.com/juliannGabrielDev/doploy/actions/runs/50235670584

All validation steps passed on Ubuntu with Bun 1.4.4.

The Node.js 20 deprecation warning was resolved by
upgrading actions/checkout to v7.0.1.

The approved technology stack includes:

- Bun workspaces
- Bun runtime
- Strict TypeScript
- SvelteKit
- Tailwind CSS 4
- Elysia
- Biome
- Playwright

The current release target is 0.1.0.

Version 0.1.0 has not been officially released.

## 3. Preflight inspection

Before implementation, inspect:

git status --short --branch
git branch --show-current
git rev-parse HEAD
git log -5 --oneline
git remote -v

Check for changes introduced after the audited revision.

Preserve existing user modifications and compatible
implementation work.

If the working tree is clean and the current branch is
main, create a short-lived branch:

git switch -c fix/foundation-audit

If the intended branch already exists, inspect it and
reuse it when appropriate.

Do not discard changes, reset history or overwrite
unrelated work.

Perform an initial validation where practical to
distinguish existing failures from regressions.

## 4. Finding AUDIT-001 — Outdated project status

Priority: Medium

The previous audit identified obsolete statements in
docs/PROJECT_STATUS.md claiming that:

- The repository has no Git history.
- The initial commit is pending.
- Remote CI has never executed.
- The initial push remains the next action.

These statements must be reconciled with the current
repository state.

### Requirements

Update docs/PROJECT_STATUS.md to reflect:

- Actual execution date.
- Current inspected revision.
- Current development branch.
- Completed foundation tasks.
- Initial repository publication.
- Successful GitHub Actions execution.
- Resolution of the Node.js 20 warning.
- Resolution of the Windows Playwright issue.
- DOPLOY-AUDIT-001 findings.
- DOPLOY-FIX-001 implementation results.
- Remaining release preparation work.

Preserve important historical information while keeping
the current status concise and easy to understand.

Separate the following categories clearly:

- Verified implementation.
- Local verification.
- Previously verified remote CI.
- Current changes awaiting remote verification.
- Deferred decisions.
- Next action.

Do not claim that the current changes have passed remote
CI unless a corresponding execution has been observed.

Keep licensing, Linux distribution testing, recovery
procedures and rollback image retention deferred.

Do not mark 0.1.0 as released.

## 5. Finding AUDIT-002 — HTML language accessibility

Priority: Low

The application currently supports English and Spanish,
but the HTML document retains lang="en" after switching
to Spanish.

Inspect:

- apps/web/src/app.html
- apps/web/src/lib/i18n.ts
- apps/web/src/routes/+layout.svelte
- apps/web/src/routes/+page.svelte
- tests/e2e/language-toggle.spec.ts

### Requirements

1. Synchronize document.documentElement.lang with the
   active application locale.

2. Preserve English as the initial default locale.

3. Ensure that switching to Spanish updates the document
   language to "es".

4. Ensure that switching back to English restores "en".

5. Use an idiomatic Svelte 5 implementation consistent
   with the existing reactive architecture.

6. Preserve server-side rendering compatibility.

7. Avoid accessing browser-only APIs during SSR.

8. Keep the locale strongly typed.

9. Preserve existing visible content, styling and layout.

10. Keep button accessibility labels consistent with
    the current language and intended action.

11. Ensure that the accessible name communicates the
    language-switching action clearly.

Do not introduce a new internationalization library,
global state architecture or persistence mechanism.

Do not add cookies, localStorage or automatic browser
language detection as part of this task.

### Regression tests

Extend the existing Playwright coverage to verify:

- Initial HTML language is English.
- Initial English content is rendered.
- The language control is accessible.
- Switching to Spanish updates visible content.
- The HTML language becomes "es".
- The accessible language control remains usable.
- Switching back restores English content.
- The HTML language returns to "en".

Use Playwright web-first assertions.

Avoid fixed timeouts, arbitrary sleeps and brittle CSS
selectors.

Preserve the existing test intent and diagnostic settings.

Where practical, verify keyboard accessibility using
the existing language control.

## 6. Finding AUDIT-003 — Dependency version policy

Priority: Medium

The API and worker currently declare:

"@types/bun": "latest"

The previously inspected lockfile resolved @types/bun
to 1.4.5 while the verified runtime was Bun 1.4.4.

Inspect:

- package.json
- apps/api/package.json
- apps/worker/package.json
- apps/web/package.json
- bun.lock
- .github/workflows/ci.yml

### Requirements

1. Remove floating "latest" declarations from the
   existing @types/bun dependencies.

2. Select an explicit, published and compatible version
   of @types/bun.

3. Prefer preserving the currently resolved lockfile
   version when compatibility is established.

4. Do not assume that @types/bun must have the exact
   same version number as the Bun runtime.

5. Keep the API and worker type declarations consistent.

6. Add the following field to the root package.json
   when compatible with the existing workspace:

   "packageManager": "bun@1.4.4"

7. Preserve Bun 1.4.4 as the verified runtime and CI
   version for this task.

8. Inspect the remaining manifests for other unintended
   floating dependency declarations.

9. Preserve existing compatible semantic version ranges
   unless a concrete issue requires changing them.

10. Regenerate bun.lock using Bun when required.

11. Never manually edit dependency integrity hashes.

12. Review the resulting lockfile diff and avoid unrelated
    dependency upgrades.

13. Verify installation using the frozen lockfile.

### Boundaries

Do not:

- Perform a blanket dependency upgrade.
- Run an unrestricted bun update.
- Change the authentication or database architecture.
- Introduce another package manager.
- Replace existing workspace tooling.
- Upgrade Bun without explicit authorization.
- Add unnecessary dependencies.

Document the selected dependency policy and its rationale
in the appropriate existing documentation.

## 7. Finding AUDIT-004 — Release version preparation

Priority: Low

The existing workspace packages and OpenAPI metadata use
the placeholder version 0.0.0.

Prepare consistent metadata for the upcoming 0.1.0 release.

Inspect all relevant package manifests and API metadata.

### Requirements

1. Establish 0.1.0 as the upcoming coordinated version
   for the existing application workspaces:

   - apps/web
   - apps/api
   - apps/worker

2. Add or update the root package version where appropriate
   for the existing private monorepo structure.

3. Update the OpenAPI version metadata consistently.

4. Prefer a maintainable version source when practical,
   without introducing unnecessary infrastructure.

5. Preserve private package declarations.

6. Ensure version changes do not break workspace
   resolution, TypeScript compilation or Bun builds.

7. Create a root CHANGELOG.md following the principles
   of Keep a Changelog and Semantic Versioning.

8. Include an Unreleased section describing the implemented
   foundation functionality.

9. Group entries under appropriate categories such as
   Added, Changed and Fixed.

10. Record only implemented and verified functionality.

The changelog should cover relevant existing features:

- Bun monorepo foundation.
- SvelteKit bilingual interface.
- Tailwind CSS integration.
- Elysia health endpoint.
- OpenAPI documentation.
- Independent worker check mode.
- Static validation.
- Unit tests.
- Playwright browser tests.
- GitHub Actions continuous integration.
- Playwright diagnostic artifacts.
- Foundation accessibility fixes.

Do not publish a dated 0.1.0 changelog release entry yet.

Do not create a Git tag, GitHub Release or release
automation workflow.

Do not represent the project as production-ready.

Keep release publication reserved for DOPLOY-OPS-003.

## 8. Finding AUDIT-005 — README completeness

Priority: Medium

The existing README lacks several requirements for
reproducing the complete development and testing workflow
from a fresh installation.

Improve README.md while preserving its existing purpose
and concise structure.

### Required documentation

Include the following sections where applicable:

#### Project overview

- What Doploy is.
- Current development status.
- Self-hosted and single-host architecture.
- Current implemented functionality.
- Features that remain under development.

Clearly distinguish current capabilities from planned
capabilities.

#### Prerequisites

- Bun 1.4.4.
- Git.
- Playwright browser dependencies.
- Any additional prerequisites confirmed by actual
  testing.

State that Docker and SQLite are currently unnecessary
for foundation validation.

#### Fresh installation

Document the actual repository clone URL and commands:

git clone https://github.com/juliannGabrielDev/doploy.git
cd doploy
bun install --frozen-lockfile

#### Development

Document the supported commands:

bun run dev
bun run dev:web
bun run dev:api
bun run dev:worker

Verify the actual ports and URLs against the source code.

Explain the current worker behavior accurately, including
whether the worker exits or remains active.

#### Validation

Document:

bun run check
bun run test
bun run build
bun run worker:check

Explain the purpose of each command.

#### End-to-end testing

Document the appropriate browser installation commands
for Windows and Linux.

For example:

bunx playwright install chromium

bunx playwright install --with-deps chromium

Explain which command applies to each environment.

Document that the web application must be built before
running preview-based end-to-end tests.

Provide the correct execution sequence:

bun run build
bun run test:e2e

Explain the full Chromium channel configuration and its
compatibility with the current Windows environment.

Do not recommend disabling operating system security
features.

#### Diagnostic reports

Explain the difference between:

- Screenshots.
- Playwright traces.
- HTML reports.

Document the locations of generated artifacts.

Document how to inspect an HTML report:

bunx playwright show-report

Document how to inspect an individual trace:

bunx playwright show-trace <path-to-trace.zip>

Document how to explicitly generate a local HTML report
if the default local configuration uses the list reporter.

Verify the documented commands before presenting them
as functional.

#### Continuous integration

Explain:

- Workflow triggers.
- Ubuntu-based validation.
- Frozen-lockfile installation.
- Static checks.
- Unit tests.
- Builds.
- Worker checks.
- Browser tests.
- Failure artifact retention.

Include a working GitHub Actions CI status badge if the
repository and workflow configuration support it.

#### Project documentation

Add useful relative links to the existing architecture,
roadmap, development standards and changelog documents.

Validate all relative documentation links.

Do not add a license badge, fabricated deployment
instructions, marketing claims or unsupported features.

## 9. Validation requirements

Run the complete existing validation suite after
implementation:

bun install --frozen-lockfile
bun run check
bun run test
bun run build
bun run worker:check
bun run test:e2e

Additionally verify:

- HTML lang synchronization.
- English and Spanish rendering.
- Accessible language-switching behavior.
- OpenAPI version consistency.
- Workspace version consistency.
- Dependency version consistency.
- README instructions.
- Relative documentation links.
- Absence of unintended lockfile changes.
- Absence of generated artifacts eligible for commit.

Perform a clean-installation verification in an isolated
temporary directory when possible.

Use a copy containing the current implementation changes
and exclude installed dependencies, generated builds,
reports and local secrets.

Verify that the isolated copy can reproduce the documented
installation and validation sequence.

Do not accidentally validate an older committed revision
instead of the current working changes.

Run the following Git checks:

git status --short
git diff --stat
git diff --check

Inspect untracked files separately, including CHANGELOG.md.

Review the complete final diff.

Clean up only temporary resources created by this task.

## 10. Acceptance criteria

AC-001 — PROJECT_STATUS.md accurately reflects the
repository history and previously verified remote CI.

AC-002 — Historical evidence is preserved without
presenting obsolete statements as current status.

AC-003 — The HTML lang attribute follows the selected
application locale.

AC-004 — Playwright verifies both language transitions
and their corresponding HTML language attributes.

AC-005 — The language control remains accessible and
SSR-compatible.

AC-006 — No existing @types/bun dependency uses "latest".

AC-007 — Bun 1.4.4 is explicitly declared as the project
package manager and remains consistent with CI.

AC-008 — The frozen lockfile installation succeeds without
unintended dependency upgrades.

AC-009 — Application workspace and OpenAPI versions are
consistent with the upcoming 0.1.0 release.

AC-010 — CHANGELOG.md exists with accurate Unreleased
entries and no fabricated release date.

AC-011 — README.md contains reproducible installation,
development, testing and diagnostic instructions.

AC-012 — All applicable local validation commands pass.

AC-013 — The fresh-installation verification passes or
is explicitly marked unverified with a concrete reason.

AC-014 — Existing functionality and architectural
boundaries remain intact.

AC-015 — No unauthorized publication, deployment, staging,
commit, push or tag has occurred.

## 11. Strict scope boundaries

Do not:

- Implement authentication.
- Implement database persistence.
- Add SQLite or Drizzle.
- Implement Docker integration.
- Implement deployment queues.
- Add new dashboard functionality.
- Redesign the existing interface.
- Replace SvelteKit, Elysia, Bun or Biome.
- Disable security controls.
- Suppress failing tests.
- Introduce unnecessary abstractions.
- Modify unrelated files.
- Select or add a license.
- Modify Git remotes.
- Execute git add.
- Create commits.
- Push changes.
- Create pull requests.
- Create Git tags.
- Publish GitHub Releases.
- Publish packages.
- Deploy the application.

Branch creation is the only permitted Git mutation
outside normal working-tree file changes.

## 12. Final report

Provide a structured report containing:

1. Executive summary.

2. Initial repository state:
   - Branch.
   - Inspected revision.
   - Existing user changes.
   - Differences from the audited revision.

3. Audit resolution matrix:
   - Finding ID.
   - Original problem.
   - Implemented correction.
   - Supporting files.
   - Verification evidence.
   - Remaining risk.

4. Changed files and justification.

5. Dependency review:
   - Previous declarations.
   - Selected versions.
   - Compatibility rationale.
   - Lockfile changes.

6. Accessibility verification:
   - Language attributes.
   - Language transitions.
   - Accessible control behavior.
   - Browser test outcomes.

7. Release metadata:
   - Workspace versions.
   - OpenAPI version.
   - Changelog status.

8. Documentation verification.

9. Validation commands and actual outcomes.

10. Clean-installation verification results.

11. Acceptance criteria matrix using:
    - Passed.
    - Failed.
    - Unverified.

12. Remaining risks and blockers.

13. Recommended Conventional Commit message.

14. Recommended Git commands for committing the changes,
    pushing the feature branch and preparing a pull request.

    Do not execute these commands.

15. Final readiness verdict using exactly one of:

    READY FOR RELEASE PREPARATION
    READY WITH OBSERVATIONS
    NOT READY FOR RELEASE PREPARATION

Do not claim that the release has been published.

Do not claim remote verification of unpushed changes.

Stop after completing the implementation, validation
and final report.

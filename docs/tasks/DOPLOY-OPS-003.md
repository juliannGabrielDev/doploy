# [DOPLOY-OPS-003] — Prepare the first foundation release (L3)

## Role and project context

Act as a senior release engineer responsible for preparing
Doploy's first development release, v0.1.0.

Read AGENTS.md and all applicable project documentation
under docs/ before making changes.

Inspect the current repository state and preserve all
existing user changes.

## Verified baseline

The foundation audit and its corrections have been
completed.

Merged pull request:

https://github.com/juliannGabrielDev/doploy/pull/1

Verified main revision:

823aa64a2ee65200b22b85c18e5d65b683bc7efa

Successful post-merge CI execution:

https://github.com/juliannGabrielDev/doploy/actions/runs/50366038315

The foundation acceptance criteria defined in ROADMAP.md
have been demonstrated successfully.

The current target is v0.1.0.

Publication remains pending.

## Objective

Prepare all documentation, version metadata and release
notes required for the first foundation release.

Keep release preparation separate from publication.

## 1. Repository preflight

Inspect:

git status --short --branch
git branch --show-current
git rev-parse HEAD
git log -5 --oneline
git remote -v
git tag --list

Verify that the selected revision contains the merged
foundation audit corrections.

If the working tree is clean and the expected baseline
is available, create or reuse:

release/0.1.0

Do not overwrite unrelated changes or rewrite history.

## 2. Version consistency

Verify that version 0.1.0 is consistent across:

- Root package.json
- apps/api/package.json
- apps/web/package.json
- apps/worker/package.json
- OpenAPI metadata
- Relevant lockfile metadata

Preserve private package declarations.

Avoid unrelated dependency changes.

## 3. Changelog preparation

Review CHANGELOG.md.

Prepare the first versioned section for 0.1.0 following
Keep a Changelog conventions.

Preserve an empty Unreleased section for future work.

Use the actual intended release date only when confirmed.
Otherwise leave the versioned entry explicitly marked
as pending release.

Include only implemented and verified functionality.

Document:

- Bun workspace foundation.
- SvelteKit bilingual interface.
- Accessibility and language synchronization.
- Elysia health endpoint.
- OpenAPI documentation.
- Independent worker entry point.
- Static analysis and TypeScript validation.
- Unit and browser tests.
- GitHub Actions CI.
- Playwright failure diagnostics.

Do not claim production readiness.

## 4. Release notes

Create:

docs/releases/0.1.0.md

Write professional release notes in English.

Include:

- Release overview.
- Implemented functionality.
- Architecture summary.
- Technology stack.
- Development requirements.
- Getting started.
- Validation commands.
- Verified environments.
- Known limitations.
- Next milestone.

Explicitly explain that this release provides the
development foundation.

The following capabilities are not implemented yet:

- Authentication.
- Persistent application storage.
- Docker management.
- Deployment orchestration.
- Automatic rollback.
- Reverse proxy management.
- GitHub webhooks.
- Automatic TLS.
- Resource monitoring.

Recommend marking the GitHub Release as a prerelease.

Do not introduce a license.

## 5. Project status and context handoff

Update docs/PROJECT_STATUS.md.

Record:

- Completed foundation tasks.
- DOPLOY-AUDIT-001 findings and resolution.
- DOPLOY-FIX-001 completion.
- Merged pull request #1.
- Verified main revision.
- Successful remote CI execution.
- Current release preparation status.
- Remaining publication steps.
- Deferred architectural decisions.

Prepare a concise handoff section for future AI agents
and new ChatGPT conversations.

Include:

- Current verified baseline.
- Implemented components.
- Approved architecture.
- Outstanding work.
- Relevant documentation paths.
- Known limitations.
- Recommended next task.
- Prerequisites for version 0.2.0.

Ensure the handoff distinguishes completed work,
planned work and unverified assumptions.

Do not mark the GitHub Release as published.

## 6. Roadmap and README

Update docs/ROADMAP.md to reflect that the technical
foundation acceptance criteria have passed.

Keep release publication marked as pending.

Review README.md for consistency with the current
implementation and release scope.

Ensure all relative documentation links work.

Do not modify future architectural decisions.

## 7. Validation

Execute:

bun install --frozen-lockfile
bun run check
bun run test
bun run build
bun run worker:check
bun run test:e2e

Additionally verify:

- Version consistency.
- Release notes accuracy.
- Changelog structure.
- Documentation links.
- No unintended dependency changes.
- No generated artifacts eligible for commit.
- No sensitive information in release documentation.

Review the complete Git diff.

## 8. Acceptance criteria

AC-001 — Version metadata is consistent.

AC-002 — CHANGELOG.md is ready for the first release.

AC-003 — Professional release notes exist.

AC-004 — Project status reflects actual Git and CI history.

AC-005 — Documentation clearly distinguishes implemented
functionality from future capabilities.

AC-006 — A new agent can resume development using the
repository documentation.

AC-007 — The 0.2.0 milestone has a clear starting point.

AC-008 — All applicable local checks pass.

AC-009 — No unauthorized publication has occurred.

## 9. Strict boundaries

Do not:

- Implement version 0.2.0 features.
- Introduce SQLite or authentication.
- Implement Docker integration.
- Select a license.
- Create release automation without approval.
- Stage files.
- Create commits.
- Push changes.
- Create Git tags.
- Create GitHub Releases.
- Publish packages.
- Deploy applications.

Branch creation is permitted.

## 10. Final report

Provide:

1. Executive summary.
2. Changed files and justification.
3. Version consistency matrix.
4. Complete proposed release notes.
5. Changelog changes.
6. Context handoff summary.
7. Validation commands and outcomes.
8. Acceptance criteria matrix.
9. Outstanding publication steps.
10. Recommended Conventional Commit message.
11. Recommended Git commands without executing them.
12. Remaining risks.

Conclude with one of:

READY FOR RELEASE REVIEW
READY WITH OBSERVATIONS
NOT READY FOR RELEASE REVIEW

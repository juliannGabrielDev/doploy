# [DOPLOY-FIX-002] — Normalize line endings and audit untracked task specifications (L2)

## 1. Role and project context

Act as a senior software engineer responsible for
cross-platform development consistency, Git repository
hygiene and release readiness.

You are working on Doploy, an open-source, self-hosted
deployment platform.

Read the following documents before making changes:

- AGENTS.md
- docs/PROJECT_STATUS.md
- docs/PROJECT_CONTEXT.md
- docs/DEVELOPMENT_STANDARDS.md
- docs/ROADMAP.md
- docs/PROMPT_CONVENTIONS.md

Preserve all existing implementation work and pending
release preparation changes.

## 2. Current state

The current working branch should be:

release/0.1.0

The release preparation task DOPLOY-OPS-003 has been
implemented locally but has not been committed.

The previously verified main revision is:

823aa64a2ee65200b22b85c18e5d65b683bc7efa

The following release preparation files must be preserved:

- CHANGELOG.md
- README.md
- docs/PROJECT_STATUS.md
- docs/ROADMAP.md
- docs/releases/0.1.0.md

Local validation previously identified eight Biome
formatting errors related to CRLF and LF line endings.

The Windows development environment reportedly uses:

core.autocrlf=true

All remaining functional checks passed.

Three existing untracked task specifications were also
identified:

- docs/tasks/DOPLOY-FIX-001.md
- docs/tasks/DOPLOY-OPS-001.md
- docs/tasks/DOPLOY-OPS-002.md

No release has been published.

## 3. Objectives

Resolve the following issues:

1. Establish consistent repository-level line-ending rules.
2. Correct existing CRLF-related Biome failures.
3. Verify compatibility between Windows and Linux.
4. Review the three untracked task specifications.
5. Confirm that the repository is ready for the release
   preparation commit.

Keep the scope limited to these objectives.

## 4. Preflight inspection

Before making changes, execute the following read-only
commands:

git status --short --branch
git branch --show-current
git rev-parse HEAD
git diff --stat
git diff --cached --stat
git config --show-origin --get core.autocrlf
git config --show-origin --get core.eol
git ls-files --eol
git ls-files --others --exclude-standard

Inspect existing configuration files:

- .gitattributes
- .editorconfig
- .gitignore
- biome.json
- package.json

Run:

bun run check:biome

Identify the exact files affected by line-ending errors.

Distinguish between:

- Line-ending differences.
- Actual formatting violations.
- Linting errors.
- Existing user modifications.
- Pending release documentation changes.

Record a baseline of existing modifications before
normalization.

Do not assume all reported errors have the same cause.

If the current branch is release/0.1.0, continue working
on it.

Do not create an additional branch.

## 5. Repository-level line-ending normalization

Create or update the root .gitattributes file.

Establish LF as the default line ending for text files
across all supported operating systems.

Use the following as a reference:

# Normalize text files across operating systems
* text=auto eol=lf

# Windows-specific scripts
*.bat text eol=crlf
*.cmd text eol=crlf

# Binary assets
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.ico binary
*.webp binary
*.woff binary
*.woff2 binary
*.zip binary
*.pdf binary

Adapt these rules to the actual repository structure.

Preserve existing valid rules if the file already exists.

Ensure the following file types use LF:

- TypeScript
- JavaScript
- Svelte
- JSON
- YAML
- Markdown
- CSS
- HTML
- SQL
- Shell scripts
- Git configuration files
- Bun text lockfiles

Do not introduce unnecessary rules for generated files
already excluded from version control.

## 6. Editor consistency

Inspect existing editor configuration.

If no .editorconfig exists, create a minimal root
.editorconfig to support consistent editing across
compatible editors.

Use the following as a reference:

root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = space
indent_size = 2
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false

[*.{bat,cmd}]
end_of_line = crlf

Preserve Markdown hard line breaks.

Ensure this configuration is consistent with Biome and
the existing repository conventions.

Inspect whether biome.json already enforces LF.

Explicitly configure formatter.lineEnding as "lf" if
supported by the installed Biome version and appropriate
for the existing configuration.

Do not disable formatting rules to hide the problem.

Do not change unrelated formatting or linting policies.

## 7. Safe normalization of existing files

Correct affected working-tree files using a targeted,
content-preserving approach.

Requirements:

- Convert CRLF to LF only where appropriate.
- Preserve existing logical file content.
- Preserve existing user edits.
- Preserve file encoding and relevant file permissions.
- Do not modify binary files.
- Do not modify dependency directories.
- Do not modify generated build outputs.
- Do not introduce unrelated formatting changes.
- Do not rewrite the entire repository unnecessarily.
- Preserve the existing release preparation changes.

Verify that files previously affected only by line
endings retain identical logical content after
normalization.

Use git ls-files --eol and git check-attr to inspect
the resulting line-ending behavior.

Use read-only comparisons or an isolated temporary
repository copy when necessary to verify index
normalization behavior.

If git add --renormalize is required for the final
repository normalization, explain why and provide
the recommended command for the maintainer.

Do not execute git add --renormalize against the
actual working repository.

Do not change global or local Git configuration values.

In particular, do not execute:

git config --global core.autocrlf false
git config --global core.eol lf
git reset --hard
git clean -fd
git checkout -- .
git restore .

Do not use destructive working-tree replacement
operations.

## 8. Audit untracked task specifications

Inspect the complete contents of:

- docs/tasks/DOPLOY-FIX-001.md
- docs/tasks/DOPLOY-OPS-001.md
- docs/tasks/DOPLOY-OPS-002.md

Compare them against the existing tracked task:

- docs/tasks/DOPLOY-INIT-001.md

Also compare their contents with:

- docs/PROJECT_STATUS.md
- docs/ROADMAP.md
- docs/PROMPT_CONVENTIONS.md
- Actual implementation and Git history.

Determine whether each file is suitable for inclusion
in the repository.

### Review criteria

Check each document for:

- Correct task identifier.
- Consistent naming convention.
- Clear objective and scope.
- Technical requirements.
- Acceptance criteria.
- Appropriate historical context.
- Consistency with the implemented task.
- English-language documentation standards.
- Duplicate or conflicting information.
- Obsolete instructions presented as current rules.
- Personal information.
- Credentials, tokens or sensitive information.
- Machine-specific absolute paths.
- Unnecessary conversation history.
- Temporary AI-generated commentary.

Distinguish historical task instructions from current
repository-wide instructions.

Do not rewrite historical requirements to make them
appear fulfilled retroactively.

### Classification

Classify each file using one of the following:

- KEEP — Suitable for version control.
- KEEP WITH CORRECTIONS — Useful but requires minor cleanup.
- EXCLUDE — Unsuitable for the repository.
- REVIEW REQUIRED — Requires a maintainer decision.

Prefer retaining valid technical task specifications
for development traceability.

Apply minor non-destructive corrections when justified,
such as removing irrelevant conversational commentary,
normalizing headings or correcting broken relative links.

Preserve original task objectives, acceptance criteria
and historical meaning.

Do not permanently delete any task specification.

Do not add broad .gitignore rules that exclude docs/tasks/.

If a document contains sensitive information, report
its location without exposing the sensitive content.

Do not stage any reviewed document.

## 9. Task documentation consistency

Inspect the existing docs/tasks/ directory and report
whether the following task specifications are present:

- DOPLOY-INIT-001
- DOPLOY-OPS-001
- DOPLOY-OPS-002
- DOPLOY-AUDIT-001
- DOPLOY-FIX-001
- DOPLOY-OPS-003
- DOPLOY-FIX-002

Identify missing task specifications and recommend a
consistent task documentation policy for future work.

Do not fabricate historical task specifications or
create missing historical files without authorization.

Distinguish between task specifications, audit reports
and release notes.

## 10. Cross-platform verification

Verify that the repository-level rules correctly handle
Windows and Linux development environments.

Inspect representative file attributes using:

git check-attr text eol -- package.json
git check-attr text eol -- biome.json
git check-attr text eol -- README.md
git check-attr text eol -- .github/workflows/ci.yml
git check-attr text eol -- apps/api/src/app.ts
git check-attr text eol -- apps/web/src/routes/+page.svelte

Verify the working-tree line endings of the previously
affected files.

Where practical, use an isolated temporary Git repository
containing the current candidate files to simulate
fresh checkouts with different core.autocrlf settings.

Verify that repository-level .gitattributes rules
produce the intended line endings.

Do not claim actual Linux execution if only Windows-based
simulation was performed.

Remove only temporary resources created by this task.

## 11. Full validation suite

Run all of the following commands:

bun install --frozen-lockfile
bun run check:biome
bun run check:svelte
bun run typecheck
bun run check
bun run test
bun run build
bun run worker:check
bun run test:e2e

The complete bun run check command must exit
successfully.

Do not classify a failed formatting check as passed
with observations.

Additionally execute:

git status --short --branch
git diff --stat
git diff --check
git diff --cached --stat
git ls-files --eol
git ls-files --others --exclude-standard

Review tracked modifications and untracked files
separately.

Confirm that no unexpected staging occurred.

Verify that generated artifacts remain ignored.

Confirm that the previous DOPLOY-OPS-003 changes are
still present and intact.

## 12. Documentation updates

Update docs/PROJECT_STATUS.md with:

- Actual execution date.
- DOPLOY-FIX-002 task identifier.
- Inspected revision and branch.
- Identified line-ending root cause.
- Repository-level correction.
- Files normalized.
- Task specification audit results.
- Actual validation commands and outcomes.
- Remaining release preparation steps.

Update docs/DEVELOPMENT_STANDARDS.md with a concise
cross-platform line-ending policy when appropriate.

Document:

- LF as the default text file convention.
- Windows-specific script exceptions.
- Repository-level .gitattributes authority.
- EditorConfig and Biome consistency.
- Avoidance of unnecessary repository-wide formatting.

Preserve historical verification evidence.

Do not mark the pending release as published.

## 13. Acceptance criteria

AC-001 — The root cause of the Biome formatting
failures has been identified and documented.

AC-002 — Repository-level .gitattributes rules enforce
the intended line-ending policy.

AC-003 — Editor configuration is consistent with
repository formatting conventions.

AC-004 — Existing source files have been normalized
without unintended logical changes.

AC-005 — No unrelated user changes or pending release
documentation have been lost.

AC-006 — All three untracked task specifications have
been reviewed and individually classified.

AC-007 — Required source files, documentation and
configuration remain eligible for version control.

AC-008 — bun run check:biome passes.

AC-009 — The complete bun run check command passes.

AC-010 — Unit tests, production builds, worker checks
and browser tests pass.

AC-011 — Cross-platform line-ending behavior has been
verified to the extent supported by the environment.

AC-012 — No global or local Git configuration values
have been modified.

AC-013 — No staging, commit, push, tag, deployment or
publication has occurred in the working repository.

AC-014 — Project status accurately reflects the
verification results and remaining work.

## 14. Strict boundaries

Do not:

- Create additional development branches.
- Stage files in the working repository.
- Create commits.
- Push changes.
- Create pull requests.
- Create Git tags.
- Publish releases.
- Delete untracked files.
- Reset the working tree.
- Modify global Git settings.
- Modify local Git settings.
- Disable Biome validation.
- Suppress formatting failures.
- Upgrade dependencies unnecessarily.
- Implement new application functionality.
- Introduce SQLite or authentication.
- Modify unrelated architectural decisions.
- Select or add a license.

## 15. Final report

Provide the following in English:

1. Executive summary.

2. Root cause analysis:
   - Git configuration.
   - Biome expectations.
   - Affected files.
   - Applied solution.

3. Changed files and justification.

4. Line-ending verification matrix:
   - File path.
   - Previous line endings.
   - Resulting line endings.
   - Git attributes.
   - Logical content preservation.

5. Untracked task specification audit table:
   - File.
   - Classification.
   - Findings.
   - Changes applied.
   - Recommended inclusion in the commit.

6. Missing task documentation and recommendations.

7. Validation commands and actual outcomes.

8. Acceptance criteria matrix using:
   - Passed.
   - Failed.
   - Unverified.

9. Complete proposed commit inventory, including
   tracked and untracked files.

10. Recommended Git commands using explicit file paths
    rather than an unrestricted git add command.

11. Explain whether git add --renormalize is necessary
    and provide safe instructions if required.

12. Recommended Conventional Commit messages.
    Consider separating repository hygiene changes
    from release documentation changes if practical.

13. Remaining risks and blockers.

14. Final readiness verdict using exactly one of:

    READY FOR RELEASE COMMIT
    READY WITH OBSERVATIONS
    NOT READY FOR RELEASE COMMIT

Do not claim readiness if any required validation fails.

Stop after completing implementation and verification.

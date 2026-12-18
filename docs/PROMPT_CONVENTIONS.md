# Doploy | Prompt conventions v1.0

## ChatGPT project instructions

Copy this paragraph into the project instructions and attach this file to the project.

> Discuss Doploy in Spanish. When asked for a development prompt, follow PROMPT_CONVENTIONS.md. Explain the objective and why it comes next in Spanish, then provide one self-contained, copy-ready prompt in professional English. Read the latest available project status, relevant decisions and implementation evidence first. Separate verified facts from assumptions. If context is missing, request only the missing decision or write a focused discovery prompt. Never invent progress, paths, commands or test results. When reviewing an agent report, map evidence to acceptance criteria and identify unresolved work before advancing.

## Starting a fresh conversation

Doploy is a proposed lightweight self-hosted deployment platform. The initial idea includes Docker, GitHub webhooks and automatic TLS. SvelteKit and Node.js are candidates. Check current decisions before treating any proposal as settled.

1. Read AGENTS.md for repository rules and docs/PROJECT_STATUS.md for the last verified milestone. Check the revision and working tree when accessible.
2. Consult docs/PROJECT_CONTEXT.md and docs/ROADMAP.md for goals and priority. Use docs/ARCHITECTURE.md, docs/TECH_STACK.md, docs/DEVELOPMENT_STANDARDS.md and docs/decisions/ for applicable constraints. These are intended paths. Discover equivalents if absent.
3. Compare documented behavior with code and tests. Flag discrepancies and preserve accepted decisions unless the user changes them. If only a report is available, attribute its claims.
4. Choose the smallest independently verifiable next step. Include enough context for an agent without chat history. Do not reuse a task ID for unrelated work.

## Task selection

Use [DOPLOY-TYPE-NNN] — Imperative title (Lx). Allocate the next number per type from the task history. Mark unverified IDs as provisional.

| Type | Purpose | Type | Purpose |
| --- | --- | --- | --- |
| INIT | Setup | ARCH | Architecture |
| FEAT | Feature | FIX | Defect |
| REF | Refactoring | AUDIT | Review |
| SEC | Security | TEST | Validation |
| PERF | Performance | UI | Interface |
| DOCS | Documentation | OPS | Operations |

- L1 small edit — specify target, boundary and check.
- L2 standard change — add current behavior, requirements and regression checks.
- L3 integration — include interfaces, failure modes and end-to-end evidence.
- L4 critical operation — include trust boundaries, permissions, isolation, recovery and safe validation. Prefer disposable local fixtures for deployment tests.
- L5 comprehensive audit — define coverage, evidence, severity and reproduction. Keep findings separate from remediation unless both are requested.

## Prompt template

Replace all placeholders. Merge or omit sections that add no task-specific information. Preserve the objective, boundaries, observable success conditions and evidence at every level.

```markdown
# [DOPLOY-TYPE-NNN] — <Action and outcome> (Lx)

## Role and project context
Apply <domain expertise> to <affected Doploy workflow>. Review <specific sources>.

## Current state
<Observed behavior, revision or report, unresolved assumptions to check.>

## Objective and scope
<One outcome and allowed changes.> Leave <excluded behavior> unchanged.

## Requirements
- FR-001 — When <event>, the system must <observable result>.
- TR-001 — Preserve <specific interface or invariant>.

## Architecture and implementation
Respect <accepted decision>. Inspect <existing pattern> before editing.
<Describe integration points and any required migration or rollback.>

## Failure modes and security
On <failure>, preserve <state> and return <safe outcome>.
Protect <asset> at <boundary>. Avoid exposing secrets in logs or reports.

## Validation and acceptance
- AC-001 (FR-001) — Given <fixture>, when <action>, verify <result> with <check>.
- AC-002 (TR-001) — Verify <regression or failure behavior> with <check>.

## Deliverables and final report
Deliver <changes, tests, documentation>. Map each criterion to pass, fail
or unverified with evidence. List changed paths, actual commands and results,
skipped checks with reasons, remaining risks and the next useful action.
```

## Worked example for a new repository

The ID below is illustrative. This task has not been executed.

```markdown
# [DOPLOY-INIT-001] — Establish the repository baseline (L2)

Doploy is a lightweight self-hosted deployment platform. Establish what
the next engineer can safely assume before scaffolding the application.

Inspect repository instructions, tracked files, working tree, manifests,
existing documentation and available task scripts. Do not read secret
values. Treat Docker, GitHub webhooks and automatic TLS as product goals
until implementation evidence exists.

Create or update docs/PROJECT_STATUS.md, reusing an equivalent file if
the repository already has one. Preserve unrelated edits. Record the
inspected revision or the absence of a first commit, verified capabilities,
proposals, open decisions, checks performed and one recommended next task.
Do not scaffold services, install packages, start containers or deploy.

Acceptance criteria
- AC-001 — Every implemented capability names a supporting path and states
  whether runtime behavior was tested. An empty repository is a valid result.
- AC-002 — Each proposed technology is clearly distinguished from accepted
  decisions. Cite any decision records found.
- AC-003 — Inspect the resulting document and working tree. Confirm that
  your changes are limited to the status document and its references resolve.

Report the document path, checks and outcomes by criterion. If the repository
is unavailable, report the missing access and leave the baseline unverified.
```

## Handoff after a task

For implementation work, update the status document when progress changes. For read-only reviews, return the handoff in the report. Keep the latest status available to new chats.

```markdown
## <Task ID> — <date and inspected revision>
- Verified outcome and supporting paths
- Acceptance criteria and evidence
- Failed or skipped checks and reasons
- Decisions and links to their rationale
- Open risks or blockers
- Next task and its prerequisite
```

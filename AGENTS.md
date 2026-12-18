# Doploy | Repository instructions

Doploy is an open-source deployment platform. Each installation manages a single local Docker host, including on Linux servers. Use these instructions at the repository root.

## Start a task

1. Read the task, applicable repository instructions and docs/PROJECT_CONTEXT.md. Check the working tree and current revision. Preserve unrelated edits.
2. Read docs/PROJECT_STATUS.md and docs/ROADMAP.md when present. Verify progress against code, tests and configuration. Identify missing evidence explicitly.
3. Consult docs/ARCHITECTURE.md, docs/TECH_STACK.md and docs/DEVELOPMENT_STANDARDS.md for affected areas. Follow docs/PROMPT_CONVENTIONS.md when preparing agent prompts. If planning files are supplied separately, use their provided paths.
4. Identify the smallest change that meets the acceptance criteria. Explain material conflicts before making dependent changes.

## Work within scope

- Proceed independently with routine implementation, tests and documentation. Obtain explicit authorization for major architectural changes, destructive operations and external publication. Existing authorization for the exact action is sufficient.
- Use the Bun monorepo and strict TypeScript conventions. Keep SvelteKit UI, Elysia API and worker responsibilities separate. Route Docker operations through ContainerProvider.
- Maintain one deployment at a time per host. Preserve the healthy route until the replacement passes verification. Reconcile interrupted work before retrying. Keep secrets out of logs, reports and fixtures.
- Keep code, technical documents, prompts and commits in English. Maintain English and Spanish UI strings. Answer the user in their preferred language.
- Use short-lived branches and Conventional Commits when performing authorized Git work.

## Verify and hand off

Inspect package scripts and CI definitions before choosing commands. Run applicable formatting, lint, type, test and build checks. Use isolated fixtures for deployment tests. Never infer successful execution from a plan or a configured script.

For implementation tasks, update docs/PROJECT_STATUS.md when verified progress changes. For read-only reviews, return findings directly. Report changed paths, commands and outcomes, acceptance criteria marked passed, failed or unverified, skipped checks with reasons, risks and the next useful action.

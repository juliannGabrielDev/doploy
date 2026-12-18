# [DOPLOY-INIT-001] — Establish the Bun workspace (L3)

Act as the engineer implementing the first foundation task for Doploy, a self-hosted deployment platform. Work in the intended local project directory. The planning package contains no verified application baseline.

## Inspect and preserve

Read AGENTS.md and the seven documents in docs/. Inspect the working tree, revision, manifests, lockfiles and existing scripts. If there is no Git history, record that fact. Reuse compatible work. Preserve user changes and planning files. If the selected directory belongs to another product, stop before writing and report the mismatch.

## Implement

1. Set up a private Bun workspace for apps/* and packages/* with strict TypeScript. Record the tested Bun version and include the generated lockfile. Keep package boundaries consistent with ARCHITECTURE.md. Create shared packages only when used.
2. Build a minimal SvelteKit page with Tailwind, English and Spanish copy and a language toggle. Label the project as under development. Avoid fabricated operational data.
3. Implement GET /api/v1/health in Elysia with a typed JSON response {"status":"ok"} and document it in OpenAPI. Bind locally for development. Implement a separate worker entry point with a check mode that exits successfully without Docker or a database.
4. Add root scripts for development, static checks, tests and builds. Use Biome and Svelte diagnostics. Include a Bun test for the endpoint and a Playwright check for the language toggle. Document setup, commands and expected results in README.md.

## Boundaries

Leave authentication, SQLite, Docker access, deployment queues and CI workflows for later tasks. Do not choose a license, publish, push, tag or deploy. Avoid overwriting existing configuration. Clean up temporary processes started for tests.

## Verify and report

- AC-001 — A fresh temporary copy without installed dependencies passes a frozen-lockfile install. Record versions and commands.
- AC-002 — Static checks, unit tests and production builds pass for the applicable workspaces.
- AC-003 — A local HTTP request returns 200 and the documented body. The worker check exits zero independently.
- AC-004 — Verify English and Spanish rendering in a browser and confirm the page works without Docker.
- AC-005 — Review the diff for unintended changes and secrets. Update docs/PROJECT_STATUS.md with verified results and outstanding checks.

Report changed paths and actual command results. Mark each criterion passed, failed or unverified with a reason. Distinguish local evidence from CI. Do not declare 0.1.0 released. Recommend the next smallest task.

# Doploy | Development standards

**1.0 · 2026-12-17 · Approved engineering conventions**

This document defines expectations for contributors and agents. Verify tooling against repository files before running checks. Document versions are independent of product releases.

## 1. Formatting and static analysis

Use Biome for supported files. Use Svelte-specific tooling for component diagnostics and formatting where needed. Assign one formatter per file type. Keep formatting, lint and type checks reproducible locally and in CI. Avoid unrelated formatting changes.

## 2. TypeScript

Enable strict mode across workspaces. Prefer unknown plus runtime narrowing for external input. Justify any explicit any or suppression at the narrowest boundary and explain why a safer type is unavailable.

## 3. Naming

| Element | Convention | Example |
| --- | --- | --- |
| Variables and functions | camelCase | deploymentId, createDeployment |
| Classes, interfaces and types | PascalCase | DeploymentService, ContainerProvider, DeploymentStatus |
| Global constants and environment variables | UPPER_SNAKE_CASE | MAX_RETRIES, DATABASE_URL |
| TypeScript files | kebab-case with optional role suffix | deployment-service.ts, deployment-event.schema.ts |
| Svelte components | PascalCase | DeploymentCard.svelte |
| SQL tables | snake_case | deployment_events |

Preserve framework-required filenames. Write code, documentation, prompts and commits in English. Supply English and Spanish translations for user-facing strings.

## 4. Branches

Use GitHub Flow with short-lived branches from main. Examples include feat/deployment-engine, fix/container-timeout and docs/installation-guide. Keep each pull request focused and include verification evidence.

## 5. Commits

Use English Conventional Commits. Choose an accurate type and optional scope. Describe the change in the imperative. Document breaking changes explicitly.

- feat(api): queue deployment requests
- fix(worker): prevent duplicate deployments after restart
- test(auth): cover expired sessions

## 6. API contracts

Version REST routes under /api/v1. Maintain OpenAPI definitions alongside request validation, response schemas, authentication and error examples. For example, POST /api/v1/deployments creates an attempt. A queued response should identify the attempt so clients can track its result. Document SSE event formats and reconnect behavior separately.

## 7. Errors

Represent expected failures as typed domain errors with stable codes. Centralize mapping to HTTP responses. Keep internal diagnostics out of public messages. Distinguish a failed attempt from an unavailable active release. Test both the mapped response and preserved system state.

## 8. Logging

Use Pino with structured JSON. Include relevant request, deployment and job identifiers. Redact credentials, tokens and secret values before writing logs or emitting events. Avoid logging entire request bodies or environment objects.

## 9. Tests and coverage

Target 80% overall and 90% for authentication, secrets, deployment orchestration, rollback and container management. Report the metric, scope and actual values. These targets are not configured CI gates. Do not claim a target was met from a partial run.

Use Bun tests for unit and integration checks and Playwright for browser flows. Cover failure and recovery paths. For example, a failed release must leave the previous healthy release reachable. Use disposable Docker fixtures for integration tests and remove only test-owned resources.

## 10. Feature organization

Group code by capability within each workspace. Within modules/deployments, use deployment.routes.ts for transport, deployment.schema.ts for validation, deployment.service.ts for business rules, deployment.repository.ts for persistence, deployment.types.ts for shared feature types and deployment.test.ts for tests. Create files as needed. Keep Dockerode behind ContainerProvider and deployment execution in the worker.

## 11. Product versioning

Use Semantic Versioning. Define the public contract before the first stable release. From 1.0.0 onward, bump PATCH for compatible fixes, MINOR for compatible features and MAJOR for incompatible changes. Document migration steps and call out breaking changes during 0.x development too.

## 12. Agent autonomy

Agents may inspect, implement, test and document changes within the assigned task. Obtain explicit approval for major architecture changes, destructive operations or external publication unless the current instruction already authorizes that exact action. Preserve unrelated work. Report verification gaps and remaining risks.

## 13. Cross-platform line endings

- Default to LF (`\n`) for all text files across operating systems.
- Reserve CRLF (`\r\n`) strictly for Windows-specific scripts (`*.bat`, `*.cmd`).
- Treat `.gitattributes` as the repository-level authority for Git checkout and normalization behavior.
- Keep `.editorconfig` and `biome.json` (`formatter.lineEnding: "lf"`) aligned with `.gitattributes`.
- Avoid unnecessary repository-wide formatting churn; normalize only affected files when line-ending drift occurs.

# Doploy | Technology decisions

**Initial baseline 1.0 · 2026-12-17**

## Accepted

| Decision | Scope |
| --- | --- |
| Bun, Elysia and TypeScript | Build the backend API with Elysia on Bun. Validate the integration before expanding the API. |
| Bun tooling | Use Bun for dependency management, workspaces and unit tests. |
| Persistence | Use SQLite with Drizzle ORM for application data and deployment history. Manage schema changes through migrations. |
| Containers | Use Dockerode behind a `ContainerProvider` interface, subject to Bun compatibility tests on both target environments. |
| Web interface | Build the dashboard with SvelteKit, TypeScript, Tailwind CSS, Lucide icons and custom components. |
| Terminal display | Use xterm.js for terminal output. Start with read-only deployment logs. Interactive shell access requires a separate scope decision. |
| End-to-end tests | Use Playwright to verify deployment status and log rendering in the production UI. |
| Local and Linux server deployments | Run one installation per Docker host, including on a VPS. Local development requires no rented infrastructure. |
| Future multi-host management | Isolate host operations behind a small interface. Defer remote agents, credentials and scheduling. |
| Routing | Traefik routes application traffic to the selected healthy release. |
| TLS | Use Let's Encrypt through Traefik for eligible public domains after local validation. Support local HTTP. |
| Transport | REST for commands and queries, SSE for logs, metrics and events. Reserve WebSockets for future interactive terminals. |
| Authentication | Better Auth with one administrator created at installation. Validate Bun and SQLite integration. Allow future users in the data model. |
| Secrets | Store encrypted application secrets in SQLite. Keep the master key outside the database. |
| Background work | Use a persistent SQLite queue with restart recovery. |
| CI/CD | GitHub Actions runs static checks, tests and builds. Publish releases through a dedicated release workflow. |
| Distribution | Ship Docker Compose first, then an automated installer using the same configuration. |
| Languages | Ship English and Spanish UI from the start. Write code, technical documentation, commits and agent prompts in English. |
| Appearance | Offer light, dark and system modes using original design tokens and components. |

## Validation plan

These choices define the intended stack. No compatibility checks have been run.

1. Verify a clean Bun workspace install, static checks, production build and unit tests. Exercise Elysia request validation and graceful shutdown.
2. Apply a Drizzle migration to temporary SQLite storage. Verify deployment history after restart, interrupted job recovery and concurrent claim handling.
3. Use Dockerode behind ContainerProvider to build a fixture image, start and inspect a disposable container, stream logs and verify cancellation and cleanup. Repeat locally and on a Linux VM or VPS.
4. Verify administrator setup, session checks on REST and SSE, secret redaction and failure handling with a missing key.
5. Exercise a successful replacement and a failed health check through Traefik. Test public TLS separately from the local workflow.
6. Use Playwright to check both locales, all theme preferences and SSE reconnection. Reproduce the local installation from a clean Compose environment.

Record versions, commands, outcomes and skipped checks in PROJECT_STATUS.md when available.

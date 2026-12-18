# Doploy | Product roadmap

Approved 2026-12-17. Versions are targets. Advance on demonstrated outcomes without fixed dates. Deliver the English and Spanish dashboard incrementally with each feature.

| Target | Scope | Exit demonstration |
| --- | --- | --- |
| 0.1.0 | Foundation | From a clean checkout, install the Bun workspace, build web, API and worker, and reproduce static checks and tests in GitHub Actions. **Technical criteria passed in [CI #6](https://github.com/juliannGabrielDev/doploy/actions/runs/50382476483).** |
| 0.2.0 | Core infrastructure | Apply SQLite migrations, provision the administrator, deny unauthenticated access and recover encrypted settings after restart without exposing plaintext in logs. |
| 0.3.0 | Docker engine | Build, inspect and remove a fixture via ContainerProvider. Stream and cancel logs on local Docker and Linux. |
| 0.4.0 | Deployment engine | Deploy a pinned local Git revision with a Dockerfile. Queue a second deployment and restart the worker without duplicating the first. |
| 0.5.0 | Networking | Route a healthy app through Traefik over local HTTP. Reject an unhealthy candidate. |
| 0.6.0 | Release management | Prove blue-green switching, automatic recovery and manual rollback using three revisions. Verify the routed revision after worker interruption. |
| 0.7.0 | Monitoring | Display CPU, RAM, network, storage and health. Test configurable 24-hour retention and dashboard alerts. |
| 0.8.0 | Git integration | Process an authentic GitHub push once, reject invalid events and deduplicate retries. |
| 0.9.0 | Distribution | Reproduce Compose and installer setup on a clean Linux host. Verify public HTTPS separately and publish installation instructions when authorized. |
| 1.0.0 | Stable release | Review compatibility, recovery, security and stability evidence. Resolve release blockers and prepare release notes and the approved license before publication. |

## Foundation sequence

1. **Completed** — `DOPLOY-INIT-001`: Inspect existing work and establish a reproducible workspace with minimal runnable applications.
2. **Completed** — `DOPLOY-OPS-001` & `DOPLOY-OPS-002`: Add formatting, lint, Svelte diagnostics, strict type checks, unit tests, and Playwright tests to GitHub Actions CI with pinned SHAs and failure diagnostics.
3. **Completed (technical) / Pending (publication)** — `DOPLOY-AUDIT-001`, `DOPLOY-FIX-001`, and `DOPLOY-OPS-003`: Audit and fix foundation findings, verify post-merge CI on `main` (`823aa64`), and prepare `v0.1.0` release notes and changelog. Publication of the `v0.1.0` prerelease remains pending.

## Delivery practice

- Track each feature in GitHub Issues against a version milestone. Include acceptance checks and link evidence when available.
- Update relevant documentation and project status per task. Record significant decisions, alternatives and consequences under docs/decisions/. Maintain CHANGELOG.md from the first release.
- Audit each phase. Review security-sensitive modules as introduced and repeat the security review before public release. Increase stability testing from smoke checks to repeated deployments, restarts and sustained load. Record duration, workload, failures and recovery.
- Use alpha, beta and release candidate prereleases as confidence increases. Keep publication separate from implementation.
- Use the maintainer's portfolio as the first real deployment after fixture-based rollback succeeds. Start in an isolated environment. Obtain authorization before changing live traffic.

## Later scope

Docker Registry inputs, Buildpacks and external notifications remain planned without a version assignment. Multi-host management stays outside the single-host MVP. Licensing is deferred.

# Doploy | Project context

**Version 0.5 · 2026-12-17 · Product planning**

Doploy is a lightweight, open-source, self-hosted deployment platform for developers who want to run applications on infrastructure they control. The goal is to make deploying a revision, checking its health and diagnosing a failed release possible from one web interface.

This document describes product intent. It makes no claims about implemented features. The approved architecture defines the first local workflow and later integrations.

## Confirmed goals

1. **Personal use.** The maintainer will use Doploy to deploy and operate their own projects. Prioritize problems encountered in that workflow.
2. **Open-source alternative.** Give other developers a lightweight alternative to Coolify and Dokploy that they can install, inspect and extend on their own infrastructure.
3. **Engineering portfolio.** Demonstrate design, backend engineering and operations through a working deployment, documented trade-offs and reproducible failure tests.

## Proposed evidence for an initial public release

- The maintainer can deploy a personal project and demonstrate recovery from a failed update.
- A second developer can follow the README on a clean host and deploy a sample app without private configuration from the maintainer.
- Contributors can find the license, setup instructions, test commands and security reporting process.

## Problem and audience

A developer running a small web app may repeat the same steps after each change. They fetch a revision, build an image, replace a container, inspect logs and check which version is serving traffic. When a build fails, it can be unclear whether the previous version is still running.

The proposed first user is a developer managing their own trusted applications on a single machine. They should be able to answer three questions from the application page.

- Which revision is running now?
- What happened during the latest deployment?
- What can I do next if it failed?

## Product direction

- Manage Docker deployments from a web interface.
- Support automatic deployments from GitHub push events.
- Offer automatic HTTPS for eligible domains, using Let's Encrypt through Traefik.
- Keep local development useful without a public domain or incoming internet traffic.

## Confirmed MVP environments

Each installation manages one Docker host. Developers can run Doploy locally or install it directly on a Linux server, including a VPS. Local development must work without renting a server. Bun is the runtime for the Doploy backend. Applications deployed through Doploy choose their own runtime.

Keep host-specific operations separate from deployment logic so a future release can manage multiple remote hosts. Remote fleet management is outside the MVP.

## First milestone

Start with one operator, one host and one HTTP application from a trusted local Git repository with a Dockerfile. The operator selects a revision, a container port and a health check path, then starts a deployment manually.

1. Record the selected commit and create a deployment entry.
2. Build the image and start a candidate container.
3. Check the candidate before marking it active.
4. Show the running revision separately from the latest attempt. On failure, show the failed step and a useful diagnostic with sensitive values removed.
5. Allow the operator to retry after correcting the problem.

**Example** — Revision A is healthy. The operator deploys B, which fails its health check. The application page still identifies A as active and shows B as failed. The operator can inspect B's logs and deploy a corrected revision C.

### How to evaluate the milestone

| Scenario | Observable outcome |
| --- | --- |
| First deployment | A local request reaches the app and the displayed commit matches the selected revision. |
| Failed first build | The attempt shows the failing step and no revision appears active. |
| Failed replacement | The previous app still responds and the failed attempt has its own record. |
| Retry after correction | The corrected revision becomes active and the earlier failure remains visible. |
| Local-only setup | The workflow completes without GitHub webhooks, public DNS or certificate issuance. |

## Approved scope beyond the first demonstration

Use blue-green deployments with health checks, automatic recovery and manual rollback. Queue one deployment at a time per host. Include dashboard notifications and live metrics with configurable history defaulting to 24 hours.

Add GitHub, Docker Registry, Buildpacks and external notifications in later stages.

## Scope boundaries

Defer GitHub automation and public HTTPS until the local workflow is reliable. Keep multi-host scheduling, shared hosting for untrusted tenants, billing, managed databases and arbitrary build pipelines outside the proposed first release.

Treat deployment privileges as sensitive. Restrict deployment actions to the authorized operator, keep credentials out of logs and avoid exposing host controls to deployed applications. The initial trust model assumes the operator controls the source code.

## Decisions still open

- Which open-source license should govern distribution and contributions?

- Which local Docker setup and Linux distributions should we validate first?
- How many earlier release images should remain available for manual rollback?
- How should administrator access and encrypted secrets be recovered after a host failure?

See TECH_STACK.md for the approved stack and ARCHITECTURE.md for the approved deployment flow.

## Keeping context current

Use this file for product purpose, audience and scope. Update it when those change. Keep verified progress and the next task in PROJECT_STATUS.md, milestone order in ROADMAP.md and accepted technical decisions in docs/decisions/. These are planned companion documents.

When preparing an agent task, use PROMPT_CONVENTIONS.md and check the latest repository evidence. Label proposals explicitly. If the repository is unavailable, say which facts remain unverified.

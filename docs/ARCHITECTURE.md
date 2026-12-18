# Doploy | Single-host architecture

**Architecture baseline 1.0 · 2026-12-17**

TECH_STACK.md records technology choices. The architecture is approved. Lease mechanics and routing file updates are proposed implementation details. No implementation has been verified.

## First workflow

An administrator deploys a commit from a trusted local repository containing a Dockerfile. The dashboard should always distinguish the latest attempt from the revision serving requests. A failed build of B must leave a healthy A reachable.

## Monorepo

Use Bun workspaces. Put the dashboard, API and worker in apps/web, apps/api and apps/worker. Share persistence, Docker integration, contracts, configuration and UI through packages/database, packages/docker, packages/shared, packages/config and packages/ui. Keep deployment assets in infrastructure/, automation in scripts/ and .github/, and project decisions in docs/.

## Components

Start with a modular monolith in a Bun workspace. Run the API and a background worker as separate processes from the same codebase. Use one local SQLite database on a persistent volume. Each installation manages one Docker host.

| Component | Responsibility |
| --- | --- |
| SvelteKit dashboard | Submit commands over REST, display status and read-only SSE logs, and reconnect using the last event ID. |
| Elysia API | Verify Better Auth sessions, validate requests and persist deployment intent. Serve authorized status queries and event streams. |
| Worker | Claim jobs, resolve revisions, build images, perform health checks and coordinate routing. Keep Docker access here. |
| ContainerProvider | Wrap Dockerode operations behind a host-aware interface. Supply a fake implementation for tests. |
| Traefik | Read generated routing files and direct traffic to the selected release. Start with local HTTP. |
| SQLite | Store apps, deployment attempts, jobs, ordered events, encrypted secrets and active release references. |

## Blue-green deployment lifecycle

1. Accept an application ID, commit and request ID. In one transaction, create the attempt and job. Return the original attempt for a repeated request ID.
2. Claim the oldest queued job with a time-limited lease. Begin with one active deployment per host, including rollback and route verification. Keep database transactions short.
3. Build the pinned revision. Label resources with the application and attempt IDs. Start the candidate on an internal network. Persist progress events.
4. Probe the configured health endpoint within a bounded interval. On failure, preserve the existing route and remove only the failed candidate. A failed first deployment leaves no active release.
5. Save the previous target and intended target before changing the route. Replace the routing file atomically. Verify the served revision through Traefik before marking it active.
6. If verification fails, restore and verify the previous route. If routing remains uncertain, flag manual intervention and preserve both containers. Retire the previous container only after confirmed success.

## Restart and recovery

After a lease expires, inspect labeled resources and actual routing before retrying work. If a crash occurred after switching traffic, reconcile the observed revision with the recorded intent. Do not start a duplicate build or delete a potentially active container. Surface unresolved discrepancies in the dashboard.

## Access and data boundaries

Create the initial administrator through a one-time local setup step. Keep public registration disabled. Authorize each event stream and stop delivery when the session expires. Keep the master key outside SQLite and the repository. Exclude secret values from events, job payloads and logs. Keep application containers isolated from the Docker socket and control-plane volumes.

## First demonstration

Deploy A, submit an unhealthy B and confirm A still responds. Restart the worker during a healthy C rollout, then verify that traffic, deployment history and the dashboard agree. Repeat locally and on Linux. Record evidence separately for each environment.

## Rollback policy

Automatically preserve or restore the last healthy release when a deployment fails. For manual rollback, queue a new attempt referencing an earlier release by immutable image digest. Verify availability and health before switching traffic. Keep the previous attempts in history. If the image is unavailable, report that without changing the route. Application rollback does not reverse database migrations or volume writes.

## Monitoring and notifications

Stream CPU, memory, network, storage and health data over SSE. Retain historical metrics for a configurable period, initially 24 hours. Prune expired samples independently of deployment history. Show deployment outcomes and recovery warnings in the dashboard.

## Delivery stages

1. Start with local Git and a Dockerfile, one host and dashboard notifications.
2. Add GitHub integration and Docker Registry images in stages. Registry images bypass the build step. Add Buildpacks later for automatic build detection.
3. Expand notifications to Discord, Telegram, email and outbound webhooks.

## Additional acceptance checks

Queue two deployments and confirm the second waits through route verification. Manually restore A after C and verify that the dashboard retains both attempts. Test the metrics retention boundary with a controlled clock and confirm that old deployment records survive pruning.

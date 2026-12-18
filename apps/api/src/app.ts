import { openapi } from "@elysiajs/openapi";
import { Elysia, t } from "elysia";
import { version } from "../package.json";

const healthResponseSchema = t.Object({
  status: t.Literal("ok"),
});

export function createApp() {
  return new Elysia()
    .use(
      openapi({
        documentation: {
          info: {
            title: "Doploy API",
            version,
            description: "Doploy self-hosted deployment platform API",
          },
        },
      }),
    )
    .get("/api/v1/health", () => ({ status: "ok" as const }), {
      response: {
        200: healthResponseSchema,
      },
      detail: {
        summary: "Health check",
        description: "Returns the API service health status.",
        tags: ["System"],
      },
    });
}

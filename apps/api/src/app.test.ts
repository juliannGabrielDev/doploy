import { describe, expect, it } from "bun:test";
import { createApp } from "./app";

describe("GET /api/v1/health", () => {
  it("returns 200 with status ok", async () => {
    const app = createApp();
    const response = await app.handle(
      new Request("http://localhost/api/v1/health"),
    );

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ status: "ok" });
  });
});

import { createApp } from "./app";

const port = Number(process.env.PORT ?? 3001);
const hostname = process.env.HOST ?? "127.0.0.1";

const app = createApp().listen({
  port,
  hostname,
});

console.log(
  `Doploy API listening on http://${hostname}:${app.server?.port ?? port}`,
);

import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { openapi } from "@elysiajs/openapi";
import * as Sentry from "@sentry/bun";
import { auth, OpenAPI } from "./utils/auth";
import { createAIStream } from "./modules/ai";
import { UIMessage } from "ai";
import { db } from "./database/client";
import { sql } from "bun";
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});

const PORT = process.env.PORT || 3000;

const app = new Elysia()
  .use(
    openapi({
      documentation: {
        info: {
          title: "Elysia",
          description:
            "Elysia is a simple and powerful HTTP framework for Bun.",
          version: "1.0.0",
        },
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
        servers: [
          {
            url: `http://localhost:${PORT}`,
            description: "Localhost",
          },
        ],
      },
    }),
  )
  .use(
    cors({
      origin: "*",
      credentials: true,
    }),
  )
  .mount("/api", auth.handler)
  .macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        const session = await auth.api.getSession({ headers });
        if (!session) return status(401);
        return {
          user: session.user,
          session: session.session,
        };
      },
    },
  })
  .get("/", () => "Hello Elysia")
  .options("/*", () => "Hello Elysia")
  .post(
    "/chat",
    ({ body }) => {
      const { messages } = body;
      const stream = createAIStream(messages as UIMessage[]);
      return stream.toUIMessageStreamResponse();
    },
    {
      body: t.Object({
        messages: t.Array(t.Any()),
      }),
    },
  )
  .get("/health", (context) => {
    context.body = "OK";
  })

  .listen(PORT);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

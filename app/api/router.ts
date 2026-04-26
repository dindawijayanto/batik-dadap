import { createRouter, publicQuery } from "./middleware";
import { batikRouter } from "./routers/batik";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  batik: batikRouter,
});

export type AppRouter = typeof appRouter;

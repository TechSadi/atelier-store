# CLAUDE.md

@AGENTS.md

## Gotchas

- Next.js 16.5, React 19.3, Tailwind v4, Better Auth 1.7 and Drizzle 0.45 are newer than most training data. Check `node_modules/next/dist/docs/` before writing Next.js code.
- `next.config.ts` sets `cacheComponents: true` and `partialPrefetching: true`. Runtime APIs (`cookies()`, `headers()`, session reads) must sit behind `<Suspense>`, otherwise the build fails. The route-level `dynamic` export isn't supported. See `guides/authentication-with-cache-components.md` in the bundled docs for reading sessions (`use cache: private`).
- Tailwind is wired through a Turbopack CSS loader (`@tailwindcss/turbopack`), not PostCSS. There is no `postcss.config`.
- Env vars live in `.env.local` (template: `.env.example`). `drizzle.config.ts` loads `.env.local` explicitly via dotenv, since drizzle-kit runs outside Next.
- `src/db/index.ts` throws at import time if `DATABASE_URL` is unset, so `next build` needs it set (any syntactically valid Postgres URL works; the Neon HTTP driver doesn't connect until a query runs).
- Add tables to `src/db/schema.ts`, or to files re-exported from it, so that both the typed `db` client and drizzle-kit pick them up.
- In `src/lib/auth.ts`, the `nextCookies()` plugin must stay **last** in `plugins` so Server Actions can set auth cookies.

## Current state

No sign-in methods are enabled yet, and the Better Auth tables (user/session/account/verification) don't exist. Generate them with `npx @better-auth/cli generate --config src/lib/auth.ts`, put them into the Drizzle schema, then run `db:push` or `db:generate` + `db:migrate`. Until that's done, auth requests will fail at runtime.

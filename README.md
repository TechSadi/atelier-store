# Atelier Store

Next.js eCommerce starter: TypeScript, Tailwind CSS v4, Better Auth, Drizzle ORM and Neon Postgres.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run dev
```

## Structure

```
src/
  app/
    api/auth/[...all]/route.ts  # Better Auth route handler
  db/
    index.ts                    # Drizzle client (Neon HTTP driver)
    schema.ts                   # Drizzle tables (empty for now)
  lib/
    auth.ts                     # Better Auth server instance
    auth-client.ts              # Better Auth React client
drizzle.config.ts               # drizzle-kit config (reads .env.local)
```

## Scripts

| Script               | Purpose                                  |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the dev server                     |
| `npm run build`      | Production build                         |
| `npm run lint`       | ESLint                                   |
| `npm run db:generate`| Generate SQL migrations from the schema  |
| `npm run db:migrate` | Apply migrations                         |
| `npm run db:push`    | Push the schema directly (prototyping)   |
| `npm run db:studio`  | Open Drizzle Studio                      |

## Next steps

- Generate Better Auth tables into `src/db/schema.ts` with
  `npx @better-auth/cli generate --config src/lib/auth.ts`, then `npm run db:push`.
- Enable sign-in methods (e.g. `emailAndPassword`, social providers) in `src/lib/auth.ts`.

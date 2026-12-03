<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# hireloop-client

Early-stage scaffold (single "initial commit" plus in-progress auth): `app/` is the App Router, `components/ui/` holds shadcn primitives. Only `app/page.tsx` and `button` exist so far; `public/image/` already contains brand assets (`logo.png`, `globe.png`, `cta-bg.png`) that nothing imports yet.

## Commands

- `npm run dev` / `npm run build` / `npm run start`
- Verify changes with `npm run lint` then `npm run typecheck`. No test runner, test script, or CI workflow exists — do not invent one unless asked.
- `npm run format` only matches `*.{ts,tsx}`, so the `.js` auth files are skipped; format them explicitly with `npx prettier --write <file>`.
- Windows: if `npm` fails with a PowerShell execution-policy error, run `npm.cmd run <script>`.

## Conventions

- Path alias `@/*` maps to the repo root — there is no `src/` directory.
- `cn` lives in `lib/utils.ts`, which re-exports the `cn` npm package (not clsx + tailwind-merge). Import from `@/lib/utils` as shadcn components do.
- Tailwind v4 is CSS-first: tokens are in `app/globals.css` (`@import "tailwindcss"`, `@theme inline`); there is no `tailwind.config.*`.
- shadcn config is `components.json` (style `base-nova`, RSC on, lucide icons, base-ui based). Add primitives with `npx shadcn@latest add <name>`; they are written to `components/ui/`.
- Prettier (`.prettierrc`): no semicolons, double quotes, LF, and Tailwind class sorting via `prettier-plugin-tailwindcss` (stylesheet `app/globals.css`, extra functions `cn`/`cva`).
- Dark mode is class-based (`.dark`) via `next-themes`; pressing `d` toggles it (`components/theme-provider.tsx`). Keep `suppressHydrationWarning` on `<html>`.

## Auth (better-auth + MongoDB)

- Server config `lib/auth.js`, browser client `lib/auth-client.js`, route handler `app/api/auth/[...all]/route.js` (`toNextJsHandler`). These are `.js` (not typechecked) amid a TS codebase.
- `lib/auth.js` hardcodes `mongodb://localhost:27017`, db `hireloop` — a local MongoDB must be running for auth to work; this URI should move to an env var.
- `.env` defines only `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`. Google sign-in reads `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`, which are not set, so that provider cannot work until they are.
- `lib/auth-client.js` creates two clients: `signIn`/`signUp`/`useSession` are re-exported from a second `createAuthClient()` that omits `baseURL`. Consolidate to one client rather than adding a third.
- `.env*` is gitignored — never commit secrets or copy values into source.

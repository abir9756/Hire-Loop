<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# hireloop-client

Next.js App Router job board: better-auth password auth, role-based dashboards (seeker / recruiter / admin), and a recruiter job-posting UI. Plain JavaScript (`.js` / `.jsx`) — no TypeScript and no `src/` directory.

## Commands

- `npm run dev` / `npm run build` / `npm run start`; `npm run lint` runs plain `eslint` (flat config), not `next lint`.
- Verify changes with `npm run lint` then `npm run build`. No test runner, test script, or CI workflow exists — do not invent one unless asked.
- `npm run format` rewrites `**/*.{js,jsx,mjs,css,json,md}` with Prettier.
- Windows: if `npm` fails with a PowerShell execution-policy error, run `npm.cmd run <script>`.

## Conventions

- Path alias `@/*` maps to the repo root via `jsconfig.json`.
- `cn` lives in `lib/utils.js` and re-exports the `cn` npm package (not clsx + tailwind-merge).
- Tailwind v4 is CSS-first: tokens are in `app/globals.css` (`@theme inline`); there is no `tailwind.config.*`. Prefer tokens like `bg-brand` / `text-brand`; `font-heading` is aliased to the sans font.
- shadcn uses style `base-nova` on Base UI (`@base-ui/react`), not Radix. Primitives take a `render` prop for polymorphism (`<AlertDialogTrigger render={<Button />} />`), not `asChild` — check an existing `components/ui/*` file before composing.
- Add primitives with `npx shadcn@latest add <name>`; they are written to `components/ui/`.
- Prettier (`.prettierrc`): no semicolons, double quotes, LF, 2-space indent, and Tailwind class sorting via `prettier-plugin-tailwindcss` (stylesheet `app/globals.css`, extra functions `cn` / `cva`).
- Dark mode is class-based (`.dark`) via `next-themes`; keep `suppressHydrationWarning` on `<html>`. `components/theme-provider.jsx` currently toggles the theme on any non-modifier keydown outside form fields (the intended `d`-only check is missing).

## Auth & roles

- Server config `lib/auth.js`, browser client `lib/auth-client.js`, route handler `app/api/auth/[...all]/route.js` (`toNextJsHandler`).
- better-auth uses email/password plus a custom `user.role` field validated to `seeker | recruiter | admin`, defaulting to `seeker`; sign-up sends the selected role.
- A local MongoDB (`BETTER_AUTH_DB_URL`, database `hireloop`) must be running for auth. The Google `socialProviders` block in `lib/auth.js` is commented out, so that provider does not work.
- Client code reads the session with `authClient.useSession()` and uses `session.user.role` to choose `/dashboard/{role}` and the sidebar menu. There is no middleware or server-side route guard yet, and the sidebar falls back to `seeker` when signed out.
- Required env keys: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `BETTER_AUTH_DB_URL`, `NEXT_PUBLIC_API_BASE_URL`. `.env*` is gitignored — never commit secrets or copy values into source.

## Jobs backend

- Job data comes from a separate HTTP service at `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:8000`), not MongoDB; it must be running to load `/dashboard/recruiter/jobs`.
- `lib/api/jobs.js` holds read helpers (`getJobs`, used by a server component); `lib/actions/jobs.js` holds plain `fetch` mutations (`createJob`, `deleteJob`). Despite the folder name, these are **not** Next Server Actions.
- `app/dashboard/{seeker,admin}` and the recruiter dashboard root are placeholders; `app/dashboard/recruiter/jobs/` is the only fully built flow.

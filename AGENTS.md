# AGENTS.md

TanStack Start + React 19 frontend-only template targeting Cloudflare Workers. TypeScript strict mode, Tailwind CSS v4, shadcn/ui, and EN/ZH URL-based localization. This is a public frontend demo of the complete TANSHIP product: no backend services are bundled — no database, auth, payments, email, AI, or storage. Auth/checkout/newsletter pages are UI stubs that show a demo toast on submit.

## Commands

```bash
pnpm dev               # Dev server, normally http://localhost:3000
pnpm generate-routes   # Regenerate src/routeTree.gen.ts
pnpm test              # Vitest + TypeScript (passes with no test files)
pnpm build             # Production build → dist/
pnpm preview           # Preview production build
pnpm deploy:dry-run    # Build + wrangler deploy --dry-run
pnpm deploy            # Build + wrangler deploy
```

## Project Map

- `src/routes/`: TanStack Router file routes. `src/routeTree.gen.ts` is generated.
- `src/features/`: page content and feature-scoped components/data/hooks.
- `src/components/ui/`: shadcn primitives; `src/components/magicui/`: Magic UI.
- `src/lib/`: client utilities (brand, i18n navigation, payment/newsletter page helpers).
- `src/i18n/`: locale resources, URL helpers, formatters, and SEO translators.
- `src/data/demo-data.ts`: demo source of truth — types and `DEMO_SESSION` (simulated signed-in user).
- `src/hooks/`: client hooks; `use-auth-session`/`use-current-user` are fed by `DEMO_SESSION`, not a backend.
- `src/server/preferences.ts`: the only server function; reads UI-preference cookies in the root loader. No DB/bindings required.
- `src/server.ts`: Cloudflare Worker entry (delegates to TanStack Start).
- `src/tests/`: Vitest tests (may be empty; `passWithNoTests` is set).

Aliases `@/*` and `#/*` both resolve to `src/*`.

## Core Conventions

### Routes

- After adding or changing route files, run `pnpm generate-routes`; never hand-edit `src/routeTree.gen.ts`.
- Route loaders return serializable data only. Do not add new API routes or server functions; this template is frontend-only.
- There is no MDX content registry; `/blog` renders an empty state.

### UI

- Prefer `AppLink`, `AppImage`, and `cn()` over raw framework-specific alternatives.
- Use existing shadcn components and semantic theme tokens. Do not hardcode colors.
- Keep shadcn files in `src/components/ui/` and Magic UI files in `src/components/magicui/`.
- Install shadcn with `npx shadcn@latest add <name>`. Decline overwrites of customized primitives.
- Install Magic UI with `npx shadcn@latest add @magicui/<name> --path src/components/magicui`.
- UI changes must cover desktop and mobile. Browser or visual verification is performed only when the user explicitly requests it for the current task.

### Demo Mode

- Auth, checkout, subscription recovery, and newsletter forms are UI stubs: submit handlers call `showDemoAction()` (`src/lib/demo-action.ts`), which shows the "available in the full version" toast. Keep that behavior; never simulate success.
- The simulated user comes from `DEMO_SESSION` in `src/data/demo-data.ts` via `useAuthSession`/`useCurrentUser`.
- Dashboard figures are static demo data. Inert buttons (Export, Refresh, ...) are intentional.
- Marketing copy describes the complete product as a preview; keep claims aligned with the frontend-only nature of this template.

### i18n

- English URLs are unprefixed; Simplified Chinese uses `/zh`. The public URL is the only locale source — no locale cookies, localStorage, or browser-language inference.
- Use `useTranslation(namespace)` in components and `src/i18n/seo.ts` in route `head()`.
- All visible UI text must come from translations, including accessibility text, errors, status messages, counts, SEO metadata, and structured descriptions. Keep EN/ZH keys in parity.
- Use stable IDs for keys/values/sentinels; translate only at render time.
- Format dates, numbers, and currencies with `src/i18n/format.ts`.
- Do not translate legal long-form bodies, simulated business records, brand names, code, URLs, emails, or filenames. Their surrounding UI chrome still requires translation.

## Runtime Invariants

- Cloudflare Workers is the only supported server runtime, via `@cloudflare/vite-plugin`. `wrangler.jsonc` has only the `ASSETS` binding — no D1, R2, AI, or KV. Do not add bindings or backend services.
- The only env vars are `VITE_*` client vars documented in `.env.example` and mirrored in `wrangler.jsonc` `vars`.
- The only server function is `getUIPreferences` (`src/server/preferences.ts`), a cookie parse used by the root loader; it needs no bindings.
- Public auth pages are `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, `/check-email`, and `/auth-error`; `/login` and `/register` are compatibility redirects.
- Do not add `.dev.vars`; local runtime configuration uses `.env.local`.

## Testing and Verification

- Add tests in `src/tests/`; do not colocate them with production modules. The suite currently has no test files and passes via `passWithNoTests`.
- Run `pnpm build` after every code change. Scope tests to affected files during development:
  - **Trivial change** (class name, copy, CSS only): `pnpm build` is sufficient.
  - **Single-module change**: `pnpm build` + relevant test file(s).
  - **Multi-module or core-logic change**: `pnpm build` + relevant test file(s); defer the full `pnpm test` to the pre-commit phase.
- The full `pnpm test` runs once before committing, after all delegated work is complete, by the primary agent only. Subagents may run targeted tests only. Never run multiple full test or build commands concurrently.
- As a general capacity guardrail for this 16 GB Mac, use at most the primary agent plus three subagents concurrently; this limit does not attribute the 2026-07-25 memory incident to MCPs or subagents. Context7 may remain enabled; keep shadcn and other local Node/stdio MCP servers disabled by default and enable them only when needed. Prefer existing skills or one-shot CLI commands for occasional tooling needs.
- Do not run E2E, browser smoke, or visual verification by default. Use browser tooling only when the user explicitly requests it for the current task.

## Gotchas

1. The dev server defaults to port 3000 but may move to 3001 unless `--strictPort` is used; read the startup log.
2. `react-tweet` SSR requires its `noExternal` Vite configuration.
3. Runtime canvas/JS colors must resolve computed CSS variables and re-read them after theme changes.
4. Do not edit unrelated code or formatting. Preserve user changes in a dirty worktree.
5. Demo files may be deleted only when the task actually requires removing demo content.

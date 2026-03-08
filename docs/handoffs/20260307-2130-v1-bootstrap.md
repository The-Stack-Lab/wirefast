---
date: 2026-03-07 21:30
branch: main
commit: (no commits yet — all files untracked)
status: in_progress
working_set:
  - src/lib/storage.ts
  - src/lib/claude.ts
  - src/lib/wireframe-primitives.ts
  - src/components/wireframe-renderer.tsx
  - src/app/api/generate/route.ts
  - src/app/p/[slug]/page.tsx
---

# Handoff: V1 Bootstrap — Full App Scaffolded

## Resume
**Goal:** Build wirefast.dev V1: describe → generate wireframe → share link → iterate.
**State:** Entire app scaffolded from zero. 22 files created. `npm run build` and `npm run lint` pass clean. No commits yet — everything is untracked. No runtime testing done (needs `ANTHROPIC_API_KEY` for generate flow, but in-memory storage works without Vercel infra).
**Next:** Initial git commit, then run `npm run dev` and manually test the landing page → `/new` → generate flow end-to-end with a real API key.
**Do not repeat:** Don't use `create-next-app` — the project is already fully scaffolded. Don't install additional dependencies.

## Verify
```bash
git status -sb
npm run build 2>&1 | tail -20
npm run lint 2>&1 | tail -5
```

## Next Steps
1. **Initial git commit** — Stage all files, commit as initial scaffold. Done when: `git log` shows one commit.
2. **End-to-end smoke test** — Set `ANTHROPIC_API_KEY` in `.env.local`, run `npm run dev`, create a wireframe at `/new`. Done when: redirected to `/p/{slug}` with rendered wireframe in iframe.
3. **Verify iframe rendering** — Test that generated wireframe renders with working tabs/interactivity inside the sandboxed iframe. Pay attention to: Sucrase transpilation of JSX, primitives availability, React hooks (useState). Done when: tabs switch, toggles work.
4. **Iterate flow test** — From `/p/{slug}`, click Edit, submit an iteration prompt. Done when: new version appears with v2 in version switcher.
5. **Deploy to Vercel** — Connect repo, set env vars (ANTHROPIC_API_KEY, KV, Blob). Done when: production build succeeds on Vercel.

## Failed Approaches
- **Tried:** Using `next lint` with no eslint config
  - **Signal:** Interactive prompt asking "How would you like to configure ESLint?" blocking the CLI
  - **Cause:** Next.js 15 requires `eslint.config.mjs` with flat config format
  - **Retry only if:** N/A — fixed by creating `eslint.config.mjs` with `@eslint/eslintrc` FlatCompat

## Decisions
| Decision | Rationale |
|----------|-----------|
| Manual scaffold, not create-next-app | Existing files (CLAUDE.md, context/, wireframe-system-prompt.ts) would conflict with create-next-app's scaffolding |
| Tailwind v4 with `@tailwindcss/postcss` | No `tailwind.config.ts` needed — Tailwind v4 uses CSS `@import "tailwindcss"` directly |
| In-memory storage fallback | `storage.ts` checks for `KV_REST_API_URL` and `BLOB_READ_WRITE_TOKEN` — if missing, uses `Map` objects. Full flow works locally without Vercel infra |
| Primitives as raw JS string, not JSX | Injected into iframe `<script>` block — must be plain `React.createElement()` calls, not JSX (no transpiler runs on primitives) |
| `sandbox="allow-scripts"` only on iframe | No `allow-same-origin` — generated code is fully sandboxed. Height communicated via `postMessage`. |
| Claude Sonnet 4 for generation | Specified `claude-sonnet-4-20250514` in `claude.ts` — good balance of speed and quality for wireframe generation |

## Notes
- `wireframe-system-prompt.ts` exists in BOTH root (original) and `src/lib/` (copy used by app). Root file can be deleted after commit.
- `@vercel/kv` is deprecated (npm warns). Works fine for V1 but should migrate to Upstash Redis for production.
- `mnt/` directory exists in repo root — unclear purpose, not used by app.
- No `tailwind.config.ts` file — Tailwind v4 doesn't need one when using `@import "tailwindcss"` in CSS.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

wirefast.dev is a wireframing tool where Claude generates interactive structural wireframes as React components. Users describe what they want, Claude builds it, and they get a shareable link. This is a thinking-out-loud tool for layout, hierarchy, and interaction patterns — not a design tool.

## Current state

The project is in initialization phase. Planning docs, system prompt, and a reference wireframe exist, but the Next.js app has not been scaffolded yet. The first step is `npx create-next-app` or equivalent setup.

## Commands

```bash
npm run dev          # Start Next.js dev server (port 3000)
npm run build        # Production build
npm run lint         # ESLint
vercel               # Preview deployment
vercel --prod        # Production deployment
```

## Architecture

- **Framework:** Next.js App Router, TypeScript strict mode
- **Styling:** Tailwind CSS only (no CSS modules, no styled-components)
- **AI:** Claude API (Anthropic) for wireframe generation
- **Storage:** Vercel KV (project metadata) + Vercel Blob (generated component code)
- **Rendering:** Sandboxed iframe renderer transpiles generated JSX with Sucrase

### Key routes

| Route | Auth | Purpose |
|-------|------|---------|
| `/` | None | Landing page |
| `/new` | Required | Create new wireframe project |
| `/p/[slug]` | None (public) | View wireframe |
| `/p/[slug]/edit` | Required | Iterate on wireframe |
| `/api/generate` | — | Claude API: new wireframe |
| `/api/iterate` | — | Claude API: update existing |

### Data flow

1. User describes wireframe → `/api/generate` calls Claude with system prompt from `wireframe-system-prompt.ts`
2. Claude returns a single React component (no imports, primitives are in scope)
3. Component stored in Vercel Blob at `wireframes/{slug}/v{version}.jsx`
4. Project metadata stored in Vercel KV at `project:{slug}`
5. `wireframe-renderer.tsx` renders the component in a sandboxed iframe with React + Tailwind + primitives pre-loaded
6. Iteration goes through `/api/iterate` with existing code + new prompt

### Data model

```typescript
interface WireProject {
  slug: string;           // Random 8-char alphanumeric
  title: string;
  createdAt: string;      // ISO timestamp
  createdBy: string;
  currentVersion: number;
}

interface WireVersion {
  projectSlug: string;
  version: number;
  prompt: string;         // What the user asked for
  code: string;           // Generated React/JSX component code
  views: string[];        // View names (tabs)
  createdAt: string;
  parentVersion?: number;
}
```

## Claude API constraints

The system prompt in `wireframe-system-prompt.ts` constrains Claude to ONLY generate wireframes. Generated output is always:

- A single default-exported React component with no import statements
- Interactive (useState for tabs, toggles, disclosures)
- Multi-view with tabbed navigation
- Uses the wireframe primitives (Box, Badge, Btn, Tabs, Dot, Bar, Divider, Note, FieldRow, ModalShell) — these are injected into iframe scope, not imported
- Grayscale stone palette with type-coded accent colors (blue, green, purple, amber)
- Annotated with `<Note>` components explaining layout decisions

See `context/card-detail-wireframes-v2.jsx` for a complete reference wireframe showing all primitives and patterns in use.

## Wireframe visual language

- Dashed borders = placeholder/flexible areas
- Solid borders = defined containers
- Rounded dots with labels = icon placeholders
- Horizontal bars = text line placeholders
- Colored badges = type/status indicators
- Blue callout boxes = design rationale notes

## Sandboxed rendering

The iframe is sandboxed (`sandbox="allow-scripts"`). Generated code has no access to parent window, no network requests. It can only use React, Tailwind, and the provided primitives. Sucrase handles JSX transpilation (no Babel).

## Sharing

- URLs: `wirefast.dev/p/{slug}` (public viewing, no auth needed)
- Version pinning: `wirefast.dev/p/{slug}?v=3`
- `/p/[slug]` routes must NOT have Vercel deployment protection

## Code conventions

- TypeScript strict mode, no `any` types
- Functional components only
- Named exports for utilities, default exports for page/layout components
- Tailwind utility classes in app components; inline styles only in generated wireframe code
- kebab-case files, PascalCase components
- try/catch around all API calls with user-facing error messages

## Environment variables

```
ANTHROPIC_API_KEY=sk-ant-...
KV_REST_API_URL=...
KV_REST_API_TOKEN=...
BLOB_READ_WRITE_TOKEN=...
NEXT_PUBLIC_APP_URL=https://wirefast.dev
```

## V1 scope

Landing page → create project (text prompt) → Claude generates multi-view wireframe → shareable URL → iterate with prompts → version history. Nothing else.

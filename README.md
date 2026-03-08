# wirefast.dev

Fast wireframes. Share a link. That's it.

## What it is

A lightweight wireframing tool powered by Claude. You start a new project, describe what you want to wireframe, and Claude builds it as interactive React components. Each project gets a unique shareable URL. Anyone with the link can view and interact with the wireframes. No login required to view.

## How it works

1. You create a new project at wirefast.dev
2. You describe what you need: "Card detail modal with left/right split, video player, metadata panel"
3. Claude generates interactive wireframe components (React/Tailwind)
4. Each project gets a unique URL: wirefast.dev/p/a8f3k2j
5. You send that link to your team. They click, they see it, they interact with it.
6. You iterate: "Add a theater mode view" → Claude updates the project
7. Every iteration is a new version. Previous versions are accessible.

## What Claude does in wirefast

Claude is scoped to one thing: wireframing. It doesn't write production code, it doesn't do backend logic, it doesn't build apps. It generates structural wireframe components that communicate layout, hierarchy, interaction patterns, and information architecture.

Claude's output is always:
- Interactive (clickable tabs, toggles, state changes)
- Structural (shows layout logic, not pixel-perfect design)
- Annotated (design rationale notes on each view)
- Shareable (renders in-browser, no install needed)

## Tech stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **AI:** Claude API (Anthropic)
- **Hosting:** Vercel
- **Storage:** Vercel KV (project metadata) + Vercel Blob (generated components)
- **Auth:** Clerk or NextAuth (for creators only; viewers don't need auth)
- **Domain:** wirefast.dev

## Project structure

```
wirefast/
├── CLAUDE.md                    # Claude Code instructions
├── README.md                    # This file
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── .env.local                   # API keys
├── public/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Landing page
│   │   ├── new/
│   │   │   └── page.tsx         # Create new project
│   │   ├── p/
│   │   │   └── [slug]/
│   │   │       ├── page.tsx     # View wireframe (public, no auth)
│   │   │       └── edit/
│   │   │           └── page.tsx # Edit wireframe (auth required)
│   │   └── api/
│   │       ├── generate/
│   │       │   └── route.ts     # Claude API: generate wireframe
│   │       ├── iterate/
│   │       │   └── route.ts     # Claude API: update existing wireframe
│   │       └── projects/
│   │           └── route.ts     # CRUD for projects
│   ├── components/
│   │   ├── wireframe-renderer.tsx  # Sandboxed React renderer
│   │   ├── prompt-input.tsx        # Chat/prompt input
│   │   ├── version-switcher.tsx    # Version history nav
│   │   ├── view-tabs.tsx           # Multi-view tab switcher
│   │   └── share-button.tsx        # Copy share link
│   ├── lib/
│   │   ├── claude.ts            # Claude API client
│   │   ├── storage.ts           # Vercel KV/Blob helpers
│   │   ├── slug.ts              # Random slug generator
│   │   └── wireframe-system-prompt.ts  # The wireframe-only system prompt
│   └── types/
│       └── index.ts             # TypeScript types
└── wireframe-primitives/
    ├── README.md                # Primitive component docs
    ├── box.tsx                  # Container with label/dashed/solid
    ├── badge.tsx                # Status/type badges
    ├── button.tsx               # Wireframe buttons
    ├── tabs.tsx                 # Tab switcher
    ├── dot.tsx                  # Icon placeholder circles
    ├── bar.tsx                  # Placeholder bars (text lines)
    ├── divider.tsx              # Horizontal rules
    ├── note.tsx                 # Design rationale callouts
    ├── field-row.tsx            # Label/value metadata rows
    └── modal-shell.tsx          # Split-panel modal container
```

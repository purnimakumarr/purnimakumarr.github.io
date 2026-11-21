# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Purnima Kumar's personal portfolio, built with Next.js (App Router, TypeScript) and deployed on Vercel. It was migrated from Astro / GitHub Pages; the old Astro source is kept for reference in `astro-legacy/` (excluded from TypeScript and ESLint) and can be deleted once the migration is verified.

## Commands

```bash
npm install
npm run dev      # next dev
npm run build    # next build
npm run start    # serve the production build
npm run lint     # eslint (flat config, eslint.config.mjs); Next 16 has no `next lint`
```

No test suite. Copy `.env.example` to `.env.local` for local env vars.

## Environment

- `NEXT_PUBLIC_SITE_URL`: canonical/OG/JSON-LD base URL (`src/lib/site.ts`). Set to the Vercel URL in production.
- `GITHUB_TOKEN`: server-only, no scopes needed. Without it the GitHub contributions number silently uses the fallback value.

## Architecture

- **Content**: `src/lib/data/profile.ts` holds all static copy as typed exports. Edit content there, not in components. Project screenshots are referenced by slug and resolved to imported images in `src/lib/data/project-images.ts` (images live in `src/assets/`).
- **Live stats**: `src/lib/stats/` fetches GitHub (REST for repos/followers, GraphQL for contributions) and LeetCode (unofficial `leetcode.com/graphql`) on the server, cached 1h with `unstable_cache`. Fetchers throw inside the cached function and fall back to `FALLBACK_STATS` (`fallback.ts`) outside it, so failures never get cached and the page never errors. Bump the fallback snapshot occasionally. `src/app/page.tsx` fetches once and passes the results to `Hero` and `Skills` as props.
- **Routes**: `/` (`src/app/page.tsx`, sections composed from `src/components/*`) and `/updates` (`/journey` redirects to it via `next.config.ts`). `src/app/layout.tsx` renders `Nav` and `Footer` around all pages, sets metadata, and inlines the pre-paint theme script (reads `localStorage.theme` / `prefers-color-scheme`, sets `data-theme` on `<html>`, adds a `motion` class). `src/app/template.tsx` fades pages in on navigation.
- **Theming**: dark/light is the `data-theme` attribute on `<html>`; `Nav.tsx` observes it with `useSyncExternalStore` and toggles it. Color tokens are CSS variables in `src/app/globals.css`; never hardcode theme colors in modules.
- **Styling**: CSS Modules colocated per component (`X.module.css`, camelCase classes). `globals.css` only holds tokens, `@font-face`, reset, and shared primitives (`.container`, `.section`, `.card`, `.chip`, `.kicker`, `.links`, `.skip`, `.sr-only`), referenced as plain string classes and combined with `clsx`. Selectors that target those globals or `html[data-theme]` from a module need `:global(...)`.
- **Animation**: `motion` (`motion/react`). `Reveal` wraps each section (scroll-in), `StatsCounter` rolls the hero numbers up from 0 on mount, `Nav` has the theme icon swap and shared-layout hover underline. All honor `usePrefersReducedMotion` (`src/lib/hooks`). Server HTML contains the real stat numbers; the roll is a client-side mount effect only.
- **Icons**: `lucide-react` for UI icons; brand icons from `@icons-pack/react-simple-icons`, except LinkedIn (removed from simple-icons) which comes from `react-icons/fa6`.
- **Nav anchors**: `Nav.tsx` links are `#section` on `/` and `/#section` elsewhere.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a Next.js 16 portfolio/showcase application using the App Router pattern with React 19.

### Directory Structure

- `src/app/` - App Router pages and components
  - `components/` - Reusable React components (Header, Footer, ZapModal, HomeHero, SpaceInvaders, etc.)
  - Page routes: audit, about, blog, podcast, stack, space-invaders, breathe

### Key Patterns

- **Client Components**: Most pages use `'use client'` for interactivity
- **Server Component**: Root layout (`layout.tsx`) is a server component
- **Framer Motion**: Used for animations in Header and other components
- **Tailwind CSS**: Primary styling with custom colors (`currencyGreen`, `treasuryGold`)

### External Integrations

- **Bitcoin/Lightning**: ZapModal provides Bitcoin address and Strike.me link for payments
- **Ko-fi**: External donation link
- **Amaze Commerce Merch**: Creator merchandise store (app.amazecommerce.com/shop/chep)
- **YouTube**: Video content (https://www.youtube.com/@ConorChepenik)

### Social Links (Footer)

- LinkedIn, X/Twitter, GitHub, YouTube

### Podcast

- `content/podcast/episodes.json` holds the episodes shown at `/podcast`. To add one, put it anywhere in the list with its YouTube ID, guest, ISO date, length in seconds, summary paragraphs, and chapters (start in seconds). Sorting, the home page card, and the sitemap follow.
- Client components import from `src/lib/podcast-config.ts`, never `src/lib/podcast.ts`, so the episode data stays out of the browser bundle.

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json)

### Daily Writing Archive

- `content/writing/<year>/<id>.json` holds Conor's daily posts, an independent copy of the chepsblog.com data. Do not edit these, `index.json`, or `manifest.json` by hand.
- Import new posts: `npm run import:writing -- --from <dir>` (re-runnable; `--update` replaces changed posts), then commit and deploy.
- `src/lib/writing-config.ts` holds `DAILY_CANONICAL_BASE`, which decides whether chepsblog.com or binmucker.com is the canonical copy. If it changes, update the wording in `public/llms.txt`.

### External Images

Images from `i.nostr.build` are allowed (configured in next.config.ts). Daily posts hotlink Medium images with plain `<img>`.

# Swift Shopper

Swift Shopper is a personal shopper marketplace MVP. Version 1 focuses on customers creating shopping requests, approved shoppers fulfilling those requests, and admins supervising the workflow.

## Phase 1 scope

This phase creates the project foundation only:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase client helper placeholders
- Environment variable example file
- Basic responsive landing page

No production shopping workflow, database schema, authentication flow, or payment processing is implemented yet. Those will be added in later phases.

## Requirements

- Node.js 20 or newer
- npm
- A Supabase project, when we start authentication and database work in later phases

## Getting started

Install dependencies:

```bash
npm install
```

Copy the example environment file:

```bash
cp .env.example .env.local
```

Fill in Supabase values when available. For Phase 1, the landing page can run without connecting to Supabase as long as Supabase helper functions are not called.

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Next.js, usually `http://localhost:3000`.

## Useful commands

```bash
npm run dev
npm run build
npm run typecheck
npm run lint
```

## Architecture notes for beginners

- `app/` contains pages and layouts for the Next.js App Router.
- `app/page.tsx` is the public landing page.
- `app/layout.tsx` wraps every page and defines shared metadata.
- `app/globals.css` contains global styling and imports Tailwind CSS.
- `lib/supabase/` contains helper functions for future Supabase browser and server usage.
- `.env.example` documents configuration values without exposing secrets.

## Payment safety note

Swift Shopper will not implement an unregulated wallet or claim to provide escrow. Future payment functionality will store payment records and statuses while actual custody, settlement, refunds, and disputes are handled by a licensed payment provider.

## Planned phases

1. Project foundation
2. Supabase database schema and Row Level Security policies
3. Authentication and role-based profiles
4. Customer shopping request workflow
5. Shopper workflow
6. Admin dashboard
7. Receipt uploads and order status history
8. Payment abstraction and payment records
9. Notifications
10. Testing, security hardening, and deployment preparation

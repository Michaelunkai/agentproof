# AgentProof

[![Built with React](https://img.shields.io/badge/React-19-7dd3a8?style=for-the-badge)](https://react.dev/)
[![Netlify Ready](https://img.shields.io/badge/Netlify-ready-d8a84f?style=for-the-badge)](https://www.netlify.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-f5ead5?style=for-the-badge)](https://www.typescriptlang.org/)

**Proof-of-work for AI coding agents.**

AgentProof turns messy AI-assisted coding sessions into client-ready proof packs with GitHub evidence, Netlify deploy proof, test results, reviewer notes, risk levels, and explicit human approval gates.

## Live Demo

Production: **https://agentproof.netlify.app**

Netlify deploy logs: https://app.netlify.com/projects/agentproof/deploys/6a0b57626bf6a1d1f451126e

## Preview

Desktop preview captured from the verified production deployment:

![AgentProof deployed desktop preview](docs/assets/deployed-desktop-preview.png)

Mobile preview captured from the same deployment:

![AgentProof deployed mobile preview](docs/assets/deployed-mobile-preview.png)

Local production-build previews are also saved in `docs/assets/local-desktop-preview.png` and `docs/assets/local-mobile-preview.png`.

## Why This Exists

AI agents can move fast, but clients and teams still need trust before they approve, merge, deploy, or pay. AgentProof packages the evidence into a format a non-agent operator can actually understand.

## What It Includes

- Premium React landing page with a paid-beta funnel.
- Interactive proof dashboard demo.
- Client-ready proof report preview.
- Netlify Functions backend for health checks, waitlist leads, proof runs, and Stripe-ready checkout.
- Supabase Postgres migration for leads, proof runs, checks, audit events, organizations, users, and billing intents.
- Zod validation for API input.
- Stripe-ready checkout endpoint with safe paid-waitlist fallback.
- Professional documentation for local development, deployment, database setup, security, and GTM.

## Architecture

```mermaid
flowchart LR
  Visitor["Visitor / buyer"] --> React["React + Vite frontend"]
  React --> API["Netlify Functions API"]
  API --> Supabase["Supabase Postgres"]
  API --> Stripe["Stripe checkout"]
  API --> Fallback["Paid beta fallback"]
```

## API Routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/health` | `GET` | Runtime health and configured-service booleans |
| `/api/waitlist` | `POST` | Validate and save paid-beta leads |
| `/api/proof-runs` | `GET` | Load proof runs from Supabase or static demo fallback |
| `/api/proof-runs` | `POST` | Create a proof run when database is configured |
| `/api/create-checkout-session` | `POST` | Create Stripe checkout or return paid-beta fallback |

## Local Development

```powershell
npm install
npm run typecheck
npm run test
npm run build
npm run preview -- --host 127.0.0.1
```

Run from any folder with Windows PowerShell 5:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -Command "Set-Location -LiteralPath 'C:\Users\micha\Documents\Codex\2026-05-18\based-on-everything-you-know-about-2'; npm run dev -- --host 127.0.0.1"
```

## Environment Variables

Copy `.env.example` to `.env` locally when using live integrations. Do not commit `.env`.

| Variable | Required for MVP deploy | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | No | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Server-only database writes |
| `SUPABASE_ANON_KEY` | No | Future public auth client key |
| `STRIPE_SECRET_KEY` | No | Server-only Stripe checkout |
| `STRIPE_PRICE_SOLO` | No | Solo plan price ID |
| `STRIPE_PRICE_AGENCY` | No | Agency plan price ID |
| `STRIPE_PRICE_TEAM` | No | Team plan price ID |
| `APP_BASE_URL` | No | Checkout success/cancel base URL |

Without Supabase credentials, the dashboard uses static demo data and waitlist requests return a safe local-mode success ID. Without Stripe credentials, checkout returns a clear paid-beta fallback.

## Database

Run `supabase/migrations/001_initial_schema.sql` in Supabase to create:

- `organizations`
- `users`
- `waitlist_leads`
- `proof_runs`
- `proof_checks`
- `audit_events`
- `billing_intents`

The schema enables row-level security and indexes key lookup fields.

## Deployment

The Netlify build is controlled by `netlify.toml`.

```powershell
npx netlify-cli deploy --build --prod
```

Set secrets through Netlify UI, CLI, or API. Function runtime secrets should not be treated as complete just because they exist in `netlify.toml`.

## Security And Privacy

- No secrets belong in client code or Git history.
- Waitlist data is limited to business contact information.
- All public API writes are validated server-side.
- Stripe checkout is server-only and gracefully falls back when billing is not configured.
- Supabase service role key is server-only.

## Go-To-Market

AgentProof starts as a paid beta for people who already sell or review AI-assisted code delivery.

- Solo Operator: `$19/month`
- AI Agency: `$49/month`
- Team: `$149/month`

The first paid feature after the MVP is transcript-to-proof-pack generation for Codex, Claude Code, and other coding-agent sessions.

## Verification Checklist

- TypeScript check passes.
- Unit/component tests pass.
- Production build passes.
- Local browser preview is inspected.
- Production Netlify URL is inspected.
- GitHub README includes the final production URL.

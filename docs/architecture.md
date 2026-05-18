# AgentProof Architecture

AgentProof is a Netlify-hosted full-stack MVP for packaging AI-agent coding work into client-ready proof packs.

## Runtime Shape

- `Vite + React + TypeScript` renders the marketing site, dashboard demo, pricing, and waitlist.
- Netlify Functions expose the backend API behind `/api/*` redirects.
- Supabase Postgres stores waitlist leads, proof runs, checks, audit events, organizations, users, and billing intents when credentials are configured.
- Stripe checkout is wired through a server-only Netlify Function and falls back to paid-beta waitlist when billing credentials are absent.

## Data Flow

1. Visitors view the premium landing page and proof dashboard.
2. Pricing CTAs try the Stripe-ready checkout endpoint.
3. Missing Stripe configuration returns a safe paid-beta fallback response.
4. Waitlist submissions are validated server-side with Zod.
5. If Supabase is configured, leads are saved to `waitlist_leads`.
6. If Supabase is not configured, the function returns a successful local-mode identifier so the public app remains usable.

## Security Boundaries

- Supabase service role and Stripe secret keys live only in Netlify runtime environment variables.
- Client code never imports server secrets.
- API input is validated with Zod before persistence or billing behavior.
- Row-level security is enabled in the schema for future auth policy work.


# Deployment Guide

## Local

```powershell
npm install
npm run typecheck
npm run test
npm run build
npm run preview -- --host 127.0.0.1
```

## Netlify

The app is configured by `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- API redirect: `/api/*` to `/.netlify/functions/:splat`

Production deploy command:

```powershell
npx netlify-cli deploy --build --prod
```

## Environment Variables

Set runtime secrets through Netlify UI, CLI, or API:

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only database write key |
| `SUPABASE_ANON_KEY` | Public Supabase anon key for future client auth |
| `STRIPE_SECRET_KEY` | Server-only Stripe key |
| `STRIPE_PRICE_SOLO` | Solo subscription price ID |
| `STRIPE_PRICE_AGENCY` | Agency subscription price ID |
| `STRIPE_PRICE_TEAM` | Team subscription price ID |
| `APP_BASE_URL` | Production URL for Stripe success/cancel redirects |

## Supabase

Run `supabase/migrations/001_initial_schema.sql` in Supabase SQL editor or through Supabase CLI. The schema enables row-level security and is structured for organization-scoped auth policies.

## Verification

After deploy:

```powershell
Invoke-WebRequest -UseBasicParsing https://your-site.netlify.app
Invoke-WebRequest -UseBasicParsing https://your-site.netlify.app/api/health
```


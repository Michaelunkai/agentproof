create extension if not exists "pgcrypto";

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  email text not null unique,
  name text not null,
  role text not null,
  created_at timestamptz not null default now()
);

create table if not exists waitlist_leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text not null,
  role text not null,
  team_size text not null,
  message text not null default '',
  source text not null default 'agentproof-site',
  created_at timestamptz not null default now()
);

create table if not exists proof_runs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete set null,
  project_name text not null,
  agent_name text not null,
  status text not null check (status in ('Verified', 'Deployed', 'Needs Review', 'Blocked')),
  proof_score integer not null check (proof_score between 0 and 100),
  github_url text not null,
  deploy_url text not null,
  summary text not null,
  risk_level text not null check (risk_level in ('low', 'medium', 'high')),
  created_at timestamptz not null default now()
);

create table if not exists proof_checks (
  id uuid primary key default gen_random_uuid(),
  proof_run_id uuid not null references proof_runs(id) on delete cascade,
  label text not null,
  status text not null check (status in ('passed', 'warning', 'failed')),
  details text not null,
  created_at timestamptz not null default now()
);

create table if not exists audit_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete set null,
  proof_run_id uuid references proof_runs(id) on delete set null,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists billing_intents (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  plan text not null check (plan in ('solo', 'agency', 'team')),
  status text not null,
  stripe_session_id text,
  created_at timestamptz not null default now()
);

create index if not exists idx_users_organization_id on users(organization_id);
create index if not exists idx_waitlist_leads_email on waitlist_leads(email);
create index if not exists idx_waitlist_leads_created_at on waitlist_leads(created_at desc);
create index if not exists idx_proof_runs_organization_id on proof_runs(organization_id);
create index if not exists idx_proof_runs_created_at on proof_runs(created_at desc);
create index if not exists idx_proof_checks_proof_run_id on proof_checks(proof_run_id);
create index if not exists idx_audit_events_organization_id on audit_events(organization_id);
create index if not exists idx_audit_events_proof_run_id on audit_events(proof_run_id);
create index if not exists idx_audit_events_created_at on audit_events(created_at desc);
create index if not exists idx_billing_intents_email on billing_intents(email);

alter table organizations enable row level security;
alter table users enable row level security;
alter table waitlist_leads enable row level security;
alter table proof_runs enable row level security;
alter table proof_checks enable row level security;
alter table audit_events enable row level security;
alter table billing_intents enable row level security;

comment on table waitlist_leads is 'Public paid-beta lead capture written through Netlify Functions with server-side validation.';
comment on table proof_runs is 'AgentProof delivery evidence records, designed for future organization-scoped auth policies.';
comment on table billing_intents is 'Stripe-ready checkout attempts and paid beta fallback intent tracking.';

-- Contact-form messages the spam check held back from email.
-- Kept so a wrongly held message can be found and answered.
-- Written SERVER-SIDE ONLY via the service role (app/api/contact).
-- Same access model as newsletter_subscribers: RLS on, no policies.

create table if not exists public.contact_flagged (
  id          uuid        primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text        not null,
  email       text        not null,
  reason      text        not null,
  message     text        not null,
  spam_reasons text[]     not null default '{}'
);

create index if not exists contact_flagged_created_at_idx
  on public.contact_flagged (created_at desc);

alter table public.contact_flagged enable row level security;
revoke all on public.contact_flagged from anon, authenticated;
grant select, insert, delete on public.contact_flagged to service_role;

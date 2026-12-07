alter table public.reservations
  alter column distance_meters drop not null,
  alter column duration_seconds drop not null;

create table public.booking_callbacks (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  journey text not null
);
alter table public.booking_callbacks enable row level security;
revoke all on public.booking_callbacks from public, anon, authenticated;
grant select, insert on public.booking_callbacks to service_role;

create table public.booking_incidents (
  kind text primary key,
  active boolean not null default true,
  alerted_at timestamptz not null default now()
);
alter table public.booking_incidents enable row level security;
revoke all on public.booking_incidents from public, anon, authenticated;
grant select, insert, update on public.booking_incidents to service_role;

create function public.claim_booking_incident(incident_kind text)
returns boolean language sql security invoker set search_path = '' as $$
  with claimed as (
    insert into public.booking_incidents (kind) values (incident_kind)
    on conflict (kind) do update set active = true, alerted_at = now()
      where not booking_incidents.active or booking_incidents.alerted_at <= now() - interval '30 minutes'
    returning 1
  ) select exists (select 1 from claimed);
$$;
revoke all on function public.claim_booking_incident(text) from public, anon, authenticated;
grant execute on function public.claim_booking_incident(text) to service_role;

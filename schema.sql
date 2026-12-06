-- Hochzeitsplaner Henry & Paula – Supabase-Schema
-- Einmal komplett im Supabase SQL Editor ausführen.
-- Vorher unten die beiden E-Mail-Adressen eintragen!

-- 1) Mitglieder (nur diese E-Mails haben Zugriff)
create table if not exists public.members (
  email text primary key,
  name  text not null
);

insert into public.members (email, name) values
  ('HENRY_EMAIL_HIER', 'Henry'),
  ('PAULA_EMAIL_HIER', 'Paula')
on conflict (email) do update set name = excluded.name;

-- 2) Alle Planungsdaten in einer Tabelle (kind = locations, gaeste, kosten …)
create table if not exists public.items (
  id         uuid primary key default gen_random_uuid(),
  kind       text not null,
  chapter    text not null,             -- standesamt | trauung | gemeinsam
  data       jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  created_by text,
  updated_at timestamptz not null default now(),
  updated_by text
);
create index if not exists items_kind_chapter on public.items (kind, chapter);
grant select, insert, update, delete on public.items to authenticated;
grant select on public.members to authenticated;

-- 3) Hilfsfunktionen
create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members
                 where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function public.member_name() returns text
language sql stable security definer set search_path = public as $$
  select name from public.members
  where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')) limit 1;
$$;

-- 4) Wer hat was eingetragen – setzt die Datenbank selbst (nicht fälschbar)
create or replace function public.items_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.created_by := public.member_name();
  else
    new.created_at := old.created_at;
    new.created_by := old.created_by;
  end if;
  new.updated_at := now();
  new.updated_by := public.member_name();
  return new;
end $$;

drop trigger if exists items_stamp on public.items;
create trigger items_stamp before insert or update on public.items
for each row execute function public.items_stamp();

-- 5) Zugriffsschutz (Row Level Security)
alter table public.items   enable row level security;
alter table public.members enable row level security;

drop policy if exists items_all on public.items;
create policy items_all on public.items for all to authenticated
  using (public.is_member()) with check (public.is_member());

drop policy if exists members_read on public.members;
create policy members_read on public.members for select to authenticated
  using (public.is_member());

-- 6) Live-Aktualisierung zwischen Handy und Laptop
do $$ begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null; end $$;

-- 7) Speicher für Angebote (PDF) und Ideen-Bilder
insert into storage.buckets (id, name, public)
values ('dokumente', 'dokumente', false)
on conflict (id) do nothing;

drop policy if exists dok_select on storage.objects;
drop policy if exists dok_insert on storage.objects;
drop policy if exists dok_delete on storage.objects;
create policy dok_select on storage.objects for select to authenticated
  using (bucket_id = 'dokumente' and public.is_member());
create policy dok_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'dokumente' and public.is_member());
create policy dok_delete on storage.objects for delete to authenticated
  using (bucket_id = 'dokumente' and public.is_member());

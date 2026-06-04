-- ============================================
-- LISTA DO BEBÊ E DA MAMÃE - SUPABASE
-- Cole este conteúdo no SQL Editor do Supabase
-- ============================================

create table if not exists public.baby_items (
  id uuid primary key default gen_random_uuid(),
  family_key text not null default 'manoel-2026',
  source_id text,
  title text not null,
  person text not null default 'bebê',
  category text not null,
  phase text not null,
  priority text not null,
  status text not null default 'não definido',
  quantity text default '',
  notes text default '',
  is_custom boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists baby_items_family_source_unique
on public.baby_items (family_key, source_id)
where source_id is not null;

create index if not exists baby_items_family_key_idx on public.baby_items (family_key);
create index if not exists baby_items_status_idx on public.baby_items (status);
create index if not exists baby_items_category_idx on public.baby_items (category);
create index if not exists baby_items_phase_idx on public.baby_items (phase);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_baby_items_updated_at on public.baby_items;

create trigger trg_baby_items_updated_at
before update on public.baby_items
for each row
execute function public.set_updated_at();

alter table public.baby_items enable row level security;

drop policy if exists "baby_items_select_public" on public.baby_items;
drop policy if exists "baby_items_insert_public" on public.baby_items;
drop policy if exists "baby_items_update_public" on public.baby_items;
drop policy if exists "baby_items_delete_custom_public" on public.baby_items;

create policy "baby_items_select_public"
on public.baby_items
for select
to anon
using (true);

create policy "baby_items_insert_public"
on public.baby_items
for insert
to anon
with check (true);

create policy "baby_items_update_public"
on public.baby_items
for update
to anon
using (true)
with check (true);

create policy "baby_items_delete_custom_public"
on public.baby_items
for delete
to anon
using (is_custom = true);

grant usage on schema public to anon;
grant select, insert, update, delete on public.baby_items to anon;

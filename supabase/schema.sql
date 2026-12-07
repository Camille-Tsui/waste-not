create table if not exists public.pantry_items (
  id               uuid        primary key default gen_random_uuid(),
  user_id          uuid        not null default auth.uid()
                               references auth.users (id) on delete cascade,
  name             text        not null
                               check (char_length(trim(name)) > 0),
  category         text        not null default 'other'
                               check (category in ('meat', 'vegetable', 'grain', 'other')),
  quantity         numeric     not null default 1
                               check (quantity > 0),
  unit             text,
  storage_location text,
  expiry_date      date        not null,
  status           text        not null default 'active'
                               check (status in ('active', 'used', 'removed')),
  created_at       timestamptz not null default now()
);

create index if not exists pantry_items_user_expiry_idx
  on public.pantry_items (user_id, expiry_date);

alter table public.pantry_items enable row level security;

create policy "Users can view their own items"
  on public.pantry_items
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own items"
  on public.pantry_items
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own items"
  on public.pantry_items
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own items"
  on public.pantry_items
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
-- =====================================================================
-- Adds the 'dairy' category to pantry_items (requested by Camille).
-- The table only allows meat / vegetable / grain / other, so saving a
-- 'dairy' item fails until you run this ONCE.
--
-- How to use: Supabase dashboard -> SQL Editor -> New query ->
-- paste this whole file -> Run. Safe to run twice.
-- =====================================================================

-- 1. Remove the old category rule (whatever it was named)
do $$
declare c record;
begin
  for c in
    select conname
    from pg_constraint
    where conrelid = 'public.pantry_items'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) like '%category%'
  loop
    execute format('alter table public.pantry_items drop constraint %I', c.conname);
  end loop;
end $$;

-- 2. Add the new rule, now including 'dairy'
alter table public.pantry_items
  add constraint pantry_items_category_check
  check (category in ('meat', 'vegetable', 'grain', 'dairy', 'other'));

-- 3. Check it worked: this should list a rule that includes 'dairy'
select pg_get_constraintdef(oid) as category_rule
from pg_constraint
where conrelid = 'public.pantry_items'::regclass
  and contype = 'c'
  and pg_get_constraintdef(oid) like '%category%';

-- ---------------------------------------------------------------------
-- OPTIONAL: move your existing test items into the new category.
-- Paste YOUR user id (Authentication -> Users -> User UID) and uncomment:
--
-- update public.pantry_items
--   set category = 'dairy'
--   where user_id = 'PASTE-YOUR-USER-UID-HERE'
--     and name in ('Milk', 'Cheese', 'Yogurt');
-- ---------------------------------------------------------------------

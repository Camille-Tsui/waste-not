
-- The table only allows meat / vegetable / grain / other, so saving a
-- 'dairy' item fails until you run this ONCE.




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
-- TEST:
-- Paste YOUR user id (Authentication -> Users -> User UID) and uncomment:
--
-- update public.pantry_items
--   set category = 'dairy'
--   where user_id = 'PASTE-YOUR-USER-UID-HERE'
--     and name in ('Milk', 'Cheese', 'Yogurt');
-- ---------------------------------------------------------------------

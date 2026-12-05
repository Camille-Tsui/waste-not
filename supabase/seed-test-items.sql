
-- NOTE: run supabase/add-dairy-category.sql first, or the 'dairy' rows are rejected.
-- TEST DATA ONLY: one item for every freshness status, so you can check
-- the Pantry list (#6). Dates are relative to today.
--
-- How to use:
--  1. Supabase dashboard -> Authentication -> Users -> copy YOUR "User UID"
--  2. Paste it in place of PASTE-YOUR-USER-UID-HERE below (keep the quotes)
--  3. SQL Editor -> New query -> paste this file -> Run

insert into public.pantry_items
  (user_id, name, category, quantity, unit, storage_location, expiry_date)
values
  ('PASTE-YOUR-USER-UID-HERE', 'Milk',           'dairy',     1,   'L',   'Fridge',  current_date - 2),
  ('PASTE-YOUR-USER-UID-HERE', 'Bread',          'grain',     1,   null,  'Pantry',  current_date - 1),
  ('PASTE-YOUR-USER-UID-HERE', 'Spinach',        'vegetable', 1,   null,  'Fridge',  current_date),
  ('PASTE-YOUR-USER-UID-HERE', 'Cheese',         'dairy',     1,   null,  'Fridge',  current_date + 1),
  ('PASTE-YOUR-USER-UID-HERE', 'Chicken breast', 'meat',      2,   null,  'Freezer', current_date + 2),
  ('PASTE-YOUR-USER-UID-HERE', 'Yogurt',         'dairy',     4,   null,  'Fridge',  current_date + 3),
  ('PASTE-YOUR-USER-UID-HERE', 'Eggs',           'other',     12,  null,  'Fridge',  current_date + 4),
  ('PASTE-YOUR-USER-UID-HERE', 'Carrots',        'vegetable', 3,   null,  'Fridge',  current_date + 10),
  ('PASTE-YOUR-USER-UID-HERE', 'Rice',           'grain',     500, 'g',   'Pantry',  current_date + 60);

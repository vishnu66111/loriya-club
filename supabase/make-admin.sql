-- Make a user an admin (run in Supabase SQL Editor)
-- Replace the email below with YOUR admin login email

-- 1) Promote existing profile
update public.profiles
set role = 'admin'
where email = 'vishnurajpurohit661@gmail.com';

-- 2) If no profile row exists (user was created before schema/trigger):
insert into public.profiles (id, name, email, role)
select
  id,
  coalesce(raw_user_meta_data->>'name', split_part(email, '@', 1)),
  email,
  'admin'
from auth.users
where email = 'vishnurajpurohit661@gmail.com'
on conflict (id) do update set role = 'admin';

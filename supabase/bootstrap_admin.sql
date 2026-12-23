-- =============================================================================
-- ONE-TIME SECURE ADMIN BOOTSTRAP — AAPLE GUHAGAR
-- =============================================================================
-- Step 1: In Supabase Dashboard -> Authentication -> Users -> "Add user"
--         Create your first admin account with:
--           Email:    [YOUR_ADMIN_EMAIL]
--           Password: [SET_SECURE_PASSWORD_PRIVATELY]
--           Check "Auto Confirm User"
--
-- Step 2: Run the SQL below in Supabase Dashboard -> SQL Editor,
--         replacing YOUR_ADMIN_EMAIL with the exact email you created.
--         (NEVER use raw_user_meta_data for authorization; ALWAYS app_metadata.)
-- =============================================================================

update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
where email = 'YOUR_ADMIN_EMAIL';

insert into public.profiles (id, email, full_name, role)
select id, email, coalesce(raw_user_meta_data ->> 'full_name', 'Administrator'), 'admin'
from auth.users
where email = 'YOUR_ADMIN_EMAIL'
on conflict (id) do update set role = 'admin', updated_at = timezone('utc', now());

-- Invite the owner's email first in Supabase Dashboard > Authentication > Users.
-- Replace the placeholder with the exact invited email, then run in SQL Editor.
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where lower(email) = lower('REPLACE_WITH_OWNER_EMAIL');
-- Verify:
select id,email,raw_app_meta_data ->> 'role' as role
from auth.users where lower(email)=lower('REPLACE_WITH_OWNER_EMAIL');

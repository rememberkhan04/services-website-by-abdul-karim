# Kamil Services Gilgit

Static multi-page website connected to Supabase for content management.

## Admin
- `/admin/` — private email/password sign-in
- `/admin/dashboard.html` — manage services, photos, prices, WhatsApp order number, contact details, address/map and social media URLs.
- No public registration. Admin access requires Supabase `app_metadata.role = "admin"`.

## Supabase
Project: `https://ijdkxwpksgwfnlxhzsyj.supabase.co`
The browser uses the publishable key in `js/supabase-config.js`. It is intended for browser use; Row Level Security protects writes. Never add a service-role or secret key to this repository.

### One-time owner setup
1. Supabase Dashboard → Authentication → Settings → turn off Allow new users to sign up. Then Authentication → Users → invite the owner's email.
2. Replace `REPLACE_WITH_OWNER_EMAIL` in `supabase/admin_setup.sql` with the exact invited email and run it in SQL Editor.
3. Verify the query returns the owner with role `admin`; complete invite and password setup.
4. Sign in at `/admin/`.

Keep public sign-ups disabled. The admin role is stored in `app_metadata`, not user-editable metadata.

## Database and storage
- `public.site_settings` and `public.services` have RLS enabled.
- Visitors can read settings and active services.
- Only users whose JWT app_metadata role is admin can mutate data.
- Public `service-images` bucket allows reads; uploads/updates/deletes require admin role.

Deploy repository root to Vercel or Netlify as a static site, no build command. Add production URL to Supabase Auth URL Configuration before sending invites. Booking requests open WhatsApp directly and are not stored in the database.

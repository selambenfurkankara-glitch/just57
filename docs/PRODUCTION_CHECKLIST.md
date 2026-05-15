# Production Checklist

Use this before sharing Just57 with outside testers.

## Required Before Public Testing

- [ ] GitHub repository is up to date.
- [ ] Vercel deployment succeeds.
- [ ] Supabase project is created.
- [ ] `supabase/schema.sql` has been run.
- [ ] Vercel environment variables are set:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_SITE_URL`
- [ ] Supabase Auth redirect URL includes `/auth/callback`.
- [ ] Magic link sign-in works on the deployed URL.
- [ ] Creating a goal persists after refresh.
- [ ] Completing a timer creates one promise for the day.
- [ ] Dashboard shows the updated goal progress.
- [ ] Goal edit/delete/current selection works.
- [ ] Privacy and Terms pages are reachable.

## Product Decisions To Confirm

- [ ] Can a user complete the same goal more than once per day?
- [ ] Should multiple goals count toward one overall streak?
- [ ] Should missed days reset streak or show recovery?
- [ ] Is WhatsApp part of MVP 1 or sprint 2?
- [ ] Is email reminder needed before WhatsApp?

## Not Yet Production-Complete

- WhatsApp delivery is not live.
- Reminder scheduling is not live.
- Account deletion/export is not implemented.
- Error tracking is not connected.
- Analytics are not connected.
- Custom domain is not configured.

## Suggested First Test

Invite 5-10 users and ask them to:

1. Sign in.
2. Create one personal goal.
3. Complete one 57 second promise.
4. Return the next day and repeat.
5. Report where they felt confused or motivated.

# Just57

Just57 helps people break starting resistance by keeping one tiny promise to a personal goal for 57 seconds.

## Current Product State

This repository contains a testable MVP:

- Mobile-first Next.js app
- Custom personal goals
- 57 second timer
- Dashboard with goal progress, streak, 57-promise milestone, seals, and recent activity
- Demo mode using browser storage
- Supabase-ready auth and database integration
- Privacy and Terms pages
- WhatsApp reminder settings prototype

## Local Development

```bash
npm install
npm run dev -- -p 3001
```

Open:

```text
http://localhost:3001/dashboard
```

## Environment Variables

Create `.env.local` for real Supabase persistence:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3001
```

Without these values, Just57 runs in demo mode and saves progress only in the current browser.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Copy the project URL and anon key into `.env.local` locally and Vercel environment variables in production.
5. In Supabase Auth settings, add the deployed site URL and callback URL:

```text
https://your-domain.com/auth/callback
```

## Scripts

```bash
npm run lint
npm run build
npm run dev
```

## Deployment

Deploy on Vercel:

1. Import the GitHub repository.
2. Keep framework as Next.js.
3. Add Supabase environment variables.
4. Deploy.

See `docs/PRODUCTION_CHECKLIST.md` before sending to real users.

# OmoGiwa.

Personal portfolio and creative technology website for Omogbolahan Giwa. Built with Next.js App Router, React, CSS, and Supabase.

## Local development

1. Install Node.js (use the version supported by the deployed Next.js release).
2. Copy `.env.example` to `.env.local`.
3. Add the required environment values.
4. Install the exact locked dependencies with `npm ci`.
5. Start the development server with `npm run dev`.

Production build: `npm run build`  
Production server: `npm run start`

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable key. Never put a service-role or secret key in a `NEXT_PUBLIC_` variable.
- `OPENAI_API_KEY` — server-side key for the private writing assistant.
- `GROQ_API_KEY` — server-side key for the public Giwa AI chat endpoint.

Keep real values in Vercel Environment Variables or a local ignored `.env.local`. Never commit secrets.

## Main areas

- `app/` — public pages, API routes, admin routes, and tools.
- `components/` — shared navigation, footer, hero, and interactive components.
- `data/` — assistant knowledge and prompt content.
- `lib/supabase/` — browser and server Supabase clients.
- `public/` — static media and public documents.

## Supabase

The site uses Supabase Auth, Postgres with row-level security, and Storage. The CMS separates public published content from draft/editor content. Hire inquiry attachments are stored in the private `hire-files` bucket; only admins can generate short-lived download links through the protected admin API.

Schema and policy changes are applied to the connected Supabase project. Keep a matching, reviewed SQL migration history in the repository when making future schema changes.

## Deployment

The GitHub `main` branch is connected to Vercel. A successful GitHub Vercel commit status confirms that Vercel completed that deployment; still verify important visitor flows after release.

## Operational notes

- Do not expose service-role keys or private storage URLs.
- Keep admin and editor access controlled through `admin_profiles`.
- Test inquiry submission and private attachment downloads with an authorised admin account.
- Verify forms, AI endpoints, and browser tools on mobile as well as desktop.
- Keep public fundraising evidence and receipt test pages under deliberate owner control.

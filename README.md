# SP ACC STORE (`estore`)

Upgraded, ready-to-launch BGMI Account Storefront + **Owner-Only Admin Dashboard** built with React, TypeScript, Tailwind CSS, and Supabase (Auth + PostgreSQL Row-Level Security + Storage).

## Features
- **Public Storefront:**
  - **Home (`/`)**: Hero with `SP ACC STORE` branding, live stats, featured accounts, trust highlights, and customer reviews preview.
  - **Stock (`/stock`)**: Search, category filter, price range filter, hide-sold toggle, screenshot carousel, discount badges, and pre-filled **Buy on Telegram / WhatsApp** buttons.
  - **Proofs (`/proofs`)**: Deal & payment proofs gallery with category filter and full-screen lightbox.
  - **Reviews (`/reviews`)**: Verified customer feedback + public submission form (submissions stay hidden until approved by the Owner).
  - **Buy / Sell (`/buy-sell`)**: Editable pre-filled templates for buying or selling accounts.
  - **Updates (`/updates`)** & **Socials (`/socials`)**: Announcements and anti-impersonator verification links.
- **Owner-Only Admin (`/admin`):**
  - Manage **Stock & Prices** (add, edit, quick-price edit, status toggle, upload screenshots).
  - Upload & delete **Transaction Proofs**.
  - Moderate **Customer Feedback** (approve/hide/delete).
  - Post & delete **Updates**.
  - Update **Store Settings** (Telegram, WhatsApp, Instagram, YouTube, notice banner).

## Security Setup (Strict Owner-Only Access)
1. Create a free project on [Supabase](https://supabase.com).
2. Open **SQL Editor** and run [`supabase/schema.sql`](./supabase/schema.sql).
3. Go to **Authentication → Providers → Email** and **disable "Allow new users to sign up"** so outsiders cannot create accounts.
4. Go to **Authentication → Users → Add User** and create your friend's single owner login (email + strong password).
5. Copy that user's **UUID** and run in SQL Editor:
   ```sql
   insert into public.admin_users (user_id, email)
   values ('PASTE-USER-UUID-HERE', 'owner@yourdomain.com');
   ```
   *(Optional: enable MFA/2FA on the Supabase account for extra protection.)*

## Local Development & Deployment
1. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Run locally:
   ```bash
   npm install
   npm run dev
   ```
3. Push to GitHub (`estore`):
   ```bash
   git remote add origin https://github.com/<YOUR_USERNAME>/estore.git
   git push -u origin main
   ```
4. Deploy on **Netlify** or **Vercel** (both `netlify.toml` and `vercel.json` are included) and add `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` in Environment Variables.

# Loriya Club — Supabase & Admin Setup

Deploy-ready backend (Supabase) + separate React admin app (`loriya-admin/`).

## 1. Create Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Note your **Project URL** and **anon public** key (Settings → API)

## 2. Run database SQL

In **SQL Editor**, run in order:

1. `supabase/schema.sql` — tables, RLS, triggers
2. `supabase/seed.sql` — 17 products
3. `supabase/storage.sql` — product image bucket (optional)

## 3. Create admin user

1. **Authentication** → **Users** → **Add user** (email + password)
2. **Table Editor** → `profiles` → find that user → set `role` to `admin`

## 4. Configure the shop

Copy `js/config.example.js` → `js/config.js` and paste your URL + anon key:

```js
const SUPABASE_CONFIG = {
  url: 'https://xxxx.supabase.co',
  anonKey: 'eyJ...'
};
```

Deploy the shop folder (Netlify/Vercel static). Orders and products sync when config is set; otherwise the site uses local fallback data.

## 5. Configure admin app

```bash
cd loriya-admin
copy .env.example .env
```

Edit `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (same values as the shop `js/config.js`).

Then start the dev server:

```bash
npm install
npm run dev
```

**Windows — if `npm run dev` says scripts are disabled:** use either:

```powershell
npm.cmd run dev
```

or double-click / run:

```text
loriya-admin\dev.cmd
```

Or allow scripts once (PowerShell as your user):

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Open http://localhost:5173 and sign in with your admin user.

## 6. Deploy admin (Vercel)

```bash
cd loriya-admin
npm run build
```

- Import project on Vercel
- Root directory: `loriya-admin`
- Add env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- Suggested domain: `admin.yourdomain.com`

## Architecture

| App | Path | Purpose |
|-----|------|---------|
| Shop | `loriya/` (HTML) | Customers browse & checkout |
| Admin | `loriya-admin/` (React) | You manage products & orders |
| Backend | Supabase | Shared Postgres + Auth |

## RLS summary

- **products**: public read; admin write
- **orders**: anyone can insert (checkout); admin reads/updates all; customers read own by email
- **profiles**: admin full access; users read own

## Admin sign-in (deployed on Vercel)

### A. Red banner: “Supabase not connected”

Your Supabase keys were not available when the admin app was built.

**Get keys:** Supabase Dashboard → **Project Settings** → **API**
- **Project URL** → use as `VITE_SUPABASE_URL`
- **anon public** key → use as `VITE_SUPABASE_ANON_KEY` (not the `service_role` key)

**On Vercel (required for live admin):**

1. Open your **loriya-admin** project on Vercel (not the shop project)
2. **Settings** → **Environment Variables**
3. Add both variables for **Production** (and Preview if you use preview URLs):

   | Name | Value |
   |------|--------|
   | `VITE_SUPABASE_URL` | `https://YOUR_REF.supabase.co` |
   | `VITE_SUPABASE_ANON_KEY` | `eyJhbG...` (long anon key) |

4. **Deployments** → latest deployment → **⋯** → **Redeploy**
5. Wait until build finishes, then hard-refresh the admin site (Ctrl+F5)

**Local test:**

```powershell
cd loriya-admin
copy .env.example .env
# Edit .env — paste the same URL and anon key
npm.cmd run dev
```

If keys are correct, the red “not connected” box disappears on the login page.

### B. Error: “Invalid login credentials”

1. Supabase → **Authentication** → **Users** → confirm the user exists
2. Reset password if needed (**Send password recovery** or set a new password in dashboard)
3. **Authentication** → **Providers** → **Email** → turn off **Confirm email** while testing (otherwise unconfirmed users cannot sign in)

### C. Error: “not an admin” or “No profile found”

Run `supabase/make-admin.sql` in the SQL Editor (replace `YOUR_EMAIL@example.com` with your login email).

Or manually: **Table Editor** → `profiles` → your row → set `role` to `admin`.

### D. Auth URL (recommended)

Supabase → **Authentication** → **URL Configuration**:

- **Site URL**: your admin URL (e.g. `https://your-admin.vercel.app`)
- **Redirect URLs**: add the same URL and `http://localhost:5173/**`

## Troubleshooting

- **Access denied after login** → `profiles.role` must be `admin` (see make-admin.sql)
- **Products not updating on shop** → check `js/config.js` and browser console
- **Orders empty in admin** → place a test order on the shop with config filled in

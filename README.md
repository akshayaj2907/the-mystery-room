# THE MYSTERY ROOM — Hidden Object Adventure

> **Every room hides a secret. Can you find them all?**

**THE MYSTERY ROOM** is a full-stack hidden-object adventure game built with React, Vite, Tailwind CSS, Framer Motion, Lucide React, and Supabase (with automatic offline Guest Mode fallback via `localStorage`).

---

## Features

- **5 Hand-Illustrated Interactive SVG Chambers**:
  1. **The Forgotten Attic** (10 objects · Apprentice)
  2. **The Haunted Library** (10 objects · Investigator)
  3. **The Abandoned Laboratory** (11 objects · Forensic)
  4. **The Detective's Office** (11 objects · Inspector)
  5. **The Secret Mansion** (12 objects · Master Sleuth)
- **Precision Responsive Hitboxes**: Every room renders in an aligned `1200x720` SVG coordinate space so hidden objects remain accurately clickable across desktop, tablet, and mobile viewports.
- **Full Gameplay Loop**: Live timer, running score, hint system with spotlight beacons & clues, pause/resume, auto-saved in-progress sessions, Web Audio API synthesized sound effects + toggleable ambient soundtrack, confetti celebration, and 1–3 star ratings.
- **Daily Mystery Challenge & Achievements**: Daily rotating room challenge with bonus score and 7 detective badges.
- **Dual Persistence Architecture**:
  - **Guest Mode**: Works immediately with zero backend configuration using `localStorage`.
  - **Supabase Cloud Mode**: Full authentication, Row Level Security (RLS), server-validated score calculation via PostgreSQL RPC (`submit_game_result`), and a global leaderboard (`get_global_leaderboard`).

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Run Locally

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To run the automated test suite or production build:

```bash
npm test
npm run build
```

---

## 3. Use Guest Mode Without Supabase

No `.env` file is required to play locally. When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are unset or blank:

- The app automatically boots in **Guest Mode**.
- Your detective alias, unlocked chambers, best scores, best times, achievements, game history, and mid-room save states persist automatically in browser `localStorage`.
- The Leaderboard page displays your **Local Detective Statistics** instead of simulated global rankings.

---

## 4. Configure Supabase (Optional Cloud Auth & Global Leaderboard)

1. Create a free project at [supabase.com](https://supabase.com).
2. In your Supabase Dashboard, go to **Project Settings → API** and copy:
   - **Project URL** (`VITE_SUPABASE_URL`)
   - **anon public key** (`VITE_SUPABASE_ANON_KEY`)
   - *Never use or expose your `service_role` secret key in frontend code.*
3. Create a `.env` file in the project root (based on `.env.example`):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

---

## 5. Run the Database SQL

1. Open your Supabase Dashboard → **SQL Editor**.
2. Paste the full contents of [`supabase/schema.sql`](./supabase/schema.sql) and click **Run**.
3. This creates:
   - Tables: `rooms`, `profiles`, `player_progress`, `game_results`, `player_achievements`
   - Row Level Security (RLS) policies
   - `handle_new_user` auth trigger to initialize profiles and unlock Room 1 on registration
   - Server-validated RPC `submit_game_result` (validates completion invariants, computes scores & stars server-side, unlocks the next room, and awards achievements)
   - Public RPC `get_global_leaderboard`

---

## 6. Deploy Using GitHub and Vercel (Free Tier)

1. Push this repository to a GitHub repository (make sure `.env` is ignored; `.gitignore` excludes it automatically).
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Import your repository. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`).
4. [`vercel.json`](./vercel.json) is already included to handle client-side React Router routes.
5. Click **Deploy**.

---

## 7. Configure Environment Variables in Vercel

To enable Supabase authentication and global leaderboards on your deployed Vercel site:

1. Open your project in the **Vercel Dashboard → Settings → Environment Variables**.
2. Add:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase `anon` public key
3. Trigger a **Redeploy** from the Deployments tab so Vite bakes the environment variables into the production bundle.

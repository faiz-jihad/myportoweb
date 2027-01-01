# Faiz Jihad Al Baihaqi — Bento Studio Portfolio & Supabase Admin Vault

Personal portfolio for **Faiz Jihad Al Baihaqi** (Backend Developer, AI/ML Engineer, and Google Student Ambassador 2026 at Politeknik Negeri Indramayu), designed after the obsidian minimalist aesthetic and bento-box motion system of [jorgerieraflores.com](https://jorgerieraflores.com/) — featuring live **cursor-tracking eyes**, **scroll-depth parallax**, **hand-drawn SVG note strokes**, **interactive bento case studies** synced with [github.com/faiz-jihad](https://github.com/faiz-jihad), and a **Supabase Postgres + Auth + Storage** Admin Vault (`#/admin`).

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Supabase Database Setup

The app supports **Supabase Postgres + Auth + Storage** out of the box, with an automatic `localStorage` fallback when `.env` is not configured.

1. Create a Supabase project at [supabase.com](https://supabase.com/).
2. Open **SQL Editor → New Query**, paste [supabase/schema.sql](supabase/schema.sql), and click **Run**. This creates:
   - `public.projects` table with `sort_order`, `updated_at` trigger, and Row Level Security (`anon`/`authenticated` can read; only `authenticated` admins can insert/update/delete).
   - `project-images` public Storage bucket for uploaded project screenshots.
   - Initial seed rows matching all 10 case files.
3. In **Authentication → Users**, create your admin email + password account.
4. Copy `.env.example` to `.env` and fill in your credentials from **Project Settings → API**:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
5. Restart `npm run dev`. The **Admin Vault** badge switches to **Supabase Postgres Live**.

## Admin Vault (`#/admin`)

Click **Admin** in the left vertical spine (or mobile bottom dock / footer) to manage the project list:

- **Default passcode:** `NOIR2026` (changeable inside **Settings**, also has a **Quick Unlock** helper)
- **Full CRUD:** Add new case files, edit titles/summaries/metrics/narratives/colors/tags, delete with confirmation
- **Reorder:** Move projects up or down — changes reflect immediately on the **Already Open** homepage rack and the **Work** archive
- **Status & Featured:** Toggle `live` (shown on homepage rack), `soon` (Paint Still Wet), `redacted`, and Featured flag
- **Custom Mockups & Images:** Choose from 5 surface themes + accent colors, attach an image URL or upload a local file (< 2 MB), with a live side-by-side desk preview
- **Backup & Restore:** Export/Import JSON and Reset to default seed projects
- **Persistence:** Client-side `localStorage` (`sa-noir-projects-v1`) — ready to swap for a REST/Supabase backend if needed later

## Reconstructed Motion System (Verified from Source)

| Element | Trigger | Animation | Duration & Easing |
| :--- | :--- | :--- | :--- |
| Hero Headline | Page Load (Frame 0) | `lift` (`clip-path: inset(0 0 100% 0)` + `translateY(.25em)`) | `0.9s cubic-bezier(.77,0,.18,1)`, `0.14s` line stagger |
| Hero Illustration | Page Load | `rise` (`translateY(7%) -> 0`) | `1.1s cubic-bezier(.2,.7,.2,1)` |
| Hero Scroll Parallax | Scroll (`0 -> 100vh`) | Line 1 `-9vw`, Line 2 `+13vw`, Art `-5vh` + `scale(1 -> 1.12)` | Continuous scroll-linked (`useScroll`/`useTransform`) |
| Lamp Pull-Cord | Ambient + Hover/Click | Damped spring pendulum (`k=5.2, d=0.34`) + tug drop | `requestAnimationFrame` physics |
| Desk Blink Loop | Ambient | Irregular gaps `[3400, 5200, 260, 6400, 4300, 7100, 3900]ms` | `130ms` lid close |
| Ringing Phone Tag | Ambient → Click | `ring` (`±3deg` burst) → stops & swaps headline/scene | `4.5s` cycle after `2.2s` delay |
| Day / Night Lamp Flip | Click lamp / cord | `wipe` (`clip-path: inset(0 0 100% 0) -> inset(0)`) | `0.75s cubic-bezier(.77,0,.18,1)` (View Transitions + curtain fallback) |
| Route / Page Transition | Navigation | `turn` (`clip-path: inset(0 0 0 100%) -> inset(0)`) | `0.36s cubic-bezier(.77,0,.18,1)` |
| Headlines (`.ink`) | Scroll into viewport | Horizontal clip-path wipe (`-12%` margin) | `1.0s cubic-bezier(.77,0,.18,1)` |
| Redacted Bars | Scroll into viewport | `scaleX(1 -> 0)` from right origin | `0.55s cubic-bezier(.77,0,.18,1)` (`0.35s` delay) |
| Content Blocks (`RiseBlock`) | Scroll into viewport | `opacity 0 -> 1`, `translateY(22px -> 0)` | `0.6s` / `0.8s cubic-bezier(.2,.7,.2,1)` |
| Project Rack Preview | Hover / Focus item | Title slides `+10px`; mockup wipes vertically | `0.45s var(--e)` / `0.6s var(--e2)` |
| Services Menu Plate | Hover / Focus dish | Horizontal clip-path wipe across sticky preview | `0.5s cubic-bezier(.77,0,.18,1)` |
| Book-Spine Shelf | Click spine tab | Horizontal `flex-grow: 1 -> 12` | `0.8s cubic-bezier(.77,0,.18,1)` |
| Business Card | Click card / button | 3D flip (`-2.4deg` -> `rotate(1.6deg) rotateY(180deg)`) | `0.8s cubic-bezier(.77,0,.18,1)` |
| Vinyl Record | Toggle button | `rec` continuous rotation (`1.8s linear infinite`) | Stopped by default; user-triggered |
| Custom Cursor | — | **Not present on reference** (native pointer preserved) | — |

## Accessibility & Performance

- Respects `prefers-reduced-motion` globally via Framer Motion `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)`.
- GPU-friendly transforms, `opacity`, and `clip-path` only; zero layout thrashing.
- Full keyboard focus outlines and responsive desktop (`1440px`), laptop (`1280px`), tablet (`768px`), and mobile (`390px`) layouts.


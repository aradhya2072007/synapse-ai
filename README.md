# 🧠 SynapseAI — Neural-Accelerated Learning Grid

<div align="center">

![SynapseAI Banner](https://img.shields.io/badge/SynapseAI-Neural%20Learning-f4a574?style=for-the-badge&logo=zap&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Live%20DB-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-v12-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)

**A premium, production-grade student learning dashboard built with Next.js 15, Supabase, and Framer Motion.**

</div>

---

## 📖 Overview

SynapseAI is a next-generation student learning dashboard built for internship submission. It delivers a premium, hardware-accelerated user experience through glassmorphic bento-grid layouts, real-time Supabase course data, and fluid Framer Motion animations.

Every architectural decision was made with production quality in mind — SSR streaming, proper error boundaries, accessible keyboard navigation, and zero hydration mismatches.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **Live Supabase Integration** | Courses fetched in real-time from Supabase with SSR streaming and `<Suspense>` fallbacks |
| 🎨 **Glassmorphic Bento Grid** | Responsive 1→2→3 column grid with frosted glass cards, warm peach/coral design tokens |
| ⚡ **Framer Motion Animations** | Spring physics, layout transitions, mouse-follow spotlight, staggered entrances |
| 🔄 **Persistent Shell Layout** | Sidebar and background persist across all route navigations without remounting |
| 📱 **Fully Responsive** | Desktop collapsible sidebar + mobile bottom navigation bar |
| 💀 **Production Loading States** | Per-route shimmer skeletons (`loading.tsx`) for every page — no layout shift, no blank flash |
| 🛡️ **Error Boundaries** | `error.tsx` with retry button + custom `not-found.tsx` 404 page |
| ♿ **Accessibility** | Skip-to-content, `focus-visible` rings, `aria-current`, `aria-expanded`, keyboard navigation |
| 🔍 **SEO Optimised** | Title template (`%s | SynapseAI`), per-page metadata, semantic HTML throughout |
| 📊 **Activity Graph** | GitHub-style contribution heatmap with live hover HUD and streak calculations |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 15.5](https://nextjs.org/) — App Router, RSC, Streaming |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) — strict mode |
| **Database** | [Supabase](https://supabase.com/) — PostgreSQL + Row Level Security |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + custom CSS design tokens |
| **Animations** | [Framer Motion v12](https://www.framer.com/motion/) — springs, layout, viewport |
| **Icons** | [Lucide React v1.17](https://lucide.dev/) — dynamically loaded, tree-shaken |
| **Fonts** | [Inter](https://rsms.me/inter/) via `next/font/google` |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 📁 Project Structure

```
SynapseAI/
├── .env.example                        ← Environment variable template (safe to commit)
├── .env.local                          ← YOUR credentials (gitignored — never committed)
├── next.config.ts                      ← optimizePackageImports, reactStrictMode
├── package.json                        ← synapse-ai@0.1.0
├── tailwind.config.ts                  ← Design token color extensions
└── src/
    ├── app/
    │   ├── globals.css                 ← Tailwind v4 @theme, glass-card, shimmer, focus ring
    │   ├── layout.tsx                  ← Root layout: skip-link, SidebarShell, PremiumBackground
    │   ├── page.tsx                    ← Dashboard (force-dynamic, Supabase streaming)
    │   ├── loading.tsx                 ← Root-level shimmer skeleton
    │   ├── error.tsx                   ← Client error boundary with retry
    │   ├── not-found.tsx               ← Custom 404 page
    │   ├── courses/
    │   │   ├── page.tsx                ← Courses list (force-dynamic, Supabase)
    │   │   └── loading.tsx             ← Courses skeleton
    │   ├── analytics/
    │   │   ├── page.tsx                ← Analytics metrics + activity graph
    │   │   └── loading.tsx             ← Analytics skeleton
    │   └── settings/
    │       ├── page.tsx                ← Settings panel
    │       └── loading.tsx             ← Settings skeleton
    ├── components/
    │   ├── dashboard/
    │   │   ├── SidebarShell.tsx        ← Client wrapper lifting sidebar collapse state
    │   │   ├── Sidebar.tsx             ← Collapsible sidebar & mobile bottom nav
    │   │   ├── DashboardContent.tsx    ← Async server component — fetches courses
    │   │   ├── HeroTile.tsx            ← Spotlight tracker, animated counters, streak card
    │   │   ├── CourseTile.tsx          ← Course card with progress bar and CTA
    │   │   ├── ActivityTile.tsx        ← 12-week contribution heatmap
    │   │   └── BentoGrid.tsx           ← Responsive CSS grid container
    │   ├── icons/
    │   │   └── DynamicIcon.tsx         ← Cached `next/dynamic` lucide icon loader
    │   └── ui/
    │       ├── BentoTile.tsx           ← Glass card with spring hover + noise overlay
    │       ├── ProgressBar.tsx         ← Shimmer progress fill, `useInView` triggered
    │       ├── PremiumBackground.tsx   ← Fixed animated gradient orbs (pointer-events-none)
    │       ├── PageTransition.tsx      ← Route content fade-slide transition
    │       └── Skeleton.tsx            ← Shimmer skeleton components (Card, Hero, Activity)
    ├── lib/
    │   ├── supabase/
    │   │   ├── server.ts               ← Cookie-based SSR client + getCourses() + mock fallback
    │   │   └── client.ts               ← Browser-side client for future use
    │   └── utils.ts                    ← getGreeting, generateActivityData, formatDate
    └── types/
        └── database.ts                 ← Supabase Database type + Course interface
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com/) project (free tier works)

### 1. Clone or open the project

```bash
cd ~/Desktop/SynapseAI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> **Security**: `.env.local` is gitignored and will never be committed. It is only loaded locally and by your deployment platform.

### 4. Set up the Supabase database

Run this SQL in your [Supabase SQL Editor](https://supabase.com/dashboard/project/_/sql):

```sql
-- Create the courses table
CREATE TABLE courses (
  id         UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
  title      TEXT         NOT NULL,
  progress   INTEGER      NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name  TEXT         NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ  DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Allow anonymous public reads (required for the app to work without auth)
CREATE POLICY "Allow public select access"
ON courses FOR SELECT
TO anon
USING (true);

-- Seed with demo data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('Next.js Mastery',         48, 'Rocket'),
  ('AI Engineering',          92, 'Brain'),
  ('System Design',           63, 'Network');
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — or port 3001 if 3000 is occupied.

---

## 🔐 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ Yes | Your Supabase project URL (`https://<ref>.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ Yes | Your Supabase anonymous/public API key |

> If these variables are missing, SynapseAI silently falls back to built-in mock data — no crashes, no error banners. This allows the app to demo without any database.

---

## 🚀 Deployment (Vercel)

### Step 1 — Push to GitHub

```bash
# From the project directory
git init                              # if not already
git add .
git commit -m "Final internship submission - SynapseAI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/synapse-ai.git
git push -u origin main
```

### Step 2 — Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `synapse-ai` repository
4. Vercel auto-detects Next.js — **no configuration needed**

### Step 3 — Add Environment Variables

In the Vercel project settings → **Environment Variables**, add:

| Key | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-ref.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-key` |

Set scope to: **Production**, **Preview**, **Development**

### Step 4 — Deploy

Click **Deploy**. Vercel will:
- Run `npm run build` (passes — verified locally)
- Deploy to a `*.vercel.app` URL

### Step 5 — Verify

Visit your live URL and confirm:
- ✅ Dashboard loads with real Supabase course data
- ✅ `/courses`, `/analytics`, `/settings` routes work
- ✅ Sidebar navigation functions correctly
- ✅ No console errors

---

## 🏛️ Architecture & Engineering Decisions

### 1. Persistent Shell via Root Layout
Next.js unmounts and remounts child trees on navigation. By placing `SidebarShell`, `Sidebar`, and `PremiumBackground` in the root `layout.tsx`, they persist across all route changes — sidebar collapse state and background animations never reset mid-session.

### 2. Lifted Sidebar Collapse State (`SidebarShell`)
The sidebar `isCollapsed` state lives in `SidebarShell` (a client component) rather than inside `Sidebar` itself. This lets the content pane's `margin-left` react to the same state — collapsing the sidebar actually narrows the content area from `240px` to `72px` in real time.

### 3. SSR Streaming with Suspense
Supabase course data is fetched inside server components using `@supabase/ssr` with cookie-based authentication. `<Suspense>` boundaries with shimmer skeletons show immediately while data loads — this is proper streaming, not a client-side fetch.

### 4. `force-dynamic` on Data Routes
Routes that call `getCourses()` (which internally uses `next/headers` cookies) are marked `export const dynamic = "force-dynamic"` to prevent Next.js from attempting static prerendering at build time.

### 5. Hydration Safety in ActivityTile
The contribution graph uses `Math.random()` — which would cause a server/client mismatch if generated during SSR. It's generated in `useEffect` (client-only) with a zero-filled placeholder shown during the first render, eliminating all hydration warnings.

### 6. Performance: Decorative Layers
All background effects (`PremiumBackground`, grid overlays, gradient orbs) use `pointer-events: none` and `will-change: transform`. This prevents them from intercepting any user interactions and keeps GPU compositing efficient.

### 7. Dynamic Icon Loading with Cache
`DynamicIcon` uses `next/dynamic` to load Lucide icons on demand (avoiding a massive upfront bundle) and caches each loaded component in a `Map` — so the same icon is never dynamically imported twice in a session.

---

## 📄 License

MIT — built for internship submission purposes.

---

<div align="center">

Built with ❤️ by **Aradhya Tiwari** using Next.js, Supabase, and Framer Motion.

</div>

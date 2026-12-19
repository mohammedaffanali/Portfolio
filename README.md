# AFFAN.DEV — BEYOND CODE. BEYOND LIMITS.

Immersive, scroll-synchronized 3D developer portfolio for **Mohammed Affan Ali (Affan)** — B.Tech CSE (AI & ML) student at Swami Vivekananda Institute of Technology (SVIT), Hyderabad, India.

Built as one continuous spatial WebGL experience where scroll position, camera choreography, 3D scene transitions, typography reveals, and navigation remain tightly synchronized across four chapters and seven sections.

---

## Experience Architecture

| Chapter | Sections | 3D Scene & Visual Highlights |
| --- | --- | --- |
| **01 / Introduction** | `Hero`, `About` | Stylized 3D Portrait Pod (`HeroAvatar3D`) with gyroscope rings, cursor-tracking head/pod tilt, dual cyan/violet cursor point lights, and personal milestones |
| **02 / Technology** | `Skills` | Interactive 3D neural constellation (`SkillConstellation3D`) mapping verified skills across Programming, AI/ML, Development, Tools, and Cybersecurity |
| **03 / Projects** | `Projects`, `Achievements` | 8 original repository showcases (`ChainTrace`, `Smart City Issue Reporter`, `MediNova`, `DisasterConnect AI`, `FinTrack`, `Stack & Bounce`, `TaxSaathi`, `Farmer Advisory Chatbot`), interactive case-study modals, and `ESCI Hackathon — Second Prize` 3D trophy scene |
| **04 / Future** | `Education`, `Contact` | SVIT B.Tech CSE-AIML architectural monolith, glowing horizon portal (`ContactHorizon3D`), validated contact form, and live GitHub telemetry |

---

## Key Features

- **Unified Scroll Synchronization (`ScrollSyncContext`)**: Measures real DOM section bounds via `ResizeObserver` and drives GSAP `ScrollTrigger`, Catmull-Rom 3D camera waypoints, weighted Three.js scene blending (`sceneBlending.ts`), Navbar progress, and `SpatialWaypointRail` from one authoritative state.
- **Stylized 3D Likeness Pod & Live Cursor Lighting**: Renders `public/images/affan-avatar.jpg` inside a radial-feathered obsidian/titanium 3D medallion with clearcoat glass reflections, global `window` pointer tracking (`useGlobalPointer`), local camera roll tilt, and dynamic specular cursor lights (`PortfolioCanvas.tsx`).
- **Animated Dark / Light Theme Logo Switcher (`ThemeLogoToggle`)**: Custom SVG celestial emblem in the Navbar that morphs between a dark crescent moon (Dark Obsidian Void) and a rayed sun (Arctic Titanium Light), updating CSS tokens, Three.js fog/lighting, and `localStorage` persistence.
- **Verified Repository Visuals & Case Studies**: Combines live captures (`public/screenshots/`) and custom repository-verified module blueprints (`ProjectBlueprintVisual.tsx`) with problem statements, solutions, contributions, and tech stacks.
- **Live GitHub Integration (`/api/github`)**: Fetches public `@mohammedaffanali` non-fork repository counts, languages, and stars with ISR caching and a graceful fallback dataset on API rate limits.
- **Multi-Channel Contact Backend (`/api/contact`)**: Validates inputs inline and on submit (with honeypot spam check) and supports Resend email notifications, Supabase Postgres storage, webhook delivery, and a one-click `mailto:` + copy-draft fallback.
- **Performance, Mobile & Accessibility**: Device-tier rendering (`desktop` / `tablet` / `mobile` DPR and particle scaling via `useExperienceSettings`), `prefers-reduced-motion` support, WebGL fallback backdrop (`FallbackBackdrop`), semantic landmarks, keyboard focus traps (`useFocusTrap`), and `aria-live` status regions.

---

## Tech Stack

- **Framework & Language**: [Next.js 15](https://nextjs.org/), React 19, TypeScript
- **3D & Motion**: Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP (`ScrollTrigger`), Framer Motion
- **Styling & Typography**: Tailwind CSS, `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/jetbrains-mono`, Lucide React

---

## Project Structure

```text
├── public/
│   ├── images/
│   │   └── affan-avatar.jpg
│   └── screenshots/
│       ├── chaintrace.png
│       ├── disaster-connect-auth.jpg
│       ├── fintrack.png
│       └── taxsaathi.png
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts      # Contact validation + Resend / Webhook / Supabase delivery
│   │   │   └── github/route.ts       # Public GitHub profile & repository telemetry + fallback
│   │   ├── globals.css               # Dark & Light theme CSS tokens, glass panels, scrims
│   │   ├── icon.svg                  # App icon
│   │   ├── layout.tsx                # Root metadata, Viewport, pre-paint theme script
│   │   ├── page.tsx                  # Entry page
│   │   ├── robots.ts                 # Robots configuration
│   │   └── sitemap.ts                # Sitemap generation
│   ├── components/
│   │   ├── sections/                 # Hero, About, Skills, Projects, Modal, Blueprints, Achievements, Education, Contact
│   │   ├── three/                    # PortfolioCanvas, HeroAvatar3D, NeuralStrand3D, SkillConstellation3D, etc.
│   │   ├── ui/                       # ThemeLogoToggle, SpatialWaypointRail, EditorialMask, CustomCursor, LoadingCurtain
│   │   ├── Navbar.tsx
│   │   └── PortfolioExperience.tsx
│   ├── config/
│   │   ├── sections.ts               # Authoritative section & camera waypoint configs
│   │   └── tokens.ts                 # Shared Three.js & UI color/motion tokens
│   ├── context/
│   │   ├── ScrollSyncContext.tsx     # Centralized DOM geometry & ScrollTrigger sync
│   │   └── ThemeContext.tsx          # Dark / Light theme provider
│   ├── data/
│   │   ├── profile.ts                # Personal details, interests, education, ESCI achievement
│   │   ├── projects.ts               # Verified case studies
│   │   └── skills.ts                 # Verified technology categories
│   ├── hooks/
│   │   ├── useExperienceSettings.ts  # Tiered DPR/particles, WebGL detection, reduced-motion
│   │   ├── useFocusTrap.ts           # Accessible dialog/drawer focus trap
│   │   └── useGlobalPointer.ts       # Window pointer coordinates for 3D lights & tilt
│   ├── lib/
│   │   └── sceneBlending.ts          # Continuous Three.js group/material opacity blending
│   └── types/
│       └── portfolio.ts              # Shared TypeScript interfaces
├── .env.example
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Setup & Scripts

### Prerequisites

- Node.js 20+ and npm

### Installation

```bash
git clone https://github.com/mohammedaffanali/Portfolio.git
cd Portfolio
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack (`http://localhost:3000`) |
| `npm run typecheck` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Builds the optimized production bundle (`next build`) |
| `npm run start` | Serves the production build (`next start`) |
| `npm run lint` | Runs Next.js ESLint check |

---

## Environment Variables & Contact Backend

Copy `.env.example` to `.env.local` for local testing (never commit `.env.local`) and configure the desired variables in **Vercel → Project Settings → Environment Variables** for production:

```env
# Public canonical URL for SEO metadata & sitemap
NEXT_PUBLIC_SITE_URL=https://affan-dev.vercel.app

# Option 1: Direct Email Notification via Resend (https://resend.com)
RESEND_API_KEY=
CONTACT_FROM_EMAIL=AFFAN.DEV <onboarding@resend.dev>
CONTACT_TO_EMAIL=mohammedaffanali43@gmail.com

# Option 2: Generic Webhook Notification (Discord, Slack, Formspree, Make, n8n)
CONTACT_WEBHOOK_URL=

# Option 3: Backend Database Storage via Supabase Postgres (table: contact_messages)
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

### Optional Supabase Table Setup

If enabling `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, create the table in your Supabase SQL Editor:

```sql
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  source text not null default 'affan.dev',
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
```

> Keeping RLS enabled without public `anon` policies restricts table reads/writes strictly to your server-side `SUPABASE_SERVICE_ROLE_KEY` inside `src/app/api/contact/route.ts`.

If no delivery environment variables are set, `/api/contact` still validates all submissions and provides **Open Email Client** (`mailto:`) and **Copy Message & Email** fallback actions.

---

## Connect

- **Author**: Mohammed Affan Ali
- **Email**: [mohammedaffanali43@gmail.com](mailto:mohammedaffanali43@gmail.com)
- **GitHub**: [github.com/mohammedaffanali](https://github.com/mohammedaffanali)
- **LinkedIn**: [linkedin.com/in/mohammed-affan-ali-199648329](https://www.linkedin.com/in/mohammed-affan-ali-199648329/)

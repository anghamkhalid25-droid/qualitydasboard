# Takaful (تكافل) — Smart Municipality Quality Monitoring System

A production-ready React dashboard that simulates a municipal quality-management platform for **Hebron Municipality**: departments, public services with SLA charters, citizen complaints, satisfaction surveys, and PDCA continuous-improvement projects.

Built as a Master's-level academic demonstration with commercial-grade UI/UX.

![Stack](https://img.shields.io/badge/React-19-blue) ![TS](https://img.shields.io/badge/TypeScript-5.7-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple)

---

## ✨ Features

- **12 pages**: Dashboard, Departments, Services, Complaints, Citizen Satisfaction, Improvement Projects, Reports, Analytics, Settings, Profile, Login, 404
- **Full Arabic / English support** with automatic RTL / LTR layout switching (Arabic is the default locale)
- **Dark / Light mode**, persisted to `localStorage`
- **Mock authentication with 4 roles** — Admin, Executive Manager, Department Head, Employee — driving both the sidebar (role-based navigation) and route guards
- **Charts**: area, bar, line, pie/donut, radar, scatter (bubble), composed bar+line, custom SVG gauge ("Quality Medallion"), and a district × category **heat map**
- **TanStack Table** complaints registry: sorting, pagination, multi-filter, URL-synced search
- **React Query** over a simulated API layer (latency + caching, ready to swap for real endpoints)
- **Export**: Excel-compatible CSV (UTF-8 BOM keeps Arabic intact), PDF via the browser print engine, dedicated print stylesheet
- **Loading skeletons**, Framer Motion page/element animations, `prefers-reduced-motion` respected
- **Accessibility**: semantic landmarks, ARIA labels on icon buttons/gauges/heat map, visible focus rings, keyboard-operable controls
- **Responsive** from mobile (drawer navigation) to widescreen

## 🔑 Demo accounts

Any password works. Each role sees a different navigation set:

| Role | Email | Sees |
|---|---|---|
| Administrator | `admin@takaful.ps` | Everything, incl. threshold editing |
| Executive Manager | `manager@takaful.ps` | + Analytics |
| Department Head | `head@takaful.ps` | + Satisfaction, Projects, Reports |
| Employee | `employee@takaful.ps` | Operations pages only |

## 🚀 Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production bundle in dist/
npm run preview   # serve the production build locally
```

## ☁️ Deploy to Vercel

The repo is Vercel-ready — `vercel.json` contains the SPA rewrite so deep links (e.g. `/complaints`) work on refresh.

1. Push the project to a GitHub repository.
2. In Vercel: **Add New Project → Import** the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
4. Deploy. No environment variables are required.

## 🗂 Project structure

```
src/
├── api/client.ts          # Simulated API (latency + queryKeys) — swap for fetch() later
├── components/
│   ├── charts/            # GaugeChart (signature medallion), HeatMap, chart theme
│   ├── layout/AppShell    # Sidebar (role-filtered), topbar, notifications drawer
│   ├── shared/            # KpiCard, PageHeader, status badges
│   └── ui/primitives.tsx  # Shadcn-style Card, Button, Input, Select, Badge,
│                          #   Skeleton, Progress, Switch
├── context/AppProviders   # i18n (RTL/LTR) + theme + mock auth + React Query
├── data/
│   ├── types.ts           # Full domain model (TypeScript interfaces)
│   └── db.ts              # Seeded mock database (bilingual, reproducible)
├── i18n/translations.ts   # ~170 keys, Arabic & English
├── lib/                   # cn, formatters, role hierarchy, CSV/print export
├── pages/                 # One file per route
├── App.tsx                # Routes + <Protected> role guard
└── main.tsx
```

## 🧭 Architecture notes

- **Clean layering**: pages consume the API layer only through React Query; components never import `db.ts` directly (except the login demo-account list). Replacing the mock with a REST/GraphQL backend means editing one file (`api/client.ts`).
- **i18n by design**: every domain record stores `{ ar, en }`; the `L()` helper resolves the active locale, `t()` resolves UI strings. Direction, fonts (`IBM Plex Sans Arabic`), and chart axis orientation all follow the locale.
- **Role model**: a single `roleRank` hierarchy powers navigation filtering, route guards, and the permissions matrix on the Profile page.
- **Quality semantics in color**: green ≥ 85, amber ≥ 70, red below — applied consistently to gauges, progress bars, badges, and bar cells (thresholds surfaced in Settings).
- **Deterministic data**: the mock DB uses a seeded PRNG, so screenshots, demos, and evaluations always show identical numbers.

## 📄 License

Academic demonstration project. Data is synthetic; names of citizens and staff are fictional.

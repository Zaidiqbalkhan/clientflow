# ClientFlow

**Live demo:** https://clientflow-zaidiqbalkhan.netlify.app/

A client and invoice manager for freelancers. ClientFlow tracks clients,
projects, deadlines and payments in one dashboard, so nothing gets lost
across chat threads, scattered notes and memory.

![Stack](https://img.shields.io/badge/React-19-0b5d4e) ![TypeScript](https://img.shields.io/badge/TypeScript-7-0b5d4e) ![Vite](https://img.shields.io/badge/Vite-8-0b5d4e) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0b5d4e)

## Features

- **Overview dashboard** — total earned, pending payments, active projects and
  overdue invoices at a glance, with amounts in PKR
- **Revenue chart** — paid invoices over the last six months, built as a
  custom SVG chart with hover values
- **Upcoming deadlines** — active projects sorted by due date with days-left badges
- **Clients** — search by name, business or city; billed vs. received per client;
  add clients through a validated modal form
- **Projects** — status filters (In Progress / Review / Completed), progress
  bars, deadlines and amounts; add projects through a modal form
- **Invoices** — overdue invoices flagged automatically; one click marks an
  invoice paid and the dashboard totals update instantly
- **Persistence** — data is saved in `localStorage`, with a reset-to-sample option
- **Responsive** — sidebar layout on desktop, compact navigation on mobile

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide |
| Typography | Inter (bundled via Fontsource) |
| State | React state + `localStorage` (no backend yet) |

## Design approach

The interface follows a restrained, product-grade style: warm neutral
surfaces, hairline borders, one deep-green accent, tabular numbers for money,
and dense but calm data tables. No gradients, no glassmorphism, no decorative
effects — the layout is meant to look like a real SaaS dashboard.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This type-checks with TypeScript and outputs a static site to `dist/`.
To preview the production build:

```bash
npx serve dist
# or
npm run preview
```

Note: opening `dist/index.html` directly from the file system may not load
assets correctly in every browser — use a static server as shown above.

## Project structure

```
src/
  App.tsx               App shell, state, routing between views, modals, toasts
  components/
    Sidebar.tsx         Sidebar + mobile navigation
    RevenueChart.tsx    Custom SVG revenue chart
    forms.tsx           Add-client and add-project forms with validation
    ui.tsx              Shared UI: status pills, avatars, modal, inputs
  views/
    Dashboard.tsx       KPI cards, chart, deadlines, project table
    Clients.tsx         Client table with live search
    Projects.tsx        Project table with status filters
    Invoices.tsx        Invoice table with mark-as-paid
  lib/
    types.ts            TypeScript models
    seed.ts             Sample data (dates relative to today)
    format.ts           PKR/date formatting helpers
```

## Roadmap

- Backend API with authentication and per-user workspaces
- Invoice PDF generation and email delivery
- Payment reminders for overdue invoices
- Multi-currency support

## License

© Zaid Iqbal Khan. All rights reserved.

This project is shared publicly for portfolio and demonstration purposes only.
No open-source license is granted — please do not copy, redistribute, or use
this code commercially without written permission.

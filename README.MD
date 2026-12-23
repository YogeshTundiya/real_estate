<div align="center">

# Eternal Realty

**Discover spaces. Build your future.**

The official digital platform for **Eternal Realty India Private Limited**, Bhavnagar, Gujarat. A cinematic property website, lead-generation engine and sales CRM, built around the flagship development **Prayag Elysium**.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square&logo=greensock&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?style=flat-square&logo=prisma)

[Overview](#overview) · [Features](#features) · [Tech Stack](#tech-stack) · [Project Structure](#project-structure) · [Getting Started](#getting-started) · [Admin CRM](#admin-crm) · [Documentation](#documentation)

</div>

---

## Overview

Eternal Realty combines an editorial, Swiss-architectural website with a working lead pipeline. Visitors explore **Prayag Elysium** (1, 2 and 3 BHK residences plus commercial shops beside ISKCON Temple, Bhavnagar–Sidsar Road, near Leela Circle), then request a cost sheet, brochure or site visit. Every enquiry lands in a role-protected CRM with scoring, duplicate detection and follow-up tracking.

> **Content integrity:** the platform publishes only verified information. RERA numbers, prices, areas, availability and amenities are never invented. They are shared by the sales office on request. Imagery is labelled as illustrative until official photography is supplied.

## Features

### Public Website
- Cinematic homepage hero with a layered building cutout and staggered text entrance
- Branded preloader and a signature diagonal corner-drop page transition
- Prayag Elysium project page with a configuration explorer that carries the selected unit into the enquiry drawer
- Residential, commercial, floor plans, gallery, location, about, how-we-work and contact pages
- "Find Your Fit" property matchmaker, site-visit scheduling and a liquid side drawer for cost-sheet and brochure requests
- Adaptive custom cursor, Lenis smooth scrolling, GSAP ScrollTrigger storytelling
- Responsive from 360px mobile to ultra-wide desktop, with reduced-motion support
- SEO: metadata, `sitemap.xml`, `robots.txt`, WhatsApp click-to-chat

### Lead Engine
- Server-side Zod validation, honeypot spam trap and IP rate limiting
- Indian mobile validation and duplicate lead detection
- Transparent lead scoring (site visit, cost sheet, budget, configuration, brochure, WhatsApp reply)
- Consent capture and an activity timeline per lead

### Admin CRM (`/admin`)
- Overview, Leads (with detail drawer), Projects, Inventory, Site Visits (list and calendar), WhatsApp logs, Sales Team, Analytics, Media and Settings
- Signed HttpOnly session cookie and four roles: `SUPER_ADMIN`, `ADMIN`, `SALES_MANAGER`, `SALES_REP`
- Permission-checked CSV export and protected inventory and visit updates

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| Motion | GSAP + ScrollTrigger, Framer Motion, Lenis |
| Validation | Zod |
| Charts and icons | Recharts, Lucide |
| Data | Prisma schema for PostgreSQL, local JSON store for development |
| Integrations | WhatsApp Business Cloud API (demo-log mode without credentials), Google Analytics 4 |
| Fonts | Manrope (display) and Inter (body) |

## Project Structure

```text
eternal-realty/
├── docs/                         # Architecture, design system, QA and release notes
│   ├── ARCHITECTURE.md
│   ├── DESIGN-SYSTEM.md
│   ├── QA-PLAN.md
│   ├── QA-REPORT.md
│   ├── BUG-FIXES.md
│   └── PRODUCTION-READINESS.md
├── prisma/
│   └── schema.prisma             # PostgreSQL data model
├── public/
│   └── images/                   # Hero plates, cutout and concept visuals
├── src/
│   ├── app/
│   │   ├── (public)/             # Website routes sharing the motion/layout shell
│   │   │   ├── page.tsx          # Homepage
│   │   │   ├── projects/         # Projects index and prayag-elysium
│   │   │   ├── residential/  commercial/  floor-plans/  gallery/
│   │   │   ├── location/  matchmaker/  schedule-visit/  contact/
│   │   │   └── about/  how-we-work/  privacy-policy/
│   │   ├── admin/                # CRM dashboard entry
│   │   ├── api/                  # Route handlers
│   │   │   ├── leads/            # Create, update, CSV export
│   │   │   ├── visits/           # Site-visit requests and status
│   │   │   ├── inventory/        # Inventory updates (RBAC)
│   │   │   └── admin/            # Session and overview metrics
│   │   ├── layout.tsx  globals.css  sitemap.ts  robots.ts  icon.svg
│   ├── components/
│   │   ├── home/                 # Hero, brand, journey, showcase sections
│   │   ├── projects/             # Prayag Elysium views and configuration explorer
│   │   ├── gallery/              # Diagonal gallery
│   │   ├── interactive/          # Enquiry drawer, forms, matchmaker, accordion
│   │   ├── layout/               # Header, footer, mobile action bar
│   │   ├── motion/               # Preloader, page transition, cursor, Lenis, primitives
│   │   └── admin/                # CRM dashboard client
│   ├── data/                     # Verified project and company content
│   └── lib/                      # Lead engine, store, auth, validation, WhatsApp, analytics
├── .env.example                  # Environment variable template
├── next.config.ts  postcss.config.mjs  tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 20 or later (LTS recommended)
- npm
- PostgreSQL (optional; development runs on the local JSON store)

### Installation

```bash
git clone <your-repository-url> eternal-realty
cd eternal-realty
npm install
```

### Environment

```bash
cp .env.example .env.local      # Windows PowerShell: Copy-Item .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Prisma) |
| `ADMIN_DEMO_PASSCODE` | Admin sign-in key for demos. **Change before deploying.** |
| `ADMIN_SESSION_SECRET` | Secret used to sign admin session cookies. Use a random 32-byte value. |
| `WHATSAPP_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN` | WhatsApp Cloud API credentials. Leave empty for demo-log mode. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public WhatsApp number used by click-to-chat links |
| `SALES_NOTIFICATION_EMAIL` | Sales team notification address |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for SEO and sitemap |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID (optional) |

Never commit `.env.local` or real credentials.

### Run

```bash
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run Next.js linting |
| `npm run typecheck` | Run strict TypeScript checks |
| `npm run prisma:generate` | Generate the Prisma client |

> **Windows note:** if your project path contains `&`, the scripts call Next.js and TypeScript through `node ./node_modules/...` directly so the `.bin` shims do not break. Keep them that way.

## Admin CRM

Visit `/admin` and sign in with the passcode from `ADMIN_DEMO_PASSCODE`. Sessions are server-signed, HttpOnly cookies. Replace the demo passcode and secret with production values, and move persistence to PostgreSQL, before going live.

## Documentation

| Document | Contents |
| --- | --- |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design, data flow and conventions |
| [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Palette, typography, spacing and motion rules |
| [QA-PLAN.md](docs/QA-PLAN.md) / [QA-REPORT.md](docs/QA-REPORT.md) | Test strategy and results |
| [BUG-FIXES.md](docs/BUG-FIXES.md) | Defects found and resolved |
| [PRODUCTION-READINESS.md](docs/PRODUCTION-READINESS.md) | Launch checklist and open items |

## Engineering Notes

- Avoid GSAP `pin: true` on React-managed elements. Use CSS `position: sticky` with a scrubbed timeline instead (prevents React 19 `removeChild` errors).
- Tailwind v4 compiles `translate-*` to the standalone CSS `translate` property. Do not combine it with GSAP `y`/`yPercent` on the same element.
- Text-reveal masks need descender room. Keep the mask padding in `SplitLines` when adding new headings.

## Disclaimer

This repository contains the software for the Eternal Realty digital platform. Project details, imagery, branding and business materials belong to their respective owners. Confirm specifications, pricing and availability directly with the company.

## Credits

Designed and developed by [CodeX Infotech](https://codexinfo.tech).

<div align="center">

**Eternal Realty** · A better way to discover your next space.

</div>

# Eternal Realty — System Architecture

## Overview
Single maintainable Next.js 15 (App Router, TypeScript strict) digital platform for **Eternal Realty India Private Limited** (`Prayag Elysium`, Bhavnagar, Gujarat):
- **Cinematic Swiss Architectural Website** (`src/app/(public)/*`) — 10-section storytelling homepage, `/how-we-work`, `/projects`, `/projects/prayag-elysium`, `/residential`, `/commercial`, `/about`, `/contact`, `/schedule-visit` (aliased at `/visit`), `/floor-plans`, `/gallery`, `/location`, `/matchmaker`, and `/privacy-policy` (aliased at `/legal`).
- **Lead Generation Engine** — Brochure request, Cost sheet request, 6-step Guided Property Matchmaker, Site Visit Scheduler (`Asia/Kolkata`), Contact Form, and WhatsApp links.
- **10-Module Light-Theme Admin CRM Console** (`src/app/admin/*`) — Protected by server-signed HttpOnly HMAC session cookies (`src/lib/admin-auth.ts`) with explicit role permissions (`SUPER_ADMIN`, `ADMIN`, `SALES_MANAGER`, `SALES_REP`).
- **Database Layer** — Normalized PostgreSQL schema (`prisma/schema.prisma`) paired with a clearly marked local JSON demo persistence engine (`src/lib/store.ts`) so end-to-end persistence works immediately out of the box.

## Security & Validation
- Zod server-side input validation (`src/lib/validation.ts`) with Indian mobile phone verification (`6–9`, 10 digits).
- Sliding-window IP rate limiter + silent honeypot field on `/api/leads`.
- Server-enforced RBAC checks on `/api/admin/overview`, `/api/leads` (GET), `/api/leads/[id]` (PATCH), `/api/visits/[id]` (PATCH), `/api/inventory` (PATCH restricted to `SUPER_ADMIN` / `ADMIN`), and `/api/leads/export` (CSV restricted to `SUPER_ADMIN` / `ADMIN` / `SALES_MANAGER`).

## Business Truth Guardrails
- Legal entity: `Eternal Realty India Private Limited`
- Official phone / WhatsApp: `+91 98797 00900`
- Official address: `Shop No. 4-5-6-7, Prayag Elysium, Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle, Bhavnagar, Gujarat 364002.`
- RERA: Described as RERA registered; registration number intentionally left unpopulated until supplied by the company.
- Zero fabricated prices, areas, unit counts, amenities, company milestones, or distances.

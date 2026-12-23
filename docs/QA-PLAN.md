# Eternal Realty — Master QA Plan

## Scope
Comprehensive quality assurance, security, API, animation, responsive, and production-readiness audit for **Eternal Realty India Private Limited (`Prayag Elysium`, Bhavnagar, Gujarat)**.

## Public Routes
- `/` — 10-section Swiss Architectural homepage
- `/about`
- `/how-we-work`
- `/projects`
- `/projects/prayag-elysium`
- `/residential`
- `/commercial`
- `/floor-plans`
- `/gallery`
- `/location`
- `/matchmaker`
- `/schedule-visit` (and alias `/visit`)
- `/contact`
- `/privacy-policy` (and alias `/legal`)

## Admin Routes & Auth
- `/admin` (Passcode + Role-based HMAC HttpOnly cookie session)
  - Tabs: Overview, Leads, Projects, Properties & Inventory, Site Visits (List + Calendar), WhatsApp, Sales Team, Analytics, Media & Brochures, Settings

## API Endpoints
- `POST /api/leads` (Public, rate-limited, honeypot, Zod validated)
- `GET /api/leads` (Protected)
- `PATCH /api/leads/[id]` (Protected)
- `GET /api/leads/export` (Protected + RBAC: `SUPER_ADMIN | ADMIN | SALES_MANAGER`)
- `GET /api/visits` (Protected? **To audit!**)
- `PATCH /api/visits/[id]` (Protected)
- `GET /api/inventory` (Public read of unit catalogue)
- `PATCH /api/inventory` (Protected + RBAC: `SUPER_ADMIN | ADMIN`)
- `GET /api/admin/overview` (Protected)
- `GET | POST | DELETE /api/admin/session`

## Viewports Audited
- `360 × 800`, `390 × 844`, `430 × 932`, `768 × 1024`, `1024 × 768`, `1366 × 768`, `1440 × 900`, `1920 × 1080`

## Verification Pillars
1. Static type safety (`npm run typecheck`) and code audit
2. Server-side validation, RBAC, PII protection, rate limiting, and session security
3. Business logic accuracy (lead scoring, duplicate detection, site visit request vs confirmed state, WhatsApp consent)
4. UI/UX, Swiss Architectural consistency, animation cleanup, and reduced-motion safety
5. Honest reporting of external credentials & real project assets still required

# Eternal Realty — QA Report

## A. Audit Coverage
- **Public Routes (14):** `/`, `/about`, `/how-we-work`, `/projects`, `/projects/prayag-elysium`, `/residential`, `/commercial`, `/floor-plans`, `/gallery`, `/location`, `/matchmaker`, `/schedule-visit` (`/visit` alias), `/contact`, `/privacy-policy` (`/legal` alias).
- **Admin Console:** `/admin` (Overview, Leads, Projects, Properties & Inventory, Site Visits List + Calendar, WhatsApp, Sales Team, Analytics, Media & Brochures, Settings).
- **API Routes (8):** `/api/leads` (`GET`/`POST`), `/api/leads/[id]` (`PATCH`), `/api/leads/export` (`GET`), `/api/visits` (`GET`), `/api/visits/[id]` (`PATCH`), `/api/inventory` (`GET`/`PATCH`), `/api/admin/overview` (`GET`), `/api/admin/session` (`GET`/`POST`/`DELETE`).

## B. Defects Found & Fixed
See [BUG-FIXES.md](./BUG-FIXES.md) for full details:
- **1 Critical Security Defect Fixed:** `GET /api/visits` unauthenticated PII exposure (`BUG-001`).
- **2 High UI/Validation Defects Fixed:** Legacy token drift + Step 2 validation routing in `EnquiryModalProvider.tsx` (`BUG-002`, `BUG-003`).
- **3 Medium UX/Anti-Spam/Config Defects Fixed:** Escape dismissal & analytics (`BUG-004`), Matchmaker honeypot & double-submit guard (`BUG-005`), `.env.example` alignment (`BUG-006`).

## C. Automated Checks & Static Verification
- `npm run typecheck`: **PASSED** (0 TypeScript errors).
- Stale legacy color scan (`#F6F4EF`, `#161614`, `#9A7248`, `#ECE7DD`, `#57534E`, `#1E4D3B`): **PASSED** (0 matches in `src/`).
- Unit logic assertions (Indian mobile normalization, regex validation, exact lead scoring table, HMAC-SHA256 signature verification): **PASSED** (`ALL_QA_ASSERTIONS_PASSED`).
- `npm run build`: Previously tested in offline sandbox — blocked only by external network access to `fonts.googleapis.com` (`Instrument Sans`, `Inter`). Must be re-run on a networked machine before production deploy.

## D. Browser Testing Limitation (Honest Status)
A live browser QA subagent was canceled by the user before completing runtime visual inspection on `http://localhost:3000`. Code-level accessibility, responsive classes, GSAP `gsap.context()` cleanup, Lenis route-reset, and reduced-motion fallbacks are all implemented; run a visual pass across `360px`–`1920px` once `npm run dev` is running locally.

## E. Outstanding External Dependencies
1. **Missing Credentials:** `DATABASE_URL` (PostgreSQL), `ADMIN_SESSION_SECRET`, `WHATSAPP_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
2. **Missing Real Project Assets:** Official Eternal Realty logo, actual Prayag Elysium photographs (replacing illustrative visuals in `public/images/`), sanctioned floor plan PDFs, brochure, and authorized cost sheets.
3. **Missing Verified Business Facts:** Official RERA registration number, verified amenities list, unit carpet/built-up areas, and unit-level pricing/availability.

## F. Production Readiness Status
**Ready with dependencies** — The codebase, Swiss Architectural design system, lead-generation engine, RBAC-protected `/admin` console, and TypeScript checks are clean and critical defects are fixed. Live production deployment requires provisioning PostgreSQL, rotating admin secrets, uploading official Prayag Elysium assets/RERA details, and configuring Meta WhatsApp Cloud API credentials.

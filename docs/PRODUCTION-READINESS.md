# Eternal Realty — Production Readiness Checklist

## Status: **Ready with dependencies**

### Verified in Codebase
- Strict TypeScript compilation passes (`npm run typecheck`, 0 errors).
- Zero fabricated prices, square footages, floor counts, distances, or RERA registration numbers.
- Exact company details configured: `Eternal Realty India Private Limited`, `+91 98797 00900`, `Shop No. 4-5-6-7, Prayag Elysium, Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle, Bhavnagar, Gujarat 364002.`
- Unified **Swiss Architectural** light palette (`#F5F4F0`, `#FFFFFF`, `#191919`, `#454545`, `#858585`, `#E7E5E0`, `#A88964`) across both public website and `/admin`.
- GSAP + ScrollTrigger (`gsap.context()` cleanup), Lenis smooth scroll with route reset, Framer Motion transitions, and `prefers-reduced-motion` support.
- Server-enforced HttpOnly HMAC sessions and RBAC on all sensitive admin/CRM APIs (including `GET /api/visits`, `GET /api/leads`, `GET /api/leads/export`, `PATCH /api/inventory`).
- Zod server-side validation, Indian mobile validation, honeypot spam protection, and sliding-window IP rate limiting on `POST /api/leads`.

### Required Before Go-Live
1. **Run `npm run build` on a networked machine** to fetch `Instrument Sans` & `Inter` via `next/font/google` and verify the production bundle.
2. **Database:** Provision managed PostgreSQL, set `DATABASE_URL`, run Prisma migrations, and switch `src/lib/store.ts` from local JSON demo store to Prisma Client.
3. **Authentication:** Set strong `ADMIN_SESSION_SECRET` & `ADMIN_DEMO_PASSCODE` (or replace with full user-table password hashing via Argon2/bcrypt).
4. **WhatsApp Cloud API:** Configure `WHATSAPP_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, and Meta-approved templates.
5. **Verified Assets & Compliance:** Upload official logo, real Prayag Elysium photos, sanctioned floor plans, brochure, authorized cost sheets, and official GujRERA registration number.
6. **Analytics & Domain:** Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GA_MEASUREMENT_ID`, then submit `/sitemap.xml` to Google Search Console.

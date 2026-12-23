# Eternal Realty — Swiss Architectural Design & Motion System

## Structural Laws
1. **Continuous Exposed Architectural Survey Rails (`1px solid`)**: Every band runs inside `.swiss-shell` / `.swiss-shell-dark` (`16px` desktop / `8px` mobile outer inset), intersected by full-width `1px` horizontal rules (`#E7E5E0` on light; `rgba(245, 244, 240, 0.14)` on dark).
2. **Signature `7×7px` Bronze CAD Intersection Pins (`#A88964`)**: Positioned on primary structural grid corners (`CadFramePins`) — never as eyebrow/kicker text above headings.
3. **Chiaroscuro Alternation**: Crisp `1px` cuts between Warm Ivory (`#F5F4F0`), Pure White (`#FFFFFF`), and Charcoal (`#191919` / `#111111`).
4. **Editorial Warm-Stone Photo Grading**: Concept photography rests in a cohesive desaturated warm grade (`.editorial-grade-img` + `.editorial-warm-wash`) that awakens smoothly to full saturation on hover.
5. **Modular Dual-Piece Controls (`ModularAction`)**: `[LABEL] + [↗]` sharp rectangular two-piece action controls with desktop magnetic spring tracking.

## Typography
- **Display:** `Instrument Sans` (`-0.035em` to `-0.04em` tracking, `0.93`–`0.98` line-height).
- **Body & UI:** `Inter` (`tabular-nums` on all phone numbers, dates, scores, and indices).

## GSAP + Framer Motion + Lenis Choreography
- **Lenis (`LenisProvider.tsx`)**: Synced to `gsap.ticker` and `ScrollTrigger.update`, resetting inertia immediately on SPA route navigation.
- **Preloader (`SwissPreloader.tsx`)**: Per-character staggered `ETERNAL REALTY` reveal tied to actual `document.fonts.ready` + window load (once per session, zero fake delay).
- **Sticky-Underneath Hero (`HeroShowcase.tsx`)**: Stays `sticky top-0` while Section 02 slides upward over it like a solid architectural drafting sheet; fixed header auto-inverts theme via `[data-header-theme='dark']` hit-testing.
- **Typography & Frame Reveals (`MotionPrimitives.tsx`)**: `SplitLines` (GSAP line-mask reveal), `ScrubStatement` (scroll-scrubbed word illumination), `ClipRevealFrame` (clip-path + subtle parallax scale settle), `ArchitecturalHud` (top scroll progress hairline + desktop reticle cursor).
- **5-Stage Book-Spine Accordion (`JourneySection.tsx`)**: Horizontal collapsible architectural spines on desktop (`≥1024px`) that cleanly unpin into a progress-ruled vertical Swiss ledger on mobile/tablet.

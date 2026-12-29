# Path Logicity — Architecture

> Technical architecture of the Path Logicity marketing site.
> **Last updated: 2026-12-29**, brought up to date for round 17. The body below describes the site as it is now;
> the round notes that follow are history, and a later note or the body overrides an earlier one.
> **Round 6 (2026-10-30):** PATH Group now sits between Inside Logicity and News while PATH Legacy (the verticals, `PathLegacy`) stays after Project status (`app/page.tsx` + a `legacy` prop; the rail, spine and surface blending read the DOM), no section numbers in the kickers (names only; sub-sections and card counters use a bullet, so the "§05" labels in code comments are historical), gold is `#ffca00`. See `docs/PLAN-CLIENT-ROUND-6.md`.
> **Round 7 (2026-11-04):** nav order is Home · Logicity Advantage · Sustainability · Site Tour · News · Blogs · **Path Group** (last, before Enquire); the homepage runs Renders → the verticals (headed "PATH Group"); the renders section is "Path Logicity, in renders"; the authorities strip is NHLML + Bengaluru MMLP Private Limited (+ the IGBC mark; a `Partner` without a `logo` shows its name in the chip); the News page has a CSR tab; the 400-acre previews autoplay on desktop until the visitor hovers; the hero lens is tracked on the window (M23). See `docs/PLAN-CLIENT-ROUND-7.md`.
> **Round 8 (2026-11-14):** new hero (the client's photograph that dissolves into a pencil drawing: a generated pencil layer underneath, the photograph "develops" across it, a lens roams by itself and a pointer/finger takes it over, no wash over the photo, headline on the white paper side, frosted bottom bar), yellow brightened to `#ffd60a`, the 400-acre previews open one by one by themselves and keep looping, the partner logos always scroll slowly left to right, and hover-only card effects now play in turn by themselves (`ui/Flow`, M24). See `docs/PLAN-CLIENT-ROUND-8.md`.
> **Round 9 (2026-11-17):** the hero photograph is `hero-v4.webp` (from `reference/images/hero2.png`); the 400-acre previews open **one at a time with the scroll** while the list is held on screen for ~1.4 viewports (M26); and the **hero was redone** (M25): one continuous picture, no white card, no lens, no pin. See `docs/PLAN-HERO-REDESIGN-R9.md`.
> **Round 10 (2026-12-18):** the client asked for a less generic, more interactive site. The Scale rows are no longer links, the header item **Path Group** is now **About** (no dropdown), and four sections were redesigned so each asks for a different action: Renders **draw** (M28), the verticals **open** (M29), Amenities **pick** (M30), News **flick** (M31), all on one self-playing model (M27). The Renders pin and `ui/Rail` are gone, so the Scale list is the only pinned scene. See `docs/PLAN-CLIENT-ROUND-10.md`.
> **Round 11 (2026-12-18):** the hero is now **pick a route** (M32: five scenes, a tab board, a journey line with counting distances; swipe replaces drag-to-look on phones), and the four sections that had nothing to do each gained an action: the hub opener **aims** (M33), the Gati Shakti equation **assembles** (M34), Business value **switches on** (M35), the PATH track record **counts** (M36). See `docs/PLAN-CLIENT-ROUND-11.md`.
> **Round 12 (2026-12-18):** the hero was redone and nothing else changed: one picture, headline, copy, two actions and a quiet picture indicator; an aperture opening, text gliding in from the left, pictures that crossfade while pushing in (M37 replaces M25 and M32). See `docs/PLAN-CLIENT-ROUND-12.md`.
> **Round 13 (2026-12-21):** client feedback v5. Homepage order is Hero → Scale → At a glance → Master plan → Project status → Sustainability → Renders → the verticals → Hub opener → Amenities → Connectivity → PM Gati Shakti → Business value → Inside Logicity → PATH Group → News. New official plan (`/client/master-plan.webp`, 2724×1668); the hub opener is a schematic map of the hub's connections; §07.1 is a map of India. Follow-ups (same day): on desktop the §03 drawing is sized to the window height with the zone card beside it, a zone rises once on first view (M38) and all seven zones have a picture; Project status milestone 01 is the Warehouse 7 picture; Renders has five stops (Warehousing and Rail terminal are separate); §06.1 and §08 got light ambient motion (M39); §08b Business value is indigo, blues and light orange (replaced by the logo green on 2026-12-23). See `docs/PLAN-CLIENT-ROUND-13.md` §5.
> **Round 14 (2026-12-23):** nine amenities (Crèche and Dispensary added; `DESKTOP_ANGLES` has nine places), new illustrative photographs, Title Case headlines with a space between their lines, and `ui/Flow` on the About PATH cards and rows. See `docs/PLAN-CLIENT-ROUND-14.md`.
> **Round 15 (2026-12-25):** homepage order is now … Master plan → **Sustainability → Project status** → Renders …; header is Home · Logicity Advantage · Sustainability · Site Tour · Blogs · PATH Group · News; zones carry `short` + `text` (no `facts`), milestones `title` + `text`, amenities a `headline`; `GatiShaktiMap` plots the 35 MMLP locations (`gatiShakti.mmlps`) with a button list; a line and travelling dot run from the hub to the named location; settings hold `headOffice` and `siteAddress`. See `docs/PLAN-CLIENT-ROUND-15.md`. Follow-ups the same day: the Scale section's location picture is a Google Earth view of Dobbaspet (`scale.nodes[0]`, `/client/location-dobbaspet.webp`), and Next.js went to 16.5.3.
> **Round 16 (2026-12-28):** the About PATH block left `PathGroup` (`TrackRecord` and M36 are unused; the content stays in `pathGroup`); zones gained optional `specs`; `settings.datasheetUrl` sits beside `brochureUrl`; unknown route facts and missing dates are left out, with no placeholder text. See `docs/PLAN-CLIENT-ROUND-16.md`.
> **Round 17 (2026-12-29):** client PDFs are served from `public/downloads/`; `settings.datasheets` (a list) replaces `datasheetUrl`; `settings.phoneAlt` and `siteMapUrl`; zones gained optional `buildings` (specification sheets); a new static page `/privacy-policy` from `privacy` in `content/home.ts`; the §03 plan is `lg:sticky` beside its card and the section is `overflow-clip`; verticals pictures are contained (never cropped) over a blurred copy (`WholePicture` in `PathVerticals`). See `docs/PLAN-CLIENT-ROUND-17.md`.
> **Logo (2026-12-23):** `navigation/Logo` shows one supplied lockup, `/client/logo-lockup.png`, with a white-lettering copy (`logo-lockup-white.png`) for the footer and photography; served `unoptimized` because the original is small. The pinwheel alone (`logo-mark-160.png`, `app/icon.png`) is unchanged.
> Design sources, newest first:
> 0. Client rounds: [`16`](../docs/PLAN-CLIENT-ROUND-16.md) (newest) · [`15`](../docs/PLAN-CLIENT-ROUND-15.md) · [`14`](../docs/PLAN-CLIENT-ROUND-14.md) · [`13`](../docs/PLAN-CLIENT-ROUND-13.md) · [`12`](../docs/PLAN-CLIENT-ROUND-12.md) (the hero) · [`11`](../docs/PLAN-CLIENT-ROUND-11.md) · [`10`](../docs/PLAN-CLIENT-ROUND-10.md) · [`9`, hero](../docs/PLAN-HERO-REDESIGN-R9.md) · [`8`](../docs/PLAN-CLIENT-ROUND-8.md) · [`7`](../docs/PLAN-CLIENT-ROUND-7.md) · [`5`](../docs/PLAN-CLIENT-ROUND-5.md)
> 1. [`docs/REDESIGN-PLAN-R4.md`](../docs/REDESIGN-PLAN-R4.md) — current direction: light theme, one typeface, no opening animation
> 2. Feature plans: [`PLAN-OFFICIAL-MAP-REUSE`](../docs/PLAN-OFFICIAL-MAP-REUSE.md) · [`PLAN-MOBILE`](../docs/PLAN-MOBILE.md) · [`PLAN-GATI-SHAKTI-MAP`](../docs/PLAN-GATI-SHAKTI-MAP.md)
> 3. [`docs/CLIENT-CHANGES-PLAN.md`](../docs/CLIENT-CHANGES-PLAN.md) — client round 2 · [`docs/REDESIGN-PLAN.md`](../docs/REDESIGN-PLAN.md) — round 3 (largely superseded) · [`docs/UI-PLAN.md`](../docs/UI-PLAN.md) — original spec
>
> Status and open items: [`HANDOVER.md`](./HANDOVER.md) and [`docs/NEEDS-INPUT-ROUND-15.md`](../docs/NEEDS-INPUT-ROUND-15.md). Where the work last stopped: [`../HANDOVER.md`](../HANDOVER.md). QA: [`docs/redesign/QA-REPORT-R4.md`](../docs/redesign/QA-REPORT-R4.md).

---

## 1. Overview

A marketing site for **Path Logicity**, India's largest Multimodal Logistics Park (MMLP): a
~400-acre hub at Dobbaspet, Bengaluru, built by PATH Group. The site is **homepage-first**: one long
scrolling homepage of 16 sections, then the enquiry block and footer, and six real inner pages built from the same sections.

**The core idea.** A thin **route line** threads the page. It arrives at the top of the Scale section, branches to the four
points there, and from the Master plan down runs in the left margin as a "spine" with a node at every section, ending at
the enquiry block. The page behaves like the hub it describes.

**Visual direction — light and brand-coloured** (client "Changes V2"):
- White with a faint brand tint (`porcelain` / `stone`) throughout. The only dark surface is the footer
  (deep ink, about 4% of the scroll length).
- **Gold** is the action accent; **indigo** (headings, numerals), **blue** and **green** carry roles.
  The client's four-colour pinwheel is a 3px stripe and appears in data and legends.
- **Two typefaces (round 5): Manrope** for headlines and numerals, **Inter** for body and labels. Accent words are colour, not italics.
- **No preloader.** The only opening is the hero's CSS aperture and text glide (M37). Everything else is earned by scrolling,
  plays by itself once on screen (M27), or answers the visitor.

**Fact-safety.** Only client-supplied facts appear as claims. Every unverified fact (coordinates,
dates, ESG metrics, news, blog posts) is `null`/empty in the content layer and renders a review-only
placeholder or a designed empty state. Placeholders are hidden from visitors and shown only with
`?annotations=on`. Stock imagery is always labelled "Illustrative" and credited (see §9).

---

## 2. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js 16.5** (App Router, Turbopack) | ⚠️ Breaking changes vs. older Next. Read `node_modules/next/dist/docs/` before coding (see [`AGENTS.md`](../AGENTS.md)) |
| UI runtime | **React 19.3** | Server Components by default, with islands marked `"use client"`. Uses React's native `<ViewTransition>` for route changes |
| Language | **TypeScript 5.9** | `strict`; the `@/*` alias maps to the project root |
| Styling | **Tailwind CSS v4** | CSS-first `@theme` tokens in [`app/globals.css`](../app/globals.css); there is no `tailwind.config` |
| Scroll scenes | **GSAP 3 + ScrollTrigger** | Route draws, the Scale pin, odometers, map cameras, reveals |
| Smooth scroll | **Lenis** | Mouse and trackpad only; off on touch devices and under reduced motion |
| Micro-interactions | CSS keyframes + GSAP `quickTo` + the Web Animations API | No second animation library |
| Fonts | `next/font/google` | **Manrope** (`--font-display`, `--font-serif`) + **Inter** (`--font-sans`, `--font-mono`) |
| Images | `next/image` | AVIF/WebP ([`next.config.ts`](../next.config.ts)) |
| Server | One route handler | `POST /api/enquiry` (see §4) |

Dependencies are only `gsap`, `lenis`, `next`, `react`, `react-dom` (+ Tailwind and TypeScript as dev).
Scripts: `dev` · `build` · `start` · `typecheck` (`tsc --noEmit`). Preview configs live in
[`.claude/launch.json`](../.claude/launch.json): `dev` on port 3000, `prod` on port 3100.

---

## 3. Directory structure

```
site/
├─ app/
│  ├─ layout.tsx          Font · head script (annotations) · SmoothScroll · SurfaceMorph · MobileMotion · Nav ·
│  │                      <ViewTransition> main · EnquireBlock · Footer · RouteSpine · JourneyRail · MobileActionBar
│  ├─ page.tsx            Homepage — composes the section components (server component)
│  ├─ globals.css         @theme tokens · utilities (type, card, grain, pinwheel-stripe, img-grade, lift) ·
│  │                      keyframes · route-node + rail-dim styles · reduced-motion rules
│  ├─ icon.png · apple-icon.png   Tab icon and touch icon (the PATH Logicity pinwheel mark)
│  ├─ path-group/ logicity-advantage/ sustainability/ site-tour/ news/ blogs/   Inner pages (page.tsx each)
│  └─ api/enquiry/route.ts   POST: validate + forward the enquiry to ENQUIRY_WEBHOOK_URL
│
├─ components/
│  ├─ navigation/   Nav (+ MobileMenu), MobileActionBar, JourneyRail, RouteSpine, Logo,
│  │                useHeroThreshold (useHeroThreshold / useScrolledPast / useHideOnScroll)
│  ├─ hero/         Hero (round 12) — four full-bleed pictures that crossfade with a slow push-in, headline / copy / two actions on a deep-ink foot gradient, a quiet picture indicator; aperture opening, scroll parallax, phone swipe
│  ├─ stats/        ScaleIndex: 400 odometer → 4 branching points, each with a picture preview and a corner note
│  ├─ master-plan/  MasterPlan (§03), ZoneLift (the raised zone, M38), OfficialPlanMap + useZoneTour (shared), officialZones (GENERATED)
│  │                PlanSvg + planGeometry — the old schematic, UNUSED
│  ├─ project-status/ ProjectStatus: sticky viewer + timeline (Completed / In progress / Upcoming); SpaceAvailability (§04.1: leasing models, leased/available space, Constra links)
│  ├─ path-group/   PathGroup (PATH logo, Warehouse 7 banner, metrics), TrackRecord (UNUSED since round 16), PathVerticals (upright slats that open; tap rows on phones)
│  ├─ gallery/      RendersGallery — one stage where a pencil drawing turns into the render behind a gold line; place picker; full-screen viewer
│  ├─ advantage/    HubOpener, SpecDrawing (§06.1), Amenities (§06.2, a hub: round picture window with the names around it), GatiShaktiBand (§07.1), EcosystemBuilder (its equation),
│  │                GatiShaktiMap (the §07.1 map of India) + indiaOutline (GENERATED), MmlpNetwork: the old schematic, UNUSED
│  ├─ connectivity-map/ ConnectivityMap (§07) + mapGeometry: the client's location map and traced routes
│  ├─ sustainability/ Sustainability (IGBC ring), BusinessValue (five switches), HubSchematic (the drawing they build)
│  ├─ site-tour/    SiteTourPreview — official plan under a gliding camera
│  ├─ news/         NewsPreview — ARIA tabs over a deck of stories that can be thrown, with a headline list
│  ├─ blogs/        BlogsIndex — featured + list, or a designed empty state
│  ├─ contact/      EnquireBlock (image panel, contact rows), EnquiryForm
│  ├─ footer/       Footer — deep ink, grain, pinwheel stripe, partner marquee
│  ├─ layout/       PageHero: the inner-page header (the one h1, intro, "On this page" where a page passes links)
│  ├─ providers/    SmoothScroll (Lenis), SurfaceMorph, MobileMotion
│  └─ ui/           Flow (round 8: hover-only effects play in turn), AutoplayToggle (round 10), Route, ImageViewer, Counter, Metric, AssetSlot, RevealMedia, ContentSlot,
│                   Button/ArrowLink, Magnetic, SectionHeader, Reveal/RevealLines, Icon, PartnerLogos,
│                   SurveyGrid (UNUSED)
│
├─ content/home.ts        Typed seed content — the ONLY place facts live
├─ lib/
│  ├─ accent.tsx          `*word*` → <em> accent words (colour, same typeface)
│  ├─ contours.ts         Generative contour art for AssetSlot placeholders
│  ├─ enquiry.ts          Enquiry types, industries, `validateEnquiry` — shared by the form and the API
│  ├─ content/
│  │  ├─ index.ts         getHomepage / getSettings / getNavigation / getEnquiry / getBlogs / getPartners, telHref — CMS swap point
│  │  └─ types.ts         Content models (mirror the future CMS schema)
│  └─ motion/
│     ├─ gsap.ts          GSAP + ScrollTrigger registration, MQ media-query presets
│     ├─ hooks.ts         useMotion (lazy, shared IntersectionObserver), useSize, useIsoLayoutEffect …
│     ├─ route.ts         scalePath() + applyRouteProgress() (cached path lengths)
│     ├─ useAutoplay.ts   one item at a time while on screen; pauses on pointer/focus, stops on an explicit choice (M27)
│     └─ useLinks.ts      boxIn / curve / useLinks — measured leader and branch lines
│
├─ scripts/
│  ├─ generate-plan-zones.py    Traces the 7 zones from the official plan → master-plan/officialZones.ts
│  ├─ make-hero-sketch.py       Pencil layer under the hero photograph
│  ├─ generate-india-map.py     India's outline → advantage/indiaOutline.ts (GENERATED)
│  └─ make-render-sketches.py   Pencil layers under the renders → public/client/renders-sketch/
├─ public/
│  ├─ client/             Client assets (+ MANIFEST.md): logos, renders, photographs, 345.webp location map,
│  │                      master-plan.webp + master-plan-16x9.webp (official plan), partners/, path-group/,
│  │                      amenities/ (mostly stock + CREDITS.md), renders-sketch/ (GENERATED pencil layers)
│  ├─ constra/            Drop folder for Constra timelapses/photos (awaited — parked)
│  └─ construction/       Representative stock progress images (labelled as such) + CREDITS.md
├─ reference/             Concept note PDF, client-site/BRAND-EXTRACT.md, the client's round 15 document (Path_Website.docx), images/ (originals)
├─ docs/                  UI-PLAN · CLIENT-CHANGES-PLAN · REDESIGN-PLAN · REDESIGN-PLAN-R4 · PLAN-* · redesign/ (QA reports + screenshots)
├─ .env.example           ENQUIRY_WEBHOOK_URL
├─ CLAUDE.md · AGENTS.md  Rules for coding agents
├─ HANDOVER.md            Where the work stopped (start here in a new chat)
└─ architecture files/    ARCHITECTURE.md (this) · HANDOVER.md
```

Unused leftovers (safe to delete): `TrackRecord.tsx` (once the client confirms About PATH stays out), `PlanSvg.tsx`, `planGeometry.ts`, `MmlpNetwork.tsx`, `SurveyGrid.tsx`, and in
`public/client/` (no code refers to them): `logo-mark.png`, `logo-lockup-indigo.webp`, `main2.webp`, `hero-gate.webp`,
`hero-main.webp`, `hero-v3.webp`, `hero-v3-sketch.webp`, `hero-v4-sketch.webp`, `warehouse-17.webp`,
`rail-terminal.webp`, `image-1731136096535.webp`, `path-group/highway.webp`, `path-group/toll-operations.webp`,
`renders-sketch/aerial.webp`. `scripts/make-hero-sketch.py` only served the old pencil hero.

---

## 4. Rendering & routing

- **Homepage** ([`app/page.tsx`](../app/page.tsx)) is a **Server Component**. It calls the content
  getters at build time and renders the sections in order. Interactive sections are Client Components
  that receive typed props; there is no client-side data fetching.
- **Shared chrome** ([`app/layout.tsx`](../app/layout.tsx)): Nav (solid after the hero), RouteSpine and
  JourneyRail (homepage only), MobileActionBar, the shared EnquireBlock (the final CTA on every page),
  Footer, and the providers (SmoothScroll, SurfaceMorph, MobileMotion).
- **Route transitions:** `<main>` is wrapped in React's `<ViewTransition default="page-wipe">`. The old
  page lifts away and the new one wipes up over a light curtain (CSS in `globals.css`); off under reduced
  motion.
- **Inner pages** (`/path-group`, `/logicity-advantage`, `/sustainability`, `/site-tour`, `/news`,
  `/blogs`): a `layout/PageHero` plus the same section components the homepage uses, wrapped in
  `<div data-inner>`. Anything else is a 404. What each one holds:
  - `/logicity-advantage`: At a glance, Master plan, Amenities, Connectivity, PM Gati Shakti, Business value
  - `/sustainability`: Sustainability, Business value · `/site-tour`: Inside Logicity, Master plan
  - `/path-group`: PATH Group (with the verticals) · `/news`: News · `/blogs`: the blogs index
- **Enquiry:** `components/contact/EnquiryForm` → `POST /api/enquiry` → JSON to `ENQUIRY_WEBHOOK_URL`.
  The handler validates with the same rules as the form (`lib/enquiry.ts`), has a honeypot and a size cap,
  and answers `422` (invalid), `400`, `413`, `405`. With no webhook set, dev logs the payload and succeeds;
  **production answers `503`** so a missing destination is never mistaken for a sent enquiry, and the form
  shows a call/email fallback.
- **Sub-sections are anchors** (e.g. `/logicity-advantage#amenities`); `[id]` has `scroll-margin-top: 96px`.
- **All pages are statically generated** except the API route. CMS content will later arrive through ISR
  or on-demand revalidation.

---

## 5. Content layer (CMS readiness)

```
Components ──props──> lib/content/index.ts ──reads──> content/home.ts   (today)
                               └── later: CMS query (Sanity / Payload / Strapi)
```

- **Components never import `content/` directly.** Swapping in a CMS means changing only the getters in
  [`lib/content`](../lib/content/index.ts).
- **Models** ([`lib/content/types.ts`](../lib/content/types.ts)): `SiteSettings`, `MediaAsset` (`src` may
  be an image **or an MP4/WebM**, plus an optional `credit`), `MetricData`, `ScaleNode`, `Zone`,
  `Milestone`, `Destination`, `Initiative`, `Benefit`, `NewsItem`, `BlogPost`, `Amenity`, `EvolutionStep`,
  `NavItem` (+ `NavChild`), `Partner`, `GalleryItem` (`sketch` is the pencil layer under each render, round 10).
- **Fact-safety by type:** every optional fact is nullable (or an empty list). The UI renders a
  `ContentSlot` or a designed empty state, or (since round 16, in the route panel, Project status, Space
  availability and Sustainability) leaves it out. `ContentSlot` and asset annotations carry `.slot-annotation`,
  hidden unless `html[data-annotations="on"]` (via `?annotations=on`).
- **Accent words:** headline strings may wrap 1–2 words in `*asterisks*`; `lib/accent.tsx` turns them
  into `<em>`, which is styled by colour (`--accent-color`), not by a second typeface.

---

## 6. Design system

### 6.1 Tokens ([`app/globals.css`](../app/globals.css) `@theme`)

| Group | Tokens | Role |
|---|---|---|
| Light surfaces | `porcelain` #f9fafd · `stone` #eff2f9 | Section backgrounds (alternate) — white with a faint brand-blue tint |
| Cards | `paper` #fff · `paper-2/3` | Cards, panels, tiles |
| Text | `ink` #111233 · `steel-700` #4a4c5e · `steel-500` #646678 | Headings · body · muted (≥ 4.5:1 on stone) |
| Deep | `ink` / `midnight` #0d0e35 | The footer (`bg-ink`) and viewer overlays; `midnight` is no longer a section colour |
| Brand indigo | `indigo-700` #201f85 (+ 500/400/300/50) | Labels, links, numerals, accent words, hover wipes |
| **Gold** | `yellow-400` #ffd60a — brightened in round 8, was #ffca00 (+ 300/200/50) | **Action accent**: CTAs, rules, route comet and spine, markers. Never small text on white |
| Pinwheel | `green-500` #449e35 · `blue-500` #0066b1 · `orange-500` #ff6600 | Stripe, map legends and route modes, sustainability (green), status dots |

`:root` also holds `--margin`, `--gutter`, `--line-*` and `--shadow-card`.

### 6.2 Typography (`@utility`) — Manrope + Inter
- Headlines in Manrope, weight 800 on the big sizes and 700 below, tight tracking: `t-hero` (≤ 3.625rem) · `t-xl` (≤ 2.75rem) · `t-l` (≤ 2rem)
  · `t-m` · `t-s`; `t-xxl` is the big numeral. Body in Inter, 16px (`t-body-l` 16–17px).
- Labels (`t-label` 13px, `t-micro` 12px) are **sentence case** with light tracking — no tracked all-caps eyebrows.
- Accent words: `em` takes `--accent-color` (indigo by default; gold inside `.on-dark`), normal style and weight.

### 6.3 Surfaces and utilities
- `shell` (max 1600px), `grid-12` (4 → 8 → 12 columns), `card` (white, 2px radius, soft shadow).
- `section-pad`: generous on desktop, **tighter below 640px**.
- **Footer** is the only dark surface: `bg-ink` + `on-dark` (gold focus ring, gold accent words) + `grain` +
  a soft gold radial glow + `data-surface="dark"` (for SurfaceMorph).
- `pinwheel-stripe` (3px, four colours): under the solid nav, at the top of Gati Shakti and the footer, at
  the foot of the hero and inner-page headers.
- `img-grade` (one colour grade for every photo); `.lift` (hover lift for tiles); and the round-10 component blocks `.v-*` (vertical slats), `.hub*` (amenities hub) and `.deck-card` (news deck).

### 6.4 The signature device — `Route` ([`components/ui/Route.tsx`](../components/ui/Route.tsx))
- Paths are written in **normalised 0–100 space**; `scalePath()` rescales them to the measured container;
  `applyRouteProgress()` drives a dormant hairline, a trail and a gold comet head (path lengths cached).
- Props: `tone` (surface), `trail`, `base`, `auto="scrub" | "enter"` or an imperative `ref.set(p)`. Used at the top of the
  Scale section and in the footer. It renders fully drawn for SSR, no-JS and reduced motion.
  `ref.set(p)`. It renders fully drawn for SSR, no-JS and reduced motion.
- **`RouteSpine`** (`navigation/RouteSpine.tsx`) is the page-wide line: it is positioned in the document from
  the real section tops (starts at the Master plan, `#explore`; ends at the enquiry block), draws gold with scroll and lights a
  node per section. Imperative, so it never re-renders React per frame.

---

## 7. Motion system

**Setup:** [`lib/motion/gsap.ts`](../lib/motion/gsap.ts) exposes the `MQ` presets (`motion`, `desktop`,
`mobile`). Scenes run inside `gsap.matchMedia()`, so **nothing animates under reduced motion**.

**Lazy scenes:** [`useMotion`](../lib/motion/hooks.ts) sets up scenes within 1.5 viewports of the fold
immediately and the rest within one viewport, through a **single shared IntersectionObserver**. A
coalesced `ScrollTrigger.refresh()` runs only when a late scene creates a pin.

| ID | Motion | Where |
|---|---|---|
| M1/M2 | ~~Preloader, hero window reveal, word rise~~ — **removed**: the page is complete on first paint | — |
| M3 | Surface morph: an entering light/dark section blends from the previous colour (only the footer is dark now) | `providers/SurfaceMorph` |
| M4 | Image reveal: wipe up behind a gold leading edge, settle from 1.2×, ±5% parallax | `ui/RevealMedia` (inside `AssetSlot`) |
| M5 | ~~Renders gallery: a sideways strip pinned to the scroll on desktop (round 9)~~ — **removed in round 10** and replaced by M28; `ui/Rail` is deleted | — |
| M6 | Magnetic CTAs (fine pointers only) | `ui/Magnetic` |
| M7 | Odometer reels; final value stays in the DOM. `spins` makes each digit whirl through several 0–9 turns and decelerate (used for the 400 acres) | `ui/Counter` |
| M8 | Connectivity map: establishing shot (site → region), gold route traces, any click hands control to the user | `connectivity-map/ConnectivityMap` |
| M9 | Partner logo marquee, **round 8: always on, slow (~40px/s), left to right**, pauses on hover/focus; 8 copies of the set so any width is filled; under reduced motion one still set (copies hidden by CSS). Footer and Gati Shakti band | `ui/PartnerLogos` |
| M10 | Hub showpiece: routes converge, the pinwheel spins in, gold pulse (round 11 adds M33 on top; round 13 draws it as a map of the named connections) | `advantage/HubOpener` |
| M11 | Section intro paragraphs fade up | `ui/Reveal`, `ui/SectionHeader` |
| M12 | Route transitions (`<ViewTransition>`) | `app/layout.tsx` + CSS |
| M13 | **Route spine** — the page-wide margin line | `navigation/RouteSpine` |
| M20 | ~~Hero banner motion~~ (round 5; only the drift survives, the rest is M24): **Hero banner motion**: slow drift on the image, headline lines rise through their masks, the bottom bar fades up, the reticle pings. CSS classes `hero-drift` / `hero-rise` / `hero-fade` / `hero-ping` (no flash before hydration; drift and ping off under reduced motion) | `hero/Hero` + `globals.css` |
| M21 | ~~Phone hero: drag to look around~~ — **removed in round 11**, replaced by swiping between routes (M32). Was (kept in round 9, without the lens; M25): (≤1023px, motion allowed): the photograph is wider than a phone, so a finger drags it sideways (`object-position`, clamped 15–85%, with momentum; vertical scroll is untouched via `touch-action: pan-y`). A first slow sweep shows it moves; a "Drag to look around" pill with a position track fades out on the first drag. The headline also drifts up and fades as you scroll off the banner | `hero/Hero` (`MQ.mobile` scene) + `hero-nudge` in `globals.css` |
| M22 | **Phone motion for §04 and §05**, all in `providers/MobileMotion`. Entrances: milestone dots pop and numerals wipe in, status legend chips rise, mission/vision cards wipe in from opposite sides, sector diamonds spin in, track-record figures settle (the §05 card, sector, figure and quote effects have no targets since round 16). Scroll-linked: the site photo drifts inside its frame, the milestone number swells as it crosses mid-screen, the About quote fills grey → ink as it is read. Uses `clip-path` and the individual `translate`/`scale`/`rotate` properties so it never fights the GSAP reveals; inline styles removed on cleanup. (Its effects for the old verticals cards went in round 10.) | `providers/MobileMotion` |
| M23 | ~~Hero redesign (round 6)~~ superseded by M24: **Hero redesign (round 6)**, deliberately uncluttered: the headline arrives letter by letter (`HeroChars`, letters `aria-hidden`, `h1` has an `aria-label`; CSS `hero-char`); desktop pointer: the porcelain wash lifts in a soft circle under the cursor (`.hero-wash` CSS mask driven by `--mx/--my/--lens`; round 7: the pointer is tracked on `window` against the hero's box, so the fixed nav does not drop the lens and it starts under the pointer on re-entry) and photo, headline and reticle drift a few px at different depths (`data-depth`, `gsap.quickTo`); phones: the same lens follows a finger while dragging. A pinwheel opening was built and removed (too long). Off under reduced motion. Plan: `docs/PLAN-HERO-REDESIGN.md` | `hero/Hero` + `globals.css` |
| M24 | **Round 8: hero and flow** (the hero half is superseded by M25; `ui/Flow` and the Scale / Gati Shakti parts stand). *Hero*: pencil drawing under, photograph over (`hero-develop` clip sweep + `hero-scan` gold edge, both CSS and transform-only so CLS stays 0), headline words rise through masks then a gold rule draws (`hero-word`, `hero-rule`), a **lens** (`makeLens` in `hero/Hero.tsx`: CSS mask on the photo layer plus a gold ring) roams the photograph on its own and is taken over by a mouse (desktop) or a finger (phones), gliding back when let go; this replaces the cursor wash of M23 and the reticle. *Flow* (`ui/Flow`): once a group is on screen its `[data-flow]` items get `data-lit="true"` one after another (the look a hover gives, via `group-data-[lit=true]:`), stopping when a mouse enters; used on the PATH verticals rows (phones), Sustainability initiatives (ring node and row together), Space availability cards and Gati Shakti tiles; the Gati Shakti map points use `useZoneTour`. *Scale (§02)*: previews open one by one, loop, yield to the pointer and resume; phones show each photo inline as it scrolls in | `hero/Hero`, `ui/Flow`, `stats/ScaleIndex`, `advantage/GatiShaktiMap` |
| M25 | **Hero opening (round 9)**; the route line with a pinging node and the phone drag were replaced in round 11 (M32): everything CSS keyframes (no flash before hydration, CLS 0): the generated pencil drawing is on screen, the photograph *develops* across it behind a gold edge (`hero-develop` + `hero-scan`, 1.7 s), the foot gradient (`hero-scrim`, same clip) is revealed with it, the kicker and headline words rise (`hero-fade` / `hero-word`, from 1.25 s), a gold route line draws across the base of the headline with a leading node that pings on arrival (`hero-route-line` / `hero-route-node`), then copy and actions rise; afterwards only the 28 s drift (`hero-drift`) remains. JS (GSAP, `MQ.motion`): scroll exit with **no pin**, the photograph parallaxes down 10% and swells, the text lifts and fades; desktop mouse: photograph and headline shift a few px at different depths (`quickTo`); phones: drag to look around (M21). A `sticky` veil keeps the nav legible over the scrolling photograph (the section is `overflow-clip` so sticky works). Reduced motion: the finished state | `hero/Hero` + `globals.css` |
| M26 | **Scale previews (round 9)**: on desktop the list is pinned (`ScrollTrigger`, `start: "center center"`, `end: +=1.4 viewports`) and the four previews open one at a time with the scroll (the first closes as the second opens); the pointer or focus shows the row it is on; after the fourth the page moves on. Reduced motion and phones: unchanged (hover-only / inline photos) | `stats/ScaleIndex` |
| M27 | **Self-playing sections (round 10)**: one item at a time while the block is on screen (35% or more). A mouse over it or keyboard focus **pauses**; a click, tap, drag or arrow key **stops** it; a 44px play/pause button is always there (WCAG 2.2.2); nothing runs under reduced motion. No timers: the progress bar or ring is a CSS animation and its `onAnimationEnd` advances. Dwell: renders 7 s, news 6 s, verticals 4.8 s (desktop only), amenities 4.5 s, India map 2.2 s (the hero and the track record have their own entries) | `lib/motion/useAutoplay`, `ui/AutoplayToggle` |
| M28 | **Draw (Renders)**: the render sits over its pencil drawing and a gold line says how much is render (`--split`, `--p`, written straight to the DOM, no re-render). It sweeps across on the first view and on each new place; a mouse moves it (it returns on leaving), a sideways drag moves it on touch (`touch-action: pan-y`, so up/down still scrolls); the knob is a `role="slider"` | `gallery/RendersGallery` |
| M29 | **Open (verticals)**: desktop: upright slats, every slat the open width and each one covering the previous, so opening only slides them (`translateX`, no layout, no clip-path); 90 ms hover intent, arrow keys, closed panels are `inert`. Phones: rows of names that open on tap, with a `ui/Flow` picture peek. Without JS every panel shows | `path-group/PathVerticals` + `.v-*` in `globals.css` |
| M30 | **Pick (amenities)**: a round window with the nine names around it; the chosen picture opens as a circle from that name's side (`clip-path` iris), a progress ring runs round the window; swipe on touch | `advantage/Amenities` + `.hub*` in `globals.css` |
| M31 | **Flick (news)**: a deck of stories: drag or throw the top card (Web Animations API), click to turn, arrows, and a headline list that carries the progress bar; the tab underline slides | `news/NewsPreview` + `.deck-card` in `globals.css` |
| M37 | **Hero (round 12), supersedes M25 and M32**: calm and uncluttered. CSS opening: the picture opens from a thin band to full height (`hero-open`, `clip-path`) while settling from a 1.16 zoom (`hero-settle`); the deep-ink gradient is inside the same clip; the kicker rule draws, each headline row wipes in from the left (`hero-line`), then copy, actions and indicator glide in (`hero-glide`). Pictures: the hub, road, rail, air and ports; the next one fades in over the last (1.5 s) while it pushes in slowly (scale 1.09 to 1, Web Animations API). M27 model: 7.5 s first, 6.5 s others; mouse over the indicator pauses; a click, tap or swipe stops; pause button always there; nothing moves under reduced motion. Scroll exit by parallax, no pin. Phones: swipe | `hero/Hero` + `hero-*` in `globals.css` |
| M32 | ~~Pick a route (hero, round 11)~~ — **replaced in round 12 by M37**. Was: **Pick a route (hero, round 11)**: the hub, road, rail, air, ports. A choice wipes the new picture in behind a gold edge (`clip-path`, Web Animations API), moves the camera (`transform`), runs the mode's vehicle along the journey line and counts the distance up. Tabs: a mouse previews after 120 ms, a click stops the show, arrow / Home / End keys move. Phones: swipe (`touch-action: pan-y`). Plays on the M27 model: 8 s for the hub, 5.5 s for a route. Only the current and next pictures are fetched. The M25 opening, the scroll exit and the desktop depth drift stay | `hero/Hero` + `hero-*` in `globals.css` |
| M33 | **Journey (hub opener, round 14)**, replaces round 11's click-to-aim: a gold container drives in on one link (lorry, or train on rail), a ring fills at the hub, then it drives out on another; other vehicles run on the remaining links; the three steps are written beside the map. One `requestAnimationFrame` loop moves SVG groups (React re-renders only on a change of step). Choosing a connection loops its journey; pause holds everything; reduced motion shows the chosen journey still | `advantage/HubOpener` |
| M34 | **Assemble (Gati Shakti)**: five `aria-pressed` tiles; the yellow box fills a fifth per part and the pinwheel spins in at five. A part every 1.5 s, the whole held 4.2 s | `advantage/EcosystemBuilder` |
| M35 | **Switch on (business value)**: five `role="switch"` rows, each adding a layer to one schematic (ways in, expansion plots, truck loop, blocks moving together, colour and outline). A switch every 2.2 s, all on for 5 s. Colour: every switch and title indigo, logo-green accent; the schematic uses indigo, two blues and the logo green | `sustainability/BusinessValue` + `HubSchematic` |
| M36 | **Unused since round 16. Count (track record)**: one square per project on a common grid; squares build in on first view; a line lights every 2.8 s, a mouse previews, a press keeps it | `path-group/TrackRecord` |
| M14 | ~~Hero route (desktop)~~ — **removed in round 9** (no pin, no route across the photograph; M25 replaces it). Was: **Hero route** (desktop): the hero pins for 140% of a viewport; the headline lifts, the reticle shrinks and the blue route (gold comet) draws across the image and down into §02, where `ScaleIndex`'s incoming route carries it on | `hero/Hero` |
| M15 | **Official-plan zones**: hover/tap washes out the rest, re-reveals the zone and redraws its outline; first-view tour through the zones (`useZoneTour`: pauses off-screen, stops on first interaction) | `master-plan/OfficialPlanMap`, `MasterPlan`, `SpecDrawing`, `SiteTourPreview` |
| M16 | **Site-tour camera**: the plan glides and zooms onto the chosen zone (CSS variables + transition), with a slow breathing drift | `site-tour/SiteTourPreview` |
| M17 | **Gati Shakti map (India, rounds 13 and 15)**: the land settles, lines draw out from Dobbaspet, pins pop. The two port links are solid; seven far locations keep a dotted line. One of the other 34 locations is named at a time (M27 model, 2.2 s): a line draws from the hub to it (`draw` keyframes) and a parcel travels along it (`animateMotion`, restarted for each line). Hover, focus or a pick on a dot or a name chip does the same. The caption says the yellow lines illustrate reach and are not planned routes. Reduced motion: a still line for a picked location only, no parcel | `advantage/GatiShaktiMap` + `indiaOutline` |
| M18 | **Phone only:** blocks (milestones, initiatives, glance figures, PATH sectors, footer link groups) rise and fade in as they arrive (Web Animations API, staggered, leaves no inline styles) | `providers/MobileMotion` |
| M19 | **Phone only:** the master plan pans sideways and glides to the lit zone | `MasterPlan` |
| M38 | **Lift (§03 master plan, round 13)**: choosing a zone tips the plan back (`rotateX`, 28° desktop, 18° phones), blurs the rest and raises the zone as a solid block: shadow, shaded sides and the drawing's own pixels on top, painted once on a canvas and then only moved (0.85 s, slight overshoot). The chosen zone holds until it is closed or another is chosen; hover still previews flat when nothing is chosen. On first view (70% of the drawing seen) Warehousing rises by itself once, holds and settles back; a click, tap or keyboard focus ends it or stops it starting. This replaced the flat step-through of all zones. Reduced motion: no demonstration; a chosen zone shows the raised state, still | `master-plan/ZoneLift` + `MasterPlan` |
| M39 | **Ambient (round 13 follow-up)**: §06.1 gold signals along the leader lines, looping figure tour (`useZoneTour` `loop`), lit-figure bar; §08 orbiting ring dot, looping `Flow` with node pulse and icon redraw, node and row light together, dots on the story arrows. CSS keyframes `signal`, `ring-lap`, `ripple`, `flow-dot`; the global reduced-motion rule stills them | `advantage/SpecDrawing`, `sustainability/Sustainability`, `app/globals.css` |

**Pinned scenes (round 10):** only the **Scale list** (M26, about 1.4 viewports, desktop only). Phones and reduced motion have none.
Its pin keeps `refreshPriority: 1` and a one-off `ScrollTrigger.refresh()`: ScrollTrigger refreshes in creation order, so any
pin added lower on the page must be measured after it.

**Scroll state:** the nav, rail and action bar use `useScrolledPast` / `useHideOnScroll`, which re-render
only when a threshold is crossed, never per frame.

---

## 8. Homepage sections (order and data flow)

In page order, as composed by `app/page.tsx` (the last two come from `app/layout.tsx`). The § numbers are the labels used
in code comments and these documents, not the order.

| § | Section (`id`) | Component | Content | Surface |
|---|---|---|---|---|
| 01 | Hero (`top`): four pictures that dissolve into each other | `hero/Hero` | `hero` (with `scenes`) | Photograph or render, text on a deep-ink foot gradient |
| 02 | Scale (`scale`) | `stats/ScaleIndex` | `scale` | Porcelain |
| 06.1 | At a glance (`at-a-glance`) | `advantage/SpecDrawing` | `glance` | Stone (official plan + figures) |
| 03 | Master plan (`explore`) | `master-plan/MasterPlan` | `zones` | Stone (official drawing, interactive) |
| 08 | Sustainability (`sustainability`) | `sustainability/Sustainability` | `sustainability` | Porcelain + green glow |
| 04, 04.1 | Project status and Space availability (`status`) | `project-status/ProjectStatus` + `SpaceAvailability` | `milestones`, `statusLastUpdated`, `leasing`, `constra` | Porcelain |
| 05.5 | Renders, "Path Logicity, in renders" (`renders`) | `gallery/RendersGallery` | `renders` | Stone |
| 04.9 | The verticals, headed "PATH Group" | `path-group/PathVerticals` (`PathLegacy`) | `pathGroup.verticals` | Stone |
| 06 | Hub opener (`advantage`) | `advantage/HubOpener` | `destinations` | Porcelain |
| 06.2 | Amenities (`amenities`) | `advantage/Amenities` | `amenities` | White |
| 07 | Connectivity (`connectivity`) | `connectivity-map/ConnectivityMap` | `destinations` | Porcelain |
| 07.1 | PM Gati Shakti and partners (`pm-gati-shakti`) | `advantage/GatiShaktiBand` (+ `GatiShaktiMap`, `EcosystemBuilder`) | `gatiShakti`, `partners`, `destinations` | Stone |
| 08.1 | Business value (`business-value`) | `sustainability/BusinessValue` (+ `HubSchematic`) | `benefits` | Stone |
| 09 | Inside Logicity (`site-tour`) | `site-tour/SiteTourPreview` | `siteTour` | Porcelain (official plan) |
| 09.5 | PATH Group: logo, banner and figures (`path-group`) | `path-group/PathGroup` | `pathGroup` | Stone |
| 10 | News (`news`) | `news/NewsPreview` | `news` | Porcelain |
| 11 | Enquire (`enquire`) | `contact/EnquireBlock` | `enquiry`, `settings` | Stone |
| 12 | Footer | `footer/Footer` | `navigation`, `settings`, partners | **Deep ink** |

The **official master plan** (`/client/master-plan.webp`, 2724×1668, from `reference/images/master-plan-v2.png`) is the one
map for §03, §06.1 and §09. `scripts/generate-plan-zones.py` traces seven zones from the drawing's own colours (roads with
some hand-traced help) into
`officialZones.ts` (GENERATED — re-run the script, do not edit). The legend → zone mapping is our reading of
the drawing and is **pending client confirmation**. The **location map** (`/client/345.webp`, 1320×1232) with
its traced routes (`mapGeometry.ts`) is used by §07; §07.1 has its own map of India.

---

## 9. Client integration history and assets

- **Round 1 (2026-10-12):** recoloured onto the client pinwheel; real logo, imagery and verified facts.
  See [`reference/client-site/BRAND-EXTRACT.md`](../reference/client-site/BRAND-EXTRACT.md) and
  [`public/client/MANIFEST.md`](../public/client/MANIFEST.md).
- **Round 2 (2026-10-15):** light theme, Open Sans, the location map, partner and IGBC logos,
  Constra-ready status viewer, real contact details ([`docs/CLIENT-CHANGES-PLAN.md`](../docs/CLIENT-CHANGES-PLAN.md)).
- **Round 3 (2026-10-15):** quiet-luxury system with midnight sections ([`docs/REDESIGN-PLAN.md`](../docs/REDESIGN-PLAN.md)) — superseded by round 4.
- **Round 4 (2026-10-16):** the client's V2 feedback (light, one font) plus the audit: light page, Open
  Sans only, new hero, no opening animation, free-scrolling gallery, interactive official plan, Amenities,
  Gati Shakti map, route spine, inner pages, enquiry API, mobile polish ([`docs/REDESIGN-PLAN-R4.md`](../docs/REDESIGN-PLAN-R4.md)).
- **Rounds 5 to 16** are in the round notes at the top and in the matching `docs/PLAN-*.md`.
- **Stock imagery** (never presented as the site, labelled "Illustrative"): `public/construction/` (Unsplash) and
  `public/client/amenities/`, where five cards use open-licensed stock (Food, Crèche, Dispensary, EV, Fuel). The ATM card uses a picture supplied by the user; its source is unconfirmed.
  Each folder has a `CREDITS.md`; a CC BY photograph is credited wherever it is used.
- **Hero pictures:** the first (`hero-v4.webp`) is an "Illustrative image", not the site; Road and Rail are the client's
  renders; Air and ports is the client's composite (`main.webp`).
- **Before publishing:** the sources of `rail-icd.webp` and `amenities/atm-keypad.webp` are unconfirmed, and `location-dobbaspet.webp` (Google Earth) has
  no Google credit line. See `docs/NEEDS-INPUT-ROUND-15.md`.

---

## 10. Accessibility

- Semantic landmarks, one `h1` per page, sequential headings, a skip link, a visible focus ring (indigo on
  light, gold on the footer).
- Interactive diagrams have a **real control list** as the primary interface (zone index and chips, route
  planner, glance figures); the SVG/image overlay is an enhancement with pointer hit targets.
- ARIA tabs for News; disclosure buttons for dropdowns and the mobile menu; Esc closes menus and the image
  viewer (which also locks scroll and returns focus).
- Round 10 controls: the renders line is a slider with arrow, Page, Home and End keys and a spoken value; verticals and
  amenities are real buttons (arrow keys also move between slats); the news deck has previous/next buttons and a headline
  list; every self-playing block has a play/pause button.
- Round 12: the hero indicator is a group of four labelled buttons ("Show Road", `aria-current`) plus a pause button.
- Round 11 controls (the hero routes went in round 12, the track record in round 16): the equation tiles are toggle buttons,
  business value uses switches, and the schematic is labelled, with its block names keyed in text on phones.
- The India map has a button for every location under it (the keyboard and screen-reader control). Those buttons are 28px
  tall and, like some older text links, under 44px.
- Odometers, reveals, tours and routes degrade to final, visible content without JS or under reduced motion
  (checked: no hidden text, no pins, spine fully drawn).
- Lighthouse accessibility is **100** on every page tested.

---

## 11. Performance

**Round 15 (2026-12-25):** accessibility, best practices and SEO **100** on `/`, `/path-group`, `/logicity-advantage` and
`/sustainability`, before the map follow-up. **Performance was not measured** after rounds 13 to 15.

**Round 11 (2026-12-18):** accessibility, best practices and SEO **100** and CLS 0 on `/`, `/sustainability`,
`/logicity-advantage` and `/path-group`. Performance on `/`, two runs: desktop 75 and 96, mobile 67 and 68. That was not
measured side by side with round 10, and single runs are noisy (an untouched page scored 63 once). On a phone slowed four
times, the animated sections run with no long tasks at 49 to 60 frames a second.

**Round 10 (2026-12-18):** the round 9 build and the round 10 build were measured side by side on one machine, three
alternating runs each of `/`. Median performance: desktop **92 → 90** (runs 86–94), mobile **46 → 46**; CLS 0 on both,
so the redesign made no measurable difference. Accessibility, best practices and SEO are **100** on `/`, `/news`,
`/path-group` and `/logicity-advantage`. Scores swing a lot with the machine, so compare builds side by side, not with
the record below.

Earlier record, on the production build ([`docs/redesign/QA-REPORT-R4.md`](../docs/redesign/QA-REPORT-R4.md)):

| | Score / metric |
|---|---|
| Lighthouse desktop (`/`) | **98** perf · 100 accessibility · 100 best practices · 100 SEO · LCP 1.0s · CLS 0 |
| Lighthouse mobile (`/`) | **~70** perf (57–72 across runs) · 100 / 100 / 100 · LCP 5.2–5.7s (simulated slow 4G) · CLS 0 |
| Cross-browser | Chromium, Firefox, WebKit: no console errors; no horizontal overflow from 320 to 1920px |

Key decisions: the hero's first picture is the LCP (`preload` + `fetchPriority="high"`); scenes mount lazily (§7);
transforms/opacity only; Lenis is off on touch; the 160px logo mark is used inside SVG; the Next.js image
optimiser serves AVIF/WebP. The remaining mobile cost is React hydration plus GSAP set-up. HANDOVER lists
the next steps. The mobile polish was verified not to change desktop: 80 viewport frames at 1440 and 1024
wide are pixel-identical before and after.

---

## 12. Build, run, QA

```bash
npm run dev          # Next dev server (port 3000)
npm run build        # Production build (static generation)
npm run start        # Serve the production build (or launch config "prod" on :3100)
npm run typecheck    # tsc --noEmit
npx lighthouse http://localhost:3100/ --preset=desktop     # with the prod server running
```

Environment: `ENQUIRY_WEBHOOK_URL` (see [`.env.example`](../.env.example)) — required in production.

> ⚠️ Per [`AGENTS.md`](../AGENTS.md), this is Next.js 16.5 with breaking changes vs. older versions. Read
> the relevant guide in `node_modules/next/dist/docs/` before writing code that touches Next APIs (routing,
> `next/image` — e.g. `priority` is now `preload` — fonts, metadata, view transitions).

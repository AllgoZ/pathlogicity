# Path Logicity — Handover

> Living status document. **Update the "Status" and "Change log" sections whenever work lands**
> (newest first). How the system works is in [`ARCHITECTURE.md`](./ARCHITECTURE.md).
> Starting a new chat? Read [`../HANDOVER.md`](../HANDOVER.md) first: it says where the work stopped.
> **Last updated: 2026-12-29.** Round 17 (client answers and files, and the verticals picture fix) is on `main`. See the change log and `docs/NEEDS-INPUT-ROUND-15.md`.

---

## 1. Status at a glance

| Item | State |
|---|---|
| Homepage | **Rounds up to 16 are on `main`**: light theme, Manrope + Inter, a four-picture hero, the interactive official master plan (§03, §06.1, §09), nine amenities, the India map with 35 locations, the route spine. Section order: ARCHITECTURE §8 |
| Inner pages | **Built:** `/path-group`, `/logicity-advantage`, `/sustainability`, `/site-tour`, `/news`, `/blogs` (each a `PageHero` plus the homepage sections). Blogs shows a designed empty state until real posts exist |
| Enquiry form | Wired to `POST /api/enquiry`. **Needs `ENQUIRY_WEBHOOK_URL`** (e.g. in Vercel) or production shows a call/email fallback instead of sending |
| Parked by decision | **Constra** project-status content (the viewer is built; the footage is not on the site) |
| Branch | `main` = `origin/main` (see `git log`). Also pushed: `client-round-2`, `mobile-polish`, `hero-line-mobile` (all fully merged — safe to delete) |
| Client round 5 | **Done and on `main`**: plan in `docs/PLAN-CLIENT-ROUND-5.md`, audit in `docs/AUDIT-CLIENT-ROUND-5.md`. Warehouse 17 photo and the Constra URL are in; still waiting on the Constra figures and collateral links (see §4) |
| Client round 6 | **Implemented, on `main`** (2026-10-30): section numbers removed (main sections show their name only; sub-sections and item counters show a bullet), PATH Group **not** moved (client: "skip for now"), larger PATH Group images from pathltd.com, site yellow now the map's `#FFCA00`. Plan and what shipped: `docs/PLAN-CLIENT-ROUND-6.md` |
| Client round 7 | **Implemented, on `main`** (2026-11-04): tab icon, Path Group tab last, darker dropdown text, verticals heading "PATH Group", Renders before it and renamed "Path Logicity, in renders", new Highway Construction and Road Engineering photos, CSR tab (empty), hero cursor fix, 400-acre previews autoplay, 5.2 Mn sq. ft. total warehousing area, authorities = NHLML + Bengaluru MMLP. Plan, questions and image audit: `docs/PLAN-CLIENT-ROUND-7.md` |
| Round 17 | **Implemented, on `main`** (2026-12-29): spec sheets and brochure, sustainability text, privacy policy, second number, map link; PATH Group pictures shown whole. Plan and questions: `docs/PLAN-CLIENT-ROUND-17.md` |
| Round 16 | **Done as far as the material allows, on `main`** (2026-12-28): three of nine points done, one partly, five waiting on material. Plan: `docs/PLAN-CLIENT-ROUND-16.md`; summary: `docs/STATUS-CHECK-2026-12-28.md` |
| Round 15 | **Implemented, on `main`** (2026-12-25). Plan: `docs/PLAN-CLIENT-ROUND-15.md`; waiting on the client: `docs/NEEDS-INPUT-ROUND-15.md` (newer than the list in §4, whose item 27 on the METRANS picture is now closed) |
| Round 14 | **Implemented, on `main`** (2026-12-23). Plan and questions: `docs/PLAN-CLIENT-ROUND-14.md` |
| Round 13 | **Implemented, on `main`** (2026-12-21, client feedback v5, plus follow-ups). Four items still wait on the client. Plan, results and questions: `docs/PLAN-CLIENT-ROUND-13.md` |
| Round 12 | **Done** (2026-12-18, client: "hero has so much clutter and the same animation"): the hero is one picture, headline, copy, two actions and a quiet picture indicator; four pictures crossfade with a slow push-in; the opening is an aperture and the text glides in from the left. Hero only. Plan: `docs/PLAN-CLIENT-ROUND-12.md` |
| Round 11 | **Done** (2026-12-18; its hero was replaced by round 12): the hero is "pick a route"; "One hub", the Gati Shakti equation, Business value and the PATH track record each have something to do. Plan, checks and questions: `docs/PLAN-CLIENT-ROUND-11.md` |
| Client round 10 | **Implemented, on `main`** (2026-12-18): Scale rows are no longer links; header **About** replaces Path Group (no dropdown); Renders is a drawing-to-render stage (no pin); verticals are slats that open; Amenities is a hub; News is a story deck; all four play by themselves until the visitor takes over. Plan, checks and questions: `docs/PLAN-CLIENT-ROUND-10.md` |
| Round 9 | **Implemented and committed** (2026-11-17): hero photo `hero2.png` → `hero-v4.webp` (+ `hero-v4-sketch.webp`); Scale previews open one at a time with the scroll (pinned list, ~1.4 viewports); Renders slid sideways with the scroll (replaced in round 10); nav dropdowns restyled (deep ink); **hero redone** (no white card, headline bottom-left on the photograph, develop-from-drawing intro, gold route line, no lens, no pin). Plan: `docs/PLAN-HERO-REDESIGN-R9.md` |
| Client round 8 | **Implemented, committed with round 9** (2026-11-14): new hero from `prompts/hero.webp` with new motion, brighter yellow (`#ffd60a`), 400-acre previews auto-open one by one, partner logos scroll slowly left to right, hover-only effects play in turn (`ui/Flow`). Plan, hover audit and questions: `docs/PLAN-CLIENT-ROUND-8.md` |
| Hero redesign (round 6, superseded by round 8) | **Implemented, on `main`** (2026-10-30, client: "hero is plain, make it interactive"): see `docs/PLAN-HERO-REDESIGN.md` and ARCHITECTURE M23. Desktop and phone; **not yet tried on a physical device** |
| Pull request | PR #1 (round 2) was merged earlier. Round 4 went to `main` by fast-forward/merge, with no PR |
| Uncommitted | Run `git status`; the root `HANDOVER.md` says what was left out and why |
| Quality | Round 16 and the ATM picture: typecheck and build pass, Chromium checks; Lighthouse not re-run. Round 15: typecheck and build pass; Lighthouse accessibility / best practices / SEO **100** on `/`, `/path-group`, `/logicity-advantage`, `/sustainability` (performance not run). Earlier: round 13 follow-ups: typecheck and build only (the user tests in the browser). Round 13: typecheck clean, build passes, no sideways overflow at 320–1440px (Chromium), **Lighthouse not re-run**. Last Lighthouse (round 11): accessibility / best practices / SEO **100** on `/`, `/sustainability`, `/path-group`, `/logicity-advantage` · CLS 0 · performance on `/`, round 11, two runs: desktop 75 and 96, mobile 67 and 68 (not compared side by side; round 10 recorded ~90 and ~46) · no sideways overflow at 320–1440px (Chromium) |
| Browsers | Rounds 10 to 16 checked in Chromium only. Firefox and WebKit were last checked in round 4. **No physical-device pass yet** |

---

## 2. Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run start        # serve the build (the .claude/launch.json "prod" config uses port 3100)
npm run typecheck
```

- Add **`?annotations=on`** to any URL to see every placeholder slot and missing-content marker. They are
  hidden from visitors by default.
- Copy `.env.example` to `.env.local` and set **`ENQUIRY_WEBHOOK_URL`** to test delivery. Unset in dev, the
  API logs the enquiry and answers success (the form shows a review-only "not delivered" note).
- There is **no preloader any more** — nothing plays on load.
- ⚠️ This is **Next.js 16.5**. Read `node_modules/next/dist/docs/` before touching Next APIs (see `AGENTS.md`).

---

## 3. Where things are

| Need to change… | Go to |
|---|---|
| Any fact, copy, image or link | `content/home.ts` only. Components read it through `lib/content/index.ts` |
| A headline accent word | Wrap it in `*asterisks*` in the content string (rendered by `lib/accent.tsx`, colour only) |
| Colours, type scale, utilities | `app/globals.css` (`@theme` + `@utility`) |
| Hero pictures (round 12) | `hero.scenes` in `content/home.ts`: picture, label, tag ("Render" / "Illustrative image") and crop (`focus`: desktop, phone). `DWELL_FIRST` / `DWELL` / `FADE` in `hero/Hero.tsx` |
| Round 11 sections | `advantage/EcosystemBuilder.tsx` (`STEP`, `WHOLE`) · `sustainability/BusinessValue.tsx` + `HubSchematic.tsx` (`STEP`, `WHOLE`; the drawing) (`path-group/TrackRecord.tsx` is unused since round 16) |
| Hero image / copy | `hero` in `content/home.ts`: `video.poster` = `/client/hero-v4.webp` (2560 px, from `reference/images/hero2.png`); set `video.src` for a film (it plays only while the hub picture shows). Headline lines are set as two rows and `*word*` is gold; timings are the `animation-delay`s in `Hero.tsx` (`INTRO`, `ROW_STEP`) and the `hero-*` block of `globals.css`. The round 8 pencil layer (`hero-v4-sketch.webp`, `scripts/make-hero-sketch.py`) is no longer used by the hero |
| Fonts and type scale | `app/layout.tsx` (Manrope + Inter) · `@utility t-*` in `app/globals.css` · `ui/Metric.tsx` sizes |
| PATH Group verticals, About, figures | `pathGroup` in `content/home.ts` (`verticals`, `metrics`; `about`, `story` and `sectors` are kept but not shown); images and sources in `public/client/path-group/` |
| Leased / available space and Constra links | `leasing` and `constra` in `content/home.ts`, shown by `project-status/SpaceAvailability.tsx` |
| Scale previews (open one at a time on scroll) | `components/stats/ScaleIndex.tsx` (the `ScrollTrigger.create` pin: `end` = pin length, `sync` = which preview is open at which progress) |
| Renders stage | `components/gallery/RendersGallery.tsx`; the stops are `renders` in `content/home.ts` (`src` + `sketch`). New render: add it to `RENDERS` in `scripts/make-render-sketches.py`, run it, point `sketch` at the file |
| Verticals (slats / tap rows) | `components/path-group/PathVerticals.tsx` + the `.v-*` block in `app/globals.css`; content `pathGroup.verticals` |
| Amenities hub | `components/advantage/Amenities.tsx` (`DESKTOP_ANGLES` places the names round the window) + `.hub*` in `app/globals.css` |
| News deck | `components/news/NewsPreview.tsx` + `.deck-card` in `app/globals.css`; an item with an `href` gets "Read more" |
| Self-playing timing (round 10) | `DWELL` at the top of each of those four components; the shared rules are in `lib/motion/useAutoplay.ts` |
| The page-wide route line | `components/navigation/RouteSpine.tsx` |
| Motion for a section | `useMotion(ref, mm => mm.add(MQ.motion, …))`, lazy and reduced-motion safe |
| Official plan zones | `scripts/generate-plan-zones.py` — re-run after any new plan drawing (`pip install numpy opencv-python-headless pillow`); the legend colour → zone mapping is `ZONES`; output is `master-plan/officialZones.ts` (do not hand-edit) |
| Figures' places on the plan (§06.1) | `ANCHORS` in `components/advantage/SpecDrawing.tsx` (image pixel space 2724×1668) |
| A new official plan drawing | Replace `reference/images/master-plan-v2.png`, then in `scripts/generate-plan-zones.py` re-check `CROP`, the legend colours and the hand-traced areas (`EXTRA_ROADS`, `IGNORE`, `CFS_BOX`), and re-run it. It also writes `master-plan.webp` and `master-plan-16x9.webp` |
| The hub map ("One hub. Every route.") | `components/advantage/HubOpener.tsx`: `JOURNEYS` (which link feeds which), `IN` / `HANDLE` / `OUT` / `REST` (timing), `SPOTS`, `TONE` |
| The India map (PM Gati Shakti) | locations in `gatiShakti.mmlps` (`content/home.ts`); `components/advantage/GatiShaktiMap.tsx` (`PORTS`, `REACH_LINES`, `DWELL`); the outline is `advantage/indiaOutline.ts`, generated by `scripts/generate-india-map.py` |
| Pictures on the Scale rows | `scale.nodes[].image` and `imageNote` (the corner label) in `content/home.ts`; the location one is `/client/location-dobbaspet.webp` |
| Addresses, download buttons, social links | `settings` in `content/home.ts` (`headOffice`, `siteAddress`, `brochureUrl`, `datasheetUrl`, `socials`) |
| Zone specification lists (§03 cards) | `zones[].specs` in `content/home.ts` |
| Zone zoom levels / tour order (§09) | `ZOOM` and `TOUR` in `components/site-tour/SiteTourPreview.tsx` |
| Map routes / pins (§07) | `components/connectivity-map/mapGeometry.ts` (pixel space of `public/client/345.webp`, 1320×1232) |
| Amenities and their photos | `amenities` in `content/home.ts`; files and licences in `public/client/amenities/` (+ `CREDITS.md`) |
| Blog posts | `blogs` in `content/home.ts` (empty today — never invent posts) |
| Partner logos | `partners` in `content/home.ts` + files in `public/client/partners/` |
| Constra footage | Put files in `public/constra/` and point `milestones[].media.src` at them (MP4/WebM play inline) |
| Enquiry rules / destination | `lib/enquiry.ts` (shared validation) · `app/api/enquiry/route.ts` · `ENQUIRY_WEBHOOK_URL` |
| Auto-playing hover effects | `components/ui/Flow.tsx`: add `data-flow` to each item and `group-data-[lit=true]:` next to every `group-hover:` class |
| Partner logo speed / copies | `COPIES` and the seconds-per-logo in `components/ui/PartnerLogos.tsx`; keyframes in `app/globals.css` |
| Phone-only behaviour | `providers/MobileMotion.tsx` (reveals) · `ui/ImageViewer.tsx` · `Nav.tsx` (menu) · `MobileActionBar.tsx` · see `docs/PLAN-MOBILE.md` |
| Design rationale | `docs/REDESIGN-PLAN-R4.md` (current) · `docs/PLAN-*.md` (features) · `docs/CLIENT-CHANGES-PLAN.md` (round 2) · `docs/UI-PLAN.md` (original spec) |
| QA results and how to re-run | `docs/redesign/QA-REPORT-R4.md` · screenshots in `docs/redesign/r4/` |

**Unused leftovers** (safe to delete): the list is in ARCHITECTURE §3.

---

## 4. Waiting on the client

These items are blocked on content or a decision. Each is usually a single `content/home.ts` edit or file
drop.

| # | Item | Where it goes |
|---|---|---|
| 1 | **Enquiry destination** — where leads should go (CRM, email relay, automation webhook) | `ENQUIRY_WEBHOOK_URL` in the host environment |
| 2 | **Constra collaterals**: timelapse, drone and progress photos with dates (parked; round 15 replaced the Lorem ipsum milestones with the client's four entries). The Constra project holds about 12 edited comparison and aerial MP4s per capture round; confirm which may be published | `public/constra/` → `milestones` |
| 3 | **Confirm the official-plan zone mapping** — we read the legend as: Warehousing = warehouse + transit warehouse; Rail Terminal = railway terminal; Dry Port/ICD = CFS shed; Commercial = commercial area; Yards = open warehouse + surface parking; Roads; Green. A wrong mapping would mislabel the drawing | `ZONES` in `scripts/generate-plan-zones.py` |
| 4 | **PATH Group figures**: now the client's round-5 numbers (31 years · 18 states · 6,500 lane km · ~6,000 workforce); pathltd.com itself lists 30 / 18 / 6,100. The "track record" strip and the About text (from pathltd.com) are not shown since round 16; confirm them only if the block comes back. Also confirm the "more than three decades" wording | `pathGroup.metrics`, `pathGroup.about` |
| 5 | **Confirm IGBC Platinum Pre-Certification** (their site lists *GRIHA*, and the round 15 copy says *GRIHA-compliant*) | `sustainability.certification` |
| 6 | **Real photographs for the amenities** (five cards use stock: Food, Crèche, Dispensary, EV, Fuel; ATM uses a user-supplied picture of unconfirmed source) and for the **Commercial / Yards / Roads** zones | `amenities[].image`, `zones[].media.src` |
| 7 | Leasing contact name, **WhatsApp number** | `settings` |
| 8 | X link (YouTube removed in round 17) | `settings.socials` |
| 9 | Terms of Use page (the privacy policy is live since round 17) | Footer + a page beside `app/privacy-policy` |
| 10 | Milestone dates (01, 03), "last updated" date, two news dates, and **years for the PATH Group timeline** | `milestones`, `statusLastUpdated`, `news`, `pathGroup.evolution[].year` |
| 11 | Verified site coordinates (hero HUD, directions) | `settings.coordinates` |
| 12 | Sustainability initiative details / metrics | `sustainability.initiatives[]` |
| 13 | A **real photograph or drone film of the site** for the hero (its first picture is illustrative) and the Logicity360 3D tour embed | `hero.scenes`, `hero.video.src`, `siteTour` |
| 14 | ~~PATH Group photograph~~: **closed**, the banner is Warehouse 7 since round 15 | `pathGroup.photo` |
| 15 | **SVG or high-resolution logo**, ideally with an official white version (the supplied PNG is 217×66 once trimmed) | `public/client/logo-lockup*.png` |
| 16 | **Approve the copy we wrote**: the hero location line, the inner-page intros, the enquiry confirmation text, the blog empty state | `content/home.ts`, `EnquiryForm`, `layout/PageHero` usages |
| 18 | ~~Warehouse 17 site photograph~~ — **received 2026-10-23** (`reference/images/warehouse1.jpeg`, 1280 px wide, now `public/client/warehouse-17.webp`; the hero uses it and the reticle sits on the roof). A **higher-resolution original** would look sharper on large screens | `public/client/warehouse-17.webp` |
| 19 | **Constra** (round 5): the project URL is connected (`https://constra.bandhoo.com/`, "Open Constra" in §04.1). Still needed: leased / available / total sq. ft. (and the unit list), and **deep links** for the four collateral cards (availability, site progress, drone, reports). Cards stay hidden until each has a URL; visitors see an enquiry card in place of figures | `leasing`, `constra.links[].href` in `content/home.ts` |
| 20 | **Approve the Manrope + Inter pairing** | `app/layout.tsx` |
| 21 | **Full-resolution PATH Group imagery** (round 6, "HD in 05"): pathltd.com serves at most 1200 px for a clean highway photo, and 476×625 for IT solutions. Ask for the originals of the banner, IT solutions, toll operations, wayside, engineering and the brand artwork | `public/client/path-group/` |
| 22 | **Round 7**: a **Majhi Mumbai photo** (none supplied); **CSR** images and text for the News tab (`news` items with `type: "csr"`); the **Bengaluru MMLP Private Limited** logo and role (`partners[]`, currently a name chip); confirmation that RVNL and KIADB are to stay removed; what "front page image needs to be worked on" means; originals for the hero, PATH Group banner and IT Solutions (HD audit in the plan). Also unsure whether the Blogs/Media images in the client's note mean the vertical cards (done) or real posts | `content/home.ts`, `public/client/` |
| 23 | **Round 8** (its hero was replaced): an exact brand yellow if `#ffd60a` is not the one; the Bengaluru MMLP logo (the chip still shows a name) | `content/home.ts` |
| 24 | **Round 10**: is there a separate render for "Solar roofs, green belts" (it was the same file as "Grade-A warehousing", so they are one stop now)? News, media-coverage, events and CSR items with date, source and link: the story deck has only three project updates | `renders`, `news` in `content/home.ts` |
| 17 | ~~Footer address~~ — **closed in round 15**: project site and Registered Head Office are both shown | `settings.headOffice`, `settings.siteAddress` |
| 26 | **Round 13**: whether Project status is where the Warehouse 7 picture was meant to go; which Rail Terminal / Warehouse section becomes its own page, and its content; which sections need more text; the Logicity 360 link or content; whether `masterplan.png` is the "latest map"; approval of the India boundary; the renders' "additional components" | `docs/PLAN-CLIENT-ROUND-13.md` §3 |
| 28 | **Round 15**: warehouse technical specifications, brochure PDF, Privacy and Terms text, YouTube link, project site pin, transit hours, ATM picture rights, sixth growth point; GRIHA or IGBC; the "real-time" wording; picture rights; a Google Earth export with Google's credit line | `docs/NEEDS-INPUT-ROUND-15.md` |
| 29 | **Round 16**: is the whole About PATH section to go; figures for Yards, Roads and Green Infrastructure; inventory data | `docs/PLAN-CLIENT-ROUND-16.md` §4 |
| 30 | **Round 17**: which master plan is current; is the brochure final, given where it differs from the site; other transit hours; Terms text; sixth growth point | `docs/PLAN-CLIENT-ROUND-17.md` §3–4 |
| 27 | ~~METRANS rail photograph~~ — **removed in round 15**. The new picture (`rail-icd.webp`) still needs its source and permission confirmed | `renders` in `content/home.ts`; `public/client/MANIFEST.md` |
| 25 | **Round 11 / 12**: is there a real aerial or drone film for the hero, and an airport or port picture for "Air and ports" (it is one composite, `main.webp`)? | `hero.scenes`, `hero.video.src` |

---

## 5. Open engineering work

| Priority | Item | Notes |
|---|---|---|
| High | **Set `ENQUIRY_WEBHOOK_URL`** in production once the client names a destination | Until then the live form shows the call/email fallback |
| Medium | **Mobile performance** → 85+ | 46 on 2026-12-18 (the previous build scored the same on that machine; ~70 on an earlier record). Convert animation-only below-the-fold sections to server components with CSS reveals; dynamic-import the GSAP scenes for the maps, plan and site tour. The Advantage page is the heaviest (63–66 in round 4). See QA-REPORT-R4 "Remaining" |
| Medium | **Real-device pass** | Physical iPhone (Safari) and mid-range Android: the hero swipe, choosing a connection on "One hub", plan pan, image viewer swipe, the renders line drag (sideways draws, up/down scrolls), the news and amenities swipes, the verticals tap rows, the route spine in the margin, the India map's dots and name chips |
| Medium | **Constra section** | Parked. Build the viewer modes (timelapse / before-after / drone) once the client confirms which files may be published (`docs/REDESIGN-PLAN-R4.md` §3.4) |
| Low | Small touch targets | The India map's name chips (28px) and dots, and some text links |
| Low | Delete the unused leftovers listed in §3 | |
| Low | CMS integration | Swap the getters in `lib/content/index.ts`; models in `lib/content/types.ts` mirror the schema |
| Low | Google Maps "directions" link | Needs verified coordinates (client item 11) |
| Low | Lighthouse for inner pages beyond `/logicity-advantage` and `/blogs` | They reuse the same components |

---

## 6. Known quirks

- **One pinned scene:** the Scale list (desktop, about 1.4 viewports). The hero and the renders no longer pin; phones and
  reduced motion have none. The nav turns solid after the hero.
- **Next.js upgrade reminder:** `next.config.ts` sets `experimental.agentUpgrade: "security"`, so a `next build` run by a
  coding agent can stop once with `SecurityFatalError`; the same command then builds. People and CI are not stopped. The
  upgrade to 16.5.3 was applied on 2026-12-25 and a build then passed without stopping.
- **Route spine:** it is measured from real section tops and re-measured on resize and shortly after load
  (lazy sections). If a section is added or reordered, it adapts; it starts at `#explore` (§03) and ends at
  `#enquire`.
- **Page-transition wipe:** implemented with React `<ViewTransition>`. Navigation works, but the visual wipe
  was never captured in headless tests. Confirm it in a real Chromium browser.
- **Official-plan zones** are traced by colour. If the client supplies a new drawing, re-run the script and
  re-check each zone (the QA overlay approach is described in `docs/PLAN-OFFICIAL-MAP-REUSE.md`).
- **§09 camera:** on desktop the map responds to clicks and the chips, **not hover** — the camera moves, so a
  hover target would chase the cursor.
- **Three schematic maps, none survey-accurate:** the hub map and the §07 routes say "not to scale"; the India map says
  its yellow lines are not planned routes. The India boundary is the India point-of-view outline and is
  **pending client approval**.
- **Stock imagery** is always labelled "Illustrative" and credited (`public/client/amenities/CREDITS.md`,
  `public/construction/CREDITS.md`). The repair photo is **CC BY 2.0 and must keep its credit**.
- **Renders:** the client's renders have strong yellow and green casts; `img-grade` and washes compensate.
- **Dev-only noise:** the Next dev badge appears in screenshots; `reactStrictMode` double-runs effects (all
  scenes use reverting contexts, so this is safe).
- **Local tooling:** Playwright (Chromium, Firefox, WebKit) is installed in `%LOCALAPPDATA%\ms-playwright`
  and was used for QA; Lighthouse runs via `npx` with `CHROME_PATH` pointing at a Playwright Chromium.
  The Unsplash site blocks scripted access, so stock images were sourced through the Openverse API.

---

## 7. Change log (newest first)

| Date | Change |
|---|---|
| 2026-12-31 | **PATH Group banner and second phone number** (user): the banner now shows a highway photograph (`path-group/highway-banner.webp`, from `reference/images/warehouse 7v2.jfif`), tagged "Illustrative" in place of "Warehouse 7"; its frame follows the picture's shape (16:10 crop on phones). The "Additional number" caption is gone from the Enquire block, the number stays. Source and rights of the picture not confirmed. Type check, build, screenshots at 390 and 1440 px |
| 2026-12-30 | **Yards picture replaced** (user): the Master plan Yards card now shows `zone-yards-v3.webp`, a wide crop of `reference/images/Aerial Industrial Warehouse Yard.png`, still labelled "Illustrative". Source and rights not confirmed. Type check |
| 2026-12-29 | **Pictures no longer over-zoomed** (user): the verticals slats and Browse by name show each picture whole over a blurred copy of itself; the deck is taller (`.v-deck`); the PATH Group banner figures moved below the Warehouse 7 picture. Checked in Chromium at 390 to 1920 wide; Lighthouse a11y / best practices / SEO 100 on `/` and `/path-group` |
| 2026-12-29 | **Round 17** (`docs/PLAN-CLIENT-ROUND-17.md`): Warehouse 07 / 17 specifications in the Warehousing card; brochure and two spec sheets for download (`public/downloads/`); five sustainability texts; `/privacy-policy`; second phone number; Google Maps link; YouTube removed; airport ~55 min; search description and distance `~` fixed. Type check, build, Chromium at 1440 / 390 / 320, Lighthouse a11y / best practices / SEO 100 on five pages |
| 2026-12-28 | **ATM picture replaced** with the one supplied by the user (`amenities/atm-keypad.webp`, 385 px square). Source and permission not confirmed |
| 2026-12-28 | **Round 16 (nine-point list):** About PATH removed; specification lists on four zone cards; "Coming soon" and the CMS placeholders removed; separate brochure and datasheet links (hidden until the PDFs exist). Type check, build and Chromium at 1440 / 390 / 320. `docs/PLAN-CLIENT-ROUND-16.md` |
| 2026-12-25 | **Docs checked against the code:** ARCHITECTURE section order, directory list, motion catalogue and asset notes corrected; closed items in this file updated |
| 2026-12-25 | **Google Earth picture** of Dobbaspet is the Scale section's location picture (needs a re-export with Google's credit line) |
| 2026-12-25 | **Handover for new chats:** root `HANDOVER.md` added; out-of-date lines in this file corrected |
| 2026-12-25 | **Round 15 follow-up:** the PM Gati Shakti map again draws a line with a travelling dot from Dobbaspet to the named location (`GatiShaktiMap`) |
| 2026-12-25 | **Round 15** (`docs/PLAN-CLIENT-ROUND-15.md`, from the client's Word document; open items in `docs/NEEDS-INPUT-ROUND-15.md`): header reordered ("About" is **PATH Group** again, News last, no dropdown notes, Business Value under Logicity Advantage); new hero line and road render; new Scale, MMLP, zone, project status (no more Lorem ipsum), space availability, sustainability, amenity and growth-point copy; Sustainability now sits above Project status; new rail, warehouse, toll and truck pictures; **35 MMLP locations** and the programme logo on the Gati Shakti map; project site + Registered Head Office. The METRANS photograph is removed |
| 2026-12-25 | **Next.js 16.4.3 → 16.5.3** (security upgrade) |
| 2026-12-23 | **New logo** (`prompts/new images/logo-logicity.png`) in the header and footer: `logo-lockup.png` plus a white-lettering copy; the old mark + text images are replaced. The supplied file is only 217×66 once trimmed |
| 2026-12-23 | **Business value: orange removed** (client feedback: brand colours, no orange). The light orange on the switches, beat bars, link underline and schematic is now the logo's green (`green-500`); the unused `orange-300` token is gone. Type check and a browser look |
| 2026-12-23 | **Hub animation redone** (`advantage/HubOpener`): cargo comes in by one link, is handled at the hub and leaves by another, with vehicles on every link and the three steps written out; click-to-aim removed. |
| 2026-12-23 | **Round 14** (`docs/PLAN-CLIENT-ROUND-14.md`): **Crèche** and **Dispensary** added to amenities (nine now; their text is ours, to be approved); new Food, EV, ATM and Commercial photographs, Yards is a crop of a client render (the shipyard picture is gone); headlines in Title Case and the missing spaces between headline lines fixed; "Logicity 360", "Multi-storey Parking Facilities"; About PATH cards and rows light in turn. Lighthouse, Firefox, Safari and a physical phone not checked |
| 2026-12-21 | **METRANS name painted out** of the Renders rail-terminal photograph and its pencil drawing (now `/client/rail-yard.webp` and `renders-sketch/rail-yard.webp`; the old files are removed). Type check and build only |
| 2026-12-21 | **Rail terminal picture and Business value colours**: the Renders "Rail terminal" stop is now a photograph of a rail terminal (`/client/rail-intermodal.webp`, corner tag "Photo", captioned "Illustrative photograph", new pencil drawing); the map's Rail Terminal card keeps the old picture. Business value: one indigo for every switch and title, light orange instead of yellow, and an indigo / blue / light orange schematic. Committed and pushed with round 13. Type check and build only |
| 2026-12-21 | **Light motion in two still sections**. Project at a glance: a gold signal runs along each leader line (desktop), the figure tour now loops until the first hover or focus, and the lit figure gets a gold bar. Sustainability: the gold dot circles the ring, initiatives keep lighting in turn until a pointer takes over (with a pulse and an icon redraw), a ring node and its row light together, and dots run along the story arrows. Reduced motion stills all of it. Type check and build only |
| 2026-12-21 | **§03 zone pictures**: Green Infrastructure (the eco-system render), Yards and Commercial now have pictures, each tagged "Illustrative". **Confirm before publishing:** the Yards picture is a waterfront yard with another company's name (SWAN) on the crane, and the Commercial one shows high-rise buildings by a highway; their source and rights are unknown. Type check and build only |
| 2026-12-21 | **Renders: rail terminal and warehousing split**: five stops now. "Warehousing" keeps the aerial render; "Rail terminal" is new (`/client/rail-terminal.webp`, only 517×414, so it looks soft large) with its own pencil drawing `renders-sketch/rail.webp`. Type check and build only |
| 2026-12-21 | **Smaller desktop map and the Warehouse 7 picture**: the §03 drawing's width now follows the window height so the whole plan stays on screen, with the zone card beside it instead of over it (phones unchanged). `/client/warehouse-7.webp` replaces the master plan picture in Project status, milestone 01. On first view one zone now rises in 3D by itself and settles back (replaces the flat step-through). Type check and build only: the user is testing in the browser |
| 2026-12-21 | **§03 master plan in 3D** (on top of round 13): a chosen zone rises as a block while the plan tips back and the rest blurs (`master-plan/ZoneLift.tsx`, ARCHITECTURE M38). A chosen zone is no longer replaced by hovering another. Only this section changed (it is on `/`, `/site-tour` and `/logicity-advantage`). Checked in Chromium (all seven zones, click on the drawing, 390 and 320px, reduced motion); physical phone, Firefox and Safari not |
| 2026-12-21 | **Round 13** (`docs/PLAN-CLIENT-ROUND-13.md`, client feedback v5): bigger logo; "Enquire" buttons read **Explore Leasing Opportunity**; **≈400** acres; **new master plan** (zones re-traced, outline removed, larger); new Legacy, Ecosystem, Connectivity and Rail Terminal pictures; plan stop removed from Renders; horizontal **Browse by name** under the upright verticals; **One hub** is now a map of the hub's connections; **PM Gati Shakti** is on a map of India; route planner recoloured and livelier; business value bolder in logo colours; verticals button **To Know More**; **seven renamed amenities**; homepage order now Scale → At a glance → Master plan → Status → **Sustainability** → Renders → verticals. Typecheck, build and Chromium checks done; Lighthouse, Firefox, WebKit and a physical phone not |
| 2026-12-18 | **Round 12** (`docs/PLAN-CLIENT-ROUND-12.md`): **hero redone, nothing else touched.** Cleared out the journey line, distances, five-tab board, coordinates, pencil layer, gold wipe edge and swipe hint. What is left: picture, headline, copy, two actions, and one indicator (picture label, four segments, pause). New motion: an aperture opening, text gliding in from the left row by row, pictures that dissolve into each other while pushing in slowly. Air and Ports became one stop (same picture). `HeroScene` slimmed, `hero.sketch` removed, `Hero` takes only `data`. Typecheck, build and Chromium checks (desktop, phone, swipe, reduced motion) done; Lighthouse, Firefox, WebKit and a physical phone not |
| 2026-12-18 | **Round 11** (`docs/PLAN-CLIENT-ROUND-11.md`): **hero** was "pick a route" (replaced by round 12) (hub / road / rail / air / ports tabs, picture wipe, journey line with counting distances, plays by itself; swipe replaces drag-to-look on phones; the kicker no longer lists road names). **One hub. Every route.** takes aim: click or tap sends a route in. **Gati Shakti equation** is assembled tile by tile; its growth points light in turn. **Business value** is five switches building one schematic. **PATH track record** is one square per project. New: `EcosystemBuilder`, `HubSchematic`, `TrackRecord`, train / plane / ship icons. Typecheck, build, Lighthouse and browser checks done; Firefox, WebKit and physical devices not |
| 2026-12-18 | **Client round 10** (`docs/PLAN-CLIENT-ROUND-10.md`): Scale rows are no longer links; header **About** replaces Path Group, with no dropdown (footer column folded into "Navigate"; `/path-group` keeps its address, titled About PATH). Four sections redesigned: **Renders** is one stage where a pencil drawing turns into the render behind a gold line (five stops; two identical images merged; new `scripts/make-render-sketches.py`); **verticals** are upright slats that open (tap rows on phones); **Amenities** is a hub with a round window; **News** is a deck you can throw. All four play by themselves until the visitor takes over (`useAutoplay`, `AutoplayToggle`), still under reduced motion. The Renders pin and `ui/Rail` are removed. Also fixed: an older sideways overflow on narrow touch screens (`overflow-x-clip` on `#status`) |
| 2026-11-17 | **Round 9** (`docs/PLAN-HERO-REDESIGN-R9.md`): **hero redone** — the white frosted card is gone; kicker, two-row headline (`*Multimodal*` in gold), a gold route line, copy and actions sit on the photograph over one eased deep-ink foot gradient; intro = pencil drawing → photograph develops behind a gold edge → words rise → route line draws and pings → actions rise; no lens / ring / reticle, **no pin**, no route across the photo; scroll exit by parallax; sticky nav veil; phone drag-to-look-around kept. Hero photo is now `hero-v4.webp`. **Scale previews** open one at a time with the scroll while the list is pinned (~1.4 viewports; M26). Checked in Chromium (frame-by-frame intro, scroll exit, pointer parallax, 1600 / 1280 / 1024 and a 390×844 touch page incl. a drag, reduced motion, no overflow); typecheck clean; **no production build, Lighthouse or physical-device pass** |
| 2026-11-17 | **Renders hand-off fix** (audit: after the sideways scroll the page felt empty): the Renders pin was measured before the Scale pin existed, so it started at y≈5,355 instead of 6,615 and left a 1,260 px blank stretch after releasing. Fixed in `ScaleIndex.tsx` (`refreshPriority: 1` on its pin + a one-off `ScrollTrigger.refresh()`); `RendersGallery.tsx` is unchanged apart from removing a temporary debug line. Verified: pin range now equals the section's real position (6,605–8,645 for a real 6,615–8,648), the next section follows straight after release, the largest empty band in the viewport during the pin is 54 px, reload mid-pin and the arrows still work, phone and reduced motion unpinned |
| 2026-11-17 | **Renders slide sideways as you scroll down** (`components/gallery/RendersGallery.tsx` only; desktop with motion allowed): the section is pinned, the strip follows the page scroll (`HOLD` = 0.65 sets how long the page is held), cards are sized to fit the screen, arrows / drag / ←/→ still work and carry the page along; phones, tablets and reduced motion keep the free rail. Checked in Chromium: held ~2,000 px then released, progress and the 01–06 readout follow, arrows and keys step one card, drag and wheel agree, strip rests at the start above the section, no overflow, phone and reduced motion unpinned. **Not checked:** production build, physical trackpad, a touch laptop |
| 2026-11-17 | **Nav dropdowns restyled** (`components/navigation/Nav.tsx`, desktop panels only; the mobile menu and all behaviour are unchanged): deep-ink panel with the footer's soft gold glow, gold edge that draws in, white titles with softer notes, rows rise in turn, and on hover a gold bar, a growing dot and a sliding arrow. Checked in Chromium over the hero and over a light section; Esc still closes them |
| 2026-11-14 | **Client round 8** (`docs/PLAN-CLIENT-ROUND-8.md`): **hero** rebuilt around `prompts/hero.webp` (`public/client/hero-v3.webp` 2560×1711 + generated `hero-v3-sketch.webp`): the photograph develops across a pencil drawing behind a gold scan edge, headline words rise through masks, a roaming lens (mouse / finger take over) replaces the cursor wash, no wash over the photo, headline on the paper side, frosted bottom bar, reticle removed; `lib/content/server.ts` and the Warehouse 17 swap removed. **Yellow** `#ffca00` → `#ffd60a` (tokens and hard-coded glows). **Scale**: previews open one by one on their own and loop; the pointer takes over and the beat resumes; phones get inline photos on scroll. **Partner logos**: always scroll, slowly, left to right, 8 copies, one still set under reduced motion. **Hover-only effects** play in turn via `ui/Flow` (Amenities, verticals, Sustainability, Gati Shakti tiles, Space cards) and the Gati Shakti map auto-emphasises its points. Checked in Chromium (autoplay sequences, hover takeover and resume, marquee direction, reduced motion, no console errors, 1024 / 1440 / 1920 and a phone); production build passes. Lighthouse: desktop **98** / 100, CLS 0; mobile **53–59** (previous record 57–72; CLS 0; TBT 700–960 ms), a baseline re-run was not completed so this is not proven to be a regression; **no physical-device pass** |
| 2026-11-06 | **Round 7 audit and two fixes** (`docs/AUDIT-CLIENT-ROUND-7.md`): every point re-checked against the code and in a browser. The authorities strip (footer and Gati Shakti band) is a still row when there are four marks or fewer (the marquee cut tiles off); the 400-acre preview autoplay also runs on touch laptops/iPad landscape and the "Hover" cue shows only on hover devices. First production build for round 7 passes. Still blocked on the client: Majhi Mumbai photo, CSR content, Bengaluru MMLP logo, the front-page image brief, HD originals |
| 2026-11-04 | **Client round 7** (`docs/PLAN-CLIENT-ROUND-7.md`): `app/icon.png` + `apple-icon.png` replace the placeholder `icon.svg`; **Path Group** is the last nav tab; dropdown notes `steel-700`, hover `stone`; verticals heading "PATH Group"; homepage order Renders → verticals; "Path Logicity, in renders"; `highway-construction.webp` and `engineering.webp` replaced from the client's banners (cropped clean, 1720×1290 and 1460×1095); `NewsType` gains `csr` and the News page a "CSR activities" tab (empty state); **hero cursor**: window-level tracking fixes the lens dropping over the nav and re-entering at a stale spot; **ScaleIndex** desktop previews autoplay until hover, with a cue; glance figure now "5.2 Mn sq. ft. · Total warehousing area"; `partners` = NHLML, Bengaluru MMLP (name chip), IGBC. Typecheck clean; checked in Chromium on the dev server only: no production build, Lighthouse or device pass |
| 2026-10-30 | **PATH Group moved, PATH Legacy stays** (client): the PATH Group section (banner, About, mission, track record) is now between §09 Inside Logicity and §10 News; **PATH Legacy** (the verticals grid) stays right after Project status as its own section (`PathLegacy` in `path-group/PathVerticals.tsx`; `PathGroup` takes `legacy={false}` on the homepage). `/path-group` is unchanged and still shows both. Checked: typecheck, build, DOM order, `#verticals` once on the home page, no console errors, no phone overflow |
| 2026-10-30 | **Hero redesign** (`docs/PLAN-HERO-REDESIGN.md`): letter-by-letter headline, the wash lifts under the cursor / finger, calm depth parallax; no new elements on the hero. Earlier tries removed: fact cards / ticker / ring (client: "do not clutter") and a pinwheel opening (client: "takes too long"). Open: Lighthouse a11y 97 on mobile from the PATH verticals cards (round 5: `aria-label` ≠ visible text), outside the hero |
| 2026-10-30 | **Client round 6** (`docs/PLAN-CLIENT-ROUND-6.md`): **numbering** the "NN /" prefix is gone from every main section and `SectionHeader` has no `index`; sub-sections and card counters use `•`; **PATH Group stays at §05**; **yellow** `--color-yellow-400` `#e7ac00` → `#ffca00` (+ tints and glows); **PATH Group images**: banner 1200×750 (a different photo), Highway Construction card replaced, all eight re-encoded at q90. Typecheck and build pass; Lighthouse and a phone pass still to do |
| 2026-10-23 | **Phone motion for §04 Project status, §05 PATH Group and PATH Legacy**: only `components/providers/MobileMotion.tsx` changed. Entrances and scroll-linked effects listed in ARCHITECTURE M22. Phones/tablets only (<1024px), off under reduced motion, desktop untouched. Checked by scrolling a 390×844 touch page through all three sections: no console errors, no horizontal overflow. **Not yet tried on a physical device** |
| 2026-10-23 | **Phone hero interaction**: drag the Warehouse 17 photo sideways to look around (momentum, intro sweep, hint pill + track), headline drifts away on scroll. Phone/tablet only; desktop unchanged. See ARCHITECTURE M21. Verified with touch emulation at 390×844 (drag, release momentum, vertical scroll, no console errors); **not yet tried on a physical device** |
| 2026-10-23 | **Warehouse photos + Constra link**: `warehouse1.jpeg` → hero (`public/client/warehouse-17.webp`, reticle moved onto the building); `warehouse2.jpeg` → milestone 03 (`warehouse-17-progress.webp`, 16:9 crop, labelled "Site photograph · Warehouse 17", replaces the stock image); `constra.url` set to `https://constra.bandhoo.com/`. Originals kept in `reference/images/` |
| 2026-10-22 | **Client round 5** (`docs/PLAN-CLIENT-ROUND-5.md`): **fonts** Manrope + Inter and a smaller type scale; **hero** "Phase 1" tag replaced by "India's largest MMLP", Warehouse 17 photo slot (auto-detected in `public/client/`, server check in `lib/content/server.ts`) and banner motion (`hero-drift/rise/fade/ping`); **§06.1** Phase 1 band replaced by an MMLP-concept band; **§04** milestones are Lorem ipsum, Yashobhoomi removed everywhere; **PATH Group** highway photograph from pathltd.com, new figures, expanded About (overview, mission, vision, track record), **PATH Legacy** now shows the eight verticals (`PathVerticals`, `EvolutionLine` deleted); **Constra** leasing/availability block and collateral links (`SpaceAvailability`, empty until supplied). `MobileMotion` now targets only `#path-group [data-mobile-rise]` |
| 2026-10-16 | **Docs brought up to date** (this file and `ARCHITECTURE.md`) |
| 2026-10-16 | **Amenity images** (`c8c4086`): the five amenity cards without a photo now show open-licensed stock in `public/client/amenities/` — four CC0 (rawpixel), the repair photo CC BY 2.0 by Shixart1985 (credited on its card). "Illustrative", logo-free, sources in `CREDITS.md` |
| 2026-10-16 | **§07.1 PM Gati Shakti on the location map** (`8c72d53`): new `advantage/GatiShaktiMap` replaces the abstract network with the client's `345.webp` and the §07 traced routes — Path Logicity as the pulsing hub, seven points (NH 648, STRR, NH 48, Dodbele, Kempegowda Airport, Mangalore and Chennai ports), mode-styled routes drawing out from the site, per-point label placement, distances only where supplied, legend, hover/focus/tap. Plan: `docs/PLAN-GATI-SHAKTI-MAP.md` |
| 2026-10-16 | **Mobile hero line** (`02d4ee7`): on phones/tablets the hero route no longer crosses text; a separate short line runs in the clear window of the render with a gold site marker. Desktop unchanged |
| 2026-10-16 | **Footer** (`f032959`): deep ink (`#111233`) with a soft gold glow instead of bright indigo |
| 2026-10-16 | **Mobile polish** (`39f4095`): tighter section spacing; top-to-bottom hero wash; pannable master plan that glides to the chosen zone; full-screen swipeable image viewer (`ui/ImageViewer`); rail focus effect; scroll-in reveals (`providers/MobileMotion`); business-value row aligned to the margin; no oversized tag in §09; quieter hamburger menu; the Enquire bar hides while the menu is open and on scroll down. Desktop verified pixel-identical (80 frames at 1440/1024). Plan: `docs/PLAN-MOBILE.md` |
| 2026-10-16 | **Hero + counter + official map reuse** (`576387d`): hero matched to the approved reference (full-bleed render, bottom bar, reticle, pinned route into §02); odometer `spins` for the 400 acres; the official plan is now the map in §06.1 (figures anchored to real places, leader lines kept, tour, two-way hover) and §09 (gliding camera, zone tour, chips/click/keyboard) via `master-plan/OfficialPlanMap`. Plan: `docs/PLAN-OFFICIAL-MAP-REUSE.md` |
| 2026-10-16 | **R4-7 QA** (`c585ece`): Lighthouse, three engines, eight widths, reduced motion, keyboard; accessibility back to 100 after fixing Rail list semantics and a heading level; hero image uses `preload` + `fetchPriority`. Report and 31 screenshots in `docs/redesign/` |
| 2026-10-16 | **R4-6 inner pages + enquiry** (`a269828`): the six inner pages replace the holding template; enquiry form wired to `/api/enquiry` (shared validation, honeypot, size cap, webhook forward, 503 + fallback when unset); Blogs model and empty state |
| 2026-10-16 | **R4-3 to R4-5** (`2510f33`): interactive official plan (`scripts/generate-plan-zones.py` → `officialZones.ts`); new Amenities section; Gati Shakti points + "The impact"; PATH Group timeline captions; `RouteSpine`; gold leading edge on image reveals; `.lift` hover |
| 2026-10-16 | **R4-1 + R4-2** (`02d22dd`): white/light page (midnight retired, footer the only dark surface), **Open Sans only**, new type scale and sentence-case labels, new hero on `main.webp`, preloader and intro animations removed, renders gallery as a native `Rail` (no pin), hub opener / Gati Shakti / site tour / PATH Group strip recoloured light |
| 2026-10-16 | **Audit and plan** (`docs/REDESIGN-PLAN-R4.md`): confirmed the gallery pin locked ~5 screens of scroll; set the light/one-font direction after the client's V2 feedback; Constra parked |
| 2026-10-15 | **Round 3 premium redesign** (`93f402e`): quiet-luxury system with midnight sections, motion M1–M12, QA — largely superseded by round 4 |
| 2026-10-15 | **Client round 2** (`af81901`, merged via PR #1): light theme, Open Sans, location map, partner and IGBC logos, Constra-ready status, contact details |
| 2026-10-12 | **Client round 1** (`9a4fc49`): brand recolour, real logo, imagery and verified facts |

# Client round 10 — plan

> Source: [`prompts/clientv4.md`](../prompts/clientv4.md) · Written 2026-12-17 · Brief from the team: own the design, make it
> very good on **both phone and desktop**.

## 1. The feedback

| # | Client's words (short) | Reading |
|---|---|---|
| 1 | Scale section: for Location, Connectivity, Ecosystem and Legacy, remove the redirection on click | The four rows stop being links. Their previews stay |
| 2 | Header: remove the Path Group dropdown, keep About Path, rename Path Group to "About" | One plain header item, **About**, opening the About PATH page |
| 3 | News feels generic: no animation or interaction, use interactive slides | Replace the static featured + list with slides the visitor can handle |
| 4 | Renders are just cards moving right to left: redesign, interactive without distracting, a **different style** of interaction | Remove the sideways-scrolling strip. The visitor does something, the page doesn't do it to them |
| 5 | "One group, many verticals": show the text only; on hover, open and show the image. Not just cards | Text-first index that opens |
| 6 | Same for Amenities | Same principle (text first, image on demand), its own form |
| 7 | "The site feels generic, make it interactive" | The overall goal the items above serve |

## 2. Design direction: one verb per section

The site feels generic because three of these four sections were the same thing: a row of photo cards. Each now asks for a
different action, so no two feel alike.

| Section | Verb | Form | Desktop | Phone |
|---|---|---|---|---|
| Renders | **Draw** | One large stage. A pencil drawing of each place turns into the render behind a gold line | Move the pointer across to draw it; place picker below | Drag the line sideways; same picker |
| Verticals | **Open** | Eight upright slats showing names only. One opens into its picture | Hover (or click / arrow keys) opens a slat | Rows of names; tap to open |
| Amenities | **Pick** | A hub: one round picture window with the seven names around it | Point at a name, its picture opens from that side | The window with seven icon buttons around it |
| News | **Flick** | A deck of stories | Drag or throw the top card, or use the arrows | Swipe |

Why these: the renders are of a park **as planned**, so "drawing becomes render" says something true (the hero already uses
the same idea once, on load). "Many verticals" becomes literal upright slats. Amenities circle a hub, which is the brand idea
of the pinwheel and the section above it. News is a stack of clippings.

## 3. Rules every new interaction follows

- **Plays by itself** until the visitor takes over (client round 8), only while on screen. A pointer or keyboard focus pauses
  it; an explicit choice (click, tap, drag, arrow key) stops it. A visible play / pause button is always there (WCAG 2.2.2).
- **Reduced motion:** nothing moves by itself; every control still works; the finished picture is shown.
- **No new pins.** The Renders pin from round 9 is removed, leaving the Scale list as the only held scene.
- **No layout shift:** opening and closing uses `transform`, `clip-path` and `opacity`. Heights only change on a tap.
- **Accessible:** real buttons, a slider role for the drawing line, ARIA tabs for News, 44px touch targets, one `h1` per page.
- **No new dependency,** no new facts. Stock photos stay labelled "Illustrative" and keep their credit.

## 4. Build steps

1. Scale: rows become plain blocks (no link, no arrow); drop `href` from `ScaleNode`.
2. Header: `About` with no dropdown; footer column folded into "Navigate"; `/path-group` keeps its address and its in-page
   links, and is titled About PATH.
3. Shared: `lib/motion/useAutoplay.ts` + `components/ui/AutoplayToggle.tsx`.
4. Renders: `scripts/make-render-sketches.py` → pencil layers; rewrite `gallery/RendersGallery.tsx`.
5. Verticals: rewrite `path-group/PathVerticals.tsx` (also used on `/path-group`).
6. Amenities: rewrite `advantage/Amenities.tsx` (also used on `/logicity-advantage`).
7. News: rewrite `news/NewsPreview.tsx` (also used on `/news`).
8. Clean up what this leaves unused (`ui/Rail`, old phone effects for the verticals cards).
9. Check: typecheck, production build, desktop + phone screenshots, keyboard, reduced motion, no console errors, no
   sideways overflow, Lighthouse.

## 5. Judgement calls made (change if the client disagrees)

- "About" opens the top of `/path-group` (the About PATH page), not the middle of it.
- The renders "Grade-A warehousing" and "Solar roofs, green belts" were **the same image file**. They are now one stop that
  carries both captions. A separate solar render from the client can be added back as its own stop.
- Only the sections the client named are redesigned. Section 7 lists what could follow.

## 6. Questions for the client

1. Is there a different render for "Solar roofs, green belts"?
2. News has three items, all project updates. Please send news, media coverage, events and CSR items (date, source, link),
   so the deck and the other tabs have something to show.
3. Real site photographs for the amenities (most are still illustrative stock).

## 7. Possible next round (not built)

If the site still reads as quiet elsewhere: Business value (scroll-built diagrams), Sustainability (an explorable green
plan), Project status (scrub the milestones), At a glance (figures that respond on the plan).

## 8. What shipped and how it was checked (2026-12-18)

All build steps in section 4 are done, plus one fix found on the way: an older sideways overflow on narrow touch screens
(a phone-only effect on a §04 milestone number), now clipped at `#status`.

- **Build:** typecheck and production build pass.
- **Behaviour (headless Chromium):** self-play, pause on hover, stop on click / drag / key, the renders line by mouse,
  touch and keyboard (up/down still scrolls the page), verticals by hover, tap and arrow keys, news drag and swipe,
  nothing moving under reduced motion, no console errors.
- **Layout:** no sideways overflow at 320, 390, 768, 1024, 1280 and 1440px; controls in the four redesigned sections are
  at least 44px.
- **Lighthouse:** accessibility, best practices and SEO 100 on `/`, `/news`, `/path-group` and `/logicity-advantage`;
  CLS 0. Performance, three alternating runs against the round 9 build: desktop 92 → 90 (median), mobile 46 → 46.
- **Not checked:** physical phones, Firefox, Safari / WebKit.

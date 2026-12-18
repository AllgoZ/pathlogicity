# Round 11 — plan: an interactive hero, and no more flat sections

> Written 2026-12-18. Brief: redo the homepage hero so it is more interactive, find the places that still feel generic with
> nothing to do, plan them and build them, for desktop and phone.
>
> **Status: built and checked (2026-12-18), not committed** (as asked). See §7.

## 1. What the audit found (homepage, 1440×900 and 390×844)

| Section | Today | Verdict |
|---|---|---|
| Hero | A photograph, a headline, two buttons. The only interaction is a few pixels of parallax (desktop) or dragging the crop (phone) | **Redo** |
| Scale · Master plan · Project status · Renders · Verticals · At a glance · Amenities · Connectivity · Gati Shakti map · Site tour · News | Already respond to the visitor | Keep |
| "One hub. Every route." | A full screen of lines that draw once. Nothing to do | **Flat** |
| Gati Shakti equation (Road + Rail + … = One ecosystem) | Tiles that look pressable and do nothing | **Flat** |
| Business value | Five identical columns of icon, title, sentence | **Flat, the most generic** |
| PATH Group track record | Eight numbers in a grid | **Flat** |
| Sustainability chain · growth-story bullets | Small static text strips beside interactive blocks | Light touch only |
| Project status phases · Space availability | Placeholder text / an enquiry card | Waiting on client content, not a design fix |

## 2. The hero: "pick a route"

The headline says **Multimodal**, so the hero should let the visitor try the modes.

* **Five scenes:** The hub (the current photograph, with its drawing-to-photograph opening), Road (the client's entry-gate
  render), Rail (the client's container-yard render), Air and Ports (the client's port-and-plane composite; the camera moves
  from the ship to the aircraft).
* **A route board** along the foot: five tabs, each with its fact. Choosing one wipes the new picture in behind a gold edge.
* **A live journey line** (replaces the decorative gold line): a vehicle leaves Path Logicity, the distance counts up, the
  destination appears. Distances come from the connectivity data: Dodbele station 3.5 km, Kempegowda airport 55 km,
  Mangalore port 339 km, Chennai port 376 km.
* **Desktop:** point at a tab to preview it, click to keep it, arrow keys to move; the pointer still shifts the picture a
  little and scrolling still lifts the hero away (no pin).
* **Phone:** swipe the picture to change route, or tap a tab. This replaces "drag to look around".
* It plays by itself until the visitor takes over, with a pause button.

```
 [nav]                                                      [Render] [II]
                         picture of the chosen route
  — Dobbaspet, Bengaluru
  India's Largest
  Multimodal Logistics Hub
  ● Path Logicity ━━━━━━━━━ 🚆 ━━━━━━━━● Dodbele station 3.5 km
  copy…                                  [EXPLORE THE PROJECT]  ENQUIRE →
 ┌ The hub ┬ Road ─────┬ Rail ─────┬ Air ──────┬ Ports ────────┐
```

## 3. The flat sections: one action each

Round 10 used *draw, open, pick, flick*. These four add actions that are not those.

| Section | Action | What happens | Phone |
|---|---|---|---|
| One hub. Every route. | **Aim** | Point or click anywhere: a route runs from that spot into the hub. Left alone, routes arrive on their own | Tap anywhere |
| Gati Shakti equation | **Assemble** | Press the five tiles to add them; the "One ecosystem" box fills and completes at five | Same |
| Business value | **Switch on** | Five switches add their layer to one schematic of a hub | Schematic above the switches |
| PATH track record | **Count** | Every project is a square; choose a category to light its squares | Each name sits above its squares |

## 4. Rules

* Self-playing things run only on screen; pointer or focus pauses, a choice stops, a pause button is always there, and
  nothing moves under reduced motion (`useAutoplay`).
* No new pins, no new dependency, transforms / opacity / clip-path only, content readable without JavaScript.
* No new facts. Renders are tagged "Render", other pictures "Illustrative image", schematics "not to scale".
* 44px touch targets, real buttons, keyboard access.

## 5. Judgement calls (change if you disagree)

* "Drag to look around" on the phone hero is replaced by swiping between routes.
* The hero kicker drops the road names; the Road tab carries them.
* The client has no airport photograph, so Air and Ports share one composite picture.
* Placeholder text in Project status and the empty space figures are left as they are: they need content.

## 6. Questions for the client

1. Is there a real aerial or drone film of the site, and an airport or port picture they prefer for Air and Ports?
2. Should the route distances in the hero be driving distances? They are the figures already on the connectivity map.

## 7. What shipped

| Part | Files |
|---|---|
| Hero: five scenes, route board, journey line, counting distances, swipe | `components/hero/Hero.tsx`, `app/globals.css` (`hero-*`), `hero.origin` and `hero.scenes` in `content/home.ts`, `HeroScene` in `lib/content/types.ts`, train / plane / ship icons |
| Aim | `components/advantage/HubOpener.tsx` |
| Assemble | `components/advantage/EcosystemBuilder.tsx` (new), used by `GatiShaktiBand.tsx` |
| Growth-story points light in turn (the light touch) | `GatiShaktiBand.tsx` with `ui/Flow` |
| Switch on | `components/sustainability/BusinessValue.tsx`, `HubSchematic.tsx` (new) |
| Count | `components/path-group/TrackRecord.tsx` (new), used by `PathGroup.tsx`; its old phone entrance left `MobileMotion.tsx` |

Timing: the hub scene holds 8 s and the other routes 5.5 s; routes into the hub every 2.6 s; a tile every 1.5 s; a switch
every 2.2 s; a track-record line every 2.8 s.

The sustainability chain was left as it is.

## 8. How it was checked

Production build in headless Chromium, desktop and touch-phone viewports.

* Typecheck and build pass; every page is still static.
* No sideways overflow at 320, 360, 390, 768, 1024, 1280 and 1440 px.
* Hero: plays by itself, a mouse previews, a click stops it, arrow / Home / End keys work, a phone swipe changes route and a
  vertical swipe still scrolls.
* The new controls are at least 44 px, work from the keyboard and show a focus ring.
* Reduced motion: nothing advances, everything is shown complete. Without JavaScript the text is all there.
* No console errors on `/`, `/sustainability`, `/logicity-advantage` or `/path-group`.
* On a phone slowed four times, no long tasks and 49 to 60 frames a second with each animated section on screen.
* Lighthouse: accessibility, best practices and SEO 100 and CLS 0 on those four pages. Performance on `/`, two runs: desktop
  75 and 96, mobile 67 and 68. Round 10 recorded about 90 and 46 on this machine on another day, so this is **not** a side by
  side comparison. Single runs here are noisy: the untouched `/blogs` scored 63 once with a 7 s stall.

**Not checked:** Firefox, WebKit, a physical phone. At 320 × 568 the route board starts just below the fold (the hero keeps
its 640 px minimum height).

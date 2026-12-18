# Round 12 — the hero, redone: clean, and a different kind of motion

> Written 2026-12-18. Brief (client): the hero has too much clutter and still uses the same animation design. Redo it, change
> nothing else, keep the site smooth and fluid, on desktop and phone. Remove clutter, use a different style of animation.
>
> **Scope: the hero only** (`components/hero/Hero.tsx`, the `hero-*` block of `app/globals.css`, `hero` in `content/home.ts`,
> `HeroScene` in `lib/content/types.ts`, and the `<Hero>` call in `app/page.tsx`). No other section was touched.

## 1. What was cluttered (round 11 hero)

Kicker with coordinates · a two-row headline · a journey line with a vehicle, three destination names and counting distances ·
copy · two buttons · a five-tab route board with a fact under each tab · a picture tag and a pause button at the top right · a
"swipe to change route" pill on phones · a gold wipe edge · a pencil drawing under the photograph. About a dozen things
competing, all moving.

## 2. What the hero is now

One full-bleed picture, a headline, one line of copy, two actions. One quiet indicator at the foot right (desktop) / foot
(phone): what the picture is ("Road · Render"), four thin segments and a pause button.

| Kept | Removed |
|---|---|
| Headline, accent word, copy, "Explore the project", "Enquire leasing now" | Journey line, vehicle, destinations, counting distances |
| Four pictures: the hub, road, rail, air and ports (road and rail are the client's renders) | Five-tab board with summaries (air and ports were one picture, so they are one stop now) |
| "Illustrative image" / "Render" label, pause button | Coordinates, pencil drawing layer, gold scan edge, swipe hint pill, pointer-depth drift, endless drift |
| Scroll exit (picture parallax, text lifts away), no pin | |
| Phone swipe between pictures | |

## 3. The motion (different from rounds 8 to 11)

Before: a pencil drawing developed into the photograph behind a gold edge, words rose through masks, wipes between pictures.

Now: **aperture, glide, dissolve, dolly.**

* **Opening (CSS):** the picture opens from a thin horizontal band to full height (`clip-path`) while it settles from a slight
  zoom. The deep-ink gradient is inside the same clip, so it never shows before the picture.
* **Text (CSS):** the kicker rule draws, then each headline row is wiped in from the left as it glides to its place, then the
  copy, the actions and the indicator, one after another. Everything arrives from the same side.
* **Between pictures:** a slow crossfade (1.5 s) while each new picture starts a long push-in (scale 1.09 to 1, ~9 s). The
  picture is never still and never cut. Web Animations API, transform and opacity only.
* **Plays by itself** on the shared model (`useAutoplay`): a mouse over the indicator pauses, a click, tap or swipe stops, the
  pause button is always there, and nothing runs under reduced motion (the finished state is shown).
* Timing: 7.5 s for the first picture (it carries the opening), 6.5 s for the others. The next picture is fetched ahead.

## 4. Rules kept

No pin, no new dependency, transforms / opacity / clip-path only (CLS 0), text readable without JavaScript, 44px touch targets,
one `h1`, `id="top"`, `data-stage="discover"` and `[data-hero-end]` kept for the nav, spine and rail. No new facts; the two
non-client pictures say "Illustrative image".

## 5. Judgement calls

* Air and Ports were the same picture, so the hero shows it once, as "Air and ports".
* The destination distances (Dodbele 3.5 km, airport 55 km, ports) are no longer in the hero; they are still on the
  connectivity map and the Gati Shakti map.
* The hero no longer uses `hero.sketch` (removed from `content/home.ts`); the image file stays in `public/client/`.

## 6. How it was checked

Production build in headless Chromium (desktop 1440×900, touch phone 390×844): the opening frame by frame, autoplay advancing,
a click stopping it and changing the picture, the pause control, a phone swipe both ways (a vertical swipe still scrolls),
reduced motion (stays on the first picture, text complete), scroll exit, no console errors, no sideways overflow. Typecheck and
build pass. **Not checked:** Firefox, WebKit, a physical phone, Lighthouse.

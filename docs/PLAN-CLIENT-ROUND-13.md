# Round 13 — client feedback v5

> Written 2026-12-21 from `prompts/clientv5.md` and the images in `prompts/new images/`.
> Rule for this round: do what the feedback names, **leave as it is anything that is not certain**, and change no other code or
> behaviour. Status is at the foot of this file.

## 1. Plan, item by item

| # | Feedback | Reading | Plan |
|---|---|---|---|
| 1, 19 | PATH logo slightly bigger | Nav and footer logo | Enlarge mark and wordmark about 15–20% |
| 2 | "Enque" → "Explore Leasing Opportunity" | Every generic "Enquire" button | Nav, mobile menu, hero link, mobile action bar, footer. Form submit and "Enquire about available space" stay (they name a specific action) |
| 3 | ≈ before 400 acres | Wherever the project area is stated | Scale number, At a glance, nav note |
| 4 | Better location image, Google Earth | Needs a real capture | **Keep** (question 1) |
| 5 | Legacy image | `legacy.jpeg` | Scale → Legacy preview |
| 6 | Master plan: no blue line, more prominent, rest partly visible, clearer | The new `masterplan.png` | New plan image, zones re-traced, outline removed, lighter fade on the other zones, larger drawing |
| 7 | Use the Warehouse 7 image | `warehouse 7.jpeg`, supplied 2026-12-21 | Replaces the master plan picture in Project status, milestone 01 |
| 8 | Remove the master plan at the end of PATH Renders | Last stop of the renders | Remove that stop |
| 9 | Move Rail Terminal / Warehouse to a separate page | Which section is meant is unclear | **Keep** (question 3). Follow-up: in Renders, "Rail terminal" and "Warehousing" are now separate stops; no new page |
| 10 | Headline vertical → horizontal; keep the vertical one, add horizontal separately | The upright names in "One group, many verticals" | Keep the slats, add a horizontal version below (desktop; phones are already horizontal) |
| 11 | Logicity Advantage: map of the hub and its connectivity | Replace the abstract route art | Colourful schematic map, not to scale, same controls as now |
| 12 | Additional text | Client to supply | **Keep** (question 4) |
| 13 | Maps more interactive, colourful, not all alike | All maps | A different design and palette for each map |
| 14 | Gati Shakti: India map, not Bangalore | The network map in that section | India outline as India draws it, hub at Dobbaspet, illustrative reach lines. No invented sites |
| 15 | IGBC before PATH Renders | The Sustainability section (it carries IGBC) | Move it above Renders on the homepage |
| 16 | Logicity 360 content from the existing website | Not found there | **Keep** (question 5) |
| 17 | Latest map from Dhikishta | Taken to be `masterplan.png` | See item 6 (question 6) |
| 18 | "Faster TAT" etc. bold, brand colours, no orange | Business value list and its drawing | Heavier text, logo blue and green, orange removed |
| — | "One group, many verticals" button → "To Know More" | "Visit pathltd.com" links | Rename (the component is shared by the homepage and `/path-group`) |
| — | Amenities list of seven | Replaces the current seven titles | Green & Sustainable, Multi Commodity, Food Facility, Truck Facilities, EV Charging, Fuel Station, ATM & Essential Services. "Vehicle Repair & Service" drops out |
| 21 | At a glance below Scale | Homepage order | Move it directly after Scale |
| 22 | Use the new images | See §2 | |

## 2. The new images

| File | Where it goes | Note |
|---|---|---|
| `masterplan.png` | All official-plan drawings, project status "master plan" | Zones re-traced by script. Old image kept |
| `legacy.jpeg` | Scale → Legacy | Cropped to keep every logo and line of text |
| `eco system.jpeg` | Scale → Ecosystem | Labelled "Illustrative" |
| `connectivity.webp` | Scale → Connectivity | Labelled "Illustrative" |
| `rail render.jpeg` | Master plan → Rail Terminal panel | Only 517×414, too small for the hero or a full-width picture |

## 3. Questions for the client

1. **Location picture:** please send a Google Earth capture (or confirm the exact site pin, so one can be taken and credited).
2. **Warehouse 7:** answered 2026-12-21. The picture arrived and replaced the master plan picture in Project status, milestone 01. To confirm: is that the place meant?
3. **Rail Terminal / Warehouse:** which section should move, and what should the new page be called and contain?
4. **Additional text:** which sections need it?
5. **Logicity 360:** the current site shows no such content that we could find. Please send the link or the text and media.
6. **Latest map:** is `masterplan.png` the map Dhikishta meant, or is another one coming?
7. **India map:** please approve the boundary shown, and say if real MMLP locations should be marked.
8. **Renders:** the "few additional components" are still to come.
9. **High-resolution logo:** the wordmark we hold is 109×42 pixels and softens when enlarged.

## 4. Status (2026-12-21): implemented, committed to `main`

**Done:** 1, 2, 3, 5, 6, 7, 8, 10, 11, 13, 14, 15, 17 (read as `masterplan.png`), 18, 19, "To Know More", the amenities list, 21, 22.
**Left as they were, pending an answer:** 4, 9, 12, 16.

**What it came out as**

- **CTA (2):** "Explore Leasing Opportunity" in the header (two lines on narrower screens), the mobile menu, the hero link
  (stacked under the main button on phones), the phone action bar and the footer.
- **Master plan (6):** the zone chips sit above the drawing; on desktop the drawing is sized to fit the window's height and
  the zone panel sits beside it. No outline; the other zones fade less. A chosen zone rises in 3D (added after round 13).
- **Headline (10):** the upright slats stay; "Browse by name" below them lists the eight verticals horizontally (desktop).
- **Maps (11, 13, 14):** each has its own look. Hub map: schematic, one line style per mode (road indigo, rail blue, air plum,
  ports green). Route planner: coloured list and filters, hover preview, moving dots. Master plan: legend colours on the chips.
  PM Gati Shakti: India, green port links with the client's distances, dotted gold lines to cities, labelled as an illustration.
- **Business value (18):** heavier text, titles in the logo's blue, green and indigo; no orange in the drawing.
- **Amenities:** the Multi Commodity picture is a crop of a client render; its one line of text is the warehousing sentence
  from pathlogicity.com. `vehicle-repair.webp` is now unused.
- **India outline:** `python scripts/generate-india-map.py <geojson>` → `components/advantage/indiaOutline.ts` (generated).

**Noticed, not changed**

- Only the project area takes "≈". The other approximate figures still use "~".
- The thin four-colour stripe (header and section tops) still has its orange: it is the pinwheel's own four colours.

**Checked:** typecheck; production build; headless Chromium at 320, 360, 390, 640, 768, 1024, 1280 and 1440 px (no sideways
scroll, header fits, names on the two new maps inside their frames); `/logicity-advantage`, `/path-group`, `/sustainability`
and `/site-tour` at 1440 and 390 px (no console errors); reduced motion.
**Not checked:** Lighthouse, Firefox, WebKit, a physical phone.

## 5. Follow-ups after round 13 (2026-12-21, requested directly)

1. §03: a chosen zone rises in 3D; one zone does it by itself on first view; the desktop drawing fits the window, with the card beside it.
2. Warehouse 7 picture in Project status, milestone 01 (answers question 2, to be confirmed).
3. Renders: "Rail terminal" and "Warehousing" are separate stops. Rail terminal is now a photograph, tagged "Photo" and captioned as illustrative.
4. §03 pictures for Yards, Commercial and Green Infrastructure, tagged "Illustrative".
5. Light motion in Project at a glance and Sustainability.
6. Business value: one palette (indigo, blues, light orange). Item 18 said "orange not preferable": on 2026-12-23 the light orange was replaced with the logo's green.

**Before the site goes public:** confirm the rights to the Yards, Commercial and rail-terminal pictures, or replace them.

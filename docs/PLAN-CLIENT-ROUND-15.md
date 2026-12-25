# Round 15 — client document "PATH LOGICITY WEBSITE" (changes)

> Written 2026-12-25 from `reference/Path_Website.docx`, plus two instructions given in session: the rail terminal uses
> `reference/images/WhatsApp Image 2026-12-24 at 1.12.24 PM.jpeg`, the warehouse picture is
> `reference/images/warehouse 7.jpg.jpeg`. Rule for the round: change only what was named.
> What could not be done is in [`NEEDS-INPUT-ROUND-15.md`](./NEEDS-INPUT-ROUND-15.md).

## 1. Plan

| # | Area | Change | Status |
|---|---|---|---|
| 1 | Header | Order: Home, Logicity Advantage, Sustainability, Site Tour, Blogs, PATH Group (was "About"), News. No notes in the dropdowns | Done |
| 2 | Header | "Business Value" under Logicity Advantage, and the section on that page | Done |
| 3 | Hero | New line of copy; new road render (also the renders gate and the Roads zone) | Done |
| 4 | Scale | Remove the "≈400-acre integrated development" line; new text in the four rows; outline on the pictures | Done |
| 5 | At a glance | Heading "Master Plan · PATH Logicity, Bengaluru", caption under the drawing removed; `~` on every approximate figure | Done |
| 6 | MMLP concept | New paragraph | Done |
| 7 | Master plan | Intro paragraph removed; "7 Zones"; seven new sub-lines and descriptions | Done |
| 8 | Order | Sustainability (IGBC / ESG) moves above Project status | Done |
| 9 | Project status | Completed / In progress / Upcoming headings with the client's four entries (no more Lorem ipsum); no line above Space availability | Done |
| 10 | Space availability | New text; strip with the three leasing models | Done |
| 11 | Sustainability | New intro line | Done |
| 12 | Renders | New rail terminal picture; "Warehousing" shows Warehouse 7 | Done |
| 13 | PATH Group page | New intro, headline on one line, "On this page" box removed, PATH logo, Warehouse 7 banner, new toll picture | Done |
| 14 | Contact | "Registered Head Office" + project site address; socials beside © in the footer; download button renamed | Done |
| 15 | Amenities | Three renames, a headline and new copy on each card, intro lines removed, new truck picture | Done |
| 16 | PM Gati Shakti | 35 MMLP locations on the map, programme logo, new growth points, "The impact" full width | Done |
| 17 | Two hub maps | (Client suggestion) "One Hub" reads as cargo workflows and no longer repeats the distances | Done |

## 2. Reading of unclear lines

- "Change 6 points of Text" lists **five** points: the five are used.
- "Change Registered Office to Head Office" and later "Registered Head Office": the second is used.
- "Move IGBC / ESG certification section above Project status": the whole Sustainability section moves; Business value stays put.
- "Remove text from the image (Official … terminal)": in the client's screenshot the drawing had not loaded, so its
  alternative text showed. The visible caption is removed; the alternative text stays for screen readers.
- "Add Business Value under Logicity advantage": added there, and kept under Sustainability too.
- "Path Group — image to be changed" (highway banner → warehouse): the banner gets the Warehouse 7 picture.

## 3. Status

Implemented and committed on 2026-12-25. Not done for lack of material: see `NEEDS-INPUT-ROUND-15.md`.

Checked: type check, production build, Chromium at 1440 / 1024 / 320 with animation on (no console errors, no sideways
overflow) and screenshots at 1440 and 390 with reduced motion. Lighthouse (desktop) accessibility, best practices and SEO
100 on `/`, `/path-group`, `/logicity-advantage` and `/sustainability`. **Not checked:** performance, Firefox, Safari, a
physical phone.

## Follow-up (2026-12-25): the map's line tracking

Feedback: "right now that lines tracking is not working" (PM Gati Shakti map). Adding the 35 locations had removed the
lines from Dobbaspet that lit one at a time. Restored, now pointing at the real locations: a line draws from the hub to
the named location and a dot travels along it (by itself, on hover or focus, and on a pick). Seven far locations keep a
dotted line. The caption says the yellow lines illustrate reach and are not planned routes. Each location is held 2.2 s
(was 1.6 s). Reduced motion: a still line for a picked location only. Checked in Chromium at 1900, 390 and 1440 (reduced
motion), with a type check; no new production build or Lighthouse run.

## Follow-up (2026-12-25): Google Earth location picture

Supplied by the user (`reference/images/dobbaspet .png`, 575×535) and now the Scale section's "Strategic Location"
picture (`public/client/location-dobbaspet.webp`), with a "Google Earth" note. Open: the file has no Google credit
line, which Google requires on its imagery, and its pin and outline mark Dobbaspet town, not the project site. The §07
connectivity map is unchanged.

## 4. Also changed while doing it

- The METRANS photograph (`rail-yard.webp`, unknown rights) and its drawing are removed: nothing uses them now.
- The green used for port names on the hub map is a shade darker, to meet contrast.
- New pictures: `rail-icd.webp`, `warehouse-7-wide.webp`, `road-gate.webp`, `path-group/toll-plaza.webp`,
  `amenities/truck-bays.webp`, `partners/pm-gati-shakti.png`, `path-group/path-logo.png`.
- Now unused (safe to delete): `rail-terminal.webp`, `path-group/toll-operations.webp`, `path-group/highway.webp`,
  `image-1731136096535.webp`, `renders-sketch/aerial.webp`.

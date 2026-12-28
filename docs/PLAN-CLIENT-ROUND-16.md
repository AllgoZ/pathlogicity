# Round 16: nine-point list (28 December 2026)

## 1. Feedback

1. MMLP Concept: add all Grade-A warehousing technical specifications.
2. Explore PATH Logicity: ensure all seven zones have complete descriptions and specifications.
3. Space Availability: connect live inventory data and remove placeholder content.
4. Sustainability: replace all pending verification placeholders with approved content.
5. PATH Group: update the heading, remove the unwanted About PATH section and add the PATH Group logo.
6. Logicity Advantage: add approximate transit hours alongside the existing distances.
7. Project Status: remove unfinished CMS date placeholders.
8. Downloads: add functional Park Brochure and Infrastructure Datasheet download links.
9. Project at a Glance: correct the master plan heading and remove unwanted image text.

## 2. Reading

- Only what needs no new material or client approval was done. No specification, hour, figure or description was made up.
- Item 5: "About PATH section" is read as the section itself (quote, "Experience across", overview, mission, vision, track
  record), removed from the homepage and `/path-group`. The round 15 document's "Remove On this page and Highlight and
  About Path section" referred to the "On this page" box (its screenshot shows those two names as links in it). **Confirm
  with the client** that they now mean the section. The banner with the four figures stays.

## 3. What changed

| # | Change | Status of the client's point |
|---|---|---|
| 1 | None | Not done: no values supplied |
| 2 | Specification lists on the Warehousing, Rail Terminal, Dry Port / ICD and Commercial zone cards (`zones[].specs`), using only figures and uses already in the client's zone copy | Partly: Yards, Roads and Green Infrastructure have no figures |
| 3 | Hidden placeholder notes deleted | Not done: no inventory data |
| 4 | Hidden "Verified detail to be supplied" notes deleted | Not done: no approved text |
| 5 | About PATH removed. Logo and heading were done in round 15 | Done, pending the confirmation above |
| 6 | The route panel leaves out Distance and Travel time when unknown (no more "Coming soon") | Not done: no hours |
| 7 | "Last updated" and milestone date placeholders deleted | Done |
| 8 | Two separate links, "Download Park Brochure" (`settings.brochureUrl`) and "Download Infrastructure Datasheet" (`settings.datasheetUrl`), each hidden until its PDF is set | Not done: no PDFs |
| 9 | None (done in round 15) | Done |

`TrackRecord.tsx` and `pathGroup.about`, `story` and `sectors` are now unused and are kept so the section can be restored.

## 4. Questions for the client

- Is the whole About PATH section to go?
- May we reuse your round 15 wording for Solar Energy, Rainwater Harvesting, Waste Management and EV Infrastructure?
  There is no text for Resource Efficiency.
- May we remove "Real-time" from the space availability text until figures are connected?
- Please send: warehouse specifications, figures for Yards, Roads and Green Infrastructure, inventory data, transit
  hours, the brochure and datasheet PDFs.

## 5. Checked

Type check and production build. Chromium at 1440 (with and without motion), 390 and 320 on `/`, `/path-group`,
`/logicity-advantage` and `/sustainability`: no console errors, no sideways overflow, no placeholder text with
`?annotations=on` on the changed areas. **Not checked:** Lighthouse, Firefox, Safari, a physical phone.

## Follow-up (2026-12-28): ATM picture

The ATM & Essential Services card uses the picture supplied by the user (`docs/images.jfif`), cropped square as
`public/client/amenities/atm-keypad.webp`; `atm-services.webp` is removed. It is small (385 px) and its source and
permission are not confirmed.

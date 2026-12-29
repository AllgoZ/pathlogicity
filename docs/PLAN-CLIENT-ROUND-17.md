# Round 17: client answers and material (29 December 2026)

Source: `prompts/clientv6.md`, the three PDFs beside it, and a cross-check against `reference/Path_Website.docx`.

## 1. Feedback, reading and plan

| # | Client's line | Reading | Plan |
|---|---|---|---|
| 1 | Warehouse specifications: spec PDFs shared, "confirm where on website you will add this" | The round 15 document suggested the Warehousing zone card or a downloadable sheet. Do both | Specification block for Warehouse 07 and 17 in the **01 · Warehousing** card of the master plan; both PDFs downloadable there and in the Enquire block |
| 2 | Zone figures, Yards: "Where will it be placed?" | A question, no figure given | Answer: in the **05 · Yards** card. Add nothing: the brochure's plan and the website's plan give different Yard-1 areas (§3) |
| 3 | Space availability: will confirm | Waiting | No change |
| 4 | Sustainability: "will share" | The five texts are further down the same file | Add all five, word for word |
| 5 | Transit hours: "need more details" | They need to know what to send. The brochure gives one time: airport, about 55 minutes | Show `~55 min` for the airport only. List what is still needed |
| 6 | Brochure and datasheet PDFs, "appropriate, professional" names | "Datasheet" = the two warehouse specification sheets | Copy to `public/downloads/` with descriptive names; give each a proper document title |
| 7 | Privacy Policy and Terms: "will share" | A Privacy Policy summary is further down the same file; no Terms | New `/privacy-policy` page with that text; footer and form link. No Terms link |
| 8 | Remove YouTube | | Remove it |
| 9 | Site location map link | | "View on Google Maps" under the project site address (Enquire block and footer) |
| 10 | Growth points, 6th: "confirm more details" | Their document asked for six and listed five | No change; ask for the sixth line |
| 11 | Phone 94832 09132, additional | Keep 98998 80388 as the main one (call buttons dial it) | Show both wherever the number is printed in the Enquire block and footer |

## 2. Cross-check against the Word document

Checked every line and screenshot. Found two misses, both fixed here:

- The page description used by search engines still had the old hero sentence.
- Distances had `~` in the route panel but not in the route list, the mode buttons or the India map
  ("use ~ consistently").

Still open from the document, each waiting on the client: transit hours, Terms of Use, the sixth growth point, and the
space availability figures behind the "real-time" wording. YouTube is now dropped on the client's instruction.

## 3. Conflicts found in the client's own material (not changed, to be confirmed)

| Subject | Website | Brochure or spec sheet |
|---|---|---|
| Master plan areas, e.g. Yard-1 | 49,874 m² | 1,22,410 m² (other areas differ too) |
| Total warehousing | ~5.2 Mn sq. ft. | ~5.1 Mn sq. ft. |
| PATH Group | 31 years, 18 states, ~6,000 workforce | 28 years, 14+ states, ~5,000 workforce |
| Ports | 339 km and 376 km | ~350 km |
| Authorities | NHLML, Bengaluru MMLP Pvt. Ltd. | NHLML, KIADB, RVNL |
| First phase | In progress, no date | "Q4 of 2026" |
| Site PIN code and village | 562111, Obalapura / Dobbaspet | 562132 (spec sheets and brochure) |
| Green rating | IGBC Platinum Pre-Certification | GRIHA (also the new Resource Efficiency text) |

Also in the spec sheets: the Warehouse 07 drawing is stamped "FOR APPROVAL" and its "Warehouse ID" row has no number.
Neither sheet mentions power backup, ESFR sprinklers or a dock-to-area ratio, so none is claimed.

## 4. Questions for the client

1. Are the brochure and the two spec sheets final for public download, given the differences above?
2. Which master plan is current, and may we show the yard areas from it?
3. Transit time for NH 648, NH 48, STRR, Dodbele station, Mangalore Port and Chennai Port. Is "about 55 minutes" to the
   airport still right?
4. The sixth "India's growth story" point.
5. Terms of Use text, and the space availability figures.
6. Warehouses 07 and 17: power backup arrangement, if it should be listed.

## 5. Status

Implemented on 29 December 2026 and pushed to `main`. The user chose to leave the brochure differences in section 3 as they are
for now.

- Also changed while building: with the specifications open the Warehousing card is much taller than the plan, so on
  desktop the plan now stays in view while the card is read (`lg:sticky`; the section is `overflow-clip`, which allows it).
  The route panel no longer capitalises units ("~55 Km").
- The PDFs are the client's files with a proper document title and "PATH India Ltd." as author (the brochure's title was a
  design file name; the sheets carried staff names). Page text is unchanged.
- Checked: type check, production build; Chromium at 1440, 390 and 320 on all eight pages (no console errors, no sideways
  overflow); the three PDFs download; Lighthouse (desktop) accessibility, best practices and SEO 100 on `/`,
  `/privacy-policy`, `/logicity-advantage`, `/sustainability` and `/path-group`. The document's wording and its five
  replacement pictures match the site's.
- **Not checked:** performance, Firefox, Safari, a physical phone.

## 6. Follow-up: over-zoomed pictures (same day)

The user asked for pictures that were over-zoomed to be resized, above all under "One Group, Many Verticals".

- The verticals (slats, open phone rows and Browse by name) show each picture whole, with a blurred copy of it filling the
  rest of the frame. The slat deck is a little taller. The small phone row thumbnails are still cropped.
- The PATH Group banner no longer lays its four figures over the Warehouse 7 picture, so far less of it is cut off.
- Other pictures were left as they were.

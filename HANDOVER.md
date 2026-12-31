# Start here: handover for a new chat

**As of 2026-12-31.** A short note on where the work stopped. The long-running status and change log are in
[`architecture files/HANDOVER.md`](./architecture%20files/HANDOVER.md).

## Read in this order

1. [`CLAUDE.md`](./CLAUDE.md): project rules and gotchas. Read [`AGENTS.md`](./AGENTS.md) with it.
2. This file.
3. [`architecture files/ARCHITECTURE.md`](./architecture%20files/ARCHITECTURE.md): only when the task needs how it works.
4. [`docs/PLAN-CLIENT-ROUND-17.md`](./docs/PLAN-CLIENT-ROUND-17.md) (the latest round) and
   [`docs/NEEDS-INPUT-ROUND-15.md`](./docs/NEEDS-INPUT-ROUND-15.md) (what is still missing, rounds 15 to 17).

## Where things stand

- **Round 17** (the client's answers and files, `prompts/clientv6.md`, 2026-12-29) is implemented, committed and pushed to `main`:
  warehouse 07 and 17 specifications and three PDF downloads, the five sustainability texts, `/privacy-policy`, a second
  phone number, a Google Maps link, YouTube removed, airport travel time.
- **Follow-up, same day** (user: pictures over-zoomed): the PATH Group verticals and banner now show each picture whole.
- Before that, the last site change was `07d7598`. Check `git log` and `git status`.
- **Client round 15** (the client's Word document) is done, committed and pushed (`b360a39`), with two follow-ups:
  the PM Gati Shakti map draws its line from Dobbaspet again (`d23baf7`), and the user's Google Earth view of Dobbaspet
  is the Scale section's location picture (`ddc61a8`).
- **Round 16** (a nine-point list, 2026-12-28) is done as far as the material allows (`e1b28d4`): three points done,
  one partly, five waiting on material. See [`docs/STATUS-CHECK-2026-12-28.md`](./docs/STATUS-CHECK-2026-12-28.md).
  Confirm with the client that the whole About PATH section was meant to go.
- **Follow-up** (`07d7598`): the ATM & Essential Services card uses a picture supplied by the user. Its source and
  permission are not confirmed.
- **Yards picture** (2026-12-30): the Master plan Yards card uses the user's `reference/images/Aerial Industrial Warehouse Yard.png`
  (`public/client/zone-yards-v3.webp`). Its source and permission are not confirmed.
- **PATH Group banner** (2026-12-31): a highway picture from `reference/images/warehouse 7v2.jfif`, tagged
  "Illustrative"; source and permission not confirmed. The "Additional number" caption is removed, the number stays.
  The Warehouse 7 picture is still used in the Warehousing card, Renders and Project status.
- **Next.js is 16.5.3** (upgraded in `a3ccf7b`).
- **Left out of the commits on purpose:** a block in `AGENTS.md` about Next.js upgrade reminders (`next dev` adds it),
  `docs/Path_Website.docx` (a copy of `reference/Path_Website.docx`) and `docs/images.jfif` (the source of the ATM
  picture). Round 17 also left out the client's three source PDFs in `prompts/` (their download copies are in
  `public/downloads/`; the originals carry staff names).
- **No task is in progress.** The next step depends on new feedback or on the client's material.

## What round 17 changed

- Warehousing zone card: specifications and spec-sheet downloads (`zones[].buildings`). The plan is sticky on desktop.
- Downloads in `public/downloads/`; `settings.datasheets` replaces `datasheetUrl`.
- New `settings.phoneAlt` and `settings.siteMapUrl`; new page `app/privacy-policy` (text in `privacy`, `content/home.ts`).
- Two misses from the round 15 document fixed: the search description had the old hero line; some distances had no `~`.
- **The brochure conflicts with the site** (master plan areas, PATH Group figures and more): see
  `docs/NEEDS-INPUT-ROUND-15.md` B. Raise this before publishing.
- **Follow-up, pictures:** verticals pictures are contained over a blurred copy of themselves (`WholePicture` in
  `PathVerticals.tsx`), the deck is a little taller, and the `#highlight` figures sit under the picture, not over it.

## What round 16 changed

- The About PATH block (quote, "Experience across", overview, mission, vision, track record) is gone from the homepage
  and `/path-group`. Its content stays in `pathGroup` so it can be restored.
- Warehousing, Rail Terminal, Dry Port / ICD and Commercial zone cards list specifications (`zones[].specs`), using only
  what the client's zone copy already said.
- No more placeholder text in the route panel, Project status, Space availability or Sustainability: an unknown fact is
  left out.
- Two download links, brochure and infrastructure datasheet, each hidden until `settings.brochureUrl` or
  `settings.datasheetUrl` is set.

## Waiting on the user or client

The full list is in `docs/NEEDS-INPUT-ROUND-15.md`. The ones that matter most:

- **Enquiry destination.** Without `ENQUIRY_WEBHOOK_URL` the live form cannot deliver.
- **To confirm before publishing:** removal of About PATH, GRIHA against IGBC Platinum, the "real-time" inventory
  wording, rights to the rail picture and the ATM picture, the hospital advert visible in the toll picture, the PATH logo
  (taken from pathltd.com).
- **Location picture:** its Google credit line was cropped off. Ask for a re-export with the credit before publishing.
- **To be supplied:** figures for Yards, Roads and Green Infrastructure, inventory data, the other transit hours, Terms
  text, the sixth growth point.

## Not checked

Lighthouse performance, Firefox, Safari and a physical phone. Lighthouse accessibility, best practices and SEO were
100 on `/`, `/path-group`, `/logicity-advantage` and `/sustainability` during round 15; not re-run since.

## Working notes for this machine

- Port 3000 may be serving a different project: check what it shows before using it, and leave it running. For this
  site, build and run `npx next start -p 3100`.
- Stopping a background `npx next start` can leave a child `node` process holding the port. Check, and stop only a
  server that the same chat started.
- Browser checks: `playwright-core` from `node_modules`, with the installed Chrome or Edge.

## Keeping this current

When work lands, update this file, add a row to the change log in `architecture files/HANDOVER.md`, and follow the
client-round rule in `CLAUDE.md`. Commit or push only when asked.

# Start here: handover for a new chat

**As of 2026-12-28.** A short note on where the work stopped. The long-running status and change log are in
[`architecture files/HANDOVER.md`](./architecture%20files/HANDOVER.md).

## Read in this order

1. [`CLAUDE.md`](./CLAUDE.md): project rules and gotchas. Read [`AGENTS.md`](./AGENTS.md) with it.
2. This file.
3. [`architecture files/ARCHITECTURE.md`](./architecture%20files/ARCHITECTURE.md): only when the task needs how it works.
4. [`docs/PLAN-CLIENT-ROUND-15.md`](./docs/PLAN-CLIENT-ROUND-15.md) and
   [`docs/NEEDS-INPUT-ROUND-15.md`](./docs/NEEDS-INPUT-ROUND-15.md): the latest client round and what is still missing.

## Where things stand

- `main` is pushed to `origin`. This note was last updated on top of `ddc61a8`. Check `git log` and `git status`.
- **Client round 15** (the client's Word document) is done, committed and pushed (`b360a39`).
- **Follow-up** (`d23baf7`): the PM Gati Shakti map draws a line with a travelling dot from Dobbaspet to the named
  location again. Round 15 had removed it by mistake.
- **Follow-up** (`ddc61a8`): the user's Google Earth view of Dobbaspet is the Scale section's location picture.
- **Round 16** (a nine-point list, 2026-12-28) is done as far as the material allows and is on `main`: see
  [`docs/PLAN-CLIENT-ROUND-16.md`](./docs/PLAN-CLIENT-ROUND-16.md) and
  [`docs/STATUS-CHECK-2026-12-28.md`](./docs/STATUS-CHECK-2026-12-28.md). Confirm with the client that the whole About
  PATH section was meant to go.
- **Next.js is 16.5.3** (upgraded in `a3ccf7b`). A production build on `ddc61a8` passed with no security warning.
- **Uncommitted:** only a block in `AGENTS.md` about Next.js upgrade reminders, left out of the commits on purpose
  (`next dev` adds it). `docs/Path_Website.docx` is an untracked copy of `reference/Path_Website.docx`.
- **No task is in progress.** The next step depends on new feedback or on the client's material.

## What round 15 changed

- Header order: Home, Logicity Advantage (with Business Value), Sustainability, Site Tour, Blogs, PATH Group, News.
- New client copy for the hero, scale, master plan zones, project status, space availability, sustainability,
  amenities and growth points. Sustainability now sits above Project status.
- New rail, Warehouse 7, road, toll and truck pictures. PATH logo and PM Gati Shakti mark.
- 35 logistics park locations on the India map (`gatiShakti.mmlps` in `content/home.ts`).
- Project site and Registered Head Office addresses.

## Waiting on the user or client

The full list is in `docs/NEEDS-INPUT-ROUND-15.md`. The ones that matter most:

- **Enquiry destination.** Without `ENQUIRY_WEBHOOK_URL` the live form cannot deliver.
- **To confirm before publishing:** GRIHA against IGBC Platinum, the "real-time" inventory wording, rights to the new
  rail picture and the new ATM picture, the hospital advert visible in the toll picture, the PATH logo (taken from pathltd.com).
- **Location picture:** the Google Earth view is in the Scale section, but its Google credit line was cropped off.
  Ask for a re-export with the credit before publishing.
- **To be supplied:** project site pin, warehouse technical specifications, brochure PDF, Privacy and
  Terms text, YouTube link, transit hours, the sixth growth point.

## Not checked

Lighthouse performance, Firefox, Safari and a physical phone. Lighthouse accessibility, best practices and SEO were
100 on `/`, `/path-group`, `/logicity-advantage` and `/sustainability` during round 15; not re-run after the map
follow-up.

## Working notes for this machine

- A dev server may already be running on port 3000. It is the user's: use it for browser checks and leave it running.
- Stopping a background `npx next start` can leave a child `node` process holding the port. Check, and stop only a
  server that the same chat started.
- Browser checks: `playwright-core` from `node_modules`, with the installed Chrome or Edge.

## Keeping this current

When work lands, update this file, add a row to the change log in `architecture files/HANDOVER.md`, and follow the
client-round rule in `CLAUDE.md`. Commit or push only when asked.

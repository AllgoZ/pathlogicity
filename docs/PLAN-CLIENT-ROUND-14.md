# Round 14 — amenities, pictures and wording

> Written 2026-12-23 from a request in session. Rule for the round: change only what was named.

## 1. Feedback, reading and what was done

| # | Feedback | What was done |
|---|---|---|
| A | Add Crèche and Dispensary to the amenities | Added after Truck Facilities; the hub now has nine names (five right, four left on desktop). Two new line icons |
| B | Change generic stock images for good high-quality ones | Food, EV charging, ATM, Commercial replaced with open-licensed photographs; Yards is now a crop of a client render |
| 1 | "Enque" → "Enquire" | Already gone: the buttons read "Explore Leasing Opportunity" (round 13). No change |
| 2–5 | Capitalisation of four headlines | Done, and the other section and page headlines follow the same Title Case |
| 2–6 | Missing spaces ("One hub.Every route.") | Cause: each headline line is its own block with no space between, so copied or read-out text ran together. Fixed in `RevealLines`, the page header, the hub opener and the hero |
| 7 | "Multi-storey parkings" | "Multi-storey Parking Facilities"; the other track-record names are capitalised to match |
| 8 | "Logicity360" | "Logicity 360" |
| 9, 10 | Spacing and consistency | Headlines as above. Labels, body copy and news headlines stay in sentence case |
| C | Add interaction or animation where needed | About PATH: the mission and vision cards and the "Experience across" rows now light in turn (`ui/Flow`, three passes; a mouse takes over; still under reduced motion) |

## 1b. Follow-up: the hub animation (same day)

Feedback: the animation in "One Hub. Every Route." was not good or relevant (a small square sliding to the centre).
Now a gold container comes in by one connection, is handled at the hub and goes out by another, with the three steps written
beside the map; lorries and trains run on the other links, and each link is marked with a lorry, train, plane or ship. Ships and
planes stay at the ports and airport: the links to them are driven. The "aim from anywhere on the map" click of round 11 is gone.
The eight journeys are illustrations (the caption says so), not scheduled services: **confirm the client is happy to show them.**

## 2. Questions for the client

1. **Crèche and Dispensary text:** only the names were supplied. Please approve or replace: "Childcare support for the people who
   work at the hub." and "Everyday medical care and medicines, close to the workplace."
2. **Real photographs** of the amenities would replace all the illustrative ones.
3. **Truck Facilities** uses the client's own picture, which is only 359×483 and looks soft. Is there a larger original?
4. Fuel Station and the Rail Terminal pictures were left: nothing better was found.

## 3. Status (2026-12-23)

Implemented and on `main`. Picture sources are in `public/client/amenities/CREDITS.md` and `public/client/MANIFEST.md`.

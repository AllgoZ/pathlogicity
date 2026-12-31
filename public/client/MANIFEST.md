# Client assets — downloaded from pathlogicity.com (2026-10-12)

All files sit in `public/client/` and are served at `/client/<name>`.
Source: `https://www.pathlogicity.com/public/img1/`. See `reference/client-site/BRAND-EXTRACT.md`.

## Brand / logo (in use)
| File | What it is | Size |
|---|---|---|
| `logo-lockup.png` | **The logo** (pinwheel + wordmark), supplied 2026-12-23, trimmed; used in Nav + Footer on light surfaces | 217×66 |
| `logo-lockup-white.png` | The same picture with white lettering (ours), for the footer and the hero | 217×66 |
| `logo-mark-160.png` | Pinwheel mark alone, used inside the hub map and the Gati Shakti equation | 160×185 |
| `logo-mark.png` | Full-size pinwheel mark, no longer used by the logo | 1120×1293 |
| `logo-wordmark.png` | Source full lockup (pinwheel + text, white bg) — reference only | 167×57 |
| `logo1.webp` | Original full lockup (webp) — reference only | 167×57 |
| `pinwheel-flare.webp` | Pinwheel mark with lens flare — reference only | 1120×1293 |
| `pinwheel-arrow.webp` | Pinwheel arrow element — reference only | 1204×727 |

The `Logo` component ([components/navigation/Logo.tsx](../../components/navigation/Logo.tsx))
shows one of the two lockups by tone.

## Hero / key visuals
| File | What it is | Size |
|---|---|---|
| `main.webp` | Hero composite: port/ship/plane/truck logistics | 1462×825 |
| `main2.webp` | Secondary hero visual | 657×818 |
| `image-1731136566206.webp` | **REAL MASTER PLAN** — labelled zones, railway terminal, roads, N arrow | 2774×1583 |

## Round 15 (2026-12-25)
| File | What it is | Source |
|---|---|---|
| `rail-icd.webp` | Rail terminal (looks computer-generated; labelled "Illustrative"; rights to be confirmed) | `reference/images/WhatsApp Image 2026-12-24 at 1.12.24 PM.jpeg` |
| `warehouse-7-wide.webp` | Warehouse 7, large | `reference/images/warehouse 7.jpg.jpeg` |
| `road-gate.webp` | Entry gate render | client document |
| `path-group/toll-plaza.webp` | Toll plaza | client document |
| `amenities/truck-bays.webp` | Lorries at loading bays ("Illustrative"; rights to be confirmed) | client document |
| `partners/pm-gati-shakti.png` | PM Gati Shakti mark | client document |
| `path-group/path-logo.png` | PATH logo (to be confirmed) | pathltd.com `path-c-logo-2025.png` |

## Project renders / aerials (logistics park)
| File | Size |
|---|---|
| `image-1729245154858.webp` | 4485×3301 |
| `image-1729245352630.webp` | 2800×1865 |
| `image-1729245444632.webp` | 4914×3301 |
| `image-1729245469753.webp` | 3301×1750 |
| `image-1729245560924.webp` | 3301×1750 |
| `image-1729245608818.webp` | 4939×3301 |
| `image-1729245699855.webp` | 4485×3301 |
| `image-1731136096535.webp` | 359×483 |
| `image-1720613648983.webp` | 1143×702 |
| `345.webp` | 1320×1232 |

## Updates / news
| File | What it is | Size |
|---|---|---|
| `image-1721036617308.webp` | India Warehousing Show 2024 | 1272×763 |
| `image-1721036670474.webp` | Master plan approval | 1268×864 |
| `image-1721036870213.webp` | Long term vision | 1253×778 |
| `image-1721195843393.webp` | Logistics hub update | 1272×763 |
| `image-1720613738402.webp` | Infrastructure update | 398×482 |

## Icons (`public/client/icons/`)
`2,011,3,4,5,6,7,8,10,12..30.webp` — stat & service icons · `building.webp` · `timeline.webp` · `residential-2.webp` · `multiple-location.webp`
(Reference only — our design uses its own line-icon set per UI-PLAN §3.5.)

## Partner / certification logos (`public/client/partners/`) — added 2026-10-15
| File | What it is | Source |
|---|---|---|
| `nhlml.webp` | National Highways Logistics Management Ltd (NHLML) — resized to 611×640 | pathlogicity.com `image-1720254379406.webp` |
| `rvnl.webp` | Rail Vikas Nigam Ltd — grey background keyed to transparent | pathlogicity.com `image-1720254287143.webp` |
| `kiadb.webp` | KIADB — grey background keyed to transparent | pathlogicity.com `image-1720254255217.webp` |
| `igbc.png` | Official IGBC mark — resized to 420×666 | igbc.in (`frontend-assets/images/logo/logo.png`) |

## Footer lockup
| `logo-lockup-indigo.webp` | Client's footer lockup, white on indigo `#201f86` | pathlogicity.com `Screenshot from 2024-07-02 15-48-18.webp` (256×91) |

`345.webp` is the **location map** used as the base layer of §07 Connectivity.

## Hero (client round 8)
| File | What |
|---|---|
| `hero-v3.webp` | The client's `hero.webp` (4939×3301) resized to 2560×1711, q82: a photograph that dissolves into a pencil drawing of the same scene. Illustrative, not the site. Original kept in `reference/images/hero-client-v3-original.webp` |
| `hero-v3-sketch.webp` | Generated pencil-drawing layer for the whole scene (`scripts/make-hero-sketch.py`): the photograph side turned into pencil lines, the client's own drawing kept on the right. Sits under the photograph |
| `hero-v4.webp` | **The current hero** (round 9): `reference/images/hero2.png` (2665×1938, a warehouse at sunset) with the 8 px border trimmed, resized to 2560 px wide, q82. Labelled "Illustrative image" on the page. `hero-v3*` are now unused |
| `hero-v4-sketch.webp` | Generated pencil-drawing layer for `hero-v4.webp` (`python scripts/make-hero-sketch.py <src> <photo.webp> <sketch.webp> <preview.webp> full`; `full` sketches the whole frame). Sits under the photograph in the hero's develop intro |

## Renders stage (client round 10)
| File | What |
|---|---|
| `renders-sketch/{gate,icd,aerial,warehousing,plan}.webp` | **Generated** pencil drawings of five renders / the master plan, 1600 px wide, same aspect ratio as their sources so they line up (`scripts/make-render-sketches.py`; its `RENDERS` table says which source makes which). Do not hand-edit |

`image-1729245154858.webp` and `image-1729245699855.webp` are the same picture; the renders section shows it once.

## Client feedback v5 (round 13, 2026-12-21)
Made from the files in `prompts/new images/` (originals copied to `reference/images/`).

| File | From | What |
|---|---|---|
| `master-plan.webp` | `masterplan.png` | **The current official plan**, 2724×1668 (`scripts/generate-plan-zones.py`) |
| `master-plan-16x9.webp` | `masterplan.png` | The same, padded to 16:9. Not used now (Warehouse 7 took its place); the plan script still writes it |
| `warehouse-7.webp` | `warehouse 7.jpeg` | Project status, milestone 01. Cropped to 16:9, 2560×1440 |
| `zone-yards-v3.webp` | `reference/images/Aerial Industrial Warehouse Yard.png` (supplied by the user, 2026-12-30) | Master plan → Yards panel, "Illustrative". Paved open yard with stacked steel and pallets. A 1254×549 band of the square original (from 120 px down), to fit the 16:7 card. Source and rights not confirmed. Replaced `zone-yards.webp`, a crop of the client render `image-1729245444632.webp` |
| `zone-commercial.webp` | rawpixel, CC0 — https://www.rawpixel.com/image/5907594/photo-image-public-domain-glass-business | Master plan → Commercial panel, "Illustrative". A glass office building, 1024×683 (2026-12-23) |
| `legacy-path.webp` | `legacy.jpeg` | Scale → Legacy preview, 1600×1030 |
| `ecosystem-park.webp` | `eco system.jpeg` | Scale → Ecosystem preview, labelled "Illustrative" |
| `connectivity-ports.webp` | `connectivity.webp` | Scale → Connectivity preview, labelled "Illustrative" |
| `rail-terminal.webp` | `rail render.jpeg` | Master plan → Rail Terminal panel. 517×414 (small: not for large use) |
| `rail-yard.webp` | `Metrans-intermodal-terminal-in-Prague.jpg` | Renders → "Rail terminal", 960×540, tagged "Photo" and captioned illustrative. The METRANS name is painted out of this copy (the original in `reference/images/rail-intermodal-v6.jpg` keeps it). **Still not this site**, and hiding the name gives no right to use it: source and rights to be confirmed |
| `amenities/multi-commodity.webp` | `image-1729245608818.webp` (already here) | Crop for the Multi Commodity amenity |

`image-1731136566206.webp` (the earlier plan) is now used only by `scripts/make-render-sketches.py`; `renders-sketch/plan.webp`
is unused.

## PATH Group banner (2026-12-31)
| File | What |
|---|---|
| `path-group/highway-banner.webp` | `reference/images/warehouse 7v2.jfif` (supplied by the user; a highway despite the file name), 1600×649, q86. The banner above the PATH Group figures, labelled "Illustrative". Where it was taken and the rights are not confirmed. Replaced `warehouse-7-wide.webp` there only |

## Hero route board (round 11)
`hero.scenes` in `content/home.ts` reuses files listed above: `hero-v4.webp` (the hub), `image-1729245469753.webp` (Road,
tagged "Render"), `image-1729245560924.webp` (Rail, "Render") and `main.webp` (Air and Ports, "Illustrative image"; two crops
of one composite, because no airport or port photograph has been supplied).

`location-dobbaspet.webp`: Google Earth view of Dobbaspet supplied by the user on 2026-12-25 (`reference/images/dobbaspet .png`), used in the Scale section. Google requires its credit line on the imagery; the supplied file has none, so ask for a re-export.

"""
Builds the master-plan image and its zone regions from the client's plan (round 13).

    reference/images/master-plan-v2.png  (as received, 1581x981)
        -> public/client/master-plan.webp          the drawing, cropped to its content and upscaled x2
        -> public/client/master-plan-16x9.webp     the same, padded to 16:9
        -> components/master-plan/officialZones.ts  zone outlines traced from the drawing's own colours

Highlights therefore line up with the drawing pixel-for-pixel. The LEGEND -> ZONE mapping below is
our reading of the drawing and MUST be confirmed by the client; change ZONES and re-run if it differs.
The internal and access roads are told apart from the site boundary (both are black) by their centre
lines (lavender) and edge lines (yellow).

    pip install numpy opencv-python-headless pillow
    python scripts/generate-plan-zones.py
"""
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "reference/images/master-plan-v2.png"
IMAGE = ROOT / "public/client/master-plan.webp"
WIDE = ROOT / "public/client/master-plan-16x9.webp"  # padded with white for the 16:9 project-status viewer
IMAGE_URL = "/client/master-plan.webp"
OUT = ROOT / "components/master-plan/officialZones.ts"

# the drawing inside the received file (drops the grey frame and most of the white margin), then x2
CROP = (20, 40, 1382, 874)
SCALE = 2

# drawing colours (sampled from the legend swatches / dominant fills)
COLOURS = {
    "warehouse": [(254, 226, 203)],
    "parking": [(250, 250, 172), (248, 244, 172)],
    "commercial": [(0, 130, 196)],
    "open": [(196, 195, 180)],
    "cfs": [(200, 232, 248)],
    "transit": [(165, 68, 134)],
    "rail": [(245, 212, 130), (248, 216, 128)],
    "green": [(0, 165, 83)],
    "tree": [(80, 144, 64), (80, 136, 56), (96, 160, 64)],
    "edge": [(248, 200, 8)],
}
TOL = {"warehouse": 18, "parking": 24, "commercial": 48, "open": 18, "cfs": 24, "transit": 30, "green": 56, "tree": 44, "rail": 30, "edge": 70}

# zone id (matches content/home.ts) -> drawing colours   (client to confirm)
ZONES = {
    "green": ["green", "tree"],
    "roads": ["road"],
    "yards": ["open", "parking"],
    "warehousing": ["warehouse", "transit"],
    "rail": ["rail"],
    "commercial": ["commercial"],
    "icd": ["cfs"],
}
CLOSE = {"warehouse": 9, "transit": 7, "parking": 7, "open": 7, "rail": 13, "commercial": 7, "cfs": 7, "green": 3, "tree": 3}
GROW = {"icd": 10}  # tiny zones get a bigger hit area
MIN_AREA = {"icd": 120, "roads": 1200, "default": 700}
# compass rose, legend and the place-name labels are ink that is not part of the site (polygons)
IGNORE = [
    [(0, 0), (330, 0), (330, 330), (0, 330)],  # compass
    [(470, 390), (930, 390), (930, 800), (470, 800)],  # legend
    [(60, 640), (262, 640), (262, 960), (60, 960)],  # to the airport
    [(180, 1040), (250, 1040), (250, 1170), (180, 1170)],  # trumpet road
    [(268, 655), (312, 628), (452, 826), (408, 853)],  # to Doddaballapura
    [(566, 972), (708, 914), (728, 954), (590, 1012)],  # access road
    [(570, 1430), (696, 1430), (696, 1600), (570, 1600)],  # to Dabaspete
    [(815, 1478), (860, 1448), (950, 1575), (905, 1605)],  # STRR / NH48
    [(995, 370), (1045, 370), (1045, 545), (995, 545)],  # main entry
    [(2560, 420), (2660, 420), (2660, 510), (2560, 510)],  # entry 2
    [(2380, 935), (2610, 650), (2660, 690), (2430, 975)],  # to Dodbele station
]
# internal roads whose centre line is too faint to find, traced by hand: (centre line, width)
EXTRA_ROADS = [
    ([(1172, 592), (1318, 867)], 40),  # from the main entry
    ([(1318, 868), (1886, 868), (1887, 1082)], 30),  # 16M
    ([(1318, 868), (1411, 1082)], 28),
    ([(1411, 1083), (1892, 1083)], 36),  # 27M
    ([(1905, 1060), (2180, 810), (2500, 520)], 34),  # beside the transit warehouse
]

src = Image.open(SRC).convert("RGB").crop(CROP)
src = src.resize((src.width * SCALE, src.height * SCALE), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4, 60, 2))
src.save(IMAGE, "WEBP", quality=90, method=6)
wide = Image.new("RGB", (round(src.height * 16 / 9), src.height), "white")
wide.paste(src, ((wide.width - src.width) // 2, 0))
wide.save(WIDE, "WEBP", quality=88, method=6)

rgb = np.array(src).astype(np.int32)
H, W = rgb.shape[:2]


def near(cs, tol):
    m = np.zeros((H, W), bool)
    for c in cs:
        m |= np.abs(rgb - np.array(c)).sum(axis=2) < tol
    return m


def disc(k):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))


OUTSIDE = np.zeros((H, W), np.uint8)
cv2.fillPoly(OUTSIDE, [np.array(p, np.int32) for p in IGNORE], 1)


def blank(m):
    m[OUTSIDE == 1] = 0
    return m


masks = {k: near(v, TOL[k]) for k, v in COLOURS.items()}
dark = blank((rgb.max(axis=2) < 80).astype(np.uint8))

# roads = black ink that carries a yellow edge line or a lavender centre line, plus the hand-traced ones
edge = blank(masks["edge"].astype(np.uint8))
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
lane = blank(((b - r >= 20) & (r >= 165) & (r <= 225) & (g >= 165) & (g <= 225)).astype(np.uint8))
by_edge = dark & cv2.dilate(edge, disc(71))
by_lane = dark & cv2.dilate(lane, disc(25))
traced = np.zeros((H, W), np.uint8)
for pts, width in EXTRA_ROADS:
    cv2.polylines(traced, [np.array(pts, np.int32)], False, 1, width)
road = by_edge | by_lane | (dark & traced)
road |= (edge | lane) & cv2.dilate(road, disc(9))
road = cv2.morphologyEx(road, cv2.MORPH_CLOSE, disc(17))  # fill the white lane dashes
road = cv2.morphologyEx(road, cv2.MORPH_OPEN, disc(9))  # drop letters and hairlines
masks["road"] = road.astype(bool)


# the CFS sheds' pale blue also turns up in soft text edges elsewhere: look for it only around the sheds
CFS_BOX = (1950, 1050, 2350, 1350)
x0, y0, x1, y1 = CFS_BOX
only_cfs = np.zeros((H, W), bool)
only_cfs[y0:y1, x0:x1] = True
masks["cfs"] &= only_cfs
masks["road"] &= ~only_cfs  # no road runs through the CFS block; its lettering is not one


def clean(m, k):
    m = blank(m.astype(np.uint8))
    s = CLOSE.get(k)
    return cv2.morphologyEx(m, cv2.MORPH_CLOSE, disc(s)) if s else m


def path_from(mask, min_area, holes):
    mode = cv2.RETR_CCOMP if holes else cv2.RETR_EXTERNAL  # blocks are solid: their labels are not holes
    cnts, hier = cv2.findContours(mask, mode, cv2.CHAIN_APPROX_SIMPLE)
    parts = []
    for c, h in zip(cnts, hier[0]):
        a = cv2.contourArea(c)
        if a < (min_area if h[3] < 0 else min_area * 0.6):
            continue
        ap = cv2.approxPolyDP(c, 1.6, True).reshape(-1, 2)
        if len(ap) < 3:
            continue
        parts.append("M" + "L".join(f"{x} {y}" for x, y in ap) + "Z")
    return "".join(parts)


def anchor(mask):
    n, lab, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    if n < 2:
        return [W // 2, H // 2]
    best = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    comp = (lab == best).astype(np.uint8)
    dist = cv2.distanceTransform(comp, cv2.DIST_L2, 5)
    y, x = np.unravel_index(np.argmax(dist), dist.shape)
    return [int(x), int(y)]


# where a zone's name tag sits, when the "deepest" point reads badly (main entry roundabout; a mid-site tree line)
ANCHORS = {"roads": (1155, 560), "green": (2068, 615)}

out = {}
for zid, cols in ZONES.items():
    m = np.zeros((H, W), np.uint8)
    for k in cols:
        m |= clean(masks[k], k)
    if zid in GROW:
        m = cv2.dilate(m, disc(GROW[zid]))
    d = path_from(m, MIN_AREA.get(zid, MIN_AREA["default"]), zid in ("green", "roads"))
    out[zid] = {"d": d, "anchor": list(ANCHORS[zid]) if zid in ANCHORS else anchor(m), "share": round(float(m.mean()) * 100, 2)}
    print(zid, "chars", len(d), "share%", out[zid]["share"], "anchor", out[zid]["anchor"])

ts = f"""/**
 * GENERATED by scripts/generate-plan-zones.py — do not edit by hand.
 * Zone regions traced from the client's master plan
 * ({IMAGE_URL}, {W}x{H}). The legend -> zone mapping is our
 * reading of the drawing and is pending client confirmation (see the script header).
 */
export const OFFICIAL_PLAN = {{ width: {W}, height: {H}, src: "{IMAGE_URL}" }} as const;

export const officialZones: Record<string, {{ d: string; anchor: [number, number] }}> = {json.dumps({k: {"d": v["d"], "anchor": v["anchor"]} for k, v in out.items()}, indent=2)};
"""
OUT.write_text(ts, encoding="utf-8")
print("wrote", OUT, OUT.stat().st_size // 1024, "KB;", IMAGE, IMAGE.stat().st_size // 1024, "KB")

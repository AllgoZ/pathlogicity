"""
Pencil-drawing layers for the renders stage (client round 10): each render gets a sketch of itself at the same aspect
ratio, so the two line up exactly and the stage can turn one into the other. Same technique as make-hero-sketch.py.

    pip install numpy opencv-python-headless pillow
    python scripts/make-render-sketches.py

Re-run after swapping a render (and add it to RENDERS), then point `sketch` at it in content/home.ts.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "client" / "renders-sketch"
WIDTH = 1600
PAPER = np.array([250, 247, 240], dtype=np.float32)

# output name -> source render in public/client
RENDERS = {
    "gate": "image-1729245469753.webp",
    "icd": "image-1729245560924.webp",
    "aerial": "image-1720613648983.webp",
    "rail": "rail-intermodal.webp",
    "warehousing": "image-1729245699855.webp",
    "plan": "image-1731136566206.webp",
}


def sketch(source: Path) -> Image.Image:
    rgba = Image.open(source).convert("RGBA")
    flat = Image.new("RGB", rgba.size, (255, 255, 255))  # the master plan is transparent
    flat.paste(rgba, mask=rgba.split()[3])
    flat = flat.resize((WIDTH, round(rgba.height * WIDTH / rgba.width)), Image.LANCZOS)
    grey = cv2.cvtColor(np.array(flat), cv2.COLOR_RGB2GRAY)
    grey = cv2.bilateralFilter(grey, 5, 30, 5)  # calm the foliage noise, keep the building edges
    blur = cv2.GaussianBlur(255 - grey, (0, 0), 5)
    dodge = cv2.divide(grey, 255 - blur, scale=256).astype(np.float32)
    dodge = np.clip((dodge - 150) * (255 / 105), 0, 255)  # lift the paper to white, keep the line weight
    lines = np.power(dodge / 255.0, 1.6)  # darken the faint lines (hazy aerial renders) without greying the paper
    lines = 1 - (1 - lines) * 0.86
    return Image.fromarray(np.clip(lines[..., None] * PAPER, 0, 255).astype(np.uint8))


OUT.mkdir(parents=True, exist_ok=True)
for name, file in RENDERS.items():
    target = OUT / f"{name}.webp"
    sketch(ROOT / "public" / "client" / file).save(target, "WEBP", quality=62, method=6)
    print(f"{target.relative_to(ROOT)}  {target.stat().st_size // 1024} KB")

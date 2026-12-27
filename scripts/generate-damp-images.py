"""
Makes the "problem" pictures for the waterproofing page's side panel, in
public/waterproof/problems/*.webp: 520x325 photos, each under 10 KB.

They are crops of the site's own photos (public/misc, public/services). Where a photo
doesn't already show the damage, it is added on top (water stains, salt, algae, damp),
blended into the photo's own texture and light. Replace any file with a real site photo
of the same name whenever you have one.

    python3 -m venv .venv && .venv/bin/pip install pillow numpy scipy
    .venv/bin/python scripts/generate-damp-images.py
"""
import io
import os
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *x: os.path.join(ROOT, "public", *x)
OUT = P("waterproof", "problems")
SIZE = (520, 325)  # 8:5, same shape as the panel
MAX_BYTES = 10 * 1024 - 200


def load(path, box):
    """Crop `box` (left, top, right, bottom in original pixels) and resize to SIZE."""
    im = Image.open(path).convert("RGB").crop(box).resize(SIZE, Image.LANCZOS)
    return np.asarray(im).astype(np.float32) / 255


def noise(shape, scale, seed, octaves=5, stretch=(1, 1)):
    """Smooth fractal noise 0..1. `stretch` = (y, x) makes long streaks."""
    h, w = shape
    r = np.random.default_rng(seed)
    out, amp, tot = np.zeros(shape, np.float32), 1.0, 0.0
    for _ in range(octaves):
        s = max(1.5, scale)
        g = r.random((max(2, int(h / s / stretch[0]) + 2), max(2, int(w / s / stretch[1]) + 2)))
        out += amp * np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
        tot += amp
        amp *= 0.5
        scale /= 2
    out /= tot
    return (out - out.min()) / (np.ptp(out) + 1e-6)


def rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def tint(img, mask, colour, strength=1.0):
    """Multiply-blend a colour in, so the photo's texture and shading stay visible."""
    m = np.clip(mask * strength, 0, 1)[..., None]
    return img * (1 - m) + img * rgb(colour) * m


def over(img, mask, colour, strength=1.0):
    m = np.clip(mask * strength, 0, 1)[..., None]
    return img * (1 - m) + rgb(colour) * m


def wall_mask(img, vmin=0.55, smax=0.22):
    """Light, low-colour pixels: painted wall / plaster."""
    v = img.max(-1)
    s = (img.max(-1) - img.min(-1)) / (v + 1e-6)
    return ndi.gaussian_filter(((v > vmin) & (s < smax)).astype(np.float32), 1.2)


def save(img, name):
    """Save as WebP, lowering quality until it fits under 10 KB."""
    os.makedirs(OUT, exist_ok=True)
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8))
    for q in range(70, 14, -4):
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=q, method=6)
        if buf.tell() <= MAX_BYTES:
            break
    with open(os.path.join(OUT, name + ".webp"), "wb") as f:
        f.write(buf.getvalue())
    print(f"{name + '.webp':22s} {buf.tell() / 1024:4.1f} KB  (quality {q})")


H, W = SIZE[1], SIZE[0]
yy, xx = np.mgrid[0:H, 0:W] / np.array([H, W], np.float32)[:, None, None]


# ---------- pictures ----------
def ceiling_stain():
    # Cornice and upper back wall of the living room photo (right of the arch), walls turned off-white
    img = load(P("services", "interior-painting.webp"), (720, 0, 1440, 450))
    v = img.max(-1)
    s = (img.max(-1) - img.min(-1)) / (v + 1e-6)
    wall = ndi.gaussian_filter(((s > 0.2) & (v > 0.25)).astype(np.float32), 1.5)
    lum = (img * [0.3, 0.59, 0.11]).sum(-1, keepdims=True)
    grey = np.clip(lum / np.median(lum) * rgb("#d3d1cb"), 0, 1)
    img = img * (1 - wall[..., None]) + grey * wall[..., None]
    # Stain hanging down from the ceiling edge: soft core, one faint tide mark, a few mould dots
    n = noise((H, W), 110, 3)
    b = np.clip(1 - np.hypot((xx - 0.45) / 0.42, (yy - 0.02) / 0.55) + (n - 0.5) * 0.55, 0, 1)
    img = tint(img, ndi.gaussian_filter(np.clip(b * 2.5, 0, 1), 4), "#d2ac6a", 0.5)
    img = tint(img, ndi.gaussian_filter(np.clip((b - 0.3) * 2.2, 0, 1), 6), "#8c6534", 0.5)
    ring = np.exp(-((b - 0.04) / 0.03) ** 2) * (b > 0.005)
    img = tint(img, ndi.gaussian_filter(ring, 3), "#6b4c26", 0.16)
    spots = (noise((H, W), 4, 9, 2) > 0.82) * np.clip((b - 0.35) * 3, 0, 1)
    img = tint(img, ndi.gaussian_filter(spots.astype(np.float32), 0.9), "#3b3428", 0.45)
    return img


def peeling_paint():
    # Real wall with lifting paint around the crack in the "work in progress" photo
    img = load(P("misc", "process-surface-preparation.jpg"), (900, 380, 1300, 630))
    return np.asarray(ImageEnhance.Contrast(Image.fromarray((img * 255).astype(np.uint8))).enhance(1.25), np.float32) / 255


def wall_cracks():
    img = load(P("misc", "process-surface-preparation.jpg"), (990, 300, 1344, 521))
    return np.asarray(ImageEnhance.Contrast(Image.fromarray((img * 255).astype(np.uint8))).enhance(1.35), np.float32) / 255


def fungus():
    # Real black mould on the wall in the inspection photo
    return load(P("misc", "process-site-inspection.jpg"), (0, 500, 400, 750))


def wall_damp():
    return load(P("misc", "process-site-inspection.jpg"), (0, 440, 300, 627))


def tile_leak():
    # Damp spreading down a wall from a leak (closer crop of the same wall)
    img = load(P("misc", "process-site-inspection.jpg"), (40, 540, 360, 740))
    return np.asarray(ImageEnhance.Contrast(Image.fromarray((img * 255).astype(np.uint8))).enhance(1.15), np.float32) / 255


def efflorescence():
    img = load(P("misc", "process-site-inspection.jpg"), (30, 450, 370, 662))
    band = np.exp(-((yy - 0.45 - (noise((H, W), 60, 4) - 0.5) * 0.35) / 0.16) ** 2)
    salt = np.clip((noise((H, W), 3, 6, 3) - 0.55) * 4, 0, 1) * band
    img = over(img, ndi.gaussian_filter(salt, 0.6), "#fbfaf6", 0.85)
    img = over(img, ndi.gaussian_filter(band * 0.5, 6), "#f2efe6", 0.35)
    return img


def terrace_ponding():
    # Wet paving with standing water from the rainy house photo
    return load(P("services", "waterproofing-services.webp"), (560, 780, 1240, 1205))


def algae():
    # House exterior: green-black streaks running down below ledges, only on white walls
    img = load(P("services", "exterior-painting.webp"), (560, 250, 1520, 850))
    wm = wall_mask(img, 0.6, 0.18)
    streak = noise((H, W), 26, 41, 4, stretch=(7, 1))
    amount = np.clip((streak - 0.42) * 2.6, 0, 1) * np.clip(0.25 + noise((H, W), 80, 42) * 1.1, 0, 1)
    img = tint(img, amount * wm, "#6f7d55", 0.85)
    img = tint(img, np.clip(amount - 0.55, 0, 1) * 2 * wm, "#3a3f2e", 0.8)
    return img


def rising_damp():
    # Front compound wall: damp band rising from the ground with a salt line
    img = load(P("services", "exterior-painting.webp"), (400, 960, 1000, 1335))
    wm = wall_mask(img, 0.62, 0.15)
    top = 0.52 + (noise((H, W), 50, 51) - 0.5) * 0.22
    wet = np.clip((yy - top) * 7, 0, 1)
    img = tint(img, ndi.gaussian_filter(wet, 4) * wm * (0.75 + noise((H, W), 20, 54) * 0.35), "#8d8170", 0.8)
    edge = np.exp(-((yy - top) / 0.018) ** 2) * wm
    img = tint(img, ndi.gaussian_filter(edge, 2.5), "#6c5d47", 0.25)
    salt = np.clip((noise((H, W), 3, 53, 3) - 0.6) * 4, 0, 1) * np.exp(-((yy - top + 0.03) / 0.04) ** 2) * wm
    img = over(img, salt, "#ffffff", 0.8)
    return img


PICTURES = {
    "ceiling-stain": ceiling_stain,
    "peeling-paint": peeling_paint,
    "efflorescence": efflorescence,
    "fungus": fungus,
    "wall-damp": wall_damp,
    "tile-leak": tile_leak,
    "terrace-ponding": terrace_ponding,
    "wall-cracks": wall_cracks,
    "algae": algae,
    "rising-damp": rising_damp,
}

if __name__ == "__main__":
    for name, draw in PICTURES.items():
        save(draw(), name)

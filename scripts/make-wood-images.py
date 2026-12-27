"""Make the small, web-ready images for /services/wood-solutions into public/wood/.

Usage:  python3 -I scripts/make-wood-images.py <kitchen-frame.jpg> public/services/wood-solutions.webp public/wood

<kitchen-frame.jpg> is a still from the Cloudinary hero video, e.g.
  https://res.cloudinary.com/xy9mbaf8/video/upload/so_2,f_jpg,q_90/woodBackground
Every image is saved as a low-quality WebP so the page stays light. Replace any file in
public/wood/ with a better photo of the same name (and similar shape) at any time.
"""
import math
import os
import random
import sys

from PIL import Image, ImageDraw, ImageFilter

kitchen_path, living_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
K = Image.open(kitchen_path).convert("RGB")
W = Image.open(living_path).convert("RGB")
QUALITY = 52


def save(im: Image.Image, name: str, width: int):
    h = round(im.height * width / im.width)
    im = im.resize((width, h), Image.LANCZOS)
    path = os.path.join(out, name)
    im.save(path, "WEBP", quality=QUALITY, method=6)
    print(f"{name:28s} {im.width}x{im.height}  {os.path.getsize(path) // 1024} KB")


# ---- Photo crops (left, top, right, bottom) --------------------------------------------
save(W.crop((1000, 0, 1700, 1121)), "clear-furniture.webp", 520)
save(K.crop((650, 260, 1150, 1080)), "clear-kitchen.webp", 520)
save(K.crop((40, 180, 560, 1040)), "clear-panelling.webp", 520)
save(W.crop((560, 0, 1260, 1121)), "clear-decor.webp", 520)
save(W.crop((0, 60, 1320, 1121)), "card-guide.webp", 760)
save(K.crop((330, 250, 1470, 1080)), "banner-range.webp", 1100)


# The coloured-finish card pictures are drawn as SVG scenes in scripts/wood-scenes/ (render.sh).


# Helpers for the swatch fan and the grain strip below
def grain_noise(w, h, seed, strength):
    """Soft vertical wood grain as a greyscale image around mid-grey."""
    rnd = random.Random(seed)
    strip = Image.new("L", (w, 1))
    px = strip.load()
    phase = [rnd.uniform(0, 6.28) for _ in range(4)]
    for x in range(w):
        v = 0.0
        for i, f in enumerate((0.013, 0.031, 0.077, 0.19)):
            v += math.sin(x * f + phase[i]) / (i + 1)
        v += rnd.uniform(-0.6, 0.6)
        px[x, 0] = max(0, min(255, int(128 + v * strength)))
    g = strip.resize((w, h))
    g = g.transform((w, h), Image.MESH, [((0, 0, w, h), (6, 0, 0, h, w - 3, h, w, 0))])
    return g.filter(ImageFilter.GaussianBlur(0.8))


def tint(gray, rgb, amount):
    base = Image.new("RGB", gray.size, rgb)
    light = Image.new("RGB", gray.size, tuple(min(255, c + amount) for c in rgb))
    dark = Image.new("RGB", gray.size, tuple(max(0, c - amount) for c in rgb))
    lo = Image.composite(base, dark, gray.point(lambda v: 255 if v >= 128 else v * 2))
    return Image.composite(light, lo, gray.point(lambda v: max(0, (v - 128) * 2)))


# ---- Stain swatch fan ("Wood Tone Palette" card) ------------------------------------------
STAINS = [(236, 214, 178), (222, 190, 140), (205, 160, 104), (184, 128, 74), (160, 98, 52), (132, 76, 40),
          (104, 58, 32), (78, 44, 28), (62, 82, 88), (52, 74, 60), (120, 66, 50)]
fw, fh = 760, 610
fan = Image.new("RGB", (fw, fh), (24, 18, 14))
fan.paste(tint(grain_noise(fw, fh, 11, 10), (30, 22, 17), 8), (0, 0))
pivot = (fw - 150, fh - 60)
for i, rgb in enumerate(STAINS):
    # Draw the swatch standing straight up from the pivot on a full-size layer, then swing it round the pivot
    layer = Image.new("RGBA", (fw, fh), (0, 0, 0, 0))
    card = tint(grain_noise(110, 540, 20 + i, 24), rgb, 18).convert("RGBA")
    m = Image.new("L", card.size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, 109, 539), 16, fill=255)
    card.putalpha(m)
    layer.paste(card, (pivot[0] - 55, pivot[1] - 520), card)
    layer = layer.rotate(62 - i * 8.5, center=pivot, resample=Image.BICUBIC)
    shadow = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    shadow.putalpha(layer.getchannel("A").point(lambda a: a // 3).filter(ImageFilter.GaussianBlur(6)))
    fan.paste(shadow, (5, 5), shadow)
    fan.paste(layer, (0, 0), layer)
d = ImageDraw.Draw(fan)
d.ellipse((pivot[0] - 14, pivot[1] - 14, pivot[0] + 14, pivot[1] + 14), fill=(150, 150, 150), outline=(90, 90, 90), width=3)
save(fan, "card-palette.webp", 760)


# ---- Dark ebony grain for section backgrounds (a thin strip, stretched by CSS) -------------
strip = tint(grain_noise(1400, 6, 99, 40), (52, 26, 14), 26)
strip = strip.resize((1400, 6))
path = os.path.join(out, "grain-dark.webp")
strip.save(path, "WEBP", quality=60)
print(f"{'grain-dark.webp':28s} 1400x6  {os.path.getsize(path)} bytes")

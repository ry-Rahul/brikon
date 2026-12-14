"""
Makes the files for the live wall-colour preview on the brand shade pages
(/colour-catalogue/shadeCard-*/<shade>): the room photo, and a "wall map" saying where
the walls are and how light falls on them. The page repaints the walls in the browser
for any shade (components/shadecard/RoomPreview.tsx), with the same maths as
scripts/generate-colour-rooms.py, whose wall mask this reuses.

Run from the project root:
    python3 -m venv .venv && .venv/bin/pip install pillow numpy scipy
    .venv/bin/python scripts/make-room-wall-map.py

Writes public/rooms/living-room.webp (photo) and public/rooms/living-room-wall.png:
  red   = light/shadow on the wall (0..255 stands for 0..SHADE_MAX), used as colour x shade
  green = how much of the pixel is wall (0..255)
"""
import importlib.util
import os

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("rooms", os.path.join(ROOT, "scripts", "generate-colour-rooms.py"))
rooms = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rooms)  # builds the wall mask (rooms.M) and shading (rooms.shade)

SHADE_MAX = 1.6  # same cap as generate-colour-rooms.py; keep in step with RoomPreview.tsx
CROP = (0, 70, 960, 790)  # same framing as the catalogue room photos (4:3)

out = os.path.join(ROOT, "public", "rooms")
os.makedirs(out, exist_ok=True)

photo = Image.fromarray((rooms.a * 255).round().astype(np.uint8)).crop(CROP)
photo.save(os.path.join(out, "living-room.webp"), "WEBP", quality=86, method=6)

shade = np.clip(rooms.shade[..., 0] / SHADE_MAX, 0, 1)
wall = np.zeros((*shade.shape, 3), np.uint8)
wall[..., 0] = (shade * 255).round()
wall[..., 1] = (rooms.M * 255).round()
Image.fromarray(wall).crop(CROP).save(os.path.join(out, "living-room-wall.png"), optimize=True)
print("Saved public/rooms/living-room.webp and living-room-wall.png", photo.size)

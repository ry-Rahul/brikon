"use client";
import { useEffect, useRef, useState } from "react";

// Made by scripts/make-room-wall-map.py: the room photo, and a wall map
// (red = light/shadow on the wall, green = how much of the pixel is wall).
const PHOTO = "/rooms/living-room.webp";
const WALL_MAP = "/rooms/living-room-wall.png";
const SHADE_MAX = 1.6; // keep in step with the script

// sRGB <-> linear light, so colour x shadow looks like real paint under light
const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const LUT_SIZE = 4096;
const TO_SRGB = Uint8ClampedArray.from({ length: LUT_SIZE }, (_, i) => {
  const c = i / (LUT_SIZE - 1);
  return 255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
});

type Layers = { photo: ImageData; wall: ImageData };

function loadLayers(): Promise<Layers> {
  const read = (src: string) =>
    new Promise<ImageData>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext("2d", { willReadFrequently: true })!;
        ctx.drawImage(img, 0, 0);
        resolve(ctx.getImageData(0, 0, c.width, c.height));
      };
      img.onerror = reject;
      img.src = src;
    });
  return Promise.all([read(PHOTO), read(WALL_MAP)]).then(([photo, wall]) => ({ photo, wall }));
}
// Loaded once and shared, so switching shades only repaints
let layers: Promise<Layers> | null = null;

/** A living-room photo with its walls painted in `hex`, keeping the room's light and shadow. */
export default function RoomPreview({ hex, label }: { hex: string; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    layers ??= loadLayers();
    layers.then(({ photo, wall }) => {
      const el = canvas.current;
      if (!live || !el) return;
      el.width = photo.width;
      el.height = photo.height;
      const n = parseInt(hex.slice(1), 16);
      const paint = [toLinear((n >> 16) / 255), toLinear(((n >> 8) & 255) / 255), toLinear((n & 255) / 255)];
      const out = new ImageData(photo.width, photo.height);
      const p = photo.data, w = wall.data, o = out.data;
      for (let i = 0; i < p.length; i += 4) {
        const m = w[i + 1] / 255; // how much of this pixel is wall
        const shade = (w[i] / 255) * SHADE_MAX;
        for (let c = 0; c < 3; c++) {
          const painted = TO_SRGB[Math.round(Math.min(paint[c] * shade, 1) * (LUT_SIZE - 1))];
          o[i + c] = p[i + c] * (1 - m) + painted * m;
        }
        o[i + 3] = 255;
      }
      el.getContext("2d")!.putImageData(out, 0, 0);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, [hex]);

  return (
    <div className="relative h-full w-full" style={{ background: hex }}>
      <canvas ref={canvas} role="img" aria-label={label} className={`block h-full w-full object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}

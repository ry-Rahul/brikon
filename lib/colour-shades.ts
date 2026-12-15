// All catalogue shades (from lib/colours.json, built by scripts/extract-all-colours.py).
// Server-side only (import it from server components): pages pass just the shades they show to the browser.
import data from "./colours.json";
import { FAMILIES, toneOf, type Room, type Shade, type Temp, type Tone } from "./colours";

type Row = [name: string, code: string, hex: string];

function hsl(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s };
}

/** Warm (reds to yellows, pinks), cool (greens to violets) or neutral (very soft colours). */
function tempOf(hex: string): Temp {
  const { h, s } = hsl(hex);
  if (s < 0.1) return "Neutral";
  return h < 75 || h >= 290 ? "Warm" : "Cool";
}

/** Suggested rooms, from how light and how strong the colour is. */
function roomsOf(tone: Tone, temp: Temp, s: number): Room[] {
  const rooms: Room[] = ["Living Room"];
  if (tone !== "Dark" || s < 0.5) rooms.push("Bedroom");
  if (tone === "Light" || (tone === "Mid" && temp === "Warm")) rooms.push("Kitchen");
  if (tone !== "Dark" && s > 0.3) rooms.push("Kids Room");
  if (tone === "Light") rooms.push("Bathroom");
  if (s < (tone === "Dark" ? 0.25 : 0.35)) rooms.push("Exterior");
  return rooms;
}

const byFamily = new Map<string, Shade[]>(
  FAMILIES.map((f) => [
    f.slug,
    ((data as unknown as Record<string, Row[]>)[f.slug] ?? []).map(([name, code, hex]) => {
      const tone = toneOf(hex);
      const temp = tempOf(hex);
      return { name, code, hex, tone, temp, rooms: roomsOf(tone, temp, hsl(hex).s), family: f.slug };
    }),
  ])
);

export const shadesOf = (slug: string): Shade[] => byFamily.get(slug) ?? [];
export const ALL_SHADES: Shade[] = FAMILIES.flatMap((f) => shadesOf(f.slug));

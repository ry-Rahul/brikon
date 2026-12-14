"""Extract a brand's shades from a saved aapkapainter shade-card page.

Usage: python3 -I scripts/extract-shade-card.py <saved.html> <out.json> <brand-slug>
e.g.   python3 -I scripts/extract-shade-card.py nerolac.txt lib/shade-cards/nerolac-paints.json nerolac-paints
"""
import re, json, sys, html
src = open(sys.argv[1], encoding="utf-8").read()
B = re.escape(sys.argv[3] if len(sys.argv) > 3 else "asian-paints")
# Category swatches from the top carousel (first occurrence of each slug)
cats = {}
for m in re.finditer(r'href="https://aapkapainter\.com/shade-card/' + B + r'/([a-z-]+)"[^>]*data-hex_code="(#[0-9A-Fa-f]{6})"[^>]*data-name="([^"]+)"', src):
    cats.setdefault(m.group(1), (m.group(3), m.group(2).upper()))
tok = re.compile(
    r'class="category-heading"[^>]*>\s*([^<]+?)\s*</h2>'
    r'|<a href="https://aapkapainter\.com/shade-card/' + B + r'/([a-z0-9-]+)/[^"]*"\s*data-hex_code="(#[0-9A-Fa-f]{6})"\s*data-name="([^"]*)"[^>]*>.*?<p>[^<]*</p>\s*<p>([^<]*)</p>', re.S)
fams, cur, seen = [], None, set()
for m in tok.finditer(src):
    if m.group(1):
        cur = {"name": html.unescape(m.group(1).strip()), "shades": []}
        fams.append(cur)
    else:
        slug, hx, name, code = m.group(2), m.group(3).upper(), html.unescape(m.group(4).strip()), m.group(5).strip()
        if cur.get("slug") is None: cur["slug"] = slug
        key = (slug, name, code)
        if key in seen: continue
        seen.add(key)
        cur["shades"].append({"name": name, "code": code, "hex": hx})
fams = [f for f in fams if f["shades"]]
for f in fams:
    f["hex"] = cats.get(f["slug"], (None, f["shades"][len(f["shades"]) // 2]["hex"]))[1]
order = list(cats)
fams.sort(key=lambda f: order.index(f["slug"]) if f["slug"] in order else 99)
out = [{"slug": f["slug"], "name": f["name"], "hex": f["hex"], "shades": f["shades"]} for f in fams]
json.dump(out, open(sys.argv[2], "w"), separators=(",", ":"))
for f in out: print(f["slug"], f["name"], f["hex"], len(f["shades"]))
print("total", sum(len(f["shades"]) for f in out))

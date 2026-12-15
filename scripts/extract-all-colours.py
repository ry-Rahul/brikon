"""Build lib/colours.json from a saved colour catalogue listing (allcolors.txt).

Usage: python3 -I scripts/extract-all-colours.py allcolors.txt lib/colours.json
Output: {"<family-slug>": [[name, code, hex], ...], ...} in the listing's order.
"""
import html
import json
import re
import sys

src, out = sys.argv[1], sys.argv[2]
text = open(src, encoding="utf-8").read()
rows = re.findall(
    r'colour-catalogue/([a-z-]+)/[^"]+\.html" aria-label="([^"]*?), colour code ([^"]*)"[^>]*>'
    r'<span class="catalogue-listing-swatch" style="background-color: (#[0-9A-Fa-f]{6})"',
    text,
)
families: dict[str, list] = {}
for slug, name, code, hex_ in rows:
    name = html.unescape(name).strip()
    name = re.sub(r"([’'])S\b", r"\1s", name)  # "Queen’S" -> "Queen’s"
    families.setdefault(slug, []).append([name, code.strip(), hex_.lower()])

with open(out, "w", encoding="utf-8") as f:
    json.dump(families, f, ensure_ascii=False, separators=(",", ":"))
print(f"{len(rows)} colours in {len(families)} families -> {out}")
for k, v in families.items():
    print(f"  {k}: {len(v)}")

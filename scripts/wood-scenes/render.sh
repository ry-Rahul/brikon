#!/bin/sh
# Render each scene SVG in headless Chrome, then save it as a small WebP in public/wood/.
# Usage: sh scripts/wood-scenes/render.sh <python-with-PIL> <tmp-dir>
PY=$1; TMP=$2; DIR=$(cd "$(dirname "$0")" && pwd); OUT="$DIR/../../public/wood"
for f in "$DIR"/*.svg; do
  n=$(basename "$f" .svg)
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$TMP/chrome-svg" --window-size=520,880 --force-device-scale-factor=1 \
    --screenshot="$TMP/$n.png" "file://$f" 2>/dev/null
  "$PY" -I -c "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').crop((0,0,520,880)).save(sys.argv[2],'WEBP',quality=72,method=6)" "$TMP/$n.png" "$OUT/coloured-$n.webp"
  echo "coloured-$n.webp $(($(stat -f%z "$OUT/coloured-$n.webp")/1024)) KB"
done

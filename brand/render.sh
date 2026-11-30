#!/bin/sh
# Renders the brand images at 2x with a headless Edge or Chrome. Run from the repo root: sh brand/render.sh
set -eu

ROOT=$(cd "$(dirname "$0")/.." && pwd)
if [ -z "${BROWSER:-}" ]; then
  for b in "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
           "/c/Program Files/Microsoft/Edge/Application/msedge.exe" \
           "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
           google-chrome chromium msedge; do
    if [ -x "$b" ] || command -v "$b" >/dev/null 2>&1; then BROWSER=$b; break; fi
  done
fi
[ -n "${BROWSER:-}" ] || { echo "No Edge or Chrome found: set BROWSER=/path/to/browser" >&2; exit 1; }

# file:// URL of the brand folder (Git Bash paths become C:/...)
BASE="file:///$(cd "$ROOT/brand" && pwd -W 2>/dev/null || pwd)"
BASE=${BASE%/}
BASE=$(printf %s "$BASE" | sed 's#^file:////#file:///#')

shoot() { # page+query, width, height, output
  "$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
    --window-size="$2,$3" --virtual-time-budget=4000 --screenshot="$4" "$BASE/$1" 2>/dev/null
  echo "$4"
}

shoot "linkedin.html"                    1584 396 "$ROOT/brand/linkedin-banner.png"
shoot "github.html"                      1280 360 "$ROOT/brand/github-banner.png"
shoot "banner.html?maxw=700px&h1=56px&lead=17px" 1200 630 "$ROOT/og.png"
echo "Now rebuild og.jpg from og.png (1200x630, at most 300 KB) and run: python scripts/check_site.py"

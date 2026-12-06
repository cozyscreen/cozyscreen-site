#!/bin/bash
# Renders the placeholder screens in _mockups/ to PNGs with headless Chrome,
# then converts them into images/screens/ with _tools/screens.py.
# Usage: _tools/render-mockups.sh [screen ...]   (default: all screens)
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="${OUT:-$(mktemp -d)}"
SCREENS=("$@")
[ ${#SCREENS[@]} -eq 0 ] && SCREENS=(who-is-watching home channels channel-library favorites search voice-search add-channels profiles filters parent-settings pin)
for s in "${SCREENS[@]}"; do
  for o in portrait landscape; do
    if [ $o = portrait ]; then size=1032,1376; else size=1376,1032; fi
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --allow-file-access-from-files --virtual-time-budget=3000 --window-size=$size \
      --screenshot="$OUT/$s-$o.png" "file://$PWD/_mockups/mock.html?screen=$s" >/dev/null 2>&1
    echo "rendered $s-$o"
  done
done
python3 _tools/screens.py "$OUT"

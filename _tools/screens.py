#!/usr/bin/env python3
"""Turn iPad screenshots (PNG or JPEG) into the website's images.

Usage:  python3 _tools/screens.py FOLDER
FOLDER holds files named like  home-portrait.png  or  home-landscape.png
(see README.md for the list). Any size works as long as the shape is an iPad's
(3:4 portrait or 4:3 landscape). For each file this writes, in images/screens/:
  NAME-ORIENTATION.webp      1032 x 1376 (portrait) or 1376 x 1032 (landscape)
  NAME-ORIENTATION-sm.webp   half that size, for phones
Needs Pillow:  python3 -m pip install --user pillow
"""
import sys, pathlib
from PIL import Image

SIZES = {"portrait": (1032, 1376), "landscape": (1376, 1032)}
root = pathlib.Path(__file__).resolve().parent.parent
dest = root / "images" / "screens"
dest.mkdir(parents=True, exist_ok=True)

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
files = sorted([p for p in src.iterdir() if p.suffix.lower() in (".png", ".jpg", ".jpeg")])
if not files:
    sys.exit(f"No PNG or JPEG files in {src}")
for p in files:
    orient = "landscape" if p.stem.endswith("-landscape") else "portrait" if p.stem.endswith("-portrait") else None
    if not orient:
        print(f"skip {p.name}: name must end in -portrait or -landscape"); continue
    w, h = SIZES[orient]
    im = Image.open(p).convert("RGB")
    # Fill the frame (crop a few pixels if the shape is slightly different).
    scale = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    left, top = (im.width - w) // 2, (im.height - h) // 2
    im = im.crop((left, top, left + w, top + h))
    im.save(dest / f"{p.stem}.webp", quality=84, method=6)
    im.resize((w // 2, h // 2), Image.LANCZOS).save(dest / f"{p.stem}-sm.webp", quality=82, method=6)
    print(f"wrote images/screens/{p.stem}.webp and {p.stem}-sm.webp")

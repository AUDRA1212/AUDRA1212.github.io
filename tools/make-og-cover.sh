#!/usr/bin/env bash
# ──────────────────────────────────────────────────────────────
# Bikin ulang assets/img/og-cover.jpg — kartu 1200x630 yang muncul
# saat link situs dikirim lewat WhatsApp, LinkedIn, atau Telegram.
#
# Pakai:
#   bash tools/make-og-cover.sh
#
# Jalankan setiap kali assets/img/profile.jpg diganti, kalau tidak
# kartu preview masih memakai foto yang lama.
#
# Butuh: ImageMagick (magick) + python dengan fontTools & brotli.
#   python -m pip install fonttools brotli
#
# Fontnya diambil dari assets/fonts/*.woff2 yang dipakai situs, lalu
# diubah jadi TTF sementara supaya kartunya memakai tipografi yang
# sama persis dengan halamannya — bukan font pengganti.
# ──────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")/.."

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

python - "$TMP" <<'PY'
import sys, os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

out = sys.argv[1]
for name, path in (("archivo", "assets/fonts/archivo-latin-var.woff2"),
                   ("chivomono", "assets/fonts/chivomono-latin-var.woff2")):
    axes = {a.axisTag: (a.minValue, a.defaultValue, a.maxValue)
            for a in TTFont(path)["fvar"].axes}
    for wght in (400, 700):
        f = TTFont(path)
        lo, _, hi = axes["wght"]
        loc = {t: v[1] for t, v in axes.items()}
        loc["wght"] = max(lo, min(hi, wght))
        f = instancer.instantiateVariableFont(f, loc)
        f.flavor = None
        f.save(os.path.join(out, f"{name}-{wght}.ttf"))
PY

# Panel foto: 4:5 potret, dipotong dari atas supaya wajah tidak terbuang.
magick assets/img/profile.jpg -resize 400x500^ -gravity north \
       -extent 400x500 "$TMP/panel.png"

magick -size 1200x630 xc:"#e3e7e4" \
  -fill none -stroke "#c8cfca" -strokewidth 1 -draw "rectangle 28,28 1171,601" \
  -stroke none \
  -font "$TMP/chivomono-400.ttf" -fill "#6b7570" -pointsize 18 -kerning 3 \
    -annotate +64+96 "PORTFOLIO · CV" \
  -kerning 0 \
  -font "$TMP/archivo-700.ttf" -fill "#141a17" -pointsize 70 \
    -annotate +64+190 "VAULENS" -annotate +64+266 "AUDRA" -annotate +64+342 "PULYARA" \
  -fill "#2039c4" -draw "rectangle 64,378 176,382" \
  -font "$TMP/archivo-700.ttf" -fill "#141a17" -pointsize 33 \
    -annotate +64+436 "Frontend developer." \
  -font "$TMP/archivo-400.ttf" -fill "#4a544e" -pointsize 21 \
    -annotate +64+474 "Next.js · React · TypeScript · Laravel · MySQL" \
  -font "$TMP/chivomono-400.ttf" -fill "#6b7570" -pointsize 20 -kerning 1 \
    -annotate +64+556 "audra1212.github.io" \
  "$TMP/canvas.png"

magick "$TMP/canvas.png" \
  \( "$TMP/panel.png" -bordercolor "#c8cfca" -border 1 \) \
  -geometry +736+64 -composite -quality 88 -strip assets/img/og-cover.jpg

magick identify assets/img/og-cover.jpg
echo "Selesai. Push, lalu segarkan cache lewat linkedin.com/post-inspector."

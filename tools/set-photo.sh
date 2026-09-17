#!/usr/bin/env bash
# ──────────────────────────────────────────────────────────────
# Ganti foto profil di hero.
#
# Pakai:
#   bash tools/set-photo.sh "C:/Users/acer/Downloads/foto-saya.jpg"
#
# Foto akan otomatis dipotong 4:5 (potret), diperkecil, dan
# disimpan sebagai assets/img/profile.jpg — nama file yang sudah
# dipakai index.html, jadi tidak ada yang perlu diedit lagi.
# ──────────────────────────────────────────────────────────────
set -euo pipefail

SRC="${1:-}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/assets/img/profile.jpg"

if [ -z "$SRC" ]; then
  echo "Error: masukkan path foto."
  echo "Contoh: bash tools/set-photo.sh \"C:/Users/acer/Downloads/foto.jpg\""
  exit 1
fi

if [ ! -f "$SRC" ]; then
  echo "Error: file tidak ditemukan → $SRC"
  exit 1
fi

if ! command -v magick >/dev/null 2>&1; then
  echo "Error: ImageMagick (magick) tidak ditemukan di PATH."
  echo "Alternatif: potong manual jadi rasio 4:5 lalu timpa $DEST"
  exit 1
fi

# gravity north = fokus ke bagian atas foto supaya wajah tidak terpotong
magick "$SRC" \
  -auto-orient \
  -resize "1100x1375^" \
  -gravity north \
  -extent 1100x1375 \
  -quality 86 -strip \
  "$DEST"

echo "✓ Foto profil diperbarui → assets/img/profile.jpg"
magick identify "$DEST"

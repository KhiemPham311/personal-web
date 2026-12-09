#!/usr/bin/env bash
# Downloads the site photos listed in scripts/images.json into public/images,
# resizes them to max 2000 px and compresses them. Skips files that already exist.
# Needs: curl, jq, ImageMagick (all preinstalled on GitHub's ubuntu runners).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/images

jq -r 'to_entries[] | "\(.key)\t\(.value)"' scripts/images.json | while IFS=$'\t' read -r name url; do
  out="public/images/$name"
  if [[ -f "$out" ]]; then
    echo "skip  $name (already there)"
    continue
  fi
  echo "fetch $name"
  curl -fsSL "$url" -o "$out.tmp"
  convert "$out.tmp" -auto-orient -resize '2000x2000>' -strip -interlace Plane -quality 82 "$out"
  rm "$out.tmp"
done
echo "Done."

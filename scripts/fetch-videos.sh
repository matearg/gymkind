#!/usr/bin/env bash
# Downloads the chosen wger clips (CC BY-SA 4.0) and saves small silent copies with a first-frame image.
# Each line: name, wger file, and optionally a compression level (default 28).
set -euo pipefail
cd "$(dirname "$0")/../public/videos"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

fetch() {
  local slug=$1 url="https://wger.de/media/exercise-video/$2" tmp=$3 crf=${4:-28}
  if [[ -f $slug.mp4 && -f $slug.jpg ]]; then return; fi
  curl -sfL --retry 2 -o "$tmp/$slug.src" "$url"
  ffmpeg -v error -y -i "$tmp/$slug.src" -an -vf "scale='min(720,iw)':-2" \
    -c:v libx264 -crf "$crf" -pix_fmt yuv420p -movflags +faststart -threads 2 "$tmp/$slug.mp4"
  ffmpeg -v error -y -i "$tmp/$slug.mp4" -frames:v 1 -q:v 4 "$tmp/$slug.jpg"
  mv "$tmp/$slug.mp4" "$tmp/$slug.jpg" .
}
export -f fetch

xargs -P4 -L1 bash -euo pipefail -c 'fetch "$1" "$2" "$0" "${3:-}"' "$tmp" <<'CLIPS'
prensa-piernas 371/ead7ed04-41e9-46f2-86c4-72694229ba72.mp4
zancada 205/93b5f6bd-bddc-4a47-9a7c-f1be45c52b1c.mp4
peso-muerto-rumano 507/d665fe2c-ffc7-4479-af26-39a579593fa2.mp4
curl-piernas 365/38db5fc0-9bbc-4747-bb97-aed6d9d9e999.mp4 31
abductores 1748/a98aa4e6-59be-44f0-83a6-f389e7395d8a.mp4
talones-pie 622/1eb8afcb-4c81-49d1-87be-bccec261473e.mp4
talones-sentado 590/aced4d22-1d08-49a0-90e8-09b2c07b7f00.mp4
pecho-mancuernas 75/80b9ff28-2c65-4c3d-8dfd-ed573ed60d2c.MP4
remo-polea 1117/164a6d0d-dacf-44f3-81f1-8e74a35b0300.mp4
remo-mancuerna 81/e77555c7-8165-44c9-904d-2007471d8232.mp4 31
hombros-mancuernas 567/73530bff-ee9d-4334-b62a-c91ba8357f0e.mp4
hombros-maquina 543/73d2d156-0e3d-4a2b-8849-a3365863e83a.mp4
biceps-mancuernas 92/4b2bd6aa-6104-48c1-a7db-4a333dc2aff0.mp4
biceps-polea 95/8294680f-3e56-4947-af14-9d66645dd8e2.MP4
triceps-polea 1900/007caf9d-6be0-4e9e-8b72-577a666d23e5.MP4
triceps-mancuerna 211/12fa59a1-5578-4b5c-bb23-f71bc98afa09.MP4
CLIPS

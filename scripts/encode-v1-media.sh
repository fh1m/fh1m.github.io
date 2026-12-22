#!/usr/bin/env bash
# Cut the web clips in public/media/v1 from the original footage. Usage: encode-v1-media.sh <folder with the pool masters>
# Provenance for every output is in public/media/CREDITS.md.
set -euo pipefail
V=${1:?folder holding the pool masters}; O=public/media/v1; mkdir -p "$O"
enc() { local crf=$1 out=$2; shift 2; ffmpeg -v error -y "$@" -an -c:v libx264 -preset slow -pix_fmt yuv420p -movflags +faststart -crf "$crf" "$O/$out"; }
# Shot from directly above, so a quarter turn changes nothing about what it shows.
enc 29 release-wide.mp4 -t 8.3 -i "$V/SAUVC_top_view_synced_final.mp4" -vf "transpose=2,hqdn3d=3:2:6:6,scale=1600:-2,fps=30"
enc 29 release-tall.mp4 -t 8.3 -i "$V/SAUVC_top_view_synced_final.mp4" -vf "hqdn3d=3:2:6:6,scale=720:-2,fps=30"
enc 27 boring.mp4 -ss 5 -t 8 -i "$V/SAUVC_AUV_video_final_H264.mp4" -vf "scale=1600:-2,fps=30"
enc 27 engine.mp4 -ss 1 -t 7 -i public/media/archive/engine-test.mp4
enc 28 floor.mp4 -ss 4 -t 12 -i public/media/archive/reference-pool.mp4
for n in boring engine floor; do ffmpeg -v error -y -ss 1 -i "$O/$n.mp4" -frames:v 1 -c:v libwebp -quality 78 "$O/$n.webp"; done

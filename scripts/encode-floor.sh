#!/usr/bin/env bash
# Cut the pool-floor clip for the frozen-camera instrument from the archived recording, at its own 640x480.
set -euo pipefail
O=public/media/v1
ffmpeg -v error -y -ss 4 -t 12 -i public/media/archive/reference-pool.mp4 -an -c:v libx264 -preset slow -pix_fmt yuv420p -movflags +faststart -crf 28 "$O/floor.mp4"
ffmpeg -v error -y -ss 1 -i "$O/floor.mp4" -frames:v 1 -c:v libwebp -quality 78 "$O/floor.webp"

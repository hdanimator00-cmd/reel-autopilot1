#!/usr/bin/env bash
# Render voiced toy reels on the GPU, 3 at a time (4 pages each), into media/toyreel-<id>/:  bash tools/toy_batch/render3.sh <id>...
export PYTHONIOENCODING=utf-8 REEL_GPU=1
one() {
  i=$1; s=$(date +%s); rm -f "out/$i/$i.mp4"
  if python tools/toy3d_make.py "$i" > "out/$i/render.log" 2>&1; then
    mkdir -p "media/toyreel-$i" && cp "out/$i/$i.mp4" "out/$i/cover.jpg" "out/$i/caption.txt" "media/toyreel-$i/" && echo "MEDIA $i $(( $(date +%s)-s ))s"
  else echo "FAILED $i"; grep -v '^ ' "out/$i/render.log" | tail -5 | cut -c1-300; fi
}
export -f one
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'one {}'

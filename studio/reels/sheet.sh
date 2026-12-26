#!/bin/bash
# ./sheet.sh NAME : ten pictures of a reel side by side, in /tmp/NAME.sheet.jpg
cd "$(dirname "$0")"; L=$(python3 -c "import json;print(json.load(open('scripts/$1.time.json'))['seconds'])"); T=$(python3 -c "print(*[round($L*x,2) for x in (0,.09,.2,.31,.42,.53,.64,.74,.83,.95)])"); node draw.mjs $1 stills $T || exit 1; A=""; for t in $T; do [ -e /tmp/st_$t.jpg ] || t=${t%.0}; A="$A -i /tmp/st_$t.jpg"; done; ffmpeg -loglevel error -y $A -filter_complex "hstack=10,scale=2400:-1" /tmp/$1.sheet.jpg

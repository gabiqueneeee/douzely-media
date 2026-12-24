set -e
# join.sh SLUG : pieces + sound -> film for the web (m/films/SLUG.mp4) and a sharper copy (films-hd/SLUG.mp4)
cd /home/claude/biz/films/$1; ls /tmp/in/$1/*.mp4 | sort | sed "s/.*/file '&'/" > /tmp/$1.txt; n=$(python3 -c "import json;print(len(json.load(open('jobs.json'))['jobs']))"); [ "$(wc -l < /tmp/$1.txt)" = "$n" ] || { echo "$1: only $(wc -l < /tmp/$1.txt) of $n pieces"; exit 1; }
ffmpeg -y -loglevel error -f concat -safe 0 -i /tmp/$1.txt -i mix.flac -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart /tmp/$1.full.mp4
O=$2; mkdir -p $O/m/films; ffmpeg -y -loglevel error -i /tmp/$1.full.mp4 -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart $O/m/films/$1.mp4
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/$1.full.mp4); ffmpeg -y -loglevel error -ss $(python3 -c "print($d-1.2)") -i /tmp/$1.full.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 4 $O/m/films/$1.jpg; ls -la $O/m/films/$1.*

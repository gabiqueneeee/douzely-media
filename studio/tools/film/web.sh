# web.sh slug "Name": phone-size copy + poster, into the media storage
cd /home/claude/biz/films/$1; ffmpeg -y -loglevel error -i "$2 film v2.mp4" -c:v libx264 -vf hqdn3d=1.5:1.5:4:4 -crf 27 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$2 film.mp4"
mkdir -p /home/claude/douzely-media/m/films; cp "$2 film.mp4" /home/claude/douzely-media/m/films/$1.mp4
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$2 film.mp4"); ffmpeg -y -loglevel error -ss $(python3 -c "print($d-1.2)") -i "$2 film v2.mp4" -frames:v 1 -vf scale=1280:-2 -q:v 4 /home/claude/douzely-media/m/films/$1.jpg; ls -la "$2 film.mp4" /home/claude/douzely-media/m/films

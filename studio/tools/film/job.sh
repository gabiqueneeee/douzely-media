set -e
# job.sh "slug:from:to slug:from:to"
for j in $1; do IFS=: read s a b <<< "$j"; python3 /home/claude/biz/tools/film/compose.py $s $a $b; mkdir -p /tmp/out/$s; cp /home/claude/biz/films/$s/seg/*.mp4 /tmp/out/$s/; done

# draws the clear films one after the other; waits until a film's 3D pictures exist
cd /home/claude/biz/films
while pgrep -f "cut2.py flatquote film" >/dev/null; do sleep 5; done
for s in "$@"; do
 while ! python3 /home/claude/biz/tools/film/ready.py $s; do sleep 60; done
 echo "$(date +%H:%M) start $s"; (cd $s && python3 ../../tools/film/cut2.py $s film > /tmp/film_$s.log 2>&1); echo "$(date +%H:%M) end $s $(tail -1 /tmp/film_$s.log | cut -c1-120)"
done

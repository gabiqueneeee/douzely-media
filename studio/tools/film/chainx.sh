# every clear film, one after the other, as soon as its pictures exist
cd /home/claude/biz/films
while :; do left=0
 for s in hamperdesk squadbook secondorder flatquote opendaykit mendmyapp biendit fivedaysite bestbits lightershop visitornotes tricard; do
  [ -f $s/cut2.json ] || continue; [ -f $s/CLEAR_DONE ] && [ $s/CLEAR_DONE -nt $s/cut2.json ] && continue
  left=1; python3 /home/claude/biz/tools/film/ready.py $s >/dev/null 2>&1 || continue
  echo "$(date +%H:%M) start $s"; (cd $s && python3 ../../tools/film/cut2.py $s film > /tmp/film_$s.log 2>&1 && date > CLEAR_DONE); echo "$(date +%H:%M) end $s $(tail -1 /tmp/film_$s.log | cut -c1-120)"; break
 done; [ $left = 0 ] && exit; sleep 10
done

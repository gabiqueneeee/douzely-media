# starts whatever is not running: safe to call at any time
cd /home/claude/biz/tools/film
pgrep -f "^python3 .*render_queue.py" >/dev/null || (setsid nohup nice -n 8 python3 render_queue.py 60000 >> /tmp/queue.log 2>&1 < /dev/null &)
pgrep -f "bash chainx.sh" >/dev/null || (setsid nohup bash chainx.sh >> /tmp/chain.log 2>&1 < /dev/null &)

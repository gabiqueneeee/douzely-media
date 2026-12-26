# ready.sh SLUG.. : films that arrived go on their site, on the homepage, and to /home/claude/biz/out for the owner
cd /home/claude/douzely-media; mkdir -p /home/claude/biz/out
for s in "$@"; do [ $s = flatquote ] && cp m/films/flatquote.mp4 m/films/flatquote-2.mp4 && cp m/films/flatquote.jpg m/films/flatquote-2.jpg
 case $s in pardon|pardon_en|choirbird) ;; *) python3 /home/claude/biz/tools/film/addfilm.py $s; git add sites/$s;; esac; done
(cd /home/claude/biz/hero && python3 build.py /m/ && cp site/out/index.html /home/claude/douzely-media/home.html); git add home.html m/films
G="git -c user.name=douzely -c user.email=douzely@users.noreply.github.com"; $G commit -qm "Films on the sites: $*"; for i in 1 2 3; do $G pull -q >/dev/null 2>&1; git push -q && break; sleep 4; done; git log --oneline | head -1

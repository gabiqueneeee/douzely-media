# demande une relève partielle à GitHub puis récupère les images
cd /home/claude/rendus
git fetch -q origin vita-part 2>/dev/null; O=$(git rev-parse origin/vita-part 2>/dev/null)
if [ "$1" != "-n" ]; then date > ph/CUEILLE; git add ph/CUEILLE; git commit -qm "Vita : relève partielle"; git push -q origin vita-rendus 2>&1 | tail -1; for i in $(seq 1 ${2:-40}); do sleep 12; git fetch -q origin vita-part; [ "$(git rev-parse origin/vita-part)" != "$O" ] && break; done; fi
rm -rf /tmp/vf/i; mkdir -p /tmp/vf/i; git archive origin/vita-part vz | tar -x -C /tmp/vf/i --strip-components=1; ls /tmp/vf/i/*.json | xargs -n1 basename | tr '\n' ' '; du -sh /tmp/vf/i

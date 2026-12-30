# ap.sh bloc nom x,y,z cap site [angle] : aperçu rapide
cd /root/ph/a2; L=${3}; python3 appart.py bloc=$1 vues="$2:$3:${6:-90},.62,$4,$5" w=${W:-800} spp=${SPP:-20} > /tmp/l_$2.log 2>&1; grep -v Deprec /tmp/l_$2.log | grep "Error\|File\|RENDU\|scène\|RATÉ" | tail -5; python3 vue.py /tmp/r_$2.exr /tmp/v_$2.png 2>&1 | tail -1

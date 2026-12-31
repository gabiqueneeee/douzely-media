# récupère les images finies sur GitHub, une archive par point de vue
D=/tmp/vf; mkdir -p $D/z $D/i; cd $D
gh api "repos/gabiqueneeee/douzely-media/actions/runs/${1:-52737490540}/artifacts?per_page=100" -q '.artifacts[]|.name+" "+(.id|tostring)' > liste
while read n id; do [ -f z/$n.ok ] && continue; gh api repos/gabiqueneeee/douzely-media/actions/artifacts/$id/zip > z/$n.zip 2>/dev/null && unzip -oq z/$n.zip -d i && touch z/$n.ok && rm z/$n.zip; done < liste
ls z/*.ok | wc -l

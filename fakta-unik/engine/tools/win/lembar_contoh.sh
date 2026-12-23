# lembar_contoh.sh <episode> <nama> t1,t2,... [lebar]: render still paralel lalu gabung jadi satu lembar (episodes/<episode>/stills/<nama>.jpg), sekaligus mencetak error halaman.
# Contoh dari folder mana saja (Git Bash): bash fakta-unik/engine/tools/win/lembar_contoh.sh kretek-jari a 0,1.5,3.2
W="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"; export NODE_PATH="$W/node_modules"; R="$W/render_win.js"
cd "$W/../../../../episodes/$1" || exit 1
IFS=',' read -ra T <<< "$3"; n=${#T[@]}; h=$(( (n+1)/2 ))
a=$(IFS=,; echo "${T[*]:0:$h}"); b=$(IFS=,; echo "${T[*]:$h}")
node "$R" stills $a > stills_$2_a.log 2>&1 & if [ -n "$b" ]; then node "$R" stills $b > stills_$2_b.log 2>&1 & fi; wait
grep -hv "^stills" stills_$2_a.log stills_$2_b.log 2>/dev/null | sort | uniq -c | head -12; rm -f stills_$2_a.log stills_$2_b.log
c=5; [ $n -lt 5 ] && c=$n; r=$(( (n+c-1)/c )); W=${4:-360}
F=(); for t in "${T[@]}"; do F+=("stills/s_$(LC_ALL=C printf '%.2f' $t).jpg"); done
cat "${F[@]}" | ffmpeg -y -v error -f image2pipe -c:v mjpeg -i - -vf "scale=$W:-1,tile=${c}x${r}" -frames:v 1 -q:v 3 stills/$2.jpg && echo "lembar stills/$2.jpg ($n)"

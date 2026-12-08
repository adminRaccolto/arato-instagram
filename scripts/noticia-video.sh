#!/usr/bin/env bash
# Vídeo curto da notícia do dia (TikTok + Reels) a partir do JSON do Story, com trilha sintética.
# Uso: bash scripts/noticia-video.sh stories/AAAA-MM-DD-slug.json  → videos/noticias/AAAA-MM-DD-slug-som.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
json="$1"; nome="$(basename "$json" .json)"
grep -q "\"visual\"" "$json" && node scripts/render-capa.js "$json" >/dev/null
node scripts/render-video.js "$json" >/dev/null
v="videos/noticias/$nome.mp4"
durs="$(cat "videos/noticias/$nome.cortes.txt")"
total="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")"
cortes="$(python3 -c "import itertools,sys;d=[float(x) for x in sys.argv[1].split(',')];print(','.join(f'{x:.2f}' for x in list(itertools.accumulate(d))[:-1]))" "$durs")"
python3 scripts/trilha-sintetica.py "videos/noticias/$nome.wav" "$total" "$cortes" >/dev/null
ffmpeg -y -loglevel error -i "$v" -i "videos/noticias/$nome.wav" -map 0:v -map 1:a -c:v copy \
  -af "loudnorm=I=-16:TP=-1.5" -c:a aac -b:a 160k -shortest -movflags +faststart "videos/noticias/$nome-som.mp4"
rm -f "$v" "videos/noticias/$nome.wav" "videos/noticias/$nome.cortes.txt"
echo "videos/noticias/$nome-som.mp4"

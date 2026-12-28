#!/usr/bin/env bash
# Build a Fakta Unik reel:  make.sh <reel-folder>
# Needs in the reel folder: script.json, audio/vo.wav (ElevenLabs take), scribe_words.json (Scribe word times), web/shots.js, audio.py
# Env: WORKERS (default 4), AUDIO_ONLY=1 (remix sound only), CHROME=/path/to/chromium (optional)
set -euo pipefail
ENGINE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIR="$(cd "${1:?usage: make.sh <reel-folder>}" && pwd)"
WORKERS="${WORKERS:-4}"; NAME="$(basename "$DIR")"
cd "$DIR"; mkdir -p audio
[ -f audio/vo.wav ] || { [ -f audio/vo_raw.mp3 ] && python3 "$ENGINE/tools/prep_voice.py" audio/vo_raw.mp3; }
[ -f audio/vo.wav ] || { echo "missing audio/vo.wav (put the ElevenLabs take at audio/vo_raw.mp3)"; exit 1; }
[ -f scribe_words.json ] || { echo "missing scribe_words.json (transcribe the voice with ElevenLabs Scribe)"; exit 1; }
echo "== aligning words (Scribe)"; python3 "$ENGINE/tools/align_scribe.py" scribe_words.json
echo "== music + sfx mix"; python3 audio.py
if [ "${AUDIO_ONLY:-0}" != "1" ] || [ ! -f silent.mp4 ]; then
  echo "== rendering shots with $WORKERS workers"
  rm -rf seg; mkdir -p seg
  N=$(node "$ENGINE/tools/render.js" count | tail -1); pids=()
  for ((w = 0; w < WORKERS; w++)); do
    ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
    [ -n "$ids" ] && { node "$ENGINE/tools/render.js" segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
  done
  for p in "${pids[@]}"; do wait "$p"; done
  [ "$(ls seg/shot_??.mp4 | wc -l)" -eq "$N" ] || { echo "a shot failed, see $DIR/seg/log*.txt"; exit 1; }
  for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
  ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
fi
echo "== final mux"
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$NAME.part.mp4"
mv "$NAME.part.mp4" "$NAME.mp4"; echo "done: $DIR/$NAME.mp4"
# MP4 asli wajib di bawah 100 MB supaya bisa disimpan di HP (permintaan pemilik 3-12-2026).
# Bila lebih dari 95 MB, video dikompres ulang ke sekitar 90 MB (audio disalin apa adanya).
SZ=$(stat -c %s "$NAME.mp4")
if [ "$SZ" -gt 95000000 ]; then
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$NAME.mp4")
  VB=$(python3 -c "print(int(90e6*8/$DUR/1000) - 200)")
  echo "== $((SZ / 1000000)) MB > 95 MB, kompres ulang video ke ${VB}k"
  ffmpeg -v error -y -i "$NAME.mp4" -c:v libx264 -preset slow -b:v ${VB}k -maxrate $((VB * 3 / 2))k -bufsize $((VB * 2))k \
    -pix_fmt yuv420p -c:a copy -movflags +faststart "$NAME.part.mp4"
  mv "$NAME.part.mp4" "$NAME.mp4"; echo "done: $DIR/$NAME.mp4 ($(( $(stat -c %s "$NAME.mp4") / 1000000 )) MB)"
fi
# versi kecil untuk dikirim ke pemilik (wajib dilampirkan otomatis bersama MP4 asli, permintaan pemilik 21-11-2026)
echo "== versi kecil"
KECIL=(-c:v libx264 -preset slow -crf 24)
# video full (> 2,5 menit): turunkan ke lebar 1280, kalau tidak "kecil"-nya hampir sebesar aslinya
[ "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$NAME.mp4" | cut -d. -f1)" -gt 150 ] && KECIL=(-vf scale=1280:-2 -c:v libx264 -preset medium -crf 27)
ffmpeg -v error -y -i "$NAME.mp4" "${KECIL[@]}" -pix_fmt yuv420p -c:a aac -b:a 160k -ar 48000 -movflags +faststart "${NAME}_kecil.part.mp4"
mv "${NAME}_kecil.part.mp4" "${NAME}_kecil.mp4"; echo "kecil: $DIR/${NAME}_kecil.mp4 ($(du -h "${NAME}_kecil.mp4" | cut -f1))"

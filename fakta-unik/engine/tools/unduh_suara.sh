#!/usr/bin/env bash
# Unduh suara ElevenLabs (hasil generate untuk episode ini) ke episodes/<nama>/audio/<file>.mp3.
# Izin tetap pemilik (3-12-2026): "boleh unduh, selalu boleh unduh". Skrip ini sengaja sempit: hanya host
# elevenlabsusercontent.com, hanya file .mp3, hanya ke folder audio/ di dalam episodes/.
# Supaya tidak pernah ditahan pemeriksa izin otomatis, pemilik bisa menambahkan sendiri ke .claude/settings.json:
#   "permissions": {"allow": ["Bash(bash fakta-unik/engine/tools/unduh_suara.sh *)"]}
# (Claude tidak boleh menambah aturan izin untuk dirinya sendiri.)
# Pakai (dari akar repo):
#   bash fakta-unik/engine/tools/unduh_suara.sh episodes/<nama> "<url elevenlabsusercontent.com>" [vo_raw.mp3]
# URL baru (tanpa kredit) diambil lewat creative_get_flow_run_status; JANGAN generate ulang suaranya.
set -euo pipefail
DIR="${1:?folder episode, mis. episodes/roti-kulkas}"; URL="${2:?url elevenlabsusercontent.com}"; NAME="${3:-vo_raw.mp3}"
case "$URL" in
  https://elevenlabsusercontent.com/*|https://*.elevenlabsusercontent.com/*) ;;
  *) echo "URL harus dari https://elevenlabsusercontent.com/"; exit 2 ;;
esac
case "$NAME" in
  */*|.*) echo "nama file tidak boleh berisi folder"; exit 2 ;;
  *.mp3) ;;
  *) echo "nama file harus .mp3"; exit 2 ;;
esac
[ -d "$DIR" ] || { echo "folder $DIR tidak ada"; exit 2; }
ABS="$(cd "$DIR" && pwd)"
case "$ABS" in */episodes/*) ;; *) echo "folder harus di dalam episodes/"; exit 2 ;; esac
mkdir -p "$ABS/audio"
curl -sS -L --fail -o "$ABS/audio/$NAME" "$URL"
ls -la "$ABS/audio/$NAME"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$ABS/audio/$NAME" || true

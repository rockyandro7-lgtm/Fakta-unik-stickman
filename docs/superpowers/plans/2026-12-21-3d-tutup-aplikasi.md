# Tutup aplikasi 3D Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Versi 3D penuh episode Tutup aplikasi (63,4 dtk) dengan suara, waktu kata, dan metadata yang sama, dirender lewat `build.ps1` biasa.

**Architecture:** Adegan 3D digambar ke kanvas WebGL2 tersembunyi (`G3.canvas`), lalu `ctx.drawImage` di dalam shot 2D biasa, jadi `main.js`, caption, transisi, tag, dan efek bunyi 2D tetap jalan tanpa diubah. Layar HP 3D = tekstur kanvas dinamis yang digambar fungsi `isi*` lama dari `env_apps.js`.

**Tech Stack:** WebGL2 tulisan sendiri (`gl3d.js`), Playwright + Chrome terpasang dengan GPU (ANGLE D3D11), ffmpeg.

**Spec:** `docs/superpowers/specs/2026-12-21-3d-tutup-aplikasi-design.md`

## Global Constraints
- Tokoh wajib dikenali: wajah dari `drawFace`, Budi `#2f9b5a` + jambul `tuft`, Rani `#f28c38` + rambut/kunciran/jepit kuning.
- Episode 2D `episodes/tutup-aplikasi/` dan episode lama tidak diubah.
- Caption di y layar ±1345: wajah dan label jangan di y 1250-1420.
- MP4 tidak di-commit; MP4 asli < 100 MB; kirim juga `_kecil.mp4`.
- Commit + push `main` di akhir tiap task (izin tetap pemilik, CLAUDE.md).
- Suara paket gratis: catat di `YOUTUBE_METADATA.md` "jangan upload sebelum suara dibuat ulang".

## Review Focus
- Shot 2D lain di mesin (episode tanpa `gl3d.js`) harus tetap dirender tanpa flag GPU: cek `render_win.js count` di `episodes/tutup-aplikasi`.
- Worker paralel `build.ps1` (8 Chrome dengan WebGL sekaligus): tidak boleh ada shot gagal; cek jumlah `seg/shot_*.mp4` = jumlah shot.
- Konteks WebGL hilang / tekstur kanvas bocor memori sepanjang 1900 frame: tekstur dinamis dipakai ulang per kunci, bukan dibuat baru per frame.
- Frame terakhir = frame 0 (loop): bandingkan still 0,00 dan still ENDT-1/30.
- Teks di layar HP terbaca (tekstur cukup tajam di zoom terdekat): still close-up shot 1 dan 8.

---

### Task 1: Mesin 3D masuk mesin utama
**Files:** Create `fakta-unik/engine/template/web/gl3d.js`, `fakta-unik/engine/template/web/tokoh3d.js` (salinan dari `eksperimen-3d/kulkas-hook/web/`). Modify `fakta-unik/engine/tools/win/render_win.js`.
**Interfaces:** Produces `G3` (`begin(cam)`, `add(item)`, `render()`, `project(p)`, `tex(key,w,h,draw,dynamic)`, `mesh.*`), `M4`, `V3`, `stick3d(o) -> {hand, head, B}`, `BUDI3`, `RANI3`, `IBU3`, `blob3`, `ik3`.
- [ ] render_win.js: bila `web/index.html` memuat `gl3d.js`, tambahkan args `--enable-gpu --ignore-gpu-blocklist --use-angle=d3d11 --enable-webgl`.
- [ ] Verifikasi: `node render_win.js count` di `episodes/tutup-aplikasi` mencetak 18 (tanpa flag GPU).
- [ ] Commit.

### Task 2: Folder episode + HP 3D + kamar 3D
**Files:** Create `episodes/tutup-aplikasi-3d/` (salin semua kecuali MP4, `seg/`, `stills/`, `silent.mp4`), `web/hp3d.js`, `web/kamar3d.js`, `web/dapur3d.js` (dari prototipe). Modify `web/index.html` (muat `gl3d.js`, `tokoh3d.js`, `dapur3d.js`, `hp3d.js`, `kamar3d.js` sebelum `shots.js`).
**Interfaces:** Produces `hp3d(M, o)` dengan o `{key, col, isi(ctx), pct, jam, terang, redup, mati}` -> `{scr(lx,ly) -> world}` (koordinat lokal layar sama dengan `LW=134, LH=284` env_apps); `kamar3d(t)` (lantai, dinding, jendela siang, ranjang, nakas) + `KM3` (titik duduk, ranjang); `selimut3d(who)`.
- [ ] Shot uji sementara: Budi duduk di ranjang memegang HP dengan `isiHome`.
- [ ] Verifikasi: `node render_win.js stills 1` tanpa `[err]`, tokoh dikenali, teks layar terbaca.
- [ ] Commit.

### Task 3: Shot kalimat 0-7
**Files:** Modify `episodes/tutup-aplikasi-3d/web/shots.js`.
- [ ] Kalimat 0, 1, 2, 5a, 7 di kamar 3D; panel dua HP (3, 4, 6) = dua HP 3D berdiri di latar studio; jempol pegal (5b) tetap 2D. Waktu dan teks tag sama dengan 2D.
- [ ] Verifikasi: stills satu per kalimat tanpa `[err]`, wajah/label tidak di y 1250-1420.
- [ ] Commit.

### Task 4: Shot kalimat 8-13 + loop
**Files:** Modify `episodes/tutup-aplikasi-3d/web/shots.js`.
- [ ] Daftar baterai (8, 9a) = HP 3D close-up; senter (9b) di kamar; dunia di dalam HP (10, 11) tetap 2D; nasi (12) di dapur 3D; 13 + loop di kamar, shot terakhir = hook dengan waktu negatif.
- [ ] Verifikasi: still 0,00 sama dengan still terakhir; stills per kalimat tanpa `[err]`.
- [ ] Commit.

### Task 5: Render, kirim, catat
- [ ] `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` lalu `build.ps1 -Dir episodes/tutup-aplikasi-3d`; jumlah segmen = jumlah shot, MP4 < 100 MB, `_kecil.mp4` ada.
- [ ] Video banding 2D|3D, kirim MP4 + kecil + banding + paket upload.
- [ ] Update CLAUDE.md status, `NASKAH.md` Produksi, memori; commit + push `main`.

# Naskah: [VERSI 3D] Suara sendiri di voice note kok cempreng? (22-12-2026, episode 3D ketiga)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12. Kelompok: HP dan kebiasaan sehari-hari (Tutup aplikasi, HP dicas).
Dipilih pemilik dari 4 usulan (22-12: "Voice note + soda"), dibuat bersama Soda supaya Nyamuk ngiung, Voice note, dan Soda diupload sekalian.
"Penonton yang menonton ini juga mengalami: kaget dengar suara sendiri di voice note atau rekaman video." Hampir semua orang yang punya HP, termasuk anak SMP dan ibunya.

Saringan v8: Q1 ya (semua orang yang pernah kirim voice note) · Q2 ya (keyakinan "mikrofon HP-nya jelek", jawabannya jarang diketahui) · Q3 ya (Budi nutup kuping dengar suaranya sendiri di frame 0) · Q4 sedang (malu kirim voice note, rekam ulang berkali-kali) · Q5 ya (ganti HP, suara dibikin berat).

Bentuk cerita ke-48 "tersangka yang salah + saksi yang terbalik": Budi nyalahin mikrofon HP, ganti HP Rani dan HP Ibu, suara dibikin berat, tetap aneh.
Pembalikan: Rani rekam suaranya sendiri dan ikut nutup kuping, padahal buat Budi itu persis suara Rani. Ibu: tutup kuping lalu ngomong, suara langsung berat dan bergema.
Tanpa taruhan, tanpa tenggat, tokoh Budi, Rani, Ibu.
Loop: "Besoknya, sebelum kirim voice note lagi, tetap aja," -> kalimat 0 (frame terakhir = Budi selesai merekam, frame 0 = voice note diputar).

## Naskah (`script.json`, 146 kata, 63,2 dtk sesudah tighten)
0. Budi dengerin voice note-nya sendiri, terus langsung nutup kuping.
1. Budi ngomel: "Ini pasti mikrofon HP-nya rusak. Suaraku nggak secempreng ini."
2. Padahal kata Rani: "Lho, itu kan suaramu. Persis."
3. Budi naik level. Rekam ulang pakai HP Rani. Tetap cempreng.
4. Pakai HP Ibu, sambil suaranya dibikin berat. Malah tambah aneh.
5. Terus Rani iseng rekam suaranya sendiri. Begitu diputar, dia ikut nutup kuping.
6. Padahal buat Budi, rekaman itu persis suara Rani.
7. Ibu cuma bilang: "Tutup kupingmu, terus ngomong."
8. Budi nyoba. Suaranya langsung kedengaran berat dan bergema.
9. Jadi begini. Waktu ngomong, suaramu masuk ke kuping lewat dua jalan: udara, dan getaran tulang kepala.
10. Yang lewat tulang bikin suara kedengaran lebih berat. Cuma kamu sendiri yang dengar.
11. Rekaman cuma nangkep yang lewat udara. Itu suara yang tiap hari didengar orang lain.
12. Kayak ngunyah kerupuk: di kepalamu kresnya kencang, orang sebelah cuma dengar pelan.
13. Besoknya, sebelum kirim voice note lagi, tetap aja,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "HP" ditulis `hape`; `merge.json` mengembalikan ke `HP`/`HP-nya` di caption.

## Judul
1. Suara Sendiri di Voice Note Kok Cempreng? #shorts  (rekomendasi)
2. Kenapa Suara Sendiri Aneh di Rekaman? #shorts
3. Mikrofon HP Bikin Suara Jadi Cempreng? #shorts

## Produksi versi 3D (22-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, **paket Starter (berlisensi komersial), v2 22-12-2026** (68,9 dtk mentah, 487 kredit; v1 memakai paket gratis, ada di riwayat git, naskah sama persis). Timing kata dari alignment hasil generate (146/146 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` (63,2 dtk) -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json` (146/146). `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten di atas.
- SFX: `audio.py` 38 bunyi, 5,9 per 10 dtk (puncak 9), `cek_sfx.py`: p95 SFX-narator -13 dB, tutup 0%. Bunyi buatan sendiri: `celoteh` (suara ngomong tanpa kata; `cempreng` = pita sempit seperti speaker HP, `False` = berat di kepala), `gema` (HALOOO bergema), `tutupKuping`, `getar` (getaran tulang), `hembus`, `rentetKres`.
- **Aset episode:** `web/vn3d.js`: `VN` (palet), `isiVN` (layar chat dengan gelembung voice note, mode rekam, tombol kirim), `drawMik`, `gelSuara` (gelombang bunyi `cempreng`/`berat`/`udara`), `drawKepalaP` (penampang kepala 2D: kuping, rumah siput, jalur udara biru putus-putus, jalur tulang oranye), `kerupuk3d`, `KUPING_ARM`. Dipakai ulang: `hp3d.js` + `env_apps.js` (HP 3D dari Tutup aplikasi), `kamar3d.js`, `props3d.js`, `env_kerupuk.js` (`drawKerupuk`).
- **Shot (13):** kamar 3D (Budi duduk di ranjang dengan HP), lingkaran MIC + pita "DI KEPALA BUDI / DI HP" (1), Rani masuk (2), HP Rani (3), HP Ibu + suara berat (4), Rani rekam lalu nutup kuping (5), Budi mengangguk "PERSIS!" (6), Ibu masuk (7), Budi tutup kuping + gema HALOOO (8), diagram kepala 2D (9-11a), "YANG DIDENGAR ORANG LAIN" (11b), kerupuk KRES vs kres (12), loop (13).
- **Loop:** `hookScene(ctx, lt)` menerima waktu negatif: `lt < -0,55` Budi merekam voice note (mulut bicara, layar mode rekam), lalu dilepas dan diputar di `lt = 0` (= frame 0).
- **Jebakan:** dua tokoh duduk berdampingan butuh jarak ≥ 0,8 m (kepala ±0,57 m), jadi posisi `BUDI2`/`RANI_S` dipisah; lengan menunjuk ke tokoh lain memotong muka, diganti anggukan; label diagram dijauhkan dari caption (y 1250-1420) dan tag pindah ke atas.

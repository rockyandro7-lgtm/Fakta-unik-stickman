# Naskah: [VERSI 3D] Nonton TV kedeketan bikin mata rusak? (23-12-2026, episode 3D ketujuh belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: alat listrik rumah.
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: ditegur "jangan dekat-dekat TV, nanti matamu rusak", atau menegur anaknya begitu."

Saringan v8: Q1 ya (semua anak pernah ditegur, semua ibu pernah menegur) · Q2 ya ("nanti matamu rusak") · Q3 ya (hidung nempel di TV lalu diseret, frame 0) · Q4 ya (khawatir mata anak) · Q5 ya (maju lagi, lakban batas, sudah mundur malah menyipit).

Bentuk cerita ke-63 "batas lakban": Budi akhirnya nurut di belakang garis, tetapi malah tidak bisa baca skor sebesar kepala. Pembalikan: TV-nya bukan penyebab, matanya sudah minus duluan.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Sampai kacamatanya kedudukan Ibu. Jadi," -> kalimat 0 (waktu negatif: Budi maju mendekati TV).

## Naskah (`script.json`, 133 kata, 60,9 dtk)
0. Hidung Budi hampir nempel di TV, Ibu langsung nyeret dia mundur.
1. "Jangan dekat-dekat! Nanti matamu rusak!"
2. Baru 5 menit, Budi udah maju lagi. Diseret lagi, maju lagi.
3. Sampai lantainya dikasih lakban: batas Budi.
4. Budi nurut. Tapi dari belakang garis, matanya disipitin terus.
5. Rani iseng nanya: "Skornya berapa?" Budi: "Emang ada skornya?"
6. Rani melongo. Angkanya segede kepala.
7. Dites pakai jari: "Ini berapa?" Dekat, betul. Mundur ke pintu, ngawur semua.
8. Jadi begini. Bukan TV yang bikin matanya rusak. Justru kebalik.
9. Mata Budi udah minus duluan. Yang jauh kelihatan burem, makanya dia maju terus.
10. Kayak payung. Tiap hujan ada yang buka payung, tapi bukan payungnya yang bikin hujan.
11. Nonton kedeketan paling bikin mata capek. Kalau maju terus, jangan cuma diomelin. Periksain matanya.
12. Sekarang Budi pakai kacamata, nonton dari sofa pun jelas. Sampai kacamatanya kedudukan Ibu. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): TV ditulis `tivi` di prompt suara (ejaan yang sudah disetujui pemilik), caption tetap `TV`.

## Judul
1. Nonton TV Kedeketan Bikin Mata Rusak? #shorts  (rekomendasi)
2. Kenapa Anak Suka Nonton TV Dekat Banget? #shorts
3. Disuruh Mundur dari TV, Kok Malah Nyipit? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (133/133 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 48 bunyi, 7,8 per 10 dtk (puncak 10), tutup 0%, p95 -14,8 dB.
- Aset: `web/tvdekat3d.js` (`siaranBola`, `tvBola`, `bingkaiTV`, `lakban3`, `kartuHuruf3`, `mataPotong`), `props3db.js` (`kacamata3`, `payung3`, `kaburS`), `ruang3d.js`, `bantu3d.js`.
- Gambar: 35 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: hidung nempel, diseret (0), "nanti matamu rusak" (1), maju lagi, diseret lagi (2), lakban batas Budi (3), nurut tapi nyipit (4), "skornya berapa?" (5), angkanya segede kepala (6), dites jari, dekat betul, jauh ngawur (7), bukan TV, justru kebalik (8), mata minus duluan, burem (9), payung dan hujan (10), mata capek, periksain (11), kacamata, kedudukan Ibu (12) + loop.
- Render: `build.ps1 -Dir episodes/tv-dekat`; sampul `node thumb.js`.

# Naskah: [VERSI 3D] Habis begadang dibayar tidur seharian, lunas? (23-12-2026, episode 3D kedua puluh satu)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: kebiasaan semua orang, musim (tahun baru).
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: begadang, terus besoknya tidur sampai sore biar "lunas"."

Saringan v8: Q1 ya (tahun baru, semua begadang) · Q2 ya ("utang tidurnya udah lunas") · Q3 ya (nabrak pintu, frame 0) · Q4 ya (capek, malu salah ambil) · Q5 ya (jam 10, 12, 2 masih melek; jam 6 alarm; sabun muka, kecap).

Bentuk cerita ke-67 "utang yang dikira lunas": Budi merasa lunas sesudah tidur 10 jam sampai sore, malamnya malah melek sampai jam 4. Pembanding: Rani sama-sama begadang, bangun jam 8, jam 10 malam sudah pulas.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Terus ada bola jam 2 pagi. Jadi," -> kalimat 0 (waktu negatif: Budi jalan setengah merem ke arah pintu).

## Naskah (`script.json`, 141 kata, 64,5 dtk)
0. Budi nabrak pintu, padahal baru bangun tidur 10 jam.
1. Semalam begadang tahun baruan. Baru merem pas subuh.
2. Kata Budi: "Tenang. Utang tidurnya udah lunas."
3. Malamnya, jam 10, matanya melek kayak senter.
4. Jam 12, masih melek. Jam 2, malah ngitung cicak di plafon.
5. Baru tidur jam 4, jam 6 alarmnya bunyi.
6. Budi sikat gigi pakai sabun muka, terus tehnya dikasih kecap.
7. Padahal Rani juga begadang. Tapi jam 10 malam, dia udah pulas.
8. Bedanya, habis begadang Rani bangun jam 8. Siangnya tidur sebentar.
9. Jadi begini. Badan kita punya jam sendiri, dan patokannya cahaya pagi.
10. Kalau bangunnya sore, jamnya ikut telat. Jam 10 malam dikira masih sore.
11. Kayak habis terbang ke negara jauh, padahal badannya nggak ke mana-mana.
12. Jadi habis begadang, bangunnya jangan kesorean. Kena matahari, siangnya tidur sebentar.
13. 3 hari kemudian, jam badan Budi balik normal. Terus ada bola jam 2 pagi. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("sepuluh jam", "Tiga hari").

## Judul
1. Habis Begadang Dibayar Tidur Seharian, Lunas? #shorts  (rekomendasi)
2. Udah Tidur 10 Jam, Kok Malamnya Nggak Bisa Tidur? #shorts
3. Begadang Tahun Baru, Besoknya Tidur Sampai Sore? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (141/141 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 51 bunyi, 7,8 per 10 dtk (puncak 10), tutup 0%, p95 -12,9 dB.
- Aset: `web/begadang3d.js` (`jamBadan3` jam berwajah berkaki, `duniaJam` langit yang berputar menurut jam, `matahari3`, `pesawat3`, `koper3`, `terompet3`, `senterMata`, `plafonS`, `pusingS`, `benjol3`, `notaUtang`, `sikat3`, `tabungSabun3`, `kecap3`, `gelasTeh3`, `papanNama`), `kembang3d.js`, `tvdekat3d.js`, `mandi3d.js`, `kamar3d.js`, `ruang3d.js`, `bantu3d.js`.
- Gambar: 42 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: nabrak pintu, weker 10 jam (0), pesta, ambruk pas subuh (1), "tenang", nota LUNAS (2), jam 10 mata senter (3), jam 12, jam 2, ngitung cicak (4), baru tidur jam 4, alarm jam 6 (5), sikat gigi sabun muka, teh kecap (6), Rani pulas (7), dua weker, bangun jam 8, tidur siang (8), jam badan, cahaya pagi (9), bangun sore ikut telat (10), pesawat, padahal di kasur (11), jangan kesorean, kena matahari (12), 3 hari normal, bola jam 2 pagi (13) + loop.
- Render: `build.ps1 -Dir episodes/begadang-lunas`; sampul `node thumb.js`.

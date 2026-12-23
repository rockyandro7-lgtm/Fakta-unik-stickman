# Naskah: [VERSI 3D] Kuping dikorek tiap hari, kok makin budek? (23-12-2026, episode 3D ketujuh)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: kebiasaan badan semua orang.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi nomor 1-5 untuk 24-26 Des").
"Penonton yang menonton ini juga melakukan/mengalami: ngorek kuping pakai cotton bud."

Saringan v8: Q1 ya (hampir semua orang) · Q2 ya ("biar bersih") · Q3 ya (korek kuping masuk, Budi meringis, penghitung 5x) · Q4 ya (makin budek, salah beli) · Q5 ya (TV mentok, garam jadi ayam).

Bentuk cerita ke-52 "dibersihin malah mampet": bukti palsu di kapas (ada kotorannya, berarti berhasil?), makin dalam makin budek, Ibu minta garam yang dibeli ayam. Pembanding: Rani yang tidak pernah ngorek dengar bisikan dari dapur.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Seminggu kemudian, kuping Budi normal lagi. Tapi baru gatal sedikit," -> kalimat 0 (waktu negatif: tangan Budi mengambil korek kuping lagi).

## Naskah (`script.json`, 134 kata, 58,8 dtk)
0. Budi udah ngorek kuping 5 kali, malah makin budek.
1. Padahal tiap dikorek, di kapasnya nempel kotoran. Berarti berhasil, kan?
2. Kata Budi: "Kurang dalem, nih." Besoknya dikorek lebih dalem lagi.
3. Suara TV udah mentok, Budi masih bilang kurang keras.
4. Disuruh Ibu beli garam, pulangnya bawa ayam.
5. Rani malah nggak pernah ngorek sama sekali. Dibisikin dari dapur aja, dia nengok.
6. Akhirnya Ibu nyenterin kuping Budi. Kotorannya udah numpuk, jadi sumbat.
7. Jadi begini. Yang nempel di kapas itu cuma sedikit. Sisanya kedorong makin dalam.
8. Didorong tiap hari, lama-lama jalannya ketutup. Suaranya nggak bisa lewat.
9. Padahal kuping itu bersih sendiri. Kotorannya jalan pelan-pelan ke luar.
10. Kayak eskalator naik, tapi Budi malah ngedorong barangnya balik ke bawah.
11. Jadi cukup dilap bagian luarnya. Kalau udah mampet, biar dokter yang ambil.
12. Seminggu kemudian, kuping Budi normal lagi. Tapi baru gatal sedikit,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): kata "cotton bud" sengaja tidak dipakai di suara (ejaannya belum diuji pemilik), gambarnya yang memperlihatkan; "TV" ditulis `tivi` (sudah disetujui pemilik).

## Judul
1. Kuping Dikorek Tiap Hari, Kok Makin Budek? #shorts  (rekomendasi)
2. Disuruh Beli Garam, Pulangnya Bawa Ayam #shorts
3. Korek Kuping Biar Bersih, Emang Bener? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 24-26 Des = 2.288 kredit). Timing kata dari alignment hasil generate (134/134 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 51 bunyi, 8,6 per 10 dtk (puncak 11), tutup 0%, p95 -12,9 dB.
- Aset: `web/kuping3d.js` (kuping3, orangK, lenganK, korek3, korekDiKuping, nakas3, senter3, kotoran3, eskalator3, mal3, dokter3, dan 2D liangKuping, kupingBesar, garam2, isiTV), `web/ayam3d.js` (ayam 3D, dipakai lagi di Telur berdarah), `ruang3d.js`, `bantu3d.js`.
- Shot (19): hook ngorek 5x (0), kapas berkotoran (1), lebih dalam (2), TV mentok (3), garam vs ayam (4), Rani dibisikin (5), senter Ibu + sumbatan (6), liang kuping 2D: kedorong (7), suara mentok (8), jalan ke luar sendiri (9), eskalator (10), dilap luar + dokter (11), loop (12).
- Render: `build.ps1 -Dir episodes/korek-kuping`; sampul `node thumb.js`.

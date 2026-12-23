# Naskah: [VERSI 3D] Habis gorengan minum es, lemaknya beku? (23-12-2026, episode 3D keenam belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: makanan.
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: makan gorengan pakai es teh, terus ditegur "nanti lemaknya beku di perut"."

Saringan v8: Q1 ya (gorengan + es teh, semua orang) · Q2 ya ("lemaknya beku, jadi lengket") · Q3 ya (gorengan dicelup es, minyaknya memutih, frame 0) · Q4 ya (takut sudah telanjur) · Q5 ya (panik makin konyol: botol panas, loncat, dijemur).

Bentuk cerita ke-62 "eksperimen yang menakuti diri sendiri": buktinya kelihatan nyata di gelas, lalu Budi panik makin jauh. Pembalikan: uji yang sama diulang Ibu dengan air sehangat badan, tidak ada yang beku.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Budi lega, langsung makan gorengan keenam. Tapi buat mastiin," -> kalimat 0 (waktu negatif: Budi mengangkat gorengan ke atas gelas).

## Naskah (`script.json`, 135 kata, 59,1 dtk)
0. Budi nyelupin gorengan ke air es, minyaknya malah beku.
1. Putih, keras, nempel di gelas. Budi pelan-pelan ngelihat perutnya sendiri.
2. Soalnya tadi dia makan 5 gorengan, minumnya es teh.
3. Kata Rani: "Berarti di dalam perutmu sekarang ada lilin."
4. Budi panik. Perutnya ditempelin botol air panas.
5. Nggak yakin, dia loncat-loncat. Masih nggak yakin, dia jemuran di halaman kayak ikan asin.
6. Ibu ngambil gelas baru. Airnya hangat, sehangat badan. Gorengannya dicelup lagi.
7. Minyaknya cair. Nggak ada yang beku sama sekali.
8. Jadi begini. Gelas es itu dinginnya tahan lama. Perut kamu nggak.
9. Di dalam badan itu 37 derajat. Es teh yang masuk, sekitar setengah jam udah ikut hangat.
10. Kayak mentega ditaruh di wajan panas. Mau sedingin apa pun dari kulkas, tetap aja leleh.
11. Yang perlu direm itu gorengannya, bukan esnya.
12. Budi lega, langsung makan gorengan keenam. Tapi buat mastiin,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("tiga puluh tujuh derajat").

## Judul
1. Habis Gorengan Minum Es, Lemaknya Beku? #shorts  (rekomendasi)
2. Gorengan Dicelup Air Es, Kok Minyaknya Putih? #shorts
3. Minum Es Teh Sama Gorengan, Perut Jadi Berlilin? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (135/135 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 42 bunyi, 7,0 per 10 dtk (puncak 9), tutup 0%, p95 -14,7 dB.
- Aset: `web/gorengan3d.js` (`gorengan3`, `piringG3`, `gelasB3` gelas dengan lapisan minyak beku/cair, `botolPanas3`, `lilinK3`, `perutX3`, `lambungS`, `ikanAsin3`, `bale3`, `wajan3`, `mentega3`, `termoS`), `dapur3d.js`, `kebun3d.js`, `bantu3d.js`.
- Gambar: 34 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: gorengan dicelup es, minyak beku (0), putih, keras, nempel (1), Budi lihat perutnya (2), 5 gorengan + es teh (3), "ada lilin" (4), botol panas, loncat, dijemur (5), gelas air hangat (6), dicelup lagi, cair (7), gelas dingin lama, perut nggak (8), 37 derajat, ikut hangat (9), mentega di wajan panas (10), yang direm gorengannya (11), gorengan keenam (12) + loop.
- Render: `build.ps1 -Dir episodes/gorengan-es`; sampul `node thumb.js`.

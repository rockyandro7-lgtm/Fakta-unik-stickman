# Naskah: [VERSI 3D] Jerawat dipencet biar cepat kempes? (25-12-2026, episode 3D ke-36)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: kebiasaan semua orang, remaja 13-17.
Pilihan Claude 25-12 dari cadangan usulan Januari (faktanya kuat, AAD). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: pernah mencet jerawat di depan kaca biar cepat kempes."

Saringan v8: Q1 ya (hampir semua remaja dan orang dewasa) · Q2 ya ("dipencet biar cepat keluar") · Q3 ya (jerawat berwajah di dahi yang dipencet) · Q4 ya (tambah banyak, berbekas) · Q5 ya (segede bakso, tetap nongol dari plester/poni/masker).

Bentuk cerita ke-81 "beranak + uji banding Rani": dipencet satu jadi tiga, dikira kurang kencang, jadi segede bakso; Rani jerawatan di hari yang sama tapi dicuekin, seminggu kemudian kempes, Budi berbekas.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Terus dia lewat depan kaca, dan" -> kalimat 0 (waktu negatif: Budi berhenti di depan cermin, tangannya naik).

## Naskah (`script.json`, 134 kata, 64,3 dtk)
0. Jerawat Budi dipencet satu, besoknya muncul tiga.
1. Kata Budi: "Berarti kurang kencang."
2. Dipencet lagi. Cekit! Sekarang merahnya segede bakso.
3. Ditutupin plester, ditutupin poni, ditutupin masker. Tetap nongol.
4. Rani juga jerawatan, di hari yang sama. Bedanya, punya dia dicuekin.
5. Seminggu kemudian, punya Rani kempes. Punya Budi ninggalin bekas.
6. Loh, yang diurusin kok malah kalah?
7. Jadi begini. Jerawat itu kantong kecil. Isinya minyak, kulit mati, sama kuman.
8. Waktu dipencet, yang keluar cuma sebagian. Sisanya kedorong makin dalam, kantongnya jebol di bawah kulit.
9. Kayak mencet saus saset yang sobeknya kecil. Keluarnya dikit, jebolnya dari samping.
10. Terus jari kamu bawa kuman baru. Makanya tetangganya ikut tumbuh.
11. Jadi tangannya dijauhin. Cuci muka, pakai obat jerawat, sabar beberapa minggu. Kalau gede dan sakit, ke dokter kulit.
12. Budi janji nggak bakal mencet lagi. Tahan sehari. Terus dia lewat depan kaca, dan
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): apa adanya.

## Judul
1. Jerawat Dipencet Biar Cepat Kempes? #shorts  (rekomendasi)
2. Jerawat Dipencet Satu, Kok Muncul Tiga? #shorts
3. Kenapa Jerawat Nggak Boleh Dipencet? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 46 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/jerawat3d.js` (`kmrJ` kamar mandi + `cerminS`, `jerJ` jerawat berwajah di kepala, `bekasJ`, `pencetT` + `telunjuk`, `plesterJ`, `poniJ`, `maskerDahi`, `irisK` irisan kulit dengan kantong yang jebol, `kumanJ`, `sasetJ` saus saset, `kulitJ` + `jerB`, `obatJ`, `busaM`, `jariJ`, `mangkokB`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 42 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: dipencet satu, muncul tiga (0), "kurang kencang" (1), cekit, segede bakso (2), plester, poni, masker, tetap nongol (3), Rani juga, dicuekin (4), seminggu, kempes vs bekas (5), kok kalah? (6), irisan kulit, isi kantong (7), kedorong, jebol di bawah kulit (8), saus saset (9), kuman baru, tetangga tumbuh (10), tangan jauh, cuci, obat, sabar, dokter (11), janji, lewat kaca (12) + loop.
- Render: `build.ps1 -Dir episodes/jerawat-pencet`; sampul `node thumb.js`.

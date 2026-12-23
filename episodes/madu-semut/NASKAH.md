# Naskah: [VERSI 3D] Madu disemutin, berarti palsu? (23-12-2026, episode 3D kedua belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: dapur hasil aneh.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi 6-10").
"Penonton yang menonton ini juga melakukan/mengalami: nyimpen madu di dapur, besoknya dikerubungin semut, terus dibilang palsu."

Saringan v8: Q1 ya (madu ada di banyak rumah) · Q2 ya ("yang asli nggak disemutin") · Q3 ya (toples penuh semut di tangan, frame 0) · Q4 ya (merasa ketipu) · Q5 ya (beli makin mahal, semutnya makin banyak, sampai ke kotak lebah).

Bentuk cerita ke-58 "beli yang makin mahal": Budi beli madu 25 ribu, 60 ribu, 150 ribu, semutnya malah makin banyak. Pembalikan: madu yang diperas langsung dari sarang di depan mata tetap didatangi semut.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "airnya kering. Kata Rani: Tuh kan, palsu! Jadi," -> kalimat 0 (waktu negatif: Budi memegang toples di meja).

## Naskah (`script.json`, 136 kata, 60,0 dtk)
0. Madu Budi dikerubungin semut, langsung mau dibuang.
1. Kata Rani: "Itu madu palsu! Yang asli nggak bakal disemutin."
2. Budi beli lagi, yang lebih mahal. Besoknya, disemutin.
3. Beli lagi, yang paling mahal. Semutnya malah makin banyak.
4. Budi ngomel: "Masa semua madu di dunia ini palsu?"
5. Ibu ngajak Budi ke kotak lebah di kebun. Madunya diperas langsung, di depan mata.
6. Ditetesin di meja, terus ditungguin. 10 menit kemudian, semutnya datang juga.
7. Jadi begini. Semut itu nyari yang manis. Madu asli isinya gula juga, jadi ya tetap didatengin.
8. Dia nggak peduli manisnya dari lebah atau dari pabrik.
9. Kayak nanya rasa masakan ke orang yang lagi kelaparan. Semuanya dibilang enak.
10. Jadi jangan tanya semut. Cek label sama izin edarnya.
11. Terus toplesnya ditaruh di piring isi air, biar semutnya nggak bisa nyeberang.
12. Seminggu kemudian, airnya kering. Kata Rani: "Tuh kan, palsu!" Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka 10 ditulis "sepuluh" di prompt suara.

## Judul
1. Madu Disemutin, Berarti Palsu? #shorts  (rekomendasi)
2. Madu Asli Nggak Bakal Disemutin? #shorts
3. Madu Mahal Kok Malah Banyak Semutnya? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 27-29 Des = 2.242 kredit). Timing kata dari alignment hasil generate (136/136 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 39 bunyi, 6,4 per 10 dtk (puncak 9), tutup 0%, p95 -15,5 dB.
- Aset: `web/madu3d.js` (`semut3`/`semutDi`/`barisSemut`/`jalurToples`, `toplesM3` tiga kelas harga, `genangM3`, `lebah3`, `stup3` kotak lebah, `sarang3`, `piringAir3`, `pabrik3`), `kebun3d.js`, `dapur3d.js`, `bantu3d.js`.
- Shot (18): toples penuh semut lalu mau dibuang (0), "itu madu palsu" (1), beli 60 ribu, besoknya disemutin (2), 150 ribu, makin banyak (3), Budi ngomel dengan 3 toples (4), kotak lebah + madu diperas (5), ditetesin, 10 menit, semut datang (6), semut nyari manis, madu asli isinya gula juga (7), lebah atau pabrik (8), orang kelaparan (9), cek label dan izin edar (10), piring isi air (11), airnya kering, "tuh kan, palsu" (12) + loop.
- Render: `build.ps1 -Dir episodes/madu-semut`; sampul `node thumb.js`.

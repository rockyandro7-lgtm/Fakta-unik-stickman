# Naskah: [VERSI 3D] Tidur pakai kipas angin bikin paru-paru basah? (23-12-2026, episode 3D kedua puluh)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: alat listrik rumah + badan.
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: tidur pakai kipas, terus ditegur "nanti paru-parunya basah"."

Saringan v8: Q1 ya (kipas + tegurannya ada di semua rumah) · Q2 ya ("paru-paru basah") · Q3 ya (rebutan steker, frame 0) · Q4 ya (takut sakit) · Q5 ya (Budi beneran batuk, Ibu merasa menang, tapi Rani pakai kipas yang sama malah segar).

Bentuk cerita ke-66 "cabut colok sampai tengah malam": Budi batuk dan Ibu merasa benar, lalu kipas yang sama dipakai Rani semalaman dan Rani segar. Pembalikan: bedanya bukan angin, tapi debu di kipasnya.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Sampai jam 1 malam, Ibu kepikiran lagi. Jadi," -> kalimat 0 (waktu negatif: Ibu meraih steker).

## Naskah (`script.json`, 126 kata, 64,7 dtk)
0. Ibu nyabut kipas Budi, katanya nanti paru-parunya basah.
1. Budi gerah, kipasnya dicolok lagi.
2. Dicabut. Dicolok. Dicabut. Dicolok. Sampai jam 12 malam.
3. Paginya, Budi batuk. Ibu langsung: "Tuh, kan! Basah!"
4. Kipasnya disita, dipindah ke kamar Rani.
5. Semalaman nyala, ngadep ke Rani. Paginya, Rani segar bugar.
6. Ibu bingung. Kipasnya sama, anginnya sama.
7. Bedanya, sebelum dipakai, kipasnya dilap dulu. Debunya setebal selimut.
8. Jadi begini. Paru-paru basah itu biasanya karena kuman, bukan kemasukan angin.
9. Basahnya juga bukan dari luar. Itu cairan badan sendiri, waktu paru-parunya lagi sakit.
10. Nah, yang disembur kipas ke muka Budi semalaman itu debu. Makanya dia batuk.
11. Kayak ngibasin karpet di depan orang tidur.
12. Jadi yang perlu dilap itu kipasnya, bukan dicabut colokannya.
13. Sekarang kipasnya kinclong, Budi tidur nyenyak. Sampai jam 1 malam, Ibu kepikiran lagi. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("jam dua belas malam", "jam satu malam").

## Judul
1. Tidur Pakai Kipas Angin Bikin Paru-Paru Basah? #shorts  (rekomendasi)
2. Kipasnya Sama, Kok Cuma Budi yang Batuk? #shorts
3. Kipas Dicabut Ibu Tiap Malam, Emang Bahaya? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (126/126 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 51 bunyi, 7,8 per 10 dtk (puncak 10), tutup 0%, p95 -13,9 dB.
- Aset: `web/paru3d.js` (`kipasKotor` kipas berwajah dengan debu, `steker3`, `anginS`, `debuAngin`, `gumpal`, `paru3` paru-paru berwajah, `dadaParu`, `kuman3`, `dalamBadan`, `kantong3`, `karpetKibas`, `selimutDebu`, `lap3`), `kamar3d.js`, `bantu3d.js`.
- Gambar: 39 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: steker dicabut (0), dicolok lagi (1), cabut-colok sampai jam 12 (2), batuk, "tuh, kan! basah!" (3), disita ke kamar Rani (4), semalaman, Rani segar (5), Ibu bingung (6), dilap dulu, debunya setebal selimut (7), kuman, bukan angin (8), cairan badan sendiri (9), yang disembur debu (10), ngibasin karpet (11), yang dilap kipasnya (12), kinclong, jam 1 kepikiran lagi (13) + loop.
- Render: `build.ps1 -Dir episodes/kipas-paru`; sampul `node thumb.js`.

# Naskah: Listrik jeglek terus, padahal semua lampu udah dimatiin (SUDAH DIRENDER 14-12-2026, 66,6 dtk, 23 shot)

Mengikuti **resep v8**. Kelompok: alat listrik rumah (AC 16 1,48 jt, Kipas 412K; Kulkas 31K dan Magic com 31K gagal).
"Penonton yang menonton ini juga mengalami/melakukan: listrik rumahnya pernah turun waktu nyetrika atau masak nasi, lalu disuruh matiin lampu."

Saringan v8: Q1 ya (hampir semua rumah berdaya kecil) · Q2 ya ("kebanyakan colokan, matiin lampunya!") · Q3 ya (rumah gelap gulita, Budi pakai senter) · Q4 ya (nggak perlu naik daya, cukup gantian) · Q5 sedang (20 alat aman, 3 alat mati).

Bentuk cerita ketiga puluh lima "dibalik jumlahnya": Budi mengurangi alat satu-satu tapi tetap mati; Ibu menyalakan 20 alat sekaligus dan aman, lalu 3 alat saja dan mati. Uji banding dengan angka (pola AC 16).
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 149 kata, perkiraan ±64 dtk)
0. Jeglek! Listrik Budi mati lagi, padahal semua lampu udah dimatiin.
1. Budi kesel: "Ini pasti kebanyakan colokan!"
2. TV dicabut, kipas dicabut, casan dicabut. Budi jalan di rumahnya sendiri pakai senter.
3. Rani lanjut nyetrika. Jeglek! Mati lagi.
4. Budi udah mau naikin daya. Ibu bilang: "Tunggu dulu."
5. Ibu malah nyalain semuanya. Lampu satu rumah, TV, kipas, kulkas, casan. Dua puluh alat nyala bareng, aman.
6. Terus semuanya dicabut. Ibu cuma nyolok tiga: setrika, magic com, dispenser. Nggak lama, jeglek!
7. Budi melongo. Dua puluh aman, tiga malah mati?
8. Jadi begini. Rumah punya jatah listrik. Yang dihitung bukan banyaknya alat, tapi rakusnya.
9. Yang paling rakus itu alat yang tugasnya bikin panas. Satu setrika aja makannya hampir sebanyak empat puluh lampu.
10. Kayak prasmanan. Dua puluh tamu cuma ngambil kerupuk, aman. Tiga tamu ngambil rendang semua, ludes.
11. Jadi gantian aja. Nyetrika dulu, baru masak nasi.
12. Besoknya Rani buru-buru, semuanya dinyalain bareng lagi. Budi lari matiin lampu, tapi
    (loop ke kalimat 0)

## Judul
1. Listrik Jeglek Terus, Kebanyakan Lampu? #shorts  (rekomendasi)
2. Lampu Udah Dimatiin, Kok Listrik Tetap Turun? #shorts
3. Listrik Sering Turun, Harus Naik Daya? #shorts

## Set dan aset (rencana)
Rumah potongan dua ruang (`rumahAC` env_ac) malam + `gelapRuang` (env_laron) dengan cahaya senter. Ada: magic com (env_magic), meteran (`drawMeteran` env_ac), kipas (env_kipas), kulkas (env_kulkas). Baru: setrika berasap + papan, dispenser, MCB berwajah (tuas turun = JEGLEK), colokan berderet, penghitung "20 ALAT" / "3 ALAT", bar jatah listrik, meja prasmanan.

## Catatan produksi
"TV" ditulis `tivi` di prompt suara, caption tetap `TV`. Jangan menyebut angka daya di suara; boleh tag visual "900 VA". Deskripsi wajib: jeglek itu pengaman, jangan diganjal atau diganti MCB yang lebih besar; kalau turun terus walau cuma satu alat, panggil teknisi. Ketiga alat pemanas harus sedang memanas (lampu indikator nyala) di adegan itu, dan beri jeda sebelum MCB turun.
Jadwal usulan Rabu 16-12-2026, 17.30 WIB.

## Produksi (14-12-2026)
- Disetujui pemilik 14-12 ("Oke, lanjut semua"; ejaan suara "Nomor 1 semua"). Terjadwal di Studio (14-12): Rabu 16-12-2026, 17.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 549 kredit, 76,9 dtk mentah. Timing kata dari alignment hasil generate, 100% cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/listrik-jeglek`.
- Aset: `web/env_jeglek.js` (rumah potongan, MCB berwajah, bohlam, setrika, dispenser, magic com, TV, kulkas, papan jatah listrik, prasmanan rendang dan kerupuk).
- 23 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

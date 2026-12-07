# Naskah: Tutup toples macet (dibuat 7-12-2026)

Bentuk cerita kedua puluh satu: **"yang paling kuat kalah"** (tanpa taruhan, tanpa lelucon sisipan). Budi sudah 10 menit memutar tutup toples selai, muka merah, tutup tidak bergerak; toplesnya berwajah sombong.
Rani mengejek ("Gitu aja nggak kuat"). Tekanan dtk 9-17: ini selai nanas bikinan Nenek (tokoh dari episode Kipas), Nenek menunggu di meja, roti panggang keburu dingin (uap roti hilang).
Dua usaha gagal: lap (tetap nggak gerak), lalu Rani ikut tarik-tarikan (toples direbahkan, dua-duanya hampir jatuh; pengejek ikut gagal).
Pembalikan: Nenek berdiri, mengambil sendok, menyelipkan ujungnya di bawah tutup, dicungkil sedikit (PSST, bola udara menyelinap masuk), lalu tutup dibuka dengan dua jari (TING). Budi bengong: "Nenek kok kuat banget?"
Jawaban (Nenek): yang menahan tutup bukan tenaga (ikon otot dicoret), tapi udara. Kilas balik sepia: toples ditutup waktu selai masih panas. Dunia penampang: dingin -> isi menyusut -> udara luar menekan tutup (panah). Sendok bikin celah -> udara masuk -> dorongan hilang.
Satu analogi benda sehari-hari: gantungan tempel kamar mandi (ditarik nggak lepas, dicungkil pinggirnya langsung copot). Loop: "Besok paginya, Nenek pulang kampung, dan" -> hook dengan waktu negatif (Budi mengambil toples baru dari meja).
Pembalikan di dtk 31-34, jawaban inti di dtk 40,5 ("udara"), penjelasan + analogi sampai 60,2, loop 3,2 dtk.

## Naskah (`script.json`, 139 kata, suara final 63,45 dtk, video ±64,0 dtk)
0. Budi udah 10 menit muter tutup toples selai ini, mukanya sampai merah, tutupnya nggak gerak sedikit pun.
1. Rani ketawa: "Gitu aja nggak kuat."
2. Masalahnya, ini selai nanas bikinan Nenek, Nenek lagi nungguin di meja, dan rotinya keburu dingin.
3. Budi pakai lap biar nggak licin. Tetap nggak gerak.
4. Rani turun tangan. Budi pegang toplesnya, Rani tarik tutupnya. Dua-duanya hampir jatuh.
5. Nenek berdiri, ambil sendok, nyelipin ujungnya di bawah tutup, terus dicungkil sedikit.
6. Tutupnya dibuka pakai dua jari.
7. Budi bengong: "Nenek kok kuat banget?"
8. Kata Nenek, yang nahan tutupnya bukan tenaga, tapi udara.
9. Waktu Nenek tutup, selainya masih panas. Pas dingin, isinya menyusut, dan udara di luar mendorong tutupnya kuat banget dari atas.
10. Sendok tadi cuma bikin celah. Udara masuk, dorongannya hilang.
11. Kayak gantungan tempel di kamar mandi: ditarik nggak lepas, dicungkil pinggirnya, langsung copot.
12. Besok paginya, Nenek pulang kampung, dan
    (loop ke kalimat 0)

## Shot (16)
0 hook (dapur pagi: Budi memutar tutup, tangan meleset tiap 0,6 dtk, NGGH!, muka memerah, toples berwajah sombong: 10 MENIT! / MUKA MERAH / NGGAK GERAK!) · 1 Rani tertawa menunjuk (GITU AJA NGGAK KUAT) ·
2a close-up label SELAI NANAS + kilau, BIKINAN NENEK · 2b Nenek duduk menunggu, uap roti panggang hilang: NENEK NUNGGUIN / ROTI KEBURU DINGIN! · 3 lap kotak-kotak dibungkuskan ke tutup, putar cepat, X: TETAP NGGAK GERAK! ·
4 Rani berjalan ke kanan Budi, toples direbahkan, tarik-tarikan (TARIK!), dua-duanya condong ke belakang: HAMPIR JATUH! · 5a Nenek berdiri, mengambil sendok dari gelas (SENDOK?) ·
5b-6 sisipan close-up: sendok diselipkan di bibir tutup, dicungkil (PSST!, bola udara masuk), dua jari memutar tutup dan mengangkatnya (TING!, DUA JARI!) · 7 dari balik bahu Budi raksasa: Nenek memegang toples terbuka (NENEK KOK / KUAT BANGET?) ·
8 Nenek menjelaskan: ikon otot dicoret (BUKAN TENAGA), bola udara mengitari toples (TAPI UDARA!) · 9a (dissolve) kilas balik sepia: Nenek menutup toples berasap di samping kompor (WAKTU MASIH PANAS) ·
9b (dissolve) penampang toples: termometer turun, isi menyusut, udara luar berkumpul dan menekan tutup (panah, DORONG!) · 10 sendok menyelip di sisi kiri tutup, celah, udara mengalir masuk (WUSS!), panah hilang ·
11 (dissolve) kamar mandi: gantungan tempel + handuk ditarik (NGGAK LEPAS), pinggir dicungkil (PSST!), COPOT! · 12a (dissolve) Nenek pulang membawa tas, Budi dan Rani melambai, toples baru di meja · 12b loop ke hook (waktu negatif, frame terakhir = frame 0).

## Aset baru (`web/env_toples.js`, palet `TSP`, tata letak `TSL`)
`drawToplesSelai` satu fungsi untuk toples dipegang/ditarik/dicungkil/dibuka/panas (`shrink`, `hot`, `lidUp`, `lidSpin`, `lidTilt`, `noLid`, `wrap` lap, `face`), `tutupSelai` + `drawTutupLepas`, `lapTutup`, `uapGaris`,
`drawSendokMakan`, `drawGelasSendok`, `udaraBola` (bola udara berwajah, panas/dingin), `drawPenampangToples` (dunia penampang: `hot`, `shrink`, `out`, `push`, `gap`, `inflow`), `drawOtot` (ikon tenaga), `mukaMerah`,
`kamarMandiBG`, `drawGantunganTempel` (`pull`, `pry`, `off`, handuk), `kilasBalik` (sepia + vinyet).
Dipakai ulang: dapur `dapurBack`/`dapurMeja` (env_listrik), `drawFridge`/`drawPot` (env_home), `drawStove`/`pushArrow`/`sfxText`/`mixC` (env_kerupuk), `drawPiringRoti`/`easeInOut3` + `RTP` lap (env_roti), `RANI` (env_nasi), `NENEK`/`drawTasNenek` (env_kipas).
Di `shots.js`: `dapur()` (set bersama), `budiJar` (pegangan + putaran meleset), `twistHand`, `reachLean` (lengan tokoh yang condong), `nenekBuka`, `penampangScene`, `hookScene`.

## Catatan teknis
- Jebakan nama global: `drawToples` (env_nyamuk), `drawSendok` dan `drawPenampang` (env_telur) sudah dipakai; episode ini memakai `drawToplesSelai`, `drawSendokMakan`, `drawPenampangToples`.
- Timing kata dari alignment hasil generate ElevenLabs (tanpa Scribe); `merge.json` menggabungkan "sepuluh" -> "10". 139/139 kata cocok setelah `tighten.py --keep .26` -> `mapwords.py` -> `snaponset.py`.
- Nenek tidak digambar di shot 4 (tarik-tarikan) supaya kepalanya tidak terpotong di tepi kanan; Rani berdiri di kanan Budi.
- `audio/vo.wav` tidak di-commit: buat ulang dengan `python ../../fakta-unik/tools/sync/tighten.py audio/vo_raw.mp3 --keep .26` dari folder episode sebelum `build.ps1`.
- Render ulang di Windows: `powershell -ExecutionPolicy Bypass -File fakta-unik/engine/tools/win/build.ps1 -Dir episodes/toples`; thumbnail `node thumb.js`.

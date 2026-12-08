# Naskah: Kucing dikasih susu malah mencret (dibuat 8-12-2026)

Bentuk cerita kedua puluh lima: **"kebaikan yang salah + ultimatum"** (tanpa taruhan, tanpa lelucon sisipan). Tiap sore Rani memberi semangkok susu ke kucing kampung supaya cepat gemuk; kucingnya doyan, habis dalam semenit.
Masalah dtk 8,0: besok paginya keset depan pintu kena mencret. Tekanan dtk 11,7: Ibu memberi peringatan, sekali lagi kucingnya nggak boleh mampir.
Usaha gagal: Rani mengira susunya basi, diganti susu baru, sekalian 2 mangkok. Besoknya mencret lagi, malah lebih parah. Rani bingung: "Padahal dia suka banget."
Jawaban (Ibu, dtk 28,0): doyan belum tentu cocok; banyak kucing dewasa nggak kuat gula susu. Waktu bayi ususnya bikin zat pencerna susu, begitu disapih zatnya makin sedikit (usus: enzim mengunyah gula susu, meteran turun).
Gula susu yang nggak kecerna menarik air ke usus, jadilah mencret (tetes air ditarik, usus menggembung, WUSHH).
Penutup: mangkok sekarang isi air putih, kucingnya tetap mampir, keset bersih. Loop: "Padahal dulu," -> hook dengan waktu negatif (kucing berjalan masuk, Rani memiringkan kotak susu).
Catatan retensi: jawaban inti dtk 28,0, mekanisme sampai 44,1, penutup + loop 5,8 dtk. Kata "banyak" (bukan "semua") disengaja: sebagian kucing dewasa masih kuat sedikit susu (lihat `SUMBER.md`).

## Naskah (`script.json`, 104 kata, suara final 49,32 dtk, video ±49,9 dtk)
0. Tiap sore, Rani ngasih semangkok susu ke kucing kampung, biar cepat gemuk.
1. Kucingnya doyan banget. Habis dalam semenit.
2. Tapi besok paginya, keset depan pintu kena mencret.
3. Ibu ngasih peringatan: sekali lagi, kucingnya nggak boleh mampir.
4. Rani curiga susunya basi. Diganti susu baru, sekalian 2 mangkok.
5. Besoknya, mencret lagi. Malah lebih parah.
6. Rani bingung: "Padahal dia suka banget."
7. Kata Ibu, doyan belum tentu cocok. Banyak kucing dewasa nggak kuat gula susu.
8. Waktu masih bayi, ususnya bikin zat pencerna susu. Begitu disapih, zatnya makin sedikit.
9. Gula susu yang nggak kecerna narik air ke usus. Jadilah mencret.
10. Sekarang mangkoknya isi air putih. Kucingnya tetap mampir. Padahal dulu,
    (loop ke kalimat 0)
Catatan: prompt suara menulis "dua" (bukan "2"); caption tetap "2" lewat `merge.json`.

## Shot (15)
0 hook (teras sore: Rani menuang susu dari kotak ke mangkok, kucing menjilat; TIAP SORE / SEMANGKOK SUSU / BIAR CEPAT GEMUK) · 1 close-up kucing menjilat, mangkok kosong, stopwatch 1 MENIT (DOYAN BANGET / HABIS!) ·
2 pagi, pintu terbuka, Ibu kaget melihat keset kotor + lalat (BESOK PAGINYA / KESET KENA MENCRET!) · 3 Ibu menuding, kucing menunduk telinga turun (PERINGATAN! / SEKALI LAGI... / NGGAK BOLEH MAMPIR) ·
4 Rani mengendus kotak (BASI?), kotak baru berkilau, dituang ke 2 mangkok (SUSU BARU / 2 MANGKOK!) · 5 keset makin parah, lalat bertambah, kucing rebah lemas (MENCRET LAGI / LEBIH PARAH!) ·
6 Rani menggaruk kepala, kucing menggesek kaki + hati (BINGUNG / PADAHAL SUKA BANGET) · 7a Ibu menyeringai (KATA IBU / DOYAN... / BELUM TENTU COCOK) · 7b dunia susu: gula susu berwajah licik, kucing dewasa meringis (KUCING DEWASA / NGGAK KUAT / GULA SUSU) ·
8a induk kucing menyusui 2 anak (WAKTU MASIH BAYI) · 8b usus: enzim mengunyah gula susu, lalu memudar, meteran ZAT PENCERNA SUSU turun (ZAT PENCERNA / DISAPIH / MAKIN SEDIKIT) ·
9 usus: tetes air ditarik ke gula susu, usus menggembung, semua tersapu (NGGAK KECERNA / NARIK AIR / MENCRET!) · 10a mangkok air putih, keset bersih, Rani mengelus kucing (AIR PUTIH / TETAP MAMPIR) · 10b loop -> frame 0.

## Aset
`web/env_kucing.js`: palet `KCP`, tata letak `KCL`; `terasKC` (teras rumah sore/pagi, pintu terbuka), `drawPotK`, `drawKeset` (bersih/kotor/makin parah + lalat), `drawNodaK`, `drawLalat`, `drawMangkokK` (susu/air), `drawKotakSusu` (lama/baru), `aliranSusu`,
`drawKucingK` (satu fungsi: jalan, minum, menjilat, duduk, rebah, menggesek, anak kucing, telinga turun; menghadap kiri), `hatiK`, `drawStopwatch`, dunia mikro `ususBG` + `drawLaktosa` + `hexK` + `drawEnzim` + `drawTetesK`, `drawMeterK`.
Rani dari env_nasi; Ibu preset lokal di `shots.js`.
Jebakan nama global baru: `KCP`, `KCL`, `terasKC`, `drawKeset`, `drawMangkokK`, `drawKotakSusu`, `aliranSusu`, `drawKucingK`, `hatiK`, `drawStopwatch`, `ususBG`, `drawLaktosa`, `drawEnzim`, `drawTetesK`, `drawMeterK`.
Jebakan teknis: kotak susu berputar di sekitar tangan; bagian bawah kotak mengarah ke kiri atas saat menuang, jadi tangan harus di kanan bawah wajah (`POUR_HAND` [480, 1250]) supaya kotak tidak menutupi wajah Rani.

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, satu generate. Timing dari alignment generate (tanpa Scribe), alur sama dengan Kumis.
`audio/vo.wav` tidak di-commit: buat ulang dengan `tighten.py audio/vo_raw.mp3 --keep .26` sebelum `build.ps1`.

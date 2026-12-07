# Naskah: Garam biar air cepat mendidih (dibuat 7-12-2026)

Bentuk cerita kedua puluh tiga: **"sukses palsu + tenggat"** (tanpa taruhan, tanpa lelucon sisipan). Budi menabur segenggam garam ke panci supaya airnya cepat mendidih; airnya langsung bergolak ("Tuh kan!"), tapi 3 detik kemudian diam lagi.
Tekanan dtk 12-16: bola mulai 5 menit lagi (TV hitung mundur 05:00) dan Budi belum makan (perut KRUCUK, mangkok kosong).
Usaha gagal kedua: tambah garam lagi, bergolak, diam lagi. Pembalikan: panci Rani di sebelahnya, tanpa garam sedikit pun, bertutup, malah mendidih duluan (tutup bergetar). Budi bengong memegang toples: "Garamku kurang?"
Jawaban (Rani): garam malah bikin air harus sedikit lebih panas buat mendidih (dua termometer AIR vs AIR + GARAM, garis didih naik sedikit). Gelembung tadi cuma kepancing keluar oleh butiran garam yang kasar (dunia mikro: kristal bergerigi, gelembung menempel lalu lepas, kristal larut). Airnya sendiri belum mendidih.
Panci Rani menang karena ditutup: panasnya nggak kabur ke udara (panah panas kabur dari panci terbuka, memantul di tutup).
Penutup: mi Budi akhirnya keasinan ("ASIN!"). Loop: "soalnya" -> hook dengan waktu negatif (Budi meraup garam dari toples).
Jawaban inti di dtk 27-31,9, penjelasan sampai 41,8, penutup + loop 3,2 dtk.

## Naskah (`script.json`, 101 kata, suara final 44,40 dtk, video 45,0 dtk)
0. Budi nabur garam segenggam ke panci, biar airnya cepat mendidih.
1. Airnya langsung bergolak. Budi: "Tuh kan!"
2. Tapi 3 detik kemudian, diam lagi. Nggak ada gelembung sama sekali.
3. Padahal bola mulai 5 menit lagi, dan Budi belum makan.
4. Budi nambah garam lagi. Bergolak, terus diam lagi.
5. Panci Rani di sebelahnya, tanpa garam sedikit pun, malah mendidih duluan.
6. Budi bengong: "Garamku kurang?"
7. Kata Rani, garam malah bikin air harus sedikit lebih panas buat mendidih.
8. Gelembung tadi cuma kepancing keluar sama butiran garam yang kasar. Airnya sendiri belum mendidih.
9. Panci Rani menang karena ditutup. Panasnya nggak kabur ke udara.
10. Mi Budi akhirnya keasinan, soalnya
    (loop ke kalimat 0)

## Shot (14)
0 hook (dapur: Budi menabur segenggam garam ke panci merah di kompor, garam berjatuhan: SEGENGGAM GARAM / BIAR CEPAT MENDIDIH) · 1 close-up panci meluap buih (BERGOLAK!), tarik mundur, Budi mengepal (TUH KAN!) ·
2 hitungan 1-2-3, buih surut, Budi mencondongkan badan (3 DETIK KEMUDIAN / DIAM LAGI / NGGAK ADA GELEMBUNG) · 3 TV dinding KICK OFF 05:00 hitung mundur, pan ke Budi memegang perut, mangkok kosong, KRUCUK! (BOLA 5 MENIT LAGI / BELUM MAKAN) ·
4 tabur kedua, meluap lalu diam (TAMBAH LAGI / BERGOLAK... / DIAM LAGI) · 5 pan ke panci Rani bertutup, Rani menyilang tangan, tutup bergetar + uap (PANCI RANI / TANPA GARAM / MENDIDIH DULUAN!) ·
6 Budi bengong mengangkat toples garam (GARAMKU KURANG?) · 7a Rani menunjuk panci Budi (KATA RANI) · 7b dua termometer AIR vs AIR + GARAM, garis didih naik sedikit (BUTUH LEBIH PANAS / SEDIKIT) ·
8a dunia mikro: kristal garam kasar berwajah, gelembung menempel lalu lepas, kristal larut (CUMA KEPANCING / BUTIRAN KASAR) · 8b panci Budi tenang + termometer di bawah garis (BELUM MENDIDIH) ·
9 panas kabur dari panci terbuka, memantul di tutup panci Rani (DITUTUP / PANASNYA NGGAK KABUR, KABUR!) · 10a Budi makan mi, ASIN! (KEASINAN!) · 10b loop: Budi meraup garam dari toples -> frame 0.

## Aset
`web/env_garam.js`: palet `GMP`, tata letak `GML`; `drawPanciAir` (satu fungsi: air tenang/bergolak/buih meluap/garam mengendap, tutup + getar), `drawGaramToples`, `garamJatuh`, `garamGenggam`, `drawTVBola` (hitung mundur), `drawMangkokMi`, `drawTermoDidih`, dunia mikro `airMikroBG` + `drawKristalGaram` + `gelembungMikro`, `panahPanas`.
Dapur: `dapurBack`/`dapurMeja` (env_listrik) + `drawStove` (env_kerupuk) dua kompor. Rani dari env_nasi.
Jebakan nama global baru: `GMP`, `GML`, `drawPanciAir`, `drawGaramToples`, `garamJatuh`, `garamGenggam`, `drawTVBola`, `drawMangkokMi`, `drawTermoDidih`, `airMikroBG`, `drawKristalGaram`, `gelembungMikro`, `panahPanas`.

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, satu generate (~738 kredit). Timing dari alignment generate (tanpa Scribe): `scribe_raw.json` -> `tighten.py audio/vo_raw.mp3 --keep .26` -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json`.
`audio/vo.wav` tidak di-commit: buat ulang dengan `tighten.py audio/vo_raw.mp3 --keep .26` sebelum `build.ps1`.

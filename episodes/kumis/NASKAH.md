# Naskah: Kumis dicukur biar cepat tebal (dibuat 8-12-2026)

Bentuk cerita kedua puluh empat: **"rahasia yang ketahuan"** (tanpa taruhan, tanpa lelucon sisipan). Tiap pagi Budi diam-diam mencukur kumis tipisnya pakai silet Bapak supaya cepat tebal.
Bukti palsu dtk 4,9-11,7: hari ketiga dirabain kasar ("Tuh kan, mulai tebal!"), di cermin kelihatan lebih hitam.
Tekanan dtk 11,7-23,4: silet itu punya Bapak, Bapak heran siletnya cepat tumpul; Budi malah nyukur pagi dan malam; akhirnya silet disembunyikan Bapak.
Pembalikan: seminggu nggak dicukur, kumis tumbuh lagi tipis, persis foto sebulan lalu (dua foto polaroid). Budi bengong: "Lho, kok balik?"
Jawaban (Rani, dtk 31,6): silet cuma memotong ujung, akar di bawah kulit nggak kesentuh (penampang kulit). Ujung yang tadinya runcing jadi tumpul: terasa kasar dan tampak lebih hitam (makro satu helai).
Payoff: kumis tebal urusan umur; foto Bapak seumuran Budi kumisnya juga tipis (foto sepia "BAPAK, DULU"). Penutup: Budi beli silet sendiri. Loop: "Soalnya," -> hook dengan waktu negatif (tangan Budi mengambil silet dari wastafel).
Catatan retensi: jawaban inti mulai dtk 31,6, penjelasan sampai 43,5, payoff foto + loop 9,4 dtk.

## Naskah (`script.json`, 111 kata, suara final 52,29 dtk, video 52,9 dtk)
0. Tiap pagi, Budi diam-diam nyukur kumis tipisnya, biar cepat tebal.
1. Hari ketiga, dirabain, kasar. "Tuh kan, mulai tebal!"
2. Di cermin juga kelihatan lebih hitam.
3. Masalahnya, dia pakai silet Bapak, dan Bapak mulai heran siletnya cepat tumpul.
4. Budi makin semangat: nyukur pagi dan malam.
5. Sampai akhirnya, siletnya disembunyiin Bapak.
6. Seminggu nggak dicukur, kumis Budi tumbuh lagi. Tipis. Persis kayak sebulan lalu.
7. Budi bengong: "Lho, kok balik?"
8. Kata Rani, silet cuma motong ujungnya. Akarnya di bawah kulit nggak kesentuh sama sekali.
9. Ujung rambut yang tadinya runcing jadi tumpul, makanya kerasa kasar dan kelihatan lebih hitam.
10. Kumis tebal itu urusan umur. Foto Bapak seumuran Budi? Kumisnya juga tipis.
11. Besoknya, Budi beli silet sendiri. Soalnya,
    (loop ke kalimat 0)

## Shot (17)
0 hook (kamar mandi: Budi menyapu busa di kumis dengan silet, dua sapuan; TIAP PAGI / NYUKUR KUMIS / BIAR CEPAT TEBAL) · 1 kalender hari ke-3, jari meraba kumis, KRESEK (HARI KETIGA / KASAR! / MULAI TEBAL!) ·
2 sudut pandang cermin, lingkaran kuning di kumis (DI CERMIN / LEBIH HITAM) · 3a Budi mengambil silet, label PUNYA BAPAK (MASALAHNYA... / SILET BAPAK) · 3b Bapak di pintu memegang silet tumpul (BAPAK HERAN / KOK CEPAT TUMPUL?) ·
4 sapuan pagi lalu malam (MAKIN SEMANGAT / PAGI / MALAM) · 5 Bapak menyembunyikan silet (SAMPAI AKHIRNYA... / DISEMBUNYIIN!) · 6a kalender seminggu, kumis tumbuh tipis (SEMINGGU / TUMBUH LAGI / TIPIS.) ·
6b dua foto polaroid sekarang vs sebulan lalu (SAMA PERSIS) · 7 cermin (BENGONG / LHO, KOK BALIK?) · 8a Rani di pintu (KATA RANI) · 8b penampang kulit: silet memotong ujung, akar aman (CUMA UJUNGNYA / DI BAWAH KULIT / NGGAK KESENTUH) ·
9 makro satu helai: ujung runcing dipotong jadi tumpul (RUNCING / TUMPUL / KASAR / LEBIH HITAM) · 10a (KUMIS TEBAL / URUSAN UMUR) · 10b foto sepia BAPAK, DULU, kumis tipis dilingkari (SEUMURAN BUDI / JUGA TIPIS) ·
11a Budi memegang paket silet baru (BESOKNYA / BELI SENDIRI) · 11b loop: tangan mengambil silet dari wastafel -> frame 0.

## Aset
`web/env_kumis.js`: palet `KMP`, tata letak `KML`, `KM_S`, `KM_HEAD`; `kamarMandiBG` (kamar mandi, pintu, jendela pagi/malam, kalender), `wastafelFG` (wastafel, gelas sikat gigi, sabun, botol BUSA, silet di meja), `drawSilet` (opsi tumpul), `drawPaketSilet`,
`drawKumis` (tipis / pangkal hitam / busa / tebal / sepia), topi kustom `hatBudiK` + `hatBapak`, preset `BAPAK` (tokoh baru, berkumis tebal), penampang `PK` + `penampangKulit`, `drawHelai`, `drawJariBesar`, `makroBG`, `drawFotoLama`.
Rani dari env_nasi; `drawTuft` dari env_cicak; set dari env_jemur.
Jebakan nama global baru: `KMP`, `KML`, `KM_S`, `KM_HEAD`, `BAPAK`, `PK`, `drawSilet`, `drawKumis`, `drawHelai`, `drawFotoLama`, `makroBG`.
Jebakan teknis: lengan digambar SEBELUM kepala, jadi jari yang meraba kumis digambar di callback `front` (kalau tidak, tertutup kepala).

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, satu generate (~829 kredit). Timing dari alignment generate (tanpa Scribe): `scribe_raw.json` -> `tighten.py audio/vo_raw.mp3 --keep .26` -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json`.
`audio/vo.wav` tidak di-commit: buat ulang dengan `tighten.py audio/vo_raw.mp3 --keep .26` sebelum `build.ps1`.

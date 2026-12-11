# Naskah: Kecoak terbang ke muka, katanya ngincer orang yang takut (11-12-2026, disetujui pemilik, SUDAH DIRENDER 66,4 dtk)

Mengikuti **resep v8**: hewan kecil di rumah (4 dari 4 berhasil, rata-rata 555K). Dipilih pemilik dari usulan 11-12.
"Penonton yang menonton ini juga mengalami: kecoak terbang ke arahnya, lalu panik dan teriak." (hampir semua orang; lelucon "kecoak tahu siapa yang paling takut" dikenal luas).

Saringan v8: Q1 ya · Q2 ya ("kecoak ngincer orang yang paling takut") · Q3 ya (kecoak melayang tepat di depan muka) · Q4 sedang (jangan ngibas, minggir) · Q5 ya (kena helm, kena muka Rani si pengejek).

Bentuk cerita kedua puluh sembilan "pengejek kena batunya": Budi menyembunyikan takut (kacamata hitam, dada dibusungin) dan melindungi diri (helm) sambil ngibas, kecoak tetap ke mukanya;
Rani yang tidak takut sama sekali ngibas pakai koran, kecoak ke muka Rani (pembalikan: bukan soal takut); Ibu tidak ngibas, minggir selangkah, kecoak lewat, ditutup ember.
Penjelasan 3 kalimat (tidak tahu takut; bulu halus di ujung badan merasakan angin; dikibas = badai, kaget, loncat, melayang; terbang payah, meluncur ke depan) + perbandingan pesawat kertas.
Tanpa taruhan, tanpa tenggat, tokoh inti saja. Loop: "Besok malamnya, ada kecoak lagi di tembok. Budi refleks ngambil sapu, dan" -> kalimat 0.

## Naskah (`script.json`, 154 kata)
0. Kecoak ini terbang lurus ke muka Budi.
1. Rani ngakak: "Kecoak itu tahu siapa yang paling takut. Makanya kamu yang diincer."
2. Budi pura-pura berani. Kacamata hitam, dada dibusungin, sapu diayun ke tembok.
3. Kecoaknya loncat, terbang lagi. Ke muka Budi.
4. Budi pakai helm, terus ngibas pakai handuk.
5. Terbang lagi. Nempel di kaca helm.
6. Rani nggak sabar. Dia nggak takut sama sekali, ngibas pakai koran.
7. Kecoaknya terbang... ke muka Rani.
8. Ibu masuk, nggak ngibas apa-apa. Cuma minggir selangkah. Kecoaknya lewat, mendarat di lantai, ditutup ember.
9. Ibu cuma bilang: "Dia nggak ngincer siapa-siapa. Dia kaget."
10. Jadi begini. Kecoak nggak tahu kamu takut atau nggak. Di ujung badannya ada bulu halus yang ngerasain angin, sepelan apa pun.
11. Sapu diayun, koran dikibas, buat dia itu badai. Dia kaget, loncat, melayang.
12. Terbangnya payah, cuma meluncur ke depan, kayak pesawat kertas. Yang paling dekat sambil ngibas, ya itu yang ketabrak.
13. Besok malamnya, ada kecoak lagi di tembok. Budi refleks ngambil sapu, dan
    (loop ke kalimat 0)

## Shot (final, `web/shots.js`, 20 shot)
0 hook (0-2,5): kecoak bersayap meluncur ke muka Budi (BRRRT), AAAA!, kecoak di muka. Waktu negatif: Budi ambil sapu yang bersandar, angkat, ayun ke tembok (TAK!), kecoak lepas (dipakai loop) ·
1 Rani ngakak (HAHAHA), gelembung radar "TAKUT" mengunci Budi, Budi panik dengan kecoak di muka, "DIINCER!" ·
2 kacamata hitam turun (o.shades), dada dibusungin (glint), sapu diangkat lalu diayun ke tembok (TAK!) · 3 kecoak loncat (TEP!), meluncur ke muka Budi, kacamata terlempar, sapu jatuh, AAAA! ·
4 helm dipasang (KLEK), ngibas handuk (WUSH WUSH, garis angin) · 5 kecoak meluncur, nempel di kaca helm (TAK!) ·
6 Rani ngibas pakai koran ke kecoak di tembok, "NGGAK TAKUT", PLAK! PLAK! · 7 "SLOW MOTION" kecoak meluncur pelan ke muka Rani, KYAAA!, Budi licik ·
8 Ibu masuk, "NGGAK NGIBAS", "MINGGIR" selangkah, garis putus-putus lintasan, kecoak lewat, mendarat di lantai, ember ditelungkupkan (TUNG!) · 9 Ibu: "NGGAK NGINCER", "DIA KAGET", ember bergetar (tuk tuk) ·
10a radar "TAKUT?" disilang "NGGAK TAHU" · 10b kecoak raksasa, ekor (cerci) menyala "UJUNG BADAN", portal ke ekor · 10c dunia mikro: dua cerci penuh bulu halus, "BULU HALUS", angin pelan, "SEPELAN APA PUN", sinyal ke badan ·
11a sapu dan koran raksasa lewat, bulu terhempas, "BADAI!" · 11b kecoak di tembok "!", "KAGET", "LONCAT", "MELAYANG" ·
12a "PAYAH", lintasan putus-putus lurus, "LURUS KE DEPAN" · 12b pesawat kertas di lintasan yang sama, "PESAWAT KERTAS" · 12c Budi ngibas handuk paling dekat (lingkaran kuning "PALING DEKAT", "SAMBIL NGIBAS"), Rani dan Ibu diam, pesawat kena kaca helm (TUK!) ·
13a "BESOK MALAM", kecoak lagi di tembok, Budi kaget, sapu bersandar · 13b loop: "Budi refleks ngambil sapu, dan" -> hook waktu negatif, frame terakhir = frame 0.
Klaim "kecoak nggak bisa belok" sengaja tidak dipakai (sumber tidak cukup kuat, lihat `SUMBER.md`).

## Aset baru (`web/env_kecoak.js`)
Palet `KCP`, tata letak `KCL` (jendela `JL.win[0]` digeser ke 1180 supaya tembok kecoak bersih). `drawKecoak` satu fungsi (tampak atas: diam/jalan/terbang bersayap/kaget/pusing, cerci + bulu disorot),
`jejakTerbang`, `lintas` (lintasan meluncur), kacamata hitam lewat pembungkus `drawFace` (`o.shades` 0..1), `drawKoran`, `drawHandukKibas`, `drawEmberT` (ember telungkup), `drawPesawat`, `drawRadar`, `anginGaris`,
dunia mikro `cerciBG` (bulu halus tertiup angin pelan sampai badai, sinyal saraf), `drawHelmProp` (dari Ikan goreng).
Dipakai ulang: `rumahBG` (env_jemur, malam), `drawSapu` (env_semut), `hatHelm` (env_ikan), `RANI` (env_nasi). Jebakan nama: `pathAt` sudah ada di env_semut.js (dipakai `jalurKC`); `drawFace` dibungkus di env_kecoak.js untuk kacamata.

## Suara
ElevenLabs eleven_v4, Jonathan Wiratama, 551 kredit, 72,6 dtk mentah. Timing kata dari Scribe (154/154). `tighten.py --keep .22 --target 65.8` (atempo 1,052).
`audio/vo.wav` tidak di-commit: buat ulang dengan `python ../../fakta-unik/tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 65.8` sebelum `build.ps1`.

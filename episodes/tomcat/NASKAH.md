# Naskah: [VERSI 3D] Tomcat ditepok, kok besoknya melepuh? (23-12-2026, episode 3D kedelapan)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: hewan kecil di rumah.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi nomor 1-5 untuk 24-26 Des").
"Penonton yang menonton ini juga melakukan/mengalami: ada serangga hinggap, langsung ditepok."

Saringan v8: Q1 ya (serangga hinggap = ditepok) · Q2 ya ("itu digigit") · Q3 ya (tepukan di leher, frame 0) · Q4 ya (leher lalu pipi melepuh) · Q5 ya (balas dendam 3 ekor, pipi ikut kena).

Bentuk cerita ke-53 "balas dendam yang salah": makin banyak yang ditepok, makin banyak kulit yang kena. Pembanding: Rani cuma niup dan cuci sabun, lengannya mulus.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Malam berikutnya, Budi udah siap kertas. Tapi begitu ada yang jalan di lehernya, refleks," -> kalimat 0 (waktu negatif: tomcat jalan di leher, tangan terangkat).

## Naskah (`script.json`, 140 kata, 63,4 dtk)
0. Budi nepok tomcat di lehernya, besoknya lehernya melepuh.
1. Kata Rani: "Digigit itu. Kamu telat nepoknya!"
2. Padahal tomcatnya langsung gepeng. Kapan gigitnya?
3. Malam kedua, Budi balas dendam. Ada 3 di tembok dekat lampu, ditepok semua pakai tangan.
4. Tangannya cuma dilap ke celana, terus dipakai garuk pipi. Besoknya, pipinya ikut melepuh.
5. Giliran Rani yang kedatangan, jalan di lengannya. Budi udah siap nepok.
6. Rani malah niup pelan. Fuh. Terus lengannya dicuci pakai sabun.
7. Dua hari kemudian, lengan Rani mulus-mulus aja.
8. Jadi begini. Tomcat itu nggak gigit, nggak nyengat juga. Racunnya ada di dalam badannya.
9. Begitu ditepok, badannya pecah, racunnya tumpah ke kulit. Makin digosok, makin ke mana-mana.
10. Kayak nepok saus sachet di leher sendiri. Yang belepotan ya kamu.
11. Jadi kalau ada yang hinggap, tiup aja, atau naikin ke kertas.
12. Malam berikutnya, Budi udah siap kertas. Tapi begitu ada yang jalan di lehernya, refleks,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "tomcat" ditulis apa adanya; "sachet" ditulis `saset` di prompt suara, caption tetap `sachet`.

## Judul
1. Tomcat Ditepok, Kok Besoknya Melepuh? #shorts  (rekomendasi)
2. Digigit Tomcat? Padahal Udah Gepeng #shorts
3. Ada Tomcat di Leher, Jangan Ditepok #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 24-26 Des = 2.288 kredit). Timing kata dari alignment hasil generate (140/140 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 50 bunyi, 7,8 per 10 dtk (puncak 11), tutup 0%, p95 -15,6 dB.
- Aset: `web/tomcat3d.js` (tomcat3, titikLeher, racun3, lepuhLeher, lepuhPipi, lampuDinding3, kertas3, lup3, mandi3, wastafel3, busa3, sachet3, nodaSaus, cipratan3, dan 2D angin2, tomcat2, kulit2, tangan2), `ruang3d.js`, `bantu3d.js`.
- Shot (17): hook tepok leher (0), "digigit itu" (1), gepeng, kapan gigitnya (2), balas dendam 3 ekor (3), lap celana + garuk pipi (4), hinggap di lengan Rani (5), ditiup + dicuci sabun (6), lengan mulus (7), penampang tomcat (8), badan pecah + racun menyebar (9), saus sachet (10), tiup / kertas (11), loop (12).
- Render: `build.ps1 -Dir episodes/tomcat`; sampul `node thumb.js`.

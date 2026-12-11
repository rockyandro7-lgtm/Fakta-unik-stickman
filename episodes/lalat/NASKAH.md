# Naskah: Lalat cuma hinggap sebentar, terus gosok-gosok tangan (dibuat 11-12-2026)

Mengikuti **resep v8** (`fakta-unik/reference/resep-naskah-v8.md`): hewan kecil di rumah (4 dari 4 berhasil). Dipilih pemilik dari usulan 11-12.
"Penonton yang menonton ini juga mengalami: makanannya dihinggapi lalat lalu tetap dimakan karena cuma sebentar." (hampir semua orang).
Keyakinan umum: lalat cuma hinggap sebentar, nggak apa-apa; gosok tangan dianggap lucu/sopan (ejekan Rani).

Bentuk cerita kedua puluh enam "pengamatan iseng": Budi netesin teh manis untuk menguji lalat; pembalikan = Ibu menunjuk tong sampah (lalat yang sama).
Tokoh inti saja (Budi, Rani, Ibu), tanpa taruhan, tanpa tenggat. Penjelasan "Jadi begini" 2 kalimat + satu perbandingan (nyicip sambal pakai jari habis megang tong sampah).
Loop: "Tapi buat Budi, udah telat. Soalnya tadi," -> kalimat 0 "Lalat ini cuma hinggap sedetik...".

## Naskah (`script.json`, 154 kata, 64,5 dtk)
0. Lalat ini cuma hinggap sedetik di nasi goreng Budi, terus gosok-gosok tangan.
1. Rani ngakak: "Sopan dia, Bud. Cuci tangan dulu sebelum makan."
2. Budi ngibas sekali, lalatnya pergi. "Santai, cuma hinggap bentar."
3. Tapi lalatnya balik ke titik yang sama, dan gosok tangan lagi.
4. Budi penasaran. Dia netesin teh manis di ujung meja.
5. Lalatnya jalan di meja, cuek. Begitu kakinya nginjek teh, mulutnya langsung keluar.
6. Ternyata lalat nyicip pakai kaki. Sekali injak, dia udah tahu itu makanan atau bukan.
7. Terus Ibu nunjuk tong sampah di pojok. Lalat yang sama, barusan dari situ.
8. Budi berhenti ngunyah.
9. Jadi begini. Kaki lalat penuh bulu kecil buat nyicip, dan bulu itu bawa apa aja yang barusan dia injak.
10. Gosok tangan itu dia lagi bersihin kakinya, biar bisa nyicip lagi. Di atas nasi kamu.
11. Kayak nyicip sambal pakai jari habis megang tong sampah, terus jarinya dilap di piringmu.
12. Ibu nutup nasinya pakai tudung saji. Tapi buat Budi, udah telat. Soalnya tadi,
    (loop ke kalimat 0)

## Shot (14)
0 hook makro: lalat terbang dari tong sampah (waktu negatif), hinggap di nasi goreng, gosok tangan (1 DETIK, SREK SREK) · 1 Rani ngakak (SOPAN!) ·
2 Budi ngibas, lalat pergi, Budi makan (NYAM) · 3 lalat balik ke titik yang sama (LAGI!) · 4 Budi meneteskan teh di ujung meja (TES) ·
5 makro: lalat jalan, kaki menyala saat menginjak teh, belalai keluar (SLURP!) · 6 dunia mikro kaki: LIDAH DI KAKI, ikon MAKANAN/BUKAN ·
7 Ibu masuk menunjuk tong sampah, jejak terbang putus-putus + bayangan lalat · 8 Budi berhenti ngunyah (!!!) ·
9 mikro: BULU PERASA + kuman menempel, gelembung ingatan tong sampah · 10 makro gosok: kotoran jatuh ke nasi, kamera mundur (DI NASI KAMU) ·
11 analogi: Rani nyicip sambal pakai jari, jarinya dilap di piring Budi (EEH!) · 12 Ibu menutup tudung saji, Budi hijau (KRUCUK, TELAT) · 13 loop.

## Aset
`web/env_lalat.js` (palet `LLP`, tata letak `LL`): `drawMejaL`, `drawLalatB` (satu fungsi: hinggap/gosok/belalai/terbang/jalan/kaki menyala/bulu/kotoran),
`drawTetesTeh`, `tetesJatuh`, `drawTudung`, `drawCobek`, `drawKuman`, `mikroLalatBG`, `drawKakiMikro` + `hairEnds`, `jalurTerbang`, `bez`, `drawSendokL`, `ikonCek`.
Jendela siang: `JMP.sky`/`skyDk`/`cloud` ditimpa di env_lalat.js. Dipakai ulang: `rumahBG` (env_jemur), `drawTongSampah` (env_nyamuk), `RANI` (env_nasi).

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, 68,9 dtk mentah (527 kredit). Timing: Scribe (154/154 kata).
`tighten.py audio/vo_raw.mp3 --keep .22` (tanpa atempo, 63,9 dtk). `audio/vo.wav` tidak di-commit: buat ulang dengan perintah itu sebelum `build.ps1`.

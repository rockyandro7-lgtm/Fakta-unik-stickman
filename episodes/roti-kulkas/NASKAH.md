# Naskah: Roti tawar di kulkas malah cepat keras (dibuat 3-12-2026)

Bentuk cerita kedelapan belas: **"janji yang terancam + dua trik gagal"** (tanpa taruhan, tanpa lelucon sisipan). Roti tawar Budi baru dua hari di kulkas tapi keras kayak papan;
Rani yakin kulkas "nyedot air". Ketegangan dtk 4-12: setengah jam lagi lima teman datang menagih roti isi yang Budi janjikan, warung belum buka, rotinya tinggal sebungkus.
Dua trik berbasis "tambah air" gagal (disemprot air: luar lembek dalam keras; dibungkus lap basah: lepek, tetap keras). Pembalikan: Ibu lewat, menaruh selembar di teflon panas
**tanpa air**; Budi panik "dipanasin malah makin kering"; bolak-balik sebentar, rotinya empuk lagi. Rani melongo: nggak ada air setetes pun.
Jawaban (narator): roti keras bukan kering, airnya masih ada tapi kekunci oleh tepung yang merapat saat dingin, paling cepat di suhu kulkas; dipanasin, kuncinya lepas.
Satu analogi benda sehari-hari (nasi dingin keras, dikukus pulen lagi), lalu penutup pendek (roti isi ludes, sisanya masuk freezer) dan loop.

## Naskah (`script.json`, 137 kata)
0. Roti tawar ini baru dua hari di kulkas, udah keras kayak papan.
1. Rani ngakak: "Kulkas nyedot airnya, Bud. Kering itu."
2. Setengah jam lagi, lima temannya datang nagih roti isi yang Budi janjiin.
3. Warung belum buka, rotinya tinggal sebungkus ini.
4. Budi semprot pakai air. Luarnya lembek, dalamnya tetap keras.
5. Dibungkus lap basah, malah lepek, tetap keras.
6. Ibu lewat, ngambil selembar, terus ditaruh di teflon panas. Tanpa air.
7. Budi panik: "Bu, dipanasin malah makin kering!"
8. Bolak-balik sebentar, rotinya empuk lagi, kayak baru beli.
9. Rani melongo. Nggak ada air setetes pun.
10. Jadi begini. Roti keras itu bukan kering. Airnya masih ada, cuma kekunci.
11. Begitu dingin, tepungnya merapat dan mengunci air. Paling cepat justru di suhu kulkas.
12. Dipanasin, kuncinya lepas. Kayak nasi dingin yang keras, dikukus pulen lagi.
13. Roti isinya ludes. Sisanya masuk freezer, biar beku sekalian, soalnya Budi masih ingat,
    (loop ke kalimat 0)

## Shot (24)
0 hook (dapur: Budi membenturkan roti ke meja, TOK! x4, menunjuk kulkas saat "kulkas"; waktu negatif = Budi mengambil roti dari kulkas lalu melangkah ke meja) ·
1 Rani ngakak, awan pikiran: kulkas menyedot air dari roti lewat sedotan, roti retak (KULKAS NYEDOT AIR? / KERING!) ·
2 latar dapur kabur, Budi raksasa + HP grup "Roti isi" (chat 3 teman, Budi "AMAN!"), 30 MENIT LAGI / 5 TEMAN DATANG / NAGIH ROTI ISI ·
3a Budi lari ke warung, papan TUTUP jatuh saat "belum", kaget angkat tangan · 3b bungkus roti diangkat: TINGGAL SEBUNGKUS ·
4a irisan berdiri di piring disemprot (PSST x3) · 4b sisipan close-up: ditekan pinggirnya NYEK (lembek), diketok tengahnya TOK TOK (inti keras terlihat) ·
5a irisan dibungkus lap basah, ditepuk · 5b sisipan: irisan lepek terkulai, diketok TOK, tetap keras ·
6a Ibu masuk dari kanan, mengambil selembar dari bungkus · 6b roti dijatuhkan ke teflon panas (TAP), tetes air dicoret: TANPA AIR ·
7 Budi panik memegang kepala, awan pikiran roti mengering di atas kompor (KRAK!) · 8a Ibu membalik roti dua kali (SRET!) ·
8b sisipan: roti hangat ditekan, mantul BOING!, wajah bangga: EMPUK LAGI! / KAYAK BARU BELI · 9 Rani melongo menunjuk teflon: NGGAK ADA AIR SETETES PUN ·
10a (portal) roti keras berwajah datar, zoom masuk · 10b dunia mikro: rantai pati + tetes air bergembok KLIK (BUKAN KERING / AIRNYA MASIH ADA / CUMA KEKUNCI) ·
11a (dissolve) dingin: rantai pati merapat dan mengunci tetes air · 11b papan suhu: FREEZER beku, KULKAS paling cepat mengeras, MEJA pelan ·
12a dipanasin: gembok lepas KLIK KLIK, rantai mengendur · 12b sisipan analogi: mangkuk nasi dingin diketok TOK, masuk dandang, keluar pulen beruap ·
13a lima teman makan roti isi di dapur, ludes (NYAM NYAM) · 13b (dissolve) close-up freezer: sisa roti didorong masuk, berembun es ·
13c loop ke hook (waktu negatif, frame terakhir = frame 0). Durasi akhir 64,7 dtk.

## Aset baru (`web/env_roti.js`, palet `RTP`, tata letak `RTL`)
`drawRoti` satu fungsi untuk roti biasa/keras/basah (`wet`, `core` inti keras terlihat)/lepek (`droop`, ditekuk per pita)/panggang (`toast`)/ditekan (`press`)/digigit/beku (`frost`)/beruap/berwajah,
`drawRotiIsi`, `drawBungkusRoti` (isi `n`, berwajah, beku), `drawPiringRoti` (tumpukan / remah), `drawBotolSemprot` + `semprotMulut` + `kabutSemprot`, `drawLapBasah` (`wrap`),
`drawTeflon` (`dir`, `heat`, isi lewat callback), `warungTutupBG` + `drawPapanTutup`, `drawHPKelompok` (chat grup), `hatTopi`, `hatKerudungW`, `TEMAN` (lima teman),
`drawFreezerBuka`, dunia mikro `remahBG` + `drawGembok` + `drawPati` + `mikroPati` (`k` rapat, `lock`, `open`, `cold`), `drawTermoRoti` (papan tiga suhu), `drawMangkukNasi`, `drawSedotan`, `drawAwanPikir`.
Dipakai ulang: dapur `dapurBack`/`dapurMeja` (env_listrik), `drawFridge` (env_home), `drawStove`/`drawDandang` (env_kerupuk), `RANI` (env_nasi), `glint` (fx_v5).
Di `shots.js`: `dapur()` (set bersama, opsi `pan: false`), `rotiTeflon`, `rotiDi`, `lengan` (lengan dari luar layar untuk sisipan), `hookScene`.

## Catatan teknis
- Jebakan nama: `drawSutil` dan `drawBotolMinyak` (env_nasi), `drawThermo` (env_home), `drawTermoPisang`, `drawTermoKilat`, `drawTermoMinyak`, `drawTermoRuang` sudah ada; termometer papan episode ini `drawTermoRoti`.
- Lengan tokoh digambar sebelum kepala, meja, dan teflon: tangan Ibu di teflon memakai `armLen: 1.6` dan target lebih tinggi supaya tidak tertutup wajan.
- Gagang teflon arah kiri (`dir: -1`) dipendekkan supaya tidak menabrak wajah Rani di shot 9; shot 13a menyembunyikan teflon (`pan: false`) supaya wajah teman paling kanan terlihat.
- Di waktu negatif hook, roti dipegang di samping dada (`P_IN`), bukan di depan wajah.
- Fungsi `puff` error bila radius negatif, jadi hook yang diputar dengan waktu negatif memakai `te = tl + 100` untuk animasi lingkungan.
- Render ulang di Windows: `powershell -ExecutionPolicy Bypass -File fakta-unik/engine/tools/win/build.ps1 -Dir episodes/roti-kulkas`; thumbnail `node thumb.js`.

# Naskah: AC diset 16 derajat biar cepat dingin (dibuat 2-12-2026)

Bentuk cerita ketujuh belas: **"uji dua kamar"** (tanpa taruhan, tanpa lelucon sisipan). Budi menyalakan AC dan memencet remote sampai 16 derajat;
Rani di kamar sebelah memakai AC yang sama tapi cuma 25. Ketegangan dtk 6-17: Budi menaruh termometer di dua kamar untuk membuktikan kamarnya duluan dingin.
Pembalikan (dtk 17-36, split screen): 5 menit dua-duanya 30, 10 menit dua-duanya 28 (Budi mengetok termometer, dikira rusak), 20 menit dua-duanya 25;
AC Rani langsung kalem, AC Budi ngebut terus. Sejam kemudian Budi menggigil berselimut dan meteran prabayar bunyi tit-tit-tit.
Jawaban (Rani): angka di remote itu tujuan, bukan gas; 16 atau 25 turun sama cepat, bedanya yang 16 nggak pernah sampai jadi nggak pernah berhenti.
Satu analogi (ojek "ke ujung kota" tidak jadi ngebut, cuma kebablasan), lalu loop. Penjelas: Rani (Ibu tidak muncul).
Uji ulang topik AC dengan hook stickman (Freon Habis kalah karena pembuka infografis).

## Naskah (`script.json`, 131 kata)
0. Budi nyalain AC, terus mencet tombolnya sampai 16 derajat, biar kamarnya cepat dingin.
1. Di kamar sebelah, Rani pakai AC yang sama, tapi cuma pasang 25.
2. Budi naruh termometer di dua kamar, mau buktiin kamarnya duluan adem.
3. Lima menit, dua-duanya turun ke 30.
4. Sepuluh menit, dua-duanya 28, Budi ngetok-ngetok termometernya, dikira rusak.
5. Dua puluh menit, kamar Rani sampai 25, dan AC-nya langsung kalem.
6. Kamar Budi juga 25, tapi AC-nya terus ngebut.
7. Sejam kemudian, Budi menggigil pakai selimut, dan meteran listrik bunyi tit-tit-tit.
8. Kata Rani, angka di remote itu tujuan, bukan gas.
9. Mau 16 atau 25, suhunya turun sama cepat. Bedanya, yang 16 nggak pernah sampai, jadi nggak pernah berhenti.
10. Kayak bilang ke ojek, "Ke ujung kota", ojeknya nggak jadi ngebut, kamu cuma kebablasan.
11. Sekarang remote AC Budi dipegang Rani, gara-gara siang itu,
    (loop ke kalimat 0)

## Shot (16)
0 hook (kamar Budi siang terik, hawa panas: Budi mengacungkan remote, AC tidur bangun, angka turun 24 -> 16, kamera ke remote lalu ke layar AC, angin) ·
1 kamera geser menembus sekat ke kamar Rani (bip sekali, 25), lalu mundur memperlihatkan dua kamar: 16° = 25° ·
2 rumah potongan: Budi menempel termometer di kamarnya, puff pindah ke kamar Rani, menempel kedua, puff kembali dan menunjuk "duluan" ·
3 split screen 5 menit (dua-duanya 30) · 4a split 10 menit (28, "SAMA!") · 4b close-up: Budi mengetok termometer (TOK TOK), tanda tanya ·
5 split 20 menit: dua-duanya 25, AC Rani kalem (centang) · 6 kamar Budi: termometer lewat 25, kamera naik ke AC yang ngebut (gemetar, layar 16 berkedip) ·
7a (dissolve) sejam kemudian: Budi terbungkus selimut, napas berembun, AC berbunga es, 19° · 7b tembok luar: meteran prabayar 0,9 kWh berbunyi TIT x3, unit luar Budi menderu, unit Rani tidur ·
8 Rani mengambil remote: bendera TUJUAN, lalu pedal GAS dicoret · 9a (match) papan: dua termometer SET 16 dan SET 25 turun bersamaan ·
9b 25 berhenti (centang, unit tidur), 16 berhenti di ~20 dengan celah ke bendera 16 + tanda tanya, unit luar menderu ·
10 jalan: Budi membonceng ojek "KE UJUNG KOTA!", speedometer tetap 40, melewati rumah = kebablasan · 11 remote disita Rani, Budi cemberut, AC 25 kalem ·
12 loop ke hook (waktu negatif).

## Aset baru (`web/env_ac.js`, palet `ACP`, tata letak `AL` dan `LU`)
`rumahAC` (rumah potongan dua kamar: atap, sekat, plafon, lantai satu skala; opsi `heat`, `coldB`/`coldR`, `dusk`), `kamarAC` (jendela siang terik + gorden + poster identitas kamar + kasur),
`camAC`/`toScreenAC` + `AC_DX` (split screen: satu fungsi latar digambar di panel kiri/kanan), `drawKasur`, `drawACIndoor` (berwajah; `set`, `mode` off/on/kalem/ngebut, `wind`, `shake`, `frost`, `lcdCol`),
`drawRemoteAC` (`set`, `press`, `beam`), `drawTermoRuang` + `termoY` (skala 16-36, lencana angka berwarna), `drawUnitLuar` (unit outdoor berwajah, kipas berputar, `run`, `zzz`, `label`),
`drawMeteran` (meteran prabayar: kWh, LED, `warn`), `luarAC` (tembok bata belakang rumah + pipa AC), `selimutBack`/`selimutFront` (tokoh terbungkus selimut menggigil), `drawNapasDingin`,
`drawBenderaTujuan` (opsi `left`), `drawPedalGas`, `papanBG`, `drawMotor` (skuter matic), `hatHelmOjek`, `jalanBG`, `drawPapanJalan`, `drawRumahKecil`, `drawSpeedoOjek`.
Dipakai ulang: `RANI` (env_nasi), `drawWind` (env_health), `drawZzz` (env_listrik), `mixC`/`sfxText`/`pushArrow` (env_kerupuk), `drawCheck`/`drawX`/`qmark`/`popText` (env_home).
Di `shots.js`: `rumah()` + `isiKamar()` (set bersama), `split()` + `splitScene()` (dua kamar berdampingan), `TEMP`/`tempB`/`tempR` (satu sumber suhu untuk semua shot), `budiBeku`, `papanScene`, `hookScene`.

## Catatan teknis
- **Ucapan "AC" (3-12-2026, permintaan pemilik):** v1 prompt `AC` terbaca "A C"; v2 prompt `ase` terbaca "A S E" (tidak ketahuan karena Scribe tetap menulis "AC"); klip uji 4 ejaan (`a-se`, `asé`, `asse`, `a se`), pemilik memilih **`asé`**. v3 = prompt `asé`/`asénya`, caption tetap `AC`. Suara final 61,82 dtk, video 62,4 dtk.
- Scribe mengeja angka ("enam belas", "dua puluh lima", "tiga puluh", "dua puluh delapan"), menulis "remot" dan "tit, tit, tit": `merge.json` menggabungkan ke "16", "25", "30", "28", "remote", "tit-tit-tit".
  Bunyi meteran di video memakai waktu token `tit-tit-tit` + 0,36 dan + 0,69 dtk (jarak tit di audio final, dihitung lewat `audio/timemap.json`).
- Split screen: kamera panel `{x: 565, y: 880, z: .84-.96}` supaya tokoh (x 400) dan termometer (x 760) sama-sama masuk. Teks tag di shot kamar ditaruh di y 1650 (di y 300 menabrak AC).
- Jebakan nama: `drawThermo` (env_home), `drawTermoMinyak`, `drawTermoPisang`, `drawTermoKilat` sudah ada; termometer episode ini `drawTermoRuang`.
- Render ulang di Windows: `powershell -ExecutionPolicy Bypass -File fakta-unik/engine/tools/win/build.ps1 -Dir episodes/ac-16`; thumbnail `node thumb.js`.

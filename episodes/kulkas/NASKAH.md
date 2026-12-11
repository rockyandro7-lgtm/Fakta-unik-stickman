# Naskah: Kulkas diputar ke angka paling dingin biar awet (11-12-2026, disetujui pemilik, SUDAH DIRENDER 67,2 dtk)

Mengikuti **resep v8**: alat listrik rumah (AC 16 1,44 jt, Kipas 405K). Dipilih pemilik dari usulan 11-12.
"Penonton yang menonton ini juga melakukan: muter tombol kulkas ke angka paling besar biar makin dingin/awet." (hampir semua rumah punya kulkas; anak SMP yang paling sering muter tombolnya).

Saringan v8: Q1 ya (kulkas di hampir semua rumah) · Q2 ya ("makin dingin makin awet") · Q3 sedang-kuat (sawi kaku beku, telur retak, kaleng soda jebol) · Q4 ya (sayur dibuang, listrik boros) · Q5 sedang (kaleng soda jebol).

Bentuk cerita kedua puluh delapan "sukses palsu + kambing hitam": beku dianggap awet ("Tuh kan, awet!"), lalu sayur hancur begitu cair; Budi menyalahkan sawi murah, beli yang mahal, tetap hancur + soda jebol + mesin nyala terus.
Pembanding: Rani balik ke angka tengah, sawi hari ketujuh masih renyah (split screen hari 2 Budi vs hari 7 Rani).
Penjelasan 3 kalimat (air di kantong kecil, es mengembang dan tajam merobek, cair = bocor, lembek, cepat busuk) + perbandingan kaleng soda Budi yang jebol (sudah terlihat di cerita).
Tanpa taruhan, tanpa tenggat, tokoh inti saja. Loop: "Seminggu kemudian, kulkasnya beku lagi. Ternyata diam-diam," -> kalimat 0.

## Naskah (`script.json`, 154 kata)
0. Budi muter kulkas sampai angka paling dingin, biar sayurnya awet seminggu.
1. Rani nyindir: "Mau nyimpen sayur, atau bikin es batu?" Budi cuek: "Makin dingin, makin awet."
2. Besok paginya, isinya beku semua. Sawi kaku kayak kerupuk, telurnya retak.
3. Budi bangga: "Tuh kan, awet!"
4. Ibu ngambil sawinya buat dimasak. Begitu cair: lembek, bening, berair. Hancur di tangan.
5. Budi nyalahin sawinya: "Murah sih." Dia beli yang paling mahal.
6. Besoknya, sama. Lembek. Kaleng soda Budi malah jebol.
7. Dan mesin kulkasnya nyala terus, nggak pernah istirahat.
8. Rani muter angkanya balik ke tengah, sawi baru ditaruh di laci sayur.
9. Hari ketujuh, sawinya masih renyah.
10. Jadi begini. Sayur itu hampir semuanya air, disimpan di kantong-kantong kecil.
11. Di bawah nol derajat, airnya jadi es. Esnya mengembang dan tajam, kantongnya robek.
12. Begitu cair, airnya bocor keluar, sayurnya lembek dan cepat busuk. Kayak kaleng soda Budi: isinya beku, kalengnya jebol.
13. Cukup angka tengah: dingin, tapi nggak beku.
14. Seminggu kemudian, kulkasnya beku lagi. Ternyata diam-diam,
    (loop ke kalimat 0)

## Shot (final, `web/shots.js`, 20 shot)
0 hook (0-4,4): Budi memutar tombol 4 -> 7 (KREK x4, sisipan tombol besar), "PALING DINGIN!", kulkas kaget lalu menggigil (BRRR), bunga es mulai. Waktu negatif: Budi mengendap masuk dari kanan, buka pintu kulkas (dipakai loop) ·
1 Rani nyindir, gelembung sawi di dalam es batu; Budi balik badan cuek · 2a "BESOK PAGI", pintu dibuka, "BEKU SEMUA" · 2b sawi beku diketuk (TOK TOK), gelembung telur retak (KRAK) ·
3 Budi angkat sawi beku seperti piala, "AWET!" · 4 Ibu pegang sawi: mencair (uap, jam pasir), LEMBEK, BERAIR (tetes + genangan), HANCUR (daun rontok) ·
5a Budi nyalahin "MURAH SIH" · 5b Budi masuk bawa sawi PREMIUM Rp25.000 · 6 "BESOKNYA" lembek lagi; zoom kaleng soda menggembung, PSSHH! jebol ·
7 kulkas capek berkeringat, deru mesin (NGUUUNG), jam berputar cepat, meteran kWh naik, "NONSTOP" · 8 Rani memutar balik ke 4 (sisipan tombol + tanda hijau), es mencair, sawi baru ke laci sayur ·
9 kalender HARI 7, Rani patahkan sawi renyah (KRES!) · 10a daun sawi besar, portal ke dalam daun · 10b jaringan sel: AIR, KANTONG KECIL (sel menyala) ·
11 termometer turun di bawah 0, kristal es tumbuh, mengembang TAJAM, dinding sel robek (KREEK!) · 12a es cair, BOCOR, LEMBEK, CEPAT BUSUK (sel kempis kecokelatan) ·
12b kaleng soda dibelah: isinya beku = sel robek, JEBOL! · 13 tombol besar di 4, termometer 4°, centang, sawi segar "NGGAK BEKU" ·
14a "SEMINGGU KEMUDIAN" kulkas beku lagi, Rani kaget, tombol di 7 · 14b loop: "Ternyata diam-diam," -> hook waktu negatif (Budi mengendap ke kulkas), frame terakhir = frame 0.

## Aset baru (`web/env_kulkas.js`)
Palet `KKP`, tata letak `KKL` (kulkas skala .82 supaya tombol terjangkau tangan tokoh), geometri `KG`, `kW()` lokal -> dunia, `DIAL_A()`.
`drawKulkasK` satu fungsi (pintu bawah terbuka, tombol, bunga es dalam/luar, wajah happy/shiver/tired/calm/kaget, deru mesin, isi: telur, kaleng, laci sayur + sawi), `kulkasFace`, `drawDialK` (kecil di kulkas), `drawDialBesar` (sisipan),
`drawSawi` satu fungsi (segar/beku/lembek/bening/tetes/hancur/renyah/busuk + label harga), `drawLabelHarga`, `drawTelurK`, `drawKaleng` (beku, menggembung, jebol, penampang), `drawTetesK`, `snowK`, `frostLayer`,
dunia mikro `mikroSawiBG` + `drawSelK` (es tumbuh, tajam, dinding robek bergerigi, bocor, kempis, busuk), `drawTermoK`, `drawKalK`, `drawKwhMeter`.
Latar dapur `kitchenBG` (env_home) + `drawWallClock` (env_listrik). Jebakan nama: `drawMeterK` (env_kucing), `drawSoda` (env_telur), `drawTermoKilat`, `drawKulkasPisang`, `drawSel` sudah dipakai.

## Suara
ElevenLabs eleven_v4, Jonathan Wiratama, 573 kredit, 79,3 dtk mentah. Timing kata dari Scribe (154/154). `tighten.py --keep .22 --target 66.6` (atempo 1,077).
`audio/vo.wav` tidak di-commit: buat ulang dengan `python ../../fakta-unik/tools/sync/tighten.py audio/vo_raw.mp3 --keep .22 --target 66.6` sebelum `build.ps1`.

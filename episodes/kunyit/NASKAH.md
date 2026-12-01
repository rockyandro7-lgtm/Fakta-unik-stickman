# Naskah: Noda kunyit jadi merah (dirender 1-12-2026)

Bentuk cerita keenam belas: **"barang pinjaman + tenggat"**. Budi ngucek noda kunyit di kemeja putih pakai sabun dan nodanya berubah merah.
Taruhan di detik 6-12 (tanpa taruhan/hukuman): kemeja itu punya Rani, dipinjam tanpa izin, dan Rani pulang jam 5 sore.
Dua solusi populer gagal dan memperparah (sabun ditambah = merah menyala, disikat = melebar), jam 10 pagi Budi sudah latihan minta maaf di depan cermin.
Ibu lewat dan cuma bilang "Bilas pakai air, terus jemur." Pembalikan: dibilas, merahnya balik kuning (dtk 28,5-32,5). Jawaban: kunyit kayak bunglon
(sabun = merah, sabun hilang = kuning), dan yang benar-benar menghapus warnanya cuma sinar matahari (dunia mikro: cahaya memecah butir kunyit jadi bening).
Jam 3 sore noda hilang; Rani pulang, langsung pakai kemejanya, dan sampai sekarang tidak tahu.
**Tanpa lelucon sisipan** (arahan pemilik 1-12-2026: "lupakan soal jokes, kerjakan secara natural saja"). Penjelas: Ibu.
120 kata, suara final 53,74 dtk (tanpa atempo, `tighten.py --keep 0.26`), video 54,3 dtk, 16 shot. Tanpa CTA; loop: "...dan sampai sekarang nggak tahu, kalau pagi itu," = frame 0 (Budi ngucek).
Jawaban inti: pembalikan visual dtk 28,5, penjelasan dtk 32,5-45,4, sesudahnya hanya payoff tenggat (noda hilang, Rani pulang) dan loop (sekitar 9 dtk), tanpa sub-topik baru.

## Naskah (`script.json`)
0. Budi ngucek noda kunyit di kemeja putih pakai sabun, dan nodanya malah berubah jadi merah.
1. Masalahnya, itu kemeja Rani yang dipinjam tanpa izin, dan Rani pulang jam 5 sore.
2. Sabunnya ditambah, merahnya makin nyala.
3. Disikat sekuat tenaga, nodanya malah melebar.
4. Jam 10 pagi, Budi udah latihan minta maaf di depan cermin.
5. Ibu lewat, ngelirik kemejanya, terus cuma bilang, "Bilas pakai air, terus jemur."
6. Budi bilas, dan pelan-pelan merahnya balik jadi kuning.
7. Kata Ibu, "Kunyit itu kayak bunglon. Kena sabun jadi merah, sabunnya hilang, balik kuning lagi."
8. "Yang beneran bisa ngapus warnanya cuma sinar matahari. Cahayanya mecah warna kunyit sampai bening."
9. Jam 3 sore, nodanya udah nggak kelihatan.
10. Rani pulang, langsung pakai kemejanya, dan sampai sekarang nggak tahu, kalau pagi itu,
    (loop ke kalimat 0)

## Shot (16)
0 hook (halaman cuci: Budi ngucek dengan sabun batangan, busa, noda kuning -> merah, kamera mendorong ke noda) · 1a bordir RANI di kemeja dilingkari, Budi sadar · 1b gelembung pikiran: Rani cemberut + jam 17.00, Budi close-up · 2 sabun kedua masuk, busa penuh, noda merah menyala (glow) · 3 disikat (SREK SREK), noda melebar, Budi mata X · 4 (dissolve) jam dinding 10 lalu turun ke Budi latihan "MAAF, KAK..." di depan cermin (pantulan ikut) · 5 Ibu berjalan masuk, melirik, menunjuk: "bilas", lalu ke atas: "jemur"; tanda tanya di Budi · 6 gayung menuang, garis bilas turun pelan, merah surut jadi kuning · 7a Ibu memegang rimpang kunyit berwajah, bunglon muncul · 7b bunglon di ranting: gelembung SABUN pecah = merah, guyuran air = kuning · 8a (match) jemuran di tali, matahari berwajah, sinar menyorot noda · 8b dunia mikro serat kain: butir kurkumin berwajah pecah (KRAK) lalu jadi gelembung bening · 9 (dissolve) timelapse matahari bergeser, noda pudar, ceklis · 10a ruang tengah jam 5: pintu terbuka, Rani masuk, ambil kemeja, puff, sudah memakainya · 10b Rani bercermin, Budi melirik kamera dengan senyum bersalah · 11 loop ke hook (waktu negatif).

## Aset baru (`web/env_kunyit.js`, palet `KNP`, tata letak `KNL`)
`halamanKN` (halamanBG tanpa matahari bawaan + matahari di posisi episode + wajah), `mejaCuci`, `drawNoda` (satu fungsi: kuning -> merah, `rinse` garis bilas bergradasi, `spread`, `fade`, `glow`; path gabungan supaya tidak menggelap),
`drawKemejaN` (kemeja putih Rani + bordir RANI + noda + busa + lembar air; memakai `drawKemeja` env_jemur), `kemejaPt`, `drawGilesan` (papan gilesan), `baskomBack`/`baskomFront`, `drawSabunBatang`, `drawSikatCuci`,
`drawGayung` + `gayungMouth` + `aliranAir`, `drawCermin` (cermin berdiri, isi pantulan lewat callback), `drawBunglon`, `drawRanting`, `drawRimpang` (rimpang kunyit berwajah), `gelembungSabun`,
`drawTaliJemur` + `jemurY` (tiang bambu + tali melendut), dunia mikro `kainMikroBG` (anyaman serat putih) + `drawKurkumin` (utuh -> pecah -> bening) + `drawSinar`.
Dipakai ulang: `halamanBG`/`drawMatahari` (env_kerupuk), `rumahBG`/`drawKemeja`/`drawEmber`/`drawTetes` (env_jemur; langit jendela diubah siang di env_kunyit), `drawBusa` (env_semut), `drawWallClock` (env_listrik), `RANI` (env_nasi).
Di `shots.js`: `halaman()` dan `rumahKN()` (set bersama), `scrubHand` (gerak kucek), `thoughtBubble`, `budiMinta` (dipakai juga untuk pantulan cermin).

## Catatan teknis
- Scribe mengeja angka ("lima", "sepuluh", "tiga") dan menulis "enggak": `merge.json` menggabungkan ke "5", "10", "3", "nggak".
- Jangkauan lengan tokoh di belakang meja sekitar 230 px (armLen 1.4); gayung di shot 6 butuh armLen 1.55.
- Render ulang di Windows: `powershell -ExecutionPolicy Bypass -File fakta-unik/engine/tools/win/build.ps1 -Dir episodes/kunyit`; thumbnail `node thumb.js`.

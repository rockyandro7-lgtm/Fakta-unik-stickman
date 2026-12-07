# Naskah: Ayam berkokok sebelum terang (dibuat 7-12-2026)

Bentuk cerita kedua puluh dua: **"alarm yang nggak bisa dimatikan"** (tanpa taruhan, tanpa lelucon sisipan). Budi menutup kandang ayam Nenek pakai sarung supaya gelap dan ayamnya tidak berkokok jam 4 pagi.
Rani ngetawain ("Emang ayam bisa dibohongin?"). Tekanan dtk 9-15: misteri baru, tiap pagi yang mulai selalu si Jago merah, ayam lain diam menunggu dia.
Dua usaha gagal: malam pertama sarung (di dalam gelap gulita, jam 4 tepat KUKURUYUK, Budi terlonjak bangun), malam kedua si Jago dipindah ke kandang belakang (jam 4 gantian ayam nomor dua yang duluan).
Budi lemas: "Ini ayam pakai alarm?" Jawaban (Nenek): memang. Ayam tidak menunggu matahari (matahari dicoret), ada jam di badannya (rontgen: weker di dalam badan si Jago).
Gelap atau terang sama saja (layar terbelah, dua jam berbunyi bersamaan), bunyinya sekitar 2 jam sebelum pagi (garis waktu jam 2-6, kokok di jam 4, matahari di jam 6).
Yang boleh bunyi duluan cuma ayam paling berkuasa (lencana peringkat 1-4, mahkota), yang lain menahan lalu menyusul giliran (KOK! KOK! KOK!).
Satu analogi benda sehari-hari: perut kita lapar jam 12 padahal belum lihat jam (KRUCUK, weker dibalik: 12.00). Loop: "Malam ketiga, tetap aja," -> hook dengan waktu negatif (Budi berjalan masuk membawa sarung).
Jawaban inti di dtk 30,5-36, penjelasan + analogi sampai 49,5, loop 2 dtk.

Catatan revisi audio (7-12-2026): suara asli berbunyi "2 sampai 3 jam"; data penelitian ±2 jam (1,83 jam), jadi "sampai 3" dipotong dari `audio/vo_raw.mp3` (42,92-43,54 dtk mentah, crossfade 12 ms) dan `scribe_raw.json` digeser. Tidak generate ulang.

## Naskah (`script.json`, 121 kata, suara final 51,55 dtk, video 52,1 dtk)
0. Budi nutupin kandang ayam Nenek pakai sarung, biar gelap, biar ayamnya nggak berkokok jam 4 pagi.
1. Rani ngetawain: "Emang ayam bisa dibohongin?"
2. Anehnya, tiap pagi yang mulai selalu si Jago merah. Ayam lain diam, nungguin dia.
3. Jam 4, di dalam sarung masih gelap gulita. Kukuruyuk. Tepat waktu.
4. Malam kedua, si Jago dipindah ke kandang belakang.
5. Jam 4, gantian ayam nomor dua yang berkokok duluan.
6. Budi lemas: "Ini ayam pakai alarm?"
7. Kata Nenek, memang. Ayam nggak nunggu matahari, di badannya ada jam sendiri.
8. Gelap atau terang, jamnya bunyi 2 jam sebelum pagi.
9. Dan yang boleh bunyi duluan cuma ayam paling berkuasa. Yang lain nahan, nunggu giliran.
10. Kayak perut kita yang udah lapar jam 12, padahal belum lihat jam.
11. Malam ketiga, tetap aja,
    (loop ke kalimat 0)

## Shot (16)
0 hook (halaman malam rumah papan Nenek: Budi menarik sarung kotak-kotak menutup kandang bambu, empat ayam di tenggeran, gelembung pikiran weker jam 4 + KUKURUYUK dicoret: PAKAI SARUNG / BIAR GELAP / JAM 4 PAGI) ·
1 Rani di pintu tertawa menunjuk (EMANG AYAM BISA DIBOHONGIN?) · 2 kandang subuh: si Jago berkokok duluan, tiga ayam lain menoleh menunggu (SELALU SI JAGO) ·
3a weker 3.59 -> 4.00, Budi tidur di bale (JAM 4) · 3b gelap di dalam sarung, mata ayam menyala, si Jago berkokok (KUKURUYUK!) · 3c sarung bergetar, Budi terlonjak bangun duduk ·
4 Budi menggendong si Jago ke kandang kecil belakang (KANDANG BELAKANG) · 5 gelap, tempat si Jago kosong "?", ayam putih nomor 2 berkokok (AYAM NOMOR DUA!) · 6 Budi lemas di bale (PAKAI ALARM?) ·
7a Nenek menggendong si Jago, matahari dicoret (KATA NENEK: MEMANG) · 7b rontgen si Jago, weker di dalam badan (DI BADANNYA) · 8a layar terbelah GELAP/TERANG, dua jam berbunyi bersamaan ·
8b garis waktu JAM 2-6: kokok di jam 4, matahari PAGI di jam 6, panah 2 JAM (2 JAM / SEBELUM PAGI) · 9 lencana peringkat 1-4 + mahkota, yang lain menahan lalu KOK! bergiliran (PALING BERKUASA) ·
10 siang: Budi di bale, perut KRUCUK, weker dibalik menunjukkan 12.00 (PERUT LAPAR / BELUM LIHAT JAM) · 11 loop: Budi berjalan masuk membawa sarung (MALAM KETIGA) -> frame 0.

## Aset
`web/env_ayam.js`: `halamanMalamBG` (halaman malam/siang, rumah papan, pintu, jendela, pohon pisang, kandang kecil belakang), `drawPohonPisang`, `drawKandang` (kandang bambu + sarung + isi lokal), `sarungKain`, `drawAyam` (satu fungsi: jago/putih/hitam/coklat, crow, mata, gendong, tidur, kepak, peringkat, mahkota, rontgen jam), `drawMahkota`, `drawWeker`, `drawBale`, `mataGelap`. Palet `AYP`, tata letak `AYL`.
Tokoh: Budi, Rani, Nenek (`NENEK` + `hatNenek` dari `env_kipas.js`).
Jebakan nama global baru: `AYP`, `AYL`, `AYAM_COL`, `AYAM_ORDER`, `drawAyam`, `drawKandang`, `drawWeker`, `drawBale`, `sarungKain`, `mataGelap`, `halamanMalamBG`, `drawPohonPisang`, `drawMahkota`.

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, satu generate (~857 kredit). Timing dari alignment generate (tanpa Scribe): `scribe_raw.json` -> `tighten.py audio/vo_raw.mp3 --keep .26` -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json`.
`audio/vo.wav` tidak di-commit: buat ulang dengan `tighten.py audio/vo_raw.mp3 --keep .26` sebelum `build.ps1`.

# Naskah: [VERSI 3D] Jambunya mulus, kok isinya ulat? (23-12-2026, episode 3D kesepuluh)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: dapur hasil aneh + hewan kecil.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi 6-10").
"Penonton yang menonton ini juga melakukan/mengalami: makan jambu yang kelihatannya mulus, eh isinya ulat."

Saringan v8: Q1 ya (semua yang pernah makan jambu) · Q2 ya ("cari yang nggak ada lubangnya") · Q3 ya (gigit, ulat nongol, frame 0) · Q4 ya (jijik, kaget) · Q5 ya (dicuci, disenter, malah dapat 5, ulatnya loncat).

Bentuk cerita ke-56 "inspeksi makin ketat, penumpang gelap": jambu diperiksa makin ketat (dicuci, disenter, dicek muter), hasilnya malah lima ulat dan satu loncat ke Rani. Pembalikan: jambu Ibu dari pohon yang sama bersih, bedanya cuma dibungkus plastik dari kecil.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi di pohon paling atas ada satu yang kelewat. Jadi," -> kalimat 0 (waktu negatif: Budi mengangkat jambu ke mulut).

## Naskah (`script.json`, 140 kata, 58,6 dtk)
0. Budi ngegigit jambu yang mulus banget, isinya ulat.
1. Kata Rani: "Kurang teliti, sih. Cari yang nggak ada lubangnya!"
2. Jambu kedua dicuci, disenter, dicek muter. Mulus, nggak ada lubangnya.
3. Dibelah. Ulatnya malah 5.
4. Terus yang satu ini loncat. Budi ikut loncat.
5. Rani ketawa, sampai ulatnya loncat ke arah dia.
6. Ibu malah metik jambu dari pohon yang sama. Dibelah, bersih.
7. Bedanya cuma satu: jambu Ibu udah dibungkus plastik dari kecil.
8. Jadi begini. Ulatnya nggak masuk dari luar. Itu anak lalat buah.
9. Waktu jambunya masih di pohon, induknya nusuk kulitnya, terus naruh telur di dalam. Bekasnya cuma setitik.
10. Begitu gede, dia harus pindah ke tanah buat jadi lalat. Makanya badannya ditekuk, terus loncat.
11. Kayak penumpang gelap di bak truk: naiknya nggak ada yang lihat, begitu sampai, loncat turun.
12. Sekarang jambu Budi dibungkusin semua. Tapi di pohon paling atas ada satu yang kelewat. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka 5 ditulis "lima" di prompt suara.

## Judul
1. Jambunya Mulus, Kok Isinya Ulat? #shorts  (rekomendasi)
2. Ulat Jambu Bisa Loncat? #shorts
3. Jambu Nggak Ada Lubangnya, Ulatnya Masuk dari Mana? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 27-29 Des = 2.242 kredit). Timing kata dari alignment hasil generate (140/140 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 43 bunyi, 7,3 per 10 dtk (puncak 11), tutup 0%, p95 -12,9 dB.
- Aset: `web/kebun3d.js` (halaman belakang: tanah, pagar, rumah, bunga, matahari, `pohon3d`), `web/jambu3d.js` (`jambu3`, `plastik3`, `belahJambu3`, `ulat3`, `ulatKeluar3`, `lalatBuah3`, `pisau3`, `senter3`, `kaca3`, `airSelang3`, `truk3`, `karungBak3`), `bantu3d.js`.
- Shot (16): gigit jambu isi ulat (0), "cari yang nggak ada lubangnya" (1), dicuci-disenter-dicek muter (2), dibelah isi 5 (3), ulat loncat (4), loncat ke Rani (5), jambu Ibu dari pohon yang sama (6), dibungkus plastik dari kecil (7), anak lalat buah (8), induk nusuk kulit (9), badan ditekuk lalu loncat ke tanah (10), penumpang gelap truk (11), satu yang kelewat (12) + loop.
- Render: `build.ps1 -Dir episodes/jambu-ulat`; sampul `node thumb.js`.

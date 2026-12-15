# Naskah: Tempe bintik hitam malah mau digoreng Ibu (dirender 15-12-2026)

Mengikuti **resep v8**. Kelompok: dapur dengan hasil aneh yang kelihatan (4 dari 5 tembus 100K), pola Pisang hitam dan Telur hijau.
"Penonton yang menonton ini juga mengalami/melakukan: pernah nemu tempe bintik hitam di dapur, dikira busuk, lalu dibuang."

Saringan v8: Q1 ya (tempe ada di hampir semua dapur) · Q2 ya ("bintik hitam = jamuran, buang") · Q3 ya (tempe putih berbintik hitam berbaris) · Q4 ya (makanan dibuang percuma) · Q5 ya (bintiknya pas dengan lubang plastik; tempe itu sendiri jamur).

Bentuk cerita keempat puluh dua "detektif bintik": tempe dibuang, beli baru, penjual dicurigai, lalu pola bintiknya ketahuan cocok dengan lubang plastik; Ibu membalik semuanya dengan satu kalimat.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 143 kata, perkiraan ±62 dtk)
0. Tempe ini udah bintik hitam, tapi malah mau digoreng Ibu.
1. Rani langsung narik piringnya: "Itu jamuran, Bu! Buang!"
2. Tempenya dibuang. Budi beli yang baru, putih mulus.
3. Ditaruh di meja semalam, paginya bintik hitam lagi.
4. Budi curiga: "Yang jual nih, pasti ngasih tempe lama!"
5. Dia ngambil kaca pembesar. Aneh, bintiknya rapi, berbaris, jaraknya sama semua.
6. Dicocokin sama bungkusnya. Pas banget sama lubang-lubang kecil di plastiknya.
7. Rani makin yakin: "Tuh, jamurnya masuk dari lubang!"
8. Ibu ketawa: "Masuk dari mana? Tempe kan emang jamur."
9. Jadi begini. Putih-putih di tempe itu jamur, dari awal sengaja ditumbuhin.
10. Yang dekat lubang dapet udara paling banyak, jadi dia tua duluan, terus keluar bintik hitam.
11. Kayak uban di kepala. Tandanya udah berumur, bukan berarti busuk.
12. Yang harus dibuang itu kalau udah berlendir, baunya nyengat, atau warnanya pink.
13. Akhirnya tempenya digoreng, Rani nambah tiga kali. Pas mau nambah lagi, dia baru inget,
    (loop ke kalimat 0)

## Judul (draf)
1. Tempe Bintik Hitam, Udah Busuk? #shorts  (rekomendasi)
2. Tempe Bintik Hitam Harus Dibuang? #shorts
3. Tempe Baru Kok Udah Bintik Hitam? #shorts

Komentar pin (draf): "Tempe bintik hitam: tim goreng atau tim buang?"

## Set dan aset (rencana)
Dapur set Telur/Bawang goreng + `rumahBG`. Ada: `drawLup` (env_nasi), wajan dan minyak (env_bawanggoreng), tong sampah (env_nyamuk). Baru (`web/env_tempe.js`): `drawTempe` satu fungsi (putih mulus, berbintik, plastik berlubang menempel/terangkat, irisan mentah dan goreng, berwajah), plastik berlubang yang digeser sampai lubangnya cocok dengan bintik, dunia mikro benang jamur putih memeluk kedelai (`mikroTempeBG`, `drawBenangJamur` muda/tua/beruban), kepala beruban.

## Catatan produksi
Bukan jaminan aman untuk semua tempe berjamur: bintik hitam/abu kering di tempe yang baunya masih normal. Deskripsi wajib: buang kalau berlendir, bau amonia menyengat, atau ada warna pink, hijau, biru, oranye; kalau ragu, buang; masak sampai matang. Tempe di meja semalam = suhu ruang (bukan di kulkas).
Jadwal usulan Minggu 20-12-2026, 05.30 WIB.

## Produksi (15-12-2026)
- Disetujui pemilik ("Oke, lanjut semua"). Terjadwal di Studio (15-12-2026): Minggu 20-12-2026, 05.30 WIB, judul 1.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate. Semua kata cocok dengan naskah.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/tempe-hitam`.
- Aset: `web/env_tempe.js` (dapur tosca, tempe satu fungsi: mulus/berbintik/lendir/berwajah, plastik berlubang yang dicocokkan, wajan, dunia mikro jamur muda dan beruban).
- 23 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

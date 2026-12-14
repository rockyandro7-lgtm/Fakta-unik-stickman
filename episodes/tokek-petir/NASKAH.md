# Naskah: Digigit tokek, katanya baru lepas kalau ada petir (SUDAH DIRENDER 14-12-2026, 66,8 dtk, 28 shot)

Mengikuti **resep v8**. Kelompok: hewan kecil di rumah, tipe tontonan (pola ekor cicak 1,07 jt).
"Penonton yang menonton ini juga mengalami/melakukan: pernah diwanti-wanti orang tua: kalau digigit tokek, nggak bakal lepas sampai ada petir."

Saringan v8: Q1 sedang-ya (bunyinya dikenal semua orang, hewannya lebih jarang di kota) · Q2 ya (petir/geledek, dikenal di seluruh Indonesia) · Q3 ya (tokek menggantung di jari Budi) · Q4 sedang (kalau ditarik malah luka) · Q5 ya (petir asli pun tidak mempan).

Bentuk cerita ketiga puluh sembilan "menunggu pertolongan yang salah": petir palsu dari HP, panci dipukul, lalu petir beneran datang dan tokeknya tetap di situ; Ibu cukup menempelkan tangan Budi ke tembok.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 144 kata, perkiraan ±62 dtk)
0. Tokek ini gigit jari Budi, katanya baru lepas kalau ada petir.
1. Rani ngelihat ke luar: "Langitnya cerah, Bud. Sabar ya."
2. Budi nggak sabar. Ditarik, tokeknya malah gigit lebih kencang.
3. Rani nyetel suara petir di HP, volumenya mentok. Tokeknya cuma kedip.
4. Rani mukul panci. BLENG! Makin nggak lepas.
5. Udah sejam. Budi makan, nonton TV, sikat gigi, tokeknya ikut terus.
6. Terus hujan turun. Petir beneran nyambar. DUAR!
7. Budi ngelihat jarinya. Tokeknya masih di situ.
8. Ibu pulang, nempelin tangan Budi ke tembok. "Diem. Jangan gerak."
9. Kaki tokeknya napak. Pelan-pelan mulutnya kebuka, terus dia pergi.
10. Jadi begini. Tokek gigit itu karena takut. Makin kamu tarik, makin dia ngira mau dimakan.
11. Kayak kamu naik kora-kora di pasar malam. Makin diayun, pegangannya makin kencang.
12. Begitu kakinya napak dan semuanya diem, dia ngerasa aman, baru dilepas. Petirnya nggak ikut-ikutan.
13. Malamnya, dari balik lemari kedengeran lagi: tok-kek! Budi penasaran, ngulurin tangan, dan
    (loop ke kalimat 0)

## Judul
1. Digigit Tokek, Lepasnya Nunggu Petir? #shorts  (rekomendasi)
2. Gigitan Tokek Baru Lepas Kalau Ada Petir? #shorts
3. Tokek Nggak Mau Lepas, Harus Nunggu Geledek? #shorts

## Set dan aset (rencana)
Ruang tengah `rumahBG` (env_jemur) cerah -> mendung -> hujan. Ada: cicak tampak samping (env_cicakn) sebagai dasar, kilat (`drawKilat`, `kedip` env_guntur), hujan. Baru: `drawTokek` satu fungsi (abu-abu totol oranye, mata besar, menggantung, mengunci, kedip, napak, mulut terbuka), jari Budi bergigitan, panci + sendok, HP speaker, kora-kora pasar malam.

## Catatan produksi
Ditandai sebagai kepercayaan ("katanya"), tidak mengejek yang percaya. "HP" ditulis `hape`, "TV" ditulis `tivi` di prompt. Deskripsi wajib: jangan pegang tokek; kalau tergigit jangan ditarik, cuci luka dengan sabun dan air mengalir, periksa ke dokter bila dalam. Bukan pengganti saran dokter. Jangan menyuruh memberi tembakau/rokok ke tokek.
Jadwal usulan Jumat 18-12-2026, 17.30 WIB.

## Produksi (14-12-2026)
- Disetujui pemilik 14-12 ("Oke, lanjut semua"; ejaan suara "Nomor 1 semua"). Terjadwal di Studio (14-12): Jumat 18-12-2026, 17.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 533 kredit, 74,6 dtk mentah. Timing kata dari alignment hasil generate, 100% cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/tokek-petir`.
- Aset: `web/env_tokek.js` (tokek satu fungsi: menggantung, tegang, napak per kaki, mulut terbuka, mata takut/kedip; ruang tengah + jendela cerah/hujan/malam, lemari, HP speaker, panci, sofa + TV, kamar mandi, kora-kora pasar malam, awan petir).
- 28 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

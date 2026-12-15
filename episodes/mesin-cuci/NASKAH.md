# Naskah: Mesin cuci jalan sendiri, nyamperin Budi dari belakang (dirender 15-12-2026)

Mengikuti **resep v8**. Kelompok: alat listrik rumah, tipe tontonan (AC 16 1,48 jt, Kipas 412K; Kulkas dan Magic com 31K).
"Penonton yang menonton ini juga mengalami/melakukan: mesin cuci di rumahnya pernah goyang, gedor-gedor, atau geser sendiri waktu ngeringin, lalu dikira rusak."

Saringan v8: Q1 ya (mesin cuci goyang dikenal anak dan ibunya) · Q2 ya ("mesinnya rusak", "lantainya miring", "ganjal aja") · Q3 ya (mesin cuci menyelinap di belakang Budi) · Q4 ya (hampir beli mesin baru, padahal cukup ditata isinya) · Q5 ya (Budi naik mesin cuci yang jalan).

Bentuk cerita keempat puluh "dilawan pakai tenaga": didorong, diganjal, didudukin, semua kalah; Ibu malah MENAMBAH isinya dan mesinnya diam (jawaban berlawanan dugaan).
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 151 kata, perkiraan ±65 dtk)
0. Mesin cuci Budi jalan sendiri, pelan-pelan nyamperin dia dari belakang.
1. Rani teriak: "Mesinnya kesurupan, Bud!"
2. Budi dorong lagi ke pojok. Sepuluh menit kemudian, mesinnya udah sampai pintu.
3. Diganjal batu bata. Batanya ikut kedorong.
4. Budi naik level, mesinnya didudukin. Sekarang mesinnya jalan sambil gendong Budi.
5. Budi nyerah: "Ini pasti rusak. Harus beli baru."
6. Ibu matiin mesinnya, terus buka tutupnya. Isinya cuma satu: selimut tebal, basah, numpuk di satu sisi.
7. Ibu malah nambahin satu selimut lagi, ditaruh di sisi seberangnya.
8. Budi protes: "Lho, kok ditambah? Nanti makin ngamuk!"
9. Mesinnya muter kencang. Nggak geser sedikit pun.
10. Jadi begini. Selimut basah itu berat. Kalau numpuk di satu sisi, tiap muter mesinnya ketarik ke sisi itu, terus geser sedikit-sedikit.
11. Kayak kamu muter-muter sambil nenteng satu ember penuh, badanmu pasti ikut ketarik. Ember satu lagi di tangan sebelahnya, baru seimbang.
12. Besoknya Budi nyuci satu selimut doang, soalnya yang satunya lagi dipakai Rani. Baru aja dia balik badan,
    (loop ke kalimat 0)

## Judul (draf)
1. Mesin Cuci Jalan Sendiri, Rusak? #shorts  (rekomendasi)
2. Mesin Cuci Goyang Terus, Harus Diganjal? #shorts
3. Kenapa Mesin Cuci Bisa Geser Sendiri? #shorts

Komentar pin (draf): "Mesin cuci di rumahmu tim diam atau tim jalan-jalan?"

## Set dan aset (rencana)
Ruang cuci belakang rumah (turunan `kitchenBG`/`dapurPisangBG`, keramik + pintu + keran). Ada: `drawKeran` (env_telur), `mejaCuci` dan `aliranAir` (env_kunyit). Baru (`web/env_mesincuci.js`): `drawMesinCuci` satu fungsi (bukaan atas, berwajah, getar, jalan, tutup terbuka, mode tembus pandang memperlihatkan tabung), `drawTabungAtas` (tabung tampak atas: satu selimut di satu sisi vs dua selimut berseberangan, panah tarikan), batu bata, selimut basah, jejak geser di lantai, Budi berputar menenteng satu/dua ember.

## Catatan produksi
Urutan aman: Ibu mematikan mesin dulu, baru membuka tutup. Deskripsi wajib: jangan menduduki atau menahan mesin yang sedang berputar; kalau isinya sudah rata tapi masih jalan, cek keempat kakinya menapak, baut pengiriman (mesin baru bukaan depan) sudah dilepas, atau panggil teknisi; jangan melebihi kapasitas. Kata "kesurupan" hanya candaan satu kalimat.
Jadwal usulan Sabtu 19-12-2026, 05.30 WIB.

## Produksi (15-12-2026)
- Disetujui pemilik ("Oke, lanjut semua"). Terjadwal di Studio (15-12-2026): Sabtu 19-12-2026, 05.30 WIB, judul 1.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate. Semua kata cocok dengan naskah.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/mesin-cuci`.
- Aset: `web/env_mesincuci.js` (mesin cuci satu fungsi: getar, jalan, tutup terbuka, isi terlihat; tabung tampak atas; batu bata; selimut basah; ember; ruang cuci).
- 25 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

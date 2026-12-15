# Naskah: Kena wajan panas, tangannya dioles odol (dirender 15-12-2026)

Mengikuti **resep v8**. Kelompok: kebiasaan yang hampir semua penonton lakukan sendiri (pola Pisang 2,09 jt dan AC 16 1,48 jt) + pola "jangan X, lakukan Y".
"Penonton yang menonton ini juga mengalami/melakukan: pernah kena wajan, knalpot, atau minyak panas, lalu dioles odol atau kecap."

Saringan v8: Q1 ya (anak kena knalpot, ibu kena wajan) · Q2 ya ("cepat, olesin odol!") · Q3 ya (tangan putih penuh odol seperti sarung tangan) · Q4 ya (lukanya bisa tambah parah, cara benarnya gratis) · Q5 ya (odol + kecap + mentega = tangan martabak).

Bentuk cerita keempat puluh lima "bumbunya makin lengkap": odol, kecap, mentega, makin panas; Ibu cuma pakai air keran dan menunggu dua puluh menit.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 142 kata, perkiraan ±61 dtk)
0. Tangan Budi kena wajan, terus dioles odol sampai putih kayak sarung tangan.
1. Semenit pertama dingin. Budi senyum: "Tuh, manjur!"
2. Menit kelima, panasnya balik lagi.
3. Rani lari ke dapur: "Kurang kecap!" Tangannya disiram kecap.
4. Masih panas. Ditambah mentega. Tinggal dikasih meses, tangannya jadi martabak.
5. Ibu pulang, ngelihat tangan Budi, terus diam lama banget.
6. Semuanya dibilas. Tangannya ditaruh di bawah keran. Airnya biasa aja, bukan air es.
7. Lima menit, Budi bosan. Sepuluh menit, Budi ngantuk. Dua puluh menit, baru boleh diangkat.
8. Perihnya jauh berkurang.
9. Jadi begini. Habis kena wajan, panasnya masih ketinggalan di dalam kulit, dan kulitnya masih terus kepanasan.
10. Odol cuma dingin di luar, dari mentolnya. Panas di dalamnya malah ketutup.
11. Kayak nasi baru matang, tutupnya dirapetin. Dalamnya tetap panas.
12. Kalau air mengalir, panasnya dibawa pergi terus, sedikit demi sedikit.
13. Besoknya Ibu nggak di rumah. Budi mau goreng telur, lupa pakai lap, dan
    (loop ke kalimat 0)

## Judul (draf)
1. Kena Wajan Panas, Olesin Odol? #shorts  (rekomendasi)
2. Luka Bakar Obatnya Odol? #shorts
3. Kena Knalpot Dioles Odol, Sembuh? #shorts

Komentar pin (draf): "Dulu kalau kena wajan, di rumahmu diolesin apa? Odol atau kecap?"

## Set dan aset (rencana)
Dapur set Telur/Bawang goreng. Ada: `drawKeran` (env_telur), `drawWajanH` (env_hpcas), magic com terbuka (env_magic). Baru (`web/env_odol.js`): `drawTanganB` satu fungsi (merah berdenyut, putih odol, kecap, mentega, bersih), tube odol, botol kecap tanpa merek, mentega, penampang kulit (`kulitPanasBG`: bola panas berwajah terjebak di bawah lapisan odol, lalu hanyut dibawa air), penghitung menit 5-10-20.

## Catatan produksi
Lukanya digambar ringan (kemerahan, tanpa melepuh, tanpa darah). Jangan menyebut merek odol atau kecap. Deskripsi wajib: air mengalir suhu biasa 20 menit, bukan es; jangan pecahkan lepuhan; ke dokter atau IGD kalau lukanya luas, dalam, melepuh besar, kena wajah, atau karena listrik/bahan kimia. Bukan pengganti saran dokter.
Jadwal usulan Senin 21-12-2026, 17.30 WIB.

## Produksi (15-12-2026)
- Disetujui pemilik ("Oke, lanjut semua"). Terjadwal di Studio (15-12-2026): Senin 21-12-2026, 17.30 WIB, judul 1.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate. Semua kata cocok dengan naskah.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/odol-wajan`.
- Aset: `web/env_odol.js` (tangan satu fungsi: merah berdenyut/odol/kecap/mentega/meses/basah, tube odol, botol kecap, keran + bak cuci, penampang kulit + bola panas, panci nasi potong, kotak martabak, lap berwajah).
- 27 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif; frame terakhir = tangan persis sebelum menyentuh wajan, frame 0 = tersentuh (gerakannya menyambung).

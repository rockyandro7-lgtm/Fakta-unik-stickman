# Naskah: Beras jalan sendiri, padahal toplesnya ditutup rapat (SUDAH DIRENDER 14-12-2026, 66,6 dtk, 27 shot)

Mengikuti **resep v8**. Kelompok: dapur dengan hasil aneh yang kelihatan (4 dari 5 tembus 100K) sekaligus hewan kecil di rumah.
"Penonton yang menonton ini juga mengalami/melakukan: pernah buka tempat beras dan isinya kutu semua, padahal wadahnya tertutup."

Saringan v8: Q1 ya (beras ada di semua rumah) · Q2 ya ("kutunya masuk dari luar" / "muncul sendiri") · Q3 ya (gunungan beras yang bergerak) · Q4 ya (beras dibuang, ada cara mencegahnya) · Q5 ya (kutu menjebol butir beras dari dalam).

Bentuk cerita ketiga puluh enam "misteri ruang terkunci": toples dilakban dan digembok, dijaga tiap malam, kutunya tetap ada. Pelakunya ternyata sudah di dalam sejak awal.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 151 kata, perkiraan ±65 dtk)
0. Beras Budi jalan sendiri, padahal toplesnya ditutup rapat.
1. Rani ngintip: "Itu kutu, Bud! Isinya kutu semua!"
2. Budi bingung. Masuk dari mana? Nggak ada lubangnya sama sekali.
3. Berasnya dibuang, beli yang baru. Kali ini dicek dulu. Bersih, nggak ada kutu seekor pun.
4. Toplesnya dilakban, digembok, dijagain tiap malam pakai senter. Nggak ada yang lewat.
5. Sebulan kemudian, lakbannya masih utuh. Berasnya jalan lagi.
6. Budi nuduh Rani. Ibu malah ngambil sebutir beras yang kelihatan mulus: "Lihat baik-baik."
7. Butirnya jebol dari dalam, dan keluar seekor kutu.
8. Jadi begini. Kutunya nggak pernah masuk ke toples. Dia udah di dalam berasnya dari awal.
9. Induknya ngelubangin sebutir beras, naruh satu telur, terus lubangnya ditambal lagi. Dari luar, mulus.
10. Kayak kamu ngunci rumah rapat-rapat, padahal malingnya udah tidur di kolong kasur.
11. Makanya beras baru masukin freezer dulu empat hari, biar telurnya mati, baru ditutup rapat.
12. Bulan depannya, freezer-nya penuh es krim Rani, jadi berasnya langsung masuk toples. Sebulan lewat,
    (loop ke kalimat 0)

## Judul
1. Beras Ditutup Rapat Kok Ada Kutunya? #shorts  (rekomendasi)
2. Kutu Beras Masuk dari Mana? #shorts
3. Kenapa Beras Baru Bisa Berkutu Sendiri? #shorts

## Set dan aset (rencana)
Dapur set Telur/Bawang goreng. Ada: karung beras (`drawKarung` env_magic), freezer (`drawKulkasK` env_kulkas), kaca pembesar (env_esteh), senter. Baru: `drawKutuBeras` (moncong panjang, cokelat, berwajah), toples kaca berlakban + gembok, gunungan beras yang bergelombang, `drawButirPotong` (penampang butir: telur, larva, kepompong, kutu, jebol), rumah terkunci + maling di kolong kasur.

## Catatan produksi
Bedakan bentuknya dari kutu rambut (tayang 14-12): kutu beras bermoncong seperti gajah. Nama berkas aset `env_beras.js`. Deskripsi: beras berkutu yang belum apek atau lembap masih bisa dimakan setelah dibersihkan.
Jadwal usulan Kamis 17-12-2026, 05.30 WIB.

## Produksi (14-12-2026)
- Disetujui pemilik 14-12 ("Oke, lanjut semua"; ejaan suara "Nomor 1 semua"). Terjadwal di Studio (14-12): Kamis 17-12-2026, 05.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 564 kredit, 73,5 dtk mentah. Timing kata dari Scribe (0 kredit), 100% cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/kutu-beras`.
- Aset: `web/env_beras.js` (kutu beras bermoncong, toples dengan lakban dan gembok, hamparan beras, lensa, butir beras yang dilubangi dan ditambal, freezer, kamar dengan maling di kolong kasur).
- 27 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

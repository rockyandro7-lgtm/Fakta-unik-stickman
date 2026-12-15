# Naskah: Micin segunung, besoknya ulangan dapet nol (dirender 15-12-2026)

Mengikuti **resep v8**. Kelompok: keyakinan semua orang + remaja (Kumis 137K, Nyamuk 228K dengan pola diet konyol).
"Penonton yang menonton ini juga mengalami/melakukan: pernah dibilangin atau bilang ke temannya "kebanyakan micin, jadi bodoh"."

Saringan v8: Q1 ya (bakso, mi, jajanan; anak SMP dan ibunya) · Q2 ya ("generasi micin") · Q3 ya (gunung micin di atas bakso + kertas ulangan nol) · Q4 sedang (nilai jelek nyalahin makanan, bukan belajar) · Q5 sedang-ya (buku matematika masih diplastikin).

Bentuk cerita keempat puluh satu "kambing hitam di mangkok": seminggu tanpa micin nilainya tetap nol, Rani makan dari panci yang sama dapat 90; pelakunya buku yang belum pernah dibuka.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 145 kata, perkiraan ±63 dtk)
0. Micin segunung masuk ke bakso Budi, besoknya ulangannya dapet nol.
1. Rani langsung nunjuk mangkoknya: "Tuh kan! Kebanyakan micin, jadi bodoh!"
2. Budi panik. Seminggu penuh dia nggak nyentuh micin sama sekali.
3. Bakso polos. Mi polos. Telur polos. Rasanya kayak makan kardus.
4. Ulangan lagi. Nol lagi.
5. Padahal Rani makan bakso dari panci yang sama, micinnya sama, dapet sembilan puluh.
6. Ibu curiga, terus ngebuka tas Budi. Buku matematikanya masih diplastikin.
7. Jadi begini. Rasa gurih di micin itu datangnya dari glutamat.
8. Dan glutamat yang sama ada juga di tomat, di keju, bahkan di air susu ibu.
9. Badanmu nggak bisa bedain mana yang dari tomat, mana yang dari micin.
10. Kayak air dari gelas sama air dari botol. Begitu diminum, ya sama-sama air.
11. Jadi yang bikin nol bukan micinnya, tapi buku yang nggak pernah dibuka.
12. Malamnya Budi janji mau belajar. Baru buka halaman satu, abang bakso lewat, ting ting ting, dan
    (loop ke kalimat 0)

## Judul (draf)
1. Kebanyakan Micin Bikin Bodoh? #shorts  (rekomendasi)
2. Nilai Jelek Gara-Gara Micin? #shorts
3. Generasi Micin Beneran Lebih Lemot? #shorts

Komentar pin (draf): "Jujur, kamu tim bakso pakai micin atau tanpa micin?"

## Set dan aset (rencana)
Warung bakso malam (`warungBG` + `mejaWarung` env_pedas) dan ruang tengah `rumahBG`. Ada: `drawMangkokBakso` (env_mi), `drawTomat` (env_bawang), `drawKeju` (env_tikus), kalender. Baru (`web/env_micin.js`): gunung micin berkilau + sendok raksasa, kertas ulangan (NOL merah besar / 90), tas sekolah + buku matematika berplastik, gerobak bakso dengan mangkok dipukul, dunia mikro lidah dengan `drawGlutamat` (tetesan berwajah identik keluar dari tomat, keju, dan micin).

## Catatan produksi
Jangan menyebut merek. "Segunung" = dilebih-lebihkan untuk lucu; deskripsi wajib: "Tetap secukupnya, micin juga mengandung garam natrium. Bukan pengganti saran dokter." ASI ditulis "air susu ibu" supaya tidak jadi masalah pengucapan singkatan. Nilai ditulis skala 100 (90), jangan pakai "sepuluh" karena rancu dengan nilai sempurna.
Jadwal usulan Sabtu 19-12-2026, 17.30 WIB (pas musim bagi rapor).

## Produksi (15-12-2026)
- Disetujui pemilik ("Oke, lanjut semua"). Terjadwal di Studio (15-12-2026): Sabtu 19-12-2026, 17.30 WIB, judul 1.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate. Semua kata cocok dengan naskah.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/micin-bodoh`.
- Aset: `web/env_micin.js` (warung bakso malam, mangkok bakso + gunung micin, kertas ulangan, tas + buku berplastik, gerobak bakso, tetes glutamat berwajah, lidah).
- 25 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

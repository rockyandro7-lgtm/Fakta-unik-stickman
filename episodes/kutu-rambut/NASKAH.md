# Naskah: Kutu rambut nggak hilang padahal keramas tiga kali sehari (SUDAH DIRENDER 12-12-2026, 66,6 dtk, 20 shot)

Mengikuti **resep v8**. Kelompok: hewan kecil di rumah (4 dari 4 berhasil, rata-rata 555K; Lalat 35,6K dalam 15,5 jam, stayed 86,3%).
"Penonton yang menonton ini juga mengalami/melakukan: pernah kutuan atau serumah/sekelas dengan yang kutuan, dan mengira itu karena jorok."

Saringan v8: Q1 ya (anak sekolah + ibu) · Q2 ya ("kutuan = jarang keramas") · Q3 ya (kutu berwajah santai di atas busa sampo) · Q4 ya (sampo mahal sia-sia, cara menghentikannya jelas) · Q5 ya (kutu pegangan di rambut saat diguyur).

Bentuk cerita ketiga puluh satu "menular satu-satu": yang bersih (Rani) kutuan, yang jarang keramas (Budi) aman, sampai kepala mereka nempel nonton HP; penyebabnya dipasang di tengah cerita dan baru dijelaskan di akhir.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Loop: "Akhirnya semua bersih. Terus Rani selfie bareng sepupunya, kepala nempel, dan" -> kalimat 0.

## Naskah (`script.json`, 142 kata, perkiraan ±61 dtk)
0. Kutu di rambut Rani nggak hilang-hilang, padahal dia keramas tiga kali sehari.
1. Budi ngeledek: "Kutuan itu tandanya jorok!" Padahal dia sendiri keramas seminggu sekali, dan kepalanya aman.
2. Rani ganti sampo paling mahal. Busanya segunung.
3. Dibilas, kutunya masih lengkap. Malah jadi wangi.
4. Rani berenang seharian. Pulang-pulang, kutunya ikut pulang.
5. Malamnya, Rani sama Budi nonton HP berdua, kepala nempel kepala.
6. Seminggu kemudian, yang kutuan jadi dua.
7. Ibu ngeluarin sisir serit. Rambut basah disisir pelan dari pangkal, kutunya nyangkut satu-satu.
8. Jadi begini. Kutu nggak peduli rambutmu kotor atau wangi. Yang dia cari darah di kulit kepala.
9. Kakinya punya capit buat pegangan di rambut. Disampoin, diguyur, dia tinggal pegangan lebih kencang.
10. Dia nggak bisa loncat, nggak bisa terbang, cuma merayap. Jadi begitu dua kepala nempel, itu jembatannya.
11. Sisirnya diulang tiap tiga hari, sampai telurnya habis.
12. Akhirnya semua bersih. Terus Rani selfie bareng sepupunya, kepala nempel, dan
    (loop ke kalimat 0)

## Judul
1. Kutu Rambut Cuma Buat yang Jarang Keramas? #shorts  (rekomendasi)
2. Udah Keramas 3 Kali, Kok Masih Kutuan? #shorts
3. Kutuan Itu Tandanya Jorok? #shorts

## Rencana aset awal
Kamar mandi (env_kumis) + ruang tengah `rumahBG`. Baru: `drawKutu` satu fungsi (berwajah, 6 kaki bercapit), close-up hutan rambut, busa sampo, kolam renang, sisir serit, kutu menyeberang dari kepala ke kepala.

## Catatan produksi
Deskripsi wajib "Bukan pengganti saran dokter." Suara: tulis "hape" untuk HP (caption tetap HP).

## Produksi (12-12-2026)
- Disetujui pemilik 12-12 ("Oke, lanjut semua"). Terjadwal di Studio (13-12): Senin 14-12-2026, 17.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 547 kredit, 71,2 dtk mentah. Timing kata 142/142 cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/kutu-rambut`.
- Aset: `web/env_kutu.js` (`drawKutu` satu fungsi berwajah dengan kaki bercapit, hutan rambut, busa sampo, kolam renang, sisir serit, kutu menyeberang dari kepala ke kepala) + salinan `env_kumis.js` (kamar mandi) dan `env_jemur.js` (ruang tengah).
- 20 shot di `web/shots.js` memakai `shots_base.js` (pembantu bersama), efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

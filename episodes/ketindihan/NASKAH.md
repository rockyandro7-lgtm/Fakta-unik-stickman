# Naskah: Ketindihan: mata melek, badan nggak bisa gerak (dirender 15-12-2026)

Mengikuti **resep v8**. Kelompok: badan/remaja + kepercayaan (kelompok baru, sampel kecil: Kumis 137K).
"Penonton yang menonton ini juga mengalami/melakukan: pernah kebangun tapi badannya kaku, atau takut mengalaminya karena cerita orang."

Saringan v8: Q1 ya (sekitar 3 dari 10 orang pernah, sisanya pernah dengar ceritanya; paling ramai di umur sekolah) · Q2 ya ("ditindih setan") · Q3 ya (Budi kaku melotot, bayangan hitam duduk di pojok) · Q4 sedang (tidur ketakutan tiap malam) · Q5 ya (cerita seram yang pengin ditunjukkan ke teman).

Bentuk cerita keempat puluh tiga "jaga malam": empat malam, penangkalnya makin banyak tapi tetap kejadian; Ibu ikut jaga dan menyuruh Budi menggerakkan satu jari.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 155 kata, perkiraan ±67 dtk)
0. Budi ketindihan. Matanya melek, tapi badannya nggak bisa gerak sama sekali.
1. Mau teriak, suaranya nggak keluar. Terus di pojok kamar, ada bayangan hitam.
2. Paginya Rani yakin banget: "Katanya itu ditindih setan, Bud!"
3. Malam kedua, Budi tidur ditemenin sapu lidi. Ketindihan lagi.
4. Malam ketiga, semua lampu dinyalain, kasurnya dipindah ke ruang tamu. Tetap ketindihan.
5. Malam keempat, Ibu nungguin di samping kasur. Nggak ada siapa-siapa di situ.
6. Budi melek lagi, kaku lagi. Ibu bisik: "Gerakin satu jari aja."
7. Jarinya goyang. Terus tangannya. Terus badannya lepas.
8. Jadi begini. Waktu kamu mimpi, otak sengaja matiin ototmu, biar kamu nggak beneran lari atau nendang.
9. Nah, ketindihan itu kamu udah bangun, tapi ototnya telat dinyalain. Mimpinya juga belum selesai, makanya kelihatan bayangan.
10. Kayak HP baru dinyalain. Layarnya udah hidup, tapi dipencet belum bisa.
11. Paling sering kena kalau kurang tidur, dan Budi tiap malam main HP sampai jam dua.
12. Malam ini dia janji tidur cepat. Satu video lagi, katanya. Jam dua lewat,
    (loop ke kalimat 0)

## Judul (draf)
1. Ketindihan Pas Tidur, Ditindih Setan? #shorts  (rekomendasi)
2. Bangun Tidur Badan Nggak Bisa Gerak, Kenapa? #shorts
3. Ketindihan Tiap Malam, Kamarnya Angker? #shorts

Komentar pin (draf): "Kamu pernah ketindihan? Tim pernah atau tim jangan sampai?"

## Set dan aset (rencana)
Kamar malam dari HP dicas (`kamarBG`, `ranjangBack`, `selimutHC` env_hpcas) + `gelapLayar` (shots_base) + `rumahBG` untuk ruang tamu. Ada: sapu lidi (env_semut), HP berwajah (env_hpcas). Baru (`web/env_tindih.js`): `drawBayangan` (bayangan lucu-seram bermata bulat yang ternyata jemuran/gantungan baju begitu lampu nyala), Budi kaku di kasur tampak atas (hanya bola mata dan satu jari yang bisa bergerak), papan saklar OTOT di otak (mati/telat nyala), HP dengan layar hidup tapi tidak bisa dipencet, penghitung MALAM 1-4.

## Catatan produksi
Ditandai sebagai kepercayaan ("Katanya"), tidak mengejek yang percaya; tidak membahas agama. Seramnya ringan (bayangan berwajah, tanpa jumpscare). "HP" ditulis `hape` di prompt suara. Menggerakkan satu jari = "bisa membantu lebih cepat lepas", bukan cara pasti (tulis di deskripsi). Deskripsi wajib: kalau sering terjadi atau mengganggu, periksa ke dokter. Bukan pengganti saran dokter.
Jadwal usulan Minggu 20-12-2026, 17.30 WIB.

## Produksi (15-12-2026)
- Disetujui pemilik ("Oke, lanjut semua"). Terjadwal di Studio (15-12-2026): Minggu 20-12-2026, 17.30 WIB, judul 1.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate. Semua kata cocok dengan naskah.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66.4`, lalu `build.ps1 -Dir episodes/ketindihan`.
- Aset: `web/env_tindih.js` (kamar malam, ruang tamu, ranjang penuh, bayangan yang ternyata jaket di gantungan, rantai di tangan, otak + saklar otot, HP, sapu lidi).
- 26 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

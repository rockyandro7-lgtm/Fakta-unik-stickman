# Naskah: Lalat kamar mandi disiram tiga kali, basah aja nggak (dirender 15-12-2026)

Mengikuti **resep v8**. Kelompok: hewan kecil di rumah (4 dari 7 tembus 100K), pola Semut 713K: diusir berkali-kali, balik terus, pelakunya di tempat yang nggak dilihat.
"Penonton yang menonton ini juga mengalami/melakukan: tiap pagi lihat lalat kecil berbulu nempel di tembok kamar mandi, disiram, besoknya ada lagi."

Saringan v8: Q1 ya (ada di banyak kamar mandi, jarang yang tahu namanya) · Q2 ya ("masuk dari jendela", "disiram aja") · Q3 ya (lalat kering di tengah guyuran air) · Q4 ya (sekali sikat lebih ampuh dari disiram tiap hari) · Q5 ya (selotip penuh lalat dari bawah).

Bentuk cerita keempat puluh empat "salah alamat": tembok disiram, ditepok, jendela ditutup, air mendidih; selotip di lubang air membuktikan mereka datang dari bawah.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 141 kata, perkiraan ±61 dtk)
0. Lalat kamar mandi ini udah disiram tiga kali, basah aja nggak.
1. Budi kesel: "Ini lalat apa bebek?"
2. Budi ganti senjata. Ditepok satu-satu pakai sandal, sampai temboknya bersih.
3. Besok paginya nongol lagi. Malah nambah.
4. Rani bilang masuknya dari jendela. Jendelanya ditutup, ventilasinya dilakban.
5. Besoknya? Sepuluh ekor, nempel santai di tembok.
6. Budi nuangin air mendidih ke lubang air. Dua hari sepi, terus balik lagi.
7. Ibu nempelin selotip di atas lubang air. "Tungguin semalam."
8. Paginya, selotipnya penuh lalat. Nempelnya dari bawah.
9. Jadi begini. Mereka nggak masuk dari luar. Mereka lahir di dalam pipa itu.
10. Di dinding pipanya ada lendir, dari sisa sabun sama rambut. Di situ mereka bertelur, bisa sampai seratus.
11. Kamu ngebasmi yang di tembok, padahal pabriknya jalan terus di bawah kakimu.
12. Makanya lendirnya disikat sampai bersih. Pabriknya langsung tutup.
13. Dua minggu kamar mandi Budi sepi. Terus Budi males nyikat, dan pagi ini,
    (loop ke kalimat 0)

## Judul (draf)
1. Lalat Kecil di Kamar Mandi, Masuk dari Mana? #shorts  (rekomendasi)
2. Lalat Kamar Mandi Disiram Kok Nggak Basah? #shorts
3. Tiap Hari Disiram, Kok Lalatnya Balik Lagi? #shorts

Komentar pin (draf): "Di kamar mandimu ada berapa ekor? Coba cek sekarang."

## Set dan aset (rencana)
Kamar mandi dari Kumis/Kutu rambut (`kamarMandiBG`, `wastafelFG` env_kumis). Ada: `drawGayung` + `aliranAir` + `drawSikatCuci` (env_kunyit), `drawSelotip` + `drawSendal` (env_cicakn), `drawLup`. Baru (`web/env_lalatkm.js`): `drawLalatKM` satu fungsi (mungil, berbulu, sayap membentuk hati, air menggelinding di bulunya, gepeng, bertelur), lubang air berkisi, penampang pipa (`pipaBG`: lendir, telur, larva, lalat merangkak naik), pabrik lalat di bawah lantai yang lampunya padam saat disikat.

## Catatan produksi
Beda bentuk dari lalat nasi goreng (tayang 11-12): mungil, abu-abu, berbulu seperti ngengat. Twist-nya mirip Kutu beras (17-12, "udah di dalam dari awal"), karena itu diberi jarak empat hari. Lalat limbah tidak menggigit, jangan ditakut-takuti. Deskripsi: sikat lubang air dan sambungan di bawahnya; jangan mencampur pemutih dengan pembersih lain; hati-hati air mendidih.
Jadwal usulan Senin 21-12-2026, 05.30 WIB.

## Produksi (15-12-2026)
- Disetujui pemilik ("Oke, lanjut semua"). Terjadwal di Studio (15-12-2026): Senin 21-12-2026, 05.30 WIB, judul 1.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate. Semua kata cocok dengan naskah.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/lalat-kamar-mandi`.
- Aset: `web/env_lalatkm.js` (lalat satu fungsi berbulu, kamar mandi dengan potongan tanah, saringan, pipa berlendir, pabrik lalat, gayung, sandal, bebek, panci, selotip gulung, sikat).
- 26 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

# Naskah: [VERSI 3D] Kembang api nggak jadi nyala, aman didekati? (23-12-2026, episode 3D kesembilan belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: musim (malam tahun baru).
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: nyalain kembang api, apinya mati, terus disamperin atau disulut lagi."

Saringan v8: Q1 ya (malam tahun baru, semua orang) · Q2 ya ("sumbunya udah habis, udah mati") · Q3 ya (Budi menengok lubang, frame 0) · Q4 ya (tegang, takut) · Q5 ya (hitungan 3 detik sunyi, lalu meledak sendiri di tengah jalan).

Bentuk cerita ke-65 "hitungan yang bohong": sudah dilarang Ibu, dihitung tiga detik sunyi, Budi merasa aman dan maju lagi, lalu meledak tanpa disulut. Yang terbang cuma topinya. Penjelasan: bara di dalam sumbu masih jalan.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Semua ngitung mundur. Tiga, dua, satu, eh," -> kalimat 0 (waktu negatif: kembang api yang disulut tidak jadi nyala).

## Naskah (`script.json`, 138 kata, 62,0 dtk)
0. Kembang api Budi mati, terus dia nengokin lubangnya.
1. Ibu loncat dari teras, narik dia menjauh. "Jangan ditengok!"
2. Kata Budi: "Kan udah mati. Sumbunya aja udah habis."
3. Satu detik. Dua detik. Tiga detik. Sunyi.
4. Budi nyengir, terus maju lagi sambil bawa korek.
5. Duar! Belum sempat disulut, kembang apinya meledak sendiri.
6. Untung baru setengah jalan. Yang terbang cuma topinya.
7. Rani pucat. "Tadi siapa yang nyulut?"
8. Jadi begini. Di luar apinya mati, tapi di dalam sumbunya masih bisa ada bara yang jalan pelan-pelan.
9. Kayak obat nyamuk bakar. Nggak ada apinya, tapi habis juga.
10. Meledaknya bisa telat semenit, bisa lebih. Dari luar nggak kelihatan.
11. Makanya kalau mati, jangan ditengok, jangan disulut lagi. Mundur, tunggu 20 menit, baru direndam di ember.
12. Ibu masang alarm. Budi nungguin sambil makan jagung.
13. Pas jam 12, kembang api terakhir disulut. Semua ngitung mundur. Tiga, dua, satu, eh,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("dua puluh menit", "jam dua belas").

## Judul
1. Kembang Api Nggak Jadi Nyala, Aman Didekati? #shorts  (rekomendasi)
2. Kembang Api Mati, Terus Ditengok Lubangnya? #shorts
3. Sumbunya Udah Habis, Kok Masih Meledak? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (138/138 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 50 bunyi, 8,0 per 10 dtk (puncak 10), tutup 0%, p95 -13,2 dB.
- Aset: `web/kembang3d.js` (`halamanTB` halaman malam tahun baru, `tabung3` kembang api berwajah, `letus`/`letusS`, `asapTipis`, `percik`, `topiK`/`topiDi`, `BUDIT`, `korek3`, `titikSumbu`, `dalam3` potongan dalam sumbu, `obatNyamuk`, `jagung3`), `bantu3d.js`.
- Gambar: 38 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: nengok lubang (0), Ibu narik (1), "kan udah mati" (2), satu dua tiga detik sunyi (3), maju lagi bawa korek (4), DUAR sendiri (5), topinya terbang (6), "siapa yang nyulut?" (7), bara di dalam sumbu (8), obat nyamuk bakar (9), bisa telat semenit (10), mundur, tunggu 20 menit, rendam (11), alarm + jagung (12), jam 12 hitung mundur (13) + loop.
- Render: `build.ps1 -Dir episodes/kembang-api`; sampul `node thumb.js`.

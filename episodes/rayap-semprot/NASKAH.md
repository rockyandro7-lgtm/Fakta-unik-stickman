# Naskah: [VERSI 3D] Rayap udah disemprot, kok balik lagi? (23-12-2026, episode 3D kelima belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: hewan kecil di rumah.
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: lihat rayap di kusen atau lemari, langsung disemprot, terus muncul lagi."

Saringan v8: Q1 ya (rumah berkayu, hampir semua pernah) · Q2 ya ("semprot sampai mati semua") · Q3 ya (jari nembus pintu, frame 0) · Q4 ya (takut rumah ambruk, duit) · Q5 ya (pintu, meja, kursi rusak bergiliran walau sudah disemprot).

Bentuk cerita ke-61 "rumah ambruk satu-satu": disemprot dua kali, tetapi pintu, meja, lalu kursi ambruk bergiliran. Pembalikan: Rani malah menaruh makanan rayap, dan justru itu yang menghabiskan sarangnya.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tinggal pintu kamar mandi yang belum dicek. Jadi," -> kalimat 0 (waktu negatif: Budi mengulurkan jari ke pintu).

## Naskah (`script.json`, 131 kata, 61,4 dtk)
0. Jari Budi nyentuh pintu, pintunya langsung bolong.
1. Dari luar masih mulus. Dalamnya kosong, habis dimakan rayap.
2. Budi ngambil semprotan. Cesss! Rayapnya tumbang semua.
3. Seminggu kemudian, Ibu naruh piring. Kaki mejanya patah.
4. Disemprot lagi. Minggu depannya, Rani duduk. Kursinya yang ambruk.
5. Budi ngos-ngosan. "Perasaan udah mati semua!"
6. Terus Rani naruh kotak kecil di dekat tembok. Isinya makanan rayap.
7. Budi melongo: "Lah, malah dikasih makan?"
8. Jadi begini. Yang kena semprot itu cuma tukang belanjanya. Rumahnya di bawah tanah, isinya bisa ratusan ribu.
9. Ratunya juga di sana, bertelur terus tiap hari.
10. Nah, makanan di kotak itu ada racunnya, tapi pelan. Jadi sempat dibawa pulang, disuapin ke semuanya, sampai ke ratunya.
11. Kayak pesan antar. Kurirnya sendiri yang nganterin sampai ke kamar ratu.
12. 3 bulan kemudian, rumahnya sepi. Tinggal pintu kamar mandi yang belum dicek. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("ratusan ribu", "Tiga bulan").

## Judul
1. Rayap Udah Disemprot, Kok Balik Lagi? #shorts  (rekomendasi)
2. Pintu Mulus Kok Dalamnya Kosong? #shorts
3. Rayap Malah Dikasih Makan? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (131/131 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 43 bunyi, 6,9 per 10 dtk (puncak 10), tutup 0%, p95 -13,7 dB.
- Aset: `web/rayap3d.js` (`rayap3`, `rayapDi`, `texKeropos`, `lubang3`, `liang3`, `diLorong`, `mahkota3`, `ratu3`, `telur3R`, `umpan3`, `mejaPatah3`, `piring3`), `props3db.js` (`pintu3`, `kursi3`, `semprot3`, `serpih`), `ruang3d.js`, `bantu3d.js`.
- Gambar: 32 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: jari nembus pintu (0), luar mulus dalam kosong, dimakan rayap (1), disemprot, tumbang semua (2), kaki meja patah (3), disemprot lagi, kursi ambruk (4), "perasaan udah mati semua" (5), Rani naruh kotak umpan (6), "malah dikasih makan?" (7), yang kena cuma tukang belanja, rumahnya di tanah (8), ratu bertelur (9), racun pelan dibawa pulang (10), pesan antar ke kamar ratu (11), sepi, pintu kamar mandi belum dicek (12) + loop.
- Render: `build.ps1 -Dir episodes/rayap-semprot`; sampul `node thumb.js`.

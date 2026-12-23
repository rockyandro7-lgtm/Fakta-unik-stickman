# Naskah: [VERSI 3D] Udah difogging, kok nyamuknya masih banyak? (23-12-2026, episode 3D kedelapan belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: hewan kecil di rumah.
Dari rencana 24-12 s.d. 1-1 yang disetujui pemilik (23-12: "produksi 11-17"), dengan **irama gambar v9** (permintaan pemilik: gerak kamera, pergantian adegan, dan shot lebih banyak; lihat `fakta-unik/reference/irama-gambar-v9.md`).
"Penonton yang menonton ini juga melakukan/mengalami: rumahnya difogging, lega sebentar, seminggu kemudian nyamuknya balik."

Saringan v8: Q1 ya (fogging ada di semua kampung/kompleks) · Q2 ya ("habis difogging pasti bersih") · Q3 ya (hujan nyamuk mati, frame 0) · Q4 ya (bentol, takut DBD) · Q5 ya (dua kali fogging, dua kali balik tepat seminggu, misteri).

Bentuk cerita ke-64 "menang tiap minggu, kalah tiap minggu": Budi merayakan kemenangan dua kali, nyamuknya balik tepat seminggu kemudian. Pembalikan: Rani menyenter bak mandi, isinya ratusan jentik yang ikut joget.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi di belakang rumah, ada satu ember yang kelupaan. Jadi," -> kalimat 0 (waktu negatif: nyamuk mulai berjatuhan).

## Naskah (`script.json`, 121 kata, 59,6 dtk)
0. Nyamuk di rumah Budi jatuh kayak hujan, habis fogging.
1. Budi nyapu bangkainya sambil joget. "Merdeka!"
2. Malamnya tidur nyenyak. Nggak pakai lotion, nggak pakai selimut.
3. Seminggu kemudian, ngiung. Satu, dua, terus serombongan.
4. Budi bentol 12. "Asapnya palsu, nih! Fogging lagi!"
5. Asap lagi, sepi lagi. Seminggu kemudian, rombongan baru datang lagi.
6. Rani curiga. Kok selalu pas seminggu?
7. Dia nyenter bak mandi. Airnya gerak-gerak sendiri.
8. Isinya ratusan jentik, lagi joget juga.
9. Jadi begini. Asapnya cuma kena nyamuk yang lagi terbang. Jentiknya di dalam air, aman.
10. Seminggu aja, jentik itu udah tumbuh sayap, terus terbang nyari kamu.
11. Kayak ngepel lantai, tapi kerannya masih bocor.
12. Akhirnya baknya dikuras, disikat, ditutup. Seminggu, sepi. Dua minggu, tetap sepi.
13. Tapi di belakang rumah, ada satu ember yang kelupaan. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("dua belas").

## Judul
1. Udah Difogging, Kok Nyamuknya Masih Banyak? #shorts  (rekomendasi)
2. Habis Fogging Nyamuknya Balik Pas Seminggu? #shorts
3. Fogging Berkali-kali, Nyamuknya dari Mana? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; satu dari tujuh episode 29 Des - 1 Jan). Timing kata dari alignment hasil generate (121/121 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 48 bunyi, 8,0 per 10 dtk (puncak 10), tutup 0%, p95 -15,3 dB.
- Aset: `web/fogging3d.js` (`jentik3`, `kepompong3`, `irisan3`, `hujanNyamuk`, `bangkai`, `sorot`, `bentolMuka`, `fogger3`), `web/mandi3d.js` (kamar mandi: bak, keran, air), `kamar3d.js`, `kebun3d.js`, `bantu3d.js`.
- Gambar: 38 potongan, dicek dengan `cek_irama.js`. Isi per kalimat: hujan nyamuk (0), nyapu sambil joget (1), tidur nyenyak (2), ngiung serombongan (3), bentol 12, "asapnya palsu" (4), asap lagi, sepi lagi, balik lagi (5), "kok selalu pas seminggu?" (6), nyenter bak (7), ratusan jentik joget (8), asap cuma kena yang terbang (9), tumbuh sayap (10), ngepel tapi keran bocor (11), dikuras, disikat, ditutup, sepi (12), ember kelupaan (13) + loop.
- Render: `build.ps1 -Dir episodes/fogging-nyamuk`; sampul `node thumb.js`.

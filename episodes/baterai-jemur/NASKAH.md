# Naskah: [VERSI 3D] Baterai remote dijemur, keisi lagi? (23-12-2026, episode 3D kesebelas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: alat listrik rumah.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi 6-10").
"Penonton yang menonton ini juga melakukan/mengalami: baterai remote habis, dijemur atau digosok-gosok dulu biar nyala lagi."

Saringan v8: Q1 ya (remote semua rumah) · Q2 ya ("dijemur biar keisi lagi") · Q3 ya (baterai di tampah kayak kerupuk, frame 0) · Q4 ya (hemat) · Q5 ya (berhasil dulu, lalu makin sebentar, akhirnya bocor).

Bentuk cerita ke-57 "hidup lagi, makin sebentar": sukses palsu: habis dijemur TV-nya nyala sampai malam, hari kedua cuma 10 menit, hari ketiga sekali pencet mati, dijemur lebih lama malah keluar cairan.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi yang lama, sayang kalau dibuang. Jadi," -> kalimat 0 (waktu negatif: Budi menaruh baterai di tampah).

## Naskah (`script.json`, 136 kata, 61,3 dtk)
0. Budi ngejemur baterai remote di tampah, biar keisi lagi.
1. Kata Rani: "Itu baterai, Bud, bukan kerupuk!"
2. Eh, 2 jam kemudian dipasang, TV-nya nyala. Rani langsung diam.
3. Kata Budi: "Tuh, matahari kan gratis!" Baterai jam sama baterai senter ikut dijemur semua.
4. Hari pertama, remotenya kuat sampai malam.
5. Hari kedua dijemur lagi, kuatnya cuma 10 menit. Hari ketiga, sekali pencet, mati.
6. Budi jemur lebih lama, dari pagi sampai sore. Baterainya malah ngeluarin cairan.
7. Jadi begini. Matahari nggak ngisi baterainya. Yang keluar itu sisa tenaga terakhir.
8. Baterai yang hampir habis masih punya sisa sedikit, tapi keluarnya susah. Kena hangat, jalannya lancar sebentar.
9. Kayak odol yang udah tipis. Digulung, dipencet, keluar lagi. Tapi nggak ada odol baru yang masuk.
10. Dan kalau kepanasan, baterainya bisa bocor, remotenya ikut rusak.
11. Akhirnya Ibu beliin baterai baru. Tapi yang lama, sayang kalau dibuang. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): TV ditulis `tivi` di prompt suara (ejaan yang sudah disetujui pemilik), caption tetap `TV`.

## Judul
1. Baterai Remote Dijemur, Keisi Lagi? #shorts  (rekomendasi)
2. Baterai Habis Dijemur, Kok Nyala Lagi? #shorts
3. Matahari Bisa Ngisi Baterai Remote? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 27-29 Des = 2.242 kredit). Timing kata dari alignment hasil generate (136/136 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 40 bunyi, 6,5 per 10 dtk (puncak 10), tutup 0%, p95 -16,1 dB.
- Aset: `web/baterai3d.js` (`baterai3`, `tampah3`, `remote3`, `remoteBelakang3`, `senterB3`, `jam3`, `matahari3`, `odol3`, `bocoran3`, `lampuB3`), `web/kebun3d.js`, `ruang3d.js` (tanpa hujan), `bantu3d.js`.
- Shot (16): baterai di tampah (0), "bukan kerupuk" (1), TV nyala, Rani diam (2), semua baterai dijemur (3), hari 1 sampai malam (4), hari 2 cuma 10 menit, hari 3 mati (5), dijemur seharian, keluar cairan (6), matahari nggak ngisi (7), sisa tenaga susah keluar, kena hangat lancar (8), odol tipis (9), remote ikut rusak (10), baterai baru + yang lama sayang dibuang (11) + loop.
- Render: `build.ps1 -Dir episodes/baterai-jemur`; sampul `node thumb.js`.

# Naskah: [VERSI 3D] Jari dikretekin terus, nanti rematik? (23-12-2026, episode 3D kesepuluh)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: kebiasaan badan semua orang.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi nomor 1-5 untuk 24-26 Des").
"Penonton yang menonton ini juga melakukan/mengalami: ngeretekin jari, terus dimarahin "nanti rematik"."

Saringan v8: Q1 ya (hampir semua orang) · Q2 ya ("nanti rematik") · Q3 ya (krek 10x, penghitung naik, frame 0) · Q4 sedang (takut rematik di hari tua) · Q5 ya (kiri vs kanan, 10 tahun, 50 tahun).

Bentuk cerita ke-55 "tangan kiri lawan tangan kanan": uji banding di badan sendiri, waktunya dipercepat 50 tahun, Rani tua jadi juri. Dua-duanya tidak rematik, dan ternyata ada orang yang benar-benar mencobanya.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Nah, 20 menit kemudian," -> kalimat 0 (waktu negatif: Budi menunggu, senyum licik, tangan mendekat ke jari).

## Naskah (`script.json`, 134 kata, 62,3 dtk)
0. Jari Budi bunyi krek 10 kali, Ibu langsung teriak.
1. Kata Ibu: "Berhenti! Nanti tuanya rematik!"
2. Budi penasaran. Mulai hari itu, yang dikretekin cuma tangan kiri. Tangan kanannya dibiarin.
3. Sehari 2 kali. Setahun, 10 tahun, sampai 50 tahun.
4. Rambutnya udah putih, jalannya udah bungkuk. Rani yang jadi jurinya.
5. Tangan kanan, nggak rematik. Tangan kiri, eh, nggak rematik juga.
6. Kedengarannya ngarang. Tapi ada orang yang beneran nyoba ini, 50 tahun.
7. Terus bunyi kreknya dari mana? Bukan tulang yang patah.
8. Jadi begini. Di sela tulang jari ada cairan pelicin. Pas ditarik, selanya melebar mendadak, terus muncul rongga gas. Krek!
9. Kayak nyabut tutup termos. Bunyinya plop, tapi termosnya nggak rusak.
10. Makanya habis bunyi, jari yang sama nggak bisa langsung bunyi lagi. Tunggu sekitar 20 menit.
11. Tapi jangan dipaksa. Kalau sampai sakit atau bengkak, berhenti.
12. Nah, 20 menit kemudian,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis dengan huruf di prompt suara (sepuluh, dua, lima puluh, dua puluh); `merge.json` mengembalikan ke digit di caption.

## Judul
1. Jari Dikretekin Terus, Nanti Rematik? #shorts  (rekomendasi)
2. Jari Dikretekin 50 Tahun, Hasilnya? #shorts
3. Bunyi Krek di Jari Itu Apa? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 24-26 Des = 2.288 kredit). Timing kata dari alignment hasil generate (134/134 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 49 bunyi, 7,8 per 10 dtk (puncak 10), tutup 0%, p95 -14,2 dB.
- Aset: `web/jari3d.js` (tangan3 berjari: kepal, tarik, merah, gelang; kretek3 = urutan mengkretek dari daftar waktu bunyi; tua3 kumis/jenggot/kacamata; tongkat3, papan3, lup3, termos3, sumbat3, dan 2D tanganRematik2, tulang2, sendi2), `ruang3d.js`, `bantu3d.js`. `tokoh3d.js` menerima `o.hair` dan `o.tuftCol` (rambut putih).
- Shot (15): hook krek 10x (0), "nanti rematik!" (1), cuma tangan kiri (2), tahun ke-1 sampai ke-50 (3), Budi bungkuk + Rani juri (4), dua tangan diperiksa (5), kakek yang beneran nyoba (6), bukan tulang patah (7), penampang sendi: rongga gas (8), tutup termos (9), nggak bisa bunyi lagi + jam (10), sakit/bengkak berhenti (11), loop (12).
- Render: `build.ps1 -Dir episodes/kretek-jari`; sampul `node thumb.js`.

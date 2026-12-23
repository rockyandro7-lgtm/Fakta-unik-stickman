# Naskah: [VERSI 3D] HP panas dimasukin kulkas biar adem? (23-12-2026, episode 3D ketiga belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: HP/listrik.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi 6-10").
"Penonton yang menonton ini juga melakukan/mengalami: HP panas habis main, didinginin cepat-cepat (ditiup, dikipasin, ditempel es, dimasukin kulkas)."

Saringan v8: Q1 ya (HP panas semua orang) · Q2 ya ("masukin kulkas aja") · Q3 ya (HP di sebelah telur, frame 0) · Q4 ya (takut HP rusak) · Q5 ya (berhasil 10 menit, keambil Ibu buat didadar, naik ke freezer, kamera buram).

Bentuk cerita ke-59 "HP dikira telur, naik level ke freezer": sukses palsu lalu naik level: 10 menit di kulkas adem, HP hampir digoreng Ibu, besoknya freezer, kameranya buram dan tidak hilang dilap 10 kali karena embunnya di dalam.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi habis main 2 jam lagi," -> kalimat 0 (waktu negatif: Budi membuka kulkas dan membawa HP ke rak).

## Naskah (`script.json`, 141 kata, 62,4 dtk)
0. Budi naruh HP di kulkas, persis di sebelah telur.
1. Habis dipakai main 2 jam, HP-nya panas banget. Di kulkas 10 menit, langsung adem.
2. Budi bangga: "Pinter, kan? Panas, kulkasin. Panas lagi, kulkasin lagi."
3. Sampai Ibu mau bikin telur dadar, yang keambil malah HP.
4. Besoknya, Budi naik level. Langsung masuk freezer, biar lebih cepat.
5. Begitu dikeluarin, kameranya buram. Dilap 10 kali, nggak hilang juga.
6. Ternyata buramnya bukan di luar. Itu embun, di dalam HP-nya.
7. Padahal HP Rani juga panas. Cuma dimatiin, ditaruh di meja, adem sendiri.
8. Jadi begini. Badan HP-nya dingin, udara di luar hangat. Uap air di udara langsung nempel, jadi embun.
9. Kayak gelas es teh yang keringetan. Bedanya, ini yang keringetan mesinnya.
10. Air ketemu listrik, HP-nya bisa konslet.
11. Jadi kalau HP panas, matiin dulu, taruh di tempat yang teduh.
12. Untungnya, HP Budi masih selamat. Tapi habis main 2 jam lagi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): HP ditulis `hape` di prompt suara (ejaan yang sudah disetujui pemilik), caption tetap `HP`.

## Judul
1. HP Panas Dimasukin Kulkas Biar Adem? #shorts  (rekomendasi)
2. HP Masuk Freezer, Kok Kameranya Buram? #shorts
3. HP Panas, Kulkasin Aja? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 27-29 Des = 2.242 kredit). Timing kata dari alignment hasil generate (141/141 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 45 bunyi, 7,1 per 10 dtk (puncak 9), tutup 0%, p95 -15,0 dB.
- Aset: `web/hpk3d.js` (`kulkasF3d` kulkas dengan freezer yang bisa dibuka, `telurRak` telur berwajah, `hpMuka`/`isiMuka` HP berwajah panas-dingin, `hpBelakang3` punggung HP + kamera berembun, `lap3`, `wajanHP3`), `hp3d.js` + `env_apps.js`, `dapur3d.js`, `ruang3d.js`, `bantu3d.js`.
- Shot (15): HP masuk rak telur (0), main 2 jam, panas, 10 menit adem (1), "panas, kulkasin" dua kali (2), Ibu mau dadar, keambil HP (3), freezer (4), kamera buram, dilap 10 kali (5), embunnya di dalam (6), HP Rani dimatiin, adem sendiri (7), HP dingin + udara hangat = embun (8), es teh keringetan (9), air + listrik = konslet (10), matiin + tempat teduh (11), main 2 jam lagi (12) + loop.
- Render: `build.ps1 -Dir episodes/hp-kulkas`; sampul `node thumb.js`.

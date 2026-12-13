# Naskah: HP dicabut jam dua malam biar baterainya nggak kepenuhan (SUDAH DIRENDER 12-12-2026, 61,5 dtk, 22 shot)

Mengikuti **resep v8**. Kelompok: alat listrik rumah (AC 16 1,44 jt, Kipas 409K).
"Penonton yang menonton ini juga mengalami/melakukan: ngecas HP semalaman sambil khawatir baterainya rusak, dan menaruh HP di bawah bantal."

Saringan v8: Q1 ya (semua, terutama 13-17) · Q2 ya ("jangan dicas semalaman, nanti soak") · Q3 sedang-kuat (HP berperut buncit, Budi mata panda mencabut kabel) · Q4 ya (baterai soak = ganti baterai) · Q5 sedang (HP keluar dari bantal kayak gorengan).

Bentuk cerita ketiga puluh dua "yang paling disiplin malah kalah": dua HP kembar, uji banding setahun; Budi bangun tiap jam 2, Rani santai; HP Budi yang soak karena selama ini dicas di bawah bantal.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Loop: "Sekarang HP Budi tidurnya di meja. Tapi karena udah kebiasaan," -> kalimat 0.

## Naskah (`script.json`, 138 kata, perkiraan ±59 dtk)
0. HP Budi dicabut tiap jam dua malam, biar baterainya nggak kepenuhan.
1. Rani santai. HP-nya ditinggal nyolok di meja sampai pagi.
2. Budi ngeledek: "Lihat aja, baterai kamu yang duluan soak."
3. Padahal HP mereka kembar, belinya barengan.
4. Tiap malam alarm bunyi, Budi bangun, cabut, tidur lagi. Matanya udah kayak panda.
5. Setahun kemudian, HP Rani masih tahan seharian.
6. HP Budi? Baru 30 persen, tiba-tiba mati.
7. Budi nggak terima. Sampai Rani ngangkat bantalnya.
8. HP Budi ada di situ, lagi dicas, panasnya kayak baru diangkat dari wajan.
9. Jadi begini. Begitu penuh, HP berhenti ngecas sendiri. Nggak ada yang namanya kepenuhan.
10. Yang bikin baterai cepat tua itu panas. Di bawah bantal, panasnya nggak bisa keluar.
11. Kayak kamu disuruh lari keliling lapangan, tapi pakai selimut.
12. Taruh aja di meja, kena udara, terus tidur yang nyenyak.
13. Sekarang HP Budi tidurnya di meja. Tapi karena udah kebiasaan,
    (loop ke kalimat 0)

## Judul
1. Ngecas HP Semalaman Bikin Baterai Soak? #shorts  (rekomendasi)
2. HP Dicas Sampai Pagi, Baterainya Kepenuhan? #shorts
3. Cas HP Harus Dicabut Pas 100 Persen? #shorts

## Rencana aset awal
Kamar dua sisi (env_ac `rumahAC`/`drawKasur`) malam. Baru: `drawHPb` satu fungsi (berwajah: kenyang, buncit, panas, mati; persen baterai), jam weker (`drawWeker` env_ayam), bantal terangkat + hawa panas, lari pakai selimut.

## Catatan produksi
Beda dari episode Charger Nyolok (itu soal tagihan listrik). Suara: "hape", "cas". Deskripsi boleh menambah: HP di bawah bantal saat dicas juga berbahaya.

## Produksi (12-12-2026)
- Disetujui pemilik 12-12 ("Oke, lanjut semua"). Terjadwal di Studio (13-12): Selasa 15-12-2026, 05.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 503 kredit, 65,8 dtk mentah. Timing kata 138/138 cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/hp-cas`.
- Aset: `web/env_hpcas.js` (`drawHPb` satu fungsi kenyang/buncit/panas/mati, kabel + adaptor + colokan, kamar Budi dan Rani malam, ranjang + bantal, mata panda, baterai yang menua, wajan, lapangan) + salinan `env_ayam.js` (`drawWeker`) dan `env_ac.js` (selimut).
- 22 shot di `web/shots.js` memakai `shots_base.js` (pembantu bersama), efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

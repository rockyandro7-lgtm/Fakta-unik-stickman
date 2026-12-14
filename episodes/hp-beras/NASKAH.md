# Naskah: HP nyebur dikubur di beras tiga hari (SUDAH DIRENDER 14-12-2026, 66,1 dtk, 24 shot)

Mengikuti **resep v8**. Kelompok: kebiasaan yang hampir semua penonton lakukan sendiri (pola Pisang 2,09 jt dan AC 16 1,48 jt).
"Penonton yang menonton ini juga mengalami/melakukan: HP-nya pernah kena air, lalu langsung dimasukkan ke beras."

Saringan v8: Q1 ya (semua, terutama 13-17) · Q2 ya ("HP basah? masukin beras!") · Q3 ya (HP terkubur di gunungan beras) · Q4 ya (HP rusak = jutaan) · Q5 ya (butir beras keluar dari lubang casan).

Bentuk cerita ketiga puluh delapan "dua korban, dua obat": dua HP nyebur barengan, satu dikubur beras, satu dimatikan dan diangin-anginkan; dibandingkan hari ke-1, 2, 3 (pola Pisang/AC).
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 146 kata, perkiraan ±63 dtk)
0. HP Budi dikubur di beras tiga hari, biar airnya kesedot.
1. Soalnya Budi sama Rani rebutan foto di pinggir kolam, dan HP mereka nyebur dua-duanya.
2. Rani nggak pakai beras. HP-nya langsung dimatiin, dilap, terus diberdiriin di depan kipas.
3. Budi ngeledek: "Semua orang juga tahu, HP basah obatnya beras!"
4. Hari pertama, Budi penasaran. HP-nya digali, dinyalain. Nyala! Dikubur lagi.
5. Hari kedua, digali lagi. Layarnya kedip-kedip. Berasnya ditambah sekarung.
6. Hari ketiga, HP Rani nyala kayak biasa.
7. HP Budi? Mati total. Dari lubang casannya malah keluar beras.
8. Jadi begini. Airnya ada di dalam HP, berasnya cuma nempel di luar. Kayak rumah kebanjiran, tapi yang dipel terasnya.
9. Yang bikin rusak itu air ketemu listrik. Tiap Budi nyalain buat ngecek, karat di dalamnya makin nyebar.
10. Makanya matiin dulu, jangan dicas, lubangnya hadap bawah, terus biarin kena angin.
11. Budi beli HP baru. Seminggu kemudian nyebur lagi, dan Rani lagi nggak di rumah, jadi
    (loop ke kalimat 0)

## Judul
1. HP Nyebur, Masukin Beras? #shorts  (rekomendasi)
2. HP Basah Dikubur di Beras, Sembuh? #shorts
3. HP Kena Air Obatnya Beras? #shorts

## Set dan aset (rencana)
Kamar/ruang tengah (env_hpcas, env_kipas). Ada: HP berwajah (`env_hpcas`), kipas angin (env_kipas), karung beras (env_magic). Baru: HP berlumuran air + genangan dalam (rontgen HP: papan, tetes air, karat menyebar), gunungan beras + gagang HP, kolam, kalender hari 1-3, rumah kebanjiran dengan teras dipel.

## Catatan produksi
"HP" ditulis `hape` di prompt suara, caption tetap `HP`. Jarak dari HP dicas (Sel 15-12) tiga hari. Jangan menjanjikan HP pasti selamat: deskripsi wajib menulis "kalau terendam lama, kena air laut, atau tetap bermasalah, bawa ke tukang servis."
Jadwal usulan Jumat 18-12-2026, 05.30 WIB.

## Produksi (14-12-2026)
- Disetujui pemilik 14-12 ("Oke, lanjut semua"; ejaan suara "Nomor 1 semua"). Terjadwal di Studio (14-12): Jumat 18-12-2026, 05.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 532 kredit, 72,0 dtk mentah. Timing kata dari alignment hasil generate, 100% cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/hp-beras`.
- Aset: `web/env_hpberas.js` (HP satu fungsi: nyala/kedip/mati/berisi air, baskom + gundukan beras, karung, isi HP dengan air + karat, kolam renang, rumah kebanjiran, dudukan + angin kipas, colokan casan, dus HP).
- 24 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

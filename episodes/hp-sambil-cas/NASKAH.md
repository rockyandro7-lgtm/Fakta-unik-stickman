# Naskah: [VERSI 3D] Main HP sambil dicas, bisa meledak? (24-12-2026, episode 3D ke-dua puluh dua)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: HP (kelompok HP dicas 4,93 juta).
Dari usulan Januari 2027 (`topik_bank.md`), disetujui pemilik 23-12: "Langsung render 1-5, tanpa menunggu data 28 Des".
"Penonton yang menonton ini juga melakukan/mengalami: main HP sambil dicas tiap hari, dan pernah dilarang "nanti meledak!"."

Saringan v8: Q1 ya (hampir semua orang, terutama 13-17) · Q2 ya ("jangan main HP sambil dicas, nanti meledak") · Q3 ya (Budi main HP pakai helm, frame 0) · Q4 ya (takut kebakaran, casan murah) · Q5 ya (yang meleleh justru waktu HP-nya nggak dimainin).

Bentuk cerita ke-72 "pakai helm, yang meledak malah yang nggak dimainin": Budi pakai helm karena takut meledak, sejam cuma panas. Begitu casannya diganti yang 10 ribuan dan HP-nya ditinggal, justru di situ casannya meleleh. Pembalikan: bukan mainnya, tapi casannya.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi Ibu tetap nggak percaya. Jadi," -> kalimat 0 (waktu negatif: helm dipakaikan lagi ke Budi).

## Naskah (`script.json`, 130 kata, 62,1 dtk)
0. Budi main HP sambil dicas, tapi pakai helm, takut meledak.
1. Soalnya kata Ibu: "Jangan main HP sambil dicas! Nanti meledak!"
2. 10 menit, aman. Sejam, HP-nya panas, tapi nggak meledak juga.
3. Budi mulai pede. Helmnya dilepas.
4. Terus casannya hilang. Budi beli yang baru, 10 ribuan.
5. Malamnya HP-nya dicas, nggak dimainin sama sekali. Ditinggal nonton.
6. Tiba-tiba bau gosong. Casannya meleleh!
7. Ibu bingung. "Lho, kan nggak dimainin?"
8. Jadi begini. HP sekarang bisa jaga diri. Kalau kepanasan, ngecasnya dipelanin sendiri.
9. Yang bisa bikin kebakaran itu casan abal-abal, kabel yang ngelupas, atau baterai yang udah kembung.
10. Kayak kompor gas. Yang bahaya bukan masaknya, tapi selangnya yang bocor.
11. Main sambil dicas ruginya di baterai. Panas terus, lama-lama cepat soak. Jadi kalau udah panas, istirahatin dulu.
12. Budi beli casan yang bagus. Tapi Ibu tetap nggak percaya. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): HP ditulis `hape` di prompt suara (ejaan yang sudah disetujui pemilik), caption tetap `HP`.

## Judul
1. Main HP Sambil Dicas, Bisa Meledak? #shorts  (rekomendasi)
2. HP Dicas Sambil Dimainin, Bahaya Nggak? #shorts
3. Kok Casannya Meleleh, Padahal HP-nya Nggak Dimainin? #shorts

## Produksi versi 3D (23/24-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 2.256 kredit untuk lima episode 2-4 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 42 bunyi, 6,7 per 10 dtk (puncak 9), tutup 0%, p95 -14,9 dB.
- Aset: `web/casan3d.js` (`casan3` satu fungsi bagus/10 ribuan/meleleh/berwajah, `hpKabel` HP + kabel, `stop3`, `hpTokoh3` HP jadi tokoh, `kabelT3` kabel ngelupas, `baterai3` baterai kembung/soak, `antrean3` barisan tersangka, `komporG3` + `tabung3` + selang, `lapak3`, `ledakS`, `pikirS`, `panasS`, `asapC`, `pipaC`), `hp3d.js`, `helm3d`, `ruang3d`.
- Gambar: 41 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: main HP sambil dicas pakai helm (0), Ibu "nanti meledak!" (1), 10 menit, sejam, panas (2), helm dilepas (3), casan hilang, beli 10 ribuan (4), dicas, ditinggal nonton (5), bau gosong, casan meleleh (6), Ibu bingung (7), HP jaga diri, ngecas dipelanin (8), casan abal-abal, kabel ngelupas, baterai kembung (9), kompor gas, selang bocor (10), baterai cepat soak, istirahatin (11), casan bagus, helm balik lagi (12) + loop.
- Render: `build.ps1 -Dir episodes/hp-sambil-cas`; sampul `node thumb.js`.

# Naskah: Tikus lewat di depan keju, nengok pun nggak (SUDAH DIRENDER 12-12-2026, 66,4 dtk, 21 shot)

Mengikuti **resep v8**. Kelompok: hewan kecil di rumah.
"Penonton yang menonton ini juga mengalami/melakukan: pernah ada tikus di rumah, pasang jebakan, tikusnya nggak kena-kena."

Saringan v8: Q1 ya (tikus ada di hampir semua rumah) · Q2 ya ("tikus suka keju", dari kartun) · Q3 ya (tikus melenggang di depan keju) · Q4 ya (jebakan kosong terus, ada cara yang benar) · Q5 ya (tikus jadi langganan).

Bentuk cerita ketiga puluh tiga "dikasih gratisan dulu": dua dugaan soal umpan gagal (keju, keju mahal, ikan asin pun gagal), ternyata masalahnya jebakannya yang baru; penanda malam 1-4.
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Loop: "Ikan asinnya keburu dihabisin Budi, jadi balik lagi ke keju, dan" -> kalimat 0.

## Naskah (`script.json`, 145 kata, perkiraan ±62 dtk)
0. Tikus ini lewat di depan keju Budi, nengok pun nggak.
1. Padahal Budi yakin banget: "Di kartun, tikus pasti ngejar keju!"
2. Malam kedua, kejunya diganti yang impor, yang bolong-bolong. Masih utuh.
3. Yang hilang malah ikan asin Ibu di meja makan.
4. Budi dapat ide. Malam ketiga, jebakannya diisi ikan asin.
5. Tikusnya datang, berhenti, terus muter lewat belakang.
6. Budi frustrasi. Ibu cuma bilang: "Jebakannya jangan disetel dulu."
7. Ikan asinnya ditaruh di situ, gratis. Malam pertama, dicuekin. Malam kedua, digigit dikit. Malam ketiga, habis.
8. Malam keempat, baru jebakannya disetel. Klek!
9. Jadi begini. Tikus itu curigaan. Ada barang baru di jalurnya, dia pilih muter.
10. Kayak warung baru. Awalnya nggak ada yang berani masuk, begitu dikasih gratisan, langsung langganan.
11. Dan soal keju, itu cuma di kartun. Tikus rumah lebih doyan ikan asin sama kelapa bakar.
12. Minggu depannya, ada tikus baru. Ikan asinnya keburu dihabisin Budi, jadi balik lagi ke keju, dan
    (loop ke kalimat 0)

## Judul
1. Tikus Paling Suka Keju? #shorts  (rekomendasi)
2. Jebakan Tikus Kok Nggak Kena-Kena? #shorts
3. Kenapa Tikus Nggak Mau Masuk Jebakan? #shorts

## Rencana aset awal
Dapur malam (env_telur + `gelapRuang` env_laron). Baru: `drawTikus` satu fungsi (jalan/curiga/kenyang/ketangkap), jebakan kandang (pintu jatuh), keju, ikan asin, warung baru + papan GRATIS.

## Catatan produksi
Jebakan kandang (tikus hidup), bukan jepit. Tidak menyebut judul kartun.

## Produksi (12-12-2026)
- Disetujui pemilik 12-12 ("Oke, lanjut semua"). Terjadwal di Studio (13-12): Selasa 15-12-2026, 17.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 523 kredit, 73,7 dtk mentah. Timing kata 145/145 cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/tikus-keju`.
- Aset: `web/env_tikus.js` (`drawTikus` satu fungsi jalan/duduk/kenyang, `drawKeju`, `drawIkanAsin` utuh/digigit/tulang, `drawKelapaBakar`, `jebakBack`/`jebakFront`, `dapurT` siang/malam, `kulkasT`, `mejaT`, `petaBG`, `warungT`, `tvT` + `kartunT`).
- 21 shot di `web/shots.js` memakai `shots_base.js` (pembantu bersama), efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

# Naskah: Kejatuhan cicak, katanya bakal sial (SUDAH DIRENDER 12-12-2026, 64,2 dtk, 20 shot)

Mengikuti **resep v8**. Kelompok: hewan kecil di rumah (lanjutan Cicak 1,07 jt dan Cicak nempel 12-12).
"Penonton yang menonton ini juga mengalami/melakukan: pernah kejatuhan cicak, atau takut kejatuhan, karena katanya bawa sial."

Saringan v8: Q1 ya · Q2 ya (kepercayaan kejatuhan cicak = sial dikenal di seluruh Indonesia) · Q3 ya (cicak di atas kepala Budi) · Q4 tidak · Q5 ya (Budi pakai helm + payung di dapur).

Bentuk cerita ketiga puluh empat "sial buatan sendiri": semua kesialan Budi datang dari usahanya menghindari sial (helm -> nabrak pintu, payung -> gelas pecah, merangkak -> keinjek).
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Loop: "Besoknya Ibu ngukus lagi. Budi berdiri di tempat yang sama, dan" -> kalimat 0.

## Naskah (`script.json`, 141 kata, perkiraan ±61 dtk)
0. Cicak jatuh tepat di kepala Budi, katanya itu tanda bakal sial.
1. Rani langsung mundur tiga langkah: "Jangan deket-deket, nanti nular!"
2. Budi panik. Seharian dia jaga diri, biar nggak sial.
3. Takut ketiban, dia pakai helm di dalam rumah. Nggak kelihatan, nabrak pintu.
4. Takut kena cicak lagi, dia buka payung di dapur. Tiga gelas Ibu kesenggol, pecah.
5. Takut kepleset, dia jalan merangkak. Keinjek Rani.
6. Malamnya Budi lemas: "Tuh kan, sial beneran."
7. Ibu nunjuk ke atas kompor. Plafonnya basah, dari tadi kena uap kukusan.
8. Jadi begini. Cicak nempel pakai jutaan bulu halus di kakinya, dan bulu itu maunya kering.
9. Kena uap terus-terusan, kakinya basah, pegangannya lepas. Kayak kamu lari di keramik pakai sandal basah.
10. Jadi cicaknya nggak bawa sial. Budi sial gara-gara helm sama payungnya sendiri.
11. Yang beneran sial hari itu, ya cicaknya.
12. Besoknya Ibu ngukus lagi. Budi berdiri di tempat yang sama, dan
    (loop ke kalimat 0)

## Judul
1. Kejatuhan Cicak, Tanda Bakal Sial? #shorts  (rekomendasi)
2. Cicak Jatuh di Kepala, Bawa Sial? #shorts
3. Kenapa Cicak Bisa Jatuh ke Kepala? #shorts

## Rencana aset awal
Dapur + ruang tengah `rumahBG`. Pakai ulang `drawPlafon` + `drawCicakS` (env_cicakn), `hatHelm` (env_ikan), `drawSeta`. Baru: payung, kukusan beruap, plafon berembun, gelas pecah.

## Catatan produksi
Tandai sebagai kepercayaan ("katanya"), bukan sains; tidak mengejek yang percaya. Tayang paling cepat 5 hari sesudah Cicak nempel.

## Produksi (12-12-2026)
- Disetujui pemilik 12-12 ("Oke, lanjut semua"). Terjadwal di Studio (13-12): Rabu 16-12-2026, 05.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 496 kredit, 69,4 dtk mentah. Timing kata 141/141 cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/kejatuhan-cicak`.
- Aset: `web/env_jatuh.js` (`drawCicakJ` satu fungsi menempel terbalik/jatuh/di lantai/berperban, `dapurK` dapur dengan plafon + `plafonBasah` + `uapNaik`, `drawKukusan`, `drawPayung`, `drawGelasK` + `pecahan`, `pintuK`, `awanSial`, `papanSial` penghitung 0-3, dunia mikro `mikroK` kering/basah/lepas) + salinan `env_ikan.js` (`hatHelm`), `env_cicakn.js` (`drawSeta`, `drawSendal`), `env_jemur.js`.
- 20 shot di `web/shots.js` memakai `shots_base.js` (pembantu bersama), efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

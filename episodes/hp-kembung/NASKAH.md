# Naskah: [VERSI 3D] HP kembung, masih bisa dipakai? (25-12-2026, episode 3D ke-37)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: HP (HP dicas 4,93 juta views).
Pilihan Claude 25-12 dari cadangan usulan Januari (faktanya kuat; bahaya, jadi tidak ada cara yang bisa ditiru). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: punya HP lama yang layarnya keangkat atau casing belakangnya kembung, lalu tetap dipakai."

Saringan v8: Q1 ya (HP lama ada di hampir semua rumah) · Q2 ya ("masih nyala, pakai aja") · Q3 ya (layar HP kebuka sendiri di tangan Budi) · Q4 ya (bisa kebakar) · Q5 ya (dikaretin, ditindih kamus, roti di oven).

Bentuk cerita ke-82 "ditekan balik": layar keangkat, dikaretin (putus), ditindih kamus (kamusnya miring), Ibu bilang pakai aja, dicas makin gendut kayak roti di oven, Rani menyabut kabelnya.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Terus HP-nya dicas di bawah bantal tiap malam. Setahun kemudian," -> kalimat 0 (waktu negatif: layar mulai keangkat di tangan Budi).

## Naskah (`script.json`, 140 kata, 65,3 dtk)
0. Layar HP Budi keangkat sendiri, langsung dia karetin.
1. Rapi lagi. Besoknya, karetnya putus.
2. Ditindih kamus. Besoknya, kamusnya yang miring.
3. Kata Ibu: "Masih nyala, kan? Ya udah, pakai aja."
4. Jadi Budi ngecas. HP-nya makin gendut, kayak roti di oven.
5. Rani langsung nyabut kabelnya. "Itu bukan layarnya yang rusak. Baterainya kembung!"
6. Jadi begini. Baterai yang udah tua, atau sering kepanasan, isinya rusak, terus keluar gas.
7. Bungkusnya rapat, jadi gasnya nggak bisa keluar. Dia menggembung, layarnya kedorong dari dalam.
8. Kayak bungkus makanan yang udah basi, kembung sendiri. Ditekan bukannya sembuh, malah bisa jebol.
9. Bedanya, kalau baterai yang jebol, bisa kebakar.
10. Jadi jangan ditekan, jangan ditusuk, jangan dicas lagi. Matiin, jauhin dari yang panas, bawa ke tukang servis.
11. Baterainya diganti, HP Budi langsing lagi. Yang lama dititip di sana, bukan dibuang ke tempat sampah.
12. Terus HP-nya dicas di bawah bantal tiap malam. Setahun kemudian,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "HP" ditulis `hape` / `hapenya`, caption tetap `HP`.

## Judul
1. HP Kembung, Masih Bisa Dipakai? #shorts  (rekomendasi)
2. Layar HP Keangkat Sendiri, Ditekan Aja? #shorts
3. Baterai HP Kembung, Masih Nyala Berarti Aman? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 49 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/kembung3d.js` (`hpG` HP berwajah yang layarnya terbuka + karet, `karetTerbang`, `kamusG`, `ovenG`, `batG` baterai berwajah, `matahariG`, `irisB` irisan baterai + gas berwajah, `laukG` bungkus lauk basi, `bauG`, `cipratG`, `apiG`, `servisG` kios, `kotakG` baterai bekas, `obengG`, `jariG`, `bantalG`, `mejaG`, `topiT`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 46 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: layar keangkat, dikaretin (0), karet putus (1), ditindih kamus, miring (2), "pakai aja" (3), dicas, roti di oven (4), kabel dicabut, baterai kembung (5), baterai tua, kepanasan, keluar gas (6), bungkus rapat, layar kedorong (7), lauk basi, jebol (8), baterai jebol, kebakar (9), tiga larangan + matiin, jauhin, servis (10), diganti, dititip (11), di bawah bantal (12) + loop.
- Render: `build.ps1 -Dir episodes/hp-kembung`; sampul `node thumb.js`.

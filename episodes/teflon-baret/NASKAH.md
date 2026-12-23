# Naskah: [VERSI 3D] Teflon baret, masakannya jadi racun? (24-12-2026, episode 3D ke-dua puluh)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: dapur.
Dari usulan Januari 2027 (`topik_bank.md`), disetujui pemilik 23-12: "Langsung render 1-5, tanpa menunggu data 28 Des".
"Penonton yang menonton ini juga melakukan/mengalami: punya teflon yang udah baret tapi masih dipakai, sambil khawatir atau dimarahin karena pakai sendok besi."

Saringan v8: Q1 ya (teflon baret ada di hampir semua dapur) · Q2 ya ("teflon baret itu racun") · Q3 ya (serpihan hitam di telur yang sudah ketelan separuh, frame 0) · Q4 ya (takut keracunan, wajan dibuang) · Q5 ya (minum susu tiga gelas, siap-siap pamitan).

Bentuk cerita ke-70 "alarm salah wajan": Budi panik karena wajan yang baret, padahal yang berbahaya justru teflon baru yang mulus dan dipanasin kosong. Pembalikan di tengah: "Nah, yang ini baru bahaya!"
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Budi lega, masak lagi. Ngebaliknya pakai sendok besi. Jadi," -> kalimat 0 (waktu negatif: Budi menyuap telur).

## Naskah (`script.json`, 134 kata, 64,1 dtk)
0. Budi nemu serpihan hitam di telur dadarnya, padahal udah ketelan separuh.
1. Dicek, teflonnya baret semua. "Rani, aku keracunan!"
2. Dia minum susu 3 gelas, terus rebahan, siap-siap pamitan.
3. Sejam lewat. Dua jam lewat. Budi sehat, cuma mules kebanyakan susu.
4. Ibu beli teflon baru. Mulus, kinclong, dilarang kena sendok besi.
5. Terus dipanasin kosongan, api paling besar, ditinggal ngangkat jemuran.
6. Rani lari matiin kompornya. "Nah, yang ini baru bahaya!"
7. Jadi begini. Serpihan teflon yang ketelan itu cuma numpang lewat. Perut kita nggak bisa nyerna, jadi keluar lagi.
8. Tapi kalau wajannya kosong dan kepanasan, lapisannya rusak, ngeluarin gas yang nggak kelihatan. Kehirup, badan bisa meriang kayak flu.
9. Kayak setrika. Baret sedikit nggak masalah, ditinggal nyala baru masalah.
10. Jadi jangan dipanasin kosong. Dan kalau lapisannya udah ngelupas banyak, ganti aja.
11. Budi lega, masak lagi. Ngebaliknya pakai sendok besi. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): semua kata ditulis apa adanya, tanpa singkatan. Angka 3 ditulis angka.

## Judul
1. Teflon Baret, Masakannya Jadi Racun? #shorts  (rekomendasi)
2. Serpihan Teflon Ketelan, Bahaya Nggak? #shorts
3. Teflon Udah Baret, Harus Langsung Dibuang? #shorts

## Produksi versi 3D (23/24-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 2.256 kredit untuk lima episode 2-4 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 43 bunyi, 6,6 per 10 dtk (puncak 10), tutup 0%, p95 -14,8 dB.
- Aset: `web/teflon3d.js` (`teflon3` satu fungsi mulus/baret/ngelupas/panas, `komporT3`, `dadar3`, `piringT3`, `garpu3`, `sutil3`, `serpihan3`, `perosotan3` + `lambungF3` + `pintuKeluar3` perjalanan serpihan, `gasS`, `setrika3`, `kaosT3`, `jemurT3`, `suratT3`, `asapS`, `termoS2`, `perutT3`), `dapur3d`, `rebahSofa`.
- Gambar: 41 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: serpihan di telur, udah ketelan (0), teflonnya baret, "aku keracunan!" (1), susu tiga gelas, rebahan (2), sejam dua jam, sehat, mules (3), teflon baru (4), dipanasin kosong (5), Rani lari matiin (6), serpihan numpang lewat (7), wajan kosong kepanasan, gas nggak kelihatan, meriang (8), setrika (9), jangan kosong, ngelupas banyak ganti (10), masak lagi pakai sendok besi (11) + loop.
- Render: `build.ps1 -Dir episodes/teflon-baret`; sampul `node thumb.js`.

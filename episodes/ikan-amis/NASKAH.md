# Naskah: Ikan amis dicuci berkali-kali tetap amis (dibuat 4-12-2026)

Bentuk cerita kesembilan belas: **"penghitung yang terus naik"** (tanpa taruhan, tanpa lelucon sisipan). Budi sudah mencuci ikan lima kali, amisnya kecium sampai teras;
Rani menutup hidung dan bilang kurang lama. Ketegangan dtk 9-23 = penghitung kucing di ambang jendela yang naik tiap trik gagal (3 -> 4 -> 5):
direndam air es sejam (tetap amis), disemprot pengharum ruangan (amis rasa melati, Budi batuk). Pembalikan: Ibu pulang, peras satu jeruk nipis, tunggu sebentar, bilas sekali; amis nyaris hilang dan kucing bubar.
Rani mengira cuma ketutup wangi jeruk; Ibu: bukan. Penjelasan satu "kenapa" (dunia mikro daging ikan: zat amis basa bersayap terbang ke hidung; air cuma membilas kulit luar sementara zat terus keluar dari daging; asam mengikat zat sehingga sayapnya terlipat)
+ satu analogi (balon gas diikat pemberat bertuliskan ASAM). Loop: "Minggu depannya, jeruk nipisnya habis. Jadi," -> frame 0 (Budi mencuci lagi).
Jawaban inti di dtk 34,4-36,3 ("bukan"), penjelasan sampai 54,5, loop 3,2 dtk.

## Naskah (`script.json`, 134 kata, suara final 57,73 dtk, video 58,3 dtk)
0. Ikan ini udah Budi cuci lima kali, tapi amisnya masih kecium sampai teras.
1. Rani tutup hidung: "Kurang lama, Bud. Cuci lagi."
2. Masalahnya, sejak ikan ini masuk rumah, kucing di jendela terus nambah.
3. Direndam air es sejam, tetap amis. Kucingnya empat.
4. Disemprot pengharum ruangan, jadi amis rasa melati. Kucingnya lima.
5. Ibu pulang, peras satu jeruk nipis ke ikan, tunggu sebentar, terus dibilas sekali.
6. Amisnya nyaris hilang. Kucing-kucingnya bubar.
7. Rani nggak percaya: "Itu cuma ketutup wangi jeruk, kan?"
8. Kata Ibu, bukan. Amis itu dari zat yang sifatnya basa, dan gampang terbang ke hidung.
9. Air cuma ngebilas kulit luarnya, padahal zat itu terus keluar dari dagingnya.
10. Asam jeruk nipis ngiket zat itu, jadi nggak bisa terbang lagi.
11. Kayak balon gas yang diikat pemberat. Masih ada, tapi nggak bisa naik ke hidung.
12. Minggu depannya, jeruk nipisnya habis. Jadi,
    (loop ke kalimat 0)

## Shot (16)
0 hook (Budi mencelup ikan di baskom berulang, garis bau hijau, gumpal bau melayang ke jendela, tarik mundur memperlihatkan 3 kucing di ambang) · 1 Rani close-up menjepit hidung, latar kabur ·
2 (dissolve) close-up jendela: kucing muncul satu per satu (+1), KUCING: 3 · 3 air es (PLUNG), jam dinding berputar SEJAM, ikan diangkat dan dicium: TETAP AMIS, pan ke jendela kucing ke-4 ·
4 semprot pengharum MELATI (PSSST, kabut pink + bunga), UHUK, kucing ke-5 mendarat di atas tumpukan · 5a Ibu masuk berjalan, peras setengah jeruk nipis ke ikan di piring ·
5b (dissolve) jam pasir TUNGGU SEBENTAR, ikan dicelup sekali ke baskom (BYUR) · 6 Budi mencondongkan badan mencium: NYARIS HILANG, pan ke jendela: kucing kabur (MEONG!) BUBAR ·
7 Rani close-up memegang jeruk, gelembung pikiran awan bau ditutup kabut jeruk · 8a Ibu close-up menggeleng, gelembung dicoret X: BUKAN! ·
8b (dissolve) dunia mikro daging ikan + hidung raksasa: zat amis muncul (label BASA), bersayap, terbang ke hidung (AMIS!) · 9 gelombang air menyapu zat di permukaan, zat baru terus keluar dari dalam daging ·
10 tetes asam berlabel ASAM jatuh, mengikat zat (sayap terlipat), zat jatuh ke permukaan, hidung bingung (?) · 11 balon gas hijau berwajah diikat pemberat ASAM (DUK!), panah ke hidung dicoret ·
12a (dissolve) minggu depan: mangkuk jeruk kosong (X), JERUK NIPIS HABIS! · 12b loop ke hook (waktu negatif, frame terakhir = frame 0).

## Aset baru (`web/env_amis.js`, palet `AMP`, tata letak `AML`)
`drawBau` (garis bau, opsi `mix` campur melati), `gumpalBau`, `drawBunga`, `catsJendela` (kucing di ambang jendela kitchenBG: `pops` waktu muncul tiap kucing, `gone` bubar), `drawEs`,
`drawPengharum` + `pengharumMulut` + `kabutMelati`, `drawJeruk` (utuh/setengah, `squeeze`), `perasan`, `drawMangkukJeruk` (isi `n`), dunia mikro `dagingBG` (opsi gelombang air `wave`/`waveX`) + `drawZat` (bersayap, `bound` saat diikat asam, `label`) + `drawAsam` + `drawHidung`, `drawBalon`, `drawPemberat`.
Dipakai ulang: dapur `dapurBack`/`dapurMeja` (env_listrik), `drawIkan`/`drawBaskomAir`/`drawPiringIkan` (env_ikan), `drawKucing` (env_cicak), `RANI` (env_nasi), `mixC` (env_kerupuk).
Di `shots.js`: `dapur()` (set bersama), `dipY` (siklus celup deterministik; `audio.py` memakai `DIP` yang sama untuk cipratan), `armsCuci`, `bauKeJendela`, `hookScene`, `pikirRani`, `mikro`.

## Catatan teknis
- Timing kata diambil dari alignment hasil generate ElevenLabs (tanpa Scribe, hemat ~250 kredit); 134/134 kata cocok setelah `tighten.py --keep .26` -> `mapwords.py` -> `snaponset.py`.
- Jebakan nama: `BW` dipakai `env_bawang.js` (tidak dimuat di episode ini, aman); konstanta pemberat di shots.js bernama `BW`.
- Render ulang di Windows: `powershell -ExecutionPolicy Bypass -File fakta-unik/engine/tools/win/build.ps1 -Dir episodes/ikan-amis`; thumbnail `node thumb.js` (NODE_PATH ke `tools/win/node_modules`).
- `audio/vo.wav` tidak di-commit: buat ulang dengan `python ../../fakta-unik/tools/sync/tighten.py audio/vo_raw.mp3 --keep .26` dari folder episode (berlaku juga untuk Roti kulkas: `--keep .26`).

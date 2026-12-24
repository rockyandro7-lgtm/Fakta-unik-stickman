# Naskah: [VERSI 3D] Wajan kebakar, siram air? (25-12-2026, episode 3D ke-35)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: bahaya nyata di dapur (pola Odol di luka bakar).
Pilihan Claude 25-12 (kelompok "masalah nyata di rumah"). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: menggoreng di rumah, dan kalau minyaknya kebakar refleks pertamanya ngambil air."

Saringan v8: Q1 ya (semua dapur menggoreng) · Q2 ya ("api ya disiram air") · Q3 ya (wajan menyala, Budi lari bawa gayung) · Q4 ya (bisa kebakaran) · Q5 ya (uap segelas = 2 drum, petasan ke ember cat).

Bentuk cerita ke-80 "mau nolong malah bahaya": Budi lari ngambil air, ditahan Rani, ditiup dan dikipas malah makin gede; Rani menggeser tutup panci dan apinya mati.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Minyaknya dipanasin lagi, terus ditinggal main HP. Nggak lama," -> kalimat 0 (waktu negatif: minyak berasap lalu menyala).

## Naskah (`script.json`, 142 kata, 63,7 dtk)
0. Wajan Budi kebakar, dia malah lari ngambil air segayung.
1. Rani langsung nahan tangannya. "Jangan disiram!"
2. Ya udah, ditiup. Apinya makin gede. Dikipasin. Makin gede lagi.
3. Rani matiin kompornya, terus geser tutup panci ke atasnya. Sret. Mati.
4. Loh, segitu doang? Memangnya kalau tadi disiram, kenapa?
5. Wus! Apinya bisa nyambar sampai plafon. Padahal airnya cuma segayung.
6. Jadi begini. Air itu lebih berat dari minyak, jadi dia nyelam ke dasar wajan.
7. Di bawah situ panas banget. Airnya langsung meledak jadi uap. Segelas air bisa jadi uap 2 drum.
8. Uapnya ngelempar minyak yang lagi nyala ke mana-mana. Kayak petasan dilempar ke ember cat.
9. Makanya yang dilawan bukan panasnya, tapi udaranya. Ditutup rapat, apinya kehabisan napas.
10. Jangan langsung dibuka. Tunggu sampai dingin, soalnya bisa nyala lagi.
11. Kalau apinya udah gede, jangan jadi jagoan. Keluar, telepon damkar.
12. Budi lega. Minyaknya dipanasin lagi, terus ditinggal main HP. Nggak lama,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "HP" ditulis `hape`; angka ditulis sebagai kata.

## Judul
1. Wajan Kebakar, Siram Air? #shorts  (rekomendasi)
2. Minyak Goreng Kebakar, Kok Nggak Boleh Disiram? #shorts
3. Api di Wajan Disiram Air, Langsung Mati? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 46 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/wajan3d.js` (`dapurW` + `komporW`, `wajanW`, `apiW` api berwajah, `gayungW`, `tutupW`, `airW` tetes air berkacamata selam, `minyakM`, `uapW`, `irisanW`, `timbangW`, `drumW`, `gelasW`, `petasanW`, `emberCat`, `cipratW`, `termoW`, `o2W`, `damkarW`, `pijar`, `tanganW`, `wajanTopi`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 46 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: wajan menyala, lari ngambil air (0), ditahan Rani (1), ditiup, dikipas, makin gede (2), tutup panci, mati (3), kenapa? (4), nyambar plafon (5), air nyelam ke dasar (6), jadi uap 2 drum (7), minyak terlempar, petasan (8), lawan udaranya (9), tunggu dingin (10), api besar, damkar (11), ditinggal main HP (12) + loop.
- Render: `build.ps1 -Dir episodes/wajan-api`; sampul `node thumb.js`.

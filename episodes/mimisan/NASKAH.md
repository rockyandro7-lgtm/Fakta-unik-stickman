# Naskah: [VERSI 3D] Mimisan, kepalanya harus ndongak? (25-12-2026, episode 3D ke-28)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: kebiasaan semua orang (pola Odol di luka bakar).
Nomor 6 usulan Januari 2027 (`topik_bank.md`). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: pernah mimisan atau nolong orang mimisan, lalu kepalanya disuruh ndongak."

Saringan v8: Q1 ya (hampir semua orang pernah) · Q2 ya ("ndongak biar darahnya masuk lagi") · Q3 ya (sekelas nyerbu Budi yang ndongak di frame 0) · Q4 ya (mual, darah tertelan) · Q5 ya (nelen sendok, muka ijo).

Bentuk cerita ke-73 "sekelas jadi dokter": sekelas menyuruh ndongak, kelihatan berhenti, tapi Budi menelan terus sampai mual, dan begitu nunduk darahnya netes lagi. Pembalikan: darahnya cuma pindah jalur.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Teman sebangkunya belum. Jadi besoknya, waktu" -> kalimat 0 (waktu negatif: darah pertama netes, sekelas nengok).

## Naskah (`script.json`, 131 kata, 59,4 dtk)
0. Budi mimisan di kelas, sekelas langsung nyuruh dia ndongak.
1. Kata Rani: "Ke atas, biar darahnya masuk lagi!"
2. Dicoba. Beneran berhenti! Dari hidungnya, setetes pun nggak ada.
3. Tapi 5 menit kemudian, Budi nelen terus. Rasanya kayak nelen sendok.
4. Mukanya ijo, perutnya mual, terus lari ke kamar mandi.
5. Begitu nunduk, darahnya netes lagi. Loh, katanya udah berhenti?
6. Jadi begini. Waktu ndongak, darahnya nggak berhenti. Cuma pindah jalur, lewat tenggorokan, masuk ke perut.
7. Kayak keran bocor, embernya dipindah ke belakang. Depannya kering, belakangnya banjir.
8. Yang bener malah kebalik. Duduk, nunduk dikit, napas lewat mulut.
9. Terus pencet hidungnya, di bagian yang empuk. 10 menit, jangan diintip.
10. Budi ngintip di menit kedua. Netes lagi, ulang dari nol.
11. Kali ini tahan 10 menit penuh. Baru beneran berhenti.
12. Rani udah hafal caranya. Teman sebangkunya belum. Jadi besoknya, waktu
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis sebagai kata ("lima menit", "sepuluh menit"); selain itu apa adanya.

## Judul
1. Mimisan, Kepalanya Harus Ndongak? #shorts  (rekomendasi)
2. Mimisan Ndongak Biar Darahnya Masuk Lagi? #shorts
3. Kenapa Mimisan Nggak Boleh Ndongak? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 42 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/mimisan3d.js` (`kelas3d` ruang kelas, `bangkuKls`, teman sekelas `DODO3`/`SARI3`/`TONO3`/`BANI3`, `hidung3`, `mimisan3`, `sendokBesar`, `kacaP3`, `irisanKepala` jalur hidung-tenggorokan-perut, `talangKeran`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 40 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: mimisan, sekelas nyuruh ndongak (0), "biar masuk lagi" (1), berhenti (2), nelen terus kayak sendok (3), ijo, lari ke kamar mandi (4), nunduk netes lagi (5), irisan kepala, darah pindah jalur (6), keran dan ember pindah (7), duduk, nunduk, napas mulut (8), pencet bagian empuk 10 menit (9), ngintip, ulang (10), berhenti (11), besoknya teman sebangku (12) + loop.
- Render: `build.ps1 -Dir episodes/mimisan`; sampul `node thumb.js`.

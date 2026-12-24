# Naskah: [VERSI 3D] Lampu udah dimatiin, kok masih kedip? (25-12-2026, episode 3D ke-29)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: alat listrik rumah, sedikit seram.
Nomor 7 usulan Januari 2027 (`topik_bank.md`). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: punya lampu LED yang masih kedip atau remang padahal saklarnya sudah dimatikan."

Saringan v8: Q1 ya (lampu LED ada di hampir semua rumah) · Q2 ya ("ada penunggunya", "lampunya murahan") · Q3 ya (lampu kedip sendiri di kamar gelap di frame 0) · Q4 ya (kabel kebalik bisa nyetrum) · Q5 ya (tidur pakai panci).

Bentuk cerita ke-74 "hantu saklar": dimatiin tetap kedip, dikira ada yang mau kenalan, diganti lampu mahal malah makin terang, lalu lampu kuning zaman dulu malah diam total.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi Budi tetap tidur pakai panci. Dia masih kebayang," -> kalimat 0 (waktu negatif: Budi menekan saklar).

## Naskah (`script.json`, 145 kata, 65,0 dtk)
0. Lampu Budi udah dimatiin, tapi masih kedip-kedip sendiri.
1. Kata Rani: "Itu ada yang mau kenalan."
2. Saklarnya dipencet 3 kali. Tetap kedip.
3. Lampunya diganti yang baru, yang mahal. Kedipnya malah makin terang.
4. Malam itu Budi tidur pakai panci di kepala, sambil meluk sapu.
5. Besoknya Ibu masang lampu kuning zaman dulu. Klik. Gelap. Diam total.
6. Loh, hantunya takut sama lampu kuning?
7. Jadi begini. Saklarnya memang mati, tapi ada listrik sedikit banget yang masih nyelip lewat kabel.
8. Kayak keran yang nutupnya kurang rapat. Netes, ngumpul, penuh, tumpah. Nah, tumpahnya itu yang jadi kedip.
9. Lampu zaman dulu butuh listrik banyak, dikasih setetes, dia cuek. Lampu sekarang, setetes aja udah bangun.
10. Penyebabnya bisa saklar yang ada lampu kecilnya, atau kabelnya kebalik pasang.
11. Kalau kebalik, lampunya masih bisa nyetrum walaupun udah dimatiin. Jadi panggil tukang listrik, jangan dibongkar sendiri.
12. Kabelnya udah beres. Tapi Budi tetap tidur pakai panci. Dia masih kebayang,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis sebagai kata; istilah "LED", "netral", dan "fasa" tidak diucapkan (hanya di deskripsi).

## Judul
1. Lampu Udah Dimatiin, Kok Masih Kedip? #shorts  (rekomendasi)
2. Lampu Kedip Sendiri, Ada yang Mau Kenalan? #shorts
3. Kenapa Lampu Mati Masih Kedip-Kedip? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 44 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/lampu3d.js` (`kedip`, `kamarL`, `saklarB`, `lampu3` berwajah, `gelapL`, `si3` listrik setetes, `irisanDinding` + `JLR`, `gelasAir`, `keranS`, `tanganS`, `panciHelm`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 41 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: lampu kedip di kamar gelap (0), "mau kenalan" (1), saklar 3 kali (2), lampu mahal makin terang (3), tidur pakai panci (4), lampu kuning diam (5), hantunya takut? (6), listrik nyelip lewat kabel (7), keran netes, tumpah = kedip (8), lampu dulu cuek, lampu sekarang bangun (9), dua penyebab (10), panggil tukang (11), tetap pakai panci (12) + loop.
- Render: `build.ps1 -Dir episodes/lampu-kedip`; sampul `node thumb.js`.

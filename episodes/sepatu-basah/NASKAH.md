# Naskah: [VERSI 3D] Sepatu basah ditaruh di belakang kulkas? (24-12-2026, episode 3D ke-dua puluh satu)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: musim hujan, keluhan rumah + anak sekolah.
Dari usulan Januari 2027 (`topik_bank.md`), disetujui pemilik 23-12: "Langsung render 1-5, tanpa menunggu data 28 Des".
"Penonton yang menonton ini juga melakukan/mengalami: pernah naruh sepatu basah di belakang kulkas supaya besok bisa dipakai sekolah atau kerja."

Saringan v8: Q1 ya (musim hujan, sepatu cuma sepasang) · Q2 ya ("belakang kulkas kan hangat, pasti cepat kering") · Q3 ya (sepatu diinjak malah nyemprot, frame 0) · Q4 ya (sepatu bau, kulkas kerja keras) · Q5 ya (luar kering, dalam becek).

Bentuk cerita ke-71 "luarnya bohong": bagian luar sepatunya selalu kelihatan berhasil, bagian dalamnya selalu gagal. Rani menang pakai koran bekas dan kipas angin.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Sampai korannya habis dipakai bungkus cabai. Jadi," -> kalimat 0 (waktu negatif: Budi menarik sepatu dari belakang kulkas lalu memakainya).

## Naskah (`script.json`, 136 kata, 64,1 dtk)
0. Sepatu Budi semalaman di belakang kulkas, pas diinjak masih nyemprot.
1. Padahal luarnya udah kering. Hangat, malah.
2. Budi penasaran. Malamnya diselipin lagi, lebih mepet, sekalian sepatu Rani.
3. Paginya, luarnya kering, dalamnya becek. Baunya bikin Ibu mundur sampai pintu.
4. Kulkasnya juga ikut ngambek. Mesinnya bunyi terus, es krimnya lembek.
5. Rani cuma minta koran bekas. Diremas, dijejelin ke dalam sepatu, diganti 3 kali.
6. Terus ditaruh di depan kipas angin. Paginya, kaus kaki Rani tetap kering.
7. Jadi begini. Yang cepat kering itu cuma luarnya. Airnya ngumpet di busa bagian dalam.
8. Di belakang kulkas memang hangat, tapi sempit. Anginnya nggak jalan, jadi lembapnya muter di situ aja.
9. Kayak jemur handuk di dalam lemari. Hangat sih, tapi tetap apek.
10. Koran nyedot dari dalam, kipas ngusir lembapnya. Dan kulkasnya biarin napas.
11. Sekarang sepatu Budi kering terus. Sampai korannya habis dipakai bungkus cabai. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): semua kata ditulis apa adanya, tanpa singkatan.

## Judul
1. Sepatu Basah Ditaruh di Belakang Kulkas? #shorts  (rekomendasi)
2. Sepatu Basah di Belakang Kulkas, Kok Tetap Becek? #shorts
3. Cara Ngeringin Sepatu Basah Semalaman? #shorts

## Produksi versi 3D (23/24-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 2.256 kredit untuk lima episode 2-4 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 45 bunyi, 7,0 per 10 dtk (puncak 10), tutup 0%, p95 -14,3 dB.
- Aset: `web/sepatu3d.js` (`sepatu3` satu fungsi untuk biru/ungu, basah, berwajah, `sepatuKaki`, `muncrat3`, `genang3`, `celah3` + `CLH` celah belakang kulkas dengan kumparan, `penampang3` + `busa3` dunia dalam sepatu, `tetes3`, `angin3`, `koranL3`/`bolaKoran3`/`tumpukKoran3`, `cabai3`, `lemari3`, `handuk3`, `bauS`), `env_kulkas.js` (salinan episode, wajah kulkas bisa `kosong`), `kipas3d`.
- Gambar: 42 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: diinjak nyemprot (0), luarnya kering, hangat (1), diselipin lebih mepet, sepatu Rani ikut (2), luar kering dalam becek, Ibu mundur (3), kulkas ngambek, es krim lembek (4), koran diremas, dijejelin, ganti 3x (5), kipas angin, kaus kaki kering (6), air ngumpet di busa (7), hangat tapi sempit, lembap muter (8), handuk di lemari (9), koran nyedot, kipas ngusir, kulkas napas (10), kering terus, koran buat cabai (11) + loop.
- Render: `build.ps1 -Dir episodes/sepatu-basah`; sampul `node thumb.js`.

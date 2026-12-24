# Naskah: [VERSI 3D] Keramas rontok segenggam, bakal botak? (25-12-2026, episode 3D ke-32)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: badan, ibu dan remaja.
Nomor 10 usulan Januari 2027 (`topik_bank.md`). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: pernah panik lihat rambut nyangkut di tangan atau saringan kamar mandi waktu keramas."

Saringan v8: Q1 ya (semua orang keramas) · Q2 ya ("jarang keramas biar rambutnya awet") · Q3 ya (gumpalan rambut di tangan Budi) · Q4 ya (takut botak) · Q5 ya (gumpalan segede anak kucing).

Bentuk cerita ke-77 "mogok keramas": rontok segenggam, mogok seminggu, rontoknya tinggal sedikit (sukses palsu), lalu hari ketujuh gumpalannya malah lebih gede. Rani menghitung rambutnya sendiri, 80 helai, tetap tebal.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Terus dia buka mata, lihat tangannya, dan lupa semuanya. Soalnya," -> kalimat 0 (waktu negatif: Budi keramas sambil merem).

## Naskah (`script.json`, 138 kata, 64,8 dtk)
0. Rambut Budi nyangkut segenggam di tangan, padahal cuma keramas.
1. Kata Rani: "Wah, sebentar lagi botak tuh."
2. Budi panik. Dia mogok keramas seminggu, biar rambutnya awet.
3. Berhasil! Rontoknya tinggal sedikit. Kepalanya gatal, baunya nyampe ruang tamu, tapi dia senang.
4. Hari ketujuh, keramas. Yang nyangkut malah lebih gede, kayak anak kucing.
5. Rani iseng ngitung punya dia. Sehari, 80 helai. Loh, rambutnya tetap tebal?
6. Jadi begini. Rambut itu ada jadwal pensiunnya. Sehari, 50 sampai 100 helai memang waktunya copot.
7. Yang pensiun itu masih numpang di kepala. Keramas cuma nganterin mereka pulang.
8. Kayak daun kering di pohon. Digoyang, ya jatuh. Pohonnya nggak botak.
9. Seminggu nggak digoyang, jatuhnya barengan. Makanya kelihatan segenggam.
10. Yang perlu ke dokter itu kalau ada yang pitak, atau belahannya makin lebar.
11. Budi lega. Langsung keramas sambil nyanyi, matanya merem.
12. Terus dia buka mata, lihat tangannya, dan lupa semuanya. Soalnya,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis sebagai kata; selain itu apa adanya.

## Judul
1. Keramas Rontok Segenggam, Bakal Botak? #shorts  (rekomendasi)
2. Rambut Rontok Pas Keramas, Jangan Sering Keramas? #shorts
3. Rontok Tiap Keramas, Tanda Mau Botak? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 45 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/rontok3d.js` (`budiR` + `rambutB` Budi berambut, `busa3`/`busaDi`, `gumpal3` berwajah, `helaiR`, `kulitKepala`, `pohonR`, `papanDemo`, `botolSampo`, `kepalaTunduk`, `DOK3`, `ORG3`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 42 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: rambut segenggam di tangan (0), "sebentar lagi botak" (1), mogok keramas (2), rontok dikit, bau (3), gumpalan segede anak kucing (4), Rani ngitung 80 helai (5), jadwal pensiun (6), numpang di kepala, dianter pulang (7), daun kering (8), seminggu barengan (9), pitak, belahan lebar, dokter (10), keramas sambil nyanyi (11), buka mata (12) + loop.
- Render: `build.ps1 -Dir episodes/rontok-keramas`; sampul `node thumb.js`.

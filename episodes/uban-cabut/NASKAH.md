# Naskah: [VERSI 3D] Uban dicabut satu, tumbuh dua? (23-12-2026, episode 3D keempat belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: badan, kebiasaan keluarga.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi 6-10").
"Penonton yang menonton ini juga melakukan/mengalami: disuruh nyabutin uban orang tua, dibayar per helai, terus dibilang nanti tumbuhnya dobel."

Saringan v8: Q1 ya (kebiasaan keluarga, anak SMP dan ibunya kenal) · Q2 ya ("cabut satu tumbuh dua") · Q3 ya (uban ditarik, Ibu meringis, frame 0) · Q4 ya (duit, malu beruban) · Q5 ya (Budi malah berharap mitosnya benar).

Bentuk cerita ke-60 "bisnis uban": Budi dibayar 100 perak sehelai dan malah senang kalau mitosnya benar. 3 bulan kemudian tiap bekas cabutan tumbuh satu, tetapi totalnya jadi 26, jadi Rani merasa menang. Pembalikan: yang nambah itu rambut sebelahnya yang kemarin masih hitam.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Tapi sebulan kemudian, semirnya luntur. Jadi," -> kalimat 0 (waktu negatif: Budi menjepit helai uban).

## Naskah (`script.json`, 131 kata, 62,4 dtk)
0. Budi nyabut uban Ibu, upahnya 100 perak sehelai.
1. Rani langsung teriak: "Jangan! Cabut satu, nanti tumbuhnya dua!"
2. Budi malah senang. "Berarti duitnya dobel, dong!"
3. Hari itu dapat 20 helai. Budi langsung ngitung: nanti jadi 40, terus 80, terus kaya.
4. 3 bulan kemudian, dicek lagi. Di tiap bekas cabutan, yang tumbuh cuma satu.
5. Tapi pas ditotal, ubannya jadi 26. Rani: "Tuh, kan!"
6. Budi lihat lebih dekat. Yang nambah itu sebelahnya, yang kemarin masih hitam.
7. Jadi begini. Satu akar, satu rambut. Dicabut satu, tumbuhnya ya satu.
8. Rambut jadi putih karena pabrik warnanya berhenti. Yang di sebelahnya memang lagi nunggu giliran.
9. Kayak daun yang menguning. Dipetik satu, daun sebelahnya tetap nyusul.
10. Malah kalau keseringan dicabut, akarnya bisa rusak. Bukannya dobel, malah botak.
11. Akhirnya Ibu milih disemir, Budi nganggur. Tapi sebulan kemudian, semirnya luntur. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan; angka ditulis dengan kata ("seratus perak", "dua puluh", "dua puluh enam") di prompt suara.

## Judul
1. Uban Dicabut Satu, Tumbuh Dua? #shorts  (rekomendasi)
2. Nyabut Uban Ibu, Kok Malah Tambah Banyak? #shorts
3. Jangan Cabut Uban, Nanti Tumbuh Dobel? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 27-29 Des = 2.242 kredit). Timing kata dari alignment hasil generate (131/131 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 46 bunyi, 7,3 per 10 dtk (puncak 9), tutup 0%, p95 -14,6 dB.
- Aset: `web/uban3d.js` (`IBUR3` Ibu tanpa topi koki, `rambutIbu3` rambut + uban + botak, `helaiU`, `pinset3`, `koin3`/`tumpukKoin`, `dingklik3`, `kacaU3`, `potDaun3`/`daun1`, `kuasSemir3`, dan 2D `kulitUB`, `helai2`, `penampangU`, `akar2`, `pabrikCat2`), `ruang3d.js`, `bantu3d.js`.
- Shot (17): uban ditarik, 100 perak (0), "cabut satu, tumbuh dua" (1), hujan koin (2), 20 helai, 40, 80, kaya (3), 3 bulan kemudian, tumbuh satu (4), total 26, "tuh, kan" (5), yang nambah tetangganya (6), satu akar satu rambut (7), pabrik warna berhenti (8), daun menguning (9), akar rusak, botak (10), disemir, Budi nganggur, semirnya luntur (11) + loop.
- Render: `build.ps1 -Dir episodes/uban-cabut`; sampul `node thumb.js`.

# Naskah: [VERSI 3D] Kecoak diinjak, telurnya nyebar? (25-12-2026, episode 3D ke-30)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: hewan kecil di rumah.
Nomor 8 usulan Januari 2027 (`topik_bank.md`). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: pernah dilarang nginjek kecoak karena katanya telurnya nyebar ke seluruh rumah."

Saringan v8: Q1 ya (kecoak ada di hampir semua rumah) · Q2 ya ("telurnya nempel di sandal, netas di mana-mana") · Q3 ya (kaki Budi ngambang di atas kecoak) · Q4 ya (kuman, sarang di balik kulkas) · Q5 ya (kecoak lewat santai, bawa teman).

Bentuk cerita ke-75 "telur bom": Ibu melarang nginjek, kaki Budi ngambang 5 menit, kecoaknya jalan santai; Rani menginjak dan semua orang menunggu sebulan sampai tidak terjadi apa-apa.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Ibunya yang belum. Jadi tiap ada yang lewat," -> kalimat 0 (waktu negatif: kecoak masuk, Budi mengangkat kaki).

## Naskah (`script.json`, 138 kata, 64,8 dtk)
0. Kecoak ini tinggal diinjak, tapi Ibu teriak: "Jangan! Telurnya nyebar!"
1. Katanya telurnya nempel di sandal, terus netas di seluruh rumah.
2. Budi langsung ngerem. Kakinya ngambang 5 menit, sampai kesemutan.
3. Kecoaknya? Jalan santai, lewat di bawah sandalnya.
4. Diusir pakai sapu, besoknya balik lagi. Bawa teman.
5. Rani datang. Plak! Langsung diinjak. Semuanya tahan napas, nungguin telurnya netas.
6. Sehari. Seminggu. Sebulan. Nggak ada apa-apa.
7. Jadi begini. Telur kecoak itu nggak berceceran. Dia disimpan di kantong keras, kayak dompet kecil.
8. Kebanyakan dompetnya udah ditinggal di tempat sembunyi. Kalau masih dibawa, ya ikut gepeng.
9. Kayak nginjek kotak telur. Yang keluar bukan anak ayam, tapi telur ceplok.
10. Yang beneran nyebar itu kumannya. Jadi habis diinjak, angkat pakai tisu, lantainya dilap pakai sabun.
11. Terus cari dompetnya di belakang kulkas sama sela-sela lemari, buang.
12. Budi sekarang udah berani. Ibunya yang belum. Jadi tiap ada yang lewat,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis sebagai kata; selain itu apa adanya.

## Judul
1. Kecoak Diinjak, Telurnya Nyebar? #shorts  (rekomendasi)
2. Jangan Injak Kecoak, Nanti Telurnya Netas Semua? #shorts
3. Kecoak Boleh Diinjak Nggak Sih? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 42 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/kecoak3d.js` (`kecoak3` berwajah, `dompet3` kantong telur, `sandalK`/`kakiK`/`pakaiSandal`, `telurK`, `telurNyebar`, `kuman3`, `kotakTelur`, `ceplok3`, `anakAyam3`, `tisuK`, `tanganK`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 46 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: mau diinjak, Ibu teriak (0), telur nempel di sandal (1), kaki ngambang (2), kecoak jalan santai (3), diusir, balik bawa teman (4), Rani plak (5), sehari, seminggu, sebulan (6), kantong keras kayak dompet (7), ditinggal di tempat sembunyi / ikut gepeng (8), kotak telur dan telur ceplok (9), kuman, tisu, sabun (10), cari dompetnya (11), Ibu belum berani (12) + loop.
- Render: `build.ps1 -Dir episodes/kecoak-injak`; sampul `node thumb.js`.

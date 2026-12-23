# Naskah: [VERSI 3D] Kulkas nyetrum dikit, wajar? (24-12-2026, episode 3D ke-delapan belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: alat listrik rumah.
Dari usulan Januari 2027 (`topik_bank.md`), disetujui pemilik 23-12: "Langsung render 1-5, tanpa menunggu data 28 Des".
"Penonton yang menonton ini juga melakukan/mengalami: punya kulkas atau mesin cuci yang nyetrum dikit kalau dipegang tanpa sandal, lalu dibiarin karena "dari dulu juga gitu"."

Saringan v8: Q1 ya (kulkas ada di hampir semua rumah, nyetrum halus keluhan umum) · Q2 ya ("nyetrum dikit itu wajar, pakai sandal aja") · Q3 ya (rambut Budi berdiri semua di frame 0) · Q4 ya (bahaya nyata, bisa fatal) · Q5 ya (sandal gantian serumah, es krim nyangkut di plafon).

Bentuk cerita ke-68 "sandal wajib serumah": solusi yang kelihatan berhasil (sandal jepit di depan kulkas) sampai lantainya basah, lalu setrumnya malah makin kencang. Pembalikan: sandal cuma nahan, bocornya tetap ada.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Sampai kabelnya kesenggol sapu, copot. Jadi," -> kalimat 0 (waktu negatif: Budi baru mau megang kulkas).

## Naskah (`script.json`, 139 kata, 64,3 dtk)
0. Budi cuma megang kulkas, rambutnya langsung berdiri semua.
1. Kata Ibu: "Nyetrum dikit doang. Dari dulu juga gitu."
2. Solusinya gampang. Di depan kulkas, ditaruh sandal jepit.
3. Satu pasang, gantian serumah. Berhasil! Seminggu nggak ada yang teriak.
4. Sampai Rani habis ngepel. Lantainya basah, sandalnya juga basah.
5. Budi mau ngambil es krim. Jeder! Es krimnya nyangkut di plafon.
6. Ibu langsung pucat. Kok makin kencang?
7. Jadi begini. Ada listrik yang bocor ke badan kulkas. Dan listrik itu nyari jalan ke tanah.
8. Begitu dipegang, jalannya lewat kamu. Kalau basah, jalannya makin lancar.
9. Sandal itu kayak ember di bawah atap bocor. Lantainya kering, tapi atapnya tetap bolong.
10. Makanya, nyetrum dikit itu bukan wajar, tapi tanda bahaya. Cabut colokannya, panggil tukang listrik.
11. Sama tukang, kulkasnya dikasih kabel sendiri ke tanah. Listriknya lewat situ, bukan lewat kamu.
12. Budi megang lagi, aman. Sampai kabelnya kesenggol sapu, copot. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): semua kata ditulis apa adanya. Istilah "kabel arde" tidak diucapkan (diganti "kabel sendiri ke tanah"), hanya muncul sebagai label layar dan di deskripsi.

## Judul
1. Kulkas Nyetrum Dikit, Wajar? #shorts  (rekomendasi)
2. Pegang Kulkas Kok Nyetrum? Pakai Sandal Aja? #shorts
3. Kulkas Nyetrum, Cukup Pakai Sandal? #shorts

## Produksi versi 3D (23/24-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 2.256 kredit untuk lima episode 2-4 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 46 bunyi, 7,1 per 10 dtk (puncak 10), tutup 0%, p95 -17,2 dB.
- Aset: `web/nyetrum3d.js` (`rambutSetrum`, `jederS`, `busurS`, `sandal3`, `sepasang3`, `esKrim3`, `plafon3`, `listrik3` bola listrik berwajah + `aliran3`, `kabelArde`, `irisan3N` penampang tanah, `rontgenK`, `colok3`, `TUKANG3` tukang listrik), `kulkas3d` + `dapur3d`, `ember3`.
- Gambar: 43 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: megang kulkas, rambut berdiri (0), Ibu "nyetrum dikit doang" (1), sandal jepit di depan kulkas (2), satu pasang gantian serumah (3), Rani ngepel, basah (4), es krim, jeder, nyangkut di plafon (5), Ibu pucat (6), listrik bocor ke badan kulkas, nyari jalan ke tanah (7), lewat kamu, basah makin lancar (8), ember di bawah atap bocor (9), tanda bahaya, cabut, panggil tukang (10), kabel sendiri ke tanah (11), aman, kesenggol sapu, copot (12) + loop.
- Render: `build.ps1 -Dir episodes/kulkas-nyetrum`; sampul `node thumb.js`.

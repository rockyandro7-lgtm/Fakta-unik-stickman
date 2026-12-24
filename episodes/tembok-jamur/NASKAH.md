# Naskah: [VERSI 3D] Tembok jamuran, dicat lagi beres? (25-12-2026, episode 3D ke-34)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: masalah nyata di rumah, musim hujan.
Pilihan Claude 25-12 dari cadangan usulan Januari (faktanya kuat, EPA). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: punya tembok lembap berjamur di rumah atau kos, lalu dicat ulang."

Saringan v8: Q1 ya (musim hujan, kos, rumah lama) · Q2 ya ("kurang tebal catnya") · Q3 ya (jamur berwajah nongol dari cat putih) · Q4 ya (cat terbuang, jamur balik) · Q5 ya (jamur jadi peta, lukisan ikut jamuran).

Bentuk cerita ke-79 "cat berlapis": sekali, dobel, tiga lapis, lalu ditutup lukisan yang ikut jamuran; Rani tidak bawa cat, cuma menempelkan tangan ke tembok.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Budi malas naik, jadi ngambil kuas lagi. Ya udah," -> kalimat 0 (waktu negatif: kuas menyapu jamur).

## Naskah (`script.json`, 137 kata, 66,2 dtk)
0. Jamur di tembok Budi dicat putih, seminggu kemudian tembus lagi.
1. Kata Ibu: "Kurang tebal itu. Dobel!"
2. Dicat 2 lapis. Cakep. 2 minggu kemudian, jamurnya nongol lagi, malah kayak peta.
3. Lapis ketiga, catnya yang nyerah. Ngelupas sendiri.
4. Budi nutupin pakai lukisan. Sebulan kemudian, lukisannya ikut jamuran.
5. Rani nggak bawa cat. Dia cuma nempelin tangan ke tembok. Basah.
6. Terus ngintip ke luar. Talang di atasnya bocor, tiap hujan airnya merembes ke tembok.
7. Jadi begini. Jamur itu hidup dari lembap. Dicat doang, dia cuma diselimutin, minumnya jalan terus.
8. Kayak kaos kaki basah disemprot parfum. Luarnya wangi, dalamnya tetap bau.
9. Jadi urutannya dibalik. Benerin bocornya dulu. Sikat jamurnya pakai air sabun, keringin, baru dicat.
10. Nyikatnya pakai masker, jendelanya dibuka.
11. Temboknya bersih. Sebulan, 2 bulan. Budi bangga banget.
12. Terus hujan gede, talangnya copot. Budi malas naik, jadi ngambil kuas lagi. Ya udah,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis sebagai kata; selain itu apa adanya.

## Judul
1. Tembok Jamuran, Dicat Lagi Beres? #shorts  (rekomendasi)
2. Tembok Berjamur, Kurang Tebal Catnya? #shorts
3. Udah Dicat, Kok Jamurnya Tembus Lagi? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 52 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/tembok3d.js` (`tembokT` satu fungsi untuk lapisan jamur/cat/tembus/peta/basah, `noda`, `rol3`, `catK` berwajah, `bendera3`, `jamurM`, `poriBG`, `lukisan3`, `hujanS`, `luarT` rumah dengan talang bocor/copot, `tanggaT`, `irisanT`, `kaosK`, `parfumT`, `semburT`, `bauS`, `maskerT`, `sikatT`, `busaT`, `papanU`, `lupasT`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 46 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: dicat, tembus lagi (0), "dobel!" (1), 2 lapis, jadi peta (2), lapis tiga ngelupas (3), lukisan ikut jamuran (4), tangan ke tembok, basah (5), talang bocor (6), diselimutin, minumnya jalan terus (7), kaos kaki + parfum (8), urutan dibalik (9), masker, jendela (10), bersih (11), talang copot, ambil kuas (12) + loop.
- Render: `build.ps1 -Dir episodes/tembok-jamur`; sampul `node thumb.js`.

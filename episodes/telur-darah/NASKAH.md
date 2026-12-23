# Naskah: [VERSI 3D] Telur ada darahnya, calon anak ayam? (23-12-2026, episode 3D kesembilan)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: dapur, hasil aneh.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi nomor 1-5 untuk 24-26 Des").
"Penonton yang menonton ini juga melakukan/mengalami: mecahin telur, eh ada bercak darahnya."

Saringan v8: Q1 ya (semua dapur) · Q2 ya ("calon anak ayam") · Q3 ya (telur dipecah, darah di wajan, frame 0) · Q4 ya (rasa bersalah) · Q5 ya (diselimutin, dikasih lampu dan nama, dilarang dimasak, 3 minggu).

Bentuk cerita ke-54 "telur diadopsi": rasa bersalah yang makin serius (selimut, lampu, nama Siti-Joko-Tuti-Ujang), tiga minggu, yang netas nol. Pembalikan dari Ibu: induknya nggak pernah ketemu jago.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Besoknya, gantian Rani yang minta dibikinin telur. Jadi," -> kalimat 0 (waktu negatif: Budi mengangkat telur baru di atas wajan).

## Naskah (`script.json`, 135 kata, 63,4 dtk)
0. Budi mecahin telur, eh di dalamnya ada darah.
1. Kata Rani: "Ya ampun, itu calon anak ayam! Tega banget kamu!"
2. Budi merasa bersalah. Sisa telurnya batal digoreng, malah diselimutin.
3. Dikasih lampu biar hangat, dikasih nama satu-satu.
4. Ibu mau bikin telur dadar, langsung dilarang. "Jangan, Bu! Itu Joko!"
5. Seminggu, dua minggu, tiga minggu. Yang netas? Nol.
6. Ibu ketawa: "Itu telur ayam negeri, Budi. Induknya nggak pernah ketemu jago."
7. Jadi begini. Ayam betina tetap bertelur walaupun nggak ada jagonya. Telurnya kosong, nggak bakal jadi anak ayam.
8. Terus darahnya dari mana? Waktu telurnya dibentuk di badan induknya, ada pembuluh darah kecil yang pecah.
9. Darahnya nempel, terus ikut kebungkus cangkang.
10. Kayak baju baru yang masih ada sisa benangnya. Bukan rusak, cuma kebawa dari pabrik.
11. Jadi bercaknya tinggal disingkirin, sisanya dimasak sampai matang.
12. Besoknya, gantian Rani yang minta dibikinin telur. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): tidak ada singkatan di naskah.

## Judul
1. Telur Ada Darahnya, Calon Anak Ayam? #shorts  (rekomendasi)
2. Telur Dikasih Selimut 3 Minggu, Netas Nggak? #shorts
3. Ada Darah di Telur, Kok Bisa? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 24-26 Des = 2.288 kredit). Timing kata dari alignment hasil generate (135/135 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 47 bunyi, 7,3 per 10 dtk (puncak 9), tutup 0%, p95 -13,4 dB.
- Aset: `web/telur3d.js` (telur3 berwajah, belah3, kompor3, wajan3, ceplok3, darah3, sendokT3, label3, sarang3, lampuBelajar3, kalender3, kandang3, kaos3, benang3, dan 2D anakAyam2, isiTelur2, dalamInduk), `ayam3d.js`, `dapur3d.js`, `bantu3d.js`.
- Shot (17): hook telur pecah berdarah (0), "calon anak ayam!" (1), batal digoreng + selimut (2), lampu + nama (3), Ibu mau dadar, "itu Joko!" (4), tiga minggu, nol (5), Ibu ketawa + kandang jago terpisah (6), ayam bertelur tanpa jago + isi telur kosong (7), pembuluh kecil pecah di badan induk (8), kebungkus cangkang (9), baju baru + sisa benang (10), bercak disingkirin + dimasak matang (11), loop (12).
- Render: `build.ps1 -Dir episodes/telur-darah`; sampul `node thumb.js`.

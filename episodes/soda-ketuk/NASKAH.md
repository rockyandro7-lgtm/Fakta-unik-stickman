# Naskah: [VERSI 3D] Kaleng soda diketuk biar nggak muncrat? (22-12-2026, episode 3D keempat)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12. Kelompok: dapur/makanan (kebiasaan yang dilakukan sendiri + uji banding berdampingan).
Dipilih pemilik dari 4 usulan (22-12: "Voice note + soda"), dibuat bersama Voice note supaya Nyamuk ngiung, Voice note, dan Soda diupload sekalian.
"Penonton yang menonton ini juga melakukan: ngetuk tutup kaleng soda sebelum dibuka." Hampir semua orang yang pernah minum soda kaleng, termasuk anak SMP dan ibunya.

Saringan v8: Q1 ya (kebiasaan umum) · Q2 ya ("ketuk dulu biar gasnya turun", jarang ada yang tahu sudah diuji dan tidak berpengaruh) · Q3 ya (Budi ngetuk 3 kali lalu soda nyembur ke muka di frame 0) · Q4 ya (baju lengket, soda tumpah, lantai) · Q5 ya (ketukan ditambah 10x, 30x sampai bawahnya).

Bentuk cerita ke-49 "resep yang makin keras + pembanding yang diam": Budi ngetuk 3x nyembur, saran Rani 10x, kaleng Ibu dari kresek yang sama tidak diketuk dan anteng.
Naik level 10x dan 30x (dibalik, bawahnya ikut diketuk), tetap nyembur, tinggal 2 kaleng, Budi curiga kaleng Ibu beda. Ternyata sama; bedanya Ibu menaruh kalengnya dulu dan ngobrol sebentar.
Tanpa taruhan, tanpa tenggat, tokoh Budi, Rani, Ibu.
Loop: "Besoknya, Budi beli soda lagi. Pulangnya lari-lari, nggak sabar, jadi" -> kalimat 0 (waktu negatif: Budi lari bawa kresek, menaruhnya di meja, mengambil kaleng, frame 0 = ketukan pertama).

## Naskah (`script.json`, 146 kata, 66,0 dtk sesudah tighten)
0. Budi ngetuk kaleng soda 3 kali, terus dibuka. Nyembur ke muka.
1. Rani ngasih saran: "Kurang banyak ngetuknya. Harus 10 kali, biar gasnya turun."
2. Padahal kaleng Ibu, dari kantong kresek yang sama, nggak diketuk sama sekali. Dibuka, anteng.
3. Budi naik level. Kaleng kedua diketuk 10 kali. Nyembur.
4. Kaleng ketiga diketuk 30 kali, sampai bawahnya. Tetap nyembur.
5. Sodanya tinggal 2 kaleng. Budi mulai curiga: "Kaleng Ibu pasti beda."
6. Ternyata sama. Bedanya, Ibu naruh kalengnya dulu, ngobrol sebentar, baru dibuka.
7. Jadi begini. Waktu kantongnya keayun-ayun, gas di dalam soda jadi gelembung kecil yang nyebar.
8. Begitu dibuka, gelembung itu langsung ngembang dan ndorong sodanya keluar.
9. Ketukan terlalu lemah buat ngusir gelembungnya. Kalau didiamkan, gelembungnya naik sendiri ke atas.
10. Jadi pas dibuka, yang keluar cuma gasnya, sodanya tetap di kaleng.
11. Kayak kopi tubruk: ampasnya turun karena ditunggu, bukan karena gelasnya diketuk.
12. Besoknya, Budi beli soda lagi. Pulangnya lari-lari, nggak sabar, jadi
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis dengan huruf (tiga, sepuluh, tiga puluh, dua); `merge.json` mengembalikan ke digit di caption.

## Judul
1. Kaleng Soda Diketuk Biar Nggak Muncrat? #shorts  (rekomendasi)
2. Ketuk Tutup Kaleng Dulu Biar Gasnya Turun? #shorts
3. Kenapa Soda Kaleng Nyembur Pas Dibuka? #shorts

## Produksi versi 3D (22-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, **paket Starter (berlisensi komersial), v2 22-12-2026** (73,4 dtk mentah, 509 kredit; v1 memakai paket gratis, ada di riwayat git, naskah sama persis). Timing kata dari alignment hasil generate (146/146 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` (66,0 dtk) -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json` (146/146). `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten di atas.
- SFX: `audio.py` 44 bunyi, 6,5 per 10 dtk (puncak 10), `cek_sfx.py`: p95 SFX-narator -12 dB, tutup 0%. Bunyi buatan sendiri: `tokKaleng` + `ketuk(times)` (deret ketukan = satu bunyi), `buka` (KLEK + PSSHH, opsi semburan + muka basah), `fizz`, `kresek`, `klontang` (lari bawa kresek isi kaleng), `gelasTok`.
- **Aset episode:** `web/soda3d.js`: `SD` (palet), `KS3`/`KAL` (ukuran kaleng), `kalengTex`, `kaleng3d` (titik `atas`/`tengah`/`sisi(s)`/`bawah`, opsi `buka`, `labelRot`), `kresek3d` (kantong kresek berisi tutup kaleng, `ayun`, `n`), `genangan3d` (genangan soda di lantai), `semburan`, `busaKaleng`, `tetesSoda` (muka basah), `drawKalengP` (penampang kaleng 2D: `sebar`, `naik`, `buka`, `ketuk`), `drawKopi` (gelas kopi tubruk: `tenang`, `ketuk`), `kresek2d`. Dapur dari `dapur3d.js` (Tutup aplikasi 3D).
- **Shot (12, `web/shots.js`):** `pegang()` = tokoh berdiri memegang kaleng di depan dada (tangan kiri di sisi kaleng, telunjuk kanan mengetuk tutup; `flip` membalik kaleng, `angkat` minum, `gripR` dua tangan), `nyembur()`, `basah()`, `psst()`, `tok()`. Hook 3 ketukan + nyembur (0), saran Rani 10x (1), kaleng Ibu anteng (2), 10x (3), 30x dibalik (4), SISA 2 + curiga (5), dua kaleng SAMA PERSIS (6a), kilas balik hangat "TADI" Ibu taruh kaleng + ngobrol + jam cepat (6b), penjelasan 2D kresek -> penampang -> nyembur -> ketuk lemah -> didiamkan naik (7-9), kaleng Ibu dibuka + sisipan penampang (10), kopi tubruk ditunggu vs diketuk (11), loop (12).
- **Loop:** `hookScene(ctx, lt)` menerima waktu negatif: lari dari kanan bawa kresek (-5,7..-2,35), menaruh kresek di meja, mengambil kaleng, balik badan, kaleng ke dada (-0,35), tangan kanan pindah dari memegang ke posisi mengetuk, frame 0 = ketukan pertama.
- **Jebakan:** kaleng di depan dada setinggi `ly .42` (lebih tinggi menutup dagu dan muka basah tidak terlihat); label tekstur kaleng diputar 90° (`labelRot`) supaya tulisan SODA menghadap kamera; tokoh yang berlari menyamping (`yaw -π/2`) terlihat dari belakang di kamera dapur, pakai `yaw -1,05`.

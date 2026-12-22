# Naskah: [VERSI 3D] Cegukan harus dikagetin biar hilang? (22-12-2026, episode 3D kelima)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12. Kelompok: tubuh + kebiasaan rumah (disebar dari dapur/HP batch sebelumnya).
Dipilih pemilik dari 4 usulan (22-12: sakit mata ditatap, cegukan dikagetin, jari keriput, baterai 0%).
"Penonton yang menonton ini juga mengalami: cegukan, terus dikagetin atau disuruh minum air." Hampir semua orang, termasuk anak SMP dan ibunya.

Saringan v8: Q1 ya (semua orang pernah) · Q2 ya ("dikagetin biar hilang", jarang ada yang tahu cegukan memang berhenti sendiri) · Q3 ya (panci dipukul di kuping, Budi melonjak di frame 0) · Q4 sedang (masuk hidung, capek dikagetin) · Q5 ya (panci 3x, nungging, hantu, atas kulkas).

Bentuk cerita ke-50 "obat terakhir yang dapat nama": tiap cara naik level gagal, lalu yang paling lemah ("dor" pelan) kelihatan berhasil. Pembalikan: Rani sendiri cegukan, dikagetin 5x nggak mempan, didiamkan malah hilang.
Tanpa taruhan, tanpa tenggat, tokoh Budi, Rani, Ibu.
Loop: "Tapi Rani tetap nggak percaya. Besoknya," -> kalimat 0 (waktu negatif: Budi cegukan sendirian, Rani mengendap bawa panci, frame 0 = pukulan pertama).

## Naskah (`script.json`, 148 kata, 66,0 dtk sesudah tighten)
0. Budi cegukan, dikagetin Rani 3 kali, tetap nggak berhenti.
1. Kata Rani: "Kurang kaget itu. Harus sampai loncat!"
2. Budi coba cara lain: minum air sambil nungging. Malah masuk hidung.
3. Rani makin niat. Lampu dimatiin, terus dia muncul pakai sprei, jadi hantu.
4. Budi loncat sampai ke atas kulkas. Tetap cegukan.
5. Yang kelima, Rani cuma bilang "dor", pelan. Eh, cegukannya hilang.
6. Rani bangga: "Tuh kan, manjur!"
7. Terus gantian Rani yang cegukan, habis makan bakso buru-buru.
8. Budi balas ngagetin 5 kali. Nggak mempan.
9. Ibu cuma bilang: "Tungguin aja." Nggak diapa-apain, cegukannya hilang sendiri.
10. Jadi begini. Cegukan itu otot di bawah paru-paru yang tiba-tiba kejang.
11. Napasmu ketarik mendadak, terus pintu di tenggorokan nutup. Itu bunyi hik-nya.
12. Kejangnya biasanya berhenti sendiri dalam beberapa menit, mau dikagetin atau nggak.
13. Jadi cara terakhir yang dicoba, itu yang kelihatannya manjur.
14. Kayak klakson di lampu merah: pas jadi hijau, dikira gara-gara klaksonnya.
15. Tapi Rani tetap nggak percaya. Besoknya,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): angka ditulis dengan huruf (tiga, lima); `merge.json` mengembalikan ke digit di caption.

## Judul
1. Cegukan Harus Dikagetin Biar Hilang? #shorts  (rekomendasi)
2. Udah Dikagetin 3 Kali, Kok Masih Cegukan? #shorts
3. Kenapa Kita Bisa Cegukan? #shorts

## Produksi versi 3D (22-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, **paket Starter (berlisensi komersial), v2 22-12-2026** (73,6 dtk mentah, 502 kredit; v1 memakai paket gratis, ada di riwayat git, naskah sama persis). Timing kata dari alignment hasil generate (148/148 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten di atas.
- SFX: `audio.py` ±61 bunyi, 9,1 per 10 dtk (puncak 11), `cek_sfx.py`: p95 SFX-narator -11 dB, tutup 0%. Bunyi buatan sendiri: `hik` (nada naik cepat lalu berhenti mendadak; nada `R` untuk Rani), `panci`, `tin` (klakson), `huu` (hantu), `seri` (beberapa bunyi berurutan = satu momen).
- **Aset episode:** `web/cegukan3d.js`: `hikJ`/`hopJ` (sentakan cegukan / lonjakan kaget), `ayunSendok`, `panci3d`, `sendok3d`, `gelas3d`, `hantu3d` (Rani pakai sprei, opsi `face` di lubang mata), `meja3d`, `bangku3d`, `bakso3d` (opsi `loncat`), `jalanSiang3d`, `lampuMerah3d`, `motor3d`, `helm3d`, dan 2D `drawDada` (penampang dada: `kej`, `udara`, `pintu`), `drawGrafik`, `ikonUsaha`, `medali`, `muncratHidung`. Dapur + kulkas berwajah dari `dapur3d.js` + `env_kulkas.js`.
- **Pembantu shot (`web/shots.js`):** `orang()` (tokoh + cegukan + kaget; `kaget: false` = melonjak tanpa muka kaget), `pukulPanci()` (tangan memegang panci dan sendok, `m: -1` dicerminkan, `turun`), `duang()`, `hikTxt()` (teks HIK! di samping kepala, `dir` ke sisi yang kosong), `raniMakan()`.
- **Opsi mesin baru:** `stick3d` menerima `o.pitch` (badan membungkuk di pinggul, kaki tegak; ±1,72 = nungging, pasangkan dengan `headPitch` ±-1,4 supaya muka terlihat). Sudah disalin ke `engine/template/web/tokoh3d.js`.
- **Shot (15):** hook 3 pukulan (0), Rani "sampai loncat" (1), nungging + masuk hidung (2), lampu mati + hantu (3), loncat ke atas kulkas (4), "dor" pelan (5), Rani angkat panci kayak piala (6), bakso buru-buru (7), dibalas 5x (8), Ibu + jam cepat (9), penampang dada 2D (10-11), panel DIKAGETIN vs DIDIEMIN (12), grafik cegukan + medali untuk "dor" (13), klakson lampu merah (14), loop (15).
- **Jebakan:** `fov` kamera 3D = tinggi layar (setengah lebar pandang ±0,8 m di jarak 3,9 m), jadi kepala dua tokoh hampir menempel ke tepi dan teks HIK! harus di sela dua kepala; tokoh nungging butuh kamera rendah (`at.y` ±.29) dan mundur ke ±3,25 supaya kepala tidak tertutup caption; nama `star5` sudah dipakai `lib.js`.

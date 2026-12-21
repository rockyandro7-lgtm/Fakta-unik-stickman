# Naskah: [VERSI 3D] Nutup semua aplikasi biar baterai HP awet? (21-12-2026, episode uji paket gratis ElevenLabs)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12. Kelompok: alat listrik/HP (HP dicas: 287K dalam 5,7 jam, APV rekor 95,3%).
Bukan lanjutan langsung HP dicas: mitosnya lain (tutup aplikasi, bukan ngecas).
"Penonton yang menonton ini juga melakukan: menyapu semua aplikasi di daftar terbaru supaya baterai/HP awet." Hampir semua pemilik HP, termasuk anak SMP dan ibunya.

Saringan v8: Q1 ya (semua pemilik HP) · Q2 ya ("aplikasi kebuka makan baterai", tidak diajarkan di sekolah) · Q3 sedang-kuat (jempol Budi menyapu, kartu aplikasi beterbangan; layar Budi silau kayak senter) · Q4 ya (baterai habis sore, jempol pegal) · Q5 sedang (kartu aplikasi beterbangan, HP jadi senter).

Bentuk cerita ke-46 "uji banding seharian + tersangka yang salah": HP Budi vs HP Rani, angka baterai jam 7, 12, 4 sore. Budi makin rajin (tiap menit), tetap kalah. Budi menuduh Rani diam-diam ngecas; Rani membuka daftar pemakaian baterai: aplikasi yang numpuk hampir nol, yang rakus layar Budi yang terang mentok sejak pagi (sudah terlihat silau sejak frame 0).
Tanpa taruhan, tanpa tenggat, tokoh Budi dan Rani. Loop: "Tapi jempolnya udah kebiasaan," -> kalimat 0.

## Naskah (`script.json`, 144 kata, perkiraan ±63 dtk)
0. Tiap 5 menit, Budi nutup semua aplikasi di HP-nya, biar baterainya awet.
1. HP Rani? Ada 40 aplikasi kebuka dari kemarin, nggak pernah ditutup.
2. Budi ngeledek: "Tunggu aja, HP kamu yang mati duluan."
3. Jam 7 pagi, dua-duanya 100 persen.
4. Jam 12, HP Budi tinggal 55. Rani masih 72.
5. Budi makin rajin. Sekarang tiap menit, sampai jempolnya pegal.
6. Jam 4 sore, HP Budi 9 persen. Punya Rani masih 41.
7. Budi curiga: "Kamu diam-diam ngecas, ya?"
8. Rani buka daftar pemakaian baterai. Aplikasi yang numpuk di belakang? Hampir nol semua.
9. Di HP Budi, yang paling rakus layarnya. Terangnya mentok dari pagi, kayak senter.
10. Jadi begini. Aplikasi di daftar itu lagi tidur, hampir nggak makan baterai.
11. Kalau ditutup, nanti dibukanya dari nol, kerjanya malah lebih berat.
12. Kayak nasi sisa dibuang, terus tiap lapar masak beras lagi dari awal.
13. Sekarang layar Budi udah redup. Tapi jempolnya udah kebiasaan,
    (loop ke kalimat 0)

Prompt suara: `hape`/`hapenya` untuk HP (ejaan yang sudah disetujui pemilik), angka ditulis dengan huruf; `merge.json` mengembalikan ke caption `HP`, `HP-nya`, dan digit.

## Judul
1. Tutup Semua Aplikasi Biar Baterai HP Awet? #shorts  (rekomendasi)
2. Aplikasi di HP Harus Ditutup Biar Nggak Boros? #shorts
3. Aplikasi Kebuka Banyak Bikin Baterai Cepat Habis? #shorts

## Rencana aset
Ruang tengah siang (`rumahBG` env_jemur) atau kamar `kamarBG` env_hpcas. Baru `web/env_apps.js`: HP tampak depan besar dengan layar daftar aplikasi (kartu-kartu yang bisa disapu terbang), ikon aplikasi berwarna, angka baterai, layar silau (sinar senter), daftar pemakaian baterai dengan batang, jempol besar, nasi di piring + karung beras + magic com untuk analogi.

## Produksi (21-12-2026, uji paket gratis ElevenLabs)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, **paket gratis**. 70,2 dtk mentah, **966 kredit** (±1 kredit per karakter; HP cas di paket berbayar 503 kredit untuk panjang serupa). Timing kata dari alignment hasil generate (`creative_get_flow_run_status`), tanpa Scribe, 142/142 kata cocok.
- **Lisensi:** paket gratis ElevenLabs tidak memberi lisensi komersial dan mewajibkan atribusi. Sebelum diupload ke channel yang sedang mengajukan YPP, buat ulang suaranya di paket berbayar (Starter ke atas) dengan prompt yang sama; shot mengikuti waktu kata, jadi cukup ulangi alur sinkron di bawah lalu `build.ps1`.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` (63,44 dtk, 33 potongan) -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json`. `audio/vo.wav` tidak di-commit.
- SFX: `audio.py` (sfx_lib 21-12) 55 bunyi, 8,5 per 10 dtk (puncak 10), `cek_sfx.py`: p95 SFX-narator -11,5 dB, tutup 0%. Sapuan beruntun di kalimat 5 = satu bunyi (`sapuRapat`).
- Aset baru `web/env_apps.js`: `APP` (warna), `drawIkon` (8 ikon, bisa berwajah), `drawHPL` (HP besar tampak depan: `terang`/`glowR` silau, `redup`, `mati`, `isi` = isi layar), `isiSwitcher` + `swPh` (kartu aplikasi disapu terbang), `isiTumpuk` (40 kartu), `isiHome` (grid ikon + slider kecerahan), `isiPersen`, `isiBaterai` (daftar pemakaian baterai), `jempolGaris`, `drawJempol` (jempol besar, `merah`), `jamDigital`, `kasurApp` (ranjang susun aplikasi tidur), `drawTongA`. Dipakai ulang: `env_hpcas.js` (`kamarBG`, `ranjangBack`, `selimutHC`, `drawBaterai`, `kabel`), `env_nasi.js` (`RANI`), dapur `env_kerupuk.js`/`env_home.js`.
- Loop: shot terakhir = `hookScene` dengan waktu negatif (jempol menggeser kecerahan ke mentok, switcher masuk, sapuan pertama), frame terakhir = frame 0.
- Jebakan: `shots_base.js` salinan hp-cas sudah lama (tanpa `gelapLayar`); salin pustaka inti dari `fakta-unik/engine/template`. Konstanta daftar baterai `LS`/`LY` di `shots.js`: kamera z maksimal ±1,12 supaya tag dan caption tidak menabrak HP.

## Produksi versi 3D (21-12-2026, episode 3D pertama)
Disetujui pemilik sesudah prototipe 3D pembuka Kulkas ("menurut saya ini bagus, lanjutkan"). Naskah, suara, waktu kata, SFX, dan metadata sama persis dengan `episodes/tutup-aplikasi` (2D); hanya gambar yang berubah. Desain: `docs/superpowers/specs/2026-12-21-3d-tutup-aplikasi-design.md`.
- **Mesin:** `gl3d.js` (penggambar WebGL2 sendiri: toon dua nada, garis tinta inverted hull, bayangan matahari) dan `tokoh3d.js` (`stick3d`: Budi/Rani/Ibu dengan proporsi drawStick, wajah = `drawFace` lama dicat di bola kepala; opsi `sit` untuk duduk, `walk` untuk jalan; `talkAt` mulut bicara; `draw3d(ctx, cam, scene)`). Keduanya di `fakta-unik/engine/template/web/`. `render_win.js` otomatis memakai GPU bila `index.html` memuat `gl3d.js`.
- **Aset episode:** `web/hp3d.js` (`hp3d` HP 3D dengan layar = kanvas fungsi `isi*` env_apps, `hpHadap`, `pegangHP`, `jempol3`), `web/kamar3d.js` (`kamar3d` kamar Budi biru bergaris / Rani peach bertotol, ranjang + selimut + nakas + jendela, `KM3`), `web/props3d.js` (`riceCooker3d`, `bowl3d`, `tong3d`, `karung3d`, `bayang3`), `web/dapur3d.js` (dapur dari prototipe).
- **Shot:** kamar (0, 1, 2, 5a, 7, 9b, 13, loop), panel dua HP (3, 4, 6) dan daftar baterai (8, 9a) = HP 3D di latar `latar3d`, dapur (12a, 12b). Tetap 2D seperti dunia mikro: jempol pegal (5b) dan dunia di dalam HP (10, 11). Tulisan, tag, gelembung, efek bunyi, caption tetap 2D di atas gambar 3D.
- **Render:** `build.ps1 -Dir episodes/tutup-aplikasi-3d` (8 pekerja, RTX 4060): 18/18 shot, ±1 menit; MP4 133 MB dikompres otomatis ke 92 MB; `_kecil` 19 MB. `banding-2d-3d.mp4` = 2D kiri, 3D kanan.
- **Revisi pegangan HP (21-12, masukan pemilik "cara Budi scroll HP tidak natural"):** HP tidak lagi melayang di samping kepala dengan lengan lurus dan "jempol" tongkat. `poseHP` menaruh HP di depan-kanan dada, menghadap ke arah campuran mata tokoh dan kamera (`cheat` .78); tangan jauh menyangga sisi kiri HP dari belakang, tangan dekat menyapu dengan telunjuk (`usapT`: telunjuk menempel dan ikut naik bersama kartu, lalu terangkat dan turun lagi sebelum sapuan berikutnya). Lengan dipanjangkan sedikit (`armLen` 1,6) supaya siku menekuk. Kamera dekat (`camHP`) memakai arah layar dari `poseHP`.
- **Gerak mulut (21-12):** mulut Budi di dua kalimat dialognya mengikuti keras-pelan suara asli (`web/vo_env.js` dari `tools/sync/mulut.py`, dibuat ulang otomatis oleh `build.ps1`; kalau suara dibuat ulang di paket berbayar, cukup jalankan `build.ps1` lagi).
- **Jebakan:** nama global di mesin 3D tidak boleh bentrok dengan konstanta shot (`T3` lama diganti `TK3`); kamera kamar harus ±4 m dari tokoh (fov 40) supaya ukuran kepala sama dengan 2D, HP dibesarkan (0,62 m) dan diletakkan di samping kanan tokoh supaya tidak menutupi wajah; tangan tokoh lain jangan menyilang di depan wajah (putar badan, pegang benda di sisi jauh); mangkok/wadah cekung dibuat pejal (garis inverted hull menghitamkan sisi dalam yang cekung).

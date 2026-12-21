# Naskah: Nutup semua aplikasi biar baterai HP awet? (21-12-2026, episode uji paket gratis ElevenLabs)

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

# Naskah: [VERSI 3D] Nyamuk sengaja ngiung di kuping? (22-12-2026, episode 3D kedua)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12. Kelompok: hewan kecil di rumah (4 dari 4 berhasil per 11-12; per 14-12 turun jadi 4 dari 7).
Dipilih pemilik dari 4 usulan episode 3D di `topik_bank.md` (21-12). Topik ini sempat dicoret 11-12 karena mirip Nyamuk "darah manis" (24-11);
dibedakan lewat isi: "darah manis" menjelaskan bau kulit, episode ini menjelaskan **suara sayap** (kenapa terdengar di kuping) dan **angin kipas** (kenapa Rani aman).
"Penonton yang menonton ini juga mengalami: nyamuk ngiung di kuping pas mau tidur." Hampir semua orang Indonesia, termasuk anak SMP dan ibunya.

Saringan v8: Q1 ya (semua orang) · Q2 ya ("nyamuk sengaja ngiung di kuping", tidak diajarkan di sekolah) · Q3 ya (nyamuk mengitari kuping Budi di frame 0, tepok kuping sendiri) · Q4 ya (bentol, tidur terganggu) · Q5 sedang-ya (selimut sampai kepala, lampu nyala-mati, kipas ngadep ke kaki).

Bentuk cerita ke-47 "dua kamar, satu rahasia + usaha naik level": Budi diganggu tiap malam (tepok, selimut sampai kepala, lampu) dan semuanya gagal, Rani di kamar sebelah nyenyak.
Pagi: Budi bentol 7, Rani 0. Rahasianya kipas angin yang ngadep ke muka. Tanpa taruhan, tanpa tenggat, tokoh Budi dan Rani.
Loop: "Malamnya, Budi ikut pasang kipas. Tapi kipasnya ngadep ke kaki. Jadi," -> kalimat 0 (kipas Budi kelihatan di ujung kaki ranjang saat kamera mundur).

## Naskah (`script.json`, 143 kata, 63,2 dtk sesudah tighten)
0. Jam 1 malam, nyamuk ini ngiung tepat di kuping Budi.
1. Budi nepok kupingnya sendiri. Kupingnya kena, nyamuknya nggak.
2. Budi ngomel: "Pasti sengaja. Nyamuk tuh hobinya ngiung di kuping orang."
3. Padahal di kamar sebelah, Rani tidur nyenyak. Nggak ada ngiung sama sekali.
4. Budi naik level. Selimutnya ditarik sampai nutup kepala.
5. 5 menit, gerah. Begitu kepalanya keluar, nyamuknya langsung balik.
6. Lampu dinyalain, nyamuknya ngilang. Lampu dimatiin, ngiung lagi.
7. Paginya, Budi bentol 7. Rani? Nol.
8. Budi ngintip kamar Rani. Ternyata cuma ada kipas angin, nyala ngadep ke mukanya.
9. Jadi begini. Nyamuk nyari kita dari napas, dan napas keluarnya dari muka.
10. Ngiungnya itu suara sayap, pelan banget. Baru kedengaran kalau udah sedekat kuping.
11. Angin kipas bikin jejak napas itu buyar, nyamuknya kehilangan arah.
12. Kayak nyari tukang sate dari bau asapnya, tapi anginnya kencang. Baunya ke mana-mana.
13. Malamnya, Budi ikut pasang kipas. Tapi kipasnya ngadep ke kaki. Jadi,
    (loop ke kalimat 0)

Prompt suara: angka ditulis dengan huruf (satu, lima, tujuh); `merge.json` mengembalikan ke digit di caption.

## Judul
1. Nyamuk Sengaja Ngiung di Kuping? #shorts  (rekomendasi)
2. Kenapa Nyamuk Selalu Ngiung di Kuping? #shorts
3. Selimutan Sampai Kepala Biar Nggak Digigit Nyamuk? #shorts

## Produksi versi 3D (22-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, **paket Starter (berlisensi komersial), v2 22-12-2026** (71,2 dtk mentah, 480 kredit; v1 memakai paket gratis, ada di riwayat git, naskah sama persis). Timing kata dari alignment hasil generate (143/143 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66` (63,2 dtk) -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json` (143/143). `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten di atas.
- SFX: `audio.py` 44 bunyi, 6,7 per 10 dtk (puncak 10), `cek_sfx.py`: p95 SFX-narator -12 dB, tutup 0%. Dengung nyamuk dibuat sendiri (`ngiung`: ±480 Hz + harmonik + goyang nada, bentuk naik/lewat/pergi), `plak`, `rentet` (7 bentol = satu bunyi), `kipas`, `hembus`, `angin`.
- **Mesin (perubahan bersama):** `fakta-unik/engine/template/web/tokoh3d.js`: `stick3d` menerima `o.y` (tinggi alas) dan `o.rot` (matriks putar di titik kaki); konstanta `ROT_TELENTANG` untuk tokoh rebahan telentang (kepala ke -X, wajah ke atas, sisi kanan tokoh ke -Z/dinding, jadi lengan **L** ada di sisi kamera). Kompatibel dengan episode lama.
- **Aset episode:** `web/kamar3d.js` (salinan tutup-aplikasi-3d + tekstur langit malam `skyN`, opsi `night`), `web/nyamuk3d.js`: `NG` (posisi kepala/kuping/mulut tokoh rebahan), `rebah3d` (tokoh telentang + selimut tebal, `tutup` 0..1 selimut sampai kepala, `kosong` ranjang tanpa tokoh), `kipas3d` (kipas berdiri, baling-baling berputar, `nyala`, `face`, mengembalikan `pusat`/`arah`/`F`), `saklar3d`, `lampuTidur3d`, `nyamuk3` (nyamuk 2D `drawNyamuk` di titik 3D), `orbit3`, `ngiungGel` (gelombang bunyi), `malam` (lapisan malam biru + cahaya hangat), `jejakNapas` (pita napas yang bisa buyar ditiup angin), `bentol`, `jalan3d` (jalan kampung malam), `gerobak3d` (gerobak SATE AYAM dengan asap dan petromaks). Dipakai ulang: `props3d.js` (`latar3d`, `bayang3`), `env_nyamuk.js` (`drawNyamuk`), `env_listrik.js` (`drawZzz`), `env_health.js` (`drawWind`).
- **Shot (15):** kamar malam tampak atas dari ujung kaki ranjang (0, 1, 3, 4, 5, 9, loop), Budi duduk ngomel (2), Budi berdiri di saklar (6), panel pagi bentol 7 vs 0 (7), kamar Rani siang + kipas (8), kamar Rani malam + angin (11), kuping besar 2D (10), jalan kampung + gerobak sate (12), Budi pasang kipas (13a), hook waktu negatif (13b).
- **Loop:** `hookScene(ctx, lt)` menerima waktu negatif: kamera mulai lebar dari ujung kaki (kipas Budi meniup kaki, nyamuk datang dari jendela), lalu mendorong ke komposisi frame 0. Ekspresi Budi di akhir = frame 0 (`datar`, mata setengah).
- **Jebakan:** kuping sisi kamera ada di **kiri layar** pada kamera tampak atas dari +X, jadi orbit nyamuk harus kecil (±0,11-0,17 m) supaya tidak keluar layar; teks bunyi dijepit `cx()` ke x 250-830. Layar 9:16 sempit secara horizontal (lebar pandang ±1,9 m pada jarak 4,6 m, fov 40): ranjang 2 m harus memanjang vertikal di layar (kamera dari arah kaki), bukan dilihat dari samping. Lengan garuk di panel pagi jangan setinggi dagu (kepala tokoh berdiri lebih rendah dari dugaan; tangan di y ±0,66). Tag di shot loop dipindah ke bawah (y 1150) supaya tidak menutup wajah.

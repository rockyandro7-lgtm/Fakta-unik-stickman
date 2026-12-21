# Desain: episode 3D pertama, Tutup aplikasi (21-12-2026)

## Maksud
Pemilik melihat prototipe 3D pembuka Kulkas (opsi 2: tokoh + ruangan 3D, wajah/caption/teks tetap 2D) dan bilang "bagus, lanjutkan".
Langkah berikutnya: satu episode penuh dalam 3D yang bisa diupload, supaya bisa diuji ke penonton dan dibandingkan dengan versi 2D-nya.
Pemilik memilih **Tutup aplikasi** (`episodes/tutup-aplikasi/`, sudah dirender 2D, belum diupload).

## Tujuan
- Video 3D 63,4 dtk dengan suara, waktu kata, naskah, dan metadata yang sama dengan versi 2D.
- Mesin 3D menjadi bagian mesin utama, dapat dipakai episode berikutnya lewat `build.ps1` biasa.
- Commit + push per tahap (limit pemakaian pemilik), supaya sesi berikutnya bisa melanjutkan.

## Bukan tujuan
- Mengubah versi 2D atau episode lama.
- Membuat ulang suara (paket gratis; dibuat ulang sesudah pemilik upgrade, shot mengikuti waktu kata).
- Thumbnail 3D (boleh menyusul).

## Anti-tujuan
- Tokoh tidak dikenali lagi (wajah, warna baju, rambut Rani, jambul Budi wajib sama dengan 2D).
- Render jauh lebih lambat dari 2D sampai mengganggu produksi 2 video per hari.

## Pendekatan (dipilih: B)
- A. Semua shot 3D penuh, termasuk dunia di dalam HP. Paling konsisten, paling mahal.
- **B. Shot bertokoh 3D (kamar, dapur), panel HP jadi HP 3D di latar studio sederhana, potongan grafis (jempol pegal, dunia di dalam HP) tetap 2D seperti dunia mikro.** Hemat, risiko kecil, gaya sama dengan prototipe (overlay 2D di atas 3D).
- C. Hanya kamar 3D, sisanya 2D. Paling murah, tetapi video terasa setengah jadi.

## Bagian
- `fakta-unik/engine/template/web/gl3d.js` (penggambar WebGL2) dan `tokoh3d.js` (BUDI3, RANI3, IBU3) disalin dari prototipe.
- `render_win.js`: flag GPU (`--enable-gpu --ignore-gpu-blocklist --use-angle=d3d11`) hanya bila `web/index.html` memuat `gl3d.js`.
- Episode baru `episodes/tutup-aplikasi-3d/`: salinan audio, words, script, metadata; `web/kamar3d.js` (kamar siang: ranjang, selimut, nakas, jendela), `web/hp3d.js` (HP 3D dengan layar = kanvas dari fungsi `isi*` env_apps), dapur dari `dapur3d.js` prototipe; `web/shots.js` 3D.
- HP 3D: kotak bulat tipis + layar tekstur dinamis (gambar `isi` 2D lama setiap frame), silau `terang` tetap efek 2D di atas.

## Keputusan yang diserahkan ke pembangun (Claude)
Sudut kamera tiap shot, susunan perabot, cara Budi memegang HP (dua tangan IK ke HP), transisi tetap dari `main.js`.

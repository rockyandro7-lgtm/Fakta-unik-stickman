# Naskah: [VERSI 3D] WiFi lemot, dicolong tetangga? (25-12-2026, episode 3D ke-33)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: masalah nyata di rumah (HP/internet).
Pilihan Claude 25-12 (di luar daftar Januari; pemilik minta "10 video berikutnya", daftar hanya sisa 5). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: pernah curiga WiFi-nya dicolong tetangga waktu internet lemot."

Saringan v8: Q1 ya (WiFi rumah dan kos) · Q2 ya ("pasti dicolong") · Q3 ya (Budi melotot ke tetangga lewat pagar) · Q4 ya (bayar mahal tapi lemot) · Q5 ya (sandi 30 huruf sampai lupa, jaga pagar jam 2 pagi).

Bentuk cerita ke-78 "jaga tetangga": curiga, sandi diganti 30 huruf, jaga pagar bawa senter, tetangganya tidur tapi WiFi tetap muter; ternyata kotaknya di dalam lemari di belakang panci.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Sampai Ibu beres-beres, kotaknya masuk lemari lagi. Jadi," -> kalimat 0 (waktu negatif: layar Budi berhenti lalu muter).

## Naskah (`script.json`, 130 kata, 64,8 dtk)
0. WiFi Budi muter terus, dia langsung curiga sama tetangga.
1. "Pasti dicolong! Pantesan dia senyum-senyum."
2. Sandinya diganti jadi 30 huruf. Budi sendiri sampai lupa.
3. Tetap muter. Malamnya, Budi jaga di pagar sambil bawa senter.
4. Jam 2 pagi, tetangganya tidur. Lampunya mati. WiFi Budi? Masih muter.
5. Rani cuma nanya: "Kotak WiFi-nya ditaruh mana?"
6. Ternyata di dalam lemari, di belakang tumpukan panci. Kata Ibu, biar rapi.
7. Dikeluarin, ditaruh di atas lemari. Wus! Langsung kencang.
8. Jadi begini. WiFi itu nyebar kayak cahaya lampu. Lampunya dimasukin lemari, ya kamarnya gelap.
9. Kayu masih bisa ditembus. Tembok tebal, ngos-ngosan. Ketemu panci, mantul.
10. Makanya taruh di tengah rumah, di tempat tinggi, jangan ditutupin. Jauhin dari akuarium sama kulkas.
11. Masih lemot juga? Nah, baru boleh curiga ada yang numpang.
12. Sekarang lancar. Sampai Ibu beres-beres, kotaknya masuk lemari lagi. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "WiFi" ditulis `Waifai` / `waifainya` di prompt suara, caption tetap `WiFi`. **Ejaan baru, belum didengar pemilik.** "Router" tidak diucapkan (jadi "kotak WiFi").

## Judul
1. WiFi Lemot, Dicolong Tetangga? #shorts  (rekomendasi)
2. WiFi Muter Terus, Pasti Ada yang Numpang? #shorts
3. WiFi Lemot Padahal Bayar Mahal, Salah Siapa? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 44 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/wifi3d.js` (`router3` kotak WiFi berwajah, `tetangga` + `TTG3`, `pekarangan` + `pagarW`, `spinS`/`ikonWifi`/`layarM`/`layarL`/`hpW`, `muterDi`, `gelombangS`, `panciW`, `lemari3`, `sinyal3` berkaki, `tembokBata`, `rumahP` rumah boneka, `akuarium3`, `tanganK2`), dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 38 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: WiFi muter, curiga (0), "pantesan senyum-senyum" (1), sandi 30 huruf (2), jaga di pagar (3), jam 2 tetangga tidur (4), kotaknya di mana? (5), di lemari belakang panci (6), dikeluarin, wus (7), kayak cahaya lampu (8), kayu, tembok, panci (9), tengah, tinggi, jauhin akuarium dan kulkas (10), baru curiga (11), masuk lemari lagi (12) + loop.
- Render: `build.ps1 -Dir episodes/wifi-lemot`; sampul `node thumb.js`.

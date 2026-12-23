# Irama gambar v9 (23-12-2026)

Permintaan pemilik (23-12-2026): penonton "sepertinya tidak terstimulasi", jadi **gerak kamera, pergantian adegan, dan jumlah shot diperbanyak, sewajarnya**. Arahnya seperti Cocomelon, tetapi disesuaikan untuk penonton dewasa: bukan kedipan atau warna yang berisik, melainkan selalu ada gambar baru sebelum bosan, dan setiap gambar baru punya alasan.

Dipakai mulai batch 29-12-2026 s.d. 1-1-2027 (Rayap, Gorengan, TV dekat, Fogging, Kembang api, Kipas, Begadang). **Hasilnya di retensi belum diketahui.** Bandingkan stayed dan retensi 50% dengan batch 24-29 Des sesudah 48 jam tayang.

## Kenapa
| Kelompok | Gambar per video | Rata-rata per gambar |
|---|---|---|
| Episode 3D lama (22-29 Des) | 12-19 | ±4 dtk |
| 2D yang menanjak (HP dicas 22, Ular 24, HP beras 24, Kutu beras 27) | 22-27 | ±2,5 dtk |
| Batch v9 | 32-42 | 1,5-1,9 dtk |

"Gambar" = potongan yang terlihat (ganti sudut, ukuran, atau tempat), bukan jumlah `SH()`.

## Target
- **30-40 gambar per video**, rata-rata 1,5-2,0 dtk.
- Tidak ada gambar lebih dari 3,5 dtk, tidak ada yang kurang dari 0,6 dtk.
  Pengecualian: tarikan kamera gabungan (`geserDi`, dua bingkai jelas dalam satu gerak) dihitung alat sebagai satu gambar dan boleh sampai ±4 dtk (Rayap dtk 42, TV dtk 38). Benda yang diam tidak boleh (Gorengan dtk 34 dipecah jadi dua sudut karena ini).
- 10 detik pertama: 6-10 gambar. Gambar pertama boleh ±1 dtk, asal aksinya sudah berjalan di frame 0.
- Tanpa kedipan/strobo. Kilat putih maksimal satu kali per momen.

## Aturan
1. **Setiap potongan harus terasa beda:** ukuran berubah minimal 1,5x (tubuh penuh -> muka) atau sudut bergeser minimal 30 derajat. Kalau mirip, gabungkan jadi satu gerak kamera.
2. **Potong di kata**, bukan di tengah kata. Potongan jatuh 0,05-0,1 dtk sebelum kata kuncinya.
3. **Kamera tidak pernah diam:** selalu merayap pelan (dorong masuk/mundur, geser setengah lingkaran) plus goyang tangan halus.
4. **Potongan keras untuk ganti sudut, `whip` untuk pindah tempat atau waktu**, `dissolve` untuk waktu berlalu, `match`/`portal` 1-2 kali per video (biasanya di "Jadi begini").
5. **Hentak** (kamera maju sekejap) hanya di kata kunci, 1-2 per kalimat.
6. **Beri alasan:** potongan memperlihatkan reaksi, detail, akibat, atau tempat baru. Jangan memotong hanya supaya ramai.
7. **Selalu ada yang bergerak di latar** (asap, air, jarum jam, tokoh kedua).
8. Penjelasan boleh sedikit lebih tenang (2-2,8 dtk per gambar), tetapi tetap pindah gambar di setiap gagasan.
9. SFX tidak ikut bertambah: tetap maksimal 10 bunyi per 10 dtk. Potongan tidak perlu bunyi.

## Alat (`engine/template/web/bantu3d.js`)
```js
const cam = potong(t, [
  [ls(4), lht(0, .9, 0, 3.4, .2, .05), lht(0, .95, 0, 2.6, 0, .04), { hentak: [T.kata], goyang: [T.tabrak], amp: .02 }],
  [T.kata - .08, bdk(-.2, .1, 2.4, .3), bdk(-.2, .1, 1.9, 0)],
], ls(5));
draw3d(ctx, cam, () => { ... });
```
- `potong(t, segs, tEnd)`: tiap baris = satu gambar `[t0, A, B, opsi]`; kamera bergerak dari A ke B sampai baris berikutnya.
- `lht(x, y, z, d, az, el)`: lihat titik (x, y, z) dari jarak `d`; `az` positif = kamera di kanan. Tinggi yang terlihat ±.73 d, lebar ±.41 d.
- `bdk(x, z, d, az, el, dy)`: bidik badan tokoh dengan kepala tepat di bawah label (y 290); `dy` positif = kepala turun.
- `{ e: geserDi(t0, t1, a, b) }`: dua gambar disatukan jadi satu tarikan kamera; gerak besarnya hanya di antara a dan b.
- `hentakK`, `debu`, `kaburS` untuk aksen.
- **Cek:** dari folder episode, `node ../../fakta-unik/engine/tools/win/cek_irama.js` (`NODE_PATH` ke `tools/win/node_modules`). Mencetak jumlah gambar, rata-rata, yang terpanjang, dan galat shot. Jalankan sebelum render.
- **Cek tepi (wajib sebelum render):** `node ../../fakta-unik/engine/tools/win/cek_tepi.js` dari folder episode (±10 dtk). Mencari pita hitam di tepi layar: kamera yang menyamping atau jauh sering melihat ujung latar 3D. Hasilnya harus "tidak ada".
- **Portal/match:** cukup `zoomOut: { x, y }` (titik yang dimasuki); `r` opsional. Sebelum 23-12-2026 `r` yang kosong membuat transisinya rusak (gambar bergeser + pita hitam), sudah diperbaiki di `main.js`. Bukaan portal sekarang lingkaran penuh yang membesar.
- **Lihat gambarnya:** `bash fakta-unik/engine/tools/win/lembar_contoh.sh <episode> <nama-lembar> t1,t2,... 330`, minimal satu contoh per gambar.

## Patokan bingkai
| Isi | Jarak `d` |
|---|---|
| Satu kepala | 1,5-2,2 |
| Satu tokoh + label | 2,4-3,0 |
| Dua tokoh | 3,3-4,0 |
| Dua tokoh + benda, atau tiga tokoh | 4,2-4,6 |
| Dua benda di meja (±.33) | 3,0 |

- Caption ada di y ±1345: muka dan tulisan jangan di y 1250-1420.
- Tokoh rebahan: bidik kepala dari atas (`el` .56-.95). Dari samping, mukanya tidak terbaca. Kalau kaget dari tidur, dudukkan tokohnya di ranjang.
- Kepala + tangan terangkat butuh `dy` +.1 s.d. +.16 supaya tidak menabrak label.
- Dua tokoh berjajar: tangan yang di sisi tokoh lain jangan diangkat ke samping (menutupi muka).
- Benda yang menempel di muka (terompet, HP) arahkan ke luar gambar, bukan ke kamera.

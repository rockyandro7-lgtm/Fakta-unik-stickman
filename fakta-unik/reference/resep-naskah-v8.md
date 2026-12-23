# Resep naskah v8 (11-12-2026)

Disusun dari data Studio 11-12-2026 (25 Short, views harian, kurva retensi, usia penonton; lihat `PERFORMANCE_NOTES.md` bagian 11-12 dan `analisis/data/studio_2026-12-11.py`).
Menggantikan bagian "Tingkatan topik" di STANDAR NASKAH UTAMA 9-12; struktur cerita 9-12 tetap berlaku.

## Tiga hal yang dibuktikan data

1. **Yang membedakan video 1 juta dari video 40 ribu adalah TOPIK dan DETIK 0-2, bukan bagian tengah naskah.**
   Di tengah video (50% durasi) retensi semua video mirip: 80-94%. Es teh justru paling datar di tengah (94%) tapi hanya 37K;
   Cicak biasa saja (82%) tapi 1,07 juta. Bagian tengah naskah kita sudah cukup baik, jangan habiskan tenaga di situ.
2. **Views channel = ekor panjang beberapa video "evergreen".** Pisang, AC 16, Cicak, Semut didorong 30-400K views per hari
   selama 1-2 minggu. Video lain hanya dapat satu ledakan di hari pertama (25-330K) lalu mati dalam 2-3 hari.
   Saat ekor evergreen menurun dan tidak ada evergreen baru, views channel turun (5-6 Des 630K/hari -> 9 Des 262K/hari).
3. **Kelompok topik menentukan peluang jadi evergreen:**

| Kelompok | Video | Views (lifetime 9-12) | Rata-rata |
|---|---|---|---|
| Hewan kecil di dalam rumah | Cicak, Semut, Laron, Nyamuk | 1,07 jt / 666K / 257K / 228K | **555K, terendah 228K (4 dari 4 berhasil)** |
| Alat listrik rumah | AC 16, Kipas (Magic com terlalu baru) | 1,44 jt / 405K | 920K |
| Dapur dengan hasil aneh yang kelihatan | Pisang, Telur bopeng, Ikan goreng, Ikan amis, Telur hijau | 1,94 jt / 315K / 180K / 141K / 76K | 530K (tapi 3 dari 5 di bawah 200K) |
| Dapur/cucian prosedur (cara masak, cara nyuci) | Roti, Bawang goreng, Toples, Garam, Kunyit, Es teh, Pedas, Jemuran | 27-48K | ~39K |
| Hewan peliharaan/kampung | Ayam, Kucing | 68K / 30K | 49K |
| Badan/remaja | Kumis | 107K dalam 48 jam (masih naik) | - |

Beruntun "3 video bagus sesudah Pisang" (Nyamuk, Semut, Laron, lalu Cicak) adalah 4 topik hewan rumah berturut-turut.
Dari 15 upload sesudah Cicak tidak ada satu pun hewan rumah; 6 di antaranya dapur/cucian prosedur dan semuanya di bawah 50K.

## Langkah 1: saring topik (wajib, sebelum menulis apa pun)

Tulis jawaban untuk lima pertanyaan ini di `NASKAH.md`. Lolos bila 1, 2, 3 "ya" dan minimal satu dari 4/5.

1. **Siapa yang pernah lihat/alami?** Benda/hewan ini harus ada di hampir semua rumah Indonesia dan dialami **anak SMP dan ibunya**.
   Video baru sekarang diuji ke penonton yang sekitar 45% berumur 13-17 (AC 44,8%, Kipas 48,2%, Toples 46,0%; Pisang dulu 24,8%).
   Prosedur dapur yang hanya dikerjakan orang dewasa (goreng bawang, nyuci noda, rebus pakai garam) gagal di kelompok ini.
2. **Keyakinannya dipegang hampir semua orang dan tidak diajarkan di sekolah?** Es teh (embun = pelajaran IPA SD) dan Garam
   (mitos luar negeri) gagal karena penonton tidak merasa "aku juga percaya itu".
3. **Keanehannya kelihatan dalam satu gambar diam?** Ekor putus joget, pisang hitam legam, barisan semut balik, angka 16 di remote.
   Motor dipanasin (gambar motor diam) dan Magic com (nasi di dalam panci) lemah di sini.
4. **Ada rugi nyata yang bisa langsung dihentikan?** Listrik boros (AC, Kipas), makanan dibuang (Pisang), semut balik (Semut).
5. **Ada tontonan aneh yang ingin dilihat ulang/ditunjukkan ke orang lain?** Ekor cicak joget, sayap laron copot, minyak meletup.

**Koreksi 14-12-2026 (lihat snapshot 14-12 di `PERFORMANCE_NOTES.md`):** hewan kecil di rumah sekarang 4 dari 7 tembus 100K (Lalat 66K, Cicak nempel 33K, Kecoak 29K), alat listrik 2 dari 4 (Kulkas dan Magic com 31K), dapur hasil aneh 4 dari 5. Tidak ada kelompok yang dijamin, jadi **sebar satu batch ke beberapa kelompok**, jangan menumpuk satu kelompok, dan jangan membuat lanjutan langsung dari video hit.
**Tambahan 23-12-2026 (dugaan dari 20 video sejak 14-12, dikelompokkan sesudah melihat hasil):** topik "masalah/kerugian nyata di rumah penonton" (HP rusak, ular masuk, kutuan, beras berkutu, listrik jeglek) median 473K dan tidak ada yang di bawah 128K; topik "penasaran/kepercayaan" (voice note, soda, ketindihan, tikus keju) median 47K dan tidak ada yang di atas 135K. Jadi pertanyaan 4 (rugi nyata) sebaiknya "ya", bukan pilihan. Bukan jaminan (Kulkas, Magic com, Motor tetap ±31-35K; Ekor cicak 1,08 jt). Lihat snapshot 23-12 di `PERFORMANCE_NOTES.md`.
Urutan lama (11-12): Prioritas kelompok sampai ada data baru: **hewan kecil di rumah** > **alat listrik rumah** > **dapur dengan hasil aneh yang kelihatan**.
Hindari dapur/cucian prosedur, hewan peliharaan, mitos luar negeri, sejarah.

## Langkah 2: detik 0-2 (target stayed to watch 83% ke atas)

Semua video dengan stayed di bawah 80% berhenti di bawah 45K: Kunyit 73,4%, Motor 74,3%, Kucing 77,4%, Jemuran 79,1%, Garam 79,4%.
Empat evergreen: 83,0-88,1%.

- Kalimat 0 maksimal ~4 detik dan 12 kata. Benda/hewannya disebut di 3 kata pertama, keanehannya di kalimat yang sama.
  - Cicak: "Ekor cicak ini udah putus, tapi masih joget sendiri."
  - Semut: "Tiga kali Budi nyapu barisan semut, tiga kali mereka balik lewat jalan yang sama."
  - Pisang: "Dari dua pisang, Budi malah ngambil yang kulitnya hitam legam."
  - AC: "Budi nyalain AC, terus mencet tombolnya sampai 16 derajat, biar kamarnya cepat dingin."
- Jangan buka dengan tokoh lain atau latar waktu sebelum bendanya muncul (Motor: "Rani udah jalan dari tadi, motor Budi masih dipanasin...").
- Jangan kalimat 0 yang panjang dan berlapis (Magic com: 7,6 detik, dua kalimat sebelum keanehan selesai).
- Frame 0: benda + keanehan memenuhi layar, stickman sedang bergerak. Bisa dipahami tanpa suara.

## Langkah 3: struktur (tetap dari 9-12, sudah terbukti)

| Detik | Isi | Contoh pemenang |
|---|---|---|
| 0-4 | Benda + keanehan terlihat | lihat Langkah 2 |
| 4-8 | Pengejek menyuarakan keyakinan umum, atau pembanding | "Bud, itu mah udah busuk!" / kamar Rani dipasang 25 |
| 8-30 | 2-3 percobaan naik level atau uji banding dengan angka/penanda waktu; tiap kalimat = hasil yang terlihat | sapu, tepok, kipas angin / 5, 10, 20 menit |
| 30-38 | Pembalikan: cara sederhana berhasil, atau hasil berlawanan dugaan | daging putih mulus / lap air sabun sekali |
| 38-55 | "Jadi begini": satu kenapa + satu perbandingan benda sehari-hari, **paling banyak 3-4 kalimat** | apel digigit / ojek kebablasan / jalan tol |
| akhir 3-5 dtk | Penutup + loop ke kalimat 0 | "Sekarang remote AC Budi dipegang Rani, gara-gara siang itu," |

- Sesudah jawaban inti terucap, berhenti menambah fakta. Es teh: jawaban "dari udara" di detik 24, lalu 6 kalimat lagi -> retensi 94 -> 58.
  Motor: 3 kalimat penjelasan + penutup panjang -> 85 -> 53. Ayam: analogi + penutup -> 76 -> 50.
- Durasi 55-67 dtk, 120-155 kata (tetap). Durasi bukan pembeda (Cicak 55 dtk, Pisang 66 dtk).
- Topik tontonan (tipe Cicak) boleh menjawab lebih awal (detik 15) asal tiap kalimat sesudahnya menunjukkan gambar aneh baru.

## Langkah 4: sesudah upload

- **Jangan menilai sebelum 48 jam.** Kumis 1,1K di menit ke-56 -> 107K dalam 48 jam. Garam 1K di jam ke-7 -> 27K.
- Video evergreen yang masih jalan (per 11-12: AC 185K/48 jam, Kumis 107K/48 jam, Pisang 71K/48 jam): pasang "Related video"
  ke Short terbaru di kelompok yang sama (dilakukan pemilik di Studio, kolom Related video di detail Short).
- Komentar pin dua pilihan ("Tim 16 atau tim 25?"). Komentar yang muncul: "Budi ini gue banget" (penonton merasa itu dirinya).

## Contoh topik yang lolos saringan (fakta wajib dicek dulu)

Hewan kecil di rumah:
- Cicak nempel di langit-langit, kok nggak jatuh? (keyakinan: kakinya berlem; jawaban: jutaan bulu halus di telapak, tanpa lem)
- Lalat gosok-gosok tangan, katanya lagi minta maaf/berdoa (jawaban: membersihkan sensor rasa di kakinya)
- Kecoak mati selalu telentang (ada di cadangan `topik_bank.md`)
- Laba-laba nggak nempel di jaringnya sendiri
- Nyamuk ngiung di kuping pas mau tidur

Alat listrik rumah:
- Kulkas diset paling dingin biar awet (`topik_bank.md` #6)
- Lampu jangan sering dinyalain-matiin, katanya boros (lampu LED)
- AC dimatikan tiap keluar kamar sebentar biar hemat (lanjutan AC 16; fakta AC inverter wajib dicek)
- Dispenser dicolok 24 jam

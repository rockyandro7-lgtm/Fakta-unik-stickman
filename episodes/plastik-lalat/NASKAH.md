# Naskah: [VERSI 3D] Plastik isi air digantung, lalatnya kabur? (24-12-2026, episode 3D ke-sembilan belas)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: hewan kecil di rumah + trik rumahan gagal (pola Ular dan garam).
Dari usulan Januari 2027 (`topik_bank.md`), disetujui pemilik 23-12: "Langsung render 1-5, tanpa menunggu data 28 Des".
"Penonton yang menonton ini juga melakukan/mengalami: pernah lihat atau pasang plastik isi air di warung/meja makan untuk ngusir lalat."

Saringan v8: Q1 ya (plastik isi air ada di warung, pasar, hajatan) · Q2 ya ("lalat takut lihat kilaunya") · Q3 ya (lalat malah ngumpul di plastiknya, frame 0) · Q4 ya (makanan dikerubutin) · Q5 ya (satu jadi lima, dikasih koin, lalat ngaca).

Bentuk cerita ke-69 "makin digantungin makin ramai": tiap kali gagal, Budi menambah: satu jadi lima, lalu diisi koin, sampai mejanya kayak toko ikan hias. Rani tidak menggantung apa-apa dan malah berhasil.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Terus Ibu goreng ikan lagi, tudung sajinya entah ke mana. Jadi," -> kalimat 0 (waktu negatif: Budi mengangkat plastik ke gantungan).

## Naskah (`script.json`, 126 kata, 60,0 dtk)
0. Budi ngegantung plastik isi air, lalatnya malah ngumpul di situ.
1. Padahal katanya, lalat takut lihat kilaunya.
2. Mungkin kurang banyak. Satu ditambah jadi lima. Lalatnya juga nambah.
3. Mungkin kurang kinclong. Dimasukin uang koin. Lalatnya malah ngaca.
4. Sekarang meja makannya kayak toko ikan hias, dan ikan gorengnya dikerubutin.
5. Rani geleng-geleng. Dia nggak ngegantung apa-apa.
6. Cuma nutup ikannya pakai tudung saji, terus ngiket kantong sampah.
7. 5 menit kemudian, lalatnya bubar satu-satu.
8. Jadi begini. Lalat itu datang karena nyium bau, bukan karena lihat-lihat.
9. Selama baunya masih ada, mau digantungin apa pun, dia tetap datang.
10. Kayak warung dipasangin lampu hias. Orang lapar nggak bakal takut, malah betah.
11. Jadi yang diurus baunya, bukan lalatnya. Makanan ditutup, sampah dibuang.
12. Besoknya mejanya sepi. Terus Ibu goreng ikan lagi, tudung sajinya entah ke mana. Jadi,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): semua kata ditulis apa adanya, tanpa singkatan.

## Judul
1. Plastik Isi Air Digantung, Lalatnya Kabur? #shorts  (rekomendasi)
2. Plastik Isi Air Beneran Ngusir Lalat? #shorts
3. Udah Digantung Lima, Kok Lalatnya Makin Banyak? #shorts

## Produksi versi 3D (23/24-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 2.256 kredit untuk lima episode 2-4 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 43 bunyi, 7,1 per 10 dtk (puncak 10), tutup 0%, p95 -14,3 dB.
- Aset: `web/lalat3d.js` (`lalat3` satu fungsi terbang/hinggap/ngaca, `kerumun3`, `plastikAir3` + koin, `kilauS`, `gantung3`, `ikan3`/`piringIkan3`, `tudung3`, `kantong3`, `aromaS` + `jalurBau` jejak bau, `warungL`, `turis3`, `buntelan3`), `dapur3d`, `tong3d`.
- Gambar: 38 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: gantung plastik, lalat ngumpul (0), "takut lihat kilaunya" (1), satu jadi lima, lalat nambah (2), koin, lalat ngaca (3), toko ikan hias, ikan dikerubutin (4), Rani geleng (5), tudung saji, ngiket kantong sampah (6), lalat bubar (7), datang karena bau (8), digantungin apa pun tetap datang (9), warung pakai lampu hias (10), urus baunya (11), meja sepi, tudung saji hilang (12) + loop.
- Render: `build.ps1 -Dir episodes/plastik-lalat`; sampul `node thumb.js`.

# Naskah: Mi instan direbus tiga kali, biar lilinnya hilang (SUDAH DIRENDER 12-12-2026, 65,7 dtk, 20 shot)

Mengikuti **resep v8**. Kelompok: kebiasaan yang hampir semua penonton lakukan sendiri (pola Pisang/AC).
"Penonton yang menonton ini juga mengalami/melakukan: membuang air rebusan pertama mi instan karena katanya ada lilinnya."

Saringan v8: Q1 ya (mi instan ada di semua rumah, anak SMP masak sendiri) · Q2 ya ("air pertama harus dibuang, ada lilinnya") · Q3 sedang-kuat (air keruh mengilap dikasih sumbu, disulut) · Q4 ya (mi jadi lembek dan hambar, buang gas dan air) · Q5 ya (air mi dijadikan lilin).

Bentuk cerita ketiga puluh "bukti yang dibikin sendiri": Budi mau membuktikan ada lilin dengan membuat lilin dari air rebusan; uji banding dua gelas (lilin ulang tahun Rani beku dan nyala, air mi Budi tetap cair).
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Loop: "Malamnya, Budi lapar lagi. Tapi dia masih curiga, jadi" -> kalimat 0.

## Naskah (`script.json`, 141 kata, perkiraan ±61 dtk)
0. Mi instan Budi direbus tiga kali, biar lilinnya hilang.
1. Soalnya air rebusannya keruh, kuning, mengilap. "Tuh, lilinnya!"
2. Rani nyicip mi-nya. Lembek, hambar, kayak makan benang.
3. Budi nggak peduli. Air rebusannya dia tuang ke gelas, dikasih sumbu, mau dibikin lilin beneran.
4. Rani ikut-ikutan. Dia lelehin lilin ulang tahun di gelas sebelahnya.
5. Besok paginya, lilin Rani udah beku, keras, dan begitu disulut, nyala.
6. Punya Budi? Masih cair. Disulut sepuluh kali, cuma bunyi: cesss.
7. Ibu ketawa: "Itu bukan lilin, Bud. Itu minyak sama tepung."
8. Jadi begini. Sebelum dibungkus, mi instan itu digoreng dulu sampai kering. Makanya awet dan cepat matang.
9. Begitu direbus, sisa minyaknya ngambang, tepungnya larut. Jadilah air yang keruh dan mengilap.
10. Kayak kuah bakso. Ada minyak ngambang di atasnya, tapi nggak ada yang nuduh baksonya dililin.
11. Jadi cukup rebus sekali, mi-nya tetap kenyal.
12. Malamnya, Budi lapar lagi. Tapi dia masih curiga, jadi
    (loop ke kalimat 0)

## Judul
1. Air Rebusan Mi Instan Ada Lilinnya? #shorts  (rekomendasi)
2. Mi Instan Harus Direbus Dua Kali? #shorts
3. Air Pertama Mi Instan Wajib Dibuang? #shorts

## Rencana aset awal
Dapur (env_telur/env_garam: kompor + `drawPanciAir`). Baru: mangkok mi + mi terangkat garpu, gelas berisi air keruh + lapisan minyak, sumbu + korek, lilin ulang tahun, dunia mikro helai mi digoreng lalu direbus, mangkok bakso.

## Catatan produksi
Tanpa menyebut atau menggambar merek. Tidak membahas sehat/tidak sehat. Suara: tulis "mi" biasa; caption "mi-nya".

## Produksi (12-12-2026)
- Disetujui pemilik 12-12 ("Oke, lanjut semua"). Terjadwal di Studio (13-12): Senin 14-12-2026, 05.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 518 kredit, 72,3 dtk mentah. Timing kata 141/141 cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22 --target 66`, lalu `build.ps1 -Dir episodes/mi-lilin`.
- Aset: `web/env_mi.js` (mangkok dan mi terangkat sumpit, gelas air rebusan + sumbu, gelas lilin ulang tahun, mi digoreng lalu dibungkus, dunia mikro minyak mengambang + tepung larut, mangkok bakso).
- 20 shot di `web/shots.js` memakai `shots_base.js` (pembantu bersama), efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

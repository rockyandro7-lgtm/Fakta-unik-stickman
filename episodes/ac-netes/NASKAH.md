# Naskah: [VERSI 3D] AC netes air, freonnya habis? (25-12-2026, episode 3D ke-31)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak) + **irama gambar v9**. Kelompok: alat listrik rumah (AC 16 derajat 1,56 juta views).
Nomor 9 usulan Januari 2027 (`topik_bank.md`). Pemilik 25-12: "gas lagi deh 10 video berikutnya" (mencabut penahanan sampai data 28-12).
"Penonton yang menonton ini juga melakukan/mengalami: pernah lihat AC netes air ke kamar lalu bilang "freonnya habis"."

Saringan v8: Q1 ya (AC rumah, kos, kantor) · Q2 ya ("netes = freon habis") · Q3 ya (air netes ke jidat Budi) · Q4 ya (keluar duit freon padahal bukan itu) · Q5 ya (kasur jadi perahu, lendir segede belut).

Bentuk cerita ke-76 "tukang tadah": air ditadahin mangkok, ember, sampai kasurnya jadi perahu; tukangnya tidak bawa freon, cuma menyedot selang.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Budi lupa nyuci filter 6 bulan. Makanya," -> kalimat 0 (waktu negatif: tetes pertama jatuh).

## Naskah (`script.json`, 142 kata, 66,5 dtk)
0. AC Budi netes terus, pas banget di jidatnya.
1. Kata Rani: "Freonnya habis tuh. Siap-siap keluar duit."
2. Budi sayang duitnya, jadi ditadahin pakai mangkok. Sejam, penuh.
3. Ganti ember, penuh juga. Paginya, kasurnya udah kayak perahu.
4. Akhirnya panggil tukang. Dia nggak bawa freon, cuma nyedot selang di luar. Slurp!
5. Keluar lendir segede belut. Netesnya langsung berhenti.
6. Loh, freonnya masih penuh. Terus airnya dari mana?
7. Jadi begini. AC itu nyedot udara kamar, terus didinginin. Uap airnya nempel di dalam, jadi air.
8. Kayak gelas es teh yang keringetan. Bedanya, ini keringetannya semalaman.
9. Airnya harusnya keluar lewat selang. Selangnya mampet debu sama lendir, ya tumpahnya ke kamar.
10. Filter kotor juga bisa bikin netes. Dalamnya jadi beku, terus esnya mencair.
11. Jadi cuci filternya dulu, cek selangnya. Kalau masih netes, baru panggil tukang, siapa tahu memang freonnya.
12. Sekarang kamarnya kering. Saking enaknya, Budi lupa nyuci filter 6 bulan. Makanya,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "AC" ditulis `Asé` (aturan pemilik 3-12), caption tetap `AC`; angka ditulis sebagai kata.

## Judul
1. AC Netes Air, Freonnya Habis? #shorts  (rekomendasi)
2. AC Netes Terus, Harus Isi Freon? #shorts
3. Kenapa AC Netes Air ke Dalam Kamar? #shorts

## Produksi versi 3D (25-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; 4.669 kredit untuk sepuluh episode 4-9 Januari). Timing kata dari alignment hasil generate.
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 45 bunyi, tutup 0% (`cek_sfx.py`).
- Aset: `web/acnetes3d.js` (`ac3` berwajah, `kamarAC`, `tesT`, `ciprat`, `mangkokP`, `duit3`, `dompetB`, `lendir3` + `belut`, `luarRumah`, `tabungFreon`, `filter3`, `gelasTehA`, `isiAC` + `irisanAC`), tukang `TUKANG3`, dan `web/adegan3d.js` (pembantu bersama).
- Gambar: 42 potongan, dicek dengan `cek_irama.js` dan `cek_tepi.js`. Isi per kalimat: netes ke jidat (0), "freonnya habis" (1), ditadahin mangkok (2), ember, kasur jadi perahu (3), tukang nyedot selang (4), lendir segede belut (5), airnya dari mana? (6), uap kamar nempel di dalam AC (7), gelas es teh (8), selang mampet, tumpah (9), filter kotor, beku, mencair (10), urutan cek (11), lupa 6 bulan (12) + loop.
- Render: `build.ps1 -Dir episodes/ac-netes`; sampul `node thumb.js`.

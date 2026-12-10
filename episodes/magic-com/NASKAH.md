# Naskah: Magic com dicolok seharian biar nasi tetap anget (dibuat 10-12-2026)

Mengikuti **STANDAR NASKAH UTAMA (9-12)**: kebiasaan yang hampir semua penonton lakukan sendiri (magic com dibiarkan di mode WARM dari pagi
sampai malam), ternyata salah, ada kerugian nyata (nasi kuning-keras, listrik), dibuktikan lewat **uji banding**: nasi Budi vs nasi Ibu dari beras
murah yang sama, lalu meteran listrik "MASAK vs NGANGETIN". Tokoh inti saja (Budi, Rani, Ibu), tanpa tenggat buatan, tanpa taruhan.
"Penonton yang menonton ini juga melakukan: membiarkan magic com nyala seharian." (hampir semua rumah di Indonesia).

Bentuk cerita: "tersangka salah (beras murah) + uji alat ukur". Pembalikan sebelum penjelasan: listrik ngangetin ngalahin listrik masak.
Penjelasan "Jadi begini" 3 kalimat (bukan istirahat, tetap dipanasin; air nguap, kering, berubah warna) + satu perbandingan (sayur diangetin dari pagi).
Loop: kalimat terakhir "Soalnya dia masih ingat, waktu" -> kalimat 0 "Magic com Budi nyala dari subuh...".

## Naskah (`script.json`, 153 kata, 67,2 dtk)
0. Magic com Budi nyala dari subuh, biar nasinya anget terus. Malamnya, nasinya kuning, keras, disendok bunyi kletak.
1. Budi langsung nyalahin berasnya: "Ini pasti beras murah!"
2. Besoknya dia beli beras paling mahal. Malamnya? Kuning lagi.
3. Padahal nasi Ibu, dari beras murah yang sama, malamnya masih putih dan pulen.
4. Bedanya, begitu matang, magic com Ibu langsung dicabut. Nasinya masuk kulkas, malamnya dikukus.
5. Budi ketawa: "Dicabut? Mode anget itu listriknya kecil, Bu!"
6. Rani nyolokin alat pengukur listrik di magic com Budi.
7. Pas masak, angkanya naik cepat, setengah jam, terus berhenti.
8. Pas mode anget, naiknya pelan, tapi nggak pernah berhenti.
9. Malamnya, listrik buat ngangetin udah ngalahin listrik buat masaknya.
10. Jadi begini. Mode anget itu bukan istirahat. Nasinya tetap dipanasin, pelan-pelan, seharian.
11. Airnya nguap sedikit demi sedikit, nasinya kering, lama-lama berubah warna.
12. Kayak sayur yang diangetin terus dari pagi: nggak basi, tapi malamnya udah beda rasa.
13. Sekarang Budi nyabut magic com-nya tiap pagi. Soalnya dia masih ingat, waktu
    (loop ke kalimat 0)

## Shot (20)
0a hook (subuh gelap: Budi menguap, menekan tuas KLIK, lampu COOK, time-lapse jam 5 -> 19, lampu WARM) · 0b tutup dibuka malam hari ·
0c tampak atas: nasi kuning berkerak, centong KLETAK · 1 Budi menunjuk karung BERAS MURAH · 2a karung PREMIUM berkilau · 2b malamnya kuning lagi ·
3 piring Budi kuning vs piring Ibu putih mengepul, karung murah di tengah · 4a Ibu mencabut colokan begitu matang (TING, CABUT) ·
4b kotak nasi masuk kulkas berwajah · 4c malam: dandang dikukus · 5 Budi ketawa (HAHAHA) "LISTRIKNYA KECIL!" ·
6 Rani memasang alat ukur listrik (KLIK) · 7 meteran 350 W naik cepat sampai 0,11 kWh lalu berhenti (batang MASAK) ·
8 mode hangat 15 W naik pelan, jam berputar (batang NGANGETIN) · 9 malam: NGANGETIN melewati MASAK, Budi kaget ·
10a magic com tidur (z z) -> "BUKAN ISTIRAHAT" (berkeringat) · 10b potongan magic com: pemanas menyala, uap air, jam seharian ·
11 dunia mikro: butir nasi kehilangan titik air, keriput, menguning · 12 sayur diangetin dari pagi sampai malam, Budi mencicip (meringis) ·
13a pagi: Budi mencabut colokan "TIAP PAGI" · 13b loop: hook dengan waktu negatif.

## Aset
`web/env_magic.js` (palet `MCP`, tata letak `MCL`): `nasiCol`, `drawPanciNasi` (isi magic com tampak atas, kerak/retak), `drawCentong`, `drawKarung`
(MURAH/PREMIUM, kilau), `drawPiringNasi`, `drawMeterColok` (kWh + watt), `drawBarListrik` (MASAK vs NGANGETIN), `drawPotongMagic` (potongan + pemanas),
dunia mikro `butirBG` + `drawButir` + `drawUapAir`, `drawPanciSayur`. Dipakai ulang: `dapurBack`/`dapurMeja`/`drawRiceCooker`/`drawPowerStrip`/`drawPlug`/`drawCord`
(env_listrik), `drawFridge`/`drawBox`/`drawPot` (env_home), `drawDandang`/`drawStove` (env_kerupuk), `RANI` (env_nasi).
Di `shots.js`: `dapur()` (dua magic com + colokan, meteran, kulkas), `jendelaMalam`, `lampGlow`, `nasiMC`, `jamInset`.

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, 79,4 dtk mentah. Alignment generate tidak kembali, jadi Scribe ("magicom" dipecah jadi "Magic" + "com").
`tighten.py audio/vo_raw.mp3 --keep .22 --target 66.6` (atempo 1,078). `audio/vo.wav` tidak di-commit: buat ulang dengan perintah itu sebelum `build.ps1`.

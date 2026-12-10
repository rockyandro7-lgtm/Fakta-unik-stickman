# Naskah: Motor harus dipanasin lama tiap pagi? (dibuat 10-12-2026)

Mengikuti **STANDAR NASKAH UTAMA (9-12)**: kebiasaan yang hampir semua pemotor lakukan sendiri (memanaskan motor lama tiap pagi), ternyata salah,
ada kerugian nyata (bensin terbuang, waktu), dibuktikan lewat **uji banding berdampingan**: dua motor, bensin eceran sebotol sama persis,
Budi 15 menit di tempat vs Rani semenit lalu jalan pelan. Tokoh inti saja (Budi, Rani), tanpa tenggat buatan, tanpa taruhan.
"Penonton yang menonton ini juga melakukan: memanaskan motor tiap pagi sebelum berangkat." (hampir semua rumah tangga bermotor di Indonesia).

Bentuk cerita: "ramalan sombong yang berbalik" (Budi meramal mesin Rani rewel seminggu lagi; yang mogok justru motor Budi).
Pembalikan sebelum penjelasan: Budi menempelkan kuping ke mesin Rani, halus. Penjelasan Rani 3 kalimat (injeksi + sensor, semenit cukup,
mesin cepat hangat kalau dibawa jalan pelan) + satu perbandingan (pemanasan olahraga = gerak pelan, bukan duduk diam).
Loop: kalimat terakhir "Besok paginya," -> kalimat 0 "Rani udah jalan dari tadi, motor Budi masih dipanasin di garasi."

## Naskah (`script.json`, 137 kata, ±62,2 dtk)
0. Rani udah jalan dari tadi, motor Budi masih dipanasin di garasi.
1. Budi: "Motor itu kayak orang, harus pemanasan dulu, 15 menit!"
2. Rani cuma nyalain semenit, terus langsung jalan pelan.
3. Budi yakin: "Seminggu lagi, mesinmu pasti rewel."
4. Senin, dua motor diisi bensin eceran sebotol, sama persis.
5. Tiap pagi, motor Budi brum-brum di tempat, sementara Budi sarapan.
6. Kamis, motor Budi mogok di tengah jalan. Bensinnya habis duluan.
7. Motor Rani lewat, mesinnya masih halus.
8. Budi nempelin kuping ke mesin Rani. Nggak ada suara aneh sama sekali.
9. Kata Rani, motor sekarang pakai injeksi. Ada sensor yang tahu mesin masih dingin, terus ngatur bensinnya sendiri.
10. Semenit udah cukup. Sisanya, mesin lebih cepat anget kalau dibawa jalan pelan, daripada didiemin.
11. Lagian, pemanasan itu gerak pelan, bukan duduk diam 15 menit.
12. Budi akhirnya dorong motor ke warung bensin. Tapi kebiasaan susah hilang. Besok paginya,
    (loop ke kalimat 0)

## Shot (17)
0 hook (garasi pagi: motor Budi berasap, Budi duduk menunggu, Rani melaju keluar pagar) · 1 Budi pidato "15 MENIT!" (stopwatch) ·
2 Rani nyalain semenit lalu jalan pelan · 3 Budi meramal "REWEL" · 4 warung bensin eceran: dua botol sama, dua jarum bensin penuh ·
5 time-lapse SELASA/RABU/KAMIS: motor Budi brum-brum, Budi sarapan di bangku, jarum bensin turun · 6 jalan: motor Budi tersendat, mogok, jarum E ·
7 motor Rani lewat halus · 8 Budi menempelkan kuping ke mesin Rani (gelombang suara rata) · 9a Rani menjelaskan injeksi ·
9b diagram mesin: silinder, injektor, sensor suhu, ECU berwajah mengatur semprotan · 10a stopwatch semenit · 10b layar terbelah:
didiamkan vs dijalankan pelan, termometer mesin naik lebih cepat di jalan · 11 analogi pemanasan olahraga (gerak pelan vs duduk diam 15 menit) ·
12a Budi mendorong motor ke warung bensin · 12b kebiasaan susah hilang · 12c loop: hook dengan waktu negatif.

## Aset
`web/env_motor.js` (palet `MTP`, tata letak `MTL`): `garasiBG` (garasi + halaman + pagar + kalender hari), `drawMotorM` (skuter berwajah opsional,
asap knalpot, tersendat), `hatHelmM`, `drawBotolBensin`, `drawRakBensin`, `drawFuelGauge`, `drawStopwatch`, `drawTermoMesin`, `drawMesinDiagram`
(silinder, injektor, sensor, ECU berwajah), `drawKalenderHari`, `drawGelombangSuara`, `drawBangku`. Dipakai ulang: `jalanBG`/`papanBG` (env_ac), `RANI` (env_nasi).
Di `shots.js`: `tokoh`, `rider` (pengendara duduk: `seatY = ground - 212*MS`, kaki `sitL`), `motB`/`motR`, `inset`/`gaugeIn`/`swIn`, `speedLines`, `reachLean`.
Jebakan: `drawPiringNasi` hanya ada di folder magic-com (piring di shot 5 digambar langsung). Inset (jarum bensin, kalender, stopwatch) ditaruh di bawah (y ±1620-1640) supaya tidak menutupi wajah.

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, 68,1 dtk mentah, timing kata dari Scribe.
`tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py scribe_raw.json merge.json` -> `snaponset.py scribe_words.json` -> `align_scribe.py scribe_words.json`.
`audio/vo.wav` tidak di-commit: buat ulang dengan `tighten.py audio/vo_raw.mp3 --keep .22` sebelum `build.ps1`.

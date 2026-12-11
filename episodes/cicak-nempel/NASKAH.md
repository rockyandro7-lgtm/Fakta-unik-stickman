# Naskah: Cicak jalan terbalik di langit-langit, kok nggak jatuh (dibuat 11-12-2026)

Mengikuti **resep v8**: hewan kecil di rumah (Ekor cicak 27-11 termasuk evergreen channel). Dipilih pemilik dari usulan 11-12.
"Penonton yang menonton ini juga mengalami: melihat cicak di langit-langit tiap malam." (hampir semua rumah di Indonesia).
Keyakinan umum (dua tebakan): kakinya berlem (Budi) atau menyedot seperti gantungan kamar mandi (Rani). Keduanya diuji dan gagal.

Bentuk cerita kedua puluh tujuh "dua teori, dua-duanya salah": kaca pembesar (nggak ada lem), gantungan sedot jatuh dua kali sementara cicak lewat di atasnya.
Ibu: "Rahasianya di bulu." Penjelasan 4 kalimat (bulu halus bercabang, jutaan ujung, lepas dengan digulung) + perbandingan selotip ditarik lurus vs dikelupas.
Tanpa taruhan, tanpa tenggat. Loop: "Sementara di atas kepalanya," -> kalimat 0 "Cicak ini lari terbalik di langit-langit...".

## Naskah (`script.json`, 147 kata, 65,9 dtk)
0. Cicak ini lari terbalik di langit-langit, dan nggak pernah jatuh.
1. Budi yakin: "Kakinya pasti ada lemnya."
2. Rani nyela: "Ngaco. Kakinya nyedot, kayak gantungan di kamar mandi."
3. Budi ngintip jejak cicak di kaca jendela pakai kaca pembesar. Bersih. Nggak ada lem sama sekali.
4. Rani nempelin gantungan sedot ke tembok. Jatuh. Ditekan lebih keras, jatuh lagi.
5. Cicaknya? Jalan santai di tembok yang sama, lewat di atas gantungan Rani.
6. Ibu ketawa: "Dua-duanya salah. Rahasianya di bulu."
7. Jadi begini. Telapak cicak penuh bulu yang jauh lebih halus dari rambut, dan ujung tiap bulunya bercabang lagi.
8. Tiap ujung cuma nempel sedikit banget, tapi jumlahnya jutaan. Digabung, kuatnya jauh lebih dari berat badannya.
9. Terus kok bisa lari? Jarinya nggak ditarik lurus, tapi digulung dari ujung, kayak ngelepas selotip.
10. Selotip ditarik lurus susah lepas. Dikelupas dari ujung, gampang.
11. Malamnya, Budi nyoba manjat tembok pakai sendal dikasih lem. Tiga kali jatuh. Sementara di atas kepalanya,
    (loop ke kalimat 0)

## Shot (17)
0 hook: cicak lari terbalik di plafon, Budi mendongak, siap menangkap, garis jatuh bayangan + "?" (TAP TAP TAP) · 1 gelembung Budi: telapak + lem ·
2 gelembung Rani: telapak bermangkuk sedot, Rani memegang gantungan (NGACO!) · 3a Budi + kaca pembesar di kaca jendela (portal ke lensa) ·
3b pandangan lensa: jejak kering, BERSIH, tube lem dicoret · 4 Rani menekan gantungan: JATUH!, NNGH!, JATUH LAGI! ·
5 cicak turun di tembok, lewat di atas gantungan (SANTAI...) · 6 Ibu masuk tertawa, lem + gantungan dicoret, BULU? ·
7a telapak dari balik kaca (lamela menyala, portal) · 7b mikro: bulu cicak vs batang rambut tebal · 7c satu bulu, ujungnya BERCABANG ·
8a ujung menempel menyala (NEMPEL DIKIT), kamera mundur jadi hutan bulu (JUTAAN!) · 8b batang BERAT BADAN vs DAYA NEMPEL ·
9a cicak lari di plafon (KOK BISA LARI?) · 9b jari ditarik lurus (silang) vs digulung dari ujung (centang) ·
10 Budi menarik selotip lurus, kardus ikut terangkat (SUSAH!), Rani mengelupas dari ujung (SREET) ·
11 malam: Budi manjat tembok pakai sendal berlem, jatuh 1, 2, 3 · 12 loop: hook dengan waktu negatif.

## Aset
`web/env_cicakn.js` (palet `CNP`, tata letak `CN`; `JL.win[1] = 820` supaya kaca jendela terjangkau): `drawPlafon` (plafon + list + neon),
`drawCicakS` (cicak tampak samping, `hang` = terbalik, jari menggulung saat melangkah), `drawGantungan`, `drawLem`, `tetesLem`, `drawTelapak`,
dunia mikro `mikroCicakBG` + `kacaMikro` + `drawSeta` (bulu bercabang, ujung menyala) + `drawRambut`, `drawJariS` (pull/peel), `drawKardus`, `drawSelotip`,
`drawSendal`, `drawBatang`, `tandaCN`, `silangCN`. Dipakai ulang: `drawCicakB`/`drawEkor`/`CKP` (env_cicak), `rumahBG`/`drawKacaPembesar` (env_jemur), `RANI` (env_nasi).
Jebakan nama global: `CK`, `CKP`, `drawCicakB`, `drawEkor` sudah dipakai env_cicak.

## Suara
ElevenLabs eleven_v4, voice Jonathan Wiratama, 73,1 dtk mentah (541 kredit). Timing dari alignment hasil generate (147/147 kata).
`tighten.py audio/vo_raw.mp3 --keep .22` (tanpa atempo, 65,3 dtk). `audio/vo.wav` tidak di-commit: buat ulang dengan perintah itu sebelum `build.ps1`.

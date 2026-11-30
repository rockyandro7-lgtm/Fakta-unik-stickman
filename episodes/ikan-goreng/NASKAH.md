# Naskah: Goreng ikan meletup (dirender 30-11-2026)

Bentuk cerita kelima belas: **"mata-mata dapur"**. Budi goreng ikan pakai helm motor karena minyaknya meletup kayak petasan. Rani bukannya nolong, malah ngerekam buat status. Dua solusi populer gagal (ganti minyak baru, kecilkan api) dan dua letupan mendarat di kaca helm. Misteri baru di detik 13-19: Ibu menggoreng di wajan yang sama, tanpa helm, minyaknya anteng. Budi curiga ada minyak rahasia lalu mengintip. Lelucon tiga: kucing ngintip ikannya, cicak ngintip nyamuknya, Budi ngintip masih pakai helm (tumpukan kepala di kusen pintu). Pembalikan: rahasia Ibu cuma tisu, padahal ikan Budi barusan dicuci tiga kali biar paling bersih. Jawaban: yang meletup itu air, bukan minyak; minyak jauh lebih panas dari air mendidih, tetes air langsung jadi uap, satu sendok air jadi uap segede galon dan melempar minyak ke mana-mana.
Tanpa taruhan (aturan variasi stakes 28-11). Penjelas: Ibu (Telur/Bawang goreng: Ibu, Pedas/Guntur: Rani).
119 kata, suara final 54,68 dtk (tanpa atempo, `tighten.py --keep 0.26`), video 55,3 dtk, 16 shot. Tanpa CTA; loop: "Besoknya ikan Budi udah kering, tapi buat jaga-jaga," = frame 0 (Budi pakai helm lagi, minyak meletup).
Jawaban inti keluar di dtk 36,4-39,8; sesudahnya hanya mekanisme jawaban yang sama (satu "kenapa" + satu analogi galon) dan loop, tanpa sub-topik baru.

## Naskah (`script.json`)
0. Budi goreng ikan pakai helm motor, soalnya minyaknya meletup kayak petasan.
1. Rani bukannya nolong, malah ngerekam buat status.
2. Ganti minyak baru, tetap meletup. Api dikecilin, tetap meletup.
3. Anehnya, Ibu goreng ikan di wajan yang sama, tanpa helm, dan minyaknya anteng.
4. Budi curiga Ibu punya minyak rahasia.
5. Kucing ngintip ikannya, cicak ngintip nyamuknya, Budi ngintip masih pakai helm.
6. Ternyata Ibu cuma ngelap ikannya pakai tisu sampai kering.
7. Padahal ikan Budi barusan dicuci tiga kali, biar paling bersih.
8. Kata Ibu, "Yang meletup itu bukan minyaknya, tapi airnya."
9. Minyaknya jauh lebih panas dari air mendidih, jadi airnya langsung jadi uap.
10. Satu sendok air bisa jadi uap segede galon, dan uapnya melempar minyak ke mana-mana.
11. Besoknya ikan Budi udah kering, tapi buat jaga-jaga,
    (loop ke kalimat 0)

## Shot (16)
0 hook (Budi + helm + sutil bergagang sapu, letupan PLETAK/DOR) · 1 Rani close-up merekam (layar HP: REC, bar STATUS) · 2a minyak BARU dituang, DOR, TENG di kaca helm · 2b kenop KLIK api kecil, DOR, TENG kedua · 3 (dissolve) Ibu tanpa helm, minyak anteng "sss" · 4 Budi close-up curiga + gelembung pikiran minyak RAHASIA · 5 pintu: kucing, cicak + nyamuk, Budi berhelm menumpuk di kusen · 6 Ibu ngelap ikan pakai tisu, ceklis KERING · 7 (dissolve) Budi mencelup ikan 3x di baskom, PALING BERSIH tapi menetes · 8 Ibu close-up: botol minyak ceklis, tetes air "TERSANGKA" · 9 (match ke dalam tetes) dunia mikro: termometer 160°+ vs 100°, tetes tenggelam lalu jadi uap · 10a 1 sendok air -> uap memenuhi galon · 10b uap naik, DUARR, tetes minyak terlempar, PLOK di layar · 11a (dissolve) besoknya Budi ngelap ikan kering, helm di meja · 11b Budi memakai helm lagi, KLAK · 12 loop ke hook (waktu negatif).

## Aset baru (`web/env_ikan.js`, palet `IKP`, tata letak `IKL`)
`hatHelm` (helm motor full face sebagai topi kustom `drawStick`, opsi `visor` 0..1, wajah tetap terlihat di balik kaca), `drawIkan` (satu fungsi: mentah basah -> dilap kering -> digoreng; opsi `wet`, `drip`, `fry`, `dryShine`, `face`), `drawSutilPanjang` (gagang disambung gagang sapu + lakban) + `sutilEnd`, `drawBotolGoreng` (label BARU/RAHASIA) + `botolMulut`, `drawTisu`, `drawKotakTisu`, `letupan` + `letupWajan` (letupan minyak kartun), `drawHPRekam` (ponsel merekam + bar status), `pintuIntipBG`/`pintuIntipFG` (pintu dapur untuk adegan mengintip), dunia mikro `mikroMinyakBG` + `drawTermoMinyak`, `drawSendokAir`, `drawBaskomAir`, `drawPiringIkan`.
Di `shots.js`: `visorSplat` (bercak minyak di kaca helm), `drawHelmProp` (helm yang dilepas), `reachL` (IK tangan untuk badan condong), `popsRange` (letupan berkala deterministik; `audio.py` memakai port xorshift yang sama supaya bunyi jatuh di frame yang sama).
Dipakai ulang: dapur `dapurBack`/`dapurMeja` (env_listrik), `drawStove`/`drawWok`/`drawSteamBall`/`pushArrow`/`sfxText` (env_kerupuk), `drawKucing`/`drawCicakB` (env_cicak), `drawNyamuk` (env_nyamuk), `drawGalon` (env_jemur), `RANI` (env_nasi).
Jebakan nama: `drawSutil` dan `drawBotolMinyak` sudah ada di `env_nasi.js`; `CK` sudah dipakai `env_cicak.js` (helper kamera di shots.js = `CKS`).

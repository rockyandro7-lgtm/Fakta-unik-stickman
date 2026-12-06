# Naskah: Kipas angin di kamar kosong (dibuat 6-12-2026)

Bentuk cerita kedua puluh: **"menabung dingin"** (tanpa taruhan, tanpa lelucon sisipan). Budi menyalakan kipas di kamar kosong dari jam 3 supaya malamnya kamar sudah adem.
Rani: "Emang dingin bisa ditabung?" (gelembung celengan DINGIN). Taruhan dtk 9-15 = tamu: kamar itu untuk Nenek, baru datang dari kampung dan paling tidak tahan gerah (tokoh baru **Nenek**).
Eskalasi dengan penanda jam: jam 5 jendela ditutup ("biar dinginnya nggak kabur"), jam 7 kipas kedua. Jam 9 Nenek masuk: gerah, termometer tetap 31 (jam 3: 31, jam 9: 31).
Pembalikan: Nenek tidak marah, mengeluarkan kipas bambu, mengipasi mukanya sendiri, langsung adem; Budi: "Kipas Budi dua, kok kalah sama kipas tangan?"
Penjelasan (Nenek): angin kipas tidak dingin (termometer kecil terbawa angin tetap 31), dunia mikro kulit: keringat berwajah ditiup angin, menguap jadi uap yang membawa bola panas pergi, kulit adem.
Kamar kosong tidak punya keringat (kursi kosong, udara panas tetap jingga), kipas cuma muter dan mesinnya menambah panas sedikit. Analogi: tidak ada orang yang mengipasi kursi kosong pakai kipas tangan.
Loop: "Besoknya, nggak kapok," -> hook diputar dengan waktu negatif (Budi masuk dari pintu, menekan tombol 3; frame terakhir = frame 0).
Jawaban inti di dtk 39-42 ("angin kipas itu nggak dingin"), penjelasan + analogi sampai 58,1, loop 2,4 dtk.

## Naskah (`script.json`, 140 kata, suara final 59,88 dtk, video 60,5 dtk)
0. Budi nyalain kipas di kamar kosong ini dari jam tiga, biar pas tidur nanti kamarnya udah adem.
1. Rani bingung: "Emang dingin bisa ditabung?"
2. Soalnya malam ini kamar itu buat Nenek, yang baru datang dari kampung dan paling nggak tahan gerah.
3. Jam lima, Budi tutup jendela, biar dinginnya nggak kabur.
4. Jam tujuh, Budi tambah satu kipas lagi.
5. Jam sembilan, Nenek masuk kamar. Gerah. Termometernya tetap 31 derajat.
6. Nenek nggak marah. Beliau ngeluarin kipas bambu, ngipasin mukanya sendiri, dan langsung adem.
7. Budi protes: "Kipas Budi dua, kok kalah sama kipas tangan?"
8. Kata Nenek, angin kipas itu nggak dingin. Dia cuma bikin keringat di kulit cepat nguap.
9. Keringat yang nguap itulah yang bawa panas pergi dari badan.
10. Kamar kosong nggak punya keringat. Kipasnya cuma muter, malah mesinnya nambah panas sedikit.
11. Makanya nggak ada orang ngipasin kursi kosong pakai kipas tangan.
12. Besoknya, nggak kapok,
    (loop ke kalimat 0)

## Shot (17)
0 hook (kamar siang terik, Budi menekan tombol 3 kipas berwajah, KLIK, kipas bangun dan meniup ke arah kursi kosong; tarik mundur KAMAR KOSONG, naik ke jam dinding DARI JAM 3, Budi bangga BIAR NANTI ADEM) ·
1 Rani di pintu, gelembung celengan DINGIN + kepingan salju masuk, tanda tanya · 2a Budi menggantung papan KAMAR NENEK di atas kasur · 2b (dissolve) jalan kampung terik, Nenek berjalan membawa tas anyaman, berkeringat, NGGAK TAHAN GERAH ·
3 (dissolve) jam berputar ke 5, langit jingga, Budi menutup jendela (BRAK!), mengetuk kaca JANGAN KABUR! · 4 (dissolve) jam 7 senja, Budi menggotong kipas kedua dari pintu, menyalakannya: KIPAS KE-2! ·
5a (dissolve) jam 9 malam, lampu menyala, Nenek masuk, layu GERAH! · 5b termometer close-up JAM 3: 31° / JAM 9: 31°, TETAP 31° · 6 Nenek close-up: tidak marah, kipas bambu keluar dari tas, kipas-kipas, ADEM! (cahaya biru) ·
7 Budi protes di antara dua kipas: 2 KIPAS LISTRIK vs 1 KIPAS TANGAN, KOK KALAH? · 8a Nenek mulai menjelaskan · 8b angin kipas membawa termometer kecil 31°, salju dicoret: NGGAK DINGIN ·
8c-9 (dissolve) dunia mikro kulit: tetes keringat berwajah + bola panas, angin bertiup, tetes menguap jadi uap, uap membawa bola panas pergi, KULIT ADEM · 10a (dissolve) kamar malam: kursi kosong ditiup, udara panas tetap jingga, tetes keringat dicoret: NGGAK ADA KERINGAT ·
10b kipas close-up: CUMA MUTER (WUNG WUNG), motor membara, MESIN = PANAS · 11 kipas listrik mati, Nenek mengipasi kursi kosong dengan kipas bambu, X + tanda tanya, lalu kembali ke mukanya: KIPAS = BUAT ORANG ·
12 (dissolve) BESOKNYA...: Budi masuk lagi dari pintu, berjalan ke kipas, menekan tombol = frame 0.

## Aset baru (`web/env_kipas.js`, palet `KPP`, tata letak `KL`)
`kamarKipas` (kamar Nenek datar: jendela dengan langit mengikuti `jam` 15-21 + daun jendela `shut`, jam dinding, pintu kanan + lorong, papan `plaque` KAMAR NENEK, lampu plafon malam, kasur, kursi, hawa panas `heat`), `jendelaKipas`, `pintuKipas`, `drawKursi`,
`drawKipasB` (kipas angin berdiri berwajah: `spd` 0-3, `dir` hadap kiri/kanan, kotak tombol 1-2-3 di tiang `btn`/`press`, motor membara `heat`, angin), `kipasHead`, `drawPanasK`, `drawKipasTangan` (kipas anyaman bambu),
`hatNenek` + `NENEK` (rambut putih bersanggul + kacamata, kebaya cokelat bergaris), `drawTasNenek`, `drawCelengan` (celengan babi + label + salju masuk), `drawSalju`, `drawBolaPanas` (bola panas berwajah), `udaraPanas` (partikel udara panas yang tetap jingga), `kampungBG` (jalan kampung + sawah + kelapa).
Dipakai ulang: `drawKasur`/`drawTermoRuang` (env_ac), `drawWallClock` (env_listrik), `RANI` (env_nasi), `kulitBG` (env_nyamuk), `drawTitikAir`/`drawUap` (env_esteh), `drawWind` (env_health), `mixC`/`sfxText` (env_kerupuk), `drawX`/`qmark`/`popText` (env_home).
Di `shots.js`: `kamar()` (set bersama: latar + termometer + dua kipas + tokoh), `hookScene` (dipakai shot 0 dan loop, waktu negatif = Budi berjalan masuk), `walkPose`, `nenekKipas`/`kipasNenek`, `fansMax`, `DROP` (tetes keringat dunia mikro).

## Catatan teknis
- Timing kata dari alignment hasil generate ElevenLabs (tanpa Scribe); `merge.json` menggabungkan "tiga puluh satu" -> "31". 140/140 kata cocok setelah `tighten.py --keep .26` -> `mapwords.py` -> `snaponset.py`.
- Kipas menghadap KIRI (ke kursi kosong di bawah jendela). Nenek selalu di kanan (dekat pintu/kasur) supaya tidak kena angin kipas listrik; di analogi kursi kosong kipas listrik dimatikan.
- Loop: shot terakhir `hookScene(t - ENDT + 1/30)` sehingga frame terakhir = frame 0 (Budi menekan tombol, kipas belum berputar).
- `audio/vo.wav` tidak di-commit: buat ulang dengan `python ../../fakta-unik/tools/sync/tighten.py audio/vo_raw.mp3 --keep .26` dari folder episode sebelum `build.ps1`.
- Render ulang di Windows: `powershell -ExecutionPolicy Bypass -File fakta-unik/engine/tools/win/build.ps1 -Dir episodes/kipas`; thumbnail `node thumb.js`.

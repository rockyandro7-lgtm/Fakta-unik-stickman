# Naskah: Ular lewat santai di atas garam (SUDAH DIRENDER 14-12-2026, 64,2 dtk, 24 shot)

Mengikuti **resep v8**. Kelompok: hewan di rumah, pas musim hujan (November-Desember musim telur ular menetas).
"Penonton yang menonton ini juga mengalami/melakukan: percaya ular takut garam, atau rumahnya pernah ditaburi garam waktu musim hujan."

Saringan v8: Q1 ya (takut ular masuk rumah, terutama musim hujan) · Q2 ya ("tabur garam biar ular nggak masuk") · Q3 ya (ular melenggang di atas garis garam) · Q4 ya (rasa aman palsu, ada cara yang benar) · Q5 ya (teras putih kayak salju, ularnya tetap lewat).

Bentuk cerita ketiga puluh tujuh "pagar yang makin tebal": garam sebungkus, sekilo, lima kilo, lalu hujan melarutkan semuanya; Ibu tidak pakai garam sama sekali (pola Semut: usaha naik level gagal, cara sederhana berhasil).
Tanpa taruhan, tanpa tenggat, tokoh inti saja (Budi, Rani, Ibu). Kalimat terakhir menyambung ke kalimat 0 (loop).

## Naskah (`script.json`, 142 kata, perkiraan ±61 dtk)
0. Ular ini malah lewat di atas garam yang ditabur Budi.
1. Budi bingung: "Lho, katanya ular takut garam?" Rani nyahut: "Kurang banyak kali!"
2. Malam kedua, garamnya sekilo, muterin rumah kayak pagar. Ularnya lewat lagi.
3. Malam ketiga, lima kilo. Terasnya putih semua, kayak habis turun salju.
4. Tengah malam, hujan. Garamnya larut, habis nggak bersisa.
5. Besoknya Ibu turun tangan, tapi nggak bawa garam sama sekali.
6. Tumpukan kardus dibuang, tempat sampah ditutup, celah di bawah pintu disumpal.
7. Malamnya ular itu datang lagi. Nyari jalan masuk, nggak ada, terus pergi.
8. Jadi begini. Yang nggak tahan garam itu bekicot, soalnya kulitnya basah.
9. Ular dibungkus sisik, rapat dan kering. Jalan di atas garam, rasanya kayak kamu jalan di pasir pakai sepatu.
10. Lagian dia bukan nyariin kamu. Dia ngikutin tikus, dan tikusnya ngikutin sampah.
11. Dua minggu aman. Sampai Budi numpuk kardus lagi di teras, terus naburin garam biar tenang. Malamnya,
    (loop ke kalimat 0)

## Judul
1. Tabur Garam Biar Ular Nggak Masuk Rumah? #shorts  (rekomendasi)
2. Ular Takut Garam? #shorts
3. Udah Ditabur Garam, Kok Ularnya Tetap Lewat? #shorts

## Set dan aset (rencana)
Teras malam (`terasBG` env_nyamuk / `terasKC` env_kucing) + hujan (env_jemur). Ada: tong sampah (env_nyamuk), tikus (env_tikus). Baru: `drawUlar` satu fungsi (melata, mengangkat kepala, lidah, bingung di depan pintu), garis/pagar garam tiga ketebalan + larut, bungkus garam, kardus, pintu dengan celah dan penyumpal, bekicot, dunia mikro sisik vs kulit basah, sepatu di pasir.

## Catatan produksi
Ular digambar lucu, bukan kobra, tidak ada adegan menangkap atau memukul ular. Deskripsi wajib: kalau ular sudah di dalam rumah, jangan ditangkap sendiri, jaga jarak dan hubungi damkar. Jebakan nama: cek `drawUlar`, `drawTikus` sudah dipakai atau belum.
Jadwal usulan Kamis 17-12-2026, 17.30 WIB.

## Produksi (14-12-2026)
- Disetujui pemilik 14-12 ("Oke, lanjut semua"; ejaan suara "Nomor 1 semua"). Terjadwal di Studio (14-12): Kamis 17-12-2026, 17.30 WIB.
- Suara: ElevenLabs eleven_v4, Jonathan Wiratama, 1 kali generate, 511 kredit, 70,6 dtk mentah. Timing kata dari alignment hasil generate, 100% cocok.
- `audio/vo.wav` tidak di-commit. Buat ulang: `tighten.py audio/vo_raw.mp3 --keep .22`, lalu `build.ps1 -Dir episodes/ular-garam`.
- Aset: `web/env_ular.js` (ular satu fungsi, garis dan lingkaran garam, teras malam/salju/hujan, kardus, tong sampah, tikus, bekicot, dunia mikro sisik dan kristal garam, pantai + sepatu).
- 24 shot di `web/shots.js` memakai `shots_base.js`, efek bunyi `audio.py` memakai `sfx_lib.py`, thumbnail `thumb.js` memakai `thumb_base.js`.
- Loop: shot terakhir memutar hook dengan waktu negatif, frame terakhir = frame 0.

# Naskah: [VERSI 3D] Ada petir, HP harus dimatiin? (23-12-2026, episode 3D keenam)

Mengikuti **resep v8** + STANDAR NASKAH UTAMA 9-12 + aturan pembuka 22-12 (frame 0 = tokoh sedang bergerak). Kelompok: HP/listrik rumah.
Dipilih pemilik dari rencana 24-12 s.d. 1-1 (23-12: "Produksi nomor 1-5 untuk 24-26 Des").
"Penonton yang menonton ini juga melakukan/mengalami: dengar petir, terus disuruh matiin HP."

Saringan v8: Q1 ya (hampir semua rumah) · Q2 ya ("nanti disamber") · Q3 ya (HP dilempar dan nempel di layar, frame 0) · Q4 ya (keselamatan) · Q5 ya (handuk, kaleng biskuit, setengah jam, dicas).

Bentuk cerita ke-51 "yang ditakuti aman, yang dicuekin bahaya": Budi mengurung HP yang mati, Rani santai main HP. Pembalikan: yang diteriakin Ibu justru Budi, karena HP matinya dicas dan dipegang di dekat colokan.
Tanpa taruhan, tanpa tenggat, tanpa CTA, tokoh Budi, Rani, Ibu.
Loop: "Besoknya hujan lagi. HP-nya udah nggak dicas. Tapi begitu kilatnya nyala," -> kalimat 0 (waktu negatif: Budi pegang HP, kilat menyala, lengannya mengayun).

## Naskah (`script.json`, 142 kata, 63,5 dtk)
0. Budi ngelempar HP-nya jauh-jauh, soalnya di luar ada petir.
1. Kata Budi: "Matiin HP-mu! Nanti petirnya nyamber ke sini!"
2. Rani santai aja, masih main HP sambil rebahan di sofa.
3. Budi makin panik. HP-nya dimatiin, dibungkus handuk, dimasukin kaleng biskuit.
4. Setengah jam, Rani nggak disamber juga. Budi penasaran, kalengnya dibuka lagi.
5. HP-nya tetap mati, tapi sekalian dicas, sambil dipegangin di dekat colokan.
6. Jedar! Ibu langsung teriak: "Budi, jauh-jauh dari situ!"
7. Budi bingung. HP-nya kan mati. Yang nyala malah punya Rani.
8. Jadi begini. Petir nggak nyari HP, mau nyala atau mati sama aja.
9. Yang dilewatin petir itu kabel. Nyamber di dekat rumah, listriknya bisa masuk sampai ke colokan.
10. HP Budi mati, tapi nyambung ke colokan. HP Rani nyala, tapi nggak nyambung ke mana-mana.
11. Kayak banjir: airnya masuk lewat got, bukan gara-gara kamu megang gelas.
12. Besoknya hujan lagi. HP-nya udah nggak dicas. Tapi begitu kilatnya nyala,
    (loop ke kalimat 0)

Prompt suara (`audio/prompt.txt`): "HP" ditulis `hape` di prompt suara (ejaan yang sudah disetujui pemilik), caption tetap `HP`.

## Judul
1. Ada Petir, HP Harus Dimatiin? #shorts  (rekomendasi)
2. HP Udah Mati, Kok Budi yang Diteriakin Ibu? #shorts
3. Main HP Pas Ada Petir, Bahaya Nggak? #shorts

## Produksi versi 3D (23-12-2026)
- Suara: ElevenLabs `eleven_v4`, voice Jonathan Wiratama (`QC3gSHMyKh8m20lGyUNZ`), `generations_count: 1`, paket Starter (berlisensi komersial; lima episode 24-26 Des = 2.288 kredit). Timing kata dari alignment hasil generate (142/142 kata).
- Sinkron: `tighten.py audio/vo_raw.mp3 --keep .22` -> `mapwords.py` -> `snaponset.py` -> `align_scribe.py` -> `mulut.py`. `audio/vo.wav` tidak di-commit: buat ulang dengan perintah tighten itu.
- SFX: `audio.py`, 51 bunyi, 8,0 per 10 dtk (puncak 10), tutup 0%, p95 -13,2 dB.
- Aset: `web/petir3d.js` (kaleng3, buntalan3, banjir3, got3, semburGot, isiGim, isiObrol, awanPetir, mukaAwan, garisNyala, rumahPotong), ruang tengah `web/ruang3d.js` (`ruang3d(t, {hujan, kilat, malam, bolt, sofa, cas, colok, karpet})`, `rebahSofa`, `tv3d`), pembantu `web/bantu3d.js`.
- Shot (15): hook lempar HP + bantal (0), "matiin!" (1), Rani di sofa (2), handuk + kaleng (3), kaleng dibuka (4), dicas dekat colokan (5), jedar + Ibu teriak (6), HP mati vs nyala (7), awan petir 2D (8), rumah potongan: listrik lewat kabel (9), panel dua HP (10), banjir lewat got (11), loop (12).
- Render: `build.ps1 -Dir episodes/petir-hp`; sampul `node thumb.js`.

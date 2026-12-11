# Data YouTube Studio diambil 11-12-2026 lewat Chrome (Advanced mode, lifetime, data sampai 9-12-2026 waktu Pasifik).
# Jalankan: python studio_2026-12-11.py  -> mencetak tabel ringkasan + mencocokkan retensi dengan naskah.
# Tanggal harian = zona waktu Studio (Pasifik): upload 05.30 WIB tercatat tanggal sebelumnya.
import json, os, sys

# key: (folder episode, video id, judul singkat, views, engaged, stayed %, APV %, subs, like, share, komen)
LIFETIME = {
 'pisang':      ('pisang',        'qdUCoF1d_zc', 'Pisang Masuk Kulkas Jadi Hitam, Busuk?',        1939598, 1024248, 86.2, 91.9, 2382, 17233, 223, 44),
 'ac':          ('ac-16',         'ryOZLCL8Ypc', 'AC Diset 16 Derajat Biar Cepat Dingin?',        1437191,  776548, 83.0, 89.6,  780, 10972, 159, 29),
 'cicak':       ('cicak',         '1q3oF6amfoI', 'Kenapa Ekor Cicak Putus Masih Joget?',          1070911,  590564, 84.7, 85.7,  712,  5726,  83, 19),
 'semut':       ('semut',         'AwtqIXFArkw', 'Disapu 3 Kali, Semutnya Tetap Balik',            666313,  370750, 88.1, 87.2,  499,  4609,  33, 11),
 'kipas':       ('kipas',         'j9Psco2_SRU', 'Kipas Nyala 6 Jam di Kamar Kosong, Jadi Adem?',  404749,  216096, 82.1, 85.5,  219,  3005,  18, 11),
 'telur':       ('telur',         'MydxG7q_mMI', 'Kenapa Telur Segar Justru Susah Dikupas?',       315458,  175206, 87.9, 81.8,  169,  2776,  22,  5),
 'laron':       ('laron',         'ztKpWjHT_2o', 'Laron Itu Sebenarnya Apa?',                      256757,  141297, 82.5, 89.3,  144,  1769,  31, 11),
 'nyamuk':      ('nyamuk',        'Gmr1w9pgufo', 'Digigit Nyamuk Terus, Darahmu Kemanisan?',       227624,  122488, 81.0, 87.3,  151,  1590,  14, 13),
 'ikangoreng':  ('ikan-goreng',   'o-hxd9wi0ns', 'Goreng Ikan Meletup? Bukan Salah Minyaknya',     180057,   95619, 83.2, 86.0,  142,  1623,  26,  7),
 'amis':        ('ikan-amis',     'aM-AiyoxNzQ', 'Ikan Dicuci 5x Kok Masih Amis?',                 140933,   74137, 84.8, 83.9,  111,  1318,  16,  3),
 'hijau':       ('telur-hijau',   'H5BT_KGdYeM', 'Kuning Telur Rebus Hijau, Busuk?',                76494,   42939, 85.7, 84.8,   40,   664,  20,  5),
 'ayam':        ('ayam-kokok',    'j2CBjleI_3g', 'Kandang Ditutup Sarung, Ayam Tetap Berkokok Jam 4', 67642, 36567, 81.2, 85.9,  78,   659,   2,  4),
 'kumis':       ('kumis',         'FvtaulsPwio', 'Tiap Pagi Nyukur Kumis Diam-diam Pakai Silet Bapak', 52702, 27389, 86.2, 91.1, 18,   321,   0,  1),
 'bgoreng':     ('bawang-goreng', 'Jt-5x7zoX0U', 'Bawang Goreng Kamu Gosong di Piring',             48173,   25573, 83.4, 90.9,   28,   610,   6,  2),
 'bawang':      ('bawang',        '8dFKESl747A', 'Kenapa Ibu Asah Pisau 5 Menit Cuma Buat Iris Bawang', 47286, 26252, 86.4, 92.5, 63,  613,   6,  3),
 'pedas':       ('pedas',         'UlDwmT4uvi4', 'Kepedasan, Kenapa Minum Air Nggak Mempan?',       44959,   23610, 85.3, 84.6,   53,   486,   5,  2),
 'kunyit':      ('kunyit',        'U1hvZVPsP70', 'Noda Kunyit Dikucek Sabun Malah Jadi Merah?',     44720,   21376, 73.4, 90.8,   29,   409,   0,  3),
 'toples':      ('toples',        '-2b_zf4MI5w', 'Tutup Toples Macet? Bukan Kurang Tenaga',         41289,   21858, 81.8, 89.0,   48,   668,   4,  3),
 'roti':        ('roti-kulkas',   'uMdZ9G6mGMg', 'Roti di Kulkas Malah Cepat Keras?',               36651,   18749, 83.2, 86.7,   18,   346,   2,  4),
 'esteh':       ('es-teh',        '_8e3jYxi0Z8', 'Kenapa Gelas Es Teh Basah di Luar?',              36612,   19662, 83.1, 85.1,   13,   339,   5,  1),
 'jemuran':     ('jemuran',       '_HNs0HvEiKs', 'Pewangi Sebotol Tetap Apek? Pelakunya Bukan Sabun', 33414, 16694, 79.1, 88.5,  33,   449,   0,  3),
 'nasi':        ('nasi-goreng',   'yvhstQZaI5Q', 'Calon Mertua Datang, Nasi Goreng Malah Jadi Bubur', 30957, 16805, 82.2, 92.1,  47,   514,   5,  5),
 'kucing':      ('kucing-susu',   'KqdR03Secuo', 'Kucingnya Doyan Banget Susu, Tapi Keset Ibu Jadi Korban', 30390, 14686, 77.4, 86.0, 28, 221, 1,  0),
 'garam':       ('garam-didih',   'iEUAPLOfAbo', 'Garam Biar Air Cepat Mendidih? Malah Kebalikannya', 26844, 13983, 79.4, 86.8,  10,   163,   2,  1),
 'motor':       ('motor-panas',   'rXv6g5imVPI', 'Motor Harus Dipanasin Lama Tiap Pagi?',           10207,    5437, 74.3, 84.7,   10,   172,   2,  1),
}
# Views terbaru dari daftar Content (11-12 siang WIB): Kumis 106.604 (48 jam: 107,4K), Motor 18.267, Magic com 4.970 (19 jam: 9,3K, APV 86%).

# Views harian (tanggal Pasifik), mulai hari upload.
DAILY = {
 'pisang': '23N:138827 24N:420301 25N:179533 26N:268331 27N:136383 28N:191202 29N:76262 30N:37903 1D:50700 2D:90427 3D:94419 4D:73376 5D:59142 6D:26210 7D:26261 8D:41945 9D:28376',
 'nyamuk': '24N:66096 25N:50931 26N:31358 27N:33455 28N:13556 29N:4828 30N:5885 1D:7152 2D:4023 3D:3556 4D:3262 5D:2021 6D:709 7D:398 8D:187 9D:207',
 'semut': '25N:103791 26N:32178 27N:55802 28N:79133 29N:23192 30N:38603 1D:51822 2D:50326 3D:39868 4D:35090 5D:50409 6D:69666 7D:18965 8D:9275 9D:8193',
 'laron': '25N:35755 26N:153909 27N:45342 28N:6811 29N:4052 30N:1015 1D:4740 2D:1049 3D:1021 4D:867 5D:763 6D:640 7D:365 8D:217 9D:211',
 'hijau': '26N:63880 27N:10160 28N:755 29N:412 30N:148 1D:333 2D:109 3D:152 4D:139 5D:106 6D:135 7D:74 8D:51 9D:40',
 'cicak': '26N:82900 27N:288463 28N:90614 29N:50050 30N:74265 1D:75568 2D:47432 3D:85567 4D:65104 5D:72085 6D:43091 7D:35221 8D:50358 9D:10193',
 'esteh': '27N:33898 28N:1166 29N:129 30N:145 1D:250 2D:159 3D:232 4D:186 5D:125 6D:145 7D:79 8D:50 9D:48',
 'bgoreng': '27N:1002 28N:43580 29N:1709 30N:302 1D:210 2D:201 3D:303 4D:337 5D:188 6D:155 7D:76 8D:51 9D:59',
 'ikangoreng': '29N:4681 30N:97474 1D:22871 2D:4645 3D:4588 4D:9604 5D:11021 6D:14335 7D:6100 8D:3696 9D:1042',
 'kunyit': '1D:34570 2D:6600 3D:1489 4D:404 5D:654 6D:576 7D:194 8D:159 9D:74',
 'ac': '2D:47764 3D:191644 4D:247717 5D:423621 6D:127338 7D:144304 8D:125028 9D:129775',
 'roti': '2D:419 3D:33865 4D:1156 5D:310 6D:314 7D:263 8D:170 9D:154',
 'amis': '3D:8685 4D:63528 5D:19049 6D:15337 7D:15887 8D:10933 9D:7514',
 'kipas': '5D:381 6D:329653 7D:52327 8D:15919 9D:6469',
 'toples': '7D:33253 8D:7815 9D:221',
 'ayam': '7D:39775 8D:23894 9D:3973',
 'garam': '8D:24890 9D:1954',
 'kucing': '8D:30190 9D:200',
 'kumis': '9D:52702',
 'motor': '9D:10207',
}
CHANNEL_DAILY = '23N:159374 24N:511351 25N:382134 26N:644399 27N:611840 28N:432076 29N:168233 30N:256435 1D:248827 2D:253746 3D:466231 4D:501618 5D:640491 6D:628223 7D:373850 8D:345124 9D:261868'

# Kurva retensi lifetime, % dari views (>100 = replay), titik tiap 5% durasi (0%,5%,...,100%).
RET = {
 'pisang': '167,125,111,104,98,95,94,93,91,91,91,90,90,89,86,85,84,80,77,73,71',
 'ac': '162,120,107,103,100,98,96,94,93,93,91,90,87,86,85,82,80,75,72,67,63',
 'cicak': '163,121,108,103,99,96,95,93,85,84,82,80,78,77,76,72,71,69,68,66,63',
 'semut': '166,121,108,98,94,93,91,89,87,86,86,85,82,81,80,78,75,75,73,71,69',
 'kipas': '165,123,109,102,95,89,86,85,84,82,81,81,80,80,78,78,76,73,72,69,67',
 'telur': '165,114,102,94,87,85,84,82,81,80,80,78,78,78,77,77,75,73,71,69,67',
 'laron': '159,116,109,107,102,99,98,96,95,94,93,87,85,82,80,78,78,76,69,66,59',
 'nyamuk': '159,114,103,98,95,94,93,91,90,89,87,87,86,86,85,85,77,73,68,64,63',
 'ikangoreng': '165,118,107,98,93,90,89,87,86,85,85,84,84,82,81,80,76,75,69,67,64',
 'amis': '161,117,107,96,94,91,89,87,86,85,85,84,81,78,75,73,71,69,67,63,60',
 'hijau': '158,122,111,102,96,93,91,90,89,87,86,85,84,78,73,69,67,66,64,60,59',
 'ayam': '156,121,113,105,98,95,93,90,89,87,86,84,81,80,78,76,72,71,66,59,50',
 'kumis': '172,125,112,104,98,94,93,90,89,87,86,86,85,84,84,82,82,81,78,75,75',
 'bgoreng': '163,136,121,107,102,98,95,93,91,90,90,89,89,86,84,82,80,76,68,66,59',
 'bawang': '172,126,111,105,99,96,95,94,93,93,91,91,90,89,84,82,82,81,80,76,68',
 'pedas': '165,118,104,96,91,90,87,85,84,82,80,80,78,78,78,77,76,76,73,72,66',
 'kunyit': '171,122,111,103,99,95,93,90,87,87,86,86,86,85,85,85,84,82,81,80,75',
 'toples': '168,121,108,100,98,95,93,91,90,89,89,87,86,85,85,82,80,77,75,72,67',
 'roti': '162,117,107,103,94,91,90,89,86,86,85,85,84,82,81,80,76,73,69,67,64',
 'esteh': '152,122,111,105,102,100,99,98,98,96,94,85,77,75,71,67,64,59,58,55,44',
 'jemuran': '168,120,105,98,94,91,90,89,87,86,86,85,85,84,84,82,81,80,78,73,72',
 'kucing': '162,123,113,104,99,94,89,85,84,82,81,80,78,77,76,75,72,71,68,67,66',
 'garam': '168,125,114,105,100,96,94,90,87,84,82,81,80,78,78,77,76,73,72,71,67',
 'motor': '153,114,105,98,95,93,90,89,89,87,86,86,85,84,81,77,75,69,62,57,53',
}

def daily(k):
    return [int(x.split(':')[1]) for x in DAILY.get(k, '').split()]

def main():
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..', 'episodes')
    print(f"{'video':11} {'views':>9} {'hari1':>7} {'hari>=20K':>9} {'stayed':>6} {'APV':>5} {'dtk':>5} {'kata':>4}  retensi 50%/akhir")
    for k, v in LIFETIME.items():
        d = daily(k)
        ep = os.path.join(root, v[0], 'audio', 'words_new.json')
        dur = words = 0
        if os.path.exists(ep):
            w = json.load(open(ep, encoding='utf-8')); dur = w[-1]['e']; words = len(w)
        r = [int(x) for x in RET.get(k, '').split(',')] if k in RET else []
        first = f"{max(d[:2]):,}" if d else '-'
        hari = sum(1 for x in d if x >= 20000) if d else '-'
        print(f"{k:11} {v[3]:>9,} {first:>7} {hari:>9} {v[5]:>6} {v[6]:>5} {dur:>5.1f} {words:>4}  {r[10] if r else '-'}/{r[-1] if r else '-'}")
    if len(sys.argv) > 1:  # python studio_2026-12-11.py <key>  -> retensi per kalimat
        k = sys.argv[1]; v = LIFETIME[k]
        w = json.load(open(os.path.join(root, v[0], 'audio', 'words_new.json'), encoding='utf-8'))
        dur = w[-1]['e']; r = [int(x) for x in RET[k].split(',')]
        lines = {}
        for x in w: lines.setdefault(x['line'], []).append(x)
        for i in sorted(lines):
            s = lines[i][0]['s']; idx = min(20, round(s / dur * 20))
            print(f"{s:5.1f}s ret~{r[idx]:>3}  " + ' '.join(x['w'] for x in lines[i]))

if __name__ == '__main__':
    main()

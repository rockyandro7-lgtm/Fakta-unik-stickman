// Thumbnail VERSI 3D episode Tutup semua aplikasi. Jalankan dari folder episode: node thumb.js (thumb_base memakai GPU otomatis).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9, fB = EM(0, [[0, 'ngeden', { eyes: 'squint', look: [.9, 0], sweat: 1 }]], 99);
    draw3d(ctx, kamK(0, [[0, camK(cam.k)]]), () => { kamar3d(t, { who: 'B' }); budiHP({ t, face: fB, swipe: { x: 15, y: 40, lift: 0 }, hp: { terang: 1, glowR: 640, pct: 9, jam: '16.00', isi: cc => isiSwitcher(cc, 3.45, { n: 7 }) } }); });
  },
  extra: c => { drawBaterai(c, 215, 360, .5, { fill: .09, face: EM(0, [[0, 'kaget']], 97), t: 1 }); text(c, '9%', 215, 520, 84, '#ff5a3c', INK, 16); },
  camS: { k: .55 }, camL: { k: .55 }, l1: 'TUTUP SEMUA APLIKASI', l2: 'BIAR AWET?', s1: 80, s2: 130, title: 'Tutup semua aplikasi biar baterai HP awet?', ts: 54, cropY: 600,
});

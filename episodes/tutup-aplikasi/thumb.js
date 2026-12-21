// Thumbnail episode Tutup semua aplikasi biar baterai awet. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9, hx = HPX, hy = HPY, s = HPS, g = tanganHP(hx, hy, s), tip = hpPt(hx, hy, s, 45, 30);
    kamarA(ctx, t, cam, { who: 'B', f: EM(0, [[0, 'ngeden', { eyes: 'squint', look: [.9, 0], sweat: 1 }]], 99), a: lenganHP(SX, g),
      front: c => { drawHPL(c, hx, hy, s, { col: APP.caseB, t, terang: 1, glowR: 640, pct: 9, jam: '16.00', isi: cc => isiSwitcher(cc, 3.45, { n: 7 }) }); tanganDot(c, g); jempolGaris(c, g.R, tip); } });
  },
  extra: c => { drawBaterai(c, 215, 360, .5, { fill: .09, face: EM(0, [[0, 'kaget']], 97), t: 1 }); text(c, '9%', 215, 520, 84, '#ff5a3c', INK, 16); },
  camS: { x: 600, y: 1030, z: 1.5, r: 0 }, camL: { x: 560, y: 1000, z: .9, r: 0 }, l1: 'TUTUP SEMUA APLIKASI', l2: 'BIAR AWET?', s1: 80, s2: 130, title: 'Tutup semua aplikasi biar baterai HP awet?', ts: 54, cropY: 700,
});

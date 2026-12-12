// Thumbnail episode HP dicabut jam dua malam. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9, hx = 690, hy = 1000, p = [hx, hy + 210];
    kamar(ctx, t, cam, { who: 'B', night: .75, pose: 'duduk', x: 330, P: PBUDI, f: EM(0, [[0, 'kaget', { look: [.9, .1] }]], 99), e: { panda: 1 }, a: { R: armTo(330, 1, p[0] - 8, p[1] + 40, -1), L: armTo(330, 1, hx - 200, hy + 30, 1) },
      front: c => { kabel(c, [p[0], p[1] + 56], [300, K + 34], [p[0] + 30, p[1] + 170, 470, K + 130]); colokan(c, p[0], p[1] + 26, 1.05); drawHPb(c, hx, hy, 1, { col: HCP.caseB, t, pct: 100, buncit: 1, face: EM(0, [[0, 'ngeden']], 98) }); handDot(c, hx - 200, hy + 30, 19); handDot(c, p[0] - 8, p[1] + 40, 19); } });
  },
  extra: c => { c.save(); drawWeker(c, 235, 330, 1.05, { h: 2, m: 0, t: 1, ring: 1 }); c.restore(); },
  camS: { x: 530, y: 1130, z: 1.42, r: 0 }, camL: { x: 530, y: 1080, z: 1.0, r: 0 }, l1: 'NGECAS SEMALAMAN', l2: 'BATERAI SOAK?', s1: 98, s2: 124, title: 'Ngecas HP semalaman bikin baterai soak?', ts: 56, cropY: 640,
});

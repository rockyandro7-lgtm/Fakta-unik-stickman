// Thumbnail episode HP di beras. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.35, x = 300; ruangHr(ctx, t, cam); tokoh(ctx, t, BUDI, x, EM(0, [[0, 'cemas', { look: [.8, 0], sweat: 1 }]], 99), { R: armTo(x, 1, BX - 90, 840, 1), L: armTo(x, 1, x - 110, 850, -1) }); mejaHr(ctx);
    baskomScene(ctx, t, 800, { ex: 'kaget', look: [-.5, .1], air: .3, rot: .05 }); handDot(ctx, BX - 90, 840, 19);
    for (const [a, b, r] of [[420, 800, .4], [760, 760, -.5], [800, 860, .9], [470, 720, 1.2], [730, 650, .2]]) butirH(ctx, a, b, r, 1.5);
  },
  camS: { x: 506, y: 930, z: 1.36, r: 0 }, camL: { x: 520, y: 900, z: 1.0, r: 0 }, l1: 'HP NYEBUR', l2: 'MASUKIN BERAS?', s1: 120, s2: 112, title: 'HP nyebur, masukin beras?', ts: 76, cropY: 600,
});

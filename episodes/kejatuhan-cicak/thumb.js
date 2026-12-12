// Thumbnail episode Kejatuhan cicak. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9, x = BX; dapurK(ctx, t, cam, { uap: 1, basah: 1, gelas: [0, 0, 0] });
    const h = [x + 150, CJL.hy + 30], h2 = [x - 150, CJL.hy + 30]; tokoh(ctx, t, BUDI, x, EM(0, [[0, 'kaget', { look: [0, -.9] }]], 99), { R: armTo(x, 1, h[0], h[1], 1), L: armTo(x, 1, h2[0], h2[1], -1) }); handDot(ctx, h[0], h[1], 19); handDot(ctx, h2[0], h2[1], 19);
    diKepala(ctx, t, x, EM(0, [[0, 'ngeden', { look: [0, 0] }]], 98));
  },
  camS: { x: 550, y: 1020, z: 1.75, r: 0 }, camL: { x: 545, y: 1010, z: 1.02, r: 0 }, l1: 'KEJATUHAN CICAK', l2: 'BAKAL SIAL?', s1: 104, s2: 150, title: 'Kejatuhan cicak, tanda bakal sial?', ts: 66, cropY: 690,
});

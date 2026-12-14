// Thumbnail episode Tempe bintik hitam. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2, x = 250; dapurTP(ctx, t, cam, { jendela: false, gantung: false });
    tokoh(ctx, t, BUDI, x, EM(0, [[0, 'kaget', { look: [.8, .4], sweat: 1 }]], 99), { L: armTo(x, 1, x - 92, 1000, -1), R: armTo(x, 1, x + 92, 1000, 1) });
    mejaTP(ctx); tempeTP(ctx, 690, TPL.top + 6, 1.16, { t, bintik: 1, r: 19, face: EM(0, [[0, 'cemas', { look: [-.6, -.3] }]], 98) });
  },
  camS: { x: 540, y: 1110, z: 1.1, r: 0 }, camL: { x: 540, y: 1120, z: 1.0, r: 0 }, l1: 'BINTIK HITAM', l2: 'UDAH BUSUK?', s1: 122, s2: 132, title: 'Tempe bintik hitam, udah busuk?', ts: 70, cropY: 620,
});

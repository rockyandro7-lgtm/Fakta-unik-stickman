// Thumbnail episode Kutu beras. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 60.35, x = 262; dapurB(ctx, t, cam); const hL = [TX - 205, 930]; tokoh(ctx, t, BUDI, x, EM(0, [[0, 'kaget', { look: [.9, .1] }]], 99), { R: armTo(x, 1, hL[0], hL[1], -1), L: armTo(x, 1, x - 118, 950, -1) }, 1, { lean: -.05 });
    mejaB(ctx); toples(ctx, t, { hidup: 1.15, kutu: 9 }); handDot(ctx, hL[0], hL[1], 19);
  },
  camS: { x: 478, y: 950, z: 1.52, r: 0 }, camL: { x: 480, y: 930, z: 1.0, r: 0 }, l1: 'TOPLES DITUTUP RAPAT', l2: 'KOK BERKUTU?', s1: 86, s2: 128, title: 'Ditutup rapat, kok ada kutunya?', ts: 70, cropY: 640,
});

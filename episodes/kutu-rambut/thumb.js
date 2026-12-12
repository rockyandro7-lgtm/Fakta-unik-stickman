// Thumbnail episode Kutu rambut. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9.3, x = 540, g = gosok(x, t, 1);
    kamarMandiBG(ctx, t, cam, {}); tokoh(ctx, t, RANI, x, EM(0, [[0, 'kaget', { look: [0, -.9] }]], 98), g.arms);
    wastafelFG(ctx, { can: false, razor: 'hand' });
    drawBusa(ctx, x, HY - 108, 165, 66, t, 5, 26); drawKutu(ctx, x, HY - 222, 1.3, { t, face: EM(0, [[0, 'sombong', { look: [.2, .4] }]], 99) }); drawBusa(ctx, x, HY - 96, 140, 34, t, 15, 18);
    g.h.forEach(h => handDot(ctx, h[0], h[1], 20)); gelembungSabun(ctx, x, HY, 640, 620, t, 16);
  },
  camS: { x: 540, y: 1040, z: 1.75, r: 0 }, camL: { x: 540, y: 1010, z: 1.12, r: 0 }, l1: 'KERAMAS 3X SEHARI', l2: 'MASIH KUTUAN?', s1: 96, s2: 124, title: 'Keramas 3x sehari, kok masih kutuan?', ts: 58, cropY: 640,
});

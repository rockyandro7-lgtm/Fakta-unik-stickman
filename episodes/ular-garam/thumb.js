// Thumbnail episode Ular garam. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 50.2, x = 830, y = 1560; terasU(ctx, t, cam, {}); garisTeras(ctx, 150, { seed: 8 });
    tokoh(ctx, t, BUDI, x, EM(0, [[0, 'kaget', { look: [-.7, .8] }]], 99), { L: armTo(x, 1, x - 120, 1020, -1, { y }), R: armTo(x, 1, x + 120, 1020, 1, { y }) }, 1, { y });
    drawUlarB(ctx, GX + 190, U - 10, 1.9, { t, len: 560, mata: 'senang', lidah: 1, jejak: v => U - 10 + 58 * Math.sin(.0105 * v) - 40 * Math.exp(-Math.pow((v - (GX + 6)) / 120, 2)) });
  },
  camS: { x: 600, y: 1330, z: 1.28, r: 0 }, camL: { x: 560, y: 1370, z: 1.0, r: 0 }, l1: 'UDAH DITABUR GARAM', l2: 'ULAR TAKUT?', s1: 90, s2: 138, title: 'Ular takut garam?', ts: 96, cropY: 640,
});

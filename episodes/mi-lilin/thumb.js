// Thumbnail episode Mi instan "lilin". Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9, px = 600, py = 850;
    dapur(ctx, t, cam, { malam: true, bx: 330, fB: EM(0, [[0, 'kaget', { look: [.8, .2] }]], 99), armsB: { R: armTo(330, 1, px - 78, py - 34, -1), L: armTo(330, 1, 240, 1180, 1) },
      meja: c => { drawStove(c, 620, TOP, .72, { t, fire: 1 }); drawPanciMi(c, 620, 1240, .8, { t, keruh: 1, oil: 1, boil: .8, steam: 1 }); },
      front: c => { drawUntai(c, px, py, 1.15, { t, len: 225, w: 150, n: 13, curl: .55, gloss: 1, drip: 1 }); drawSumpit(c, px - 78, py - 34, px, py); handDot(c, px - 78, py - 34, 18); } });
  },
  extra: c => { c.save(); circle(c, 290, 370, 185); c.fillStyle = '#fffdf5'; c.fill(); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); drawLilinUltah(c, 260, 495, 1.5, { h: 150, flame: 1, t: 1 }); text(c, '?', 385, 385, 170, '#ff5a3c', INK, 18); c.restore(); },
  camS: { x: 480, y: 1080, z: 1.45, r: 0 }, camL: { x: 480, y: 1060, z: 1.0, r: 0 }, l1: 'AIR MI INSTAN', l2: 'ADA LILINNYA?', s1: 112, s2: 118, title: 'Air rebusan mi instan ada lilinnya?', ts: 60, cropY: 640,
});

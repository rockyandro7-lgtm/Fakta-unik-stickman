// Thumbnail episode Tikus lewat di depan keju. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9;
    lantai(ctx, t, cam, { night: .55, intip: EM(0, [[0, 'kaget', { look: [-.8, .7] }]], 99), jebak: { set: 1 }, umpan: c => keju(c, t, EM(0, [[0, 'cemas', { look: [-.8, .4], sweat: 0 }]], 98), { glow: 1 }),
      depan: c => { ellipse(c, 300, RY + 2, 190, 20); c.fillStyle = 'rgba(20,15,40,.3)'; c.fill(); drawTikus(c, 300, RY, 1.12, { walk: .9, t, face: EM(0, [[0, 'sombong', { look: [.1, 0] }]], 97) }); } });
  },
  camS: { x: 535, y: 1490, z: 1.42, r: 0 }, camL: { x: 520, y: 1450, z: .86, r: 0 }, l1: 'TIKUS PALING', l2: 'SUKA KEJU?', s1: 124, s2: 150, title: 'Tikus paling suka keju?', ts: 84, cropY: 545,
});

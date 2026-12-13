// Thumbnail episode Listrik jeglek. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 9, x = 300; rumahJ(ctx, t, cam, { lampu: 0, setrika: 1, magic: 1, disp: 1, st: [1, 1, 1], mcb: { on: 0, red: .9, face: EM(0, [[0, 'meringis']], 97) } });
    const h = [x + 130, 1000], h2 = [x - 130, 1000]; tokoh(ctx, t, BUDI, x, EM(0, [[0, 'kaget', { look: [.7, -.8] }]], 99), { R: armTo(x, 1, h[0], h[1], 1), L: armTo(x, 1, h2[0], h2[1], -1) });
    gelapJ(ctx, cam, .55, { lights: [[x, HY, 420, 1], [MX, MY, 420, 1]] }); applyCam(ctx, cam, 1); jeglekBintang(ctx, MX, MY, .25);
  },
  camS: { x: 435, y: 960, z: 1.6, r: 0 }, camL: { x: 435, y: 860, z: 1.0, r: 0 }, l1: 'LISTRIK JEGLEK TERUS', l2: 'KEBANYAKAN ALAT?', s1: 88, s2: 96, title: 'Listrik jeglek, kebanyakan alat?', ts: 70, cropY: 520,
});

// Thumbnail episode Micin dan ulangan nol. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2, x = 270, Y = { y: 1400 }; warungMK(ctx, t, cam, { spanduk: false });
    tokoh(ctx, t, BUDI, x, EM(0, [[0, 'takjub', { look: [.8, 0] }]], 99), { L: armTo(x, 1, x - 110, 900, -1, Y), R: armTo(x, 1, 470, 900, 1, Y) }, 1, Y);
    mejaKayu(ctx); mangkokMK(ctx, 660, MKL.top, 1.05, { t, micin: 420 }); kertasMK(ctx, 915, 800, .62, '0', 1, { silang: 1, rot: .12 });
  },
  camS: { x: 572, y: 1010, z: 1.06, r: 0 }, camL: { x: 560, y: 1000, z: 1.0, r: 0 }, l1: 'KEBANYAKAN MICIN', l2: 'JADI BODOH?', s1: 100, s2: 138, title: 'Kebanyakan micin bikin bodoh?', ts: 72, cropY: 600,
});

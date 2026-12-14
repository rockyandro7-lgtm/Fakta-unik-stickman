// Thumbnail episode Mesin cuci jalan sendiri. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2, x = 250; ruangMC(ctx, t, cam, { jejak: [1000, 780], rak: false });
    mesinMC(ctx, 690, YF, MCL.ms, { t, g: 1, isi: [0], face: EM(0, [[0, 'licik', { look: [-.8, 0] }]], 98) });
    tokoh(ctx, t, BUDI, x, EM(0, [[0, 'kaget', { look: [.8, 0], sweat: 1 }]], 99), { L: [2.5, .3], R: [2.5, .3] }, 1, { lean: -.12 });
  },
  camS: { x: 500, y: 1080, z: 1.22, r: 0 }, camL: { x: 500, y: 1130, z: 1.02, r: 0 }, l1: 'MESIN CUCI', l2: 'JALAN SENDIRI?', s1: 128, s2: 112, title: 'Mesin cuci jalan sendiri, rusak?', ts: 70, cropY: 640,
});

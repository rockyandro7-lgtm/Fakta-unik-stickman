// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 82.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(-.24, 1.0, -.3, 3.0, .1, .05) : lht(-.2, .98, -.3, 2.55, .12, .05)]]), () => {
      dapurN(t, { mood: 'kaget', shake: .4 });
      const B = budiS({ x: .1, z: -.2, yaw: -.2, t, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .3 }, arms: { L: ke(HND, [.5, -1, .3], 2.2), R: lok(.42, .9, .14, [.9, -.4, 0]) } }, 1, 1);
      percik3(HND, 1, t, { r: .24, n: 9 });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'KULKAS NYETRUM', l2: 'DIKIT, WAJAR?', s1: 100, s2: 118, title: 'Kulkas nyetrum dikit, wajar?', ts: 62, cropY: 520,
});

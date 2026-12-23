// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 41, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.38, 1.0, -.3, 3.9, .12, .05) : lht(.38, .82, -.3, 3.9, .12, .05)]]), () => {
      kamar3d(t, { who: 'B', selimut: false, night: 1 }); kipasKotor(.36, .1, .7, { yaw: 0, t, nyala: 0, face: { eyes: 'wide', mouth: 'wobble', browAng: .6 }, key: 'th' });
      const h = steker3([.78, 1.3, -.1], V3.norm([-.4, .9, .2])); kabel3([.38, .05, 0], h, .5, .0085, '#f4f4f0', { minY: .014, n: 26 });
      orang({ P: IBU3, x: 1.02, z: -.5, yaw: -.35, t, face: { eyes: 'wide', browAng: -.7, mouth: 'teeth', look: [-.6, 0] }, arms: { L: ke(h, [.6, -.7, 0], 2.6), R: lok(.24, .62, .12, [1.1, -.2, 0]) } });
      orang({ x: -.26, z: -.45, yaw: .3, t, face: { eyes: 'wide', mouth: 'wobble', browAng: .6, look: [.7, 0] }, arms: { R: ke([.3, .75, 0], [.8, -.5, 0], 2.4), L: lok(.36, 1.15, .1, [1, -.2, 0]) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'TIDUR PAKAI KIPAS,', l2: 'PARU-PARU BASAH?', s1: 88, s2: 98, title: 'Tidur pakai kipas bikin paru-paru basah?', ts: 50, cropY: 580,
});

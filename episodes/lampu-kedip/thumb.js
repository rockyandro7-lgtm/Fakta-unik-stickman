// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0, L = land ? [.18, 1.5, .1] : [.5, 1.86, .1];
    draw3d(ctx, kam(0, [[0, land ? lht(.55, 1.17, -.1, 4.4, .02, .03) : lht(.62, 1.42, -.1, 3.1, .02, .02)]]), () => {
      kamarL(t); lampu3(L, { t: 0, k: 1, s: land ? 1.6 : 1.45, f: { eyes: 'wide', mouth: 'grin', browUp: .8 } });
      const B = orang({ x: land ? .92 : .66, z: .05, yaw: -.12, t, hat: null, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .4, look: [-.5, -.5] }, arms: dua(LG.pipi) }); panciHelm(B.HM);
    });
    gelapL(ctx, .75, L, { dasar: .6 });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'UDAH DIMATIIN,', l2: 'KOK KEDIP?', s1: 118, s2: 138, title: 'Lampu udah dimatiin, kok masih kedip?', ts: 58, cropY: 520,
});

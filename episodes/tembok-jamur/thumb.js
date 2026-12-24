// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.1, 1.0, -.4, 4.9, .05, .01) : lht(.02, .84, -.3, 3.9, .06, .03)]]), () => {
      tembokT(t, { cat: 1, tembus: 1, f2: { eyes: 'half', mouth: 'grin', browUp: .5, look: [-.7, 0] } });
      const P = land ? [-.02, 1.42] : [.02, 1.5], B = orang({ x: -.42, z: .08, yaw: .25, t, face: { eyes: 'wide', mouth: 'teeth', browAng: .5, look: [.9, 0] }, arms: { L: LG.kepala, R: ke([P[0] - .1, 1.0, .1], [1, -.3, 0], 2.2) } }); rol3(B.hand.R, [P[0], P[1], .1]);
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'TEMBOK JAMURAN,', l2: 'DICAT LAGI BERES?', s1: 104, s2: 92, title: 'Tembok jamuran, dicat lagi beres?', ts: 60, cropY: 520,
});

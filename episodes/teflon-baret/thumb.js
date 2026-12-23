// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 82.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.1, 1.08, -.1, 3.0, .05, .03) : lht(.06, .98, -.05, 2.6, .08, .05)]]), () => {
      dapT(t); const F = teflon3(M4.chain(M4.T(.32, .92, .14), M4.RY(-.15), M4.RX(Math.PI / 2 - .12)), { baret: 1, lupas: .7, gagang: -1.0 });
      budiT({ x: -.14, t, yaw: .1, face: { eyes: 'wide', mouth: 'o', browUp: 1, browAng: .3, look: [.5, .5] }, arms: { R: ke(F.ujung, [.9, -.7, 0], 2.6), L: lok(.36, 1.12, .24, [1, -.4, 0]) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'TEFLON BARET,', l2: 'JADI RACUN?', s1: 116, s2: 130, title: 'Teflon baret, masakannya jadi racun?', ts: 54, cropY: 600,
});

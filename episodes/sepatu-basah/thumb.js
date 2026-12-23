// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 82.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.1, 1.0, -.1, 3.1, .05, .03) : lht(.1, .86, -.05, 3.05, .05, .05)]]), () => {
      DPS(t, { mood: 'kaget', look: [.6, .4] }); const M = M4.chain(M4.T(.27, .98, .2), M4.RZ(-2.15), M4.RY(Math.PI), M4.S(1.6)); sepatu3(M, { col: SB }); const lb = M4.pt(M, [-.08, .185, 0]), pg = M4.pt(M, [.14, .0, .06]);
      for (const [dx, R, cl] of [[-.045, .03, SPT.air], [0, .042, '#8fdcff'], [.046, .026, SPT.air]]) batang3(M4.I(), [lb[0] + dx * .7, lb[1], lb[2]], [lb[0] + .04 + dx * 1.6, .0, lb[2] + .02], R, cl, .006, { rim: .4 }); muncrat3([lb[0] + .02, .42, lb[2] + .06], 1, .6, { v: [0, 1.5, .3], n: 16, dur: .4, r: .032 });
      orang({ x: -.22, z: -.16, t, yaw: .1, face: { eyes: 'wide', mouth: 'o', browUp: 1, browAng: .3, look: [.6, .4] }, arms: { R: ke(pg, [.9, -.4, 0], 2.6), L: lok(.36, 1.12, .24, [1, -.4, 0]) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'KERING?', l2: 'KOK BECEK!', s1: 140, s2: 140, title: 'Sepatu basah di belakang kulkas?', ts: 56, cropY: 600,
});

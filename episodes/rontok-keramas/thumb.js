// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.22, 1.0, 0, 5.0, .04, .02) : lht(.06, .92, 0, 3.0, .05, .02)]]), () => {
      mdi(t); const B = budiR(t, { x: -.1, z: 0, busa: 1, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .4, look: [.8, .1] }, arms: { L: LG.kepala, R: ke(land ? [.5, 1.05, .3] : [.32, .86, .34], [1, 0, 0], 2.4) } });
      gumpal3(M4.T(V3.add(B.hand.R, [.04, .05, .08])), { s: land ? 1.9 : 1.5, t, basah: 1, f: { eyes: 'half', mouth: 'smirk' } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'RONTOK SEGENGGAM,', l2: 'BAKAL BOTAK?', s1: 78, s2: 128, title: 'Keramas rontok segenggam, bakal botak?', ts: 56, cropY: 520,
});

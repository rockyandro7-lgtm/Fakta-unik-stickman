// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 82.3, land = cam.k < 0; let B;
    draw3d(ctx, kam(0, [[0, land ? lht(.12, 1.16, -.1, 2.9, .05, .03) : lht(.08, 1.02, -.05, 2.75, .08, .04)]]), () => {
      ruangL(t); B = plastikAir3([.38, 1.52, .1], { t, ayun: .05, tali: 1.2, r: .17 });
      budiM({ x: -.18, t, yaw: .2, face: { eyes: 'wide', mouth: 'o', browUp: 1, look: [.7, .1] }, arms: { L: lok(.2, .72, .3, [.9, -.4, 0]), R: lok(.32, .92, .3, [.9, -.5, 0]) } });
      [[-.13, .1, .13, .5], [.12, -.06, .14, -.5], [.0, .22, .1, .2], [-.03, -.16, .15, -.2]].forEach(([x, y, z, a], i) => lalat3(V3.add(B.pusat, [x, y, z]), { s: .17, t, id: i, hinggap: 1, yaw: a, mulut: 'senyum' })); kerumun3(V3.add(B.pusat, [0, .06, .05]), 7, t, { r: .33, s: .13, seed: 21 });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'PLASTIK ISI AIR,', l2: 'LALATNYA KABUR?', s1: 104, s2: 108, title: 'Plastik isi air digantung, lalatnya kabur?', ts: 50, cropY: 560,
});

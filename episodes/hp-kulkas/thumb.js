// Thumbnail VERSI 3D episode HP panas masuk kulkas. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, f = EM(0, [[0, land ? 'kaget' : 'licik', { look: [-.6, .3] }]], 99);
    draw3d(ctx, kam(0, [[0, land ? [-.2, 1.2, 2.7, -.24, 1.0, -.3, 40] : [-.2, 1.35, 2.6, -.27, .86, -.4, 40]]]), () => {
      dapurH(t, { door: .92 }); telurRak(t, i => lirik(.8, 0, i === 3 ? 'o' : 'flat'));
      const p = land ? [-.6, .98, .12] : [-.44, .98, .1], H = hpMuka(hpDi(p, .2, -.05, -.12), land ? .5 : .42, { eyes: 'wide', mouth: 'teeth', look: [.2, 0] }, .95, t, 'T'); orang({ x: land ? .2 : .08, z: -.16, yaw: -.3, t, face: f, headYaw: -.1, arms: { R: ke(H.pt(150, 90, 0), [.8, -.7, .2], 2.8), L: lok(.3, .95, .28, [.9, -.6, 0]) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'HP PANAS, MASUK', l2: 'KULKAS AJA?', s1: 92, s2: 122, title: 'HP panas dimasukin kulkas?', ts: 62, cropY: 575,
});

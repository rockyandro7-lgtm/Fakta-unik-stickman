// Thumbnail VERSI 3D episode Madu disemutin. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, f = EM(0, [[0, 'kaget', { look: land ? [-.8, .3] : [0, .8] }]], 99);
    draw3d(ctx, kam(0, [[0, land ? camS(0, .05, .02) : [0, 1.35, 2.4, 0, .9, .1, 40]]]), () => {
      dapurM(t); const J = land ? M4.chain(M4.T(-.36, .9, .35), M4.RZ(.06), M4.S(1.7)) : M4.chain(M4.T(0, MY, .32), M4.S(1.35)); if (!land) meja3d(0, { w: 1.3 }); toplesM3(J, { kelas: 0, harga: ' ', id: 'thumb', label: (c, w, H) => { text(c, 'MADU', w / 2, H / 2, 150, '#d2691e', '#fff', 0); } }); semutTempel(J, t, 13, { s: land ? .1 : .085 }); if (!land) barisSemut(jalurToples(-.6, .5, 0, .32, MY, { a: -.5, r: TP.r * 1.35 }).slice(0, 7), t, { n: 8, s: .08 });
      orang({ x: land ? .42 : 0, z: land ? -.1 : SMZ, yaw: land ? -.12 : 0, t, face: f, headYaw: land ? -.1 : 0, headPitch: land ? 0 : .06, arms: { L: lok(.38, 1.03, .22, [.9, -.6, 0]), R: lok(.38, 1.03, .22, [.9, -.6, 0]) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'MADU DISEMUTIN,', l2: 'BERARTI PALSU?', s1: 92, s2: 112, title: 'Madu disemutin, berarti palsu?', ts: 58, cropY: 575,
});

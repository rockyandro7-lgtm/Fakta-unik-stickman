// Thumbnail VERSI 3D episode Tomcat. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, bx = land ? .24 : .3, bz = .05, f = EM(0, [[0, 'kaget', { look: [-.8, .3] }]], 99); let B;
    draw3d(ctx, kam(0, [[0, camS(land ? .0 : .02, cam.k, .08)]]), () => {
      kamarT(t, { malam: 0 }); B = orang({ x: bx, z: bz, yaw: -.05, t, face: f, headTilt: .16, arms: { L: ke([bx - .56, .84, bz + .3], [.5, -1, 0]), R: lok(.34, 1.0, .25, [.8, -.6, 0]) } });
      lepuhLeher(B, 1.35); const h = B.hand.L; tomcat3(M4.chain(M4.T(V3.add(h, [.02, .07, .03])), M4.RY(.15), M4.RX(.55), M4.S(.38)), { t, s: .38 });
    });
    const p = G3.project(titikDunia(B, titikLeher(.95, .2, .9))); scr(ctx, c => { circle(c, p[0] + 14, p[1], land ? 84 : 100); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 15; c.strokeStyle = '#ff4a3a'; c.stroke(); });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'TOMCAT DITEPOK,', l2: 'BESOKNYA MELEPUH?', s1: 98, s2: 92, title: 'Tomcat ditepok, kok besoknya melepuh?', ts: 52, cropY: 650,
});

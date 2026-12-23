// Thumbnail VERSI 3D episode Petir + HP. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 3.3, bx = cam.k < 0 ? .3 : .36, bz = .05, f = EM(0, [[0, 'kaget', { look: [-.6, -.1] }]], 99), land = cam.k < 0, HX = land ? -.3 : -.22; let H, B;
    draw3d(ctx, kam(0, [[0, camS(land ? .05 : .05, cam.k, .06)]]), () => {
      ruangB(t, { kilat: .5, bolt: 2, sofa: true });
      const M = M4.chain(M4.T(HX, 1.32, .75), M4.RY(.2), M4.RZ(.28));
      H = hp3d(M, { key: 'budi', col: APP.caseB, h: land ? .56 : .5, t, isi: c => isiObrol(c, t), pct: 80, jam: '16.05', terang: .4, glowR: 420 });
      B = orang({ x: bx, z: bz, yaw: -.35, t, tt: 0, face: f, hop: [-.12], hopH: .16, hopArm: 0, headYaw: -.1, arms: { L: ke([HX + .16, 1.05, .6]), R: ke([bx + .3, 1.42, bz + .1], [.8, -.4, .2]) } });
    });
    cuacaLayar(ctx, .12, .3);
    const p = G3.project([HX - .02, land ? 1.62 : 1.58, .75]);
    scr(ctx, c => { petir2(c, p[0] - 40, p[1] - 330, p[0] + 10, p[1] + 25, { w: 26, seed: 4, cabang: 2 }); burst(c, p[0] + 10, p[1] + 25, 88, 10, '#fff3a0', 3); });
  },
  camS: { k: .2 }, camL: { k: -.2 }, l1: 'ADA PETIR, HP', l2: 'HARUS DIMATIIN?', s1: 104, s2: 104, title: 'Ada petir, HP harus dimatiin?', ts: 58, cropY: 525,
});

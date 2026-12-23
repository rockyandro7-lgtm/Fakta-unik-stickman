// Thumbnail VERSI 3D episode Telur berdarah. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, f = EM(0, [[0, 'kaget', { look: land ? [-.8, .4] : [0, .8] }]], 99); let cp, T = null;
    draw3d(ctx, kam(0, [[0, land ? camS(PX, -.02, .06) : [PX, 1.85, 2.35, PX, .8, .1, 40]]]), () => {
      dapur3d(t);
      if (land) { // wajan diangkat miring ke kamera, gagangnya dipegang Budi
        T = M4.chain(M4.T(PX - .42, 1.14, .35), M4.RX(.95), M4.S(1.25), M4.T(-PX, -WJ.y, -.3)); const add = G3.add; G3.add = it => add(Object.assign({}, it, { M: M4.mul(T, it.M) })); wajan3(PX, .3); cp = ceplok3(PX, .3, { darah: 1, t }); G3.add = add;
        orang({ x: PX + .34, z: -.1, yaw: -.1, t, face: f, headYaw: -.1, arms: { L: ke(M4.pt(T, [PX + .42, WJ.y + .085, .53]), [.6, -.8, 0], 2.4), R: lok(.38, 1.02, .24, [.9, -.6, 0]) } });
      } else { meja3d(TX0, { w: 1.35 }); kompor3(PX, .3, 0, t); wajan3(PX, .3); cp = ceplok3(PX, .3, { darah: 1, t }); orang({ x: PX - .02, z: BZ - .04, yaw: 0, t, face: f, headPitch: -.1, arms: { L: lok(.44, 1.02, .24, [.9, -.6, 0]), R: lok(.44, 1.02, .24, [.9, -.6, 0]) } }); }
    });
    const p = G3.project(T ? M4.pt(T, cp.darah) : cp.darah); scr(ctx, c => { circle(c, p[0], p[1], land ? 62 : 84); c.lineWidth = land ? 20 : 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = land ? 11 : 15; c.strokeStyle = '#ff3b3b'; c.stroke(); });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'TELUR ADA DARAHNYA,', l2: 'CALON ANAK AYAM?', s1: 84, s2: 100, title: 'Telur ada darahnya, calon anak ayam?', ts: 52, cropY: 575,
});

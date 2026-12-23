// Thumbnail VERSI 3D episode Jambu isinya ulat. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, f = EM(0, [[0, 'kaget', { look: [.7, .5] }]], 99), x = land ? .42 : -.16, jx = land ? -.42 : .2;
    draw3d(ctx, kam(0, [[0, land ? camS(0, .02, .06) : [0, 1.35, 2.75, 0, .98, 0, 40]]]), () => {
      kebunJ(t, { pohon: !land }); const J = M4.chain(M4.T(jx, land ? .98 : .86, .5), M4.RY(-.05)); jambu3(J, land ? .27 : .22, { gigit: 1, t });
      for (const [i, m, b, dx] of [[1, land ? .1 : .05, 1.6, 0]]) ulatKeluar3(M4.pt(J, [dx, 0, land ? .275 : .225]), 1, { t: t + i, id: i, miring: m, bend: b, f: i % 2 ? mukaUlatK : mukaUlat, L: land ? .42 : .36, r: land ? .055 : .048 });
      orang({ x, z: land ? -.1 : -.12, yaw: land ? -.12 : .12, t, face: Object.assign({}, f, { look: land ? [-.8, .3] : [.7, .6] }), headYaw: land ? -.15 : .1, arms: { L: land ? ke(M4.pt(J, [.2, -.2, -.05]), [.8, -.7, 0], 2.6) : lok(.38, 1.02, .24, [.9, -.6, 0]), R: land ? lok(.38, 1.02, .24, [.9, -.6, 0]) : ke(M4.pt(J, [.16, -.16, -.05]), [.8, -.7, 0], 2.4) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'JAMBUNYA MULUS,', l2: 'KOK ISINYA ULAT?', s1: 92, s2: 104, title: 'Jambunya mulus, kok isinya ulat?', ts: 56, cropY: 575,
});

// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 60.4, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.0, 1.02, -.35, 3.7, .1, .04) : lht(-.02, .8, -.35, 3.3, .1, .05)]]), () => {
      RT(t); tvBola(TX, TZ, TY, t); const x = BX - .1; dekat({ x, t, face: EM(0, [[0, 'takjub', { look: [.7, 0] }]], 99), arms: { L: ke([x + .4, .84, -.16], [.6, -.5, 0], 2.3), R: ke([x + .44, .84, -.4], [.6, -.5, 0], 2.3) } });
      orang({ P: IBU3, x: -.72, z: -.56, yaw: .7, t, pitch: -.08, face: EXPR.ngeden, arms: { R: ke([x - .1, .78, -.42], [.6, -.5, 0], 2.4), L: ke([x - .14, .66, -.3], [.6, -.5, 0], 2.4) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'NONTON TV KEDEKETAN,', l2: 'MATA RUSAK?', s1: 78, s2: 124, title: 'Nonton TV kedeketan bikin mata rusak?', ts: 53, cropY: 580,
});

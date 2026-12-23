// Thumbnail VERSI 3D episode Baterai dijemur. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, f = EM(0, [[0, 'bangga']], 99);
    draw3d(ctx, kam(0, [[0, land ? camS(0, .05, .02) : [0, 1.6, 2.7, 0, .95, 0, 40]]]), () => {
      halB(t, { rumah: 0 }); matahari3(land ? -.86 : .42, land ? 1.42 : 1.82, land ? -.6 : -1.0, land ? .24 : .22, t, suryaF);
      if (land) { for (const [x, i, h] of [[-.34, 1, .33]]) baterai3(M4.chain(M4.T(x, 1.12, .3), M4.RZ(i ? -.08 : .1)), h, { f: i ? { eyes: 'half', mouth: 'flat' } : { eyes: 'half', mouth: 'wobble' }, id: i, t }); orang({ x: .42, z: -.1, yaw: -.15, t, face: f, arms: { R: lok(.38, 1.05, .22, [.9, -.6, 0]), L: lok(.38, 1.05, .22, [.9, -.6, 0]) } }); }
      else { mejaTampah(t); for (const [u, v, i] of [[-.42, 0, 0], [.0, .0, 1], [.42, 0, 2]]) jajar(u, v, .17, { y: .08 * (i - 1), f: { eyes: 'half', mouth: i === 1 ? 'wobble' : 'flat' }, id: i, t }); orang({ x: 0, z: JZB, yaw: 0, t, face: f, arms: { L: lok(.36, 1.05, .22, [.9, -.6, 0]), R: lok(.36, 1.05, .22, [.9, -.6, 0]) } }); }
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'BATERAI DIJEMUR,', l2: 'KEISI LAGI?', s1: 88, s2: 128, title: 'Baterai remote dijemur, keisi lagi?', ts: 54, cropY: 575,
});

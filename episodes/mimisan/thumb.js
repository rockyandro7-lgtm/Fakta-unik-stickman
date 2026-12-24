// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, ...[land ? lht(.02, 1.02, -.3, 3.1, .06, .05) : lht(-.05, 1.02, -.3, 2.75, .06, .05)]]]), () => {
      kls(t, 9); const B = budiM(t, { headPitch: -.3, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .3 }, arms: dua(lok(.38, .84, .24)) }); mimisan3(B.HM, 1);
      orang(Object.assign({ P: DODO3, t, face: { eyes: 'wide', mouth: 'teeth', browAng: -.3, talk: .8 }, arms: { L: lok(.24, 1.42, .1, [1, -.2, 0]), R: LG.atas } }, DD));
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'MIMISAN,', l2: 'HARUS NDONGAK?', s1: 128, s2: 112, title: 'Mimisan, kepalanya harus ndongak?', ts: 60, cropY: 520,
});

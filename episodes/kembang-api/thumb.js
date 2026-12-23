// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 41.2, land = cam.k < 0; let T;
    draw3d(ctx, kam(0, [[0, land ? lht(.12, .8, 0, 4.4, .1, .0) : lht(.12, .66, 0, 2.75, .1, .0)]]), () => { halamanTB(t, { kubah: 1 }); T = tabung3(M4.T(FX), { t, f: { eyes: 'half', mouth: 'smirk', browAng: -.4, look: [-.7, -.6] } });
      budi({ x: -.2, z: -.36, yaw: .5, pitch: .55, headPitch: -.2, t, face: { eyes: 'wide', mouth: 'o', browUp: .5, look: [.5, .6] }, arms: { L: lok(.17, .36, .2, [1, -.1, -.3]), R: lok(.17, .36, .2, [1, -.1, -.3]) } }); });
    asapTipis(ctx, T.ujung, t, .9);
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'KEMBANG API MATI,', l2: 'AMAN DITENGOK?', s1: 90, s2: 108, title: 'Kembang api nggak jadi nyala, aman didekati?', ts: 47, cropY: 690,
});

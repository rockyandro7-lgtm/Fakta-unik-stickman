// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 60.3, land = cam.k < 0; let B;
    draw3d(ctx, kam(0, [[0, land ? lht(0, 1.08, -.2, 3.0, .05, .02) : lht(0, .88, -.2, 2.3, .05, .02)]]), () => { RF(t); B = orang({ x: 0, z: -.2, yaw: 0, t, face: { eyes: 'wide', mouth: 'wobble', browAng: .4, look: [.6, -.4] }, arms: { L: lok(.36, 1.2, .2, [1, .1, 0]), R: lok(.3, .8, .25, [1, -.4, 0]) } }); });
    bentolMuka(ctx, B.head, 12);
    for (const [x, y, z, s, i] of [[-.46, 1.5, .1, 1.0, 1], [.46, 1.42, .15, 1.15, 2], [.46, 1.02, .3, .9, 3], [-.5, .95, .25, .85, 4], [.1, 1.62, .3, .8, 5]]) nyamuk3(ctx, [x * (land ? .98 : .72), y - (land ? .04 : .0), z], { s: s * 1.35, t: t + i, dir: x > 0 ? -1 : 1, f: { eyes: 'half', mouth: 'smirk', browAng: -.3 }, face: { eyes: 'half', mouth: 'smirk', browAng: -.3 } });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'UDAH DIFOGGING,', l2: 'KOK MASIH BANYAK?', s1: 94, s2: 94, title: 'Udah difogging, kok nyamuknya masih banyak?', ts: 47, cropY: 600,
});

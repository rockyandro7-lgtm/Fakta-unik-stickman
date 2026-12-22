// Thumbnail VERSI 3D episode Nyamuk ngiung. Jalankan dari folder episode: node thumb.js (thumb_base memakai GPU otomatis;
// di Windows set NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 3.2, fB = EM(0, [[0, 'meringis', { eyes: 'squint', look: [-.9, -.1], sweat: 1 }]], 99);
    draw3d(ctx, kam(0, [[0, camTop(cam.k)]]), () => { kamar3d(t, { who: 'B', selimut: false, night: true }); rebah3d({ P: BUDI3, who: 'B', t, face: fB }); });
    malamKamar(ctx);
    const e = G3.project(V3.add(KUP, [.02, .04, 0]));
    ngiungGel(ctx, e[0] - 10, e[1], 1, t, 210);
    drawNyamuk(ctx, e[0] - 10, e[1], 1.25, { t, flip: -1, face: EM(0, [[0, 'licik']], 98) });
    sfxS(ctx, 'NGIIING!', clamp(e[0] + 60, 300, 780), e[1] - 400, 120, 1, '#fff', -.1);
  },
  camS: { k: .8 }, camL: { k: .85 }, l1: 'NYAMUK SENGAJA', l2: 'NGIUNG DI KUPING?', s1: 88, s2: 92, title: 'Nyamuk sengaja ngiung di kuping?', ts: 54, cropY: 300,
});

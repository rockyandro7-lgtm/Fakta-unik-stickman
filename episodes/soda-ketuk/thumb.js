// Thumbnail VERSI 3D episode Soda diketuk. Jalankan dari folder episode: node thumb.js (thumb_base memakai GPU otomatis;
// di Windows set NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 3.3, fB = EM(0, [[0, 'meringis', { eyes: 'squint' }]], 99);
    let P;
    draw3d(ctx, kam(0, [[0, camS(.95, cam.k, -.03)]]), () => { dapur3d(t); genangan3d(BD[0] + .12, BD[1] + .4, .4, 1); kresek3d(M4.T(KRS_H), { n: 4 }); P = pegang({ x: BD[0], z: BD[1], yaw: .1, t, face: fB, buka: 1, tap: 1, lean: -.06 }); });
    nyembur(ctx, P, 1, .3, t, { w: 140 });
    basah(ctx, P.B, 1);
    hitungan(ctx, '30x', 1, '#ffd23a', 0, { x: 820, y: 650, s: 1.1 });
  },
  camS: { k: .5 }, camL: { k: -.5 }, l1: 'DIKETUK BIAR', l2: 'NGGAK MUNCRAT?', s1: 100, s2: 98, title: 'Kaleng soda diketuk biar nggak muncrat?', ts: 52, cropY: 500,
});

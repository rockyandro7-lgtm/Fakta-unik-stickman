// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.02, .96, .1, 4.5, .03, .02) : lht(.04, .96, .1, 3.0, .04, .02)]]), () => {
      ruangPolos('#ffe0a8', '#c98b58', { motif: 'garis' }); const p = [.28, 1.04, .36]; hpG(hpM(p, -.55, 1.2), 1.25, t, { f: { eyes: 'wide', mouth: 'o', sweat: 1 } }); orang({ x: -.3, z: .1, yaw: .25, t, face: { eyes: 'wide', mouth: 'o', browAng: .4, look: [.8, 0] }, arms: pegH(p, 1.15) });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'HP KEMBUNG,', l2: 'MASIH DIPAKAI?', s1: 118, s2: 104, title: 'HP kembung, masih dipakai?', ts: 62, cropY: 520,
});

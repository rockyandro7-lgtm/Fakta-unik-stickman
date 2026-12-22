// Thumbnail VERSI 3D episode Cegukan. Jalankan dari folder episode: node thumb.js (thumb_base memakai GPU otomatis;
// di Windows set NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 3.3, fB = EM(0, [[0, 'kaget', { look: [.3, 0] }]], 99), fR = EM(0, [[0, 'licik', { look: [-.8, 0] }]], 98);
    let P, B;
    draw3d(ctx, kam(0, [[0, camS(.8, cam.k, -.02)]]), () => {
      dapurC(t, { mood: 'kaget' });
      B = orang({ x: BD[0], z: BD[1], yaw: .12, t, tt: 0, face: fB, hop: [-.12], hopH: .2, hopArm: .2 });
      P = pukulPanci({ P: RANI3, x: RD[0], z: RD[1], yaw: -.5, t, tt: 0, face: fR, hits: [-.02] });
    });
    const a = G3.project(P.p.tengah), h = kepalaScr(B.head);
    if (cam.k > 0) scr(ctx, c => { bintangPukul(c, a[0], a[1], .35, 130, 10, '#fff'); });
    sfxS(ctx, 'HIK!', (h[0] + a[0]) / 2 + h[2] * .82, h[1] - h[2] * .55, 128, 1, CG.hik, .1);
  },
  camS: { k: .16 }, camL: { k: -.5 }, l1: 'CEGUKAN HARUS', l2: 'DIKAGETIN?', s1: 100, s2: 116, title: 'Cegukan harus dikagetin biar hilang?', ts: 54, cropY: 500,
});

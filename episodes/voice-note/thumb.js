// Thumbnail VERSI 3D episode Voice note. Jalankan dari folder episode: node thumb.js (thumb_base memakai GPU otomatis;
// di Windows set NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 3.4, fB = EM(0, [[0, 'meringis', { eyes: 'squint', sweat: 1 }]], 99);
    let S;
    draw3d(ctx, kam(0, [[0, camK(cam.k, cam.dx)]]), () => { kamar3d(40 + t, { who: 'B' }); S = duduk({ t: 40 + t, face: fB, kuping: 1, jatuh: 1, hpo: { isi: cc => isiVN(cc, { main: true, p: .45, dur: '0:07', t }) } }); });
    gelHP(ctx, S.h, 1, t, 'cempreng', { spread: Math.PI, len: 300, n: 5 });
    const h = kepalaScr(S.B.head);
    sfxS(ctx, 'CEMPRENG?!', 540, h[1] - h[2] * 1.9, 104, 1, '#fff', -.08);
  },
  camS: { k: .5, dx: -.22 }, camL: { k: -.35, dx: -.22 }, l1: 'SUARA SENDIRI', l2: 'KOK CEMPRENG?', s1: 100, s2: 116, title: 'Suara sendiri di voice note kok cempreng?', ts: 50, cropY: 450,
});

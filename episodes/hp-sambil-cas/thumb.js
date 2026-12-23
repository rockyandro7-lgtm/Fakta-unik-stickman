// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 82.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(1.42, 1.07, -.3, 2.95, .03, .03) : lht(1.36, .98, -.35, 2.7, .02, .05)]]), () => {
      ruang3d(t, RC); const P = [1.12, 1.02, -.06], H = hpKabel(t, P, V3.lerp(KEP, [1.36, 1.3, 3], .7), { ke: casanDinding(), roll: .08, panas: 1, terang: .5, h: .4 }), pg = pegangHP(H);
      const B = orang(Object.assign({}, DUD, { x: 1.54, t, headYaw: -.1, face: { eyes: 'wide', mouth: 'teeth', browUp: .9, browAng: .5, look: [-.8, .3], sweat: 1 }, arms: { L: ke(pg.L, [-.6, -.7, .2], 2.6), R: ke(pg.R, [.9, -.7, 0], 2.6) } })); dalamHelm(B, 0);
    });
    if (!land) panasS(ctx, [1.1, 1.3, -.05], t, 1, { s: .8 });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'SAMBIL DICAS,', l2: 'MELEDAK?!', s1: 116, s2: 140, title: 'Main HP sambil dicas, bisa meledak?', ts: 56, cropY: 600,
});

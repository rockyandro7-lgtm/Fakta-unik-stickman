// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(-.5, .98, -.5, 7.3, .05, .02) : lht(-.9, 1.28, -.5, 2.75, .05, .03)]]), () => {
      kamarAC(t, { sit: DK, f: sedihAC }); const g = [DK[0], 1.47, DK[1] + .02]; for (const k of [.25, .7]) bl3(M4.T(lerp(bibirAC[0], g[0], k), lerp(bibirAC[1], 1.64, k * k), lerp(bibirAC[2], g[2], k)), .034, .05, .034, '#6fd0ff', { line: .006, rim: .8 });
      budiD(t, { hat: null, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .4, look: [0, -.8] }, arms: dua(ke([DK[0], 1.5, DK[1] + .05], [1, .2, 0], 2.2)) }); mangkokP(M4.T(g), 1);
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'AC NETES AIR,', l2: 'FREON HABIS?', s1: 128, s2: 128, title: 'AC netes air, freonnya habis?', ts: 66, cropY: 520,
});

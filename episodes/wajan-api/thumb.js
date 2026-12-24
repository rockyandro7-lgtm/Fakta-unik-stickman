// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.02, .98, -.2, 5.2, .05, .02) : lht(-.04, .84, -.2, 4.0, .06, .03)]]), () => {
      setApi(t, 1.35, { eyes: 'half', mouth: 'grin', browAng: -.5, look: [-.7, 0] }, { rak: false });
      const g = [land ? -.02 : -.04, land ? .92 : .86, .32]; orang({ x: land ? -.62 : -.44, z: .1, yaw: .2, t, face: { eyes: 'wide', mouth: 'teeth', browAng: .6, look: [.8, 0] }, arms: { L: LG.kepala, R: ke([g[0] - .3, g[1] + .14, g[2]], [1, -.3, 0], 2.2) } }); gayungW(g, t, { g: -1, s: 1.0 });
    });
    pijar(ctx, [WJ.x, 1.1, WJ.z], .8, 700);
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'WAJAN KEBAKAR,', l2: 'SIRAM AIR?', s1: 112, s2: 130, title: 'Wajan kebakar, siram air?', ts: 72, cropY: 520,
});

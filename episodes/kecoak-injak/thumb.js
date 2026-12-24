// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.4, .98, 0, 4.2, .04, .0) : lht(.36, .54, 0, 3.6, .06, -.02)]]), () => {
      dpr(t); budiAngkat(t, .95, { x: .02, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .4, look: [.5, .8] } });
      const y = land ? .72 : 0, k = land ? 1.0 : .7; kecoak3([.72, y, .5], .1, k, t, { f: { eyes: 'smug', mouth: 'grin' } }); kakiK([.72, y + (land ? .72 : .56), .5], 1.9, { col: KS, miring: -.12, dx: -.3 });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'KECOAK DIINJAK,', l2: 'TELURNYA NYEBAR?', s1: 108, s2: 100, title: 'Kecoak diinjak, telurnya nyebar?', ts: 62, cropY: 520,
});

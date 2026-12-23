// Thumbnail VERSI 3D episode Korek kuping. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 3.3, land = cam.k < 0, bx = land ? .1 : .14, f = EM(0, [[0, 'meringis', { eyes: 'flinch', sweat: 1 }]], 99);
    draw3d(ctx, kam(0, [[0, camS(land ? -.02 : .0, cam.k, .08)]]), () => {
      ruangK(t); nakas3(-.62, .0, { bekas: 5 });
      const s = -1, hd = { tilt: .2 }, pj = .5, dl = .08, B = orangK({ x: bx, z: .05, yaw: -.12, t, face: f, headTilt: .2, arms: { L: lenganK(s, (pj - dl) * .7, hd), R: lok(.4, 1.05, .25, [.8, -.6, 0]) }, kup: { merah: { L: 1 } } });
      korekDiKuping(B, s, dl, { pj, r: 1.9, kotor: 0 });
    });
  },
  camS: { k: .55 }, camL: { k: -.1 }, l1: 'KUPING DIKOREK,', l2: 'MAKIN BUDEK?', s1: 98, s2: 116, title: 'Kuping dikorek tiap hari, kok makin budek?', ts: 50, cropY: 575,
});

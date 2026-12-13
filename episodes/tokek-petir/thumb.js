// Thumbnail episode Digigit tokek. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2, x = 330; ruangT(ctx, t, cam, { lemari: false, jendela: false }); petirKecil(ctx, 840, 735, 1.15); petirKecil(ctx, 165, 715, .95);
    budiTokek(ctx, t, x, EM(0, [[0, 'kaget', { look: [.8, -.1], sweat: 1 }]], 99), [625, 850], { gs: 1.12, L: armTo(x, 1, x - 120, 880, -1), tokek: { rot: -.08, mata: 'ngotot', goyang: .6 } });
  },
  camS: { x: 500, y: 930, z: 1.3, r: 0 }, camL: { x: 520, y: 960, z: 1.0, r: 0 }, l1: 'DIGIGIT TOKEK', l2: 'NUNGGU PETIR?', s1: 116, s2: 116, title: 'Digigit tokek, lepasnya nunggu petir?', ts: 64, cropY: 640,
});

// Thumbnail episode Lalat kamar mandi. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2, x = 250, up = cam.z < 1 ? 190 : 0; kmLK(ctx, t, cam); lalatLK(ctx, 700, 830, 1.5, { t, face: LKF.smug, tetes: 1 });
    ctx.save(); ctx.translate(0, -up); tokoh(ctx, t, BUDI, x, { eyes: 'wide', mouth: 'teeth', browAng: -.3, look: [.8, -.5] }, { L: [.6, -.5], R: armTo(x, 1, x + 150, 1230, 1) }); gayungLK(ctx, x + 150, 1230, .9, -.1, 1); handDot(ctx, x + 150, 1230, 24); ctx.restore();
  },
  camS: { x: 530, y: 1060, z: 1.12, r: 0 }, camL: { x: 490, y: 1120, z: .92, r: 0 }, l1: 'DISIRAM 3x', l2: 'KOK NGGAK BASAH?', s1: 146, s2: 96, title: 'Lalat kecil ini masuk dari mana?', ts: 72, cropY: 470,
});

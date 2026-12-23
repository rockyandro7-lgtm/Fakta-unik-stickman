// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 42.3, land = cam.k < 0; let B;
    draw3d(ctx, kam(0, [[0, land ? lht(.2, 1.08, 0, 3.4, .06, .02) : lht(.12, .86, 0, 2.75, .06, .02)]]), () => { kamar3d(t, { who: 'B', selimut: false }); B = orang({ x: land ? -.12 : -.02, z: .1, yaw: .1, t, headTilt: .12, face: { eyes: 'half', blink: .2, mouth: 'wobble', browAng: .4 }, arms: { L: lok(.3, 1.34, .16, [1, -.1, 0]), R: lok(.34, .92, .3, [1, -.5, 0]) } }); benjol3(B); weker3(land ? .62 : .5, land ? .78 : .7, .35, { t, s: 1.35, jam: 15, yaw: -.15, id: 'th', dering: 1 }); });
    pusingS(ctx, B, t, 1.3);
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'HABIS BEGADANG,', l2: 'TIDUR SEHARIAN, LUNAS?', s1: 96, s2: 78, title: 'Habis begadang dibayar tidur seharian, lunas?', ts: 47, cropY: 600,
});

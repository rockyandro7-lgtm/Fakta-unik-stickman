// Thumbnail episode Kena wajan dioles odol. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2, x = 270; dapurOD(ctx, t, cam, { jendela: false, rak: false });
    tokoh(ctx, t, BUDI, x, { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [.8, -.2], sweat: 1 }, { L: armTo(x, 1, x - 92, 1000, -1), R: armTo(x, 1, 690, 1250, 1) }); mejaOD(ctx);
    tanganOD(ctx, 700, 1270, 1.45, .06, { t, odol: .96, merah: 1, denyut: 1, face: { eyes: 'flinch', mouth: 'wobble', sweat: 1 } }); panasOD(ctx, 700, 740, 1.3, t, 1);
  },
  camS: { x: 540, y: 1080, z: 1.14, r: 0 }, camL: { x: 540, y: 1110, z: .98, r: 0 }, l1: 'KENA WAJAN', l2: 'OLESIN ODOL?', s1: 142, s2: 124, title: 'Kena wajan panas, olesin odol?', ts: 74, cropY: 560,
});

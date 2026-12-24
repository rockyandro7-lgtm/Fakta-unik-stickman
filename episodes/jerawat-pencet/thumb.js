// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.06, 1.08, .1, 3.7, .03, .0) : lht(.04, .94, .1, 2.9, .04, .0)]]), () => {
      kmrJ(t); const B = budiC(t, .55, { face: { eyes: 'half', mouth: 'teeth', browAng: -.5, look: [.3, -.9] } }); jerJ(B.HM, DH, .13, t, { f: { eyes: 'wide', mouth: 'teeth' }, id: 'd' }); jerJ(B.HM, PK, .066, t, { f: { eyes: 'happy', mouth: 'grin' }, id: 'k' }); jerJ(B.HM, PN, .066, t, { f: { eyes: 'happy', mouth: 'grin' }, id: 'n' });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'JERAWAT DIPENCET,', l2: 'CEPAT KEMPES?', s1: 92, s2: 108, title: 'Jerawat dipencet, cepat kempes?', ts: 60, cropY: 520,
});

// Sampul 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 71.3, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.12, 1.02, -.3, 5.4, .04, .02) : lht(.08, .82, -.3, 3.9, .05, .03)]]), () => {
      intip(t, { f: { eyes: 'happy', mouth: 'grin', blush: true }, ttg: { x: land ? .72 : .46, arms: { L: LG.siap, R: ke([land ? 1.06 : .72, .9, -1.0], [1, -.3, 0], 2.4) } }, hp: null }); hpW([land ? 1.06 : .72, .92, -.98], t, layarL(t), { s: 1.4, key: 'n0' });
      const B = orang({ x: -.34, z: 0, yaw: .3, t, face: { eyes: 'half', mouth: 'teeth', browAng: -.5, look: [.9, -.2] }, arms: { L: LG.pinggang, R: ke([.06, .98, .3], [1, -.2, 0], 2.2) } }); hpW(B.hand.R, .3, layarM(.3), { s: 1.9, key: 'th' });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'WIFI LEMOT,', l2: 'DICOLONG TETANGGA?', s1: 138, s2: 88, title: 'WiFi lemot, dicolong tetangga?', ts: 66, cropY: 520,
});

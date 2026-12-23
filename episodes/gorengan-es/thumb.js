// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 82, land = cam.k < 0, lt = T0.be + .2, y = MY + .19;
    draw3d(ctx, kam(0, [[0, land ? lht(0, .98, .1, 3.1, .1, .06) : lht(0, .84, .1, 2.15, .1, .06)]]), () => {
      dapurG(t); meja3d(0, { w: 1.25 }); piringG3(M4.T(-.44, MY, .28), 3); gorengan3(M4.chain(M4.T(.01, y + .05, GZ + .01), M4.RZ(1.25), M4.RX(.2)), { id: 9 });
      gelasB3(M4.T([0, MY, GZ]), { es: 6, t, isi: .86, minyak: 0, naik: 1, lemak: 1, embun: 1 });
      orang({ x: 0, z: -.36, yaw: 0, t, face: EM(0, [[0, 'kaget', { look: [0, .8] }]], 99), headPitch: .08, arms: { R: lok(.36, 1.1, .3, [1, -.5, 0]), L: lok(.36, 1.1, .3, [1, -.5, 0]) } });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'GORENGAN + ES TEH,', l2: 'LEMAKNYA BEKU?', s1: 86, s2: 106, title: 'Habis gorengan minum es, lemaknya beku?', ts: 50, cropY: 580,
});

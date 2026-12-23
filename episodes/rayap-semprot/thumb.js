// Sampul VERSI 3D. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? lht(.2, .98, -.6, 3.5, .06, .03) : lht(.3, .84, -.6, 2.85, .06, .03)]]), () => {
      ruangR(t); const D = pintuR(), U = D.titik(TT[0], TT[1], .036); lubang3(M4.chain(D.D, M4.T(.46 + TT[0], TT[1], .042), M4.S(1.5)), 1, 1, 'h');
      const B = budiPintu({ x: -.12, t, face: EM(0, [[0, 'kaget', { look: [.7, .1] }]], 99), arms: { L: lok(.36, 1.1, .2, [1, -.3, 0]), R: ke(V3.add(U, V3.mul(NP, .3)), [.4, -1, .2], 2.2) } }); jari3(B.hand.R, V3.mul(NP, -1), .09, .018);
      rayap3(M4.chain(M4.T(V3.add(U, [.0, -.06, .02])), M4.RY(-.9), M4.S(.42)), { t, sk: .42, f: { eyes: 'happy', mouth: 'grin' }, jalan: 0 }); rayap3(M4.chain(M4.T(V3.add(U, [.1, .36, .1])), M4.RY(-.9), M4.S(.36)), { t: t + 1, sk: .36, id: 2, f: { eyes: 'half', mouth: 'smirk' }, jalan: 0 });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'UDAH DISEMPROT,', l2: 'KOK BALIK LAGI?', s1: 92, s2: 108, title: 'Rayap udah disemprot, kok balik lagi?', ts: 54, cropY: 520,
});

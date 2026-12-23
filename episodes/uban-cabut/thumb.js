// Thumbnail VERSI 3D episode Uban dicabut. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0;
    draw3d(ctx, kam(0, [[0, land ? [.08, 1.42, 3.8, .06, 1.12, 0, 40] : [.02, 1.42, 2.8, .02, .74, -.1, 40]]]), () => {
      rumahU(t); if (land) { const I = orang({ P: IBUR3, x: -.42, z: .1, y: .02, t, face: { eyes: 'flinch', mouth: 'teeth' }, headTilt: .06, arms: { L: lok(.24, .74, .34, [.9, -.5, 0]), R: lok(.24, .74, .34, [.9, -.5, 0]) } }); rambutIbu3(I.HM, { uban: 18 }); const d = arahU(0), P0 = M4.pt(I.HM, V3.mul(d, UB.hr * 1.05)), tip = [P0[0] + .16, P0[1] + .05, P0[2]]; const B = orang({ x: .55, z: .0, yaw: -.15, t, face: EM(0, [[0, 'licik', { look: [-.8, .2] }]], 99), arms: { L: ke([tip[0] + .13, tip[1] + .01, tip[2]], [.9, -.3, .3], 2.8), R: lok(.2, .8, .3, [.9, -.5, 0]) } }); pinset3(B.hand.L, tip); helaiU(M4.chain(M4.T(P0), m4Tegak(V3.sub(tip, P0))), 'tarik', UB.putih, V3.len(V3.sub(tip, P0)) / .11, 1); } else cabutScene({ t, fI: { eyes: 'flinch', mouth: 'teeth' }, fB: EM(0, [[0, 'licik', { look: [.1, .8] }]], 99), uban: 18, tilt: .05 });
    });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'UBAN DICABUT 1,', l2: 'TUMBUH 2?', s1: 96, s2: 140, title: 'Uban dicabut satu, tumbuh dua?', ts: 56, cropY: 575,
});

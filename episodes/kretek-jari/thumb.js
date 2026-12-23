// Thumbnail VERSI 3D episode Kretek jari. Jalankan dari folder episode: node thumb.js (NODE_PATH ke fakta-unik/engine/tools/win/node_modules).
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 80.02, land = cam.k < 0, f = EM(0, [[0, 'kaget', { look: [.6, .8] }]], 99), cx = land ? .16 : JX; let p;
    draw3d(ctx, kam(0, [[0, land ? [cx, 1.05, 3.0, cx, .98, 0, 40] : [cx, 1.02, 2.62, cx, .77, 0, 40]]]), () => {
      kamarJ(t); const pR = [JX + (land ? .42 : .2), land ? .86 : .78, .5], pL = land ? [JX - .3, .7, .3] : [JX - .26, .72, .34], s = land ? 1.5 : 1.45, M = MT(pR, -.12, s);
      orang({ x: JX - (land ? .06 : 0), z: JZ - .05, yaw: 0, t, face: f, headPitch: .05, arms: { L: ke(pL, [.9, -.8, .1], 2.3), R: ke(pR, [.9, -.8, .1], 2.3) } }); tangan3(M, -1, { merah: { 1: 1 } }); tangan3(MT(pL, .2, 1.2), 1); p = G3.project(ujungJ(M, 1, -1, 1));
    });
    scr(ctx, c => { for (let i = 0; i < 5; i++) { const a = -Math.PI * (.16 + i * .17), r = land ? 46 : 54, q = r + (land ? 46 : 54), P = [[r, q, 26, INK], [r, q, 14, '#ff4a3a']]; for (const [u, v, w, k] of P) line(c, p[0] + Math.cos(a) * u, p[1] + Math.sin(a) * u, p[0] + Math.cos(a) * v, p[1] + Math.sin(a) * v, w, k); } });
  },
  camS: { k: .55 }, camL: { k: -.2 }, l1: 'JARI DIKRETEKIN TERUS,', l2: 'NANTI REMATIK?', s1: 78, s2: 112, title: 'Jari dikretekin terus, nanti rematik?', ts: 52, cropY: 575,
});

// ---------- kebun3d.js: set HALAMAN/KEBUN 3D bersama (23-12-2026), dipakai Jambu berulat, Baterai dijemur, Madu disemutin ----------
// Lantai rumput y = 0. o: { tanah, sore 0..1, pagar, rumah, bunga, matahari: [x, y] | null, awan }
const KBN = { rumput: '#7ec66a', rumput2: '#4f9a48', pagar: '#d9a05b', pagarDk: '#c98b4e', batang: '#9a6a3c', daun: ['#4fae5a', '#3f9a4e', '#67c06a', '#58b45c'] };
function kebun3d(t, o = {}) {
  const so = clamp(o.sore || 0), A = it => G3.add(it), SP = G3.mesh.sphere();
  const sky = G3.tex('kb:langit', 900, 900, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, mixC('#62baf0', '#f08a5a', so)); g.addColorStop(1, mixC('#e2f5ff', '#ffe0a0', so)); c.fillStyle = g; c.fillRect(0, 0, w, h);
    if (o.matahari) { const [x, y] = o.matahari; for (const [r, a] of [[120, .22], [92, .35], [66, 1]]) { circle(c, x * w, y * h, r); c.fillStyle = a === 1 ? mixC('#ffd84a', '#ff9a3c', so) : `rgba(255,236,150,${a})`; c.fill(); } }
    c.fillStyle = mixC('#ffffff', '#ffd9b8', so); for (const [x, y, r] of [[160, 470, 40], [208, 452, 54], [262, 474, 40], [560, 400, 32], [606, 386, 46], [652, 404, 34], [800, 520, 34], [842, 506, 44]]) { circle(c, (x + t * 6) % (w + 100) - 40, y, r); c.fill(); }
  }, true);
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.2, -4), M4.S(10, 8, 1)), mode: 1, tex: sky, col: '#bfe6f8', flat: 1, recv: false, cast: false, s0: -1, s1: -.9 });
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 0), M4.RX(-Math.PI / 2), M4.S(14, 9, 1)), col: o.tanah || KBN.rumput, cast: false, s0: -1, s1: -.9 });
  for (const [x, z, r] of [[-2.2, -3.2, .8], [-1.1, -3.4, .62], [2.1, -3.2, .85], [1.1, -3.4, .6], [.1, -3.6, .7]]) A({ mesh: SP, M: M4.chain(M4.T(x, .1, z), M4.S(r, r * .8, r * .5)), col: '#6fbd78', line: .01 });
  if (o.pagar !== false) { for (let i = 0; i < 17; i++) A({ mesh: G3.mesh.rbox(.24, .82, .05, .02), M: M4.T(-2.3 + i * .29, .41, -2.0), col: i % 2 ? KBN.pagar : KBN.pagarDk, line: .009 }); for (const y of [.24, .62]) A({ mesh: G3.mesh.rbox(5.2, .07, .03, .01), M: M4.T(0, y, -1.96), col: '#b97b42', line: .007 }); }
  if (o.rumah) { const s = o.rumah === true ? 1 : o.rumah, x = s * 1.75; A({ mesh: G3.mesh.rbox(1.5, 2.5, .3, .02), M: M4.T(x, 1.25, -1.7), col: '#ffe3b0', line: .012 }); A({ mesh: G3.mesh.rbox(1.9, .16, .9, .03), M: M4.chain(M4.T(x, 2.5, -1.45), M4.RX(.25)), col: '#c9503f', line: .012 }); A({ mesh: G3.mesh.rbox(.62, 1.35, .05, .02), M: M4.T(x - s * .3, .68, -1.54), col: '#2fa39b', line: .01 }); A({ mesh: SP, M: M4.chain(M4.T(x - s * .08, .66, -1.5), M4.S(.03)), col: '#ffd23a', line: .006 }); }
  const r = rng(12); for (let i = 0; i < 34; i++) { const x = -2.1 + r() * 4.2, z = -1.7 + r() * 2.5; A({ mesh: G3.mesh.tube(), M: M4.seg([x, 0, z], [x + (r() - .5) * .05 + Math.sin(t * 1.4 + i) * .008, .06 + r() * .05, z], .008), col: KBN.rumput2, recv: false, cast: false }); }
  if (o.bunga) { const q = rng(31); for (let i = 0; i < 26; i++) { const x = -2.0 + q() * 4.0, z = -1.8 + q() * 1.5, h = .12 + q() * .12, col = ['#ff7aa8', '#ffd23a', '#ffffff', '#b18cf0'][i % 4]; A({ mesh: G3.mesh.tube(), M: M4.seg([x, 0, z], [x, h, z], .008), col: '#4f9a48', recv: false }); A({ mesh: SP, M: M4.chain(M4.T(x, h, z), M4.S(.042, .03, .042)), col, line: .006 }); A({ mesh: SP, M: M4.chain(M4.T(x, h + .02, z + .015), M4.S(.017)), col: '#ff9a3c', recv: false }); } }
}
// pohon rimbun. o: { t, buah(fungsi menggambar buah setelah pohon), rendah (dahan ke kanan depan) }
function pohon3d(x, z, o = {}) {
  const SP = G3.mesh.sphere(), T3 = G3.mesh.tube(), t = o.t || 0, A = it => G3.add(it), sw = Math.sin(t * 1.1) * .012;
  A({ mesh: G3.mesh.lathe('kb:batang', [[.16, 0], [.12, .12], [.1, .7], [.085, 1.5], [0, 1.52]]), M: M4.T(x, 0, z), col: KBN.batang, line: .012, rim: .2 });
  A({ mesh: T3, M: M4.seg([x, 1.2, z], [x + .52, 1.72, z + .22], .045), col: KBN.batang, line: .01 }); A({ mesh: T3, M: M4.seg([x, 1.25, z], [x - .5, 1.75, z + .1], .045), col: KBN.batang, line: .01 });
  [[0, 2.35, 0, .62], [-.55, 2.1, .06, .46], [.56, 2.08, .12, .47], [-.3, 2.62, -.05, .42], [.34, 2.64, -.02, .44], [0, 2.0, .28, .36]].forEach(([dx, y, dz, r], i) => A({ mesh: SP, M: M4.chain(M4.T(x + dx + sw * (1 + i % 3), y, z + dz), M4.S(r, r * .82, r * .8)), col: KBN.daun[i % 4], line: .013, rim: .18 }));
  const q = rng(7); for (let i = 0; i < 16; i++) { const a = q() * TAU, d = .3 + q() * .55, y = 1.8 + q() * .9; A({ mesh: SP, M: M4.chain(M4.T(x + Math.cos(a) * d, y, z + .34 + q() * .14), M4.RZ(q() * 3), M4.S(.07, .028, .02)), col: '#8fd77a', line: .005, recv: false }); }
  bayang3(x, 0, z, .8, .5, .3);
}

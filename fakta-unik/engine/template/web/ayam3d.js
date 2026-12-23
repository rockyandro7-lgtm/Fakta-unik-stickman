// ---------- ayam3d.js: ayam betina 3D (23-12-2026), dipakai Korek kuping dan Telur berdarah ----------
// M = titik kaki/alas ayam, menghadap +X lokal. o: { t, kepak 0..1, kepala: [yaw, angguk], col, kedip, duduk (tanpa kaki), jago (jengger besar + ekor panjang) }
const AYP = { putih: '#fffdf6', sayap: '#efe6d6', jengger: '#e8413a', paruh: '#ffb52e', kaki: '#f2a03a' };
function ayam3d(M, o = {}) {
  const t = o.t || 0, kp = clamp(o.kepak || 0), col = o.col || AYP.putih, A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it)), SP = G3.mesh.sphere(), kk = o.duduk ? 0 : .13;
  if (!o.duduk) for (const s of [-1, 1]) { const g = o.gantung ? Math.sin(t * 13 + s) * .05 : 0; const a = M4.pt(M, [0, .16, s * .055]), b = M4.pt(M, [g, .012, s * .06]); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, .011), col: AYP.kaki, line: .006 }); for (const d of [-.6, 0, .6]) { const e = M4.pt(M, [g + .055 * Math.cos(d), .008, s * .06 + .055 * Math.sin(d)]); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(b, e, .009), col: AYP.kaki, line: .005 }); } }
  A(M4.chain(M4.T(0, kk + .13, 0), M4.RZ(.12), M4.S(.2, .155, .145)), { mesh: SP, col, line: .011, rim: .25 });
  for (let i = 0; i < 3; i++) A(M4.chain(M4.T(-.17 - i * .012, kk + .2 + i * .045, (i - 1) * .02), M4.RZ(1.0 + i * .22), M4.S(o.jago ? .15 : .095, .042, .035)), { mesh: SP, col: o.jago ? ['#2f6f5c', '#1f4f6a', '#3a8f6a'][i] : AYP.sayap, line: .009 });
  // sayap
  for (const s of [-1, 1]) { const f = kp * (.75 + .65 * Math.sin(t * 34 + s * .4)); A(M4.chain(M4.T(-.02, kk + .17, s * .125), M4.RX(-s * f), M4.T(0, -.02 + .02 * kp, s * .02), M4.S(.12, .085, .03 + .05 * kp)), { mesh: SP, col: AYP.sayap, line: .01 }); }
  // leher + kepala
  const [yw, ag] = o.kepala || [0, 0], H = M4.chain(M4.T(.15 + ag * .05, kk + .33 - ag * .04, 0), M4.RY(yw), M4.RZ(-ag * .5));
  A(M4.chain(M4.T(.115, kk + .24, 0), M4.RZ(-.45), M4.S(.075, .13, .075)), { mesh: SP, col, line: .01 });
  A(M4.mul(H, M4.S(.082)), { mesh: SP, col, line: .011, rim: .2 });
  for (let i = 0; i < 3; i++) A(M4.chain(H, M4.T(-.045 + i * .042, .085 + (i === 1 ? .014 : 0), 0), M4.S(o.jago ? .034 : .026, o.jago ? .042 : .03, .014)), { mesh: SP, col: AYP.jengger, line: .008 });
  A(M4.chain(H, M4.T(.095, -.005, 0), M4.RZ(-Math.PI / 2), M4.S(.03, .055, .03)), { mesh: G3.mesh.lathe('ay:paruh', [[1, 0], [.55, .5], [0, 1]]), col: AYP.paruh, line: .008 });
  A(M4.chain(H, M4.T(.072, -.06, 0), M4.S(.02, .032, .014)), { mesh: SP, col: AYP.jengger, line: .007 });
  for (const s of [-1, 1]) { if (o.kedip) A(M4.chain(H, M4.T(.044, .015, s * .072), M4.S(.02, .004, .006)), { mesh: SP, col: INK }); else { A(M4.chain(H, M4.T(.042, .017, s * .066), M4.S(.027, .03, .014)), { mesh: SP, col: '#ffffff', line: .006, recv: false }); A(M4.chain(H, M4.T(.05, .015, s * .078), M4.S(.013, .015, .008)), { mesh: SP, col: INK, recv: false }); } }
  return { kepala: M4.pt(M4.mul(M, H), [0, 0, 0]), badan: M4.pt(M, [0, kk + .13, 0]) };
}

// ---------- madu3d.js: aset episode "Madu disemutin, berarti palsu?" (23-12-2026) ----------
// Toples madu 3 kelas, semut 3D (datar & memanjat), kotak lebah + sarang madu + lebah, tetes madu, piring air, pabrik.
const MD = { madu: '#f0a020', maduTua: '#c9730f', maduMuda: '#ffc64a', semut: '#7a2f1f', semutTua: '#4a1a12', tutup: ['#e5392f', '#2f7fd8', '#ffc21a'] };
// basis dari arah maju f dan normal n
const m4Basis = (p, f, n, s = 1) => { f = V3.norm(f); n = V3.norm(n); const z = V3.cross(f, n), m = M4.I(); m[0] = f[0] * s; m[1] = f[1] * s; m[2] = f[2] * s; m[4] = n[0] * s; m[5] = n[1] * s; m[6] = n[2] * s; m[8] = z[0] * s; m[9] = z[1] * s; m[10] = z[2] * s; m[12] = p[0]; m[13] = p[1]; m[14] = p[2]; return m; };
// semut: maju +X, atas +Y, panjang ±1 satuan. o: { t, id, jalan (1), rinci, f (muka), bawa }
function semut3(M, o = {}) {
  const SP = G3.mesh.sphere(), t = (o.t || 0) * 16 * (o.jalan == null ? 1 : o.jalan) + (o.id || 0) * 1.7, A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it)), tb = (a, b, r) => G3.add({ mesh: G3.mesh.tube(), M: M4.seg(M4.pt(M, a), M4.pt(M, b), r * o.sk), col: MD.semutTua, recv: false, cast: !!o.rinci });
  const ln = o.rinci ? .011 : .005; A(M4.chain(M4.T(-.34, .2, 0), M4.S(.24, .19, .19)), { mesh: SP, col: MD.semut, line: ln, rim: .6 }); A(M4.chain(M4.T(0, .17, 0), M4.S(.13, .11, .11)), { mesh: SP, col: MD.semut, line: ln, rim: .4 });
  A(M4.chain(M4.T(.27, .22, 0), M4.S(o.f ? .23 : .18)), { mesh: SP, col: MD.semut, line: ln, rim: .5 });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const sw = Math.sin(t + i * 2.1 + (s > 0 ? Math.PI : 0)) * .1, x = -.1 + i * .1; if (o.rinci) { tb([x, .15, s * .07], [x + (i - 1) * .12 + sw, .24, s * .24], .022); tb([x + (i - 1) * .12 + sw, .24, s * .24], [x + (i - 1) * .24 + sw * 1.6, 0, s * .36], .018); } else tb([x, .14, s * .05], [x + (i - 1) * .2 + sw, .0, s * .3], .026); }
  for (const s of [-1, 1]) tb([.36, .32, s * .08], [.56, .46 + Math.sin(t * .5 + s) * .04, s * .16], .018);
  if (o.f) { const H = M4.pt(M, [.27, .22, 0]); G3.add({ mesh: SP, M: M4.chain(M4.T(H), o.muka || M4.RY(0), M4.S(.235 * o.sk)), col: '#a8462f', mode: 2, tex: faceTex('smt' + (o.id || 0), o.f, { t: o.t || 0 }), line: ln, rim: .4 }); }
  else for (const s of [-1, 1]) A(M4.chain(M4.T(.38, .27, s * .09), M4.S(.045)), { mesh: SP, col: '#ffffff', recv: false, flat: .8 });
  if (o.bawa) A(M4.chain(M4.T(.52, .2, 0), M4.S(.09)), { mesh: SP, col: MD.maduMuda, line: .004, rim: 1 });
}
const semutDi = (p, f, n, s, o = {}) => semut3(m4Basis(p, f, n, s), Object.assign({ sk: s }, o));
// barisan di sepanjang titik P: [[x,y,z, nx,ny,nz], ...]. o: { n, v (m/dtk), jarak, mulai (dtk), putar (loop) }
function barisSemut(P, t, o = {}) {
  const seg = []; let L = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], d = V3.len(V3.sub(b.slice(0, 3), a.slice(0, 3))); seg.push([L, d, a, b]); L += d; }
  const n = o.n || 12, v = o.v || .16, gp = o.jarak || .095, s = o.s || .075; for (let i = 0; i < n; i++) { let d = (t - (o.mulai == null ? -99 : o.mulai)) * v - i * gp; if (o.berhenti != null) d = Math.min(d, o.berhenti - i * gp * .8); else if (d > L) { if (o.mulai == null || o.putar) { const LL = Math.max(L, n * gp); d = ((d % LL) + LL) % LL; } else continue; } if (d < 0 || d > L) continue; const q = seg.find(e => d >= e[0] && d <= e[0] + e[1] + 1e-6); if (!q) continue; const k = (d - q[0]) / (q[1] || 1), a = q[2], b = q[3], p = V3.lerp(a.slice(0, 3), b.slice(0, 3), k), nn = V3.lerp(a.slice(3), b.slice(3), k), f = V3.sub(b.slice(0, 3), a.slice(0, 3)), w = Math.sin(i * 2.7) * .012, z = V3.norm(V3.cross(f, nn)); semutDi(V3.add(p, V3.mul(z, w)), f, nn, s * (.92 + .16 * ((i * 37 % 10) / 10)), { t, id: i, jalan: o.berhenti != null && d >= o.berhenti - i * gp * .8 - 1e-4 ? .15 : 1 }); }
}
// toples madu; M = tengah alas. o: { kelas 0..2, isi, r, h, f, id, buka, label (fungsi) }. Label menghadap +Z lokal
const TP = { r: .13, h: .27 };
function toplesM3(M, o = {}) {
  const k = o.kelas || 0, r = o.r || TP.r, h = o.h || TP.h, isi = o.isi == null ? .82 : o.isi, A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it));
  A(M4.chain(M4.T(0, .008, 0), M4.S(r * .95, h * isi, r * .95)), { mesh: G3.mesh.lathe('md:isi', [[0, 0], [.9, 0], [1, .06], [1, .96], [.97, 1], [0, 1]]), col: [MD.madu, '#f2ac30', '#ffb82a'][k], line: .008, rim: .9 });
  A(M4.S(r, h, r), { mesh: G3.mesh.lathe('md:kaca', [[0, 0], [.95, 0], [1.02, .05], [1.02, .88], [.86, .97], [.86, 1], [0, 1]]), col: '#fff6dc', alpha: .22, recv: false, cast: false, rim: 1 });
  if (!o.buka) A(M4.chain(M4.T(0, h, 0), M4.S(r)), { mesh: G3.mesh.lathe('md:tutup', [[0, -.02], [.94, -.02], [.98, .05], [.98, .3], [.9, .38], [0, .4]]), col: MD.tutup[k], line: .01, rim: .4 });
  if (k === 2 && !o.buka) for (let i = 0; i < 5; i++) { const a = (i - 2) * .5; A(M4.chain(M4.T(Math.sin(a) * r * .8, h + r * .52, Math.cos(a) * r * .8), M4.S(.017, .034, .017)), { mesh: G3.mesh.sphere(), col: '#fff0a0', line: .005 }); }
  kartu3('md:label' + (o.id == null ? 'k' + k : o.id) + (o.label ? 'L' : ''), M4.chain(M, M4.T(0, h * .42, r * 1.06)), r * 1.5, h * .5, 480, 432, (c, w, H) => { c.clearRect(0, 0, w, H); rrect(c, 14, 14, w - 28, H - 28, 44); fillStroke(c, ['#fff8e6', '#e4f3ff', '#fff3c4'][k], 14); if (o.label) return o.label(c, w, H); if (o.f) return propFace(c, w / 2, H / 2 - 6, 330, o.f, { t: o.t || 0 }); text(c, 'MADU', w / 2, 112, 112, '#d2691e', '#fff', 0); text(c, o.harga || ['25 RIBU', '60 RIBU', '150 RIBU'][k], w / 2, 238, 88, INK, '#fff', 0); for (let i = 0; i < k + 1; i++) star5(c, w / 2 + (i - k / 2) * 92, 338, 40, '#ffb82a'); }, { flat: .85, dyn: !!(o.f || o.label) });
}
// jalur semut: dari (x0, z0) di meja ke kaki toples lalu naik sisi depan sampai atas. y = tinggi meja
function jalurToples(x0, z0, cx, cz, y, o = {}) {
  const r = (o.r || TP.r) * 1.06, h = o.h || TP.h, a = o.a == null ? .5 : o.a, bx = cx + Math.sin(a) * r, bz = cz + Math.cos(a) * r, n = [Math.sin(a), 0, Math.cos(a)]; const P = []; const m = 6; for (let i = 0; i <= m; i++) { const q = i / m; P.push([lerp(x0, bx, q) + Math.sin(q * 6) * .03 * (1 - q), y, lerp(z0, bz, q), 0, 1, 0]); }
  P.push([bx, y + .012, bz, ...n]); P.push([bx, y + h * .9, bz, ...n]); const T2 = h * .98; for (const d of [.25, .6, 1.0]) P.push([cx + Math.sin(a - d) * r * (1 - d * .1), y + T2 + .01, cz + Math.cos(a - d) * r * (1 - d * .1), ...n]); return P;
}
// tetes madu menggenang
function genangM3(p, s = 1) { for (const [dx, dz, r] of [[0, 0, .1], [.08, .025, .055], [-.075, .03, .05], [.02, -.05, .06]]) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0] + dx * s, p[1], p[2] + dz * s), M4.S(r * s, .016 * s, r * .75 * s)), col: MD.madu, line: .007, rim: 1 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0] - .03 * s, p[1] + .013 * s, p[2] + .02 * s), M4.S(.03 * s, .005, .012 * s)), col: '#fff3c0', recv: false, cast: false, flat: 1 }); }
// lebah 3D menghadap +X
function lebah3(p, s, t, o = {}) {
  const B = M4.chain(M4.T(p[0], p[1] + Math.sin(t * 5 + (o.id || 0)) * .02, p[2]), M4.RY(o.yaw || 0), M4.S(s)), SP = G3.mesh.sphere(), A = (m, it) => G3.add(Object.assign({ M: M4.mul(B, m) }, it));
  A(M4.S(.11, .085, .085), { mesh: SP, col: '#ffc62a', line: .008, rim: .4 }); for (const x of [-.045, .02]) A(M4.chain(M4.T(x, 0, 0), M4.S(.019, .087 * Math.sqrt(Math.max(.1, 1 - Math.pow(x / .115, 2))) + .001, .087 * Math.sqrt(Math.max(.1, 1 - Math.pow(x / .115, 2))) + .001)), { mesh: SP, col: '#2c2430', recv: false });
  A(M4.chain(M4.T(.115, .01, 0), M4.S(.06)), { mesh: SP, col: '#ffd86a', line: .008 }); for (const z of [-1, 1]) { A(M4.chain(M4.T(.155, .025, z * .03), M4.S(.016, .02, .014)), { mesh: SP, col: INK, recv: false }); A(M4.chain(M4.T(-.01, .08, z * .02), M4.RX(-z * (.5 + Math.sin(t * 80 + (o.id || 0)) * .6)), M4.T(0, .05, 0), M4.S(.05, .07, .01)), { mesh: SP, col: '#eaf6ff', alpha: .75, recv: false, rim: .8 }); }
}
// kotak lebah (stup) kayu bertumpuk + lubang
function stup3(x, z, yaw = 0) {
  const F = M4.chain(M4.T(x, 0, z), M4.RY(yaw)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) A(M4.T(sx * .2, .14, sz * .14), { mesh: G3.mesh.rbox(.06, .28, .06, .01), col: '#8a5a34', line: .008 });
  A(M4.T(0, .44, 0), { mesh: G3.mesh.rbox(.58, .34, .42, .02), col: '#f6d58c', line: .012, rim: .2 }); A(M4.T(0, .74, 0), { mesh: G3.mesh.rbox(.58, .24, .42, .02), col: '#8fd0c4', line: .012, rim: .2 }); A(M4.T(0, .89, 0), { mesh: G3.mesh.rbox(.68, .07, .52, .02), col: '#c98b4e', line: .011 });
  A(M4.chain(M4.T(0, .34, .212), M4.S(.12, .022, .01)), { mesh: G3.mesh.sphere(), col: '#3a2418' }); A(M4.T(0, .295, .25), { mesh: G3.mesh.rbox(.36, .02, .09, .008), col: '#c98b4e', line: .007 }); A(M4.T(0, .74, .216), { mesh: G3.mesh.rbox(.16, .03, .02, .008), col: '#5fa89a' }); bayang3(x, 0, z, .42, .3, .3);
}
// sepotong sarang madu (kartu tebal bersegi enam) + tetesan ke bawah
function sarang3(M, k = 0) {
  G3.add({ mesh: G3.mesh.rbox(.34, .2, .05, .02), M, col: '#e39a1c', line: .011, rim: .6 }); kartu3('md:sarang', M4.mul(M, M4.T(0, 0, .027)), .32, .18, 640, 360, (c, w, h) => { c.fillStyle = '#ffbf3a'; c.fillRect(0, 0, w, h); const R = 46; for (let r = -1; r < 6; r++) for (let q = -1; q < 9; q++) { const x = q * R * 1.74 + (r % 2 ? R * .87 : 0), y = r * R * 1.5; c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * R * .9, y + Math.sin(a) * R * .9); } c.closePath(); c.fillStyle = (q + r) % 3 ? '#f0a020' : '#ffd66a'; c.fill(); c.lineWidth = 9; c.strokeStyle = '#b8690c'; c.stroke(); } }, { dyn: false, flat: .5 });
  if (k > 0) for (const [dx, sp, r] of [[-.08, .0, .011], [.05, .35, .013], [.11, .7, .009]]) { const a = M4.pt(M, [dx, -.1, .01]), L = .18 * clamp(k * 1.4 - sp * .3); if (L > .01) { G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, [a[0], a[1] - L, a[2]], r), col: MD.madu, line: .005, rim: 1 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(a[0], a[1] - L, a[2]), M4.S(r * 1.7)), col: MD.madu, line: .005, rim: 1 }); } }
}
// piring + air (kering bila air = 0)
function piringAir3(p, r, air = 1, t = 0) {
  G3.add({ mesh: G3.mesh.lathe('md:piring', [[0, 0], [.6, 0], [.84, .02], [1.02, .1], [1.06, .15], [1.04, .19], [.97, .18], [.8, .07], [0, .05]]), M: M4.chain(M4.T(p), M4.S(r)), col: '#ffffff', line: .01, rim: .3 });
  if (air > 0) { G3.add({ mesh: G3.mesh.lathe('md:air', [[.93, 0], [.93, .004], [0, .006]]), M: M4.chain(M4.T(p[0], p[1] + r * (.055 + .06 * air), p[2]), M4.S(r * lerp(.86, 1, air), r, r * lerp(.86, 1, air))), col: '#6fc3ff', alpha: .82, line: 0, rim: 1, cast: false }); for (let i = 0; i < 3; i++) { const a = t * .6 + i * 2.1; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0] + Math.cos(a) * r * .74, p[1] + r * .13, p[2] + Math.sin(a) * r * .74), M4.RY(-a), M4.S(.008, .002, .03)), col: '#ffffff', flat: 1, recv: false, cast: false }); } }
  else for (const [a, q] of [[.4, .7], [1.6, .6], [2.8, .75], [4.4, .66]]) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0] + Math.cos(a) * r * q, p[1] + r * .055, p[2] + Math.sin(a) * r * q), M4.S(.028, .001, .016)), col: '#c9d6de', recv: false, cast: false });
}
// pabrik kecil bercerobong + botol sirup
function pabrik3(x, y, z, s, t) { const F = M4.chain(M4.T(x, y, z), M4.S(s)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)); A(M4.T(0, .16, 0), { mesh: G3.mesh.rbox(.6, .32, .34, .02), col: '#e8806a', line: .011 }); for (const i of [0, 1, 2]) A(M4.chain(M4.T(-.2 + i * .2, .36, 0), M4.RZ(.5)), { mesh: G3.mesh.rbox(.18, .09, .33, .01), col: '#c95a48', line: .009 }); for (const [dx, h] of [[.16, .62], [.26, .52]]) A(M4.T(dx, h / 2, -.06), { mesh: G3.mesh.rbox(.07, h, .07, .01), col: '#8b93a8', line: .009 }); for (let i = 0; i < 4; i++) { const q = (t * .5 + i / 4) % 1; A(M4.chain(M4.T(.16 + q * .1, .66 + q * .34, -.06), M4.S(.05 + .07 * q)), { mesh: G3.mesh.sphere(), col: '#ffffff', alpha: .7 * (1 - q), recv: false, cast: false }); } for (const i of [0, 1, 2]) A(M4.T(-.2 + i * .19, .15, .175), { mesh: G3.mesh.rbox(.1, .12, .01, .004), col: '#bfe9fb', line: .006 }); }

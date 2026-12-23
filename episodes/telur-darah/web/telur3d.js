// ---------- telur3d.js: aset episode "Telur Ada Darahnya, Calon Anak Ayam?" (23-12-2026) ----------
// 3D: telur berwajah, telur dibuka, wajan + kompor, ceplok berbercak, sarang kardus (selimut, lampu, label nama), kalender, halaman kandang, kaos baru. 2D: anak ayam, isi telur, pembuluh darah, bungkus cangkang.
const TLP = { kulit: '#f1c39a', kuning: '#ffb81f', darah: '#d81e2c', wajan: '#3b3f52', putih: '#ffffff', selimut: '#7fb2f0', kardus: '#d9a05b' };
const telurMesh = () => G3.mesh.lathe('tl:utuh', Array.from({ length: 19 }, (_, i) => { const a = -Math.PI / 2 + i / 18 * Math.PI, y = Math.sin(a); return [Math.max(0, Math.cos(a) * (1 - .14 * y)), y * 1.28]; }));
// M: pusat telur, r = jari-jari lebar. o: { f (muka), id, retak }
function telur3(M, r = .08, o = {}) {
  const it = { mesh: telurMesh(), M: M4.mul(M, M4.S(r)), col: o.col || TLP.kulit, line: .009, rim: .3 }; G3.add(it);
  if (o.f) kartu3('tl:muka' + (o.id || 0), M4.chain(M, M4.T(0, r * .05, r * 1.06)), r * 1.75, r * 1.4, 420, 336, (c, w, h) => { c.clearRect(0, 0, w, h); propFace(c, w / 2, h / 2 - 10, 330, o.f, { t: o.t || 0 }); }, { flat: .8 });
  if (o.retak > 0) kartu3('tl:retak', M4.chain(M, M4.T(0, 0, r * 1.07)), r * 1.8, r * 1.2, 360, 240, (c, w, h) => { c.clearRect(0, 0, w, h); const P = [[0, 120], [50, 84], [92, 140], [140, 90], [186, 150], [230, 86], [280, 138], [330, 96], [360, 120]], n = Math.ceil(P.length * o.retak); c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = INK; c.beginPath(); P.slice(0, n).forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }, { flat: 1 });
}
const setengah = () => G3.mesh.lathe('tl:setengah', [[0, -1.2], [.42, -1.06], [.76, -.78], [.96, -.38], [1, 0], [.9, .0], [.86, -.36], [.66, -.7], [0, -1.02]]);
function belah3(M, r = .08) { G3.add({ mesh: setengah(), M: M4.mul(M, M4.S(r)), col: TLP.kulit, line: .008, rim: .3 }); }
function kompor3(x, z = .24, api = 0, t = 0) {
  const y = MJ.y; G3.add({ mesh: G3.mesh.rbox(.52, .08, .4, .03), M: M4.T(x, y + .04, z), col: '#e9edf5', line: .01 }); G3.add({ mesh: G3.mesh.lathe('tl:tungku', [[0, 0], [.15, 0], [.15, .02], [0, .02]]), M: M4.T(x, y + .08, z), col: '#555b70', line: .006 });
  G3.add({ mesh: G3.mesh.lathe('tl:kenop', [[0, 0], [.03, 0], [.03, .03], [0, .03]]), M: M4.chain(M4.T(x + .17, y + .04, z + .2), M4.RX(Math.PI / 2)), col: '#e5392f', line: .006 });
  if (api > 0) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, h = .035 * api * (.8 + .3 * Math.sin(t * 20 + i * 2)); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x + Math.cos(a) * .17, y + .1, z + Math.sin(a) * .17), M4.S(.014, h, .014)), col: '#4fa8ff', flat: 1, recv: false, cast: false }); }
}
const WJ = { y: .705 };
function wajan3(x, z = .24) {
  const M = M4.T(x, WJ.y, z); G3.add({ mesh: G3.mesh.lathe('tl:wajan', [[0, 0], [.18, 0], [.235, .06], [.222, .064], [.175, .014], [0, .014]]), M, col: TLP.wajan, line: .011, rim: .35 });
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x + .2, WJ.y + .05, z + .1], [x + .45, WJ.y + .09, z + .24], .022), col: '#8a4a2c', line: .008 });
}
// telur ceplok di wajan. o: { k 0..1 melebar, matang 0..1, darah 0..1, t, dx, dz }
function ceplok3(x, z = .24, o = {}) {
  const k = clamp(o.k == null ? 1 : o.k), m = clamp(o.matang || 0); if (k <= 0) return null; const y = WJ.y + .018;
  kartu3('tl:putih', M4.chain(M4.T(x, y, z), M4.RX(-Math.PI / 2)), .4 * k, .4 * k, 512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = 196 + 20 * Math.sin(a * 3 + 1) + 13 * Math.sin(a * 5 + 2) + (o.t ? 4 * Math.sin(o.t * 5 + a * 4) * (1 - m) : 0); const p = [256 + Math.cos(a) * r, 256 + Math.sin(a) * r * .94]; i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.closePath(); c.fillStyle = m > .5 ? '#ffffff' : `rgba(236,246,250,${lerp(.74, 1, m * 2)})`; c.fill(); c.lineWidth = 12; c.strokeStyle = m > .3 ? mixC('#e8eef4', '#c98a4a', clamp(m * 1.3 - .3)) : 'rgba(255,255,255,.95)'; c.stroke(); c.beginPath(); c.ellipse(170, 160, 54, 22, -.7, 0, TAU); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); }, { flat: .75 });
  const q = Math.min(1, k * 1.2), yk = [x + .02, y + .012, z + .01]; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(yk), M4.S(.082 * q, .046 * q, .082 * q)), col: mixC(TLP.kuning, '#ffca45', m), line: .007, rim: .45 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(yk[0] - .03 * q, yk[1] + .037 * q, yk[2] - .01), M4.S(.017 * q, .006, .011 * q)), col: '#fff3c4', recv: false, flat: 1 });
  const d = clamp(o.darah || 0), bp = [yk[0] + .032, yk[1] + .036, yk[2] + .028]; if (d > 0) darah3(bp, d); return { yolk: yk, darah: bp };
}
function darah3(p, d = 1) { const b = backOut(clamp(d)); for (const [dx, dy, dz, r] of [[0, 0, 0, .022], [.017, -.006, .008, .012], [-.015, .002, .01, .009]]) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0] + dx, p[1] + dy, p[2] + dz), M4.S(r * b, r * .6 * b, r * b)), col: TLP.darah, line: .005, recv: false, rim: .5 }); }
function sendokT3(p, q) { G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p), M4.S(.045, .014, .034)), col: '#cfd8e4', line: .007, rim: .5 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(V3.add(p, [.035, .006, 0]), q, .01), col: '#cfd8e4', line: .006, rim: .5 }); }
// label nama
function label3(M, nama, k = 1, w = .19) { if (k <= 0) return; const s = backOut(clamp(k)); kartu3('tl:nama' + nama, M4.mul(M, M4.S(s)), w, w * .46, 380, 175, (c, W2, H2) => { c.clearRect(0, 0, W2, H2); rrect(c, 9, 9, W2 - 18, H2 - 18, 30); fillStroke(c, '#ffffff', 14); text(c, nama, W2 / 2, H2 / 2 + 4, 104, '#2a5fc4', null, 0); }, { dyn: false, flat: .9 }); }
// sarang: kardus berisi 4 telur. o: { t, selimut 0..1, lampu 0..1, nama 0..4, f (fungsi i -> muka), angkat {i: [dx,dy,dz]} }
const NAMA = ['SITI', 'JOKO', 'TUTI', 'UJANG'];
const SR = { w: .98, sp: .225, r: .088 };
const telurX = (x, i) => x + (i - 1.5) * SR.sp;
function sarang3(x, z = .24, o = {}) {
  const y = MJ.y, t = o.t || 0, W0 = SR.w, sl = clamp(o.selimut || 0), lm = clamp(o.lampu || 0);
  G3.add({ mesh: G3.mesh.rbox(W0, .035, .3, .01), M: M4.T(x, y + .018, z), col: '#b97f3f', line: .008 });
  for (const [dx, dz, w, d, h] of [[0, -.15, W0, .025, .2], [-W0 / 2, 0, .025, .3, .16], [W0 / 2, 0, .025, .3, .16], [0, .15, W0, .025, .125]]) G3.add({ mesh: G3.mesh.rbox(w, h, d, .008), M: M4.T(x + dx, y + h / 2, z + dz), col: TLP.kardus, line: .009 });
  G3.add({ mesh: G3.mesh.rbox(W0 - .06, .08, .24, .03), M: M4.T(x, y + .07, z), col: '#f0d27a', line: .006 });
  for (let i = 0; i < 4; i++) { const a = (o.angkat || {})[i] || [0, 0, 0], p = [telurX(x, i) + a[0], y + .225 + a[1], z + .005 + a[2]], ro = Math.sin(t * 1.6 + i * 1.7) * .05; telur3(M4.chain(M4.T(p), M4.RZ(ro)), SR.r, { f: o.f ? o.f(i) : null, id: i, t }); if (o.nama > i) label3(M4.chain(M4.T(telurX(x, i), y + .058, z + .17), M4.RZ((i % 2 ? 1 : -1) * .04)), NAMA[i], o.nama - i, .2); }
  if (sl > 0) { const yb = lerp(y - .1, y + .137, sl); G3.add({ mesh: G3.mesh.rbox(W0 - .04, .1, .13, .045), M: M4.T(x, yb, z + .085), col: TLP.selimut, line: .009, rim: .2 }); if (sl > .9) for (let i = 0; i < 6; i++) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x - .4 + i * .16, yb + (i % 2 ? .012 : -.018), z + .15), M4.S(.017, .017, .006)), col: '#ffffff', recv: false }); }
  if (o.lampu != null) lampuBelajar3(x + .66, z - .1, [x + .5, y + .52, z + .02], lm);
}
// lampu belajar menunduk ke sarang
function lampuBelajar3(x, z, ujung, k = 1) {
  const y = MJ.y, b = [x, y + .03, z], s = [x + .04, y + .74, z - .02], S = G3.mesh.sphere(); G3.add({ mesh: G3.mesh.lathe('tl:alas', [[0, 0], [.1, 0], [.085, .03], [0, .035]]), M: M4.T(x, y, z), col: '#e5533d', line: .009 });
  for (const [p, q] of [[b, s], [s, ujung]]) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(p, q, .016), col: '#8b93a8', line: .007 }); G3.add({ mesh: S, M: M4.chain(M4.T(s), M4.S(.028)), col: '#e5533d', line: .006 });
  const K = M4.chain(M4.T(ujung), M4.RZ(-.75)); G3.add({ mesh: G3.mesh.lathe('tl:kap', [[.045, .1], [.15, -.05], [.138, -.05], [.036, .09], [0, .1]]), M: K, col: '#e5533d', line: .01, rim: .2 }); G3.add({ mesh: S, M: M4.chain(K, M4.T(0, -.03, 0), M4.S(.052)), col: k > .5 ? '#fff6c0' : '#d9dce6', line: .005, flat: k, recv: false });
  if (k > 0) G3.add({ mesh: G3.mesh.lathe('tl:sorot', [[.14, 0], [.23, -.3]]), M: K, col: '#ffe07a', alpha: .2 * k, flat: 1, recv: false, cast: false });
}
function kalender3(x, y, minggu, flip = 0) {
  G3.add({ mesh: G3.mesh.rbox(.46, .56, .03, .01), M: M4.T(x, y, DP.wall + .02), col: '#ffffff', line: .01 }); G3.add({ mesh: G3.mesh.rbox(.46, .13, .04, .01), M: M4.T(x, y + .22, DP.wall + .025), col: '#e5392f', line: .008 });
  kartu3('tl:kal' + minggu, M4.T(x, y - .05, DP.wall + .045), .42, .38, 420, 380, (c, w, h) => { c.clearRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) { const u = 8 + k * 58, v = 20 + r * 88, on = r < minggu; rrect(c, u, v, 48, 70, 8); c.fillStyle = on ? '#ffe08a' : '#eef1f7'; c.fill(); if (on) { c.lineWidth = 9; c.strokeStyle = '#e5392f'; c.beginPath(); c.moveTo(u + 10, v + 16); c.lineTo(u + 38, v + 54); c.moveTo(u + 38, v + 16); c.lineTo(u + 10, v + 54); c.stroke(); } } }, { dyn: false, flat: .9 });
}
// halaman kandang: rumput, langit, pagar papan tinggi di x = px
function kandang3(px = .2) {
  const sky = G3.tex('tl:langit', 1024, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7cc6ee'); g.addColorStop(1, '#e2f5ff'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, r] of [[250, 520, 50], [310, 500, 66], [380, 525, 48], [640, 420, 40], [700, 405, 56], [760, 428, 40]]) { circle(c, x, y, r); c.fill(); } });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.2, -4), M4.S(10, 8, 1)), mode: 1, tex: sky, col: '#bfe6f8', flat: 1, recv: false, cast: false, s0: -1, s1: -.9 }); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 0), M4.RX(-Math.PI / 2), M4.S(12, 9, 1)), col: '#7ec66a', cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.rbox(1.5, 1.15, .7, .02), M: M4.T(-1.15, .57, -2.2), col: '#d9534a', line: .012 }); G3.add({ mesh: G3.mesh.rbox(1.7, .1, .9, .02), M: M4.T(-1.15, 1.2, -2.2), col: '#8a3a34', line: .012 }); G3.add({ mesh: G3.mesh.rbox(.5, .75, .03, .01), M: M4.T(-1.0, .38, -1.84), col: '#fff3e0', line: .009 });
  if (px != null) for (let i = 0; i < 7; i++) G3.add({ mesh: G3.mesh.rbox(.05, .95, .26, .02), M: M4.T(px, .47, -1.1 + i * .27), col: i % 2 ? '#c98b4e' : '#d9a05b', line: .01 });
  const r = rng(12); for (let i = 0; i < 26; i++) { const x = -1.9 + r() * 3.8, z = -1.4 + r() * 2.2; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x, 0, z], [x + (r() - .5) * .05, .06 + r() * .04, z], .008), col: '#4f9a48', recv: false, cast: false }); }
}
// kaos baru (stiker 2D) dengan benang sisa. M: pusat
function kaos3(M, o = {}) {
  kartu3('tl:kaos', M, .78, .78, 700, 700, (c, w, h) => { c.clearRect(0, 0, w, h); const P = [[250, 60], [160, 90], [30, 230], [120, 320], [175, 270], [175, 640], [525, 640], [525, 270], [580, 320], [670, 230], [540, 90], [450, 60]]; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); fillStroke(c, '#ffd23a', 20); c.beginPath(); c.arc(350, 58, 98, 0, Math.PI); c.closePath(); fillStroke(c, '#e8a91f', 16); star5(c, 350, 400, 100, 0, '#ffffff'); c.setLineDash([22, 16]); c.lineWidth = 7; c.strokeStyle = 'rgba(150,95,10,.7)'; c.beginPath(); c.moveTo(195, 606); c.lineTo(505, 606); c.stroke(); c.setLineDash([]); }, { dyn: false, flat: .75 });
  kartu3('tl:harga', M4.chain(M, M4.T(.27, .07, .03), M4.RZ(-.18 + Math.sin((o.t || 0) * 3) * .07)), .15, .2, 200, 266, (c, w, h) => { c.clearRect(0, 0, w, h); rrect(c, 10, 10, w - 20, h - 20, 24); fillStroke(c, '#ffffff', 13); circle(c, w / 2, 46, 13); fillStroke(c, '#c8d0de', 7); text(c, 'BARU', w / 2, 150, 58, '#e5392f', null, 0); }, { dyn: false, flat: .9 });
}
function benang3(a, b, t, col = '#e5392f') { kabel3(a, b, .06, .009, col, { line: .005 }); for (let i = 0; i < 9; i++) { const q = i / 8, r = .03 * (1 - q * .4), p = V3.add(b, [Math.sin(q * 11 + t) * r, -.02 - q * .15, Math.cos(q * 11 + t) * r * .5]), p2 = V3.add(b, [Math.sin((q + .125) * 11 + t) * r, -.02 - (q + .125) * .15, Math.cos((q + .125) * 11 + t) * r * .5]); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(p, p2, .009), col, line: .004, recv: false }); } }
// ================= 2D =================
function anakAyam2(c, x, y, s, o = {}) {
  const t = o.t || 0; c.save(); c.translate(x, y + Math.sin(t * 7) * 6 * s); c.scale(s, s); for (const q of [-1, 1]) { line(c, q * 34, 100, q * 38, 142, 11, '#f2902a'); line(c, q * 38, 142, q * 60, 146, 10, '#f2902a'); }
  ellipse(c, 0, 24, 108, 92); fillStroke(c, '#ffd84a', 12); for (const q of [-1, 1]) { c.save(); c.translate(q * 102, 18); c.rotate(q * (.5 + .3 * Math.sin(t * 9))); ellipse(c, 0, 12, 24, 44); fillStroke(c, '#f5bf2c', 10); c.restore(); }
  circle(c, 0, -76, 78); fillStroke(c, '#ffd84a', 12); if (o.f) propFace(c, 0, -80, 130, Object.assign({}, o.f, { mouth: 'none' }), { t }); path(c, [[-20, -58], [20, -58], [0, -32]]); fillStroke(c, '#f2902a', 9); for (const a of [-.35, 0, .35]) line(c, Math.sin(a) * 74, -76 - Math.cos(a) * 74, Math.sin(a) * 104, -76 - Math.cos(a) * 104, 10, INK); c.restore();
}
const bentukTelur = (c, x, y, r) => { c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, yy = -Math.sin(a), px = x + Math.cos(a) * r * (1 + .13 * yy), py = y + yy * r * 1.28; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); };
// isi telur tembus pandang. o: { t, f, darah, kulit 0..1 (cangkang buram), anak 0..1, putih 0..1, bungkus 0..1 }
function isiTelur2(c, x, y, r, o = {}) {
  const t = o.t || 0, pu = o.putih == null ? 1 : o.putih, bg = o.bungkus == null ? 1 : o.bungkus; if (pu > 0) { bentukTelur(c, x, y, r * lerp(.55, 1, pu)); c.fillStyle = `rgba(255,255,255,${.86 * pu})`; c.fill(); if (bg < 1) { c.lineWidth = 9; c.strokeStyle = 'rgba(150,180,205,.8)'; c.stroke(); } }
  const yy = y + r * .12 + Math.sin(t * 3) * 6, yr = r * .5; circle(c, x, yy, yr); fillStroke(c, TLP.kuning, 14); ellipse(c, x - yr * .4, yy - yr * .5, yr * .26, yr * .13); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); if (o.f) propFace(c, x, yy, yr * 1.35, o.f, { t });
  if (o.darah > 0) { const b = backOut(clamp(o.darah)); for (const [dx, dy, q] of [[.52, -.5, 1], [.76, -.36, .55], [.36, -.7, .42]]) { circle(c, x + yr * dx, yy + yr * dy, yr * .17 * q * b); fillStroke(c, TLP.darah, 8); } }
  if (o.anak > 0) { c.save(); c.globalAlpha *= o.anak * .5; anakAyam2(c, x, y + r * .02, r / 230, { t, f: EXPR.netral }); c.restore(); }
  if (bg > 0) { c.save(); c.beginPath(); const N = 60, n = Math.ceil(N * bg); for (let i = 0; i <= n; i++) { const a = Math.PI * 1.5 + i / N * TAU, q = -Math.sin(a), px = x + Math.cos(a) * r * (1 + .13 * q), py = y + q * r * 1.28; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.lineCap = 'round'; c.lineWidth = 50; c.strokeStyle = INK; c.stroke(); c.lineWidth = 28; c.strokeStyle = TLP.kulit; c.stroke(); c.restore(); }
  if (o.kulit > 0) { c.save(); c.globalAlpha *= o.kulit; bentukTelur(c, x, y, r); fillStroke(c, TLP.kulit, 24); ellipse(c, x - r * .4, y - r * .62, r * .2, r * .32, -.5); c.fillStyle = 'rgba(255,255,255,.45)'; c.fill(); c.restore(); }
}
// dalam badan induk: kantong merah muda + kuning telur + pembuluh. o: { pecah 0..1, t, f, tetes (0..1 jatuh) }
const PBH = [[[180, 420], [300, 560], [330, 650], [385, 690]], [[900, 380], [800, 520], [770, 640], [690, 720]], [[540, 330], [560, 470], [500, 560], [530, 660]], [[150, 1040], [220, 1000], [270, 1000], [320, 960]], [[930, 1040], [860, 1000], [810, 1000], [762, 960]]];
function dalamInduk(c, t, o = {}) {
  const g = c.createRadialGradient(540, 860, 200, 540, 860, 1200); g.addColorStop(0, '#ffc9c4'); g.addColorStop(.55, '#f29a98'); g.addColorStop(1, '#b85a66'); c.fillStyle = g; c.fillRect(-400, -400, 1900, 2800); const den = 1 + .012 * Math.sin(t * 5.5); c.save(); c.translate(540, 860); c.scale(den, den); c.translate(-540, -860); circle(c, 540, 860, 372); c.fillStyle = 'rgba(255,235,225,.55)'; c.fill(); c.lineWidth = 12; c.strokeStyle = 'rgba(190,80,90,.7)'; c.stroke();
  circle(c, 540, 860, 270); fillStroke(c, TLP.kuning, 15); ellipse(c, 430, 700, 62, 30, -.6); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); if (o.f) propFace(c, 540, 900, 280, o.f, { t });
  PBH.forEach((P, i) => { const bz = q => { const u = 1 - q; return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * q * P[1][k] + 3 * u * q * q * P[2][k] + q * q * q * P[3][k]); }, putus = i === 1 && o.pecah > 0; for (const [lw, col] of [[34, INK], [20, '#e23a45'], [7, '#ff8a8a']]) { c.lineCap = 'round'; c.lineWidth = lw; c.strokeStyle = col; for (const [a, b] of putus ? [[0, .62], [.74, 1]] : [[0, 1]]) { c.beginPath(); for (let k = 0; k <= 20; k++) { const p = bz(lerp(a, b, k / 20)); if (putus && a > .5) p[1] += 14 * o.pecah; k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); } } for (let k = 0; k < 3; k++) { const q = (t * .5 + k / 3) % 1; if (putus && q > .6) continue; const p = bz(q); circle(c, p[0], p[1], 9); c.fillStyle = '#ffd0d0'; c.fill(); } });
  c.restore();
}

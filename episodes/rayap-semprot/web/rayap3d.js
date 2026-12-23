// ---------- rayap3d.js: aset episode "Rayap udah disemprot, kok balik lagi?" (23-12-2026) ----------
// Rayap 3D, pintu keropos, potongan pintu, sarang bawah tanah (liang), ratu, kotak umpan, meja patah.
const RY3 = { badan: '#f3dfb4', garis: '#d9b878', kepala: '#c97f2c', kepalaT: '#a8621c', tanah: '#9a6238', tanahDk: '#6d4226', liang: '#3c2418', racun: '#7be05a' };
const basisR = (p, f, n, s = 1) => { f = V3.norm(f); n = V3.norm(n); const z = V3.cross(f, n), m = M4.I(); m[0] = f[0] * s; m[1] = f[1] * s; m[2] = f[2] * s; m[4] = n[0] * s; m[5] = n[1] * s; m[6] = n[2] * s; m[8] = z[0] * s; m[9] = z[1] * s; m[10] = z[2] * s; m[12] = p[0]; m[13] = p[1]; m[14] = p[2]; return m; };
// rayap pekerja: maju +X, atas +Y, panjang ±1 satuan. o: { t, id, sk (skala), jalan, f (muka), gelap, bawa, keranjang, helm, telentang }
function rayap3(M, o = {}) {
  if (o.telentang) M = M4.chain(M, M4.T(0, .2, 0), M4.RX(Math.PI * (o.telentang === true ? 1 : o.telentang)), M4.T(0, -.2, 0));
  const SP = SPH(), t = (o.t || 0) * 15 * (o.jalan == null ? 1 : o.jalan) + (o.id || 0) * 1.7, A = kerangka(M), sk = o.sk || 1, ln = o.f ? .009 : .005, tb = (a, b, r) => G3.add({ mesh: G3.mesh.tube(), M: M4.seg(M4.pt(M, a), M4.pt(M, b), r * sk), col: '#b98a4a', recv: false, cast: !!o.f });
  A(M4.chain(M4.T(-.36, .19, 0), M4.S(.33, .17, .18)), { mesh: SP, col: RY3.badan, line: ln, rim: .4 }); if (o.f) for (const x of [-.52, -.38, -.24]) { const R = Math.sqrt(Math.max(.05, 1 - Math.pow((x + .36) / .33, 2))); A(M4.chain(M4.T(x, .19, 0), M4.S(.018, .173 * R, .183 * R)), { mesh: SP, col: RY3.garis, recv: false }); }
  A(M4.chain(M4.T(0, .18, 0), M4.S(.14, .12, .13)), { mesh: SP, col: '#ecd09a', line: ln });
  A(M4.chain(M4.T(.27, .22, 0), M4.S(o.f ? .24 : .17)), { mesh: SP, col: RY3.kepala, line: ln, rim: .5 });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const sw = Math.sin(t + i * 2.1 + (s > 0 ? Math.PI : 0)) * .09, x = -.1 + i * .1; tb([x, .13, s * .07], [x + (i - 1) * .16 + sw, 0, s * .27], .024); }
  for (const s of [-1, 1]) tb([.36, .36, s * .07], [.52, .5 + Math.sin(t * .5 + s) * .04, s * .14], .016);
  if (o.f) { const H = M4.pt(M, [.27, .22, 0]); G3.add({ mesh: SP, M: M4.chain(M4.T(H), o.muka || M4.RY(0), M4.S(.245 * sk)), col: RY3.kepala, mode: 2, tex: faceTex('ryp' + (o.id || 0), o.f, { t: o.t || 0 }), line: ln, rim: .4 }); }
  else for (const s of [-1, 1]) A(M4.chain(M4.T(.37, .26, s * .08), M4.S(.036)), { mesh: SP, col: INK, recv: false });
  if (o.helm) { const H = M4.pt(M, [.27, .22, 0]); G3.add({ mesh: G3.mesh.cap('ry:helm', ph => 1.25 - .12 * Math.cos(ph)), M: M4.chain(M4.T(H), o.muka || M4.I(), M4.S(.27 * sk)), col: o.helm, line: ln, rim: .4 }); }
  if (o.bawa) A(M4.chain(M4.T(.52, .13, 0), M4.S(.1)), { mesh: SP, col: o.bawa, line: .005, rim: .6 });
  if (o.keranjang) { A(M4.T(.02, .4, 0), { mesh: G3.mesh.rbox(.3, .15, .24, .03), col: '#ff9a3c', line: .006 }); for (let i = 0; i < 3; i++) A(M4.chain(M4.T(-.06 + i * .08, .5, (i - 1) * .05), M4.RZ(i - 1), M4.S(.05, .09, .04)), { mesh: SP, col: ['#c98b4e', '#e3b27a', '#a86632'][i], line: .004 }); }
}
const rayapDi = (p, f, n, s, o = {}) => rayap3(basisR(p, f, n, s), Object.assign({ sk: s }, o));
// tekstur potongan pintu: lorong-lorong dimakan rayap
const texKeropos = () => G3.tex('ry:keropos', 700, 1500, (c, w, h) => {
  c.fillStyle = '#d9a566'; c.fillRect(0, 0, w, h); const r = rng(8); c.strokeStyle = 'rgba(140,88,40,.5)'; c.lineWidth = 5; for (let x = 20; x < w; x += 46) { c.beginPath(); for (let y = 0; y <= h; y += 60) c.lineTo(x + Math.sin(y * .006 + x) * 12, y); c.stroke(); }
  c.lineCap = 'round'; c.lineJoin = 'round'; const L = []; for (let i = 0; i < 15; i++) { const P = [[r() * w, 60 + i * 96]]; for (let k = 0; k < 6; k++) P.push([clamp(P[k][0] + (r() - .5) * 380, 50, w - 50), P[k][1] + (r() - .4) * 130]); L.push(P); }
  for (const [lw, col] of [[104, '#8f5a2c'], [76, '#4a2a18'], [52, '#2c1810']]) { c.lineWidth = lw; c.strokeStyle = col; for (const P of L) { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } }
  for (let i = 0; i < 260; i++) { c.fillStyle = r() < .5 ? '#c98b4e' : '#efd09a'; c.fillRect(r() * w, r() * h, 6 + r() * 7, 5); }
});
// lubang di muka pintu: M = pusat lubang menghadap +Z, k 0..1, retak 0..1
function lubang3(M, k, retak = 0, key = '') {
  if (retak > 0) kartu3('ry:retak' + key, M4.mul(M, M4.T(0, 0, .002)), .62, .62, 512, 512, c => { c.translate(256, 256); const r = rng(5); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + r() * .4, L = (90 + r() * 140) * retak; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * L * .5 + (r() - .5) * 30, Math.sin(a) * L * .5 + (r() - .5) * 30); c.lineTo(Math.cos(a + .15) * L, Math.sin(a + .15) * L); c.lineWidth = 9; c.strokeStyle = '#5a3418'; c.lineCap = 'round'; c.stroke(); } });
  if (k > 0) kartu3('ry:lubang' + key, M4.mul(M, M4.T(0, 0, .004)), .42 * backOut(clamp(k)), .42 * backOut(clamp(k)), 420, 420, (c, w) => { const r = rng(3), P = []; for (let i = 0; i < 15; i++) { const a = i / 15 * TAU, d = 150 + (i % 2 ? 42 : -8) + r() * 18; P.push([w / 2 + Math.cos(a) * d, w / 2 + Math.sin(a) * d]); } path(c, P); fillStroke(c, '#efc888', 11); c.save(); c.translate(w / 2, w / 2); c.scale(.76, .76); c.translate(-w / 2, -w / 2); path(c, P); c.fillStyle = '#2c1810'; c.fill(); c.restore(); }, { dyn: false, flat: .9 });
}
// ===== sarang bawah tanah. bidang z = 0 menghadap +Z; permukaan tanah y = 2.1. RUANG: [x, y, rx, ry]
const LG = { ruang: { ratu: [0, .35, .95, .46], a: [-1.25, 1.12, .52, .3], b: [1.25, 1.2, .55, .32], c: [-1.45, .1, .42, .28], d: [1.5, .05, .45, .3], e: [0, 1.3, .42, .25], f: [-.75, -.72, .5, .28], g: [.85, -.75, .52, .28] }, lorong: [[[-.5, 2.1], [-.62, 1.75], [-.2, 1.5], [0, 1.3]], [[0, 1.3], [-.6, 1.32], [-1.25, 1.12]], [[0, 1.3], [.6, 1.4], [1.25, 1.2]], [[0, 1.3], [.12, .95], [0, .35]], [[-1.25, 1.12], [-1.6, .6], [-1.45, .1]], [[1.25, 1.2], [1.7, .6], [1.5, .05]], [[-1.45, .1], [-.7, .2], [0, .35]], [[1.5, .05], [.7, .2], [0, .35]], [[-1.45, .1], [-1.2, -.5], [-.75, -.72]], [[1.5, .05], [1.3, -.5], [.85, -.75]], [[-.75, -.72], [0, -.55], [.85, -.75]]] };
function liang3(t, o = {}) {
  const PX = 2048, kx = PX / 6, X = x => (x + 3) * kx, Y = y => (3.1 - y) * kx;
  const tx = G3.tex('ry:liang', PX, PX, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, Y(2.1)); sky.addColorStop(0, '#8fd4f5'); sky.addColorStop(1, '#e4f6ff'); c.fillStyle = sky; c.fillRect(0, 0, w, Y(2.1)); const g = c.createLinearGradient(0, Y(2.1), 0, h); g.addColorStop(0, '#b0733f'); g.addColorStop(1, '#6d4226'); c.fillStyle = g; c.fillRect(0, Y(2.1), w, h);
    const r = rng(14); for (let i = 0; i < 420; i++) { c.globalAlpha = .35; c.fillStyle = r() < .5 ? '#5a3418' : '#d09a62'; ellipse(c, r() * w, Y(2.0) + r() * h, 4 + r() * 13, 3 + r() * 8, r() * 3); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = '#5fb858'; c.fillRect(0, Y(2.1) - 14, w, 40); for (let x = 0; x < w; x += 26) { path(c, [[x, Y(2.1) - 8], [x + 8, Y(2.1) - 34 - r() * 16], [x + 18, Y(2.1) - 8]]); c.fill(); }
    // kaki rumah: dinding + kusen pintu kayu
    c.lineWidth = 12; c.strokeStyle = INK; c.fillStyle = '#ffe3b0'; c.fillRect(X(-2.4), 0, X(.9) - X(-2.4), Y(2.12)); c.strokeRect(X(-2.4), -20, X(.9) - X(-2.4), Y(2.12) + 20); c.fillStyle = '#c98b4e'; c.fillRect(X(-.95), 0, X(-.2) - X(-.95), Y(2.12)); c.strokeRect(X(-.95), -20, X(-.2) - X(-.95), Y(2.12) + 20);
    c.lineCap = 'round'; c.lineJoin = 'round'; const jl = (lw, col) => { c.lineWidth = lw; c.strokeStyle = col; for (const L of LG.lorong) { c.beginPath(); c.moveTo(X(L[0][0]), Y(L[0][1])); for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; c.quadraticCurveTo(X((a[0] + b[0]) / 2 + (b[1] - a[1]) * .12), Y((a[1] + b[1]) / 2 + .03), X(b[0]), Y(b[1])); } c.stroke(); } }, rg = (d, col) => { c.fillStyle = col; for (const k in LG.ruang) { const [x, y, rx, ry] = LG.ruang[k]; ellipse(c, X(x), Y(y), rx * kx + d, ry * kx + d); c.fill(); } };
    jl(100, INK); rg(26, INK); jl(82, '#7d4c2a'); rg(17, '#7d4c2a'); jl(62, RY3.liang); rg(0, RY3.liang);
    for (const k in LG.ruang) { const [x, y, rx, ry] = LG.ruang[k], q = c.createRadialGradient(X(x), Y(y - ry * .3), 10, X(x), Y(y), rx * kx); q.addColorStop(0, k === 'ratu' ? 'rgba(255,190,110,.5)' : 'rgba(255,190,110,.22)'); q.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = q; ellipse(c, X(x), Y(y), rx * kx, ry * kx); c.fill(); }
  }, false, true);
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, .1, 0), M4.S(6, 6, 1)), mode: 1, tex: tx, col: '#6d4226', flat: .85, recv: true, cast: false, s0: -1, s1: -.9 });
  if (o.pekerja !== false) for (const k in LG.ruang) { if (k === 'ratu') continue; const [x, y, rx, ry] = LG.ruang[k]; for (let i = 0; i < 4; i++) { const u = Math.sin(t * .8 + i * 1.9 + x), v = Math.cos(t * .8 + i * 1.9 + x) > 0 ? 1 : -1; rayapDi([x + u * rx * .6, y - ry * (.72 + .1 * (i % 2)), .06 + i * .05], [v, 0, 0], [0, 1, 0], .17, { t, id: i + 3 }); } }
}
// titik di lorong ke-i pada q 0..1
const diLorong = (i, q) => { const L = LG.lorong[i], u = clamp(q) * (L.length - 1), k = Math.min(L.length - 2, Math.floor(u)), a = L[k], b = L[k + 1], f = u - k, cx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * .12, cy = (a[1] + b[1]) / 2 + .03; return [(1 - f) * (1 - f) * a[0] + 2 * f * (1 - f) * cx + f * f * b[0], (1 - f) * (1 - f) * a[1] + 2 * f * (1 - f) * cy + f * f * b[1] - .07, .1]; };
// mahkota: gelang + enam taring kerucut
function mahkota3(M) { const A = kerangka(M); A(M4.I(), { mesh: G3.mesh.lathe('ry:gelang', [[0, 0], [.92, 0], [1, .1], [1, .34], [.88, .4], [0, .36]]), col: '#ffd23a', line: .007, rim: .6 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .22, x = Math.sin(a) * .84, z = Math.cos(a) * .84; A(M4.chain(M4.T(x, .3, z), M4.S(.27, .62, .27)), { mesh: G3.mesh.lathe('ry:taring', [[1, 0], [.12, 1], [0, 1.02]], 10), col: '#ffd23a', line: .006, rim: .5 }); A(M4.chain(M4.T(x, .95, z), M4.S(.11)), { mesh: SPH(), col: '#ff6a5a', line: .005 }); } }
// ratu: perut raksasa bergaris, mahkota. (x, y) = alas kepala; menghadap +X. o: { t, f, telur 0..1 (keluar), sakit }
function ratu3(x, y, z, o = {}) {
  const t = o.t || 0, SP = SPH(), s = o.s || 1, M = M4.chain(M4.T(x, y, z), M4.S(s)), A = kerangka(M), dn = 1 + .04 * Math.sin(t * 4.2), pucat = clamp(o.sakit || 0);
  const bd = mixC('#f7e3b8', '#c9d6a8', pucat); A(M4.chain(M4.T(-.34, .2, 0), M4.S(.42 * dn, .215 / dn, .2)), { mesh: SP, col: bd, line: .011, rim: .5 });
  for (let i = 0; i < 6; i++) { const px = -.62 + i * .115, R = Math.sqrt(Math.max(.04, 1 - Math.pow((px + .34) / .42, 2))); A(M4.chain(M4.T(px, .2, 0), M4.S(.017, .219 * R / dn, .204 * R)), { mesh: SP, col: '#8f5a2c', recv: false }); }
  A(M4.chain(M4.T(.1, .15, 0), M4.S(.1, .09, .1)), { mesh: SP, col: '#c97f2c', line: .009 }); const H = M4.pt(M, [.26, .24, .02]);
  G3.add({ mesh: SP, M: M4.chain(M4.T(H), M4.RY(.12), M4.S(.155 * s)), col: mixC('#e09a48', '#b9c07a', pucat), mode: 2, tex: faceTex('ratu', o.f || EXPR.sombong, { t, blush: true }), line: .011, rim: .4 });
  mahkota3(M4.chain(M4.T(H), M4.T(0, .12 * s, 0), M4.RZ(-.12), M4.S(.105 * s)));
  for (const q of [-1, 1]) for (let i = 0; i < 2; i++) batang3(M, [.08 + i * .06, .1, q * .06], [.06 + i * .11, 0, q * .15], .013, '#a8621c', .004);
  return { mulut: [H[0] + .14 * s, H[1] - .05 * s, H[2] + .06 * s], ekor: M4.pt(M, [-.76, .14, 0]) };
}
// telur keluar satu per satu dari ekor, menggelinding ke kiri
function telur3R(p, t, t0, n = 9, dt = .22) { for (let i = 0; i < n; i++) { const d = t - t0 - i * dt; if (d < 0) continue; const x = p[0] - .03 - Math.min(d * .32, .06 + (n - i) * .055), y = Math.max(-.06, p[1] - d * d * 1.6) + Math.max(0, .03 * Math.sin(d * 9) * Math.exp(-d * 4)); G3.add({ mesh: SPH(), M: M4.chain(M4.T(x, y + .02, p[2] + .06 + (i % 3) * .05), M4.RZ(-d * 5), M4.S(.045 * backOut(clamp(d * 8)), .032, .032)), col: '#fffdf2', line: .006, rim: .4 }); } }
// ===== kotak umpan. M = alas tengah. buka 0..1 tutup terangkat; isi makanan (serbuk kayu + bintik racun)
function umpan3(M, o = {}) {
  const A = kerangka(M), bk = clamp(o.buka || 0); A(M4.T(0, .055, 0), { mesh: G3.mesh.rbox(.34, .11, .26, .025), col: '#3f8f6a', line: .01, rim: .2 }); A(M4.T(0, .105, 0), { mesh: G3.mesh.rbox(.29, .02, .21, .008), col: '#2a4a3a', recv: false });
  for (let i = 0; i < 11; i++) { const r = rng(i + 3), x = (r() - .5) * .22, z = (r() - .5) * .14; A(M4.chain(M4.T(x, .115 + r() * .012, z), M4.RY(r() * 3), M4.S(.036, .017, .026)), { mesh: SPH(), col: i % 3 ? '#efd09a' : '#e0b060', line: .005 }); if (o.racun && i % 2) A(M4.chain(M4.T(x + .008, .133, z + .012), M4.S(.009)), { mesh: SPH(), col: RY3.racun, recv: false, flat: 1 }); }
  A(M4.chain(M4.T(0, .11, -.13), M4.RX(-bk * 1.9), M4.T(0, .02, .13)), { mesh: G3.mesh.rbox(.36, .045, .28, .02), col: '#5fc290', line: .01, rim: .25 });
  for (const s of [-1, 1]) A(M4.T(s * .1, .035, .131), { mesh: G3.mesh.rbox(.06, .045, .01, .01), col: '#1e2a24', recv: false });
  kartu3('ry:umpan', M4.chain(M, M4.T(0, .075, .1335)), .13, .05, 260, 100, (c, w, h) => { rrect(c, 5, 5, w - 10, h - 10, 16); fillStroke(c, '#ffd23a', 7); text(c, 'UMPAN', w / 2, h / 2 + 4, 58, INK, INK, 0); }, { dyn: false });
}
// ===== meja makan yang kakinya patah. patah 0..1: kaki kanan depan lepas, meja miring ke kanan
function mejaPatah3(x, z, p, o = {}) {
  const k = clamp(p), a = -k * .3, M = M4.chain(M4.T(x - .55, .62, z), M4.RZ(a), M4.T(.55, 0, 0)), A = kerangka(M), col = '#dd9f5a', dk = '#a86f3a';
  A(M4.I(), { mesh: G3.mesh.rbox(1.3, .055, .62, .025), col, line: .011, rim: .2 }); A(M4.T(0, -.07, 0), { mesh: G3.mesh.rbox(1.16, .09, .5, .02), col: dk, line: .009 });
  for (const [sx, sz] of [[-1, 1], [-1, -1]]) batang3(M4.T(x, 0, z), [sx * .54, .55, sz * .22], [sx * .54, 0, sz * .22], .034, dk, .009);
  for (const sz of [1, -1]) { if (!k) batang3(M4.T(x, 0, z), [.54, .55, sz * .22], [.54, 0, sz * .22], .034, dk, .009); else { batang3(M, [.54, -.08, sz * .22], [.54, -.2, sz * .22], .034, dk, .009); batang3(M4.T(x, 0, z), [.6 + k * .1, lerp(.36, .04, k), sz * .22 + k * .1], [.54 + k * .5, .035, sz * .22 + k * .2], .034, dk, .009); } }
  bayang3(x, 0, z, .75, .4, .25); return { M, atas: (px, pz) => M4.mul(M, M4.T(px, .03, pz)) };
}
function piring3(M, s = 1, isi) { const A = kerangka(M4.mul(M, M4.S(s))); A(M4.I(), { mesh: G3.mesh.lathe('ry:piring', [[0, 0], [.07, 0], [.13, .022], [.135, .03], [.07, .012], [0, .012]]), col: '#ffffff', line: .008, rim: .3 }); if (isi) { A(M4.chain(M4.T(0, .03, 0), M4.S(.07, .045, .07)), { mesh: SPH(), col: '#fffdf2', line: .006 }); A(M4.chain(M4.T(.06, .035, .04), M4.S(.04, .02, .03)), { mesh: SPH(), col: '#d9802c', line: .005 }); } }

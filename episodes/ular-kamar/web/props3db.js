// ---------- props3db.js: benda rumah 3D bersama, jilid 2 (23-12-2026, batch 29 Des - 1 Jan). Muat sesudah bantu3d.js. ----------
// Kerangka lokal: F(m, item) menambah benda relatif ke matriks dasar.
const kerangka = M => (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it));
const SPH = () => G3.mesh.sphere();
const batang3 = (M, a, b, r, col, ln = .007, o = {}) => G3.add(Object.assign({ mesh: G3.mesh.tube(), M: M4.seg(M4.pt(M, a), M4.pt(M, b), r), col, line: ln }, o));
// ===== pintu kayu + kusen. (x, z) = tengah bawah. o: { w, h, buka (rad, ke arah kamera), col, yaw }. hasil: { D matriks daun (asal di engsel bawah), gagang, titik(px, py) di muka daun }
function pintu3(x, z, o = {}) {
  const w = o.w || .92, h = o.h || 2.0, col = o.col || '#c98b4e', F = M4.chain(M4.T(x, 0, z), M4.RY(o.yaw || 0)), A = kerangka(F), D = M4.chain(F, M4.T(-w / 2, 0, .05), M4.RY(-(o.buka || 0))), B = kerangka(D);
  for (const s of [-1, 1]) A(M4.T(s * (w / 2 + .06), h / 2 + .03, .03), { mesh: G3.mesh.rbox(.12, h + .06, .14, .02), col: '#8a5a34', line: .01 });
  A(M4.T(0, h + .1, .03), { mesh: G3.mesh.rbox(w + .24, .13, .14, .02), col: '#8a5a34', line: .01 });
  A(M4.T(0, h / 2, -.01), { mesh: G3.mesh.rbox(w, h, .02, .005), col: o.dalam || '#3a2c3c', flat: 1, recv: false });
  B(M4.T(w / 2, h / 2, 0), { mesh: G3.mesh.rbox(w - .01, h - .01, .055, .02), col, line: .01, rim: .15 });
  for (const [y, k] of [[.27, .38], [.74, .4]]) { B(M4.T(w / 2, h * y, .028), { mesh: G3.mesh.rbox(w * .7, h * k, .018, .012), col: mixC(col, '#8a5a34', .35), line: .006 }); B(M4.T(w / 2, h * y, .036), { mesh: G3.mesh.rbox(w * .6, h * k - .09, .02, .012), col: mixC(col, '#ffffff', .12), line: .005 }); }
  B(M4.chain(M4.T(w - .09, h * .49, .06), M4.S(.036)), { mesh: SPH(), col: '#ffd23a', line: .007, rim: .5 });
  return { D, gagang: M4.pt(D, [w - .09, h * .49, .09]), titik: (px, py, pz = .05) => M4.pt(D, [w / 2 + px, py, pz]) };
}
// ===== kursi makan kayu. ambruk 0..1: kaki mekar, dudukan jatuh
function kursi3(x, z, yaw = 0, o = {}) {
  const k = clamp(o.ambruk || 0), y = lerp(.42, .07, k), M = M4.chain(M4.T(x, 0, z), M4.RY(yaw)), A = kerangka(M), col = '#d08a4a', dk = '#a86632';
  A(M4.chain(M4.T(0, y, 0), M4.RX(k * .2), M4.RZ(k * .14)), { mesh: G3.mesh.rbox(.46, .05, .44, .02), col, line: .01, rim: .2 });
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const a = [sx * .19, lerp(y - .02, .05, k), sz * .17], b = [sx * lerp(.2, .5 + .1 * sz, k), lerp(0, .03, k), sz * lerp(.18, .42, k)]; batang3(M, a, b, .024, dk, .008); }
  const br = M4.chain(M4.T(0, y, -.2), M4.RX(-k * 1.15)), S = M4.mul(M, br);
  for (const s of [-1, 1]) batang3(S, [s * .19, 0, 0], [s * .19, .52, -.03], .022, dk, .008);
  for (const h of [.24, .36, .48]) kerangka(S)(M4.T(0, h, -.02), { mesh: G3.mesh.rbox(.42, .07, .03, .012), col, line: .008 });
  bayang3(x, 0, z, .36, .3, .26); return { duduk: M4.pt(M, [0, y + .03, 0]), y };
}
// ===== ember. isi 0..1 air. (x, y, z) = alas
function ember3(x, y, z, o = {}) {
  const s = o.s || 1, M = M4.chain(M4.T(x, y, z), M4.S(s)), A = kerangka(M);
  A(M4.I(), { mesh: G3.mesh.lathe('p3b:ember', [[0, 0], [.15, 0], [.2, .27], [.215, .275], [.215, .3], [.185, .3], [.14, .03], [0, .03]]), col: o.col || '#2f9be0', line: .01, rim: .3 });
  const P = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI; P.push([Math.cos(a) * .205, .28 + Math.sin(a) * (o.gagang == null ? .02 : o.gagang), Math.sin(a) * .2]); } A(M4.I(), { mesh: G3.mesh.path('p3b:gagang' + (o.gagang || 0), P, .008, 8), col: '#d8dce8', line: .004 });
  if (o.isi > 0) A(M4.chain(M4.T(0, .03 + .24 * o.isi, 0), M4.S(lerp(.145, .185, o.isi), 1, lerp(.145, .185, o.isi))), { mesh: G3.mesh.lathe('p3b:air', [[1, 0], [1, .004], [0, .006]]), col: o.air || '#6fc3ff', recv: false, rim: .8 });
  if (!o.gantung) bayang3(x, y, z, .26 * s, .22 * s, .25);
  return { atas: [x, y + .3 * s, z], air: [x, y + (.03 + .24 * (o.isi || 0)) * s, z] };
}
// ===== kaleng semprot serangga. M = titik genggam (tengah), corong ke arah +Z lokal. hasil: mulut (dunia), arah
function semprot3(M, o = {}) {
  const A = kerangka(M), col = o.col || '#e5392f';
  A(M4.T(0, -.13, 0), { mesh: G3.mesh.lathe('p3b:kaleng', [[0, 0], [.05, 0], [.055, .01], [.055, .22], [.035, .25], [0, .25]]), col, line: .009, rim: .35 });
  A(M4.T(0, .14, .005), { mesh: G3.mesh.rbox(.05, .05, .06, .012), col: '#ffffff', line: .007 }); A(M4.T(0, .145, .04), { mesh: G3.mesh.rbox(.018, .018, .03, .006), col: '#39415f', line: .004 });
  kartu3('p3b:labelSemprot', M4.chain(M, M4.T(0, -.02, .0565)), .08, .14, 160, 280, (c, w, h) => { rrect(c, 8, 8, w - 16, h - 16, 24); fillStroke(c, '#fff7e0', 9); c.save(); c.translate(w / 2, h / 2); ellipse(c, 0, 26, 24, 40); c.fillStyle = '#7a4a24'; c.fill(); circle(c, 0, -28, 20); c.fill(); c.restore(); drawX(c, w / 2, h / 2, 52, 1); }, { dyn: false });
  return { mulut: M4.pt(M, [0, .145, .06]), arah: V3.norm(M4.dir(M, [0, 0, 1])) };
}
// semburan kabut (layar) dari titik dunia a ke b. k kekuatan
function sembur(ctx, a, b, k, t, o = {}) {
  if (k <= 0) return; const A = G3.project(a), B = G3.project(b), n = o.n || 12, R = o.r || 90, col = o.col || '235,248,255';
  scr(ctx, c => { for (let i = 0; i < n; i++) { const q = (t * (o.v || 2.6) + i / n) % 1, w = Math.sin(i * 2.4 + t * 3) * R * .5 * q; uap(c, lerp(A[0], B[0], q) + w * .4, lerp(A[1], B[1], q) + w, 16 + R * q, k * .8 * (1 - q * .75), col); } });
}
// ===== kacamata di kepala tokoh (HM = matriks kepala dari stick3d/orang)
function kacamata3(HM, o = {}) {
  const hr = .19 * SK, A = kerangka(HM), col = o.col || '#2b2f45', y = .12 * hr, z = hr * 1.0; const P = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU; P.push([Math.cos(a), Math.sin(a), 0]); }
  for (const s of [-1, 1]) { const m = M4.chain(M4.T(s * hr * .4, y, z), M4.RY(s * .3), M4.S(hr * .33)); A(m, { mesh: G3.mesh.path('p3b:kaca', P, .1, 8), col, line: .006 }); A(M4.chain(m, M4.RX(Math.PI / 2)), { mesh: G3.mesh.lathe('p3b:lensa', [[1, -.01], [1, .01], [0, .01]]), col: '#cfeaff', alpha: .3, recv: false, cast: false, rim: .5 }); batang3(HM, [s * hr * .72, y, z * .93], [s * hr * .93, y + .01, hr * .4], .009, col, .004); }
  batang3(HM, [-hr * .08, y, z * 1.06], [hr * .08, y, z * 1.06], .011, col, .004);
}
// ===== kalender sobek di layar: n lembar terlepas selama k 0..1, tulisan akhir
function kalenderS(ctx, x, y, s, k, str, t, o = {}) {
  if (k <= 0) return; const n = o.n || 7; scr(ctx, c => { c.translate(x, y); const z = s * backOut(clamp(k * 6)); c.scale(z, z); c.rotate(-.04); const hal = (num, col) => { rrect(c, -130, -120, 260, 270, 26); fillStroke(c, '#fffdf6', 11); rrect(c, -130, -120, 260, 70, 24); fillStroke(c, col || '#e5392f', 11); text(c, num, 0, 55, 150, INK, INK, 0); };
    const p = clamp((k - .08) / .8) * n, i = Math.min(n - 1, Math.floor(p)), q = p - i; hal(String(o.bulan ? i + 1 : i + 1), o.col); if (p < n) { c.save(); c.globalAlpha = 1 - q; c.translate(q * 190, q * 60 - q * q * 20); c.rotate(q * 1.2); hal(String(i + 1), o.col); c.restore(); }
    if (str) { rrect(c, -250, 170, 500, 92, 30); fillStroke(c, '#241f45', 11); text(c, str, 0, 218, 58, '#ffd23a', INK, 0); } });
}
// ===== payung. M = ujung gagang (pegangan) sumbu +Y ke atas. buka 0..1
function payung3(M, o = {}) {
  const A = kerangka(M), k = clamp(o.buka == null ? 1 : o.buka), r = lerp(.09, .62, k), h = lerp(.55, .26, k), col = o.col || '#ef5a4a';
  batang3(M, [0, -.05, 0], [0, .95, 0], .014, '#8a5a34'); batang3(M, [0, -.05, 0], [.06, -.1, 0], .016, '#8a5a34');
  A(M4.chain(M4.T(0, .95 - h * .55, 0), M4.S(r, h, r)), { mesh: G3.mesh.lathe('p3b:payung', [[1, 0], [.96, .22], [.8, .52], [.5, .82], [.2, .97], [0, 1]], 8), col, line: .011, rim: .3 });
  A(M4.chain(M4.T(0, .95 - h * .55 + h, 0), M4.S(.02, .06, .02)), { mesh: SPH(), col: '#8a5a34', line: .005 });
}
// ===== jam weker bulat. (x,y,z) = alas. jam = desimal (2.5 = 02.30), dering 0..1
function weker3(x, y, z, o = {}) {
  const t = o.t || 0, s = o.s || 1, dr = o.dering || 0, M = M4.chain(M4.T(x + dr * Math.sin(t * 60) * .012, y + dr * Math.abs(Math.sin(t * 34)) * .02, z), M4.RY(o.yaw || 0), M4.RZ(dr * Math.sin(t * 55) * .09), M4.S(s)), A = kerangka(M), col = o.col || '#ff6a5a';
  for (const q of [-1, 1]) { batang3(M, [q * .06, .06, 0], [q * .1, 0, .02], .014, '#39415f'); A(M4.chain(M4.T(q * .09, .3, 0), M4.RZ(-q * .5), M4.S(.055, .04, .055)), { mesh: SPH(), col: '#ffd23a', line: .007, rim: .4 }); }
  A(M4.chain(M4.T(0, .16, 0), M4.RX(Math.PI / 2), M4.S(.15, .05, .15)), { mesh: G3.mesh.lathe('p3b:weker', [[0, -1], [.9, -1], [1, -.6], [1, .6], [.9, 1], [0, 1]]), col, line: .01, rim: .3 }); batang3(M, [0, .3, 0], [0, .35, 0], .012, '#39415f');
  kartu3('p3b:mukaWeker' + (o.id || ''), M4.chain(M, M4.T(0, .16, .053)), .26, .26, 300, 300, (c, w) => jarumJam(c, w / 2, w / 2, w * .47, o.jam == null ? 7 : o.jam), { flat: .8 });
  return { atas: M4.pt(M, [0, .36, 0]), pusat: M4.pt(M, [0, .16, .05]) };
}
// muka jam bundar 2D dengan jarum menurut jam desimal
function jarumJam(c, x, y, r, jam, o = {}) {
  circle(c, x, y, r); fillStroke(c, o.bg || '#fffdf6', r * .07); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU - Math.PI / 2, q = i % 3 ? .86 : .78; line(c, x + Math.cos(a) * r * q, y + Math.sin(a) * r * q, x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92, r * (i % 3 ? .04 : .07)); }
  const m = (jam % 1) * TAU - Math.PI / 2, h = (jam % 12) / 12 * TAU - Math.PI / 2; line(c, x, y, x + Math.cos(h) * r * .5, y + Math.sin(h) * r * .5, r * .12); line(c, x, y, x + Math.cos(m) * r * .74, y + Math.sin(m) * r * .74, r * .08, o.merah ? '#e5392f' : INK); circle(c, x, y, r * .08); c.fillStyle = '#e5392f'; c.fill();
}
// jam dinding 3D bundar
function jamDinding3(x, y, z, jam, o = {}) { const M = M4.chain(M4.T(x, y, z), M4.RY(o.yaw || 0), M4.S(o.s || 1)); kerangka(M)(M4.chain(M4.RX(Math.PI / 2), M4.S(.2, .03, .2)), { mesh: G3.mesh.lathe('p3b:jd', [[0, -1], [1, -1], [1, 1], [0, 1]]), col: o.col || '#2f7fd8', line: .01, rim: .3 }); kartu3('p3b:jd' + (o.id || ''), M4.chain(M, M4.T(0, 0, .034)), .35, .35, 340, 340, (c, w) => jarumJam(c, w / 2, w / 2, w * .47, jam), { flat: .8 }); }
// serpihan/debu beterbangan dari titik dunia p (layar). k 0..1 umur
function serpih(ctx, p, k, o = {}) { if (k <= 0 || k >= 1) return; const a = G3.project(p), n = o.n || 14, R = rng(o.seed || 4), z = 2.2 / Math.max(.4, a[2]) * (o.s || 1); scr(ctx, c => { for (let i = 0; i < n; i++) { const an = (o.a0 == null ? 0 : o.a0) + R() * (o.lebar || TAU), v = (120 + R() * 300) * z, x = a[0] + Math.cos(an) * v * k, y = a[1] + Math.sin(an) * v * k + 520 * z * k * k, r = (9 + R() * 14) * z * (1 - k * .5); c.save(); c.translate(x, y); c.rotate(an + k * 9 * (R() - .5)); rrect(c, -r, -r * .6, r * 2, r * 1.2, r * .3); fillStroke(c, (o.cols || ['#c98b4e', '#e3b27a', '#8a5a34'])[i % 3], 4); c.restore(); } }); }
// asap bergumpal 3D (bola lembut). P = [[x,y,z,r],...] bergerak, a = kepekatan
function asap3(P, a = .5, col = '#ffffff') { if (a <= 0) return; for (const [x, y, z, r] of P) if (r > .005) G3.add({ mesh: SPH(), M: M4.chain(M4.T(x, y, z), M4.S(r, r * .88, r)), col, alpha: a, recv: false, cast: false, rim: .4, flat: .5 }); }

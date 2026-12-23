// ---------- jambu3d.js: aset episode "Jambunya mulus, kok isinya ulat?" (23-12-2026) ----------
// Jambu biji utuh/digigit/dibungkus/dibelah, ulat (larva lalat buah), lalat buah, pisau, senter, selang air, kaca pembesar, truk.
const JB = { kulit: '#b5d94c', kulitDk: '#8fb83a', daging: '#fff6df', merah: '#ff8f98', biji: '#f4e2a8', ulat: '#fff0c4', plastik: '#dff4ff' };
const jambuMesh = () => G3.mesh.lathe('jb:utuh', Array.from({ length: 21 }, (_, i) => { const a = -Math.PI / 2 + i / 20 * Math.PI, y = Math.sin(a); return [Math.max(0, Math.cos(a) * (1 - .1 * y)), y * 1.1]; }));
// M: pusat jambu (sisi depan +Z), r = jari-jari. o: { f, id, gigit 0..1, titik 0..1, daun, plastik 0..1, t, col }
function jambu3(M, r = .1, o = {}) {
  const SP = G3.mesh.sphere(), A = (m, it) => G3.add(Object.assign({ M: M4.chain(M, m) }, it));
  A(M4.S(r), { mesh: jambuMesh(), col: o.col || JB.kulit, line: .011, rim: .35 });
  A(M4.S(r), { mesh: G3.mesh.lathe('jb:mahkota', [[0, -1.22], [.2, -1.24], [.24, -1.12], [.16, -1.02], [0, -1.02]]), col: '#6f8a34', line: .007 });
  A(M4.I(), { mesh: G3.mesh.tube(), M: M4.seg(M4.pt(M, [0, r * 1.05, 0]), M4.pt(M, [r * .06, r * 1.42, 0]), r * .07), col: '#7a5a34', line: .006 });
  if (o.daun !== false) A(M4.chain(M4.T(r * .42, r * 1.36, 0), M4.RZ(.35), M4.S(r * .5, r * .17, r * .1)), { mesh: SP, col: '#4fae5a', line: .007 });
  A(M4.chain(M4.T(-r * .5, r * .5, r * .74), M4.RY(-.55), M4.RZ(.6), M4.S(r * .13, r * .24, r * .03)), { mesh: SP, col: '#eefab8', recv: false, flat: 1 });
  if (o.titik > 0) A(M4.chain(M4.T(r * .3, r * .34, r * .93), M4.S(r * .032 * backOut(clamp(o.titik)))), { mesh: SP, col: '#4a3a1c', recv: false });
  if (o.f) kartu3('jb:muka' + (o.id || 0), M4.chain(M, M4.T(0, 0, r * 1.1)), r * 1.7, r * 1.36, 420, 336, (c, w, h) => { c.clearRect(0, 0, w, h); propFace(c, w / 2, h / 2 - 10, 330, o.f, { t: o.t || 0 }); }, { flat: .85 });
  if (o.gigit > 0) { const k = backOut(clamp(o.gigit)); kartu3('jb:gigit', M4.chain(M, M4.T(0, -r * .02, r * 1.05)), r * 1.45 * k, r * 1.35 * k, 420, 392, (c, w, h) => { c.clearRect(0, 0, w, h); const P = []; for (let i = 0; i < 11; i++) { const a = i / 11 * TAU; P.push([w / 2 + Math.cos(a) * 158, h / 2 + Math.sin(a) * 146]); } c.beginPath(); P.forEach(([x, y], i) => { const n = P[(i + 1) % 11], mx = (x + n[0]) / 2, my = (y + n[1]) / 2, dx = mx - w / 2, dy = my - h / 2, L = Math.hypot(dx, dy); i ? 0 : c.moveTo(x, y); c.quadraticCurveTo(mx + dx / L * 48, my + dy / L * 48, n[0], n[1]); }); c.closePath(); fillStroke(c, JB.daging, 15); circle(c, w / 2, h / 2, 104); c.fillStyle = JB.merah; c.fill(); const q = rng(4); for (let i = 0; i < 13; i++) { const a = q() * TAU, d = 45 + q() * 50; ellipse(c, w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 9, 6, a); c.fillStyle = JB.biji; c.fill(); } circle(c, w / 2, h / 2, 34); fillStroke(c, '#7a3a34', 8); }, { dyn: false, flat: .8 }); }
  if (o.plastik > 0) plastik3(M, r, o.t || 0);
}
// kantong plastik bening menggembung + ikatan di atas
function plastik3(M, r, t) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.chain(M, m) }, it));
  A(M4.chain(M4.T(0, -r * .1, 0), M4.S(r * 1.42, r * 1.62, r * 1.42)), { mesh: G3.mesh.sphere(), col: JB.plastik, alpha: .34, recv: false, cast: false, rim: 1.1, flat: .6 });
  A(M4.chain(M4.T(0, r * 1.42, 0), M4.S(r)), { mesh: G3.mesh.lathe('jb:ikat', [[.5, -.12], [.16, .06], [.14, .14], [.34, .42], [.3, .42], [.08, .16], [0, .14]]), col: '#c4e6f6', line: .007, recv: false });
  A(M4.chain(M4.T(0, r * 1.52, 0), M4.S(r)), { mesh: G3.mesh.lathe('jb:karet', [[.17, -.06], [.21, 0], [.17, .06], [0, .06]]), col: '#e5392f', line: .006 });
  for (const [a, y, h] of [[-.7, .3, .5], [.55, -.3, .36]]) A(M4.chain(M4.RY(a), M4.T(0, r * y, r * 1.36), M4.RZ(.2), M4.S(r * .06, r * h, r * .02)), { mesh: G3.mesh.sphere(), col: '#ffffff', recv: false, cast: false, flat: 1 });
}
// setengah jambu, sisi potong menghadap +Z lokal. o: { lubang 0..1 (jejak ulat), key }
function belahJambu3(M, r = .16, o = {}) {
  G3.add({ mesh: G3.mesh.lathe('jb:setengah', [[0, -1], [.38, -.92], [.71, -.71], [.92, -.38], [1, -.02], [.97, 0], [0, 0]]), M: M4.chain(M, M4.S(r, r * 1.1, r), M4.RX(Math.PI / 2)), col: JB.kulit, line: .012, rim: .3 });
  kartu3('jb:potong' + (o.lubang ? 'U' : 'B') + (o.key || ''), M4.chain(M, M4.T(0, 0, .004)), r * 1.94, r * 2.13, 620, 682, (c, w, h) => { c.clearRect(0, 0, w, h); const x = w / 2, y = h / 2; ellipse(c, x, y, 304, 334); c.fillStyle = '#cfe88a'; c.fill(); ellipse(c, x, y, 282, 312); c.fillStyle = JB.daging; c.fill(); ellipse(c, x, y, 198, 224); c.fillStyle = JB.merah; c.fill(); ellipse(c, x, y, 112, 132); c.fillStyle = '#ffb3b8'; c.fill(); const q = rng(o.lubang ? 5 : 9); for (let i = 0; i < 40; i++) { const a = q() * TAU, d = 116 + q() * 66; ellipse(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 1.12, 12, 8, a); c.fillStyle = JB.biji; c.fill(); c.lineWidth = 3; c.strokeStyle = 'rgba(150,90,50,.55)'; c.stroke(); }
    if (o.lubang) { c.lineCap = 'round'; c.lineJoin = 'round'; for (const [lw, col] of [[46, '#a5583f'], [28, '#6d3328']]) { c.lineWidth = lw; c.strokeStyle = col; for (const P of [[[170, 180], [240, 260], [210, 360], [290, 420]], [[470, 230], [400, 300], [440, 400]], [[330, 560], [370, 500], [330, 440]]]) { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } } } }, { dyn: false, flat: .8 });
}
// ulat: rantai bola melengkung. M: pangkal (rotasi + geser saja). Kurva di bidang XY lokal: a0 = arah awal, bend = total lengkung (rad).
// o: { L, r, a0, bend, f (muka), id, t, muka: matriks arah kepala dunia }. Hasil: titik kepala
function ulat3(M, o = {}) {
  const L = o.L || .16, r = o.r || .024, n = 9, SP = G3.mesh.sphere(); let a = o.a0 == null ? Math.PI / 2 : o.a0, p = [0, 0, 0], H = null; const st = L / n, P = [p];
  for (let i = 0; i < n; i++) { p = [p[0] + Math.cos(a) * st, p[1] + Math.sin(a) * st, 0]; a += (o.bend || 0) / n; P.push(p); }
  P.forEach((q, i) => { const w = M4.pt(M, q), R = r * (i === 0 ? .8 : 1 + .1 * Math.sin(i * 1.3)); if (i === n) { H = w; G3.add({ mesh: SP, M: M4.chain(M4.T(w), o.muka || M4.I(), M4.S(r * 1.5)), col: JB.ulat, mode: 2, tex: faceTex('ulat' + (o.id || 0), o.f || { eyes: 'normal', mouth: 'smile' }, { t: o.t || 0 }), line: .008, rim: .3 }); } else G3.add({ mesh: SP, M: M4.chain(M4.T(w), M4.S(R)), col: i % 2 ? JB.ulat : '#ffe6a6', line: .008, rim: .3 }); });
  return H;
}
// ulat menjulur dari permukaan ke arah +Z lalu naik, bergoyang. p = lubang (dunia), k = keluar 0..1
function ulatKeluar3(p, k, o = {}) { if (k <= 0) return null; const t = o.t || 0, i = o.id || 0, q = backOut(clamp(k)); return ulat3(M4.chain(M4.T(p), M4.RZ((o.miring || 0) + Math.sin(t * 5 + i * 1.9) * .22), M4.RY(-Math.PI / 2)), Object.assign({ L: .15 * q, r: .02, a0: .15, bend: 1.7 }, o)); }
// lalat buah, menghadap +X lokal. s = skala, o: { t, terbang 0..1, tusuk 0..1 (alat telur ke bawah), f }
function lalatBuah3(M, s = 1, o = {}) {
  const t = o.t || 0, SP = G3.mesh.sphere(), B = M4.chain(M, M4.S(s)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(B, m) }, it)), tb = (a, b, r, col, ln = .005) => G3.add({ mesh: G3.mesh.tube(), M: M4.seg(M4.pt(B, a), M4.pt(B, b), r * s), col, line: ln });
  A(M4.S(.075, .068, .068), { mesh: SP, col: '#8a4a26', line: .009, rim: .3 });
  A(M4.chain(M4.T(-.13, -.012, 0), M4.RZ(.12), M4.S(.105, .072, .072)), { mesh: SP, col: '#d9702c', line: .009, rim: .3 });
  for (const z of [-.022, .022]) A(M4.chain(M4.T(.005, .05, z), M4.RZ(-.05), M4.S(.05, .02, .008)), { mesh: SP, col: '#ffd23a', recv: false }); for (const x of [-.165]) A(M4.chain(M4.T(x, -.01, 0), M4.RZ(.12), M4.S(.016, .0755, .0755)), { mesh: SP, col: '#5a3418', recv: false });
  A(M4.chain(M4.T(.095, .015, 0), M4.S(.056)), { mesh: SP, col: '#c47a3c', line: .009 });
  for (const z of [-1, 1]) { A(M4.chain(M4.T(.112, .03, z * .035), M4.S(.032, .038, .03)), { mesh: SP, col: '#d8342c', line: .007, rim: .6 }); A(M4.chain(M4.T(.13, .046, z * .05), M4.S(.009)), { mesh: SP, col: '#ffffff', flat: 1, recv: false }); }
  for (const z of [-1, 1]) for (const x of [.045, 0, -.045]) { const k = [x * 1.6, -.09, z * .1], f = [x * 2.1, -.125 + (o.terbang ? .02 : 0), z * .125]; tb([x, -.045, z * .045], k, .006, INK, 0); tb(k, f, .005, INK, 0); }
  const fl = o.terbang ? Math.sin(t * 90) * .7 : .04; for (const z of [-1, 1]) A(M4.chain(M4.T(-.01, .055, z * .03), M4.RX(-z * (.25 + fl)), M4.RY(z * .45), M4.T(-.13, 0, z * .03), M4.S(.16, .006, .06)), { mesh: SP, col: '#e9f4ff', alpha: .72, recv: false, rim: .8, line: o.terbang ? 0 : .005 });
  if (o.tusuk > 0) tb([-.22, -.03, 0], [-.235, -.03 - .15 * o.tusuk, 0], .011, '#7a4a1c');
}
function pisau3(M) { G3.add({ mesh: G3.mesh.rbox(.36, .1, .014, .006), M: M4.mul(M, M4.T(-.2, 0, 0)), col: '#dfe6f0', line: .009, rim: .5 }); G3.add({ mesh: G3.mesh.rbox(.19, .06, .035, .016), M: M4.mul(M, M4.T(.08, .02, 0)), col: '#8a4a2c', line: .009 }); }
// senter dari titik p menghadap q, berkas cahaya kerucut
function senter3(p, q, k = 1) {
  const d = V3.norm(V3.sub(q, p)), a = V3.sub(p, V3.mul(d, .1)), b = V3.add(p, V3.mul(d, .06)), T3 = G3.mesh.tube(); G3.add({ mesh: T3, M: M4.seg(a, b, .028), col: '#3f6fd1', line: .009 }); G3.add({ mesh: T3, M: M4.seg(b, V3.add(b, V3.mul(d, .045)), .045), col: '#2c3350', line: .009 });
  if (k > 0) { const s = V3.add(b, V3.mul(d, .045)), n = 5; for (let i = 0; i < n; i++) { const u = V3.lerp(s, q, i / n), v = V3.lerp(s, q, (i + 1) / n); G3.add({ mesh: T3, M: M4.seg(u, v, lerp(.045, .12, i / n)), col: '#fff2a0', alpha: .3 * k, flat: 1, recv: false, cast: false }); } }
}
// kaca pembesar: cincin + gagang
function kaca3(p, r = .15, arah = [.6, -1]) { const P = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU; P.push([Math.cos(a), Math.sin(a), 0]); } G3.add({ mesh: G3.mesh.path('jb:cincin', P, .1, 10), M: M4.chain(M4.T(p), M4.S(r)), col: '#e5392f', line: .008 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p), M4.S(r * .96, r * .96, .004)), col: '#dff4ff', alpha: .28, recv: false, cast: false, rim: .8 }); const L = Math.hypot(arah[0], arah[1]), d = [arah[0] / L, arah[1] / L]; const g = [p[0] + d[0] * r * 1.95, p[1] + d[1] * r * 1.95, p[2]]; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([p[0] + d[0] * r * 1.06, p[1] + d[1] * r * 1.06, p[2]], g, .022), col: '#8a4a2c', line: .008 }); return g; }
// air selang: butiran melengkung dari a ke b
function airSelang3(a, b, t) { const SP = G3.mesh.sphere(); for (let i = 0; i < 16; i++) { const q = (t * 2.6 + i / 16) % 1, p = V3.lerp(a, b, q); p[1] += Math.sin(q * Math.PI) * .07; G3.add({ mesh: SP, M: M4.chain(M4.T(p), M4.S(.022 + .01 * q)), col: '#7fd0ff', recv: false, rim: .8, line: .004 }); } const r = rng(9); for (let i = 0; i < 12; i++) { const q = (t * 2.2 + i / 12) % 1, an = r() * TAU; G3.add({ mesh: SP, M: M4.chain(M4.T(b[0] + Math.cos(an) * q * .26, b[1] + .1 * q - .42 * q * q, b[2] + Math.sin(an) * q * .16), M4.S(.016 * (1 - q * .6))), col: '#a9e2ff', recv: false }); } }
// truk bak terbuka, menghadap +X. o: { putar (roda), gonc }
function truk3(x, z, o = {}) {
  const F = M4.chain(M4.T(x, .03 + Math.abs(Math.sin((o.gonc || 0) * 9)) * .018, z), M4.RZ(Math.sin((o.gonc || 0) * 7) * .008), M4.S(o.s || 1)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)), C = '#e8503c', K = '#f2b14c';
  A(M4.T(0, .27, 0), { mesh: G3.mesh.rbox(2.05, .1, .62, .03), col: '#39415f', line: .011 });
  A(M4.T(.74, .62, 0), { mesh: G3.mesh.rbox(.56, .64, .7, .09), col: C, line: .013, rim: .25 }); A(M4.T(1.0, .43, 0), { mesh: G3.mesh.rbox(.2, .3, .68, .06), col: C, line: .012 });
  A(M4.T(.78, .74, .352), { mesh: G3.mesh.rbox(.32, .24, .012, .005), col: '#bfe9fb', line: .008 }); A(M4.T(1.1, .43, .2), { mesh: G3.mesh.sphere(), M: M4.mul(F, M4.chain(M4.T(1.1, .43, .22), M4.S(.03, .055, .055))), col: '#fff3a8', line: .007 });
  A(M4.T(-.3, .36, 0), { mesh: G3.mesh.rbox(1.42, .06, .72, .015), col: '#b97b42', line: .01 });
  for (const y of [.47, .6]) { A(M4.T(-.3, y, .36), { mesh: G3.mesh.rbox(1.42, .1, .035, .012), col: K, line: .01 }); A(M4.T(-.3, y, -.36), { mesh: G3.mesh.rbox(1.42, .1, .035, .012), col: K, line: .01 }); A(M4.T(.4, y, 0), { mesh: G3.mesh.rbox(.035, .1, .72, .012), col: K, line: .01 }); if (o.pintu !== false) A(M4.T(-1.0, y, 0), { mesh: G3.mesh.rbox(.035, .1, .72, .012), col: K, line: .01 }); }
  for (const wx of [.72, -.55]) for (const s of [-1, 1]) { const M = M4.chain(M4.T(wx, .17, s * .34), M4.RX(Math.PI / 2 * s)); A(M, { mesh: G3.mesh.lathe('jb:ban', [[0, -.06], [.17, -.06], [.19, -.03], [.19, .03], [.17, .06], [0, .06]]), col: '#2c3040', line: .009 }); A(M4.mul(M, M4.T(0, .062, 0)), { mesh: G3.mesh.lathe('jb:velg', [[.09, 0], [.08, .012], [0, .014]]), col: '#dfe4ee', line: .006 }); for (let i = 0; i < 3; i++) A(M4.chain(M, M4.RY((o.putar || 0) + i * TAU / 3), M4.T(.05, .078, 0)), { mesh: G3.mesh.rbox(.05, .008, .018, .003), col: '#8b93a8' }); }
  bayang3(x, 0, z, 1.25 * (o.s || 1), .55 * (o.s || 1), .35); return { bak: M4.pt(F, [-.3, .39, 0]), F };
}
// karung sayur di bak
function karungBak3(F, dx, dz, col = '#dcbf8a') { G3.add({ mesh: G3.mesh.rbox(.34, .4, .3, .12), M: M4.chain(F, M4.T(dx, .56, dz)), col, line: .011, rim: .2 }); G3.add({ mesh: G3.mesh.rbox(.1, .08, .1, .03), M: M4.chain(F, M4.T(dx, .79, dz)), col, line: .008 }); }
function lalat2(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); for (const q of [-1, 1]) { c.save(); c.rotate(q * (.5 + .1 * Math.sin(t * 40))); ellipse(c, q * 62, -34, 62, 24, q * -.3); fillStroke(c, '#e9f4ff', 8); c.restore(); } ellipse(c, 0, 36, 34, 52); fillStroke(c, '#d9702c', 10); for (const d of [58]) { line(c, -29, d, 29, d, 11, '#5a3418'); } circle(c, 0, -34, 40); fillStroke(c, '#c47a3c', 10); for (const q of [-1, 1]) { ellipse(c, q * 25, -40, 17, 21); fillStroke(c, '#d8342c', 7); circle(c, q * 25 - 5, -48, 5); c.fillStyle = '#fff'; c.fill(); } c.restore(); }

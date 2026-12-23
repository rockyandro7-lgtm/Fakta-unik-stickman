// ---------- hpk3d.js: aset episode "HP panas dimasukin kulkas biar adem?" (23-12-2026) ----------
// Kulkas dengan freezer yang bisa dibuka, telur berwajah di rak, HP bermuka, punggung HP + kamera berembun, wajan, lap, rantai embun.
const HPK = { panas: '#ff6a4a', dingin: '#8fd4ff', es: '#d9f1ff', embun: '#9fdcff' };
// layar HP berisi muka. suhu -1 (beku) .. 1 (panas)
const isiMuka = (f, suhu = 0, t = 0) => c => { const bg = suhu >= 0 ? mixC('#7cc6ff', '#ff5a3c', suhu) : mixC('#7cc6ff', '#dff3ff', -suhu); c.fillStyle = bg; c.fillRect(-LW, -LH, LW * 2, LH * 2); if (suhu > .5) { c.fillStyle = 'rgba(255,220,90,.35)'; for (let i = 0; i < 3; i++) { c.beginPath(); const x = -80 + i * 80; c.moveTo(x - 34, LH); c.quadraticCurveTo(x - 20 + Math.sin(t * 8 + i) * 16, LH - 130, x, LH - 190 - Math.sin(t * 9 + i * 2) * 20); c.quadraticCurveTo(x + 24, LH - 120, x + 34, LH); c.fill(); } } propFace(c, 0, -30, 210, f, { t }); };
// kulkas dengan freezer terbuka: fz 0..1 (pintu freezer). isiF(F) menggambar isi freezer. Sisanya = opsi kulkas3d
function kulkasF3d(o = {}) {
  const fz = clamp(o.fz || 0), yB = kf3(505) + .02, asli = G3.add, tahan = []; if (fz <= 0) return kulkas3d(o);
  G3.add = it => { if (it.M[13] > yB) tahan.push(it); else asli.call(G3, it); }; let K; try { K = kulkas3d(o); } finally { G3.add = asli; }
  const { w, h, d } = KL3, F = K.F, A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)), P = KKP, yS = kf3(418), y0 = kf3(505), zf = d / 2, body = { col: P.body, line: .011, rim: .2 };
  A(M4.T(0, (yS + y0) / 2, 0), Object.assign({ mesh: G3.mesh.rbox(w, y0 - yS, d, .02) }, body)); A(M4.T(0, h - .035, 0), Object.assign({ mesh: G3.mesh.rbox(w, .07, d, .03) }, body)); for (const s of [-1, 1]) A(M4.T(s * (w / 2 - .028), (y0 + h) / 2, 0), Object.assign({ mesh: G3.mesh.rbox(.056, h - y0, d, .02) }, body));
  A(M4.T(0, (y0 + h) / 2, -d / 2 + .03), { mesh: G3.mesh.rbox(w - .04, h - y0, .05, .01), col: '#cfeaff', recv: false, flat: .7 });
  for (let i = 0; i < 8; i++) { const L = .05 + (i * 29 % 30) / 600; A(M4.chain(M4.T(-w / 2 + .1 + i * (w - .2) / 7, h - .07, zf - .12), M4.S(.016, L, .016)), { mesh: icicle(), col: P.ice, line: .005, recv: false }); }
  for (const [x, r] of [[-.3, .07], [-.22, .05], [.3, .065], [.24, .045], [.08, .03]]) A(M4.chain(M4.T(x, y0 + .01, -.02), M4.S(r * 1.4, r * .7, r)), { mesh: G3.mesh.sphere(), col: '#ffffff', line: .005, recv: false });
  A(M4.T(-.26, y0 + .06, -.12), { mesh: G3.mesh.rbox(.2, .1, .12, .015), col: '#7fb6ff', line: .007, recv: false });
  const H = V3.add([KL3.x, 0, KL3.z], [-w / 2 + .016, 0, zf + .012]), R = M4.chain(M4.T(H), M4.RY(-fz * 1.95), M4.T(-H[0], 0, -H[2])); tahan.slice(1).forEach(it => G3.add(Object.assign({}, it, { M: M4.mul(R, it.M) })));
  K.freezer = M4.pt(F, [.05, y0 + .14, zf - .14]); return K;
}
// titik di rak telur (dunia): i = 0..3 telur berwajah, 'hp' = slot HP
const RAKY = kf3(300) + .01, telurP = i => [KL3.x - .29 + i * .098, RAKY + .056, KL3.z + .2], slotHP = [KL3.x + .17, RAKY + .115, KL3.z + .17];
function telurRak(t, f, n = 4) { for (let i = 0; i < n; i++) { const p = telurP(i), g = Math.sin(t * 2 + i) * .04; const M = M4.chain(M4.T(p), M4.RZ(g)); G3.add({ mesh: G3.mesh.lathe('hk:telur', [[0, -1], [.45, -.88], [.82, -.5], [.95, -.1], [.88, .35], [.62, .82], [.3, 1.08], [0, 1.16]]), M: M4.mul(M, M4.S(.046)), col: '#f0c79a', line: .007, rim: .3, recv: false }); if (f) kartu3('hk:telur' + i, M4.chain(M, M4.T(0, .002, .049)), .086, .069, 320, 256, (c, w, h) => { c.clearRect(0, 0, w, h); propFace(c, w / 2, h / 2 - 8, 252, typeof f === 'function' ? f(i) : f, { t: t + i }); }, { flat: .9 }); } }
// HP bermuka (menghadap +Z lokal M)
const hpMuka = (M, h, f, suhu, t, key = 'm') => hp3d(M, { key: 'muka' + key, h, t, isi: isiMuka(f, suhu, t) });
// punggung HP: lempeng + modul kamera. o: { h, col, kabut 0..1, tetes 0..1, gores }
function hpBelakang3(M, o = {}) {
  const k = (o.h || .5) / 600, Mk = M4.mul(M, M4.S(k)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(Mk, m) }, it)); A(M4.I(), { mesh: G3.mesh.slab(300, 600, HP_D, 46), col: o.col || APP.caseB, line: .01, rim: .4 });
  A(M4.T(-56, 190, 22), { mesh: G3.mesh.slab(150, 160, 16, 34), col: '#2c3350', line: .008, rim: .5 });
  kartu3('hk:kamera' + (o.id || ''), M4.chain(Mk, M4.T(-56, 190, 32)), 150, 160, 450, 480, (c, w, h) => { c.clearRect(0, 0, w, h); for (const [x, y, r] of [[140, 150, 88], [310, 330, 88]]) { circle(c, x, y, r); fillStroke(c, '#8b93a8', 12); circle(c, x, y, r * .72); c.fillStyle = '#10142c'; c.fill(); circle(c, x, y, r * .42); c.fillStyle = '#3f5fc8'; c.fill(); circle(c, x - r * .24, y - r * .26, r * .16); c.fillStyle = '#fff'; c.fill(); if (o.kabut > 0) { circle(c, x, y, r * .74); c.fillStyle = `rgba(226,240,250,${.86 * o.kabut})`; c.fill(); } if (o.tetes > 0) { const q = rng(3 + x); for (let i = 0; i < 9; i++) { const a = q() * TAU, d = q() * r * .6; ellipse(c, x + Math.cos(a) * d, y + Math.sin(a) * d, (7 + q() * 9) * o.tetes, (9 + q() * 11) * o.tetes); c.fillStyle = '#7cc8f5'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#3f86b8'; c.stroke(); } } } circle(c, 330, 140, 34); fillStroke(c, '#fff3b0', 9); }, { flat: .9 });
  return { M: Mk, pt: (x, y, z = 0) => M4.pt(Mk, [x, -y, z]) };
}
function lap3(p, g, col = '#ff9a6a') { for (let i = 0; i < 4; i++) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p[0] + (i - 1.5) * .035, p[1] + Math.sin(i * 2) * .012, p[2]), M4.RZ(g + i), M4.S(.055, .042, .02)), col: i % 2 ? col : '#ffd0a8', line: .008 }); }
// wajan kecil di kompor meja
function wajanHP3(x, z, t) { const y = MJ.y; G3.add({ mesh: G3.mesh.rbox(.5, .07, .34, .02), M: M4.T(x, y + .035, z), col: '#dfe4ee', line: .01 }); G3.add({ mesh: G3.mesh.lathe('hk:tungku', [[0, 0], [.11, 0], [.11, .02], [0, .025]]), M: M4.T(x, y + .07, z), col: '#39415f', line: .006 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x + Math.cos(a) * .1, y + .1, z + Math.sin(a) * .08), M4.S(.014, .028 + .007 * Math.sin(t * 20 + i * 2), .014)), col: '#5aa9ff', flat: 1, recv: false }); } G3.add({ mesh: G3.mesh.lathe('hk:wajan', [[0, 0], [.13, 0], [.19, .055], [.18, .06], [.125, .012], [0, .012]]), M: M4.T(x, y + .125, z), col: '#3a4055', line: .01, rim: .5 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x + .19, y + .175, z], [x + .42, y + .2, z + .04], .018), col: '#8a4a2c', line: .008 }); return [x, y + .16, z]; }

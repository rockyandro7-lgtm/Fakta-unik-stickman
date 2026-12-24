// ---------- mandi3d.js: set KAMAR MANDI 3D dengan bak air (23-12-2026), bisa dipakai ulang ----------
// Lantai y = 0, dinding z = MD3.wall. Bak di kanan (MD3.bak), keran di atasnya. Muat sesudah props3db.js.
const MD3 = { wall: -1.3, bak: { x: .42, z: -.82, w: 1.2, d: .78, h: .7, t: .08, air: .58 }, keran: [.12, 1.02], ubin: '#d8f0ee', biru: '#4fb4dc', lantai: '#b9cfd6' };
function mandiTex() {
  const ubin = (key, bg, isi, n, m) => G3.tex(key, 1024, 1024, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); const a = w / n, b = h / m, r = rng(4); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { c.fillStyle = isi[(r() * isi.length) | 0]; c.beginPath(); c.roundRect(i * a + 3, j * b + 3, a - 6, b - 6, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(i * a + 9, j * b + 9, a * .32, 5); } }, false, true);
  return { dind: ubin('md:dind', '#a9cfcc', ['#e4f6f4', '#dcf1ef', '#d4ecea'], 14, 14), lantai: ubin('md:lantai', '#8fabb5', ['#c4d8de', '#b9cfd6', '#adc6ce'], 18, 18), bak: ubin('md:bak', '#2f86ae', ['#5cc0e6', '#4fb4dc', '#46a8d0'], 8, 5) };
}
// o: { t, tutup 0..1 (tutup kayu di atas bak), air 0..1 (isi), kosong, handuk }
function mandi3d(t, o = {}) {
  const X = mandiTex(), A = it => G3.add(it), B = MD3.bak, z0 = MD3.wall;
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 1.4), M4.RX(-Math.PI / 2), M4.S(6, 6, 1)), mode: 1, tex: X.lantai, col: MD3.lantai, cast: false, s0: -1, s1: -.9 });
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.2, z0), M4.S(6, 6, 1)), mode: 1, tex: X.dind, col: MD3.ubin, cast: false, s0: -1, s1: -.9 });
  // jendela kecil + handuk
  A({ mesh: G3.mesh.rbox(.74, .42, .06, .03), M: M4.T(-.55, 2.1, z0 + .02), col: '#fffaf0', line: .01 }); A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(-.55, 2.1, z0 + .055), M4.S(.62, .3, 1)), col: o.gelap ? '#26306a' : '#bfe6f8', flat: 1, recv: false, cast: false });
  if (o.handuk !== false) { batang3(M4.I(), [-1.02, 1.5, z0 + .08], [-.4, 1.5, z0 + .08], .016, '#c8d2e0'); A({ mesh: G3.mesh.rbox(.36, .62, .05, .024), M: M4.T(-.72, 1.2, z0 + .09), col: '#ff9ab0', line: .01, rim: .15 }); A({ mesh: G3.mesh.rbox(.37, .07, .055, .02), M: M4.T(-.72, 1.0, z0 + .092), col: '#ffffff', line: .006 }); }
  // bak: empat dinding + air
  const y = B.h / 2, kt = { mode: 1, tex: X.bak, col: MD3.biru, line: .011 };
  A(Object.assign({ mesh: G3.mesh.rbox(B.w, B.h, B.t, .03), M: M4.T(B.x, y, B.z + B.d / 2 - B.t / 2) }, kt)); A(Object.assign({ mesh: G3.mesh.rbox(B.w, B.h, B.t, .03), M: M4.T(B.x, y, B.z - B.d / 2 + B.t / 2) }, kt));
  for (const s of [-1, 1]) A(Object.assign({ mesh: G3.mesh.rbox(B.t, B.h, B.d, .03), M: M4.T(B.x + s * (B.w / 2 - B.t / 2), y, B.z) }, kt));
  A({ mesh: G3.mesh.rbox(B.w - .1, .04, B.d - .1, .01), M: M4.T(B.x, .05, B.z), col: '#3a90b8' });
  const isi = o.air == null ? 1 : o.air; if (isi > .03) A({ mesh: G3.mesh.rbox(B.w - B.t * 2 + .01, .02, B.d - B.t * 2 + .01, .005), M: M4.T(B.x, lerp(.09, MD3.bak.air, isi), B.z), col: o.airCol || '#7fd0f2', recv: true, rim: .9, cast: false });
  if (o.riak && isi > .5) for (let i = 0; i < 4; i++) { const q = (t * .5 + i * .25) % 1, p = [[-.3, .08], [.2, -.1], [.02, .14], [.36, .1]][i]; const P = []; for (let j = 0; j <= 26; j++) { const a = j / 26 * TAU; P.push([Math.cos(a), 0, Math.sin(a) * .8]); } A({ mesh: G3.mesh.path('md:riak', P, .05, 6), M: M4.chain(M4.T(B.x + p[0], MD3.bak.air + .013, B.z + p[1]), M4.S(.03 + q * .12, .05, .03 + q * .12)), col: '#e8fbff', recv: false, cast: false, alpha: .8 * (1 - q) }); }
  // keran di dinding, di atas bak
  const [kx, ky] = MD3.keran; batang3(M4.I(), [kx, ky, z0 + .02], [kx, ky, z0 + .24], .026, '#c8d2e0', .008); batang3(M4.I(), [kx, ky, z0 + .24], [kx, ky - .1, z0 + .26], .024, '#c8d2e0', .008); batang3(M4.I(), [kx, ky, z0 + .13], [kx, ky + .07, z0 + .13], .014, '#c8d2e0', .006); A({ mesh: G3.mesh.rbox(.13, .028, .03, .012), M: M4.chain(M4.T(kx, ky + .08, z0 + .13), M4.RY(.4)), col: '#e5392f', line: .006 });
  if (o.tutup > 0) { const q = clamp(o.tutup), yT = lerp(B.h + .6, B.h + .03, easeIn(q)); for (let i = 0; i < 5; i++) A({ mesh: G3.mesh.rbox((B.w + .06) / 5 - .01, .05, B.d + .08, .016), M: M4.chain(M4.T(B.x, yT, B.z), M4.RZ((1 - q) * .5), M4.T((i - 2) * (B.w + .06) / 5, 0, 0)), col: i % 2 ? '#d99f68' : '#c98b4e', line: .009 }); A({ mesh: G3.mesh.rbox(.24, .05, .07, .02), M: M4.chain(M4.T(B.x, yT, B.z), M4.RZ((1 - q) * .5), M4.T(0, .05, 0)), col: '#8a5a34', line: .008 }); }
  return { keran: [kx, ky - .11, z0 + .26], air: [B.x, MD3.bak.air, B.z] };
}
// aliran/tetes air dari titik dunia p sampai tinggi y1
function airTurun3(p, y1, t, deras = 1, r = .014) { if (deras > .5) batang3(M4.I(), p, [p[0], y1, p[2]], r + .003 * Math.sin(t * 30), '#8fdcff', .004, { recv: false }); else for (let i = 0; i < 2; i++) { const q = (t * 1.4 + i * .5) % 1; G3.add({ mesh: SPH(), M: M4.chain(M4.T(p[0], lerp(p[1], y1, q * q), p[2]), M4.S(.018, .026, .018)), col: '#8fdcff', line: .004, recv: false }); } }
// sapu ijuk. dari = titik genggam atas, ke = ujung bawah (dunia)
function sapu3(a, b, o = {}) { const d = V3.norm(V3.sub(b, a)), m = V3.add(b, V3.mul(d, -.2)); batang3(M4.I(), a, m, .017, o.gagang || '#c98b4e'); batang3(M4.I(), V3.add(m, V3.mul(d, -.03)), V3.add(m, V3.mul(d, .03)), .034, '#ff6a5a'); for (let i = -4; i <= 4; i++) batang3(M4.I(), m, [b[0] + i * .034, b[1] + Math.abs(i) * .006, b[2] + (i % 2) * .02], .016, i % 2 ? '#5d3d26' : '#7a5234', .005); if (o.bendera) { const p = V3.add(a, V3.mul(d, -.02)), w = o.t || 0; for (const [y, c] of [[.045, '#e5392f'], [-.03, '#ffffff']]) G3.add({ mesh: G3.mesh.rbox(.22, .075, .012, .004), M: M4.chain(M4.T(p[0], p[1] + .02, p[2]), M4.RY(.5 * Math.sin(w * 9)), M4.T(.12, y, 0)), col: c, line: .005, flat: .5 }); } }
// tongkat pel basah
function pel3(a, b, o = {}) { const d = V3.norm(V3.sub(b, a)), m = V3.add(b, V3.mul(d, -.09)); batang3(M4.I(), a, m, .016, '#4f7fd1'); for (let i = 0; i < 11; i++) { const an = i / 11 * TAU; batang3(M4.I(), m, [b[0] + Math.cos(an) * .13, .015, b[2] + Math.sin(an) * .09], .02, i % 2 ? '#fff6e0' : '#e8dcc0', .005); } }

// ---------- fogging3d.js: aset episode "Udah difogging, kok nyamuknya masih banyak?" (23-12-2026) ----------
const FG3 = { jentik: '#c2a870', jentikDk: '#8f7746', kepompong: '#a98c58', air: '#4fb0e0' };
// ===== jentik berwajah, kepala di bawah, ekor ke atas. M = pusat kepala. o: { t, id, f, kc (kacamata hitam), joget 0..1 }
function jentik3(M, o = {}) {
  const A = kerangka(M), S = SPH(), t = o.t || 0, id = o.id || 0, j = o.joget == null ? 1 : o.joget, w = i => Math.sin(t * 9 + i * .75 + id * 1.9) * .011 * i * j;
  for (let i = 8; i >= 1; i--) { const r = lerp(.062, .026, i / 8); A(M4.chain(M4.T(w(i), .13 + i * .066, 0), M4.S(r, .045, r)), { mesh: S, col: i % 2 ? FG3.jentik : FG3.jentikDk, line: .006, rim: .4 }); } batang3(M, [w(8), .64, 0], [w(8) + .05, .74, 0], .013, FG3.jentikDk, .005);
  A(M4.chain(M4.T(0, .125, 0), M4.S(.098, .078, .09)), { mesh: S, col: FG3.jentik, line: .007, rim: .4 }); for (const s of [-1, 1]) for (const k of [0, 1]) batang3(M, [s * .08, .12 + k * .03, 0], [s * (.17 + .015 * Math.sin(t * 8 + k)), .1 + k * .1, .02], .006, INK, 0);
  const H = M4.pt(M, [0, 0, 0]), hs = o.s || 1; G3.add({ mesh: S, M: M4.chain(M4.T(H), M4.RY(o.yaw || 0), M4.RZ(.12 * Math.sin(t * 9 + id) * j), M4.S(.125 * hs)), col: '#dcc48c', mode: 2, tex: faceTex('jtk' + id, o.f || EXPR.lega, { t }), line: .008, rim: .4 });
  if (o.kc) { const z = .118 * hs; for (const s of [-1, 1]) G3.add({ mesh: S, M: M4.chain(M4.T(H), M4.T(s * .048 * hs, .018 * hs, z), M4.S(.042 * hs, .032 * hs, .014)), col: '#20243a', line: .004, rim: 1 }); batang3(M4.T(H), [-.02 * hs, .026 * hs, z + .008], [.02 * hs, .026 * hs, z + .008], .006, '#20243a', 0); }
}
// ===== kepompong melengkung (koma), tidur. M = pusat
function kepompong3(M, o = {}) { const A = kerangka(M), S = SPH(), t = o.t || 0; for (let i = 6; i >= 0; i--) { const a = i * .34, r = lerp(.1, .035, i / 6); A(M4.chain(M4.T(.13 * Math.sin(a) + .02, -.17 + .15 * Math.cos(a) - .05 * i * .3, -.01), M4.S(r)), { mesh: S, col: i % 2 ? FG3.kepompong : FG3.jentikDk, line: .006 }); } G3.add({ mesh: S, M: M4.chain(M, M4.S(.17)), col: FG3.kepompong, mode: 2, tex: faceTex('kpp', o.f || { eyes: 'flinch', mouth: 'smile' }, { t }), line: .009, rim: .4 }); for (const s of [-1, 1]) batang3(M, [s * .06, .14, 0], [s * .1, .25, 0], .022, FG3.jentikDk); }
// ===== irisan bak: air di bawah garis y = Y, udara di atas. Dinding bak di x ±X
function irisan3(t, o = {}) {
  const Y = 1.05, X = 1.02, A = it => G3.add(it), tu = G3.tex('fg:udara', 900, 900, (c, w, h) => { c.fillStyle = '#7fb0b8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { c.fillStyle = (i + j) % 2 ? '#a9d2d6' : '#9fcacf'; c.beginPath(); c.roundRect(i * 100 + 4, j * 100 + 4, 92, 92, 8); c.fill(); } }, false), ta = G3.tex('fg:air', 900, 1200, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fdcf6'); g.addColorStop(.5, '#4fb0e0'); g.addColorStop(1, '#2a78b4'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 5; i++) { path(c, [[80 + i * 190, 0], [160 + i * 190, 0], [60 + i * 190, h], [-90 + i * 190, h]]); c.fill(); } }, false);
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, Y + 1, -.9), M4.S(6, 6, 1)), mode: 1, tex: tu, col: '#a9d2d6', flat: .9, cast: false, recv: false }); A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, Y - 2.2, -.6), M4.S(3.2, 4.4, 1)), mode: 1, tex: ta, col: FG3.air, flat: 1, cast: false, recv: false });
  const P = []; for (let i = 0; i <= 30; i++) { const x = -X + i / 30 * 2 * X; P.push([x, Y + Math.sin(i * .9 + t * 3) * .012, -.3]); } for (let i = 0; i < 30; i++) A({ mesh: G3.mesh.tube(), M: M4.seg(P[i], P[i + 1], .02), col: '#e8fbff', recv: false, cast: false });
  for (const s of [-1, 1]) A({ mesh: G3.mesh.rbox(.2, 4.6, .8, .04), M: M4.T(s * (X + .1), Y + .22 - 2.3, -.35), mode: 1, tex: mandiTex().bak, col: MD3.biru, line: .012 });
  for (let i = 0; i < 9; i++) { const r = rng(i + 3), q = (t * (.12 + r() * .1) + r()) % 1, x = (r() - .5) * 1.8; A({ mesh: SPH(), M: M4.chain(M4.T(x + Math.sin(t * 2 + i) * .02, lerp(-.6, Y - .04, q), -.35 + r() * .5), M4.S(.012 + r() * .018)), col: '#dff6ff', alpha: .6, recv: false, cast: false, rim: 1 }); }
  return { Y, X };
}
// ===== hujan nyamuk (layar, dari titik 3D). o: { n, payung: [x, y, z, r] titik kubah payung, seed, dari, k (kepadatan) }
function hujanNyamuk(ctx, t, o = {}) {
  const n = o.n || 26, L = []; for (let i = 0; i < n; i++) { const r = rng(i * 7 + (o.seed || 1)), x = lerp(o.x0 == null ? -.95 : o.x0, o.x1 == null ? .95 : o.x1, r()), z = lerp(-.7, .55, r()), v = .75 + r() * .4, q = (t * v + r()) % 1, y0 = 2.6; let y = lerp(y0, .03, q), X = x, rot = r() * 6 + t * (3 + r() * 4) * (r() < .5 ? -1 : 1); if (o.payung) { const [px, py, pz, pr] = o.payung, d = Math.hypot(x - px, (z - pz) * .8) / pr; if (d < 1) { const yt = py + .24 * Math.sqrt(1 - d * d), qk = (y0 - yt) / (y0 - .03); if (q > qk) { const e = (q - qk) / (1 - qk), s = x < px ? -1 : 1; X = x + s * e * 1.1; y = yt + .22 * Math.sin(Math.min(1, e * 2.2) * Math.PI) - e * e * 1.5; if (y < .03) continue; } } } L.push([X, y, z, rot, r()]); }
  L.sort((a, b) => a[2] - b[2]); for (const [x, y, z, rot, s] of L) nyamuk3(ctx, [x, y, z], { t, s: .44 + s * .16, rot });
}
// bangkai nyamuk telentang di lantai (layar)
function bangkai(ctx, P, t = 0) { for (const [x, z, s, r] of P) nyamuk3(ctx, [x, .035, z], { t: 0, s: s || .28, rot: Math.PI + (r || 0) }); }
const LANTAI_NY = Array.from({ length: 22 }, (_, i) => { const r = rng(i + 40); return [-.95 + r() * 1.9, .12 + r() * .7, .24 + r() * .1, (r() - .5) * .7]; });
// sorot senter: layar gelap kecuali lingkaran di (x, y)
function sorot(ctx, x, y, r, k = .85) { scr(ctx, c => { const g = c.createRadialGradient(x, y, r * .55, x, y, r * 1.25); g.addColorStop(0, 'rgba(255,240,180,.12)'); g.addColorStop(.6, `rgba(14,18,52,${k * .45})`); g.addColorStop(1, `rgba(14,18,52,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); }
// bentol di kepala tokoh (layar). n buah pertama dari daftar
function bentolMuka(ctx, head, n) { const [x, y, r] = kepalaScr(head), P = [[-.84, .1], [.86, .06], [.02, -.72], [-.36, -.58], [.42, -.55], [-.72, -.3], [.74, -.36], [-.5, .5], [.52, .46], [.0, -.36], [.2, .74], [-.2, .72]]; scr(ctx, c => { P.forEach(([a, b], i) => bentol(c, x + a * r, y + b * r, r * .075, clamp(n - i))); }); }
// tangki asap fogging di tangan (moncong ke +Z)
function fogger3(M) { const A = kerangka(M); A(M4.I(), { mesh: G3.mesh.rbox(.16, .2, .3, .05), col: '#ff9a3c', line: .009, rim: .3 }); batang3(M, [0, .03, .12], [0, .03, .62], .04, '#8e97ad', .008); batang3(M, [0, .03, .6], [0, .03, .68], .055, '#5d667f', .008); batang3(M, [0, .1, -.06], [0, .18, .06], .018, '#39415f'); return { mulut: M4.pt(M, [0, .03, .7]) }; }

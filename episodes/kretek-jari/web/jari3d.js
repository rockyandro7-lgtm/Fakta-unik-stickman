// ---------- jari3d.js: aset episode "Jari Dikretekin Terus, Nanti Rematik?" (23-12-2026) ----------
// 3D: tangan berjari (dikretekin, kepal, bengkak), gelang KIRI/KANAN, atribut tua (kumis, jenggot, kacamata), tongkat, papan JURI, termos, kaca pembesar. 2D: tangan rematik, tulang, penampang sendi jari.
const JRP = { tinta: '#1d1820', merah: '#ff4a3a', kiri: '#ff5a4a', kanan: '#3f8cff', putih: '#f7f7f4', tulang: '#fff6e2', cairan: '#8fd6f5', kulit: '#f8cdb4' };
// jari 0..3 = telunjuk..kelingking, 4 = jempol. m = +1: jempol ke arah +X lokal, -1: ke -X. Jari menunjuk ke +Y lokal, telapak +Z.
const JD = [[.036, .034, .22, .125], [.013, .042, .07, .14], [-.012, .042, -.08, .132], [-.036, .034, -.25, .11], [.046, -.004, 1.02, .1]];
const arahJ = (i, m) => [m * Math.sin(JD[i][2]), Math.cos(JD[i][2]), 0];
const pangkalJ = (i, m) => [m * JD[i][0], JD[i][1], 0];
const ujungJ = (M, i, m, q = 1) => M4.pt(M, V3.add(pangkalJ(i, m), V3.mul(arahJ(i, m), JD[i][3] * q)));
// o: { kepal 0..1, tarik: {i: k}, merah: {i: k}, gelang: warna }
function tangan3(M, m, o = {}) {
  const S = G3.mesh.sphere(), ink = JRP.tinta, kp = clamp(o.kepal || 0), Z = Math.hypot(M[0], M[1], M[2]); G3.add({ mesh: S, M: M4.mul(M, M4.S(.056, .06, .034)), col: ink, rim: .35, recv: false });
  for (let i = 0; i < 5; i++) { const b = pangkalJ(i, m), d = arahJ(i, m), L = JD[i][3] * (1 + .16 * ((o.tarik || {})[i] || 0)), c = kp * (i === 4 ? 1.1 : 1.5), mr = (o.merah || {})[i] || 0, bk = 1 + .75 * mr; const u1 = [d[0] * Math.cos(c), d[1] * Math.cos(c), Math.sin(c)], c2 = c * 1.9, u2 = [d[0] * Math.cos(c2), d[1] * Math.cos(c2), Math.sin(c2)], p1 = V3.add(b, V3.mul(u1, L * .5)), p2 = V3.add(p1, V3.mul(u2, L * .5)), A = M4.pt(M, b), B = M4.pt(M, p1), C = M4.pt(M, p2), r = .0155 * Z, col = mr > 0 ? mixC(ink, JRP.merah, mr) : ink;
    G3.add({ mesh: G3.mesh.tube(), M: M4.seg(A, B, r * bk), col, recv: false, rim: .3 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(B, C, r * (1 + .4 * mr)), col, recv: false, rim: .3 }); G3.add({ mesh: S, M: M4.chain(M4.T(B), M4.S(r * (1.08 + 1.1 * mr))), col, recv: false, rim: .3 }); G3.add({ mesh: S, M: M4.chain(M4.T(C), M4.S(r * 1.04)), col, recv: false, rim: .3 }); }
  if (o.gelang) G3.add({ mesh: G3.mesh.lathe('jr:gelang', [[.03, -.014], [.036, -.014], [.036, .014], [.03, .014]]), M: M4.chain(M, M4.T(0, -.062, 0)), col: o.gelang, line: .006 });
}
// ===== adegan mengkretek: H = waktu bunyi; o: { pL, pR (rumah tangan, dunia), sisi(i) 'L'|'R' yang dikretekin, jari(i), tL, tR (miring), merah, gelang:{L,R}, s, awal, akhir }
const MT = (p, rz, s = 1) => M4.chain(M4.T(p), M4.RZ(rz), M4.S(s));
function kretek3(t, H, o) {
  const s = o.s || 1, tL = o.tL == null ? .16 : o.tL, tR = o.tR == null ? -.16 : o.tR, home = { L: o.pL, R: o.pR }, mk = { L: 1, R: -1 }, rz = { L: tL, R: tR };
  const pose = i => { if (i < 0 || i >= H.length) return { L: home.L, R: home.R, kL: 0, kR: 0 }; const a = o.sisi(i), b = a === 'L' ? 'R' : 'L', M = MT(home[a], rz[a], s), j = o.jari(i), d = M4.dir(M, arahJ(j, mk[a])), tk = Math.max(0, 1 - Math.abs(t - H[i] - .03) / .11), u = V3.norm(d), p = V3.add(V3.add(ujungJ(M, j, mk[a], .9), V3.mul(u, .035 + .05 * tk)), [0, -.004, .03]); return { [a]: home[a], [b]: p, ['k' + a]: 0, ['k' + b]: 1 }; };
  const n = nHit(t, H), i = n - 1, dt = Math.min(.12, H.length > 1 ? (H[1] - H[0]) * .55 : .12); let A = pose(i), B = pose(i + 1), q = 0;
  if (n === 0) { A = pose(-1); q = easeInOut(inv(H[0] - (o.awal || .35), H[0] - .02, t)); } else if (n < H.length) q = easeInOut(inv(H[n] - dt, H[n] - .01, t)); else { q = easeInOut(inv(H[i] + .22, H[i] + .5, t)); if (o.tahan) q = 0; }
  const P = { L: V3.lerp(A.L, B.L, q), R: V3.lerp(A.R, B.R, q) }, kp = { L: lerp(A.kL, B.kL, q), R: lerp(A.kR, B.kR, q) }, tk = i >= 0 ? Math.max(0, 1 - Math.abs(t - H[i] - .03) / .11) : 0, act = i >= 0 ? o.sisi(i) : null, jr = i >= 0 ? o.jari(i) : 0;
  const po = o.pole || [.9, -.8, .1]; return { arms: { L: ke(P.L, po, 2.3), R: ke(P.R, po, 2.3) }, sendi: i >= 0 ? M4.pt(MT(home[act], rz[act], s), V3.add(pangkalJ(jr, mk[act]), V3.mul(arahJ(jr, mk[act]), JD[jr][3] * .5))) : null, tk, n, gambar() { for (const k of ['L', 'R']) tangan3(MT(P[k], rz[k] * (1 - kp[k]), s), mk[k], { kepal: kp[k], tarik: act === k ? { [jr]: tk } : {}, merah: (o.merah || {})[k], gelang: (o.gelang || {})[k] }); }, P };
}
// ===== atribut tua di kepala (B = hasil stick3d)
function tua3(B, o = {}) {
  const S = G3.mesh.sphere(), hr = .19 * SK, col = o.col || JRP.putih, A = (x, y, z, a, b, c, rz = 0) => G3.add({ mesh: S, M: M4.chain(B.HM, M4.T(x * hr, y * hr, z * hr), M4.RZ(rz), M4.S(a * hr, b * hr, c * hr)), col, line: .007, recv: false, rim: .2 });
  if (o.kumis) for (const s of [-1, 1]) A(s * .17, -.3, .97, .19, .075, .07, -s * .28);
  if (o.jenggot) { A(0, -.92, .5, .3, .34, .24); for (const s of [-1, 1]) A(s * .24, -.84, .5, .2, .24, .2, s * .3); }
  if (o.kacamata) { for (const s of [-1, 1]) { let a = null; for (let i = 0; i <= 18; i++) { const q = i / 18 * TAU, x = s * .4 + Math.cos(q) * .3, y = .1 + Math.sin(q) * .3, z = Math.sqrt(Math.max(.05, 1.12 - x * x - y * y)) + .05, p = M4.pt(B.HM, [x * hr, y * hr, z * hr]); if (a) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, p, .008), col: '#3a4a7a', line: 0, recv: false }); a = p; } } G3.add({ mesh: G3.mesh.tube(), M: M4.seg(M4.pt(B.HM, [-.1 * hr, .1 * hr, 1.1 * hr]), M4.pt(B.HM, [.1 * hr, .1 * hr, 1.1 * hr]), .008), col: '#3a4a7a', recv: false }); }
}
function tongkat3(a) { const b = [a[0] - .02, .01, a[2] + .02]; G3.add({ mesh: G3.mesh.tube(), M: M4.seg(b, V3.add(a, [0, .03, 0]), .016), col: '#a8683a', line: .007 }); let p = V3.add(a, [0, .03, 0]); for (let i = 1; i <= 6; i++) { const q = i / 6 * Math.PI, r = V3.add(a, [-.045 + .045 * Math.cos(q), .03 + .05 * Math.sin(q), 0]); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(p, r, .016), col: '#a8683a', line: .007 }); p = r; } }
function papan3(M, str, col = '#ffd23a') { G3.add({ mesh: G3.mesh.rbox(.42, .24, .025, .012), M, col, line: .01 }); kartu3('jr:papan' + str, M4.chain(M, M4.T(0, 0, .016)), .38, .2, 380, 200, (c, w, h) => { c.clearRect(0, 0, w, h); text(c, str, w / 2, h / 2 + 4, 128, INK, null, 0); }, { dyn: false, flat: .9 }); }
function lup3(p, r = .15, arah = [.6, -1], mi = 0) { const ca = Math.cos(mi), sa = Math.sin(mi), W = (u, v) => V3.add(p, [u, v * ca, -v * sa]), n = 22; let a = null; for (let i = 0; i <= n; i++) { const q = i / n * TAU, b = W(Math.cos(q) * r, Math.sin(q) * r); if (a) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, .014), col: '#2c3350', line: .005 }); a = b; } const L = Math.hypot(arah[0], arah[1]), d = [arah[0] / L, arah[1] / L], e = W(d[0] * r, d[1] * r), f = W(d[0] * (r + .2), d[1] * (r + .2)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(e, f, .022), col: '#c98b4e', line: .008 }); G3.add({ mesh: G3.mesh.lathe('tc:kaca', [[1, 0], [1, .001], [0, .001]]), M: M4.chain(M4.T(p), M4.RX(Math.PI / 2 - mi), M4.S(r)), col: '#dff4ff', alpha: .22, recv: false, cast: false, flat: 1 }); return V3.lerp(e, f, .75); }
// termos (alas di p). o: { f, t }; sumbat terpisah
function termos3(p, o = {}) {
  G3.add({ mesh: G3.mesh.lathe('jr:termos', [[0, 0], [.13, 0], [.14, .02], [.14, .34], [.12, .4], [.065, .45], [.06, .5], [.045, .5], [.045, .44], [0, .44]]), M: M4.T(p), col: '#e5533d', line: .011, rim: .3 }); for (const y of [.03, .33]) G3.add({ mesh: G3.mesh.lathe('jr:pita', [[.139, 0], [.146, 0], [.146, .03], [.139, .03]]), M: M4.T(p[0], p[1] + y, p[2]), col: '#ffd23a', line: .006 });
  if (o.f) kartu3('jr:mukat', M4.T(p[0], p[1] + .2, p[2] + .147), .23, .19, 420, 346, (c, w, h) => { c.clearRect(0, 0, w, h); propFace(c, w / 2, h / 2 - 8, 330, o.f, { t: o.t || 0 }); }, { flat: .9 }); return [p[0], p[1] + .5, p[2]];
}
function sumbat3(p, rz = 0) { G3.add({ mesh: G3.mesh.lathe('jr:sumbat', [[0, -.05], [.036, -.05], [.043, .02], [.06, .025], [.06, .06], [0, .065]]), M: M4.chain(M4.T(p), M4.RZ(rz)), col: '#c98b4e', line: .008 }); }
// ================= 2D =================
// tangan rematik (gelembung): sendi merah berdenyut
function tanganRematik2(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); const F = [[[-52, -20], [-84, -88], [-60, -150]], [[-20, -40], [-34, -118], [0, -178]], [[18, -40], [32, -116], [64, -160]], [[50, -18], [88, -76], [116, -108]], [[-62, 40], [-118, 14], [-146, -34]]]; c.lineCap = 'round'; c.lineJoin = 'round';
  for (const P of F) { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = 34; c.strokeStyle = JRP.tinta; c.stroke(); } ellipse(c, 0, 24, 72, 66); c.fillStyle = JRP.tinta; c.fill(); line(c, 0, 60, 0, 150, 40, JRP.tinta); const k = .5 + .5 * Math.sin(t * 9); for (const P of F) { circle(c, P[1][0], P[1][1], 34 + 9 * k); c.fillStyle = `rgba(255,90,70,${.3 + .2 * k})`; c.fill(); circle(c, P[1][0], P[1][1], 25); fillStroke(c, JRP.merah, 7); } c.restore();
}
// tulang jari 2D tegak: pusat sendi di bawah (sisi = 1) atau di atas (-1)
function tulang2(c, x, y, len, w, sisi, o = {}) {
  const s = sisi, h = w / 2; c.save(); c.translate(x, y); c.scale(1, s); c.beginPath(); c.moveTo(-h * 1.32, -30); c.bezierCurveTo(-h * 1.5, 34, -h * .5, 40, 0, 22); c.bezierCurveTo(h * .5, 40, h * 1.5, 34, h * 1.32, -30); c.bezierCurveTo(h * 1.1, -120, h * .72, -150, h * .7, -230); c.lineTo(h * .7, -len); c.lineTo(-h * .7, -len); c.lineTo(-h * .7, -230); c.bezierCurveTo(-h * .72, -150, -h * 1.1, -120, -h * 1.32, -30); c.closePath(); fillStroke(c, JRP.tulang, 15); c.beginPath(); c.moveTo(-h * .42, -len + 60); c.lineTo(-h * .42, -200); c.lineWidth = 16; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.95)'; c.stroke(); c.restore();
  if (o.f) propFace(c, x, y - s * 165, w * .92, o.f, { t: o.t || 0 });
}
// penampang sendi: o: { tarik 0..1, gas 0..1, t, fA, fB, fG }
function sendi2(c, t, o = {}) {
  const Y = 900, tr = o.tarik || 0, up = 150 * tr, x = 540, gs = clamp(o.gas || 0); const kiri = y => 268 + 10 * Math.sin(y * .009) + 26 * Math.exp(-(((y - Y + up / 2) / 150) ** 2)) * (-1 + 1.5 * tr) * 1; c.beginPath(); for (let y = -300; y <= 2300; y += 24) { const w = kiri(y); y > -300 ? c.lineTo(x - w, y) : c.moveTo(x - w, y); } for (let y = 2300; y >= -300; y -= 24) c.lineTo(x + kiri(y), y); c.closePath(); fillStroke(c, JRP.kulit, 18);
  for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + q * 262, Y - up / 2 - 40 + i * 40); c.quadraticCurveTo(x + q * 230, Y - up / 2 - 34 + i * 40, x + q * 214, Y - up / 2 - 44 + i * 40); c.lineWidth = 9; c.strokeStyle = 'rgba(190,110,85,.7)'; c.stroke(); }
  // kantong sendi + cairan
  const a = Y - up - 30, b = Y + 30, hh = (b - a) / 2 + 66, cy = (a + b) / 2, ww = lerp(212, 184, tr); rrect(c, x - ww, cy - hh, ww * 2, hh * 2, Math.min(hh, 96)); fillStroke(c, JRP.cairan, 14); c.save(); rrect(c, x - ww + 8, cy - hh + 8, ww * 2 - 16, hh * 2 - 16, Math.min(hh, 90)); c.clip(); for (let i = 0; i < 4; i++) { const yy = cy + Math.sin(t * 2 + i * 1.8) * hh * .5; c.beginPath(); c.moveTo(x - ww + 26 + i * 100, yy); c.quadraticCurveTo(x - ww + 52 + i * 100, yy - 14, x - ww + 78 + i * 100, yy); c.lineWidth = 8; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke(); } c.restore();
  tulang2(c, x, Y - up - 44, 1200, 236, 1, { f: o.fA, t }); tulang2(c, x, Y + 44, 1200, 236, -1, { f: o.fB, t });
  if (gs > 0) { const k = backOut(gs), wob = Math.sin(t * 14) * 5; c.save(); c.translate(x, cy); for (const [dx, dy, r] of [[0, 0, 74], [-104, 18, 34], [102, -14, 38]]) { ellipse(c, dx, dy, (r + wob) * k * (dx ? 1 : 1.25), (r - wob) * k); fillStroke(c, '#ffffff', 11); ellipse(c, dx - r * .4, dy - r * .42, r * .22 * k, r * .13 * k); c.fillStyle = JRP.cairan; c.fill(); } if (o.fG) propFace(c, 0, 0, 126 * k, o.fG, { t }); c.restore(); }
}

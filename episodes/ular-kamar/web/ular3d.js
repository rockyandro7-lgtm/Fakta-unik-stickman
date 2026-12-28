// ---------- ular3d.js: ular kobra kartun 3D (28-12-2026). Dimuat sesudah gl3d.js, tokoh3d.js, bantu3d.js ----------
const UL = { badan: '#c98a2b', gelap: '#7d4a17', perut: '#ffe7ae', garis: '#d9a552', mata: '#fff04a', lidah: '#ff2f3f', mulut: '#8a1420' };
// kurva halus (Catmull-Rom) lewat semua titik
function kurva3(pts, n = 14) {
  const r = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < n; j++) { const q = j / n, q2 = q * q, q3 = q2 * q; r.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * q3))); } }
  r.push(pts[pts.length - 1]); return r;
}
// badan di lantai: pts dunia dari EKOR ke pangkal leher. belang = jumlah gelang
function badanUlar(key, pts, r, o = {}) {
  const tx = G3.tex('ul:belang' + (o.belang || 16), 64, 2048, (c, w, h) => { c.fillStyle = UL.badan; c.fillRect(0, 0, w, h); const n = o.belang || 16; for (let i = 0; i < n; i++) { const y = (i + .5) * h / n, d = h / n * .24; c.fillStyle = UL.gelap; c.fillRect(0, y - d, w, d * 2); c.fillStyle = '#e9b659'; c.fillRect(0, y - d * 1.45, w, d * .45); c.fillRect(0, y + d, w, d * .45); } });
  G3.add({ mesh: G3.mesh.path('ul:' + key, kurva3(pts, 16), q => r * (o.ekor === false ? 1 : Math.min(1, .1 + Math.pow(q / .3, .75))), 22), M: M4.I(), col: UL.badan, mode: 1, tex: tx, line: .012, rim: .3 });
}
// leher tegak + tudung + kepala. M = pangkal leher di lantai (sumbu Z = arah hadap). k = ukuran, condong = maju ke depan
function kepalaUlar(key, M, k = 1, o = {}) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.chain(M, M4.S(k), m) }, it)), h = o.h || .62, cd = o.condong || 0, H0 = o.rebah ? [0, .05, .1] : [0, h + .13, .07 + cd], mg = o.megar == null ? 1 : o.megar;
  const perut = G3.tex('ul:perutLeher', 512, 1024, (c, w, hh) => { c.fillStyle = UL.badan; c.fillRect(0, 0, w, hh); c.fillStyle = UL.perut; c.fillRect(w * .02, 0, w * .46, hh); c.fillStyle = UL.garis; for (let i = 0; i < 16; i++) c.fillRect(w * .02, i * hh / 16, w * .46, 9); });
  if (!o.rebah) {
  if (o.dyn) G3.mesh.lupa('pa:ul:leher' + key);
  const lp = kurva3([[0, -.02, 0], [0, h * .3, -.05], [0, h * .62, -.05], [0, h * .9, .01 + cd * .6], H0], 12);
  G3.add({ mesh: G3.mesh.path('ul:leher' + key, lp, q => (o.r || .085) * (1 - .22 * q), 26), M: M4.chain(M, M4.S(k)), col: UL.badan, mode: 1, tex: perut, line: .012, rim: .3 });
  // tudung: depan krem bergaris, tepi cokelat
  const td = G3.tex('ul:tudung', 1024, 1024, (c, w, hh) => { c.fillStyle = UL.badan; c.fillRect(0, 0, w, hh); c.save(); ellipse(c, w / 2, hh * .52, w * .37, hh * .42); c.fillStyle = UL.perut; c.fill(); c.clip(); c.strokeStyle = UL.garis; c.lineWidth = 17; for (let y = 90; y < hh; y += 82) { c.beginPath(); c.moveTo(0, y - 30); c.quadraticCurveTo(w / 2, y + 36, w, y - 30); c.stroke(); } c.restore();
    for (const s of [-1, 1]) { ellipse(c, w / 2 + s * 215, hh * .43, 62, 84, s * .15); c.fillStyle = UL.gelap; c.fill(); ellipse(c, w / 2 + s * 215, hh * .43, 26, 40, s * .15); c.fillStyle = UL.badan; c.fill(); } });
  A(M4.chain(M4.T(0, h * .74, .035 + cd * .45), M4.RX(.1 + cd * .5), M4.S(.275 * (o.tudung || 1) * lerp(.33, 1, mg), .3 * lerp(.86, 1, mg), .085)), { mesh: G3.mesh.sphere(), col: UL.badan, mode: 2, tex: td, line: .013, rim: .25 });
  }
  // kepala + muka
  const HM = M4.chain(M4.T(H0), M4.RY(o.yaw || 0), M4.RX(o.pitch || 0)), f = o.f || {};
  const mk = G3.tex('ul:muka' + key, 1024, 1024, (c, w) => { const X = x => w / 2 + x * w / 2, L = v => v * w / 2; c.lineJoin = c.lineCap = 'round';
    // f: { look, alis (1 galak .. -1 sedih, 0 datar), lid 0..1 kelopak turun, mulut 'taring' | 'tutup' | 'senyum' | 'cemberut' | 'o' }
    const lk = f.look || [0, 0], al = f.alis == null ? 1 : f.alis, lid = f.lid || 0, ml = f.mulut || 'taring';
    for (const s of [-1, 1]) { const ex = X(s * .4), ey = X(-.2), dn = .16 * al, base = -.17 - .14 * Math.min(0, Math.abs(al) - 1) * -1 + lid * .34; c.save(); c.beginPath(); const yL = base - (s > 0 ? -dn : dn), yR = base - (s > 0 ? dn : -dn); c.moveTo(ex - L(.42), ey + L(yL)); c.lineTo(ex + L(.42), ey + L(yR)); c.lineTo(ex + L(.42), ey + L(.5)); c.lineTo(ex - L(.42), ey + L(.5)); c.closePath(); c.clip(); ellipse(c, ex, ey, L(.27), L(.29)); c.fillStyle = UL.mata; c.fill(); c.lineWidth = L(.055); c.strokeStyle = INK; c.stroke(); ellipse(c, ex + lk[0] * L(.1), ey + lk[1] * L(.1), L(f.bulat ? .13 : .06), L(f.bulat ? .16 : .2)); c.fillStyle = INK; c.fill(); ellipse(c, ex + lk[0] * L(.1) - L(.06), ey + lk[1] * L(.1) - L(.1), L(.035), L(.045)); c.fillStyle = '#fff'; c.fill(); c.restore();
      c.beginPath(); c.moveTo(ex - L(.33), ey + L(yL + .0)); c.lineTo(ex + L(.33), ey + L(yR + .0)); c.lineWidth = L(.1); c.strokeStyle = INK; c.stroke(); }
    const my = X(.24);
    if (ml === 'taring') { // mulut menganga + taring panjang
      const mp = () => { c.beginPath(); c.moveTo(X(-.5), my + L(.02)); c.quadraticCurveTo(X(-.25), my - L(.1), X(0), my - L(.02)); c.quadraticCurveTo(X(.25), my - L(.1), X(.5), my + L(.02)); c.quadraticCurveTo(X(.46), my + L(.6), X(0), my + L(.64)); c.quadraticCurveTo(X(-.46), my + L(.6), X(-.5), my + L(.02)); c.closePath(); };
      mp(); c.fillStyle = UL.mulut; c.fill(); c.save(); c.clip(); ellipse(c, X(0), my + L(.62), L(.26), L(.2)); c.fillStyle = '#ff7f8c'; c.fill(); c.restore(); mp(); c.lineWidth = L(.06); c.strokeStyle = INK; c.stroke();
      for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(s * .4), my - L(.03)); c.lineTo(X(s * .17), my - L(.04)); c.lineTo(X(s * .25), my + L(.4)); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = L(.04); c.strokeStyle = INK; c.stroke(); }
    } else if (ml === 'o') { ellipse(c, X(0), my + L(.22), L(.17), L(.2)); c.fillStyle = UL.mulut; c.fill(); c.lineWidth = L(.06); c.strokeStyle = INK; c.stroke(); }
    else { c.beginPath(); const d = ml === 'senyum' ? .2 : ml === 'cemberut' ? -.16 : .03; c.moveTo(X(-.38), my + L(.18 - d * .4)); c.quadraticCurveTo(X(0), my + L(.18 + d * 1.5), X(.38), my + L(.18 - d * .4)); c.lineWidth = L(.075); c.strokeStyle = INK; c.stroke(); }
    for (const s of [-1, 1]) { ellipse(c, X(s * .08), X(.06), L(.024), L(.034)); c.fillStyle = INK; c.fill(); } }, true);
  A(M4.chain(HM, M4.S(.19, .165, .17)), { mesh: G3.mesh.sphere(), col: UL.badan, mode: 2, tex: mk, line: .013, rim: .3 });
  // lidah bercabang
  const ld = o.lidah === false ? 0 : o.lidah == null ? 1 : o.lidah;
  if (ld > .05) { const L0 = [0, -.1, .12], L1 = [0, -.15, .23], g = (a, b) => A(M4.chain(HM, M4.T(0, -.1 * (1 - ld), .12 * (1 - ld)), M4.S(1, 1, ld)), { mesh: G3.mesh.path('ul:ld' + key + a, b, .013, 10), col: UL.lidah, line: .006, recv: false }); g('a', kurva3([L0, [0, -.115, .18], L1], 8)); for (const s of [-1, 1]) g('b' + s, kurva3([L1, [s * .018, -.185, .25], [s * .05, -.225, .255]], 6)); }
  return M4.pt(M4.chain(M, M4.S(k), HM), [0, 0, 0]);
}
// ---------- ular yang bergerak (28-12-2026) ----------
// jalurU: jalan ular dari titik kendali, diberi lekuk kiri-kanan. at(s) = titik pada jarak s; di luar ujung diteruskan lurus.
function jalurU(ctrl, amp = .05, lam = .62, n = 18) {
  const P = kurva3(ctrl, n), C = [0]; for (let i = 1; i < P.length; i++) C.push(C[i - 1] + V3.len(V3.sub(P[i], P[i - 1])));
  const T = P.map((p, i) => V3.norm(V3.sub(P[Math.min(P.length - 1, i + 1)], P[Math.max(0, i - 1)])));
  const Q = P.map((p, i) => { const s = V3.norm(V3.cross([0, 1, 0], Math.abs(T[i][1]) > .85 ? [1, 0, 0] : T[i])), k = amp * Math.sin(C[i] / lam * TAU) * Math.min(1, C[i] / .15) * (1 - Math.abs(T[i][1])); return V3.add(p, V3.mul(s, k)); }), len = C[C.length - 1];
  const at = s => { if (s <= 0) return V3.add(Q[0], V3.mul(T[0], s)); if (s >= len) return V3.add(Q[Q.length - 1], V3.mul(T[T.length - 1], s - len)); let i = 1; while (C[i] < s) i++; return V3.lerp(Q[i - 1], Q[i], (s - C[i - 1]) / (C[i] - C[i - 1] || 1)); };
  return { len, at, arah: s => V3.norm(V3.sub(at(s + .03), at(s - .03))) };
}
// ular merayap di jalur J, kepala di jarak s, panjang L. o: { r, k (besar kepala), f, lidah, kepala false, naik (kepala terangkat) }. hasil: { p, d }
function ularRayap(key, J, s, L = 1.2, o = {}) {
  const n = 44, r = o.r || .055, P = []; for (let i = 0; i <= n; i++) P.push(J.at(s - L + L * i / n)); if (o.naik) for (let i = 0; i <= n; i++) { const q = Math.max(0, (i / n - .8) / .2); P[i] = V3.add(P[i], [0, o.naik * q * q, 0]); }
  badanD(key, P, r, o); const p = P[n], d = J.arah(s);
  if (o.kepala !== false) kepalaUlar(key, M4.chain(M4.T(p[0], p[1] - .05 * (o.k || .62), p[2]), M4.RY(Math.atan2(d[0], d[2])), M4.RX(-Math.asin(clamp(d[1], -.9, .9)) * .7), M4.T(0, 0, -.05 * (o.k || .62))), o.k || .62, { rebah: 1, f: Object.assign({ mulut: 'tutup', alis: .3 }, o.f), lidah: o.lidah == null ? 0 : o.lidah, yaw: o.yaw || 0, pitch: o.pitch || 0 });
  return { p, d };
}
// badan yang bentuknya berubah tiap frame (titik P sudah rapat, dari ekor ke leher)
function badanD(key, P, r, o = {}) {
  G3.mesh.lupa('pa:ul:' + key); const n = o.belang || 14, tx = G3.tex('ul:belang' + n, 64, 2048, c => belangU(c, n));
  G3.add({ mesh: G3.mesh.path('ul:' + key, P, q => r * (o.ekor === false ? 1 : Math.min(1, .1 + Math.pow(q / .3, .75))) * (o.gendut ? 1 + o.gendut * Math.exp(-Math.pow((q - (o.gendutQ || .5)) / .09, 2)) : 1), 16), M: M4.I(), col: UL.badan, mode: 1, tex: tx, line: .011, rim: .3, mul: o.mul });
}
function belangU(c, n) { const w = 64, h = 2048; c.fillStyle = UL.badan; c.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const y = (i + .5) * h / n, d = h / n * .24; c.fillStyle = UL.gelap; c.fillRect(0, y - d, w, d * 2); c.fillStyle = '#e9b659'; c.fillRect(0, y - d * 1.45, w, d * .45); c.fillRect(0, y + d, w, d * .45); } }
// semburan bisa dari a ke b: butir-butir cairan. k = sejauh mana sudah sampai (0..1), sisa = ekor semburan menghilang
function semburan3(a, b, k, o = {}) {
  if (k <= 0) return; const n = o.n || 26, d = V3.sub(b, a), R = rng(o.seed || 9);
  for (let i = 0; i < n; i++) { const q = i / n, x1 = R() - .5, x2 = R() - .5, x3 = R(); if (q > k || q < (o.sisa || 0)) continue; const w = (o.lebar || .05) * q, p = [a[0] + d[0] * q + x1 * w, a[1] + d[1] * q + Math.sin(q * Math.PI) * (o.naik == null ? .05 : o.naik) + x2 * w, a[2] + d[2] * q + (x3 - .5) * w], r = (o.r || .02) * (.65 + .6 * x3); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p), M4.S(r * 1.5, r, r)), col: i % 3 ? '#f3ffb0' : '#ffffff', line: .005, rim: .4, recv: false, cast: false }); }
}

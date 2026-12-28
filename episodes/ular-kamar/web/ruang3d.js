// ---------- ruang3d.js: set RUANG TENGAH 3D (23-12-2026), bisa dipakai ulang antar episode ----------
// Lantai y = 0, dinding belakang z = RG3.wall. Dari kiri ke kanan: jendela besar, stopkontak, sofa panjang. TV lewat tv3d().
// Muat sesudah tokoh3d.js, props3d.js, bantu3d.js. Cuaca jendela: o { hujan 0..1, kilat 0..1, malam 0..1, bolt: seed }
const RG3 = { wall: -1.3, win: [-.62, 1.62], ww: 1.24, wh: 1.18, colok: [.42, .82], sofa: { x0: 1.02, x1: 2.92, z: -.82, seat: .42 }, dind: ['#dfd0f2', '#c3aee3'], lantai: '#e7d3b3', sofaC: '#4f7fd1', sofaD: '#3b63ad' };
// kedipan kilat: 0..1 (nyala, redup, nyala kecil); maksimal 2 denyut supaya aman di mata
const kilatK = (t, hits) => { let v = 0; for (const h of hits || []) { const d = t - h; if (d >= 0 && d < .55) v = Math.max(v, d < .1 ? 1 : d < .2 ? .35 : d < .28 ? .8 : .8 * (1 - (d - .28) / .27)); } return v; };
function kilatTitik(x0, y0, x1, y1, seed = 1, n = 9, amp = .22) {
  const R = rng(seed), pts = [[x0, y0]], L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  for (let i = 1; i < n; i++) { const q = i / n, off = (R() - .5) * 2 * amp * L / n * 3; pts.push([lerp(x0, x1, q) + nx * off, lerp(y0, y1, q) + ny * off]); } pts.push([x1, y1]); return pts;
}
// petir bercabang 2D (layar atau tekstur). k = terang
function petir2(c, x0, y0, x1, y1, o = {}) {
  const k = clamp(o.k == null ? 1 : o.k); if (k <= 0) return; const w = o.w || 16, seed = o.seed || 1, main = kilatTitik(x0, y0, x1, y1, seed), br = [], R = rng(seed + 50);
  for (let b = 0; b < (o.cabang == null ? 3 : o.cabang); b++) { const i = 2 + Math.floor(R() * (main.length - 4)), p = main[i], a = Math.atan2(y1 - y0, x1 - x0) + (R() < .5 ? -1 : 1) * (.5 + R() * .4), l = Math.hypot(x1 - x0, y1 - y0) * (.18 + R() * .15); br.push(kilatTitik(p[0], p[1], p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l, seed + b + 7, 5)); }
  const st = (pts, lw, col) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = lw; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  c.save(); c.globalAlpha *= k; [main, ...br].forEach((p, i) => { const s = i ? .5 : 1; st(p, w * 4.5 * s, 'rgba(255,244,180,.28)'); st(p, w * 2.2 * s, 'rgba(255,244,180,.6)'); }); [main, ...br].forEach((p, i) => { const s = i ? .5 : 1; st(p, w * 1.3 * s, INK); st(p, w * s, '#fffbe6'); }); c.restore();
}
// langit di balik jendela (tekstur 720 x 690)
function langitJendela(c, w, h, t, o = {}) {
  const hj = o.hujan == null ? 1 : o.hujan, kl = clamp(o.kilat || 0), ml = clamp(o.malam || 0), g = c.createLinearGradient(0, 0, 0, h);
  const A = mixC(mixC('#7fd0ff', '#4a5685', hj), '#12183f', ml), B = mixC(mixC('#dff3fd', '#8592bb', hj), '#333a78', ml);
  g.addColorStop(0, mixC(A, '#cfd8ff', kl * .75)); g.addColorStop(1, mixC(B, '#f2f0ff', kl * .75)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  if (ml > .5 && hj < .3) { const r = rng(5); c.fillStyle = '#fff8d8'; for (let i = 0; i < 40; i++) { c.globalAlpha = .4 + r() * .6; c.beginPath(); c.arc(r() * w, r() * h * .7, 2 + r() * 3, 0, TAU); c.fill(); } c.globalAlpha = 1; c.beginPath(); c.arc(w * .72, h * .24, 56, 0, TAU); c.fillStyle = '#fff4c4'; c.fill(); }
  // awan
  const aw = mixC(mixC('#ffffff', '#5d688f', hj), '#2a3166', ml * .6), r2 = rng(9); c.fillStyle = mixC(aw, '#e8ecff', kl * .6);
  for (let i = 0; i < 15; i++) { const x = (r2() * w * 1.3 + t * 14) % (w * 1.3) - w * .15, y = r2() * h * (hj > .4 ? .3 : .25) + (hj > .4 ? 10 : 60), R = 60 + r2() * 70; if (hj <= .4 && i > 5) break; c.beginPath(); c.arc(x, y, R * (hj > .4 ? 1.25 : .8), 0, TAU); c.fill(); }
  // rumah + pohon + tiang listrik di luar
  c.lineWidth = 9; c.strokeStyle = INK; const dk = (a) => mixC(mixC(a, '#4a5080', hj * .45), '#1c2150', ml * .6);
  c.fillStyle = dk('#7cc47a'); c.fillRect(0, h * .84, w, h * .2); c.strokeRect(-10, h * .84, w + 20, h * .3);
  c.fillStyle = dk('#f2c79a'); c.fillRect(60, h * .62, 210, h * .23); c.strokeRect(60, h * .62, 210, h * .23); c.beginPath(); c.moveTo(35, h * .62); c.lineTo(165, h * .47); c.lineTo(295, h * .62); c.closePath(); c.fillStyle = dk('#c9483a'); c.fill(); c.stroke();
  c.fillStyle = dk('#8a5a34'); c.fillRect(w - 130, h * .3, 22, h * .56); c.strokeRect(w - 130, h * .3, 22, h * .56); c.fillRect(w - 190, h * .36, 142, 16); c.strokeRect(w - 190, h * .36, 142, 16);
  c.lineWidth = 6; for (const dx of [-176, -62]) { c.beginPath(); c.moveTo(w + dx, h * .36); c.quadraticCurveTo(w * .4, h * .5, -10, h * .33 + (dx < -100 ? 0 : 18)); c.stroke(); }
  if (kl > .05 && o.bolt) petir2(c, w * (.3 + .12 * (o.bolt % 4)), -10, w * (.42 + .1 * (o.bolt % 3)), h * .62, { k: Math.min(1, kl * 1.4), w: 20, seed: o.bolt * 7 + 3 });
  if (hj > .05) { const r = rng(17); c.lineCap = 'round'; for (let i = 0; i < 90 * hj; i++) { const sp = 900 + r() * 500, x = r() * (w + 160), y = (r() * h + t * sp) % (h + 80) - 60, L = 34 + r() * 30; c.lineWidth = 4; c.strokeStyle = `rgba(225,238,255,${.35 + r() * .35})`; c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * .22, y + L); c.stroke(); } }
}
function ruangTex() {
  const wall = G3.tex('rg:dinding', 2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, RG3.dind[0]); g.addColorStop(1, RG3.dind[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.2)'; for (let y = 50, j = 0; y < h; y += 118, j++) for (let x = (j % 2) * 59; x < w; x += 118) { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-9, -9, 18, 18); c.restore(); } }, false, true);
  const floor = G3.tex('rg:lantai', 2048, 2048, (c, w, h) => { c.fillStyle = RG3.lantai; c.fillRect(0, 0, w, h); const n = 14, s = w / n, r = rng(6); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.fillStyle = r() < .5 ? 'rgba(160,110,60,.07)' : 'rgba(255,255,255,.12)'; c.fillRect(i * s, j * s, s, s); } c.fillStyle = 'rgba(120,80,50,.32)'; for (let i = 0; i <= n; i++) { c.fillRect(i * s - 3, 0, 6, h); c.fillRect(0, i * s - 3, w, 6); } }, false, true);
  return { wall, floor };
}
// o: { t, hujan, kilat, malam, bolt, sofa (false = tanpa), cas: true (kepala casan menancap), colok (false = tanpa), bantal: false, karpet }
function ruang3d(t, o = {}) {
  const X = ruangTex(), z0 = RG3.wall, A = it => G3.add(it), [wx, wy] = RG3.win, ww = RG3.ww, wh = RG3.wh, KY = '#fffaf0';
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(.8, 0, 1.4), M4.RX(-Math.PI / 2), M4.S(10, 5.4, 1)), mode: 1, tex: X.floor, col: RG3.lantai, cast: false, s0: -1, s1: -.9 });
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(.8, 2.4, z0), M4.S(10, 4.8, 1)), mode: 1, tex: X.wall, col: RG3.dind[0], cast: false, s0: -1, s1: -.9 });
  A({ mesh: G3.mesh.rbox(10, .11, .04, .01), M: M4.T(.8, .055, z0 + .02), col: '#fff6e6', line: .008 });
  if (o.karpet !== false) for (const [r, col, y] of [[.95, '#f2b14c', .004], [.78, '#fff1cf', .006], [.6, '#ef7f5a', .008]]) A({ mesh: G3.mesh.lathe('rg:karpet' + r, [[r, 0], [r, .004], [0, .004]]), M: M4.chain(M4.T(o.karpetX == null ? .55 : o.karpetX, y, .35), M4.S(1, 1, .62)), col, cast: false, line: 0 });
  // jendela
  const sky = G3.tex('rg:langit', 720, 690, (c, w, h) => langitJendela(c, w, h, t, o), true);
  A({ mesh: G3.mesh.rbox(ww + .12, wh + .12, .05, .03), M: M4.T(wx, wy, z0 + .02), col: KY, line: .01 });
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(wx, wy, z0 + .05), M4.S(ww - .02, wh - .02, 1)), mode: 1, tex: sky, col: '#8592bb', cast: false, flat: 1, recv: false });
  for (const [x, y, w, h] of [[wx, wy, .04, wh], [wx, wy + .2, ww, .035]]) A({ mesh: G3.mesh.rbox(w, h, .035, .01), M: M4.T(x, y, z0 + .065), col: KY, line: .007 });
  A({ mesh: G3.mesh.rbox(ww + .3, .06, .16, .02), M: M4.T(wx, wy - wh / 2 - .08, z0 + .08), col: '#c98b4e', line: .009 });
  // gorden kiri kanan
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) A({ mesh: G3.mesh.rbox(.1, wh + .3, .07, .035), M: M4.T(wx + s * (ww / 2 + .1 + i * .075), wy - .02, z0 + .07 + (i % 2) * .02), col: '#ef7f5a', line: .008, rim: .15 });
  A({ mesh: G3.mesh.tube(), M: M4.seg([wx - ww / 2 - .34, wy + wh / 2 + .16, z0 + .1], [wx + ww / 2 + .34, wy + wh / 2 + .16, z0 + .1], .02), col: '#8a5a36', line: .007 });
  // stopkontak + kepala casan
  const [cx, cy] = RG3.colok;
  if (o.colok !== false) {
    A({ mesh: G3.mesh.rbox(.17, .17, .03, .025), M: M4.T(cx, cy, z0 + .015), col: '#ffffff', line: .009 });
    A({ mesh: G3.mesh.lathe('rg:lubang', [[.055, 0], [.055, .004], [0, .004]]), M: M4.chain(M4.T(cx, cy, z0 + .03), M4.RX(Math.PI / 2)), col: '#dfe4ee', line: .005, recv: false });
    for (const s of [-1, 1]) A({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(cx + s * .022, cy, z0 + .036), M4.S(.01, .01, .005)), col: '#39415f' });
    if (o.cas) { A({ mesh: G3.mesh.rbox(.1, .115, .1, .02), M: M4.T(cx, cy, z0 + .085), col: '#ffffff', line: .009, rim: .2 }); A({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(cx + .03, cy + .035, z0 + .137), M4.S(.01, .01, .004)), col: '#3ddc84', flat: 1 }); }
  }
  // sofa
  if (o.sofa !== false) {
    const S = RG3.sofa, L = S.x1 - S.x0, mx = (S.x0 + S.x1) / 2, C1 = RG3.sofaC, C2 = RG3.sofaD;
    A({ mesh: G3.mesh.rbox(L, .26, .74, .06), M: M4.T(mx, .2, S.z), col: C2, line: .011 });
    A({ mesh: G3.mesh.rbox(L - .1, .72, .24, .1), M: M4.T(mx, .56, S.z - .34), col: C1, line: .011, rim: .15 });
    for (let i = 0; i < 2; i++) A({ mesh: G3.mesh.rbox(L / 2 - .1, .16, .62, .06), M: M4.T(mx + (i ? 1 : -1) * (L / 4 - .04), S.seat - .06, S.z + .06), col: '#6b97e2', line: .01, rim: .2 });
    for (const s of [-1, 1]) A({ mesh: G3.mesh.rbox(.2, .56, .78, .09), M: M4.T(mx + s * (L / 2 - .02), .34, S.z + .01), col: C1, line: .011, rim: .2 });
    for (const s of [-1, 1]) A({ mesh: G3.mesh.rbox(.08, .08, .08, .02), M: M4.T(mx + s * (L / 2 - .15), .04, S.z + .28), col: '#8a5a36', line: .007 });
    bayang3(mx, 0, S.z + .1, L * .56, .5, .28);
  }
}
// bantal sofa di titik M
function bantal3d(M, col = '#ffd23a') { G3.add({ mesh: G3.mesh.rbox(.34, .34, .14, .069), M, col, line: .01, rim: .25 }); }
// ===== tokoh rebahan di sofa, kepala di kiri (-X) bersandar di lengan sofa. miring = badan atas terangkat (rad)
const SF3 = { kaki: RG3.sofa.x0 + 1.52, y: RG3.sofa.seat + .2, z: RG3.sofa.z + .12, miring: .42 };
const rotSofa = m => M4.mul(M4.RY(Math.PI / 2), M4.RX(-Math.PI / 2 + m));
function rebahSofa(o = {}) {
  const m = o.miring == null ? SF3.miring : o.miring;
  bantal3d(M4.chain(M4.T(RG3.sofa.x0 + .22, RG3.sofa.seat + .2, RG3.sofa.z + .06), M4.RZ(.5), M4.RY(Math.PI / 2)), '#ffd23a');
  return stick3d(Object.assign({}, o.P || RANI3, { x: SF3.kaki, y: SF3.y - .1, z: SF3.z, rot: rotSofa(m), t: o.t, face: o.face, headYaw: o.headYaw == null ? -.75 : o.headYaw, headPitch: o.headPitch || 0, headTilt: o.headTilt || 0, arms: o.arms, legs: o.legs || { L: [.1, -.04], R: [.1, -.04] }, armLen: 1.5 }));
}
// ===== TV di atas lemari rendah. (x, z) = pusat, yaw. o: { t, isi(c, w, h), vol 0..1 (batang volume), nyala, h }
function tv3d(x, z, yaw, o = {}) {
  const F = M4.chain(M4.T(x, 0, z), M4.RY(yaw)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)), gt = (o.getar || 0) * Math.sin((o.t || 0) * 70) * .006;
  A(M4.T(0, .24, 0), { mesh: G3.mesh.rbox(1.15, .42, .4, .04), col: '#c98b4e', line: .011, rim: .15 });
  for (const s of [-1, 1]) { A(M4.T(s * .28, .25, .205), { mesh: G3.mesh.rbox(.5, .3, .02, .02), col: '#dd9f5a', line: .008 }); A(M4.T(s * .08, .25, .225), { mesh: G3.mesh.sphere(), col: '#ffd23a', line: .005, M: M4.mul(F, M4.chain(M4.T(s * .08, .25, .225), M4.S(.02))) }); }
  A(M4.T(0, .49, 0), { mesh: G3.mesh.rbox(.34, .05, .2, .02), col: '#2c3350', line: .008 });
  A(M4.T(gt, .82, 0), { mesh: G3.mesh.rbox(1.02, .64, .07, .03), col: '#2c3350', line: .012, rim: .25 });
  const tx = G3.tex('rg:tv', 960, 560, (c, w, h) => { c.fillStyle = '#1e2338'; c.fillRect(0, 0, w, h); if (o.nyala !== false && o.isi) { c.save(); o.isi(c, w, h); c.restore(); } if (o.vol != null && o.nyala !== false) { const n = 12; rrect(c, 90, h - 130, w - 180, 86, 20); c.fillStyle = 'rgba(20,24,50,.82)'; c.fill(); text(c, 'VOL', 175, h - 84, 46, '#fff', INK, 0); for (let i = 0; i < n; i++) { rrect(c, 250 + i * 48, h - 112, 34, 50, 8); c.fillStyle = i < Math.round(o.vol * n) ? (i > 8 ? '#ff5a3c' : '#7cf0a0') : 'rgba(255,255,255,.18)'; c.fill(); } } }, true);
  A(M4.chain(M4.T(gt, .82, .037), M4.S(.95, .555, 1)), { mesh: G3.mesh.plane(), mode: 1, tex: tx, col: '#1e2338', flat: 1, recv: false, cast: false });
  bayang3(x, 0, z, .75, .4, .28);
  return { layar: M4.pt(F, [0, .82, .05]), kiri: M4.pt(F, [-.5, .9, .05]), kanan: M4.pt(F, [.5, .9, .05]), F };
}
// cahaya kilat di seluruh layar (putih lembut) + redup mendung
function cuacaLayar(ctx, k, mendung = .3) { if (mendung > 0) scr(ctx, c => { c.globalCompositeOperation = 'multiply'; c.fillStyle = mixC('#ffffff', '#6f7cc0', clamp(mendung * (1 - k * .8))); c.fillRect(0, 0, W, H); }); if (k > 0) scr(ctx, c => { c.fillStyle = `rgba(240,242,255,${.42 * clamp(k)})`; c.fillRect(0, 0, W, H); }); }

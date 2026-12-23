// ---------- cegukan3d.js: aset 3D episode "Cegukan harus dikagetin?" (22-12-2026) ----------
// Dipakai bersama dapur3d.js + env_kulkas.js (kulkas berwajah), props3d.js (bowl3d, bayang3), nyamuk3d.js (malam, latar3d, saklar3d).
const CG = { panci: '#8ea9c6', panciDk: '#5d7594', kayu: '#c98b4e', sprei: '#f6f4ec', lipat: '#d9d5c8', meja: '#dd9f5a', mejaDk: '#a86f3a', kuah: '#d08a3a', bakso: '#a5745a', hik: '#7fe3ff', paru: '#f79aa8', otot: '#e8593f', napas: '#8fd3ff', pintu: '#ffb03a' };

// ===== denyut cegukan. times = waktu tiap HIK (awal). j 0..1 naik cepat (0,07 dtk) lalu turun
const hikJ = (t, times) => { let j = 0; for (const h of times || []) { const d = t - h; if (d >= 0 && d < .42) j = Math.max(j, d < .07 ? d / .07 : Math.pow(1 - (d - .07) / .35, 2)); } return j; };
// lonjakan kaget: 0..1 melompat selama .4 dtk sesudah tiap bunyi
const hopJ = (t, times, w = .4) => { let j = 0; for (const h of times || []) { const d = t - h; if (d >= 0 && d < w) j = Math.max(j, Math.sin(d / w * Math.PI)); } return j; };
// ayunan sendok: 0 = kena panci, 1 = terangkat
const ayunSendok = (t, hits) => { let v = .8; for (const h of hits || []) { const d = t - h; if (d > -.11 && d <= 0) v = Math.min(v, -d / .11 * .95); else if (d > 0 && d < .22) v = Math.min(v, d / .22 * .8); } return v; };

// ===== panci bertangkai. M = pusat alas panci (sumbu Y = tinggi), tangkai ke arah +X lokal
function panci3d(M, o = {}) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it));
  A(M4.I(), { mesh: G3.mesh.lathe('cg:panci', [[0, 0], [.13, 0], [.15, .02], [.158, .15], [.17, .155], [.17, .172], [0, .172]]), col: CG.panci, line: .01, rim: .35 });
  A(M4.T(0, .173, 0), { mesh: G3.mesh.lathe('cg:panciIsi', [[.145, 0], [.145, .002], [0, .002]]), col: '#3c4a63', recv: false });
  A(M4.T(.27, .14, 0), { mesh: G3.mesh.rbox(.24, .032, .046, .015), col: '#3a3440', line: .008 });
  return { pegang: M4.pt(M, [.3, .14, 0]), sisi: M4.pt(M, [.1, .1, .13]), tengah: M4.pt(M, [0, .09, 0]) };
}
// sendok sayur kayu dari tangan a ke ujung b
function sendok3d(a, b) {
  const d = V3.norm(V3.sub(b, a)), a0 = V3.sub(a, V3.mul(d, .07));
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a0, b, .013), col: CG.kayu, line: .007 });
  G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(b), M4.S(.05, .05, .05)), col: CG.kayu, line: .008, rim: .25 });
}
// ===== gelas bening berisi air. M = pusat alas; isi 0..1
function gelas3d(M, o = {}) {
  const isi = clamp(o.isi == null ? .8 : o.isi), col = o.col || '#6fc3ff';
  if (isi > .02) G3.add({ mesh: G3.mesh.lathe('cg:air', [[0, .01], [.036, .01], [.043, 1], [0, 1]]), M: M4.mul(M, M4.S(1, .135 * isi, 1)), col, recv: false, rim: .3 });
  G3.add({ mesh: G3.mesh.lathe('cg:gelas', [[0, 0], [.04, 0], [.05, .15], [.046, .15], [.04, .012], [0, .012]]), M, col: '#dff4ff', alpha: .42, recv: false, cast: false });
  for (const y of [0, .15]) { const r = y ? .05 : .04, p = []; for (let i = 0; i <= 28; i++) { const q = i / 28 * TAU; p.push([Math.cos(q) * r, y, Math.sin(q) * r]); } G3.add({ mesh: G3.mesh.path('cg:bibir' + y, p, .0045, 8), M, col: INK, recv: false }); }
  return { bibir: M4.pt(M, [0, .15, 0]), sisi: s => M4.pt(M, [s * .05, .08, 0]) };
}
// ===== hantu sprei (Rani di balik kain). o: { t, k 0..1 (muncul, tangan terangkat), face (wajah mengintip dari lubang), yaw, y }
function hantu3d(x, z, o = {}) {
  const t = o.t || 0, k = clamp(o.k == null ? 1 : o.k), F = M4.chain(M4.T(x, (o.y || 0) + Math.sin(t * 3) * .015, z), M4.RY(o.yaw || 0), M4.RZ(Math.sin(t * 2.2) * .03)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it));
  const kain = G3.tex('cg:kain', 1024, 512, (c, w, h) => { c.fillStyle = CG.sprei; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const u = i * 64 + (i % 3) * 9; const g = c.createLinearGradient(u, 0, u + 34, 0); g.addColorStop(0, 'rgba(120,116,140,0)'); g.addColorStop(.5, 'rgba(120,116,140,.34)'); g.addColorStop(1, 'rgba(120,116,140,0)'); c.fillStyle = g; c.fillRect(u, 60, 34, h); } });
  for (const s of [-1, 1]) A(M4.chain(M4.T(s * .1, .035, .05), M4.S(.07, .04, .1)), { mesh: G3.mesh.sphere(), col: INK, recv: false });
  A(M4.I(), { mesh: G3.mesh.lathe('cg:sprei', [[0, .1], [.44, .1], [.47, .11], [.43, .3], [.37, .6], [.32, .85], [.3, 1.0], [.29, 1.1], [0, 1.12]]), col: CG.sprei, mode: 1, tex: kain, line: .012, rim: .15 });
  for (const s of [-1, 1]) {
    const sh = [s * .24, .9, .06], hd = [s * lerp(.34, .46, k), lerp(.55, 1.12, k) + Math.sin(t * 6 + s) * .03 * k, lerp(.1, .26, k)];
    A(M4.seg(sh, hd, 1), { mesh: G3.mesh.lathe('cg:lengan', [[.13, 0], [.1, .5], [.085, 1]]), col: CG.sprei, line: .011 });
    A(M4.chain(M4.T(hd), M4.S(.092)), { mesh: G3.mesh.sphere(), col: CG.sprei, line: .011 });
    A(M4.seg(V3.add(hd, [0, -.02, 0]), V3.add(hd, [s * .02, -.2, -.02]), 1), { mesh: G3.mesh.lathe('cg:ujung', [[.085, 0], [.05, .6], [.0, 1]]), col: CG.sprei, line: .01 });
  }
  const muka = G3.tex('cg:mukaHantu' + (o.face ? 'F' : ''), 512, 512, c => {
    c.translate(256, 256); const q = 256 / .2; c.scale(q, q);
    if (o.face) { for (const s of [-1, 1]) { ellipse(c, s * .072, -.005, .062, .066); c.fillStyle = '#4a3a34'; c.fill(); } drawFace(c, 0, 0, .19, Object.assign({}, o.face, { brow: false, mouth: 'none' }), { t }, null); }
    else { for (const s of [-1, 1]) { ellipse(c, s * .07, -.02, .036, .052, s * .12); c.fillStyle = INK; c.fill(); } ellipse(c, 0, .085, .035, .045); c.fillStyle = INK; c.fill(); }
  }, true);
  A(M4.chain(M4.T(0, 1.17, .02), M4.S(.315, .33, .315)), { mesh: G3.mesh.sphere(), col: CG.sprei, mode: 2, tex: muka, line: .012, rim: .15 });
  bayang3(x, 0, z, .5, .4, .3);
  return { head: M4.pt(F, [0, 1.17, .02]), F };
}
// ===== meja makan kecil + bangku
const MJ = { y: .6, z: .2 };
function meja3d(x, o = {}) {
  const w = o.w || 1.25, d = .58;
  G3.add({ mesh: G3.mesh.rbox(w, .055, d, .025), M: M4.T(x, MJ.y - .028, MJ.z), col: CG.meja, line: .011, rim: .2 });
  G3.add({ mesh: G3.mesh.rbox(w - .14, .09, d - .1, .02), M: M4.T(x, MJ.y - .095, MJ.z), col: CG.mejaDk, line: .009 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) G3.add({ mesh: G3.mesh.rbox(.06, MJ.y - .06, .06, .015), M: M4.T(x + sx * (w / 2 - .1), (MJ.y - .06) / 2, MJ.z + sz * (d / 2 - .08)), col: CG.mejaDk, line: .009 });
  bayang3(x, 0, MJ.z, w * .6, .4, .25);
}
function bangku3d(x, z, y = .42) {
  G3.add({ mesh: G3.mesh.lathe('cg:bangku', [[0, 0], [.19, 0], [.2, .02], [.2, .045], [0, .05]]), M: M4.T(x, y - .05, z), col: '#e8574a', line: .01, rim: .2 });
  for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .78; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x + Math.cos(a) * .12, y - .04, z + Math.sin(a) * .12], [x + Math.cos(a) * .17, 0, z + Math.sin(a) * .17], .017), col: '#d8dce8', line: .007 }); }
}
// ===== semangkok bakso. n = jumlah bakso di mangkok; loncat 0..1 = bakso terbang (kena HIK)
function bakso3d(x, y, z, o = {}) {
  const M = M4.chain(M4.T(x, y, z), M4.S(1.55)), n = o.n == null ? 5 : o.n, lc = clamp(o.loncat || 0);
  G3.add({ mesh: G3.mesh.lathe('cg:mangkok', [[0, 0], [.05, 0], [.055, .012], [.09, .05], [.112, .088], [.108, .092], [0, .092]]), M, col: '#ffffff', line: .009, rim: .2 });
  G3.add({ mesh: G3.mesh.lathe('cg:gambarMangkok', [[.0905, .05], [.1045, .075], [.0905, .05]]), M, col: '#e0433a', recv: false });
  G3.add({ mesh: G3.mesh.lathe('cg:kuah', [[.1, 0], [.1, .003], [0, .003]]), M: M4.mul(M, M4.T(0, .0915, 0)), col: CG.kuah, recv: false, rim: .2 });
  const P = [[0, 0], [.052, .02], [-.05, .025], [.025, -.05], [-.03, -.045]];
  for (let i = 0; i < n; i++) { const up = i === 1 ? lc * .42 : i === 2 ? lc * .2 : 0; G3.add({ mesh: G3.mesh.sphere(), M: M4.mul(M, M4.chain(M4.T(P[i][0] + (i === 1 ? lc * .05 : 0), .1 + up, P[i][1]), M4.S(.029))), col: CG.bakso, line: .007, rim: .3 }); }
  for (let i = 0; i < 5; i++) G3.add({ mesh: G3.mesh.rbox(.02, .004, .009, .002), M: M4.mul(M, M4.chain(M4.T(Math.cos(i * 2.4) * .07, .097, Math.sin(i * 2.4) * .07), M4.RY(i))), col: '#4fae5a', recv: false });
  bayang3(x, y, z, .24, .2, .25);
  return { atas: M4.pt(M, [0, .1, 0]) };
}
// ===== jalan siang + lampu lalu lintas + motor bebek (analogi klakson)
function jalanSiang3d() {
  const X = {
    aspal: G3.tex('cg:aspal', 1024, 1024, (c, w, h) => { c.fillStyle = '#7d8294'; c.fillRect(0, 0, w, h); const r = rng(12); for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.07)'; c.fillRect(r() * w, r() * h, 6, 6); } c.fillStyle = '#ffffff'; for (let x = 30; x < w; x += 62) c.fillRect(x, h * .70, 34, 150); c.fillRect(0, h * .655, w, 14); }, false, true),
    kota: G3.tex('cg:kota', 2048, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5fbdf2'); g.addColorStop(1, '#dff3fd'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, r] of [[300, 180, 60], [370, 160, 80], [450, 190, 55], [1250, 130, 50], [1320, 110, 70], [1400, 140, 48], [900, 260, 40], [950, 250, 52]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
      const cols = ['#f3c06b', '#9fd7a0', '#f49b83', '#8fc4ea', '#d9b5ea'];
      for (let i = 0; i < 8; i++) { const x = i * 262 - 30, y = h * .40 + (i * 37 % 3) * 46; c.fillStyle = cols[i % 5]; c.fillRect(x, y, 250, h - y); c.strokeStyle = '#2a2140'; c.lineWidth = 9; c.strokeRect(x, y, 250, h - y);
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { c.fillStyle = '#e9f7ff'; c.fillRect(x + 36 + a * 104, y + 44 + b * 120, 70, 74); c.strokeRect(x + 36 + a * 104, y + 44 + b * 120, 70, 74); }
        c.fillStyle = i % 2 ? '#e8574a' : '#2fa39b'; c.fillRect(x - 12, h * .76, 274, 40); c.strokeRect(x - 12, h * .76, 274, 40); c.fillStyle = '#7a5236'; c.fillRect(x + 34, h * .80, 180, h * .2); c.strokeRect(x + 34, h * .80, 180, h * .2); }
      for (let i = 0; i < 5; i++) { const x = 130 + i * 420; c.fillStyle = '#7a5236'; c.fillRect(x - 10, h * .72, 20, h * .28); c.beginPath(); c.arc(x, h * .66, 70, 0, TAU); c.fillStyle = '#4fae5a'; c.fill(); c.lineWidth = 9; c.stroke(); }
    }, false, true),
  };
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 0), M4.RX(-Math.PI / 2), M4.S(12, 8, 1)), mode: 1, tex: X.aspal, col: '#7d8294', cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.rbox(12, .14, .5, .03), M: M4.T(0, .07, -2.2), col: '#d9d3c4', line: .008 });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.2, -2.5), M4.S(9.4, 4.7, 1)), mode: 1, tex: X.kota, col: '#8fc4ea', cast: false, flat: 1, s0: -1, s1: -.9 });
}
// hijau 0..1; hasil: titik lampu merah & hijau
function lampuMerah3d(x, z, hijau) {
  const h = 1.72, on = hijau > .5;
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x, 0, z], [x, h, z], .035), col: '#5b6480', line: .008 });
  G3.add({ mesh: G3.mesh.rbox(.32, .84, .2, .06), M: M4.T(x, h + .38, z), col: '#2c3350', line: .011, rim: .2 });
  const L = [[.64, '#ff3b30', '#5a2430', !on], [.38, '#ffc22e', '#5a4a24', false], [.12, '#2fd45a', '#1f4a34', on]], r = [];
  for (const [dy, c1, c0, nyala] of L) { const p = [x, h + dy, z + .1]; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p), M4.S(.1, .1, .045)), col: nyala ? c1 : c0, flat: nyala ? 1 : 0, line: .007, recv: false }); r.push(p); }
  bayang3(x, 0, z, .16, .14, .3);
  return { merah: r[0], hijau: r[2] };
}
// motor bebek, depan = +Z lokal. hasil: pegangan kiri/kanan, lampu, dudukan
function motor3d(x, z, yaw, o = {}) {
  const t = o.t || 0, F = M4.chain(M4.T(x, Math.sin(t * 38) * .003, z), M4.RY(yaw)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)), R = '#e23b3b', K = '#2a2f45';
  const roda = [[0, -1], [.8, -1], [1, -.6], [1, .6], [.8, 1], [0, 1]], velg = [[0, -1], [.62, -1], [.62, 1], [0, 1]];
  for (const zz of [.6, -.62]) { A(M4.chain(M4.T(0, .26, zz), M4.RZ(Math.PI / 2), M4.S(.26, .05, .26)), { mesh: G3.mesh.lathe('roda', roda), col: K, line: .01 }); A(M4.chain(M4.T(0, .26, zz), M4.RZ(Math.PI / 2), M4.S(.26, .054, .26)), { mesh: G3.mesh.lathe('cg:velg', velg), col: '#c9d2e4', line: .006 }); }
  A(M4.chain(M4.T(0, .53, .6), M4.RX(.12)), { mesh: G3.mesh.rbox(.15, .07, .42, .035), col: R, line: .01, rim: .25 });
  for (const s of [-1, 1]) G3.add({ mesh: G3.mesh.tube(), M: M4.mul(F, M4.seg([s * .075, .26, .6], [s * .075, .72, .46], .02)), col: '#c9d2e4', line: .006 });
  A(M4.T(0, .5, -.25), { mesh: G3.mesh.rbox(.3, .3, .85, .1), col: R, line: .011, rim: .2 });
  A(M4.T(0, .7, -.32), { mesh: G3.mesh.rbox(.31, .12, .78, .05), col: K, line: .01, rim: .2 });
  A(M4.chain(M4.T(0, .66, .38), M4.RX(-.22)), { mesh: G3.mesh.rbox(.44, .52, .09, .04), col: R, line: .011, rim: .25 });
  A(M4.chain(M4.T(0, .62, .435), M4.RX(-.22)), { mesh: G3.mesh.rbox(.2, .34, .03, .015), col: '#ffffff', line: .007 });
  A(M4.T(0, .98, .33), { mesh: G3.mesh.rbox(.36, .19, .17, .07), col: R, line: .011, rim: .25 });
  A(M4.chain(M4.T(0, .98, .42), M4.S(.095, .078, .04)), { mesh: G3.mesh.sphere(), col: '#fff3b8', flat: .7, line: .009 });
  for (const s of [-1, 1]) A(M4.chain(M4.T(s * .235, .87, .4), M4.S(.045, .035, .03)), { mesh: G3.mesh.sphere(), col: '#ffab2e', line: .007 });
  G3.add({ mesh: G3.mesh.tube(), M: M4.mul(F, M4.seg([-.4, 1.04, .22], [.4, 1.04, .22], .02)), col: K, line: .006 });
  for (const s of [-1, 1]) { G3.add({ mesh: G3.mesh.tube(), M: M4.mul(F, M4.seg([s * .29, 1.04, .24], [s * .36, 1.2, .24], .01)), col: K }); A(M4.chain(M4.T(s * .38, 1.24, .24), M4.S(.07, .05, .02)), { mesh: G3.mesh.sphere(), col: '#dfeaf7', line: .008 }); }
  bayang3(x, 0, z, .42, .7, .32);
  return { L: M4.pt(F, [-.37, 1.05, .22]), R: M4.pt(F, [.37, 1.05, .22]), lampu: M4.pt(F, [0, .98, .46]), F };
}
// helm terbuka di kepala tokoh (B = hasil stick3d)
function helm3d(B, s = SK, col = '#2f7fd6') {
  const hr = .19 * s, m = G3.mesh.cap('cg:helm', ph => { const b = (1 - Math.cos(ph)) / 2; return 1.12 + .85 * Math.pow(b, 1.1); });
  G3.add({ mesh: m, M: M4.mul(B.HM, M4.S(hr * 1.13)), col, line: .012, rim: .35 });
  G3.add({ mesh: G3.mesh.rbox(hr * 1.5, hr * .1, hr * .5, hr * .05), M: M4.mul(B.HM, M4.chain(M4.T(0, hr * .62, hr * .92), M4.RX(.25))), col: '#fff', line: .009 });
}

// ================= 2D: dunia penjelasan =================
// penampang dada + tenggorokan. (0,0) = pusat dada. o: { kej 0..1 (otot tertarik ke bawah), udara 0..1 (udara masuk), pintu 0..1 (0 terbuka, 1 tertutup), t, muka, ototFace }
function drawDada(ctx, x, y, s, o = {}) {
  const t = o.t || 0, kj = clamp(o.kej || 0), pt = clamp(o.pintu || 0), ud = clamp(o.udara || 0), gt = kj > .02 && kj < .98 ? Math.sin(t * 60) * 3 : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // badan hijau (baju Budi) + kepala
  rrect(ctx, -300, -150, 600, 520, 150); fillStroke(ctx, '#2f9b5a', 14);
  rrect(ctx, -262, -112, 524, 446, 120); fillStroke(ctx, '#1f3f4a', 8);
  // tenggorokan (pipa) dari mulut ke dada
  ctx.lineCap = 'butt';
  rrect(ctx, -74, -330, 148, 260, 30); fillStroke(ctx, '#ffd9cf', 12);
  rrect(ctx, -50, -340, 100, 290, 22); ctx.fillStyle = '#7a2f3a'; ctx.fill();
  // kepala
  circle(ctx, 0, -455, 165); fillStroke(ctx, '#f6f2ea', 13);
  ctx.save(); ctx.translate(0, -455); const q = 165 / .19; ctx.scale(q, q); drawFace(ctx, 0, 0, .19, o.muka || EXPR.netral, { t }, null); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-40, -612); ctx.quadraticCurveTo(-52, -690, 0, -700); ctx.quadraticCurveTo(18, -650, 16, -612); ctx.moveTo(4, -612); ctx.quadraticCurveTo(50, -690, 86, -668); ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  // paru-paru (membesar saat udara masuk)
  const pk = 1 + .16 * ud + .015 * Math.sin(t * 2.4);
  for (const d of [-1, 1]) {
    ctx.save(); ctx.translate(d * 118, 40); ctx.scale(d * pk, pk + .05 * ud);
    ctx.beginPath(); ctx.moveTo(-68, -100); ctx.bezierCurveTo(-20, -150, 92, -110, 104, 30); ctx.bezierCurveTo(112, 100, 80, 120, 10, 104); ctx.bezierCurveTo(-50, 92, -78, 90, -74, 40); ctx.closePath(); fillStroke(ctx, CG.paru, 11);
    ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(170,50,80,.45)'; ctx.beginPath(); ctx.moveTo(-60, -50); ctx.quadraticCurveTo(0, -30, 34, 30); ctx.moveTo(-14, -26); ctx.quadraticCurveTo(26, -50, 48, -40); ctx.stroke(); ctx.restore();
  }
  rrect(ctx, -34, -90, 68, 60, 14); ctx.fillStyle = '#7a2f3a'; ctx.fill();
  // cabang ke paru
  for (const d of [-1, 1]) line(ctx, 0, -48, d * 66, -6, 40, '#7a2f3a');
  // otot di bawah paru (kubah -> mendatar waktu kejang)
  const pun = lerp(128, 232, kj), tepi = 268, tb = 62;
  ctx.beginPath(); ctx.moveTo(-236, tepi + gt); ctx.quadraticCurveTo(0, pun * 2 - tepi + gt, 236, tepi - gt); ctx.lineTo(236, tepi + tb - gt); ctx.quadraticCurveTo(0, pun * 2 - tepi + tb + 26 + gt, -236, tepi + tb + gt); ctx.closePath(); fillStroke(ctx, kj > .3 ? '#ff4a30' : CG.otot, 13);
  for (let i = -3; i <= 3; i++) { if (Math.abs(i) < 1.5) continue; const u = i / 3.6, yy = lerp(pun, tepi, u * u); line(ctx, i * 58, yy + 14 + gt, i * 58, yy + tb - 2 + gt, 8, 'rgba(120,20,20,.45)'); }
  propFace(ctx, 0, pun + 40 + gt, 118, o.ototFace || EXPR.netral, { t });
  // udara masuk: panah biru di pipa
  if (ud > .02 && pt < .9) for (let i = 0; i < 4; i++) { const p = (t * 2.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(p * Math.PI) * Math.min(1, ud * 3); panahTebal(ctx, 0, -345 + p * 210, Math.PI / 2, 74, CG.napas, 26); ctx.restore(); }
  // pintu di tenggorokan: dua daun
  for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 52, -218); ctx.rotate(d * lerp(0, Math.PI / 2, pt)); rrect(ctx, -11, -4, 22, 56, 9); fillStroke(ctx, CG.pintu, 8); ctx.restore(); }
  ctx.restore();
}
// grafik cegukan: garis denyut yang mengecil sendiri. p 0..1 = seberapa jauh garis digambar. Hasil fungsi: titik y pada u
function drawGrafik(ctx, x, y, w, h, p, o = {}) {
  const amp = u => Math.pow(1 - clamp(u / .86), .8), N = 9;
  const f = u => { const k = u * N, fr = k % 1, i = Math.floor(k), a = amp((i + .5) / N); return fr > .38 && fr < .62 ? -Math.sin((fr - .38) / .24 * Math.PI) * h * .8 * a : 0; };
  rrect(ctx, x - 40, y - h - 40, w + 80, h + 110, 40); fillStroke(ctx, '#fff8e6', 12);
  for (let i = 1; i < 5; i++) line(ctx, x, y - h * i / 5, x + w, y - h * i / 5, 4, 'rgba(60,60,110,.13)');
  line(ctx, x, y, x + w, y, 9, INK);
  ctx.beginPath(); for (let i = 0; i <= 360 * p; i++) { const u = i / 360; const px = x + u * w, py = y - 6 + f(u); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 15; ctx.strokeStyle = '#1f8fd6'; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, x + w * p, y - 6 + f(p), 15); fillStroke(ctx, '#ffd23a', 7);
}
// ikon usaha: 'panci' | 'hantu' | 'dor'
function ikonUsaha(ctx, jenis, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (jenis === 'panci') { rrect(ctx, 26, -26, 56, 14, 7); fillStroke(ctx, '#3a3440', 6); path(ctx, [[-44, -30], [38, -30], [32, 32], [-38, 32]], true); fillStroke(ctx, CG.panci, 8); line(ctx, -50, -30, 44, -30, 13, INK); }
  else if (jenis === 'hantu') { ctx.beginPath(); ctx.moveTo(-42, 44); ctx.lineTo(-38, -10); ctx.quadraticCurveTo(-34, -52, 0, -52); ctx.quadraticCurveTo(34, -52, 38, -10); ctx.lineTo(42, 44); ctx.lineTo(21, 30); ctx.lineTo(0, 44); ctx.lineTo(-21, 30); ctx.closePath(); fillStroke(ctx, CG.sprei, 8); for (const d of [-1, 1]) { ellipse(ctx, d * 14, -14, 7, 10); ctx.fillStyle = INK; ctx.fill(); } }
  else { rrect(ctx, -56, -36, 112, 62, 26); fillStroke(ctx, '#fff', 8); path(ctx, [[-14, 22], [12, 22], [-10, 48]], true); fillStroke(ctx, '#fff', 0); text(ctx, 'dor', 0, -4, 44, INK, INK, 0); }
  ctx.restore();
}
// medali di atas ikon
function medali(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const q = backOut(clamp(k)) * s; ctx.scale(q, q); path(ctx, [[-34, -70], [-8, -70], [16, 0], [-14, 6]], true); fillStroke(ctx, '#e8453c', 7); path(ctx, [[34, -70], [8, -70], [-16, 0], [14, 6]], true); fillStroke(ctx, '#2f7fd6', 7); circle(ctx, 0, 26, 42); fillStroke(ctx, '#ffd23a', 9); bintangM(ctx, 0, 26, 24); ctx.restore(); }
function bintangM(ctx, x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * TAU, q = i % 2 ? r * .45 : r; i ? ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : ctx.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); }
// air muncrat dari hidung (layar). q 0..1
function muncratHidung(c, x, y, q, r, dir = 0) {
  if (q <= 0 || q >= 1) return; const R = rng(9);
  for (let i = 0; i < 26; i++) { const d = R() * .35, p = clamp((q - d) / (1 - d)); const a = dir + (R() - .5) * 1.0, v = (.5 + R()) * r * 3.2; if (p <= 0) continue; const px = x + Math.cos(a) * v * p, py = y + Math.sin(a) * v * p + 520 * p * p * .8; const rr = (10 + R() * 15) * (1 - p * .5); circle(c, px, py, rr); c.fillStyle = CG.napas; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); }
}

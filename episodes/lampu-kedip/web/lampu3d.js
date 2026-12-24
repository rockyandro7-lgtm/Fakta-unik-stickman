// ---------- lampu3d.js: aset episode "Lampu udah dimatiin, kok masih kedip?" (25-12-2026) ----------
// Kamar Budi + pilar saklar, si Lampu (LED / mahal / kuning zaman dulu) berwajah, gelap ruangan, irisan dinding + si Listrik, keran netes + gelas di dalam lampu.
const LMP = [.5, 1.98, -.3], SKL = [1.36, 1.12, -.335], LDW = { apiTua: '#ffb52e', putih: '#fdfdf6', nyala: '#fff3a6', kuning: '#ffc04a' };
// kedip pelan: satu denyut tiap pj detik (tidak strobo). hasil 0..1
const kedip = (t, pj = 1.05, off = 0) => { const q = ((t + off) % pj + pj) % pj; return q < .09 ? q / .09 : Math.max(0, 1 - (q - .09) / .5); };
function kamarL(t, o = {}) {
  kamar3d(t, { who: 'B', night: o.night !== false, selimut: o.selimut }); plafon3(2.72);
  kt3(M4.T(1.62, 1.35, -.5), .72, 2.7, .3, .02, '#e8f3f6', { line: .012 }); saklarB(M4.T(SKL), o.saklar == null ? 0 : o.saklar, { lampu: o.lampuKecil });
}
// saklar besar. M = tengah pelat (z permukaan). on 0/1
function saklarB(M, on, o = {}) { const A = kerangka(M), s = o.s || 1; A(M4.S(s), { mesh: G3.mesh.rbox(.17, .25, .03, .03), col: '#ffffff', line: .009, rim: .2 }); A(M4.chain(M4.S(s), M4.T(0, -.01, .024), M4.RX(on ? -.24 : .24)), { mesh: G3.mesh.rbox(.09, .13, .04, .018), col: '#e3e8f2', line: .008 }); if (o.lampu) A(M4.chain(M4.S(s), M4.T(0, .092, .02), M4.S(.014)), { mesh: SPH(), col: '#ff6a3a', flat: 1, line: .005 }); }
// si Lampu gantung. p = tengah bohlam. k terang 0..1, tipe led|mahal|kuning, f muka
function lampu3(p, o = {}) {
  const t = o.t || 0, k = clamp(o.k || 0), s = o.s || 1, ty = o.tipe || 'led', on = ty === 'kuning' ? LDW.kuning : LDW.nyala, base = ty === 'kuning' ? '#f3dfae' : LDW.putih, r = .145 * s, gy = Math.sin(t * 1.6) * .04 + (o.goyang || 0);
  const M = M4.chain(M4.T(p[0], (o.atas || 2.7), p[2]), M4.RZ(gy), M4.T(0, -(o.atas || 2.7) + p[1], 0)); if (o.kabel !== false) batang3(M, [0, r + .16 * s, 0], [0, (o.atas || 2.7) - p[1], 0], .012, '#39415f', .006);
  kt3(M4.mul(M, M4.T(0, r + .12 * s, 0)), .1 * s, .1 * s, .1 * s, .025, '#39415f'); pt3(M4.chain(M, M4.T(0, r + .0 * s, 0), M4.S(s)), 'lp:ulir', [[.05, 0], [.056, .012], [.05, .024], [.056, .036], [.05, .048], [.05, .075], [0, .075]], '#b9c3d6', { line: .006 });
  const col = mixC(base, on, k), gl = { flat: .25 + .7 * k, rim: .5, line: .01 };
  if (ty === 'kuning') { pt3(M4.chain(M, M4.T(0, r * .62, 0), M4.S(s)), 'lp:leherK', [[.09, 0], [.055, .07], [.05, .09], [0, .09]], col, gl); bl3(M, r, r, r, col, gl); }
  else { pt3(M4.chain(M, M4.T(0, .02 * s, 0), M4.S(s)), 'lp:badan' + ty, [[.135, 0], [.14, .02], [.075, .13], [.055, .14], [0, .14]], ty === 'mahal' ? '#ffd23a' : '#d9dfec', { line: .01, rim: .4 }); bl3(M, r, r * .92, r, col, gl); }
  if (o.f) kartu3('lp:muka' + (o.id || ty), M4.mul(M, M4.chain(M4.RY(o.yaw || 0), M4.T(0, -.01 * s, r * 1.02))), .25 * s, .2 * s, 400, 320, (c, w, h) => propFace(c, w / 2, h / 2, 300, o.f, { t }), { flat: 1 });
  return M4.pt(M, [0, 0, 0]);
}
// gelap kamar + cahaya lampu. k = terang lampu 0..1, p titik lampu dunia (null = tanpa cahaya)
function gelapL(ctx, k, p, o = {}) { const a = p ? G3.project(p) : null, z = a ? 1 / a[2] : 1, d = o.dasar == null ? .8 : o.dasar; malam(ctx, lerp(d, .06, k * (o.max || 1)), { col: '#5a64b0' }); if (a && k > 0) scr(ctx, c => { c.globalCompositeOperation = 'lighter'; const R = 1500 * z * (o.r || 1), g = c.createRadialGradient(a[0], a[1], 0, a[0], a[1], R); const q = o.warna || '255,226,130'; g.addColorStop(0, `rgba(${q},${.62 * k})`); g.addColorStop(.35, `rgba(${q},${.2 * k})`); g.addColorStop(1, `rgba(${q},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); }
// tetes Listrik berwajah (kartu)
function si3(p, s, f, t, o = {}) {
  kartu3('lp:si' + (o.id || 0), M4.chain(M4.T(p[0], p[1] + (o.jalan ? Math.abs(Math.sin(t * 9 + (o.id || 0))) * s * .12 : 0), p[2]), M4.RZ((o.rot || 0) + (o.jalan ? Math.sin(t * 9 + (o.id || 0)) * .12 : 0))), s, s * 1.1, 400, 440, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.translate(w / 2, h / 2); c.lineJoin = 'round'; c.beginPath(); [[30, -190], [-110, 20], [-24, 20], [-54, 190], [120, -46], [28, -46], [92, -190]].forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.lineWidth = 44; c.strokeStyle = '#1b1620'; c.stroke(); c.lineWidth = 16; c.strokeStyle = '#ffe45a'; c.stroke(); c.fillStyle = '#ffe45a'; c.fill(); propFace(c, 4, -14, 170, f, { t }); }, { flat: 1 });
}
// irisan dinding: saklar (celah g 0..1 mati), kabel ke lampu di kanan atas. jalan kabel = JLR
const JLR = [[-1.3, .55, 0], [-.62, .55, 0], [-.62, .98, 0], [-.16, .98, 0], [.2, .98, 0], [.2, 1.7, 0], [.72, 1.7, 0], [.72, 1.42, 0]];
function irisanDinding(t, o = {}) {
  latar3d('#ffcf8a', '#fff0cc'); kt3(M4.T(0, 1.2, -.16), 3.6, 2.6, .16, .04, '#cf7a55', { line: .012 });
  for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) kt3(M4.T(-1.7 + i * .42 + (j % 2) * .21, .06 + j * .29, -.085), .385, .25, .03, .02, (i * 3 + j) % 4 ? '#d98a62' : '#c97350', { line: .006 });
  const K = (P, col = '#e5392f') => { for (let i = 1; i < P.length; i++) tb3(P[i - 1], P[i], .034, col, { line: .008 }); P.forEach(p => bl3(M4.T(p), .034, .034, .034, col, { line: 0 })); }; K(JLR.slice(0, 4)); K(JLR.slice(4));
  // dua ujung tembaga + tuas saklar terbuka
  for (const [x, s] of [[-.16, 1], [.2, -1]]) bl3(M4.T(x, .98, .01), .045, .045, .045, '#ffc04a'); kt3(M4.T(.02, .86, .03), .62, .5, .02, .05, '#ffffff', { alpha: .28, cast: false, line: .01 }); tb3([-.16, .98, .05], [.12, 1.17, .05], .022, '#ffc04a'); bl3(M4.T(.12, 1.17, .05), .032, .032, .032, '#e5574a');
}
// ember/gelas bening + isi. p dasar
function gelasAir(p, r, h, isi, t, o = {}) { const M = M4.T(p); if (isi > .01) { pt3(M4.mul(M, M4.S(1, isi, 1)), 'lp:air' + r + h, [[r * .8, .01], [r * .97, h * .96], [0, h * .96]], o.col || '#6fd0ff', { line: .005, rim: .6, recv: false }); } pt3(M, 'lp:gelas' + r + h, [[0, 0], [r * .82, 0], [r, h], [r * .97, h], [r * .8, .012], [0, .012]], '#e6f6ff', { alpha: .3, line: .009, cast: false }); }
function keranS(p, s = 1, putar = 0) { const M = M4.chain(M4.T(p), M4.S(s)), A = kerangka(M); batang3(M, [0, .12, -.5], [0, .12, 0], .04, '#c2ccdc'); batang3(M, [0, .12, 0], [0, .03, 0], .036, '#c2ccdc'); A(M4.T(0, .12, 0), { mesh: SPH(), M: M4.chain(M, M4.T(0, .12, 0), M4.S(.045)), col: '#c2ccdc', line: .007 }); batang3(M, [0, .14, -.18], [0, .22, -.18], .02, '#aab6cc'); A(M4.chain(M4.T(0, .235, -.18), M4.RY(putar)), { mesh: G3.mesh.rbox(.22, .035, .05, .015), col: '#e5574a', line: .008 }); }
// tangan close-up (tanpa tokoh): lengan dari titik a ke tangan b
const tanganS = (a, b) => { tb3(a, b, .042, INK, { line: 0 }); bl3(M4.T(b), .06, .06, .06, INK, { line: 0 }); };
// panci terbalik di kepala. HM = matriks kepala
function panciHelm(HM, o = {}) { const h = CG.panci; CG.panci = '#ff7a4a'; panci3d(M4.mul(HM, M4.chain(M4.T(0, .4, -.01), M4.RZ(o.miring || .06), M4.RX(Math.PI), M4.RY(o.gagang == null ? -.5 : o.gagang), M4.S(1.98, 1.95, 1.98)))); CG.panci = h; }

// ---------- Pembantu shot bersama (12-12-2026). Dimuat SEBELUM shots.js. ----------
// Isi: waktu kata (ls/wt/ENDT), SH (daftar shot), CKS (kamera keyframe), EM (ekspresi), teks layar, tokoh, gelembung pikiran.
// Tiap episode mengatur FT (y kaki) dan S (skala tokoh) lewat setTokoh(ft, s) di awal shots.js.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };
const C = (b, e) => Object.assign({}, b, e);
const LN = {}; WORDS.forEach(w => { (LN[w.line] = LN[w.line] || []).push(w); });
const ls = i => LN[i][0].s;
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const fw = (i, str, n = 0) => { const w = LN[i].filter(w => nrm(w.w) === str)[n]; if (!w) throw new Error('kata tidak ada di baris ' + i + ': ' + str); return w.s; };
const wt = (i, str, d = 0, n = 0) => fw(i, str, n) + d;
const ENDT = WORDS[WORDS.length - 1].e + .6;
const SH = (s, e, o, draw) => SHOTS.push(Object.assign({ start: s, end: e, draw }, o));
const CKS = (t, keys, sh = 2) => camKeys(t, t, keys, sh);
const standL = { L: [.1, -.04], R: [.1, -.04] };
const sitL = { L: [-1.25, 1.25], R: [1.25, -1.25] };
const _warned = new Set();
const gapCheck = (keys, seed) => { for (let i = 1; i < keys.length; i++) if (keys[i][0] - keys[i - 1][0] < .55 && !_warned.has(seed)) { _warned.add(seed); console.log('PERINGATAN ekspresi seed ' + seed + ': jarak ganti ' + (keys[i][0] - keys[i - 1][0]).toFixed(2) + ' dtk < 0,55'); } };
const EM = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false }));
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const tag = (ctx, str, k, col = '#ffd23a', x = W / 2, y = 300, size = 104, rot = -.05) => scr(ctx, c => popText(c, str, x, y, size, k, col, INK, rot));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const handDot = (c, x, y, r = 15) => { circle(c, x, y, r); c.fillStyle = INK; c.fill(); };
const hitShake = (t, hits, amp = 14) => { let a = 0; hits.forEach(h => { const d = t - h; if (d > 0 && d < .25) a = Math.max(a, amp * (1 - d / .25)); }); return a ? shake(t, a, 3, 1) : [0, 0]; };
const shCam = (cam, sh) => Object.assign({}, cam, { x: cam.x + sh[0] / cam.z, y: cam.y + sh[1] / cam.z });
let FT = 1500, S = 600; const setTokoh = (ft, s) => { FT = ft; S = s; };
// arah siku: bend 1 | -1. flip 1 = menghadap kanan, -1 = kiri. o {y, s} bila tokoh tidak berdiri di FT
const armTo = (px, flip, wx, wy, bend = 1, o = {}) => reach(px, o.y == null ? FT : o.y, o.s || S, flip, wx, wy, bend);
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.35, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// gelembung pikiran bundar (isi digambar di koordinat dunia; dipotong lingkaran)
function gelembung(ctx, x, y, r, k, tailTo, draw, bg = '#fff8e6') {
  if (k <= 0) return; const sc = backOut(clamp(k)); ctx.save();
  if (tailTo) { const [tx, ty] = tailTo; for (const [q, rr] of [[.55, r * .14], [.75, r * .09]]) { circle(ctx, lerp(x, tx, q), lerp(y, ty, q), rr * sc); fillStroke(ctx, bg, 6); } }
  ctx.translate(x, y); ctx.scale(sc, sc); circle(ctx, 0, 0, r); fillStroke(ctx, bg, 9); ctx.save(); circle(ctx, 0, 0, r - 8); ctx.clip(); ctx.translate(-x, -y); draw(ctx); ctx.restore(); circle(ctx, 0, 0, r); fillStroke(ctx, null, 9); ctx.restore();
}
// kotak sisipan di LAYAR (x, y = pusat). draw(c) di koordinat lokal, dipotong kotak
function sisipan(ctx, x, y, w, h, k, draw, o = {}) {
  if (k <= 0) return; scr(ctx, c => { c.save(); c.translate(x, y); const s = .7 + .3 * backOut(clamp(k)); c.scale(s, s); c.rotate(o.rot || 0); c.globalAlpha = clamp(k * 3);
    rrect(c, -w / 2, -h / 2, w, h, 34); fillStroke(c, o.bg || '#fff8e6', 14, '#fff'); c.save(); rrect(c, -w / 2, -h / 2, w, h, 34); c.clip(); draw(c); c.restore(); rrect(c, -w / 2, -h / 2, w, h, 34); fillStroke(c, null, 8); c.restore(); });
}

// uap lembut tanpa garis tepi (pengganti puff untuk uap panci/mangkok)
function uap(ctx, x, y, r, a = .6, col = '255,255,255') { if (a <= 0 || r <= 0) return; const g = ctx.createRadialGradient(x, y, r * .1, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.6, `rgba(${col},${a * .55})`); g.addColorStop(1, `rgba(${col},0)`); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = g; ctx.fill(); }

// ===== Tambahan 14-12-2026 (dari Listrik jeglek), dipakai bersama =====
// layar gelap dengan lubang cahaya. o.lights: [[x, y, r, k]] dunia; o.cone: { x, y, tx, ty, r, k } sorot senter
const _glp = document.createElement('canvas'); _glp.width = W; _glp.height = H;
function gelapLayar(ctx, cam, dark, o = {}) {
  if (dark <= 0) return; const c = _glp.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.fillStyle = `rgba(${o.col || '13,16,58'},${dark})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'destination-out';
  (o.lights || []).forEach(([x, y, r, k]) => { const [sx, sy] = toScreen(cam, x, y), R = r * cam.z, g = c.createRadialGradient(sx, sy, 0, sx, sy, R); g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(.55, `rgba(0,0,0,${k * .6})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(sx - R, sy - R, R * 2, R * 2); });
  let L = null; if (o.cone) { const q = o.cone, a = toScreen(cam, q.x, q.y), b = toScreen(cam, q.tx, q.ty), R = q.r * cam.z, an = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(an), ny = Math.cos(an); L = cc => { cc.beginPath(); cc.moveTo(a[0] + nx * 14, a[1] + ny * 14); cc.lineTo(b[0] + nx * R, b[1] + ny * R); cc.arc(b[0], b[1], R, an + Math.PI / 2, an - Math.PI / 2, true); cc.lineTo(a[0] - nx * 14, a[1] - ny * 14); cc.closePath(); }; c.filter = 'blur(14px)'; L(c); c.fillStyle = `rgba(0,0,0,${q.k == null ? .92 : q.k})`; c.fill(); c.filter = 'none'; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(_glp, 0, 0); if (L) { ctx.globalCompositeOperation = 'lighter'; ctx.filter = 'blur(14px)'; L(ctx); ctx.fillStyle = 'rgba(255,225,130,.2)'; ctx.fill(); ctx.filter = 'none'; } ctx.restore();
}
// senter di tangan: (x, y) = tangan, rot = arah sorot
function senterTangan(ctx, x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -44, -17, 76, 34, 9); fillStroke(ctx, '#3f6fd1', 8); path(ctx, [[30, -18], [64, -32], [64, 32], [30, 18]], true); fillStroke(ctx, '#ffd23a', 8); ellipse(ctx, 64, 0, 8, 31); fillStroke(ctx, '#fff8d0', 6); ctx.restore(); }
// latar polos bersinar (koordinat dunia), pusat (540, 900)
function bgSinar(ctx, a, b, t = 0) { const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1250); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4200, 5000); ctx.save(); ctx.translate(540, 900); ctx.rotate(t * .06); ctx.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); path(ctx, [[0, 0], [-130, -1700], [130, -1700]], true); ctx.fill(); } ctx.restore(); }
// papan hitungan di layar ("20 ALAT", "HARI 3"). pop 0..1 = denyut
const hitungan = (ctx, str, k, col = '#ffd23a', pop = 0, o = {}) => { if (k <= 0) return; scr(ctx, c => { c.translate(o.x || 540, o.y || 300); const s = backOut(clamp(k)) * (1 + .18 * pop) * (o.s || 1); c.rotate(o.rot == null ? -.03 : o.rot); c.scale(s, s); c.font = '700 130px Poppins'; const w = c.measureText(str).width + 90; rrect(c, -w / 2, -88, w, 176, 34); fillStroke(c, o.bg || '#241f45', 13); text(c, str, 0, 8, 130, col, INK, 0); }); };
// garis-garis benturan mengelilingi titik. k 0..1
const bintangPukul = (c, x, y, k, r = 170, n = 10, col = '#fff') => { if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU; line(c, x + Math.cos(a) * (r + 80 * k), y + Math.sin(a) * (r + 80 * k), x + Math.cos(a) * (r + 40 + 140 * k), y + Math.sin(a) * (r + 40 + 140 * k), 13 * (1 - k) + .1, col); } };

// ===== Tambahan 15-12-2026 (batch 19-21 Des), dipakai bersama =====
// jam dinding bulat; putar 0..1 = satu putaran jarum panjang, area merah = waktu berlalu. jam0 = angka awal jarum pendek
function jamCepat(ctx, x, y, s, putar, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(ctx, 0, 0, 130); fillStroke(ctx, o.col || '#e5392f', 12); circle(ctx, 0, 0, 104); fillStroke(ctx, '#fff', 9); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * 80, Math.sin(a) * 80, Math.cos(a) * 92, Math.sin(a) * 92, 8); } const a = -Math.PI / 2 + putar * TAU; if (o.area !== false) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 74, -Math.PI / 2, -Math.PI / 2 + Math.min(putar, .999) * TAU); ctx.closePath(); ctx.fillStyle = 'rgba(255,90,60,.35)'; ctx.fill(); } line(ctx, 0, 0, Math.cos(a) * 78, Math.sin(a) * 78, 12); const b = -Math.PI / 2 + ((o.jam0 == null ? 3 : o.jam0) + putar) / 12 * TAU; line(ctx, 0, 0, Math.cos(b) * 48, Math.sin(b) * 48, 15); circle(ctx, 0, 0, 12); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
// panah tebal dari (x, y) ke arah ang sepanjang len
function panahTebal(ctx, x, y, ang, len, col = '#ff5a3c', w = 34) { if (len <= 4) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); const h = Math.min(len * .55, w * 1.7); path(ctx, [[0, -w / 2], [len - h, -w / 2], [len - h, -w * 1.15], [len, 0], [len - h, w * 1.15], [len - h, w / 2], [0, w / 2]], true); fillStroke(ctx, col, 10); ctx.restore(); }
// not balok melayang (bersiul/senandung)
function nadaLagu(ctx, x, y, s, t, n = 3) { for (let i = 0; i < n; i++) { const p = (t * .7 + i / n) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(p * Math.PI); ctx.translate(x + Math.sin(p * 7 + i) * 26 * s - p * 60 * s, y - p * 190 * s); ctx.scale(s, s); ctx.rotate(Math.sin(p * 6) * .2); line(ctx, 18, 0, 18, -62, 11); line(ctx, 18, -62, 46, -46, 13); ellipse(ctx, 2, 4, 20, 14, -.35); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); } }

// lengan untuk tokoh yang miring (lean): target dunia dibalik dulu supaya tangan tetap tepat di bendanya
const armL = (px, lean, wx, wy, bend = 1, o = {}) => { const y0 = o.y == null ? FT : o.y, c = Math.cos(lean), s = Math.sin(lean), dx = wx - px, dy = wy - y0; return armTo(px, 1, px + dx * c + dy * s, y0 - dx * s + dy * c, bend, o); };

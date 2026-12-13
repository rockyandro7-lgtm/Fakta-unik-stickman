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
const tag = (ctx, str, k, col = '#ffd23a', x = 540, y = 300, size = 104, rot = -.05) => scr(ctx, c => popText(c, str, x, y, size, k, col, INK, rot));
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

// ---------- Mitos Rumahan: "Cicak jatuh tepat di kepala Budi, katanya bakal sial" (~64 dtk, tanpa CTA) ----------
// Bentuk cerita ke-34 "sial buatan sendiri": semua kesialan Budi datang dari usahanya menghindari sial. Penghitung SIAL 0 -> 3.
// Jawaban: plafon basah kena uap kukusan, bulu halus di kaki cicak kalah sama air. Uap kukusan sudah terlihat sejak frame 0. Loop: shot terakhir = hook dengan waktu negatif, frame terakhir = frame 0.
setTokoh(CJL.ft, CJL.s);
const HY = CJL.hy, BX = CJL.budi, YC = CJL.ceil, HT = CJL.top + 22;
const PHELM = C(BUDI, { hat: hatHelm });
const gelapK = (ctx, n) => { if (n > 0) scr(ctx, c => { const g = c.createRadialGradient(540, 860, 420, 540, 960, 1250); g.addColorStop(0, 'rgba(16,20,66,0)'); g.addColorStop(1, `rgba(16,20,66,${.45 * n})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); };
const diKepala = (c, t, x, face, o = {}) => drawCicakJ(c, x - 34, HT + (o.dy || 0), .82, Object.assign({ t, face }, o));
const bintang = (c, x, y, t, k) => { if (k <= 0) return; for (let i = 0; i < 4; i++) { const a = t * 4 + i * TAU / 4; star5(c, x + Math.cos(a) * 150, y + Math.sin(a) * 38, 25 * k, '#ffd23a'); } };

// ===== 0 HOOK: Cicak jatuh tepat di kepala Budi, katanya itu tanda bakal sial. =====
const H0 = { ja: wt(0, 'jatuh'), te: wt(0, 'tepat'), ke: wt(0, 'kepala'), ka: wt(0, 'katanya'), ta: wt(0, 'tanda'), si: wt(0, 'sial') }, LEP = -.5, MEN = .46;
function hookScene(ctx, lt, t) {
  const te = lt + 70, hit = lt >= MEN, p = clamp((lt - LEP) / (MEN - LEP)), gy = lerp(YC + 96, CJL.top - 66, p * p), sq = hit ? .16 * Math.exp(-(lt - MEN) * 7) * Math.cos((lt - MEN) * 26) : 0, sk = hitShake(lt, [MEN], 16);
  const cam = shCam(CKS(lt, [[-2.2, { x: 570, y: 900, z: 1.28 }], [LEP, { x: 570, y: 900, z: 1.3 }, ease], [0, { x: 570, y: 925, z: 1.34 }, ease], [MEN, { x: 560, y: 950, z: 1.5 }, ease], [H0.ke, { x: 555, y: 1000, z: 1.7 }, ease], [H0.ka, { x: 550, y: 965, z: 1.5 }, ease], [ls(1), { x: 550, y: 960, z: 1.6 }, ease]], 1.5), sk);
  dapurK(ctx, te, cam, { uap: 1, basah: 1 });
  tokoh(ctx, te, BUDI, BX, EM(lt, [[-9, 'lega'], [MEN, 'kaget', { look: [0, -.9] }], [H0.ka, 'cemas', { look: [0, -.8] }]], 1), lt > H0.ka ? { R: armTo(BX, 1, BX + 150, 1150, 1), L: armTo(BX, 1, BX - 150, 1150, -1) } : idleArms(te), 1, { squash: 1 - sq });
  if (lt < LEP) { const k = inv(-1.6, LEP, lt); drawCicakJ(ctx, BX - 30, YC, 1, { hang: 1, t: te, lepas: k, face: EM(lt, [[-9, 'cemas', { look: [.3, .6], sweat: 1 }]], 2) }); }
  else if (!hit) drawCicakJ(ctx, BX, gy, .95, { jatuh: 1, t: te, rot: Math.sin(te * 9) * .12, face: EM(lt, [[-9, 'kaget', { look: [0, .7] }]], 3) });
  else diKepala(ctx, te, BX, EM(lt, [[-9, 'ngeden'], [H0.te + .1, 'lega']], 4), { dy: sq * 60 });
  if (hit) { const k = inv(MEN, MEN + .5, lt); for (let i = 0; i < 8; i++) { const a = Math.PI + i / 7 * Math.PI; line(ctx, BX + Math.cos(a) * (170 + 60 * k), HT - 20 + Math.sin(a) * (130 + 60 * k), BX + Math.cos(a) * (200 + 110 * k), HT - 20 + Math.sin(a) * (160 + 110 * k), 11 * (1 - k) + .1, '#fff'); } }
  if (lt > H0.ka) awanSial(ctx, BX, 640, win(lt, H0.ta - .15, ls(1) + .3), te);
  sfxS(ctx, 'PLUK!', 800, 520, 150, win(lt, MEN, H0.ke), '#ffd23a', .1); tag(ctx, 'TANDA SIAL?', win(lt, H0.si - .15, ls(1) + .2), '#ff5a3c', 540, 250, 130);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani langsung mundur tiga langkah: "Jangan deket-deket, nanti nular!" =====
const T1 = { mu: wt(1, 'mundur'), ti: wt(1, 'tiga'), la: wt(1, 'langkah'), ja: wt(1, 'jangan'), de: wt(1, 'deketdeket'), na: wt(1, 'nanti'), nu: wt(1, 'nular') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const st = [T1.mu - .05, T1.ti - .02, T1.la], q = st.map(a => easeOut(inv(a, a + .2, t))), x = 180 - 95 * (q[0] + q[1] + q[2]), hop = st.reduce((m, a) => Math.max(m, Math.sin(clamp((t - a) / .2) * Math.PI)), 0) * 34, n = q.filter(v => v > .05).length, cam = CKS(t, [[ls(1), { x: 360, y: 1080, z: 1.3 }], [T1.ja, { x: 230, y: 1080, z: 1.2 }, ease], [T1.nu, { x: 60, y: 1070, z: 1.5 }, ease], [ls(2), { x: 40, y: 1070, z: 1.58 }, ease]]);
  dapurK(ctx, t, cam, { uap: 1, basah: 1 }); tokoh(ctx, t, BUDI, BX - 40, EM(t, [[ls(1), 'cemas', { look: [-.7, 0] }], [T1.de, 'kaget', { look: [-.8, 0] }]], 5), { R: idleArms(t).R, L: armTo(BX - 40, 1, BX - 190, 1180, -1) }); diKepala(ctx, t, BX - 40, EM(t, [[ls(1), 'netral', { look: [-.8, .2] }]], 6), { flip: 1 });
  const go = t > T1.ja, w = go ? Math.sin(t * 16) * 12 : 0, h1 = [x + 132, 1130 + w], h2 = [x + 100, 1230 - w]; tokoh(ctx, t, RANI, x, EM(t, [[ls(1), 'kaget', { look: [.8, 0] }], [T1.ja, 'cemas', { look: [.8, -.2] }], [T1.nu, 'ngeden', { look: [.7, 0] }]], 7), go ? { R: armTo(x, 1, h1[0], h1[1], -1, { y: CJL.ft - hop }), L: armTo(x, 1, h2[0], h2[1], 1, { y: CJL.ft - hop }) } : idleArms(t), 1, { y: CJL.ft - hop }); if (go) { handDot(ctx, h1[0], h1[1], 19); handDot(ctx, h2[0], h2[1], 19); }
  if (n && t < T1.ja + .2) tag(ctx, 'MUNDUR ' + n, win(t, T1.mu - .05, T1.ja + .15), '#fff', 540, 290, 140); tag(ctx, 'JANGAN DEKET-DEKET', win(t, T1.ja + .1, T1.na), '#ffd23a', 540, 290, 92, .03); tag(ctx, 'NULAR!', win(t, T1.nu - .08, ls(2) + .2), '#ff5a3c', 540, 290, 160);
});

// ===== 2 Budi panik. Seharian dia jaga diri, biar nggak sial. =====
const T2 = { pa: wt(2, 'panik'), se: wt(2, 'seharian'), ja: wt(2, 'jaga'), bi: wt(2, 'biar'), si: wt(2, 'sial') };
SH(ls(2), T2.se - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: BX, y: 1060, z: 1.4 }], [T2.se, { x: BX, y: 1040, z: 1.7 }, ease]], 7), x = BX + Math.sin(t * 13) * 46, fl = Math.cos(t * 13) > 0 ? 1 : -1;
  dapurK(ctx, t, cam, { uap: 1, basah: 1 }); tokoh(ctx, t, BUDI, x, EM(t, [[ls(2), 'kaget', { look: [0, -.6] }]], 8), { R: armTo(x, fl, x + fl * 128, HY - 30, 1), L: armTo(x, fl, x - fl * 128, HY - 30, -1) }, fl); diKepala(ctx, t, x, EM(t, [[ls(2), 'meringis']], 9), { rot: Math.sin(t * 13) * .1 }); handDot(ctx, x + 128, HY - 30, 18); handDot(ctx, x - 128, HY - 30, 18);
  sfxS(ctx, 'PANIK!', 540, 330, 160, win(t, T2.pa - .05, T2.se + .1), '#ff5a3c', -.06);
});
SH(T2.se - .08, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T2.se - .1, { x: 480, y: 1090, z: 1.3 }], [ls(3), { x: 480, y: 1070, z: 1.5 }, ease]]), lk = Math.sin(t * 2.6) > 0 ? .85 : -.85, x = 480, g = backOut(inv(T2.ja - .1, T2.ja + .15, t));
  dapurK(ctx, t, cam, {}); tokoh(ctx, t, BUDI, x, EM(t, [[T2.se - .1, 'curiga', { look: [.85, 0] }], [T2.ja + .1, 'curiga', { look: [-.85, 0] }], [T2.si, 'ngeden', { look: [0, 0] }]], 10), { R: armTo(x, 1, x + 120, 1170, 1), L: armTo(x, 1, x - 120, 1170, -1) }, 1, { lean: lk * .02 });
  for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - p) * .8 * clamp(g); ctx.beginPath(); ctx.arc(x, 1230, 210 + p * 120, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); } papanSial(ctx, 0, win(t, T2.ja - .1, ls(3) + .2));
});

// ===== 3 Takut ketiban, dia pakai helm di dalam rumah. Nggak kelihatan, nabrak pintu. =====
const T3 = { ke: wt(3, 'ketiban'), pa: wt(3, 'pakai'), he: wt(3, 'helm'), di: wt(3, 'dalam'), ng: wt(3, 'nggak'), na: wt(3, 'nabrak'), pi: wt(3, 'pintu') };
SH(ls(3), T3.ng - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 480, y: 900, z: 1.4 }], [T3.he, { x: 480, y: 1020, z: 1.7 }, ease], [T3.ng, { x: 480, y: 1030, z: 1.85 }, ease]]), on = t > T3.he - .02, q = easeIn(inv(T3.pa - .1, T3.he, t)), vis = easeOut(inv(T3.di, T3.di + .2, t)), x = 480, hh = [x + 112, lerp(800, HY - 10, q)];
  dapurK(ctx, t, cam, {}); tokoh(ctx, t, on ? PHELM : BUDI, x, EM(t, [[ls(3), 'cemas', { look: [0, -.9] }], [T3.he, 'bangga'], [T3.di + .25, 'sombong', { look: [0, 0] }]], 11), t < T3.di + .3 ? { R: armTo(x, 1, hh[0], hh[1], 1), L: armTo(x, 1, 2 * x - hh[0], hh[1], -1) } : { R: armTo(x, 1, x + 96, 1290, -1), L: armTo(x, 1, x - 96, 1290, 1) }, 1, { visor: vis, squash: on ? 1 - .08 * Math.exp(-(t - T3.he) * 8) : 1 });
  if (!on) { hatHelm(ctx, x, lerp(800, HY, q), 114, 10, { visor: 0 }); handDot(ctx, hh[0], hh[1], 18); handDot(ctx, 2 * x - hh[0], hh[1], 18); } if (on) glint(ctx, x - 60, HY - 90, 60, t, T3.di + .2, .5); tag(ctx, 'HELM: AMAN', win(t, T3.he + .05, T3.ng + .1), '#7cf0a0', 540, 290, 124);
});
SH(T3.ng - .06, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const hit = T3.na + .12, p = inv(T3.ng - .1, hit, t), after = t > hit, sk = hitShake(t, [hit], 22), bx = after ? CJL.pintu + 150 + 70 * easeOut(inv(hit, hit + .25, t)) : lerp(60, CJL.pintu + 150, p), wc = walkCycle(p * 420, 600, -1, { amp: 1 }), cam = shCam(CKS(t, [[T3.ng - .1, { x: -190, y: 1090, z: 1.3 }], [hit, { x: -430, y: 1070, z: 1.45 }, ease], [ls(4), { x: -440, y: 1060, z: 1.6 }, ease]]), sk);
  dapurK(ctx, t, cam, { gelas: [1, 1, 1] }); pintuK(ctx); const h = [bx - 140, 1180 + Math.sin(t * 9) * 26];
  tokoh(ctx, t, PHELM, bx, EM(t, [[T3.ng - .1, 'cemas', { look: [0, 0] }], [hit, 'meringis']], 12), after ? { L: idleArms(t).L, R: armTo(bx, -1, bx - 70, HY + 20, 1) } : { R: armTo(bx, -1, h[0], h[1], 1), L: armTo(bx, -1, bx - 100, 1250, -1) }, -1, after ? { lean: .16 * Math.exp(-(t - hit) * 2.4) } : { legs: wc.legs, bob: wc.bob, footDir: -1, lean: -.05 });
  bintang(ctx, bx + 10, HY - 150, t, win(t, hit, ls(4) + .2)); if (!after) { ctx.save(); ctx.globalAlpha = .55; for (let i = 0; i < 2; i++) popText(ctx, '?', bx + 60 + i * 70, HY - 190 - i * 30, 90, 1, '#fff', INK, .2); ctx.restore(); }
  sfxS(ctx, 'DUAK!', 330, 560, 190, win(t, hit, T3.pi + .35), '#ffd23a', -.1); papanSial(ctx, 1, win(t, hit + .25, ls(4) + .2), Math.max(0, 1 - Math.abs(t - hit - .4) * 5));
});

// ===== 4 Takut kena cicak lagi, dia buka payung di dapur. Tiga gelas Ibu kesenggol, pecah. =====
const T4 = { ci: wt(4, 'cicak'), bu: wt(4, 'buka'), py: wt(4, 'payung'), ti: wt(4, 'tiga'), ge: wt(4, 'gelas'), ib: wt(4, 'ibu'), ks: wt(4, 'kesenggol'), pe: wt(4, 'pecah') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const m = easeInOut(inv(T4.ti - .1, T4.ks + .3, t)), x = lerp(430, 190, m), open = backOut(inv(T4.py - .12, T4.py + .1, t)), land = T4.pe, sk = hitShake(t, [land, land + .1, land + .2], 18), cam = shCam(CKS(t, [[ls(4), { x: 400, y: 980, z: 1.25 }], [T4.py, { x: 390, y: 960, z: 1.3 }, ease], [T4.ti, { x: 220, y: 980, z: 1.28 }, ease], [T4.ks, { x: 60, y: 1020, z: 1.3 }, ease], [T4.pe, { x: 60, y: 1210, z: 1.4 }, ease], [ls(5), { x: 100, y: 1180, z: 1.4 }, ease]]), sk);
  const h = [x - 20, 1170], fallAt = i => land - .42 + i * .1 - .0, G = [2, 1, 0].map(i => t < fallAt(2 - i)); dapurK(ctx, t, cam, { gelas: [t < fallAt(2), t < fallAt(1), t < fallAt(0)] });
  const cm = backOut(inv(land + .15, land + .4, t)); if (cm > 0) tokoh(ctx, t, IBU, -300 + 60 * cm, EM(t, [[land, 'kaget', { look: [.7, .6] }]], 13), { R: armTo(-240, 1, -150, HY - 20, 1), L: armTo(-240, 1, -330, HY - 20, -1) });
  tokoh(ctx, t, PHELM, x, EM(t, [[ls(4), 'cemas', { look: [0, -.9] }], [T4.py, 'bangga'], [T4.ks + .2, 'kaget', { look: [-.8, .2] }]], 14), { R: armTo(x, -1, h[0], h[1], 1), L: idleArms(t).L }, -1, { visor: 0 });
  drawPayung(ctx, h[0], h[1], 1.08, { open, rot: -.1 - .1 * m }); handDot(ctx, h[0], h[1], 19);
  CJL.gelas.forEach((gx, j) => { const i = 2 - j, a = fallAt(i), d = land + i * .1 - a, q = (t - a) / d; if (q >= 0 && q < 1) drawGelasK(ctx, gx - 34 * q, lerp(CJL.rakY, 1500, q * q), 1, -q * 3.2); else if (q >= 1) pecahan(ctx, gx - 34, 1490, inv(land + i * .1, land + i * .1 + .4, t), 20 + i); });
  sfxS(ctx, 'FWOP!', 800, 300, 140, win(t, T4.py - .05, T4.ti), '#ffd23a', .08); sfxS(ctx, 'PRANG!', 300, 500, 160, win(t, land, ls(5) + .1), '#ff5a3c', -.08); papanSial(ctx, 2, win(t, land + .12, ls(5) + .2), Math.max(0, 1 - Math.abs(t - land - .3) * 5));
});

// ===== 5 Takut kepleset, dia jalan merangkak. Keinjek Rani. =====
const T5 = { kp: wt(5, 'kepleset'), ja: wt(5, 'jalan'), me: wt(5, 'merangkak'), ki: wt(5, 'keinjek'), ra: wt(5, 'rani') };
function merangkak(ctx, t, x, face, ph, o = {}) { const a = Math.sin(ph) * .34, sq = o.gepeng || 0; tokoh(ctx, t, PHELM, x + 230, face, { L: [1.5 + a, 0], R: [-1.5 + a, 0] }, 1, { y: 1392 + sq * 60, lean: -Math.PI / 2, headTilt: Math.PI / 2, shadow: false, visor: 0, armLen: 1.0 - sq * .4, legs: { L: [1.35 - a, -1.2], R: [-1.35 - a, 1.2] } }); }
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const hit = T5.ki + .06, sk = hitShake(t, [hit], 16), cam = shCam(CKS(t, [[ls(5), { x: 420, y: 1270, z: 1.35 }], [T5.me, { x: 330, y: 1250, z: 1.3 }, ease], [hit, { x: 310, y: 1200, z: 1.3 }, ease], [ls(6), { x: 310, y: 1190, z: 1.4 }, ease]]), sk), p = inv(ls(5), hit, t), x = lerp(520, 300, p), sq = t > hit ? .55 + .45 * Math.exp(-(t - hit) * 5) : 0;
  dapurK(ctx, t, cam, { gelas: [0, 0, 0] }); ellipse(ctx, x, 1524, 260, 20); ctx.fillStyle = 'rgba(60,40,20,.2)'; ctx.fill(); merangkak(ctx, t, x, EM(t, [[ls(5), 'curiga', { look: [.4, .5] }], [T5.me, 'sombong', { look: [0, 0] }], [hit, 'meringis']], 15), t < hit ? t * 8 : 0, { gepeng: sq });
  const r = easeIn(inv(T5.me + .1, hit, t)), rx = lerp(1040, x + 110, r), ry = t > hit ? 1372 + sq * 40 : lerp(1520, 1372, inv(.75, 1, r)), wc = walkCycle(r * 700, 600, -1, { amp: 1 }); if (r > 0) tokoh(ctx, t, RANI, rx, EM(t, [[T5.me, 'lega'], [hit + .05, 'kaget', { look: [.3, .9] }]], 16), t < hit ? { R: armTo(rx, -1, rx - 96, ry - 330, 1, { y: ry }), L: idleArms(t).L } : { R: armTo(rx, -1, rx - 150, ry - 330, 1, { y: ry }), L: armTo(rx, -1, rx + 150, ry - 330, -1, { y: ry }) }, -1, t < hit ? { y: ry, legs: wc.legs, bob: wc.bob, footDir: -1 } : { y: ry, shadow: false });
  if (r > 0 && t < hit) { ctx.save(); ctx.translate(rx - 110, ry - 350); ctx.rotate(-.2); rrect(ctx, -24, -44, 48, 88, 10); fillStroke(ctx, '#39415f', 7); ctx.restore(); } bintang(ctx, x - 230, 1230, t, win(t, hit, ls(6) + .2));
  sfxS(ctx, 'NGEK!', 280, 820, 150, win(t, hit, ls(6) + .1), '#ffd23a', -.08); papanSial(ctx, 3, win(t, hit + .2, ls(6) + .2), Math.max(0, 1 - Math.abs(t - hit - .35) * 5)); tag(ctx, 'MERANGKAK', win(t, T5.me - .1, hit), '#fff', 540, 290, 124);
});

// ===== 6 Malamnya Budi lemas: "Tuh kan, sial beneran." =====
const T6 = { bu: wt(6, 'budi'), le: wt(6, 'lemas'), tu: wt(6, 'tuh'), si: wt(6, 'sial'), be: wt(6, 'beneran') };
SH(ls(6), ls(7), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 440, y: 1180, z: 1.35 }], [T6.tu, { x: 430, y: 1190, z: 1.55 }, ease], [ls(7), { x: 430, y: 1180, z: 1.75 }, ease]]), x = 430, sy = 1640, o = { y: sy }, br = Math.sin(t * 2) * 5;
  dapurK(ctx, t, cam, { night: 1, uap: 1, basah: 1, gelas: [0, 0, 0] }); ctx.save(); ctx.translate(690, 1500); ctx.rotate(1.35); drawPayung(ctx, 0, 0, .72, { open: 1, rusak: 1 }); ctx.restore(); hatHelm(ctx, 170, 1476, 78, 8, { visor: 1 });
  tokoh(ctx, t, BUDI, x, EM(t, [[ls(6), 'cemas', { look: [0, .6], sweat: 0 }], [T6.si, 'meringis']], 17), { R: armTo(x, 1, x + 120, 1520, -1, o), L: armTo(x, 1, x - 120, 1520, 1, o) }, 1, { y: sy + br, legs: sitL, shadow: false, headTilt: .08 }); ctx.save(); ctx.translate(x + 54, sy + br - 459 - 72); ctx.rotate(.5); for (const a of [0, Math.PI / 2]) { ctx.save(); ctx.rotate(a); rrect(ctx, -38, -12, 76, 24, 9); fillStroke(ctx, '#ffe3c2', 5); ctx.restore(); } ctx.restore();
  awanSial(ctx, x, 880, win(t, T6.si - .1, ls(7) + .3), t); gelapK(ctx, 1); tag(ctx, 'SIAL BENERAN', win(t, T6.si - .05, ls(7) + .2), '#ff5a3c', 540, 290, 124);
});

// ===== 7 Ibu nunjuk ke atas kompor. Plafonnya basah, dari tadi kena uap kukusan. =====
const T7 = { nu: wt(7, 'nunjuk'), at: wt(7, 'atas'), pl: wt(7, 'plafonnya'), ba: wt(7, 'basah'), ta: wt(7, 'tadi'), ke: wt(7, 'kena'), ua: wt(7, 'uap'), ku: wt(7, 'kukusan') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 560, y: 1080, z: 1.3 }], [T7.at, { x: 640, y: 900, z: 1.25 }, ease], [T7.pl, { x: 640, y: 570, z: 1.35 }, ease], [T7.ba, { x: 630, y: 540, z: 1.65 }, ease], [T7.ta, { x: 700, y: 640, z: 1.3 }, ease], [T7.ku, { x: 780, y: 880, z: 1.25 }, ease], [ls(8), { x: 790, y: 900, z: 1.32 }, ease]]), k = easeOut(inv(T7.nu - .15, T7.nu + .15, t)), x = 500, h = [lerp(600, 640, k), lerp(1290, 900, k)];
  dapurK(ctx, t, cam, { night: 1, uap: 1, basah: 1, gelas: [0, 0, 0] }); tokoh(ctx, t, BUDI, 260, EM(t, [[ls(7), 'cemas', { look: [.6, 0], sweat: 0 }], [T7.at, 'kaget', { look: [.7, -.8] }]], 18), idleArms(t)); tokoh(ctx, t, IBU, x, EM(t, [[ls(7), 'datar', { look: [-.6, 0] }], [T7.nu, 'netral', { look: [.6, -.8] }]], 19), { R: armTo(x, 1, h[0], h[1], -1), L: idleArms(t).L }); if (k > .5) { line(ctx, h[0], h[1], h[0] + 16, h[1] - 32, 12); handDot(ctx, h[0], h[1], 18); }
  const gx = 470; drawCicakJ(ctx, gx, YC, .9, { hang: 1, t, lepas: .5 + .4 * Math.sin(t * 5), face: EM(t, [[ls(7), 'cemas', { look: [.6, .2], sweat: 1 }]], 20) }); gelapK(ctx, .9);
  tag(ctx, 'PLAFON BASAH', win(t, T7.ba - .15, T7.ta), '#8fd3ff', 540, 1130, 124); tag(ctx, 'UAP KUKUSAN', win(t, T7.ua - .05, ls(8) + .2), '#fff', 540, 290, 124);
});

// ===== 8 Jadi begini. Cicak nempel pakai jutaan bulu halus di kakinya, dan bulu itu maunya kering. =====
const T8 = { ci: wt(8, 'cicak'), ne: wt(8, 'nempel'), ju: wt(8, 'jutaan'), bu: wt(8, 'bulu'), da: wt(8, 'dan'), ma: wt(8, 'maunya'), kr: wt(8, 'kering') };
SH(ls(8), T8.ju - .25, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 100, y: 760, z: 1.2 }], [T8.ci, { x: 130, y: 640, z: 1.5 }, ease], [T8.ju - .25, { x: 190, y: 470, z: 2.9 }, ease]]), wl = t < T8.ne ? 1 : 0, gx = lerp(40, 150, inv(ls(8), T8.ne, t));
  dapurK(ctx, t, cam, { gelas: [0, 0, 0] }); drawCicakJ(ctx, gx, YC, 1.15, { hang: 1, t, walk: wl ? t * 12 : 0, face: EM(t, [[ls(8), 'sombong', { look: [.5, .4] }]], 21) });
});
SH(T8.ju - .25, ls(9), { tr: 'portal' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T8.ju - .3, { x: 540, y: 1000, z: .98 }], [T8.da, { x: 540, y: 900, z: 1.15 }, ease], [ls(9), { x: 540, y: 850, z: 1.35 }, ease]]); applyCam(ctx, cam, 1); const gl = .35 + .65 * inv(T8.ma, T8.kr, t) * (.8 + .2 * Math.sin(t * 8)); mikroK(ctx, t, { br: easeOut(inv(T8.ju - .2, T8.bu + .1, t)), glow: gl });
  tag(ctx, 'JUTAAN BULU HALUS', win(t, T8.ju, T8.da), '#ffe58a', 540, 290, 96); tag(ctx, 'HARUS KERING', win(t, T8.ma, ls(9) + .2), '#ffd23a', 540, 290, 124, .04);
});

// ===== 9 Kena uap terus-terusan, kakinya basah, pegangannya lepas. Kayak kamu lari di keramik pakai sandal basah. =====
const T9 = { ua: wt(9, 'uap'), te: wt(9, 'terusterusan'), kk: wt(9, 'kakinya'), ba: wt(9, 'basah'), pe: wt(9, 'pegangannya'), le: wt(9, 'lepas'), ky: wt(9, 'kayak'), la: wt(9, 'lari'), ke: wt(9, 'keramik'), sa: wt(9, 'sandal'), b2: wt(9, 'basah', 0, 1) };
SH(ls(9), T9.ky - .06, { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 540, y: 850, z: 1.35 }], [T9.kk, { x: 540, y: 880, z: 1.2 }, ease], [T9.le, { x: 540, y: 960, z: 1.0 }, ease], [T9.ky, { x: 540, y: 990, z: 1.0 }, ease]]); applyCam(ctx, cam, 1); const a = easeOut(inv(T9.ua, T9.ba + .2, t)), l = easeIn(inv(T9.pe + .25, T9.le + .3, t)); mikroK(ctx, t, { air: a, glow: 1, lepas: l });
  for (let i = 0; i < 12; i++) { const p = (t * .55 + i / 12) % 1; uap(ctx, 40 + (i * 311 % 1000), 1500 - p * 820, 70 + 70 * p, .4 * Math.sin(p * Math.PI)); }
  tag(ctx, 'BASAH', win(t, T9.ba - .05, T9.pe + .1), '#8fd3ff', 540, 290, 160); tag(ctx, 'LEPAS!', win(t, T9.le - .05, T9.ky + .1), '#ff5a3c', 540, 290, 170, .04);
});
SH(T9.ky - .06, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const sl = T9.b2 - .05, s = easeIn(inv(sl, sl + .45, t)), run = (Math.min(t, sl) - T9.ky) * 560, x = 120 + run * .42 + s * 130, cam = CKS(t, [[T9.ky - .1, { x: 160, y: 1180, z: 1.35 }], [T9.sa, { x: 480, y: 1320, z: 1.7 }, ease], [sl + .1, { x: 600, y: 1240, z: 1.35 }, ease], [ls(10), { x: 620, y: 1220, z: 1.35 }, ease]]), wc = walkCycle(run, 600, 1, { amp: 1.05 });
  dapurK(ctx, t, cam, { gelas: [0, 0, 0] }); for (const a of [300, 470, 640]) { ellipse(ctx, a, 1532, 74, 15); ctx.fillStyle = 'rgba(143,211,255,.8)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5aaee0'; ctx.stroke(); }
  const ly = CJL.ft - 110 * Math.sin(s * Math.PI * .8), P0 = { y: ly, lean: -s * 1.15, legs: s > 0 ? { L: [.2, -.2], R: [lerp(.1, 1.2, s), -.1] } : wc.legs, bob: s > 0 ? 0 : wc.bob, footDir: 1, shadow: true }; tokoh(ctx, t, BUDI, x, EM(t, [[T9.ky - .1, 'lega'], [T9.b2, 'kaget', { look: [0, .5] }]], 22), s > 0 ? { R: [1.9 + Math.sin(t * 24) * .3, .3], L: [1.9 - Math.sin(t * 24) * .3, .3] } : wc.arms, 1, P0);
  // sandal mengikuti ujung kaki (perkiraan dari sudut kaki)
  if (s <= 0) { const L = wc.legs, f = k => { const sd = k === 'L' ? -1 : 1, [a, b] = L[k], hipY = ly - .24 * 600 + (wc.bob || 0) * 600, hx = x + sd * .045 * 600; return [hx + (sd * Math.sin(a) + sd * Math.sin(a + b)) * 72, hipY + (Math.cos(a) + Math.cos(a + b)) * 72]; }; for (const k of ['L', 'R']) { const q = f(k); drawSendal(ctx, q[0] + 12, Math.min(q[1] + 8, 1532), .62, {}); } } else { drawSendal(ctx, x + 190 * s + 60, CJL.ft - 190 * s, .7, { rot: -1.2 * s + t * 4 * s }); drawSendal(ctx, x - 120 * s, CJL.ft - 40 * s, .7, { rot: .6 * s }); }
  for (let i = 0; i < 6; i++) { const p = (t * 2.2 + i / 6) % 1; sweat(ctx, x - 30 - p * 120, 1520 - Math.sin(p * Math.PI) * 60 - i * 6, 18, 1 - p); }
  tag(ctx, 'SANDAL BASAH', win(t, T9.sa - .05, sl + .1), '#8fd3ff', 540, 290, 124); sfxS(ctx, 'SRETTT!', 560, 360, 170, win(t, sl + .05, ls(10) + .2), '#ffd23a', -.08);
});

// ===== 10 Jadi cicaknya nggak bawa sial. Budi sial gara-gara helm sama payungnya sendiri. =====
const T10 = { ci: wt(10, 'cicaknya'), ng: wt(10, 'nggak'), s1: wt(10, 'sial'), bu: wt(10, 'budi'), ga: wt(10, 'garagara'), he: wt(10, 'helm'), py: wt(10, 'payungnya'), se: wt(10, 'sendiri') };
SH(ls(10), T10.bu - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 540, y: 960, z: 1.05 }], [T10.bu, { x: 540, y: 940, z: 1.22 }, ease]]); applyCam(ctx, cam, 1); bgK(ctx, '#e8fff0', '#8fdcb0', t); ellipse(ctx, 540, 1168, 360, 34); ctx.fillStyle = 'rgba(20,80,50,.2)'; ctx.fill(); const j = Math.abs(Math.sin(t * 7)) * 18 * inv(T10.s1, T10.s1 + .1, t); drawCicakJ(ctx, 500, 1160 - j, 2.0, { t, face: EM(t, [[ls(10), 'cemas', { look: [0, 0], sweat: 0 }], [T10.ng, 'bangga']], 23) }); const k = backOut(inv(T10.ng - .05, T10.ng + .2, t)); if (k > 0) drawCheck(ctx, 860, 720, 92 * k);
  tag(ctx, 'NGGAK BAWA SIAL', win(t, T10.ng - .05, T10.bu + .1), '#fff', 540, 290, 108);
});
SH(T10.bu - .06, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T10.bu - .1, { x: 540, y: 1120, z: 1.25 }], [T10.he, { x: 540, y: 1100, z: 1.18 }, ease], [ls(11), { x: 530, y: 1090, z: 1.22 }, ease]]); applyCam(ctx, cam, 1); bgK(ctx, '#fff0d6', '#ffbe7a', t); const a = backOut(inv(T10.he - .08, T10.he + .16, t)), b = backOut(inv(T10.py - .08, T10.py + .16, t)), x = 540, y = 1500, o = { y };
  tokoh(ctx, t, BUDI, x, EM(t, [[T10.bu - .1, 'cemas', { look: [0, 0] }], [T10.he, 'kaget', { look: [-.8, -.2] }], [T10.py, 'sadar', { look: [.8, -.2] }]], 24), { R: b > 0 ? armTo(x, 1, 730, 1130, -1, o) : idleArms(t).R, L: a > 0 ? armTo(x, 1, 350, 1130, 1, o) : idleArms(t).L }, 1, o);
  if (a > 0) { ctx.save(); ctx.translate(262, 1050); ctx.scale(a, a); hatHelm(ctx, 0, 0, 108, 10, { visor: 1 }); ctx.restore(); handDot(ctx, 350, 1130, 18); } if (b > 0) { ctx.save(); ctx.translate(770, 1140); ctx.scale(b, b); drawPayung(ctx, 0, 0, .82, { open: 1, rot: .2, rusak: 1 }); ctx.restore(); handDot(ctx, 730, 1130, 18); handDot(ctx, 768, 1140, 18); }
  tag(ctx, 'HELM', win(t, T10.he - .02, T10.py - .05), '#fff', 540, 290, 150); tag(ctx, 'PAYUNG', win(t, T10.py - .02, T10.se), '#fff', 540, 290, 150, .04); tag(ctx, 'BIKINAN SENDIRI', win(t, T10.se, ls(11) + .2), '#ff5a3c', 540, 290, 112);
});

// ===== 11 Yang beneran sial hari itu, ya cicaknya. =====
const T11 = { be: wt(11, 'beneran'), si: wt(11, 'sial'), ya: wt(11, 'ya'), ci: wt(11, 'cicaknya') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 540, y: 900, z: .95 }], [T11.ya - .1, { x: 540, y: 960, z: 1.05 }, ease], [T11.ci, { x: 540, y: 1010, z: 1.35 }, ease], [ls(12), { x: 540, y: 1010, z: 1.42 }, ease]]); applyCam(ctx, cam, 1); bgK(ctx, '#e6ecff', '#8f9fd6', t); const d = easeIn(inv(T11.ya - .25, T11.ya + .05, t));
  rrect(ctx, 200, 1150, 700, 90, 22); fillStroke(ctx, '#fff', 11); rrect(ctx, 190, 1220, 720, 46, 10); fillStroke(ctx, CJP.kayu, 10); for (const a of [220, 840]) { rrect(ctx, a, 1262, 40, 70, 8); fillStroke(ctx, CJP.kayuDk, 9); } ctx.save(); rrect(ctx, 590, 1096, 250, 90, 40); fillStroke(ctx, '#cfe6ff', 9); ctx.restore();
  if (d > 0) { const y = lerp(300, 1150, d); drawCicakJ(ctx, 560, y, 1.75, { t, perban: 1, face: EM(t, [[ls(11), 'meringis'], [T11.ci + .2, 'datar']], 25) }); rrect(ctx, 320, y - 92, 190, 96, 24); if (d >= 1) { fillStroke(ctx, '#ff9db5', 9); ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 3; i++) ctx.fillRect(344 + i * 54, y - 86, 20, 84); } }
  awanSial(ctx, 640, 780, win(t, T11.ci - .1, ls(12) + .3), t); tag(ctx, 'YANG BENERAN SIAL', win(t, T11.be - .05, T11.ya - .05), '#fff', 540, 290, 94); tag(ctx, 'CICAKNYA', win(t, T11.ci - .05, ls(12) + .2), '#ffd23a', 540, 290, 150, .04);
});

// ===== 12 Besoknya Ibu ngukus lagi. Budi berdiri di tempat yang sama, dan (loop) =====
const T12 = { ib: wt(12, 'ibu'), ng: wt(12, 'ngukus'), bu: wt(12, 'budi'), bd: wt(12, 'berdiri'), te: wt(12, 'tempat'), sa: wt(12, 'sama'), dan: wt(12, 'dan') };
SH(ls(12), T12.bu - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 960, y: 1030, z: 1.35 }], [T12.bu, { x: 950, y: 960, z: 1.4 }, ease]]), x = 1170, h = [1012, 950 + Math.sin(t * 6) * 8], pu = 1 - easeInOut(inv(T12.ng - .15, T12.ng + .15, t));
  dapurK(ctx, t, cam, { uap: inv(T12.ng, T12.ng + .4, t), basah: .7, gelas: [0, 0, 0] }); tokoh(ctx, t, IBU, x, EM(t, [[ls(12), 'lega'], [T12.ng, 'bangga']], 26), { R: armTo(x, -1, h[0], h[1], 1), L: idleArms(t).L }, -1); handDot(ctx, h[0], h[1], 18); tag(ctx, 'NGUKUS LAGI', win(t, T12.ng - .05, T12.bu + .1), '#fff', 540, 290, 124);
});
SH(T12.bu - .06, T12.dan - .02, { tr: 'whip' }, (ctx, lt, t) => {
  const p = easeOut(inv(T12.bu - .1, T12.bd, t)), x = lerp(180, BX, p), wc = walkCycle(p * 380, 600, 1, { amp: 1 }), cam = CKS(t, [[T12.bu - .1, { x: 470, y: 1080, z: 1.25 }], [T12.te, { x: 560, y: 1000, z: 1.3 }, ease], [T12.dan, { x: 570, y: 900, z: 1.28 }, ease]]);
  dapurK(ctx, t, cam, { uap: 1, basah: 1, gelas: [0, 0, 0] }); tokoh(ctx, t, BUDI, x, EM(t, [[T12.bu - .1, 'lega']], 27), p < 1 ? wc.arms : idleArms(t), 1, p < 1 ? { legs: wc.legs, bob: wc.bob, footDir: 1 } : {}); drawCicakJ(ctx, BX - 30, YC, 1, { hang: 1, t, lepas: .15, face: EM(t, [[T12.bu - .1, 'netral', { look: [.3, .6] }], [T12.sa, 'cemas', { look: [.3, .6], sweat: 1 }]], 28) });
  const k = win(t, T12.te - .05, T12.dan + .1); if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.setLineDash([24, 18]); ctx.lineDashOffset = -t * 50; ellipse(ctx, BX, 1524, 150, 30); ctx.lineWidth = 11; ctx.strokeStyle = '#ff5a3c'; ctx.stroke(); ctx.restore(); }
});
SH(T12.dan - .02, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

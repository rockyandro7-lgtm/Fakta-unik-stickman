// ---------- Mitos Rumahan: "Beras Budi jalan sendiri, padahal toplesnya ditutup rapat" (~66,6 dtk, tanpa CTA) ----------
// Bentuk cerita ke-36 "misteri ruang terkunci": dilakban, digembok, dijaga, kutunya tetap ada, karena telurnya sudah di dalam butir.
// Loop: shot terakhir = hook dengan waktu negatif (Budi mendekat, beras masih diam), frame terakhir = frame 0.
setTokoh(BRL.ft, BRL.s);
const TX = BRL.TX, TY = BRL.meja + 14, HY = BRL.hy, TT = TY - TP.h; // TT = bibir toples
const toples = (ctx, t, o) => drawToplesB(ctx, TX, TY, 1, Object.assign({ t }, o));

// ===== 0 HOOK: Beras Budi jalan sendiri, padahal toplesnya ditutup rapat. =====
const H0 = { bu: wt(0, 'budi'), ja: wt(0, 'jalan'), se: wt(0, 'sendiri'), pa: wt(0, 'padahal'), to: wt(0, 'toplesnya'), di: wt(0, 'ditutup'), ra: wt(0, 'rapat') };
function hookScene(ctx, lt, t) {
  const te = lt + 60, hd = inv(-.5, 0, lt), bx = kf(lt, [[-3, -220], [-1.0, 272], [-.1, 272]], easeInOut), jl = lt < -1.0, wc = walkCycle((bx + 220) * 1.2, 600, 1), kg = inv(-.1, .05, lt);
  const cam = CKS(lt, [[-2.6, { x: 420, y: 1010, z: .95 }], [-.4, { x: 480, y: 960, z: 1.3 }, ease], [0, { x: 484, y: 950, z: 1.42 }, easeOut], [H0.pa, { x: 490, y: 970, z: 1.5 }, ease], [H0.di, { x: 480, y: 840, z: 1.28 }, ease], [ls(1), { x: 480, y: 850, z: 1.36 }, ease]], 2);
  dapurB(ctx, te, cam); const cap = lt > H0.to - .1 && lt < ls(1) + .3, g = cap ? Math.sin(te * 26) * .018 : 0, hL = lt < -.1 ? [bx + 120, 1150] : cap ? [TX - 214, TT - 14] : [TX - 205, 930];
  tokoh(ctx, te, BUDI, bx, EM(lt, [[-9, 'lega', { look: [.8, .2] }], [-.1, 'kaget', { look: [.9, .1] }], [H0.pa + .1, 'takjub', { look: [.9, .2] }], [H0.to, 'ngeden', { look: [.8, -.4] }]], 2), jl ? wc.arms : { R: armTo(bx, 1, hL[0], hL[1], -1), L: lt < -.1 ? idleArms(te).L : cap ? armTo(bx, 1, bx - 100, 1180, 1) : armTo(bx, 1, bx - 128, 960, -1) }, 1, jl ? { legs: wc.legs, bob: wc.bob, footDir: 1 } : { lean: -.05 * kg });
  mejaB(ctx); toples(ctx, te, { hidup: hd * (1 + .25 * Math.sin(te * 3)), goyang: g, kutu: 0 }); if (!jl && lt > -.1) handDot(ctx, hL[0], hL[1], 19);
  if (lt > 0) for (let i = 0; i < 3; i++) { const q = (te * 1.2 + i / 3) % 1, d = Math.cos(te * 1.9) > 0 ? 1 : -1; ctx.save(); ctx.globalAlpha *= Math.sin(q * Math.PI) * .9 * (1 - inv(H0.pa, H0.pa + .2, lt)); const ax = TX + Math.sin(te * 1.9) * 120 - d * (90 + 26 * i), ay = TT + 34 - i * 8; line(ctx, ax, ay, ax - d * 50 * q, ay, 9, '#fff'); ctx.restore(); }
  if (cap) { const q = inv(H0.ra, H0.ra + .3, lt); if (q > 0 && q < 1) { ctx.save(); ctx.globalAlpha = 1 - q; rrect(ctx, TX - 236 - 40 * q, TT - 80 - 40 * q, 472 + 80 * q, 130 + 80 * q, 40); ctx.lineWidth = 15; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); } }
  tag(ctx, 'JALAN SENDIRI?!', win(lt, H0.ja - .04, H0.pa), '#ffd23a', 540, 250, 118); tag(ctx, 'DITUTUP RAPAT', win(lt, H0.di, ls(1) + .15), '#fff', 540, 1610, 118, .02);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani ngintip: "Itu kutu, Bud! Isinya kutu semua!" =====
const T1 = { ng: wt(1, 'ngintip'), it: wt(1, 'itu'), ku: wt(1, 'kutu'), is: wt(1, 'isinya'), k2: wt(1, 'kutu', 0, 1), se: wt(1, 'semua') };
SH(ls(1), T1.it - .04, { tr: 'whip' }, (ctx, lt, t) => {
  const x = 900, k = easeOut(inv(ls(1), T1.ng + .1, t)), cam = CKS(t, [[ls(1), { x: 700, y: 960, z: 1.3 }], [T1.it, { x: 700, y: 950, z: 1.6 }, ease]]), L = [lerp(940, 730, k), lerp(1150, 960, k)];
  dapurB(ctx, t, cam); tokoh(ctx, t, RANI, x, EM(t, [[ls(1), 'curiga', { look: [-.9, .1] }]], 5), { R: idleArms(t).R, L: armTo(x, 1, L[0] + 112, L[1] + 112, 1) }, 1, { lean: -.1 * k }); mejaB(ctx); toples(ctx, t, { hidup: 1 });
  lensaB(ctx, L[0], L[1], 92, .8, c => { c.save(); c.scale(2, 2); hamparanBeras(c, t, { s: .6 }); c.restore(); }); handDot(ctx, L[0] + 112, L[1] + 112, 19);
});
SH(T1.it - .04, T1.is - .04, { tr: 'portal', zoomOut: 1.6 }, (ctx, lt, t) => {
  const k = backOut(inv(T1.ku - .12, T1.ku + .12, t)), cam = CKS(t, [[T1.it - .1, { x: 540, y: 940, z: 1.1 }], [T1.is, { x: 550, y: 930, z: 1.22 }, ease]]); applyCam(ctx, cam, 1); ctx.save(); ctx.translate(540, 900); ctx.scale(2.6, 2.6); hamparanBeras(ctx, t); ctx.restore();
  drawKutuB(ctx, 455, 950 + (1 - k) * 420, 2.25 * k + .01, { t, mata: 'kaget', jalan: .5, rot: -.06, lx: .3 });
  for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(120 + i * 105, 1150 + (i % 2) * 46 + (1 - k) * 30); ctx.rotate(i * 1.3); ctx.scale(3.4, 3.4); ellipse(ctx, 0, 0, 20, 8); fillStroke(ctx, BRP.beras, 2.6, '#a8926a'); ctx.restore(); }
  scr(ctx, c => { c.save(); c.beginPath(); c.rect(0, 0, W, H); c.arc(540, 940, 500, 0, TAU, true); c.fillStyle = '#2a1c14'; c.fill('evenodd'); circle(c, 540, 940, 500); c.lineWidth = 50; c.strokeStyle = INK; c.stroke(); c.lineWidth = 28; c.strokeStyle = '#ffd23a'; c.stroke(); c.beginPath(); c.arc(540, 940, 420, -2.5, -1.8); c.lineWidth = 26; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke(); c.restore(); });
  tag(ctx, 'KUTU!', win(t, T1.ku, T1.is + .1), '#ff5a3c', 540, 280, 200);
});
SH(T1.is - .04, ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T1.is - .1, { x: 600, y: 960, z: 1.75 }], [T1.k2 + .2, { x: 590, y: 950, z: 1.1 }, ease], [ls(2), { x: 590, y: 950, z: 1.06 }, ease]]), n = Math.round(6 + 26 * inv(T1.is, T1.se + .2, t)); dapurB(ctx, t, cam);
  tokoh(ctx, t, BUDI, 240, EM(t, [[T1.is - .1, 'kaget', { look: [.9, .2] }]], 7), { R: armTo(240, 1, 352, 960, 1), L: armTo(240, 1, 128, 960, -1) }, 1, { lean: -.07 });
  tokoh(ctx, t, RANI, 940, EM(t, [[T1.is - .1, 'meringis']], 8), { R: armTo(940, 1, 1060, 980, 1), L: armTo(940, 1, 830, 980, -1) }, 1, { lean: .07 }); mejaB(ctx); toples(ctx, t, { hidup: 1.1, kutu: n });
  tag(ctx, 'KUTU SEMUA!', win(t, T1.k2, ls(2) + .15), '#ff5a3c', 540, 270, 140);
});

// ===== 2 Budi bingung. Masuk dari mana? Nggak ada lubangnya sama sekali. =====
const T2 = { ma: wt(2, 'masuk'), mn: wt(2, 'mana'), ng: wt(2, 'nggak'), lu: wt(2, 'lubangnya'), sa: wt(2, 'sama'), sk: wt(2, 'sekali') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 420, y: 970, z: 1.3 }], [T2.ma, { x: 560, y: 940, z: 1.1 }, ease], [T2.ng, { x: 520, y: 950, z: 1.2 }, ease], [ls(3), { x: 530, y: 950, z: 1.32 }, ease]]), sc = inv(T2.ng - .1, T2.sk, t); dapurB(ctx, t, cam);
  const x = 258, gk = 1085 + Math.sin(t * 9) * 6; tokoh(ctx, t, BUDI, x, EM(t, [[ls(2), 'curiga', { look: [.8, .2] }], [T2.mn, 'curiga', { look: [.8, -.5] }]], 10), { R: armTo(x, 1, x + 92, gk, -1), L: armTo(x, 1, x - 100, 1190, 1) }, 1, { lean: .04 }); mejaB(ctx); toples(ctx, t, { hidup: .8, kutu: 24, goyang: t > T2.ng ? Math.sin(t * 4) * .03 : 0 }); handDot(ctx, x + 92, gk, 19);
  const pa = [[[1060, 620], [TX + 230, TT + 120]], [[860, 420], [TX + 90, TT - 110]], [[200, 560], [TX - 225, TT + 90]], [[1080, 1010], [TX + 225, TY - 120]]];
  pa.forEach(([a, b], i) => { const k = inv(T2.ma + i * .12, T2.ma + .3 + i * .12, t) * (1 - inv(T2.ng - .1, T2.ng + .1, t)); if (k <= 0) return; const bo = Math.sin(clamp((t - T2.ma - .3 - i * .12) * 4) * Math.PI) * .12, q = easeOut(k) * .95 - bo, hx = lerp(a[0], b[0], q), hy = lerp(a[1], b[1], q), an = Math.atan2(b[1] - a[1], b[0] - a[0]); ctx.save(); ctx.translate(hx, hy); ctx.rotate(an); path(ctx, [[0, 0], [-58, -44], [-58, -17], [-140, -17], [-140, 17], [-58, 17], [-58, 44]], true); fillStroke(ctx, '#ffd23a', 10); ctx.restore(); });
  if (sc > 0 && sc < 1) { const yy = lerp(TT - 70, TY, sc); ctx.save(); const g = ctx.createLinearGradient(0, yy - 60, 0, yy); g.addColorStop(0, 'rgba(60,220,120,0)'); g.addColorStop(1, 'rgba(60,220,120,.55)'); ctx.fillStyle = g; ctx.fillRect(TX - 225, yy - 60, 450, 60); line(ctx, TX - 235, yy, TX + 235, yy, 11, '#2fe07a'); ctx.restore(); }
  tag(ctx, 'DARI MANA?', win(t, T2.ma, T2.ng), '#ffd23a', 540, 230, 140); tag(ctx, '0 LUBANG', win(t, T2.lu, ls(3) + .15), '#7cf0a0', 540, 270, 160, .03);
});

// ===== 3 Berasnya dibuang, beli yang baru. Kali ini dicek dulu. Bersih, nggak ada kutu seekor pun. =====
const T3 = { bu: wt(3, 'dibuang'), be: wt(3, 'beli'), ba: wt(3, 'baru'), ka: wt(3, 'kali'), ce: wt(3, 'dicek'), br: wt(3, 'bersih'), ng: wt(3, 'nggak'), se: wt(3, 'seekor'), pu: wt(3, 'pun') };
SH(ls(3), T3.be - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 560, y: 960, z: 1.1 }], [T3.be, { x: 600, y: 1030, z: 1.3 }, ease]]), x = 320, k = easeInOut(inv(ls(3), T3.bu + .1, t)), jx = 560, jy = 900, rot = lerp(0, 2.0, k); dapurB(ctx, t, cam);
  tokoh(ctx, t, BUDI, x, EM(t, [[ls(3), 'meringis']], 12), { R: armTo(x, 1, jx - 30, jy + 10, 1), L: armTo(x, 1, jx - 120, jy + 40, 1) }, 1, { lean: .06 });
  berasCurah(ctx, jx + 150, jy + 60, 840, 1220, t, inv(ls(3) + .2, T3.bu, t), 30); for (let i = 0; i < 7; i++) { const q = (t * 1.5 + i / 7) % 1; if (k > .5) drawKutuB(ctx, lerp(jx + 150, 840, q), lerp(jy + 60, 1220, q * q), .42, { t, rot: t * 6 + i, mata: 'kaget' }); }
  ctx.save(); ctx.translate(jx, jy); ctx.rotate(rot); drawToplesB(ctx, 0, 150, .62, { t, isi: .75 * (1 - k * .8), hidup: 1, kutu: 8, label: true, tanpaTutup: true }); ctx.restore(); handDot(ctx, jx - 30, jy + 10, 19); tongB(ctx, 840, 1500, 1.15); tag(ctx, 'DIBUANG', win(t, T3.bu - .1, T3.be + .1), '#ff5a3c', 540, 270, 150);
});
SH(T3.be - .06, T3.ce - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const hit = T3.ba - .04, k = easeIn(inv(T3.be - .1, hit, t)), sq = t > hit ? 1 - .12 * Math.exp(-(t - hit) * 12) * Math.cos((t - hit) * 30) : 1, cam = shCam(CKS(t, [[T3.be - .1, { x: 560, y: 940, z: 1.05 }], [hit, { x: 600, y: 980, z: 1.15 }, ease], [T3.ce, { x: 600, y: 990, z: 1.28 }, ease]]), hitShake(t, [hit], 12)); dapurB(ctx, t, cam);
  tokoh(ctx, t, BUDI, 230, EM(t, [[T3.be - .1, 'lega', { look: [.8, -.2] }], [T3.ka, 'curiga', { look: [.8, .2] }]], 13), { R: armTo(230, 1, 360, 1060, 1), L: armTo(230, 1, 130, 1190, 1) }); mejaB(ctx); drawToplesB(ctx, 970, TY, .72, { t, isi: 0 }); ctx.save(); ctx.translate(TX, TY - (1 - k) * 900); ctx.scale(2 - sq, sq); karungB(ctx, 0, 0, 1.12, { rot: (1 - k) * .4 }); ctx.restore(); bintangPukul(ctx, TX, TY - 160, inv(hit, hit + .35, t), 210);
  tag(ctx, 'BERAS BARU', win(t, T3.ba - .04, T3.ce), '#7cf0a0', 540, 270, 140);
});
SH(T3.ce - .08, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const bersih = t > T3.br - .05, L = [kf(t, [[T3.ce - .1, 300], [T3.br, 720], [T3.ng, 430], [T3.se, 760], [ls(4), 560]], easeInOut), 1060 + Math.sin(t * 3) * 26], cam = CKS(t, [[T3.ce - .1, { x: 520, y: 1010, z: 1.15 }], [T3.br, { x: 540, y: 1000, z: 1.3 }, ease], [ls(4), { x: 540, y: 990, z: 1.4 }, ease]]); dapurB(ctx, t, cam); const x = 560;
  tokoh(ctx, t, BUDI, x, EM(t, [[T3.ce - .1, 'curiga', { look: [0, .8] }], [T3.br + .1, 'lega'], [T3.se, 'bangga']], 14), { R: armTo(x, 1, L[0] + 108, L[1] + 62, 1), L: armTo(x, 1, x - 140, 1150, 1) }, 1, { y: 1370 }); mejaB(ctx);
  ellipse(ctx, 540, 1168, 440, 74); fillStroke(ctx, '#d9a25c', 12); ctx.save(); ellipse(ctx, 540, 1158, 400, 58); ctx.clip(); ctx.drawImage(_tb, 120, 1090, 860, 140); ctx.restore(); ellipse(ctx, 540, 1158, 400, 58); ctx.lineWidth = 7; ctx.strokeStyle = '#8a5430'; ctx.stroke();
  lensaB(ctx, L[0], L[1], 118, .5, c => { c.save(); c.translate(-L[0] * 1.4 + 600, 0); c.scale(2.2, 2.2); hamparanBeras(c, t, { s: .8 }); c.restore(); }); handDot(ctx, L[0] + 108, L[1] + 62, 19); for (let i = 0; i < 5; i++) if (bersih) glint(ctx, 250 + i * 150, 1120 + (i % 2) * 50, 46, t, T3.br + i * .22, .5);
  const k = backOut(inv(T3.br - .04, T3.br + .14, t)); if (k > 0) scr(ctx, c => { c.translate(540, 330); c.scale(k, k); drawStamp(c, 0, 0, 1, 'BERSIH', { col: '#1f9d55', rot: -.08, size: 150 }); }); hitungan(ctx, 'KUTU: 0', win(t, T3.se, ls(4) + .15), '#7cf0a0', 0, { y: 1620, s: .9 });
});

// ===== 4 Toplesnya dilakban, digembok, dijagain tiap malam pakai senter. Nggak ada yang lewat. =====
const T4 = { la: wt(4, 'dilakban'), ge: wt(4, 'digembok'), ja: wt(4, 'dijagain'), ma: wt(4, 'malam'), se: wt(4, 'senter'), ng: wt(4, 'nggak'), le: wt(4, 'lewat') };
SH(ls(4), T4.ja - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const lk = inv(T4.la - .1, T4.la + .7, t), gm = inv(T4.ge - .15, T4.ge + .25, t), kl = easeIn(inv(T4.ge + .25, T4.ge + .34, t)), cam = shCam(CKS(t, [[ls(4), { x: 560, y: 920, z: 1.2 }], [T4.la + .3, { x: 520, y: 870, z: 1.3 }, ease], [T4.ge, { x: 530, y: 900, z: 1.25 }, ease], [T4.ge + .35, { x: 530, y: 890, z: 1.4 }, easeOut], [T4.ja, { x: 530, y: 890, z: 1.44 }]]), hitShake(t, [T4.ge + .33], 14)); dapurB(ctx, t, cam);
  const x = 250, a = t * 9, h = lk < 1 ? [TX + Math.cos(a) * 215, TT + 10 + Math.sin(a) * 14] : [TX - 60, TT + 150]; tokoh(ctx, t, BUDI, x, EM(t, [[ls(4), 'ngeden', { look: [.8, -.2] }], [T4.ge + .35, 'bangga']], 16), { R: armTo(x, 1, Math.min(h[0], TX - 190), h[1], -1), L: armTo(x, 1, x - 100, 1190, 1) }); mejaB(ctx);
  toples(ctx, t, { lakban: lk, gembok: gm, klik: kl, goyang: lk > 0 && lk < 1 ? Math.sin(t * 22) * .02 : 0 }); if (lk > 0 && lk < 1) { const rx = TX + Math.cos(a) * 225, ry = TT + lk * 70; circle(ctx, rx, ry, 52); fillStroke(ctx, BRP.lakban, 10); circle(ctx, rx, ry, 24); fillStroke(ctx, '#f4fbf6', 8); } bintangPukul(ctx, TX, TT + 130, inv(T4.ge + .33, T4.ge + .6, t), 90);
  tag(ctx, 'DILAKBAN', win(t, T4.la, T4.ge), '#fff', 540, 270, 150); sfxS(ctx, 'KLEK!', 540, 290, 190, win(t, T4.ge + .3, T4.ja + .1), '#ffd23a', -.06);
});
SH(T4.ja - .06, ls(5), { tr: 'dissolve' }, (ctx, lt, t) => {
  const n = 1 + Math.floor(inv(T4.ma - .3, T4.ng + .2, t) * 29.99), cam = CKS(t, [[T4.ja - .1, { x: 520, y: 980, z: 1.05 }], [T4.se, { x: 540, y: 990, z: 1.18 }, ease], [T4.ng, { x: 640, y: 1060, z: 1.1 }, ease], [ls(5), { x: 640, y: 1070, z: 1.18 }, ease]]), x = 230, y = 1580, h = [x + 130, 1140];
  const tg = [kf(t, [[T4.ja - .1, 560], [T4.se, 640], [T4.ng, 1000], [T4.le, 620], [ls(5), 980]], easeInOut), kf(t, [[T4.ja - .1, 980], [T4.se, 900], [T4.ng, 1560], [T4.le, 1600], [ls(5), 1540]], easeInOut)];
  dapurB(ctx, t, cam, { malam: 1 }); mejaB(ctx); toples(ctx, t, { lakban: 1, gembok: 1, klik: 1 }); tokoh(ctx, t, BUDI, x, EM(t, [[T4.ja - .1, 'curiga', { look: [.8, 0] }], [T4.ma, 'curiga', { look: [.8, .6] }], [T4.ng, 'datar', { look: [.7, .8] }]], 17), { R: armTo(x, 1, h[0], h[1], 1, { y }), L: armTo(x, 1, x - 96, 1345, 1, { y }) }, 1, { y });
  gelapLayar(ctx, cam, .72, { lights: [[x, 1121, 300, .7], [TX, TY - 220, 300, .45]], cone: { x: h[0], y: h[1], tx: tg[0], ty: tg[1], r: 180 } }); applyCam(ctx, cam, 1); senterTangan(ctx, h[0], h[1], Math.atan2(tg[1] - h[1], tg[0] - h[0])); handDot(ctx, h[0], h[1], 19);
  hitungan(ctx, 'MALAM ' + n, win(t, T4.ja, ls(5) + .1), '#ffd23a', t < T4.ng + .2 ? Math.abs(Math.sin(t * 12)) * .3 : 0, { y: 270 }); tag(ctx, 'KOSONG', win(t, T4.ng, ls(5) + .1), '#fff', 600, 1640, 120, .03);
});

// ===== 5 Sebulan kemudian, lakbannya masih utuh. Berasnya jalan lagi. =====
const T5 = { la: wt(5, 'lakbannya'), ut: wt(5, 'utuh'), be: wt(5, 'berasnya'), ja: wt(5, 'jalan'), lg: wt(5, 'lagi') };
SH(ls(5), T5.la - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const p = inv(ls(5), T5.la - .15, t) * 30, d = Math.min(30, Math.floor(p) + 1), cam = CKS(t, [[ls(5), { x: 540, y: 920, z: 1.1 }], [T5.la, { x: 540, y: 900, z: 1.3 }, ease]]); applyCam(ctx, cam, 1); bgSinar(ctx, '#fff0cf', '#ffb56b', t);
  for (let i = 0; i < 8; i++) { const q = (t * 1.6 + i / 8) % 1; ctx.save(); ctx.globalAlpha = 1 - q; ctx.translate(540 + (i % 2 ? 1 : -1) * 520 * q, 960 - 260 * Math.sin(q * 2.4) + 700 * q * q); ctx.rotate(q * 5 + i); rrect(ctx, -120, -100, 240, 200, 16); fillStroke(ctx, '#fff', 9); ctx.restore(); } kalenderB(ctx, 540, 920, 1.9, 'HARI', String(d), p % 1); tag(ctx, 'SEBULAN', win(t, ls(5) + .1, T5.la + .1), '#ff5a3c', 540, 330, 160);
});
SH(T5.la - .06, T5.be - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.la - .1, { x: 530, y: 770, z: 1.8 }], [T5.be, { x: 660, y: 770, z: 1.95 }, ease]]); dapurB(ctx, t, cam); mejaB(ctx); toples(ctx, t, { lakban: 1, gembok: 1, klik: 1 }); glint(ctx, TX - 150, TT + 10, 80, t, T5.la, .5); glint(ctx, TX + 150, TT + 30, 80, t, T5.ut, .5);
  const k = backOut(inv(T5.ut - .05, T5.ut + .12, t)); if (k > 0) scr(ctx, c => { c.translate(540, 350); c.scale(k * 2, k * 2); drawStamp(c, 0, 0, 1, 'UTUH', { col: '#1f9d55', rot: -.07, size: 160 }); });
});
SH(T5.be - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const hd = inv(T5.be, T5.ja + .1, t), cam = shCam(CKS(t, [[T5.be - .1, { x: 600, y: 960, z: 1.8 }], [T5.ja, { x: 510, y: 950, z: 1.24 }, ease], [ls(6), { x: 500, y: 950, z: 1.32 }, ease]]), hitShake(t, [T5.ja + .05], 12)); dapurB(ctx, t, cam);
  tokoh(ctx, t, BUDI, 262, EM(t, [[T5.be - .1, 'datar', { look: [.8, 0] }], [T5.ja, 'kaget', { look: [.9, .1] }]], 19), t > T5.ja ? { R: armTo(262, 1, 370, 960, 1), L: armTo(262, 1, 150, 960, -1) } : idleArms(t), 1, { lean: -.06 * hd }); mejaB(ctx); toples(ctx, t, { lakban: 1, gembok: 1, klik: 1, hidup: 1.15 * hd, kutu: Math.round(26 * hd) }); tag(ctx, 'JALAN LAGI!', win(t, T5.ja, ls(6) + .15), '#ff5a3c', 540, 260, 150);
});

// ===== 6 Budi nuduh Rani. Ibu malah ngambil sebutir beras yang kelihatan mulus: "Lihat baik-baik." =====
const T6 = { nu: wt(6, 'nuduh'), ra: wt(6, 'rani'), ib: wt(6, 'ibu'), ng: wt(6, 'ngambil'), se: wt(6, 'sebutir'), ke: wt(6, 'kelihatan'), mu: wt(6, 'mulus'), li: wt(6, 'lihat'), ba: wt(6, 'baikbaik') };
SH(ls(6), T6.ib - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const k = backOut(inv(T6.nu - .1, T6.nu + .1, t)), cam = CKS(t, [[ls(6), { x: 480, y: 980, z: 1.1 }], [T6.ra, { x: 590, y: 980, z: 1.08 }, ease], [T6.ib, { x: 600, y: 980, z: 1.16 }, ease]]), x = 240, h = [x + 130 + 80 * k, 1010]; dapurB(ctx, t, cam);
  tokoh(ctx, t, RANI, 960, EM(t, [[ls(6), 'netral', { look: [-.8, 0] }], [T6.ra - .02, 'kaget', { look: [-.9, 0] }]], 21), t > T6.ra ? { R: armTo(960, 1, 1080, 940, 1), L: armTo(960, 1, 842, 940, -1) } : idleArms(t), 1, { lean: .05 * inv(T6.ra, T6.ra + .1, t) }); tokoh(ctx, t, BUDI, x, EM(t, [[ls(6), 'ngeden', { look: [.9, 0] }]], 20), { R: armTo(x, 1, h[0], h[1], 1), L: armTo(x, 1, x - 100, 1190, 1) }, 1, { lean: .06 * k }); mejaB(ctx);
  drawToplesB(ctx, TX + 10, TY, .66, { t, lakban: 1, gembok: 1, klik: 1, hidup: 1, kutu: 18 }); line(ctx, h[0], h[1], h[0] + 46, h[1] - 4, 14); handDot(ctx, h[0], h[1], 20); tag(ctx, 'PASTI KAMU!', win(t, T6.nu, T6.ib + .1), '#ffd23a', 540, 270, 140);
});
SH(T6.ib - .06, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const k = easeInOut(inv(T6.ng, T6.se + .2, t)), z = easeInOut(inv(T6.ke - .1, T6.mu, t)), x = 400, g = [lerp(620, 690, k), lerp(1120, 920, k)], cam = CKS(t, [[T6.ib - .1, { x: 500, y: 990, z: 1.2 }], [T6.se, { x: 560, y: 970, z: 1.25 }, ease], [T6.mu, { x: 600, y: 900, z: 1.3 }, ease], [T6.li, { x: 600, y: 900, z: 1.2 }, ease], [ls(7), { x: 660, y: 880, z: 1.5 }, ease]]); dapurB(ctx, t, cam);
  tokoh(ctx, t, IBU, x, EM(t, [[T6.ib - .1, 'netral', { look: [.7, .6] }], [T6.ke, 'licik', { look: [.8, -.2] }], [T6.li, 'sombong', { look: [.2, 0] }]], 22), { R: armTo(x, 1, g[0] - 10, g[1] + 20, 1), L: armTo(x, 1, x - 100, 1190, 1) }); mejaB(ctx); ellipse(ctx, 690, 1160, 190, 40); fillStroke(ctx, '#fff', 10); ctx.save(); ellipse(ctx, 690, 1152, 160, 28); ctx.clip(); ctx.drawImage(_tb, 530, 1100, 400, 100); ctx.restore();
  butirKecil(ctx, g[0], g[1], -.3, 1.5); handDot(ctx, g[0] - 12, g[1] + 22, 20); if (z > 0) { ctx.save(); ctx.globalAlpha *= z; line(ctx, g[0] + 10, g[1] - 12, 760, 780, 7, 'rgba(255,255,255,.9)'); circle(ctx, 800, 620, 190 * z); ctx.fillStyle = '#cfeee0'; ctx.fill(); ctx.save(); circle(ctx, 800, 620, 190 * z); ctx.clip(); butirB(ctx, 800, 626, .56, { rot: -.2, t }); ctx.restore(); circle(ctx, 800, 620, 190 * z); fillStroke(ctx, null, 13); ctx.restore(); glint(ctx, 750, 570, 80, t, T6.mu, .6); }
  tag(ctx, 'MULUS', win(t, T6.mu, T6.li), '#7cf0a0', 300, 420, 120); tag(ctx, 'LIHAT BAIK-BAIK', win(t, T6.li, ls(7) + .15), '#fff', 540, 1620, 110, .02);
});

// ===== 7 Butirnya jebol dari dalam, dan keluar seekor kutu. =====
const T7 = { je: wt(7, 'jebol'), da: wt(7, 'dalam'), dn: wt(7, 'dan'), ke: wt(7, 'keluar'), se: wt(7, 'seekor'), ku: wt(7, 'kutu') };
SH(ls(7), ls(8), { tr: 'portal', zoomOut: 1.5 }, (ctx, lt, t) => {
  const rt = inv(ls(7), T7.je, t), jb = inv(T7.je, T7.je + .15, t), out = easeOut(inv(T7.dn, T7.se + .1, t)), wb = t < T7.je ? Math.sin(t * 50) * 9 * rt : Math.sin(t * 40) * 5 * (1 - inv(T7.je, T7.je + .4, t));
  const cam = shCam(CKS(t, [[ls(7), { x: 540, y: 900, z: 1.0 }], [T7.je, { x: 550, y: 900, z: 1.1 }, ease], [T7.dn, { x: 620, y: 890, z: 1.3 }, ease], [T7.ku, { x: 580, y: 870, z: 1.0 }, ease], [ls(8), { x: 580, y: 870, z: 1.05 }, ease]]), hitShake(t, [T7.je], 22)); applyCam(ctx, cam, 1); mikroB(ctx, t); ctx.save(); ctx.globalAlpha = .25; ellipse(ctx, 540, 1110, 460, 50); ctx.fillStyle = '#5a3416'; ctx.fill(); ctx.restore();
  butirB(ctx, 520 + wb, 950, 1.5, { t, retak: rt, jebol: jb }); if (t > T7.je) for (let i = 0; i < 12; i++) { const q = inv(T7.je, T7.je + .7, t), a = i / 12 * TAU; if (q < 1) { ctx.save(); ctx.translate(720 + Math.cos(a) * 420 * q, 950 + Math.sin(a) * 380 * q + 300 * q * q); ctx.rotate(q * 9 + i); path(ctx, [[-24, -14], [22, -18], [16, 20], [-18, 16]], true); fillStroke(ctx, BRP.beras, 8); ctx.restore(); } }
  if (out > 0) { ctx.save(); ctx.beginPath(); ctx.rect(721, 0, 2000, 2000); ctx.ellipse(721, 950, 112, 98, 0, 0, TAU); ctx.clip(); drawKutuB(ctx, lerp(540, 800, out), lerp(950, 900, out), 1.55, { t, rot: lerp(.1, -.2, out), mata: t > T7.ku - .1 ? 'licik' : 'biasa', jalan: 1 }); ctx.restore(); } bintangPukul(ctx, 720, 950, inv(T7.je, T7.je + .4, t), 190, 12);
  sfxS(ctx, 'KREK!', 540, 330, 200, win(t, T7.je, T7.dn), '#ff5a3c', -.08); tag(ctx, 'DARI DALAM!', win(t, T7.ke, ls(8) + .15), '#ffd23a', 540, 290, 140);
});

// ===== 8 Jadi begini. Kutunya nggak pernah masuk ke toples. Dia udah di dalam berasnya dari awal. =====
const T8 = { ku: wt(8, 'kutunya'), ng: wt(8, 'nggak'), pe: wt(8, 'pernah'), ma: wt(8, 'masuk'), di: wt(8, 'dia'), da: wt(8, 'dalam'), be: wt(8, 'berasnya'), aw: wt(8, 'awal') };
SH(ls(8), T8.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 520, y: 960, z: 1.15 }], [T8.ku, { x: 590, y: 950, z: 1.04 }, ease], [T8.di, { x: 600, y: 950, z: 1.1 }, ease]]); dapurB(ctx, t, cam); tokoh(ctx, t, IBU, 235, EM(t, [[ls(8), 'netral', { look: [.8, 0] }], [T8.ng, 'sombong', { look: [.6, 0] }]], 24), { R: armTo(235, 1, 360, 1060 + Math.sin(t * 7) * 18, 1), L: armTo(235, 1, 135, 1190, 1) }); mejaB(ctx); toples(ctx, t, { lakban: 1, gembok: 1, klik: 1 });
  const q = inv(T8.ku, T8.ma + .3, t), kx = 1020 - 95 * Math.abs(Math.sin(q * Math.PI * 2.5)) * (q < 1 ? 1 : 0), hit = [.2, .6, 1].some(v => Math.abs(q - v) < .05); drawKutuB(ctx, kx, 1118, 1.0, { t, flip: -1, mata: hit ? 'kaget' : 'licik' }); const k = backOut(inv(T8.ng, T8.ng + .16, t)); if (k > 0) drawX(ctx, 970, 930, 96 * k); tag(ctx, 'NGGAK PERNAH MASUK', win(t, T8.pe, T8.di + .1), '#fff', 540, 270, 80);
});
SH(T8.di - .06, ls(9), { tr: 'match' }, (ctx, lt, t) => {
  const k = easeInOut(inv(T8.da - .2, T8.be + .2, t)), cam = CKS(t, [[T8.di - .1, { x: 500, y: 1000, z: 1.1 }], [T8.be, { x: 510, y: 1000, z: 1.22 }, ease], [ls(9), { x: 520, y: 1000, z: 1.3 }, ease]]); dapurB(ctx, t, cam); tokoh(ctx, t, BUDI, 222, EM(t, [[T8.di - .1, 'takjub', { look: [.9, .2] }]], 25), idleArms(t)); mejaB(ctx); karungB(ctx, TX, TY, 1.4, {});
  if (k > 0) { ctx.save(); ctx.globalAlpha = k; rrect(ctx, TX - 215, TY - 420, 430, 360, 40); fillStroke(ctx, '#26325e', 12); ctx.save(); rrect(ctx, TX - 215, TY - 420, 430, 360, 40); ctx.clip(); for (let i = 0; i < 20; i++) { const bx = TX - 170 + (i % 5) * 86, by = TY - 370 + Math.floor(i / 5) * 86, hot = i % 4 === 1 || i === 14; ctx.save(); ctx.translate(bx, by); ctx.rotate(i * .9); ctx.globalAlpha = k * .85; ellipse(ctx, 0, 0, 40, 17); ctx.fillStyle = 'rgba(190,225,255,.5)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#bfe1ff'; ctx.stroke(); if (hot) { ctx.globalAlpha = k * (.65 + .35 * Math.sin(t * 8 + i)); const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 44); g.addColorStop(0, 'rgba(255,120,60,.95)'); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(-44, -44, 88, 88); ellipse(ctx, 0, 0, 14, 9); ctx.fillStyle = '#ff5a3c'; ctx.fill(); } ctx.restore(); } const sy = TY - 420 + ((t * 260) % 360); line(ctx, TX - 215, sy, TX + 215, sy, 7, 'rgba(120,230,255,.8)'); ctx.restore(); ctx.restore(); }
  tag(ctx, 'UDAH DI DALAM', win(t, T8.da - .1, ls(9) + .15), '#ff8a5a', 540, 280, 126); tag(ctx, 'DARI AWAL', win(t, T8.aw - .1, ls(9) + .15), '#ffd23a', 540, 1620, 130, .03);
});

// ===== 9 Induknya ngelubangin sebutir beras, naruh satu telur, terus lubangnya ditambal lagi. Dari luar, mulus. =====
const T9 = { ng: wt(9, 'ngelubangin'), na: wt(9, 'naruh'), te: wt(9, 'telur'), tr: wt(9, 'terus'), di: wt(9, 'ditambal'), da: wt(9, 'dari'), mu: wt(9, 'mulus') };
SH(ls(9), ls(10), { tr: 'portal', zoomOut: 1.4 }, (ctx, lt, t) => {
  const lu = inv(T9.ng, T9.na - .2, t), tl = t > T9.te - .25, jat = easeIn(inv(T9.na + .1, T9.te - .25, t)), tb = inv(T9.di - .25, T9.di + .35, t), pt = 1 - inv(T9.da - .1, T9.da + .25, t);
  const cam = CKS(t, [[ls(9), { x: 540, y: 860, z: 1.0 }], [T9.ng, { x: 560, y: 830, z: 1.07 }, ease], [T9.te, { x: 560, y: 880, z: 1.12 }, ease], [T9.di, { x: 550, y: 830, z: 1.1 }, ease], [T9.da, { x: 540, y: 900, z: 1.0 }, ease], [ls(10), { x: 540, y: 900, z: 1.06 }, ease]]); applyCam(ctx, cam, 1); mikroB(ctx, t, '#dff6ea', '#7fc7a4'); const bx = 540, by = 1000, s = 1.5, lx = bx + LB[0] * s, ly = by + LB[1] * s; ctx.save(); ctx.globalAlpha = .25; ellipse(ctx, 540, 1170, 460, 46); ctx.fillStyle = '#1f5a3c'; ctx.fill(); ctx.restore();
  butirB(ctx, bx, by, s, { t, potong: pt * inv(ls(9) + .1, T9.ng, t), lubang: lu, tambal: tb, isi: tl ? 'telur' : null }); if (t > T9.na && !tl) { ellipse(ctx, lerp(lx, bx + 66 * s, jat), lerp(ly - 60, by + 24 * s, jat), 50, 33, .2); fillStroke(ctx, '#fffdf0', 10); }
  const kerja = (lu > 0 && lu < 1) || (tb > 0 && tb < 1), peck = lu > 0 && lu < 1 ? Math.abs(Math.sin(t * 22)) * 22 : 0, mx = kf(t, [[ls(9), 200], [T9.ng - .1, lx - 225], [T9.na, lx - 225], [T9.na + .3, lx + 60], [T9.tr, lx + 60], [T9.di - .2, lx - 225], [T9.da, lx - 225], [T9.da + .6, lx - 330]], easeInOut), my = ly - 112 + peck * .6;
  drawKutuB(ctx, mx, my, 1.42, { t, rot: kerja ? .14 + peck * .004 : 0, jalan: kerja ? .2 : 1, mata: t > T9.da ? 'senang' : 'licik' }); ctx.save(); ctx.translate(mx + 120, my - 62); ctx.rotate(.15); path(ctx, [[-34, 6], [-46, -40], [-17, -18], [0, -52], [17, -18], [46, -40], [34, 6]], true); fillStroke(ctx, '#ffd23a', 8); ctx.restore();
  if (lu > 0 && lu < 1) for (let i = 0; i < 7; i++) { const q = (t * 2.5 + i / 7) % 1; circle(ctx, lx + (i - 3) * 60 * q, ly - 100 * Math.sin(q * 2.6), 10 * (1 - q) + 3); fillStroke(ctx, BRP.beras, 5); } if (tb >= 1) { glint(ctx, lx, ly, 110, t, T9.di + .35, .5); glint(ctx, bx - 200, by - 90, 100, t, T9.mu, .5); }
  tag(ctx, '1. DILUBANGI', win(t, T9.ng, T9.na), '#fff', 540, 270, 120); tag(ctx, '2. TARUH TELUR', win(t, T9.na, T9.tr), '#fff', 540, 270, 110); tag(ctx, '3. DITAMBAL', win(t, T9.di - .1, T9.da), '#fff', 540, 270, 120); tag(ctx, 'MULUS', win(t, T9.mu, ls(10) + .15), '#7cf0a0', 540, 270, 170, .03);
});

// ===== 10 Kayak kamu ngunci rumah rapat-rapat, padahal malingnya udah tidur di kolong kasur. =====
const T10 = { ng: wt(10, 'ngunci'), ru: wt(10, 'rumah'), ra: wt(10, 'rapatrapat'), pa: wt(10, 'padahal'), ma: wt(10, 'malingnya'), ti: wt(10, 'tidur'), ko: wt(10, 'kolong') };
SH(ls(10), T10.pa - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const J = .2, cam = shCam(CKS(t, [[ls(10), { x: 520, y: 940, z: 1.1 }], [T10.ra, { x: 540, y: 930, z: 1.2 }, ease], [T10.pa, { x: 540, y: 930, z: 1.3 }, ease]]), hitShake(t, [0, 1, 2, 3].map(i => T10.ng + i * J), 9)); applyCam(ctx, cam, 1); ctx.fillStyle = '#f2c9a0'; ctx.fillRect(-1500, -1500, 4200, 3000); ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let i = -10; i < 20; i++) ctx.fillRect(i * 150, -1500, 70, 2980); ctx.fillStyle = '#b9794a'; ctx.fillRect(-1500, 1480, 4200, 2000); line(ctx, -1500, 1480, 2700, 1480, 9);
  rrect(ctx, 400, 420, 560, 1064, 12); fillStroke(ctx, '#8a5430', 13); rrect(ctx, 444, 462, 472, 1022, 8); fillStroke(ctx, '#c98a58', 11); for (const y of [520, 1010]) { rrect(ctx, 500, y, 360, 400, 12); fillStroke(ctx, '#b9794a', 10); }
  for (let i = 0; i < 4; i++) { const q = backOut(inv(T10.ng + i * J - .1, T10.ng + i * J + .04, t)); if (q <= 0) continue; const y = 600 + i * 190; rrect(ctx, 740, y - 26, 230 * q, 52, 12); fillStroke(ctx, '#aab2c5', 10); gembokB(ctx, 870, y + 34, 1.45 * q, 1 - inv(T10.ng + i * J, T10.ng + i * J + .08, t)); }
  const x = 260, jd = t > T10.ra + .3, hy = 640 + clamp((t - T10.ng) / J, 0, 3) * 170; tokoh(ctx, t, BUDI, x, EM(t, [[ls(10), 'ngeden', { look: [.8, 0] }], [T10.ra + .1, 'bangga']], 27), { R: armTo(x, 1, jd ? x + 150 : 520, jd ? 1000 : hy, 1), L: armTo(x, 1, x - 96, 1265, 1) }); tag(ctx, 'RAPAT-RAPAT', win(t, T10.ra, T10.pa + .1), '#fff', 540, 270, 130);
});
SH(T10.pa - .06, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const r = easeInOut(inv(T10.pa + .1, T10.ti, t)), cam = CKS(t, [[T10.pa - .1, { x: 560, y: 1000, z: 1.1 }], [T10.ma, { x: 540, y: 1170, z: 1.15 }, ease], [T10.ti, { x: 520, y: 1230, z: 1.4 }, ease], [ls(11), { x: 520, y: 1230, z: 1.52 }, ease]]); applyCam(ctx, cam, 1); kamarB(ctx, t); const X = 560, Y = 1480, hx = X - 220, hy = Y - 470, mx = X - 190, my = Y - 112; kasurB(ctx, X, Y); rrect(ctx, X - 360, Y - 430, 190, 74, 32); fillStroke(ctx, '#fff', 10);
  circle(ctx, hx, hy, 88); fillStroke(ctx, '#fff', 11); for (const a of [-.6, -.2, .2]) line(ctx, hx - 60 + a * 40, hy - 64, hx - 88 + a * 70, hy - 130, 11); for (const d of [-30, 34]) { ctx.beginPath(); ctx.arc(hx + d, hy - 4, 15, .2, Math.PI - .2); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); } ctx.beginPath(); ctx.arc(hx + 2, hy + 26, 20, .3, Math.PI - .3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X - 140, Y - 372); ctx.quadraticCurveTo(X - 100, Y - 520, X + 60, Y - 510); ctx.quadraticCurveTo(X + 300, Y - 500, X + 384, Y - 372); ctx.closePath(); fillStroke(ctx, '#2f9b5a', 11); drawZzz(ctx, hx + 70, hy - 110, 1.1, t);
  ctx.save(); ctx.globalAlpha = .35; ctx.fillStyle = '#1c1440'; ctx.fillRect(X - 374, Y - 238, 754, 238); ctx.restore(); rrect(ctx, mx + 70, my - 44, 400, 120, 46); fillStroke(ctx, '#3a3f5c', 11); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#dfe4f0'; ctx.fillRect(mx + 112 + i * 70, my - 38, 34, 108); } circle(ctx, mx, my, 88); fillStroke(ctx, '#fff', 11);
  ctx.save(); circle(ctx, mx, my, 83); ctx.clip(); ctx.fillStyle = '#2a2f48'; ctx.fillRect(mx - 100, my - 34, 200, 50); ctx.fillRect(mx - 100, my - 100, 200, 42); ctx.restore(); for (const d of [-30, 30]) { ellipse(ctx, mx + d, my - 9, 19, 15); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(mx + d, my - 13, 12, .2, Math.PI - .2); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } const br = .5 + .5 * Math.sin(t * 3); circle(ctx, mx + 36, my + 36, 9 + 16 * br); ctx.fillStyle = 'rgba(190,230,255,.85)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  if (r > .5) drawZzz(ctx, mx + 120, my - 50, .8, t + 1); gelapLayar(ctx, cam, .42, { lights: [[mx + 60, my, 480, r], [hx, hy, 360, 1 - r * .7]] }); tag(ctx, 'DI KOLONG KASUR', win(t, T10.ko - .1, ls(11) + .15), '#ff5a3c', 540, 270, 110); tag(ctx, 'MALING!', win(t, T10.ma, T10.ko - .1), '#ffd23a', 540, 270, 160);
});

// ===== 11 Makanya beras baru masukin freezer dulu empat hari, biar telurnya mati, baru ditutup rapat. =====
const T11 = { be: wt(11, 'beras'), ma: wt(11, 'masukin'), fr: wt(11, 'freezer'), em: wt(11, 'empat'), ha: wt(11, 'hari'), bi: wt(11, 'biar'), te: wt(11, 'telurnya'), mt: wt(11, 'mati'), b2: wt(11, 'baru', 0, 1), di: wt(11, 'ditutup'), ra: wt(11, 'rapat') };
SH(ls(11), T11.bi - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const k = easeInOut(inv(T11.ma - .1, T11.fr + .2, t)), tut = easeInOut(inv(T11.fr + .3, T11.em, t)), hr = t < T11.em ? 0 : 1 + Math.min(3, Math.floor((t - T11.em) / .16)), cam = CKS(t, [[ls(11), { x: 520, y: 980, z: 1.05 }], [T11.fr, { x: 620, y: 930, z: 1.2 }, ease], [T11.em, { x: 620, y: 930, z: 1.12 }, ease], [T11.bi, { x: 640, y: 930, z: 1.24 }, ease]]); dapurB(ctx, t, cam);
  const fx = 830, fy = 1500, b = [lerp(470, fx, k), lerp(1150, fy - 388, k)], x = 340; freezerB(ctx, fx, fy, 1.05, 1 - tut, c => { if (k >= 1) karungB(c, 0, -374, .78); }, t); if (k < 1) karungB(ctx, b[0], b[1], .82);
  tokoh(ctx, t, IBU, x, EM(t, [[ls(11), 'netral', { look: [.7, .2] }], [T11.em, 'bangga']], 29), tut > 0 ? { R: armTo(x, 1, 640, 900, 1), L: idleArms(t).L } : { R: armTo(x, 1, b[0] - 80, b[1] - 100, 1), L: armTo(x, 1, Math.min(b[0] - 120, 560), b[1] - 60, 1) }); if (k < 1) handDot(ctx, b[0] - 80, b[1] - 100, 19);
  if (hr) hitungan(ctx, hr + ' HARI', 1, '#8fdcff', t < T11.em + .64 ? Math.max(0, 1 - ((t - T11.em) % .16) * 10) : 0, { y: 280 }); else tag(ctx, 'FREEZER', win(t, T11.fr - .05, T11.em), '#8fdcff', 540, 280, 150);
});
SH(T11.bi - .06, T11.b2 - .06, { tr: 'portal', zoomOut: 1.4 }, (ctx, lt, t) => {
  const bk = easeInOut(inv(T11.bi, T11.te + .4, t)), cam = CKS(t, [[T11.bi - .1, { x: 540, y: 930, z: 1.0 }], [T11.mt, { x: 550, y: 940, z: 1.08 }, ease], [T11.b2, { x: 550, y: 940, z: 1.13 }, ease]]); applyCam(ctx, cam, 1); mikroB(ctx, t, '#e6f6ff', '#6fb4e0'); butirB(ctx, 540, 950, 1.5, { t, potong: 1, isi: 'telur', beku: bk, rot: Math.sin(t * 40) * .006 * (1 - bk) });
  for (let i = 0; i < 14; i++) { const p = (t * .5 + i / 14) % 1; drawSnowB(ctx, 60 + (i * 173) % 1000, -50 + p * 1900, 20 + (i % 3) * 9); } const k = backOut(inv(T11.mt - .04, T11.mt + .14, t)); if (k > 0) drawX(ctx, 540 + 66 * 1.5, 950 + 24 * 1.5, 86 * k); tag(ctx, 'TELURNYA MATI', win(t, T11.mt - .05, T11.b2 + .1), '#fff', 540, 290, 124);
});
SH(T11.b2 - .06, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const hit = T11.ra, k = easeIn(inv(T11.di - .1, hit, t)), cam = shCam(CKS(t, [[T11.b2 - .1, { x: 540, y: 900, z: 1.1 }], [hit, { x: 550, y: 880, z: 1.25 }, ease], [ls(12), { x: 550, y: 890, z: 1.34 }, ease]]), hitShake(t, [hit], 10)); dapurB(ctx, t, cam); const x = 260, h = [TX - 150 + 190 * (1 - k) * .9, TT - 60 - 150 * (1 - k)];
  tokoh(ctx, t, IBU, x, EM(t, [[T11.b2 - .1, 'netral', { look: [.8, -.2] }], [hit + .05, 'lega']], 31), { R: armTo(x, 1, h[0], h[1], -1), L: armTo(x, 1, x - 100, 1190, 1) }); mejaB(ctx); drawToplesB(ctx, TX, TY, 1, { t, buka: (1 - k) * .9 }); handDot(ctx, h[0], h[1], 19); bintangPukul(ctx, TX, TT - 20, inv(hit, hit + .35, t), 220); const q = backOut(inv(hit, hit + .16, t)); if (q > 0) scr(ctx, c => drawCheck(c, 540, 330, 120 * q));
});

// ===== 12 Bulan depannya, freezer-nya penuh es krim Rani, jadi berasnya langsung masuk toples. Sebulan lewat, (loop) =====
const T12 = { fr: wt(12, 'freezernya'), pe: wt(12, 'penuh'), es: wt(12, 'es'), ra: wt(12, 'rani'), ja: wt(12, 'jadi'), la: wt(12, 'langsung'), ma: wt(12, 'masuk'), to: wt(12, 'toples'), se: wt(12, 'sebulan'), le: wt(12, 'lewat') };
SH(ls(12), T12.ja - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const bk = easeOut(inv(T12.fr - .1, T12.pe, t)), cam = shCam(CKS(t, [[ls(12), { x: 540, y: 980, z: 1.0 }], [T12.pe, { x: 600, y: 900, z: 1.2 }, ease], [T12.ra, { x: 640, y: 930, z: 1.08 }, ease], [T12.ja, { x: 640, y: 930, z: 1.14 }, ease]]), hitShake(t, [T12.pe], 12)), fx = 660, fy = 1500, cols = ['#ff8fa3', '#ffd23a', '#8fdcd0', '#c9a0f0', '#ff8a5a']; dapurB(ctx, t, cam);
  freezerB(ctx, fx, fy, 1.05, bk, c => { for (let i = 0; i < 15; i++) esKrimB(c, -118 + (i % 5) * 58, -384 - Math.floor(i / 5) * 122, .74, cols[(i * 3) % 5], (i + Math.floor(i / 5)) % 2); }, t); for (let i = 0; i < 4; i++) { const q = inv(T12.pe + i * .08, T12.pe + .7 + i * .08, t); if (q > 0 && q < 1) { ctx.save(); ctx.translate(fx - 60 + i * 40 - 220 * q * (i % 2 ? 1 : -.6), 900 + 700 * q * q - 160 * q); ctx.rotate(q * 6); esKrimB(ctx, 0, 0, .95, cols[i], i % 2); ctx.restore(); } }
  const x = 250; karungB(ctx, 100, 1502, .74); tokoh(ctx, t, BUDI, x, EM(t, [[ls(12), 'lega', { look: [.8, -.2] }], [T12.pe, 'kaget', { look: [.8, -.3] }]], 33), { R: armTo(x, 1, 400, 980, 1), L: armTo(x, 1, x - 96, 1265, 1) });
  const rk = easeOut(inv(T12.es, T12.ra, t)), rx = lerp(1350, 1010, rk); tokoh(ctx, t, RANI, rx, EM(t, [[ls(12), 'bangga']], 34), { L: armTo(rx, 1, rx - 118, 1120, -1), R: armTo(rx, 1, rx + 96, 1265, 1) }); esKrimB(ctx, rx - 118, 1090, 1.0, '#ff8fa3', 1); handDot(ctx, rx - 118, 1118, 19); tag(ctx, 'PENUH!', win(t, T12.pe, T12.ja + .1), '#8fdcff', 540, 270, 170);
});
SH(T12.ja - .06, T12.se - .04, { tr: 'whip' }, (ctx, lt, t) => {
  const p = inv(T12.ja, T12.ma + .1, t), isi = .78 * easeInOut(inv(T12.ja + .15, T12.ma + .2, t)), tu = easeIn(inv(T12.ma + .15, T12.to + .1, t)), cam = shCam(CKS(t, [[T12.ja - .1, { x: 520, y: 900, z: 1.08 }], [T12.ma, { x: 515, y: 910, z: 1.14 }, ease], [T12.se, { x: 510, y: 930, z: 1.24 }, ease]]), hitShake(t, [T12.to + .1], 10)); dapurB(ctx, t, cam); const x = 215;
  tokoh(ctx, t, BUDI, x, EM(t, [[T12.ja - .1, 'datar', { look: [.7, 0] }], [T12.la, 'lega']], 35), tu > 0 ? { R: armTo(x, 1, TX - 160, TT - 50, -1), L: idleArms(t).L } : { R: armTo(x, 1, 400, 660, -1), L: armTo(x, 1, 300, 700, -1) }); mejaB(ctx); drawToplesB(ctx, TX, TY, 1, { t, isi: Math.max(.02, isi), buka: (1 - tu) * .95 });
  if (tu <= 0) { karungB(ctx, 330, 640, .8, { rot: lerp(.5, 1.9, clamp(p * 3)), buka: true }); berasCurah(ctx, 575, 590, TX, TY - 30 - TP.h * isi, t, inv(T12.ja + .1, T12.ja + .3, t) * (1 - inv(T12.ma, T12.ma + .15, t)), 40); } tag(ctx, 'LANGSUNG TOPLES', win(t, T12.la, T12.se + .1), '#ffd23a', 540, 1630, 94, .02);
});
SH(T12.se - .04, ENDT, { tr: 'whip' }, (ctx, lt, t) => { hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t); tag(ctx, 'SEBULAN LEWAT', win(t, T12.se, ENDT - .25), '#ff5a3c', 540, 270, 124); });

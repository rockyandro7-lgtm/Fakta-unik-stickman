// ---------- Mitos Rumahan: "Air rebusan mi instan ada lilinnya?" (~66 dtk, tanpa CTA) ----------
// Bentuk cerita ke-30 "bukti yang dibikin sendiri": uji dua gelas (air rebusan Budi vs lilin asli Rani). Jawaban: mi digoreng dulu; yang mengilap itu minyak + tepung.
// Dapur malam (baris 0-4, 12) dan pagi (5+). Loop: shot terakhir = hook dengan waktu negatif (Budi menjepit mi dari panci 1), frame terakhir = frame 0.
setTokoh(MIL.ft, 600);
const BX = MIL.budi, RX = MIL.rani, IX = MIL.ibu, GB = MIL.gB, GR = MIL.gR, TOP = MIL.top;
const RIMY = MIL.pot[0][1] - 190 * MIL.potS;             // bibir panci
// ===== dapur. o: { malam, jam, back, fB, armsB, bx, bflip, bExtra, fR..., fI..., meja(ctx) (benda di meja), front(ctx) }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, o.malam ? { jam: o.jam == null ? 8.2 : o.jam, wallTop: '#f9d58a', wallBot: '#f2b95e' } : { jam: o.jam == null ? 6.5 : o.jam });
  if (o.malam) jendelaMalam(ctx, t);
  if (o.back) o.back(ctx);
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, o.iflip || 1, o.iExtra || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, o.rflip || -1, o.rExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, o.bflip || 1, o.bExtra || {});
  dapurMeja(ctx);
  if (o.meja) o.meja(ctx);
  if (o.front) o.front(ctx);
}
const kompor3 = (ctx, t, o = {}) => MIL.pot.forEach((p, i) => { drawStove(ctx, p[0], TOP, MIL.stoveS, { t: t + i * 2, fire: .8 }); drawPanciMi(ctx, p[0], p[1], MIL.potS, Object.assign({ t: t + i, num: i + 1, keruh: [1, .62, .3][i], oil: [1, .55, .25][i], boil: .6, steam: .5 }, (o.p || [])[i] || {})); });

// ===== 0 HOOK: Mi instan Budi direbus tiga kali, biar lilinnya hilang. =====
const H0 = { di: wt(0, 'direbus'), ti: wt(0, 'tiga'), ka: wt(0, 'kali'), bi: wt(0, 'biar'), li: wt(0, 'lilinnya'), hi: wt(0, 'hilang') };
// titik jepit mi di dunia: turun ke panci = DN, terangkat = UP
const UP = 892, DN = 1085;
const pinch = lt => kf(lt, [[-9, [250, DN]], [-.75, [250, DN]], [-.15, [250, UP]], [.35, [258, UP], x => x], [H0.di - .15, [540, UP]], [H0.di + .12, [540, DN], easeIn], [H0.ti + .02, [540, DN]], [H0.ti + .22, [560, UP + 40], easeOut], [H0.ka + .12, [820, UP + 40]], [H0.ka + .36, [830, DN], easeIn], [H0.bi - .12, [830, DN]], [H0.bi + .28, [830, UP], easeOut], [99, [830, UP]]]);
const splash = (c, x, k) => { if (k <= 0 || k >= 1) return; for (let i = 0; i < 7; i++) { const a = -2.6 + i * .35; sweat(c, x + Math.cos(a) * (40 + 130 * k), RIMY - 10 + Math.sin(a) * 150 * Math.sin(k * Math.PI), 18, 1 - k); } };
function hookScene(ctx, lt, t) {
  const te = lt + 100, [px, py] = pinch(lt), bx = px - 228, hx = px - 84, hy = py - 30;
  const cam = CKS(lt, [[-2.4, { x: 270, y: 1040, z: 1.42 }], [0, { x: 255, y: 1030, z: 1.5 }, ease], [H0.di, { x: 420, y: 1035, z: 1.42 }, ease], [H0.ka + .3, { x: 620, y: 1035, z: 1.36 }, ease], [ls(1), { x: 690, y: 1020, z: 1.46 }, ease]], 1.5);
  const fB = EM(lt, [[-9, 'curiga', { look: [.7, .6] }], [-.7, 'licik', { look: [.8, .1] }], [H0.di, 'ngeden', { look: [.7, .5] }], [H0.bi + .1, 'bangga']], 1);
  const mv = Math.abs(Math.sin(px * .028)) * .02, dr = lt > H0.bi ? 1 : lt > -.2 && lt < H0.di ? 1 : .6;
  const inP = [1 - inv(-.6, -.3, lt), inv(H0.di, H0.di + .1, lt) * (1 - inv(H0.ti + .05, H0.ti + .2, lt)), inv(H0.ka + .25, H0.ka + .35, lt) * (1 - inv(H0.bi, H0.bi + .15, lt))];
  dapur(ctx, te, cam, { malam: true, fB, bx, bExtra: { bob: mv, lean: .03 }, armsB: { R: armTo(bx, 1, hx, hy, -1), L: armTo(bx, 1, bx - 110, 1190 + 20 * Math.sin(px * .02), 1) },
    meja: c => kompor3(c, te, { p: inP.map(m => ({ mi: m, boil: .6 + .4 * m })) }),
    front: c => {
      if (py < DN - 2) { c.save(); c.beginPath(); c.rect(px - 400, py - 60, 800, RIMY + 6 - py + 60); c.clip(); drawUntai(c, px, py, 1, { t: te, len: 215, w: 130, n: 13, curl: .55, gloss: 1, drip: dr, sway: 10 }); c.restore(); }
      drawSumpit(c, hx, hy, px, py); handDot(c, hx, hy, 18);
      splash(c, 540, inv(H0.di + .02, H0.di + .45, lt)); splash(c, 830, inv(H0.ka + .28, H0.ka + .7, lt));
      gelembung(c, 590, 740, 118, win(lt, H0.li - .08, ls(1) + .2, .2), [610, 890], g => { drawLilinUltah(g, 590, 820, 1, { h: 150, flame: 1, t: te }); const k = inv(H0.hi, H0.hi + .15, lt); if (k > 0) { line(g, 520, 675, lerp(520, 660, k), lerp(675, 810, k), 26); line(g, 520, 675, lerp(520, 660, k), lerp(675, 810, k), 15, '#e5262a'); } });
    } });
  // penghitung rebusan
  const n = lt < H0.di ? 1 : lt < H0.ka + .25 ? 2 : 3, t0 = [-9, H0.di, H0.ka + .25][n - 1];
  if (lt > -.35) tag(ctx, 'REBUS ' + n + 'X', n === 1 ? 1 : inv(t0, t0 + .15, lt), n === 3 ? '#ff7a4d' : '#fff', 540, 270, 130);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Soalnya air rebusannya keruh, kuning, mengilap. "Tuh, lilinnya!" =====
const T1 = { ai: wt(1, 'air'), ke: wt(1, 'keruh'), ku: wt(1, 'kuning'), me: wt(1, 'mengilap'), tu: wt(1, 'tuh'), li: wt(1, 'lilinnya') };
const P1 = MIL.pot[0];
SH(ls(1), T1.tu - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 270, y: 1090, z: 2.3 }], [T1.ke, { x: 255, y: 1120, z: 3.1 }, ease], [T1.tu, { x: 255, y: 1125, z: 3.5 }, ease]], 1.5);
  const k = inv(T1.ai, T1.ke + .3, t), y = inv(T1.ku - .1, T1.ku + .4, t);
  dapur(ctx, t, cam, { malam: true, bx: 420, bflip: -1, fB: EM(t, [[ls(1), 'curiga', { look: [.7, .9] }], [T1.ku, 'kaget', { look: [.7, .9] }]], 2), armsB: { R: armTo(420, -1, 300, 1075, 1), L: armTo(420, -1, 520, 1260, 1) }, bExtra: { headTilt: .1, lean: -.1 },
    meja: c => kompor3(c, t, { p: [{ num: 1, boil: .25, steam: .25, keruh: .35 + .25 * k + .4 * y, oil: inv(T1.me - .25, T1.me + .15, t) * .6 + .4 }] }),
    front: c => { handDot(c, 300, 1075, 16); line(c, 300, 1075, 278, 1100, 11); for (const [dx, dy, d] of [[-60, 4, 0], [20, 12, .12], [66, -4, .24], [-14, -8, .36]]) glint(c, P1[0] + dx, RIMY + dy, 30, t, T1.me + d, .5); } });
  tag(ctx, 'KERUH', win(t, T1.ke - .05, T1.ku), '#fff', 540, 300, 130); tag(ctx, 'KUNING', win(t, T1.ku - .05, T1.me), '#ffe07a', 540, 300, 130, .04); tag(ctx, 'MENGILAP', win(t, T1.me - .05, T1.tu + .2), '#ffd23a', 540, 300, 130);
});
SH(T1.tu - .08, ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T1.tu - .1, { x: 330, y: 1010, z: 1.75 }], [ls(2), { x: 350, y: 1005, z: 1.9 }, ease]]);
  const pu = Math.abs(Math.sin((t - T1.tu) * 8)) * 18, h = [250, 1040 - pu * .4];
  dapur(ctx, t, cam, { malam: true, bx: 420, bflip: -1, fB: EM(t, [[T1.tu - .1, 'sadar', { look: [.5, .5] }], [T1.li, 'kaget', { look: [0, 0] }]], 3), armsB: { R: armTo(420, -1, h[0] + 60, h[1] - 30, 1), L: armTo(420, -1, 560, 920 - pu, -1) }, bExtra: { headTilt: -.05 },
    rx: 800, fR: EM(t, [[T1.tu - .1, 'datar', { look: [.7, .1] }]], 4), armsR: idleArms(t),
    meja: c => kompor3(c, t, { p: [{ boil: .25, steam: .3 }] }), front: c => { handDot(c, h[0] + 60, h[1] - 30, 17); line(c, h[0] + 60, h[1] - 30, h[0] + 34, h[1] + 12, 12); } });
  tag(ctx, 'LILINNYA!', win(t, T1.li - .05, ls(2) + .2), '#ff9ac4', 540, 300, 136);
});

// ===== 2 Rani nyicip mi-nya. Lembek, hambar, kayak makan benang. =====
const T2 = { ny: wt(2, 'nyicip'), le: wt(2, 'lembek'), ha: wt(2, 'hambar'), ka: wt(2, 'kayak'), be: wt(2, 'benang') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 720, y: 1020, z: 1.6 }], [T2.le, { x: 735, y: 1005, z: 1.85 }, ease], [T2.ka, { x: 730, y: 1005, z: 1.9 }, ease], [ls(3), { x: 725, y: 1005, z: 1.95 }, ease]]);
  const lift = easeOut(inv(ls(2) + .1, T2.ny + .3, t)), px = lerp(680, 738, lift), py = lerp(1200, 978, lift), hx = px + 60, hy = py + 36;
  dapur(ctx, t, cam, { malam: true, rx: 830, fR: EM(t, [[ls(2), 'netral', { look: [.7, .4] }], [T2.le - .1, 'meringis'], [T2.ha, 'curiga', { look: [.6, .5] }], [T2.be, 'sadar', { look: [.5, .5] }]], 5),
    armsR: { R: armTo(830, -1, hx, hy, 1), L: armTo(830, -1, 900, 1290, 1) }, rExtra: { headTilt: .06 },
    meja: c => { drawMangkokM(c, 680, TOP, 1.05, { t, steam: .5 }); },
    front: c => { c.save(); c.beginPath(); c.rect(px - 300, py - 60, 600, 1215 - py + 60); c.clip(); drawUntai(c, px, py, 1, { t, len: 235, w: 62, n: 8, curl: .02, sway: 16, col: '#f4e2a6' }); c.restore(); drawSumpit(c, hx, hy, px, py); handDot(c, hx, hy, 18); } });
  sisipan(ctx, 250, 720, 330, 360, win(t, T2.ka - .1, ls(3) + .2, .2), c => { c.fillStyle = '#ffe9c9'; c.fillRect(-200, -200, 400, 400); drawBenang(c, -20, -10, 1.15, -.15 + Math.sin(t * 5) * .05); }, { rot: -.05 });
  tag(ctx, 'LEMBEK', win(t, T2.le - .05, T2.ha), '#fff', 540, 280, 130); tag(ctx, 'HAMBAR', win(t, T2.ha - .05, T2.ka), '#cfd8e6', 540, 280, 130, .04); tag(ctx, 'KAYAK BENANG', win(t, T2.ka - .05, ls(3) + .2), '#ffd23a', 540, 280, 112);
});

// ===== 3 Budi nggak peduli. Air rebusannya dia tuang ke gelas, dikasih sumbu, mau dibikin lilin beneran. =====
const T3 = { pe: wt(3, 'peduli'), ai: wt(3, 'air'), tu: wt(3, 'tuang'), ge: wt(3, 'gelas'), di: wt(3, 'dikasih'), su: wt(3, 'sumbu'), ma: wt(3, 'mau'), li: wt(3, 'lilin'), be: wt(3, 'beneran') };
SH(ls(3), T3.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 400, y: 1020, z: 1.5 }], [T3.tu, { x: 400, y: 1050, z: 1.65 }, ease], [T3.di, { x: 410, y: 1080, z: 1.8 }, ease]]);
  const up = easeInOut(inv(T3.ai - .1, T3.tu, t)), tip = up * .55, fl = inv(T3.tu + .05, T3.di + .1, t), pot = [lerp(250, 278, up), lerp(1256, 1010, up)];
  const lip = [pot[0] + 108 * Math.cos(tip) + 5, pot[1] - 110 + 108 * Math.sin(tip) + 22];
  dapur(ctx, t, cam, { malam: true, bx: 260, fB: EM(t, [[ls(3), 'datar', { look: [.8, 0] }], [T3.ai, 'licik', { look: [.8, .6] }]], 6),
    armsB: { R: armTo(260, 1, lerp(360, 372, up), lerp(1180, 985, up), -1), L: armTo(260, 1, lerp(150, 172, up), lerp(1180, 900, up), 1) },
    rx: 780, fR: EM(t, [[ls(3), 'curiga', { look: [.8, .2] }]], 7), armsR: idleArms(t),
    meja: c => { drawStove(c, 250, TOP, MIL.stoveS, { t, fire: 0 }); drawGelasL(c, GB[0], GB[1], 1, { t, fill: .85 * fl, isi: 'mi', oil: fl, slosh: .5 * fl * (1 - inv(T3.di - .1, T3.di, t)) });
      if (up > .5 && t > T3.tu) aliranL(c, lip, [GB[0], GB[1] - 14 - 150 * fl], 20, MIP.keruh, t, inv(T3.tu, T3.tu + .15, t));
      c.save(); c.translate(pot[0], pot[1] - 57); c.rotate(tip); c.translate(0, 57); drawPanciMi(c, 0, 0, MIL.potS, { t, num: 1, keruh: 1, oil: 1, boil: 0, steam: .2 }); c.restore(); },
    front: c => { handDot(c, lerp(360, 372, up), lerp(1180, 985, up), 17); handDot(c, lerp(150, 172, up), lerp(1180, 900, up), 17); } });
  tag(ctx, 'AIR REBUSAN', win(t, T3.ai - .05, T3.di), '#ffe07a', 540, 280, 110);
});
SH(T3.di - .06, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T3.di - .1, { x: 430, y: 1090, z: 1.9 }], [T3.ma, { x: 420, y: 1060, z: 1.75 }, ease], [ls(4), { x: 400, y: 1040, z: 1.7 }, ease]]);
  const d = easeOut(inv(T3.di, T3.su + .1, t)), hy = lerp(960, 1075, d), lead = t > T3.ma;
  dapur(ctx, t, cam, { malam: true, bx: 270, fB: EM(t, [[T3.di - .1, 'ngeden', { look: [.8, .7] }], [T3.ma, 'licik', { look: [.8, .4] }], [T3.be, 'bangga']], 8),
    armsB: { R: armTo(270, 1, lead ? 400 : GB[0] - 10, lead ? 1180 : hy, -1), L: lead ? armTo(270, 1, 190, 880 - 20 * Math.abs(Math.sin(t * 8)), 1) : idleArms(t).L },
    rx: 800, fR: EM(t, [[T3.di - .1, 'curiga', { look: [.8, .3] }], [T3.li, 'sombong', { look: [.8, .3] }]], 9), armsR: idleArms(t),
    meja: c => { drawGelasL(c, GB[0], GB[1], 1, { t, fill: .85, isi: 'mi', oil: 1, wick: d }); if (!lead) line(c, GB[0], hy, GB[0], hy + 60, 6, MIP.sumbu); },
    front: c => { if (!lead) handDot(c, GB[0] - 10, hy, 17); gelembung(c, 590, 800, 130, win(t, T3.li - .15, ls(4) + .2, .2), [380, 920], g => { drawGelasL(g, 590, 910, .8, { t, fill: .8, isi: 'mi', wick: 1, flame: 1 }); }); } });
  tag(ctx, 'DIKASIH SUMBU', win(t, T3.di, T3.ma), '#fff', 540, 280, 106); tag(ctx, 'LILIN BENERAN?', win(t, T3.li - .05, ls(4) + .2), '#ff9ac4', 540, 280, 100, .04);
});

// ===== 4 Rani ikut-ikutan. Dia lelehin lilin ulang tahun di gelas sebelahnya. =====
const T4 = { ik: wt(4, 'ikutikutan'), le: wt(4, 'lelehin'), li: wt(4, 'lilin'), di: wt(4, 'di'), ge: wt(4, 'gelas'), se: wt(4, 'sebelahnya') };
SH(ls(4), ls(5), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 780, y: 1020, z: 1.45 }], [T4.le, { x: 830, y: 1070, z: 1.75 }, ease], [T4.di, { x: 790, y: 1060, z: 1.65 }, ease], [T4.se, { x: 780, y: 1060, z: 1.5 }, ease], [ls(5), { x: 665, y: 1050, z: 1.24 }, ease]]);
  const melt = easeInOut(inv(T4.le, T4.di - .1, t)), pour = easeInOut(inv(T4.di - .25, T4.ge, t)), back = easeInOut(inv(T4.se + .35, ls(5), t)), fl = inv(T4.ge - .05, T4.se + .4, t), up = pour * (1 - back);
  const pan = [lerp(820, 800, up), lerp(1256, 1075, up)], tip = -.6 * up, hnd = [pan[0] + 170 * Math.cos(tip) + 70 * Math.sin(tip), pan[1] - 62 * Math.cos(tip) + 170 * Math.sin(tip)];
  dapur(ctx, t, cam, { malam: true, rx: 1030, fR: EM(t, [[ls(4), 'licik', { look: [.7, .4] }], [T4.ge, 'sombong', { look: [.8, .4] }]], 10),
    armsR: { R: armTo(1030, -1, hnd[0], hnd[1], 1), L: t < T4.le ? armTo(1030, -1, 1110, 920, -1) : idleArms(t).L },
    bx: 270, fB: EM(t, [[ls(4), 'bangga', { look: [.5, 0] }], [T4.ge, 'curiga', { look: [.9, .3] }]], 11), armsB: idleArms(t),
    meja: c => { drawStove(c, 820, TOP, MIL.stoveS, { t, fire: t < T4.di ? .8 : 0 }); drawGelasL(c, GB[0], GB[1], 1, { t, fill: .85, isi: 'mi', oil: 1, wick: 1 }); drawGelasL(c, GR[0], GR[1], 1, { t, fill: .85 * fl, isi: 'lilin', wick: inv(T4.se, T4.se + .3, t) });
      if (pour > .8 && fl > 0 && fl < 1) aliranL(c, [pan[0] - 84, pan[1] - 36], [GR[0], GR[1] - 14 - 150 * fl], 18, MIP.lilinCair, t, inv(T4.ge - .05, T4.ge + .08, t));
      drawPanciKecil(c, pan[0], pan[1], .9, { tip, isi: melt < 1 ? .001 + melt : 0 }); },
    front: c => handDot(c, hnd[0], hnd[1], 17) });
  tag(ctx, 'LILIN ASLI', win(t, T4.li - .05, T4.ge), '#ff9ac4', 540, 280, 124);
  const k = win(t, T4.se, ls(5) + .2, .15); if (k > 0) { const a = toScreen(cam, GB[0], 1385), b = toScreen(cam, GR[0], 1385); scr(ctx, c => { popText(c, 'BUDI', a[0], 1500, 64, k, '#7cf0a0', INK, 0); popText(c, 'RANI', b[0], 1500, 64, k, '#ffb45e', INK, 0); }); }
});

// ===== 5 Besok paginya, lilin Rani udah beku, keras, dan begitu disulut, nyala. =====
const T5 = { be: ls(5), li: wt(5, 'lilin'), bk: wt(5, 'beku'), ke: wt(5, 'keras'), di: wt(5, 'disulut'), ny: wt(5, 'nyala') };
SH(ls(5), T5.di - .5, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 570, y: 1050, z: 1.4 }], [T5.li, { x: 700, y: 1030, z: 1.65 }, ease], [T5.di - .5, { x: 720, y: 1030, z: 1.8 }, ease]]);
  const up = easeInOut(inv(T5.li, T5.bk - .1, t)), rot = Math.PI * easeInOut(inv(T5.li + .35, T5.bk + .15, t)), kn = t > T5.ke - .05 ? Math.max(0, Math.sin((t - T5.ke) * 17)) : 0;
  const g = [lerp(GR[0], 660, up), lerp(GR[1], 1150, up)], hR = [g[0] + 62, g[1] - 115];
  dapur(ctx, t, cam, { rx: 850, fR: EM(t, [[ls(5), 'netral', { look: [.8, .5] }], [T5.bk - .1, 'takjub', { look: [.7, .1] }], [T5.ke, 'bangga']], 12),
    armsR: { R: armTo(850, -1, lerp(800, hR[0], up), lerp(1280, hR[1], up), 1), L: t > T5.ke - .2 ? armTo(850, -1, 720 + 18 * kn, 930, -1) : idleArms(t).L },
    bx: 270, fB: EM(t, [[ls(5), 'netral', { look: [.8, .3] }], [T5.bk, 'curiga', { look: [.9, .1] }]], 13), armsB: idleArms(t),
    meja: c => { drawGelasL(c, GB[0], GB[1], 1, { t, fill: .85, isi: 'mi', oil: 1, wick: 1 }); drawGelasL(c, g[0], g[1], 1, { t, fill: .85, isi: 'lilin', beku: 1, wick: 1, rot: up > 0 ? rot : 0 }); },
    front: c => { handDot(c, lerp(800, hR[0], up), lerp(1280, hR[1], up), 17); if (t > T5.ke - .2) handDot(c, 720 + 18 * kn, 930, 17); } });
  tag(ctx, 'BESOK PAGI', win(t, ls(5), T5.li + .2), '#fff', 540, 280, 112); tag(ctx, 'BEKU', win(t, T5.bk - .05, T5.ke), '#9fe0ff', 540, 280, 136); tag(ctx, 'KERAS', win(t, T5.ke - .05, T5.di), '#ff9ac4', 540, 280, 136, .04);
  sfxS(ctx, 'TOK TOK', 800, 560, 84, win(t, T5.ke + .05, T5.di - .4), '#fff', .1);
});
SH(T5.di - .5, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.di - .5, { x: 710, y: 1080, z: 1.75 }], [ls(6), { x: 705, y: 1060, z: 1.95 }, ease]]);
  const m = easeInOut(inv(T5.di - .3, T5.di + .2, t)), away = easeOut(inv(T5.ny, T5.ny + .4, t)), h = [lerp(lerp(860, 770, m), 850, away), lerp(lerp(1060, 1050, m), 1010, away)];
  const wickTop = GR[1] - 14 - 170 * .85 - 62;
  dapur(ctx, t, cam, { rx: 900, fR: EM(t, [[T5.di - .5, 'netral', { look: [.8, .5] }], [T5.ny, 'bangga']], 14), armsR: { R: armTo(900, -1, h[0], h[1], 1), L: idleArms(t).L },
    meja: c => { drawGelasL(c, GB[0], GB[1], 1, { t, fill: .85, isi: 'mi', oil: 1, wick: 1 }); drawGelasL(c, GR[0], GR[1], 1, { t, fill: .85, isi: 'lilin', beku: 1, wick: 1, flame: backOut(inv(T5.di + .25, T5.ny + .1, t)) }); },
    front: c => { drawKorek(c, h[0], h[1], .9, { rot: -.75 + .5 * away, flame: 1 - away, t }); handDot(c, h[0], h[1], 17); if (t > T5.ny) innerGlow(c, GR[0], wickTop - 30, 70, .8 * inv(T5.ny, T5.ny + .2, t), t, '255,200,90'); } });
  tag(ctx, 'NYALA!', win(t, T5.ny - .05, ls(6) + .2), '#ffd23a', 540, 290, 150);
});

// ===== 6 Punya Budi? Masih cair. Disulut sepuluh kali, cuma bunyi: cesss. =====
const T6 = { bu: wt(6, 'budi'), ma: wt(6, 'masih'), ca: wt(6, 'cair'), di: wt(6, 'disulut'), se: wt(6, 'sepuluh'), ka: wt(6, 'kali'), cu: wt(6, 'cuma'), bn: wt(6, 'bunyi'), ce: wt(6, 'cesss') };
SH(ls(6), T6.di - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 400, y: 1040, z: 1.6 }], [T6.ca, { x: 420, y: 1060, z: 1.8 }, ease], [T6.di, { x: 425, y: 1060, z: 1.85 }, ease]]);
  const up = easeInOut(inv(T6.bu, T6.ma, t)), sl = win(t, T6.ma, T6.di + 1, .2), g = [lerp(GB[0], 440, up), lerp(GB[1], 1170, up)], rot = Math.sin(t * 9) * .14 * sl;
  dapur(ctx, t, cam, { bx: 260, fB: EM(t, [[ls(6), 'bangga', { look: [.7, .5] }], [T6.ma, 'sadar', { look: [.8, .3] }]], 15), armsB: { R: armTo(260, 1, lerp(370, g[0] - 66, up), lerp(1290, g[1] - 110, up), -1), L: idleArms(t).L },
    rx: 830, fR: EM(t, [[ls(6), 'sombong', { look: [.8, .2] }]], 16), armsR: idleArms(t),
    meja: c => { drawGelasL(c, GR[0], GR[1], 1, { t, fill: .8, isi: 'lilin', beku: 1, wick: 1, flame: 1 }); drawGelasL(c, g[0], g[1], 1, { t, fill: .85, isi: 'mi', oil: 1, wick: 1, slosh: sl, rot: rot || .0001 }); },
    front: c => handDot(c, lerp(370, g[0] - 66, up), lerp(1290, g[1] - 110, up), 17) });
  tag(ctx, 'MASIH CAIR', win(t, T6.ma, T6.di + .1), '#9fd3ff', 540, 290, 128); sfxS(ctx, 'BLUB BLUB', 760, 700, 76, win(t, T6.ca, T6.di), '#ffe07a', .1);
});
SH(T6.di - .08, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T6.di - .1, { x: 440, y: 1060, z: 1.75 }], [T6.cu, { x: 445, y: 1060, z: 1.85 }, ease], [T6.ce, { x: 400, y: 1085, z: 2.05 }, ease], [ls(7), { x: 400, y: 1080, z: 2.0 }, ease]]);
  const q = inv(T6.di, T6.cu + .1, t), n = t > T6.ce - .2 ? 10 : Math.min(9, Math.floor(q * 9.99)), fr = (q * 9.99) % 1, last = t > T6.cu + .1;
  const dip = last ? easeInOut(inv(T6.bn, T6.ce - .02, t)) : Math.sin(fr * Math.PI), h = [lerp(350, 385, dip), lerp(1010, 1085, dip)], lit = last ? 1 - inv(T6.ce - .04, T6.ce + .06, t) : fr < .5 ? 1 : 0;
  dapur(ctx, t, cam, { bx: 250, fB: EM(t, [[T6.di - .1, 'ngeden', { look: [.8, .6] }], [T6.cu, 'cemas', { look: [.8, .6] }], [T6.ce + .05, 'datar', { look: [.2, .2] }]], 17), armsB: { R: armTo(250, 1, h[0], h[1], -1), L: idleArms(t).L },
    rx: 830, fR: EM(t, [[T6.di - .1, 'datar', { look: [.8, .4] }], [T6.ce + .1, 'bangga']], 18), armsR: idleArms(t),
    meja: c => { drawGelasL(c, GR[0], GR[1], 1, { t, fill: .78, isi: 'lilin', beku: 1, wick: 1, flame: 1 }); drawGelasL(c, GB[0], GB[1], 1, { t, fill: .85, isi: 'mi', oil: 1, wick: 1, smoke: last ? inv(T6.ce - .03, T6.ce + .1, t) : fr > .5 ? .8 : 0 });
      const r = rng(4); for (let i = 0; i < n; i++) drawKorek(c, 300 + r() * 70 + (i % 5) * 8, TOP + 4 - Math.floor(i / 4) * 9, .55, { rot: 1.35 + r() * .5, burnt: true }); },
    front: c => { drawKorek(c, h[0], h[1], .9, { rot: .72, flame: lit, burnt: lit < .4, t }); handDot(c, h[0], h[1], 17); } });
  if (n > 0) tag(ctx, n + 'X', 1, n === 10 ? '#ff5a3c' : '#fff', 860, 420, 150, .06);
  sfxS(ctx, 'CESSS...', 540, 620, 150, win(t, T6.ce - .02, ls(7) + .2), '#dfe6f2', -.08);
});

// ===== 7 Ibu ketawa: "Itu bukan lilin, Bud. Itu minyak sama tepung." =====
const T7 = { ke: wt(7, 'ketawa'), it: wt(7, 'itu'), li: wt(7, 'lilin'), mi: wt(7, 'minyak'), te: wt(7, 'tepung') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 560, y: 1000, z: 1.4 }], [T7.it, { x: 560, y: 1000, z: 1.55 }, ease], [T7.mi, { x: 565, y: 1030, z: 1.45 }, ease], [ls(8), { x: 570, y: 1030, z: 1.5 }, ease]]);
  const lg = t < T7.it ? Math.abs(Math.sin(t * 14)) * .02 : 0, pt = easeOut(inv(T7.it, T7.li, t)), hold = t > T7.mi - .25, k1 = backOut(inv(T7.mi - .2, T7.mi + .1, t)), k2 = backOut(inv(T7.te - .2, T7.te + .1, t));
  dapur(ctx, t, cam, { ix: 580, iflip: -1, fI: EM(t, [[ls(7), 'bangga'], [T7.it, 'sombong', { look: [.6, .3] }], [T7.mi, 'netral', { look: [0, .1] }]], 19), iExtra: { bob: lg },
    armsI: hold ? { R: armTo(580, -1, 455, 1060, 1), L: armTo(580, -1, 715, 1060, 1) } : t < T7.it ? { R: armTo(580, -1, 520, 1260, 1), L: armTo(580, -1, 640, 1260, 1) } : { R: armTo(580, -1, lerp(520, 500, pt), lerp(1260, 1110, pt), 1), L: idleArms(t).L },
    bx: 230, fB: EM(t, [[ls(7), 'datar', { look: [.8, 0] }], [T7.li, 'kaget', { look: [.8, .1] }]], 20), armsB: idleArms(t), rx: 930, fR: EM(t, [[ls(7), 'bangga'], [T7.it, 'netral', { look: [.8, .1] }]], 21), armsR: idleArms(t),
    meja: c => { drawGelasL(c, 385, TOP, 1, { t, fill: .85, isi: 'mi', oil: 1, wick: 1, smoke: .3 }); drawGelasL(c, 775, TOP, 1, { t, fill: .75, isi: 'lilin', beku: 1, wick: 1, flame: 1 }); },
    front: c => { if (hold) { if (k1 > 0) drawBotolMny(c, 455, 1120, .95 * k1); if (k2 > 0) drawTepung(c, 715, 1120, .95 * k2); handDot(c, 455, 1060, 17); handDot(c, 715, 1060, 17); } else if (t > T7.it) handDot(c, lerp(520, 500, pt), lerp(1260, 1110, pt), 17); } });
  tag(ctx, 'BUKAN LILIN', win(t, T7.li - .3, T7.mi - .2), '#ff9ac4', 540, 280, 120); tag(ctx, 'MINYAK', win(t, T7.mi - .05, ls(8) + .1), '#ffd23a', 310, 300, 96, -.06); tag(ctx, '+ TEPUNG', win(t, T7.te - .05, ls(8) + .1), '#fff', 760, 300, 96, .05);
});

// ===== 8 Jadi begini. Sebelum dibungkus, mi instan itu digoreng dulu sampai kering. Makanya awet dan cepat matang. =====
const T8 = { se: wt(8, 'sebelum'), di: wt(8, 'dibungkus'), mi: wt(8, 'mi'), go: wt(8, 'digoreng'), sa: wt(8, 'sampai'), ke: wt(8, 'kering'), ma: wt(8, 'makanya'), aw: wt(8, 'awet'), ce: wt(8, 'cepat'), mt: wt(8, 'matang') };
SH(ls(8), T8.ma - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 540, y: 860, z: 1.0 }], [T8.mi, { x: 540, y: 930, z: 1.12 }, ease], [T8.sa, { x: 540, y: 1000, z: 1.3 }, ease], [T8.ma, { x: 540, y: 900, z: 1.2 }, ease]]);
  const y = kf(t, [[ls(8), 420], [T8.se, 620, easeOut], [T8.mi + .15, 720], [T8.go - .05, 1150, easeIn], [T8.ke - .25, 1150], [T8.ke + .25, 800, easeOut]]), gor = inv(T8.go, T8.ke, t);
  pabrikBG(ctx, t, cam, { panas: lerp(.35, 1, inv(T8.go - .05, T8.go + .2, t)) });
  drawKeranjang(ctx, 540, y, 1.15); drawBlokMi(ctx, 540, y + 10, 1.15, gor);
  if (y > PBK.lv - 90) { ctx.save(); ctx.globalAlpha = .28; ctx.fillStyle = '#ffce4a'; ctx.fillRect(PBK.x0, PBK.lv, PBK.x1 - PBK.x0, PBK.dasar - PBK.lv); ctx.restore(); const q = rng(2); for (let i = 0; i < 40 * gor + 14; i++) { const p = (q() + t * 1.5) % 1; circle(ctx, 360 + q() * 360, lerp(y + 60, PBK.lv, p), 7 + q() * 13); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); } }
  if (t > T8.ke - .1) for (const [dx, dy, d] of [[-120, -60, 0], [110, -40, .12], [10, 50, .24]]) glint(ctx, 540 + dx, y + dy, 46, t, T8.ke + d, .5);
  const kb = win(t, T8.se, T8.go, .2); if (kb > 0) { ctx.save(); ctx.globalAlpha = kb; drawBungkus(ctx, 860, 640, .7, .12 + Math.sin(t * 4) * .04); ctx.restore(); }
  sfxS(ctx, 'SRENGGG', 540, 560, 130, win(t, T8.go + .1, T8.ke), '#ffd23a', -.06); tag(ctx, 'DIGORENG DULU', win(t, T8.go - .05, T8.ke), '#fff', 540, 290, 110); tag(ctx, 'SAMPAI KERING', win(t, T8.ke - .1, T8.ma + .1), '#ffd23a', 540, 290, 110, .04);
});
SH(T8.ma - .06, ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T8.ma - .1, { x: 540, y: 900, z: 1.1 }], [ls(9), { x: 540, y: 900, z: 1.22 }, ease]]);
  pabrikBG(ctx, t, cam, { panas: .4 }); const wr = easeInOut(inv(T8.ma, T8.aw - .05, t)), op = easeInOut(inv(T8.ce - .12, T8.ce + .12, t));
  ctx.save(); ctx.fillStyle = 'rgba(255,246,220,.82)'; circle(ctx, 540, 900, 410); fillStroke(ctx, '#fff3cf', 12); ctx.restore();
  if (op < 1) { if (wr < 1) drawBlokMi(ctx, 540, 900, 1.5, 1, { rot: -.06 }); if (wr > 0) { ctx.save(); ctx.beginPath(); ctx.rect(540 - 260, 600, 520 * wr, 640); ctx.clip(); drawBungkus(ctx, 540, 900, 1.6, -.06); ctx.restore(); } }
  if (op > 0) { ctx.save(); ctx.globalAlpha = op; circle(ctx, 540, 900, 400); ctx.fillStyle = '#fff3cf'; ctx.fill(); drawMangkokM(ctx, 540, 1070, 2, { t, steam: 1 }); ctx.restore(); }
  tag(ctx, 'AWET', win(t, T8.aw - .05, T8.ce - .05), '#7cf0a0', 540, 290, 150); tag(ctx, 'CEPAT MATANG', win(t, T8.ce - .02, ls(9) + .1), '#ffd23a', 540, 290, 118, .04);
});

// ===== 9 Begitu direbus, sisa minyaknya ngambang, tepungnya larut. Jadilah air yang keruh dan mengilap. =====
const T9 = { di: wt(9, 'direbus'), si: wt(9, 'sisa'), mi: wt(9, 'minyaknya'), ng: wt(9, 'ngambang'), te: wt(9, 'tepungnya'), la: wt(9, 'larut'), ja: wt(9, 'jadilah'), ke: wt(9, 'keruh'), me: wt(9, 'mengilap') };
SH(ls(9), ls(10), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 540, y: 960, z: 1.0 }], [T9.si, { x: 540, y: 1000, z: 1.25 }, ease], [T9.ng, { x: 540, y: 840, z: 1.35 }, ease], [T9.te, { x: 540, y: 1020, z: 1.2 }, ease], [T9.ja, { x: 540, y: 930, z: 1.05 }, ease], [T9.me, { x: 540, y: 830, z: 1.5 }, ease], [ls(10), { x: 540, y: 820, z: 1.6 }, ease]]);
  potongPanciMi(ctx, t, cam, { urai: easeInOut(inv(T9.di - .2, T9.mi, t)), oil: inv(T9.si - .1, T9.ng + .5, t), pati: inv(T9.te - .1, T9.ja, t), keruh: easeInOut(inv(T9.te, T9.ke, t)) });
  for (const [dx, d] of [[-260, 0], [-90, .1], [70, .2], [240, .3], [0, .42]]) glint(ctx, 540 + dx, 728, 62, t, T9.me + d, .5);
  tag(ctx, 'MINYAK NGAMBANG', win(t, T9.mi - .05, T9.te - .05), '#ffd23a', 540, 290, 96); tag(ctx, 'TEPUNG LARUT', win(t, T9.te - .05, T9.ja), '#fff', 540, 290, 110, .04); tag(ctx, 'KERUH', win(t, T9.ke - .05, T9.me - .05), '#fff', 540, 290, 130); tag(ctx, 'MENGILAP', win(t, T9.me - .05, ls(10) + .1), '#ffd23a', 540, 290, 130);
});

// ===== 10 Kayak kuah bakso. Ada minyak ngambang di atasnya, tapi nggak ada yang nuduh baksonya dililin. =====
const T10 = { ku: wt(10, 'kuah'), ba: wt(10, 'bakso'), ad: wt(10, 'ada'), ng: wt(10, 'ngambang'), ta: wt(10, 'tapi'), ad2: wt(10, 'ada', 0, 1), nu: wt(10, 'nuduh'), bk: wt(10, 'baksonya'), li: wt(10, 'dililin') };
const BKP = [560, TOP];
SH(ls(10), T10.ta - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 560, y: 1120, z: 1.5 }], [T10.ad, { x: 560, y: 1130, z: 1.9 }, ease], [T10.ta, { x: 560, y: 1135, z: 2.15 }, ease]]);
  const f = s => EM(t, [[ls(10), 'netral', { look: [0, 0] }], [T10.ng, 'lega']], s);
  dapur(ctx, t, cam, { meja: c => drawMangkokBakso(c, BKP[0], BKP[1], 1, { t, steam: 1, faces: [f(30), f(31), f(32)] }), front: c => { for (const [dx, dy, d] of [[-150, -150, 0], [40, -130, .15], [160, -160, .3]]) glint(c, BKP[0] + dx, BKP[1] + dy, 40, t, T10.ng + d, .5); } });
  tag(ctx, 'KUAH BAKSO', win(t, T10.ku - .05, T10.ad), '#fff', 540, 290, 124); tag(ctx, 'MINYAK JUGA', win(t, T10.ad + .1, T10.ta + .1), '#ffd23a', 540, 290, 120, .04);
});
SH(T10.ta - .06, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T10.ta - .1, { x: 480, y: 1040, z: 1.45 }], [T10.nu, { x: 500, y: 1050, z: 1.6 }, ease], [ls(11), { x: 510, y: 1060, z: 1.7 }, ease]]);
  const pt = easeOut(inv(T10.ad2, T10.nu, t)), jab = t > T10.nu ? Math.abs(Math.sin((t - T10.nu) * 9)) * 14 : 0, h = [lerp(340, 400 + jab, pt), lerp(1200, 1020, pt)];
  const f = s => EM(t, [[T10.ta - .1, 'netral', { look: [-.6, -.2] }], [T10.nu + .05, 'kaget', { look: [-.8, -.3] }]], s);
  dapur(ctx, t, cam, { bx: 260, fB: EM(t, [[T10.ta - .1, 'curiga', { look: [.8, .5] }], [T10.li, 'datar', { look: [.8, .5] }]], 22), armsB: { R: armTo(260, 1, h[0], h[1], -1), L: armTo(260, 1, 190, 1180, 1) }, bExtra: { lean: .08 * pt },
    rx: 900, fR: EM(t, [[T10.ta - .1, 'datar', { look: [.8, .2] }]], 23), armsR: idleArms(t),
    meja: c => drawMangkokBakso(c, 610, TOP, .85, { t, steam: 1, faces: [f(30), f(31), f(32)] }), front: c => { handDot(c, h[0], h[1], 17); line(c, h[0], h[1], h[0] + 34, h[1] + 14, 12); } });
  sfxS(ctx, 'DILILIN?!', 420, 520, 116, win(t, T10.bk, ls(11) + .2), '#ff5a3c', -.08);
});

// ===== 11 Jadi cukup rebus sekali, mi-nya tetap kenyal. =====
const T11 = { cu: wt(11, 'cukup'), re: wt(11, 'rebus'), se: wt(11, 'sekali'), mi: wt(11, 'minya'), ke: wt(11, 'kenyal') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 570, y: 1030, z: 1.4 }], [T11.mi, { x: 620, y: 1000, z: 1.65 }, ease], [ls(12), { x: 630, y: 1000, z: 1.75 }, ease]]);
  const l = easeOut(inv(T11.se, T11.mi, t)), bn = t > T11.ke - .1 ? Math.sin((t - T11.ke) * 17) * Math.exp(-(t - T11.ke) * 3) * 46 : 0, px = lerp(620, 655, l), py = lerp(1190, 900, l) + bn * .3, hx = px + 76, hy = py + 40;
  dapur(ctx, t, cam, { rx: 850, fR: EM(t, [[ls(11), 'netral', { look: [.8, .4] }], [T11.ke - .1, 'bangga']], 24), armsR: { R: armTo(850, -1, hx, hy, 1), L: idleArms(t).L },
    bx: 270, fB: EM(t, [[ls(11), 'curiga', { look: [.8, .3] }], [T11.ke - .1, 'takjub', { look: [.8, 0] }]], 25), armsB: idleArms(t),
    meja: c => { drawStove(c, 440, TOP, MIL.stoveS, { t, fire: 0 }); drawPanciMi(c, 440, 1256, MIL.potS, { t, num: 1, keruh: 1, oil: 1, boil: .2, steam: .4 }); drawMangkokM(c, 655, TOP, 1.05, { t, steam: .8 }); },
    front: c => { c.save(); c.beginPath(); c.rect(px - 300, py - 60, 600, 1212 - py + 60); c.clip(); drawUntai(c, px, py, 1, { t, len: 240 + bn * 1.4, w: 110, n: 11, curl: 1, sway: 6, gloss: 1 }); c.restore(); drawSumpit(c, hx, hy, px, py); handDot(c, hx, hy, 18); } });
  tag(ctx, 'REBUS 1X AJA', win(t, T11.re - .05, T11.mi), '#7cf0a0', 540, 280, 118); tag(ctx, 'KENYAL!', win(t, T11.ke - .05, ls(12) + .2), '#ffd23a', 540, 280, 140, .04); sfxS(ctx, 'BOING', 330, 620, 90, win(t, T11.ke, ls(12)), '#fff', -.1);
});

// ===== 12 Malamnya, Budi lapar lagi. Tapi dia masih curiga, jadi (loop ke frame 0) =====
const T12 = { bu: wt(12, 'budi'), la: wt(12, 'lapar'), ta: wt(12, 'tapi'), cu: wt(12, 'curiga'), ja: wt(12, 'jadi') };
SH(ls(12), T12.ta - .05, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 330, y: 1010, z: 1.5 }], [T12.ta, { x: 320, y: 1010, z: 1.65 }, ease]]);
  const g = Math.abs(Math.sin(t * 11)) * win(t, T12.la - .1, T12.ta, .1) * 8;
  dapur(ctx, t, cam, { malam: true, bx: 300, fB: EM(t, [[ls(12), 'cemas', { look: [.3, .6], sweat: 0 }]], 26), armsB: { R: armTo(300, 1, 345, 1250 + g, 1), L: armTo(300, 1, 255, 1250 + g, 1) }, bExtra: { bob: g * .0008 },
    meja: c => { drawBungkus(c, 560, 1262, .62, -.08); }, front: c => { handDot(c, 345, 1250 + g, 16); handDot(c, 255, 1250 + g, 16); } });
  tag(ctx, 'MALAMNYA', win(t, ls(12), T12.la), '#fff', 540, 280, 112); sfxS(ctx, 'KRUYUK...', 700, 600, 96, win(t, T12.la - .05, T12.ta), '#ffd23a', .08);
});
SH(T12.ta - .05, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

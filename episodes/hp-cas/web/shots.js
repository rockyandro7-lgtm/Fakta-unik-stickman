// ---------- Mitos Rumahan: "HP dicabut jam dua malam biar baterainya nggak kepenuhan" (~61 dtk, tanpa CTA) ----------
// Bentuk cerita ke-32 "yang paling disiplin malah kalah": dua HP kembar, uji banding setahun. Budi bangun tiap jam 2, Rani santai; HP Budi yang soak karena dicas di bawah bantal.
// Jawaban: penuh = berhenti ngecas sendiri; yang bikin cepat tua itu panas. Loop: shot terakhir = hook dengan waktu negatif, frame terakhir = frame 0.
setTokoh(HCL.ft, HCL.s);
const HY = HCL.hy, SX = HCL.sit, K = HCL.kasurY, NK = HCL.nakas;
const PBUDI = C(BUDI, { hat: hatPanda }), PORTR = [hpPort(NK[0] - 6, NK[1] - 150, .72)[0], NK[1] - 8];
const hpNakas = (c, t, o = {}) => { const s = .72, x = NK[0] - 6, y = NK[1] - 150; kabel(c, [x, y + 200 * s], [HCL.stop[0] + 4, HCL.stop[1] + 34], [x + 10, y + 235, HCL.stop[0] + 130, HCL.stop[1] + 190]); drawHPb(c, x, y, s, Object.assign({ col: HCP.caseR, t }, o)); };
const wekerN = (c, t, o = {}) => drawWeker(c, o.x || NK[0], (o.y || NK[1]) - 84, .6, Object.assign({ t }, o));
// ===== kamar. o: { who, night, pose 'duduk'|'tidur'|null, P, f, a, e, x, bantal, meja(c), front(c), org: tokoh berdiri di depan }
function kamar(ctx, t, cam, o = {}) {
  const n = o.night == null ? 1 : o.night; kamarBG(ctx, t, cam, { who: o.who || 'B', night: n }); ranjangBack(ctx, { night: n, bantal: o.bantal });
  if (o.tengah) o.tengah(ctx); if (o.meja) o.meja(ctx);
  if (o.pose) { ctx.save(); ctx.beginPath(); if (o.pose === 'tidur') ctx.rect(-600, -600, 1020, 3000); else ctx.rect(-2000, -2000, 5000, 2000 + K + 70); ctx.clip(); }
  if (o.pose === 'tidur') tidur(ctx, t, o.P || BUDI, o.f, o.e || {}); else if (o.pose === 'duduk') tokoh(ctx, t, o.P || BUDI, o.x || SX, o.f, o.a, o.flip || 1, Object.assign({ shadow: false }, o.e || {}));
  if (o.pose) ctx.restore();
  selimutHC(ctx, o.pose === 'tidur' ? 'tidur' : 'duduk', o.who || 'B', n, t);
  for (const p of o.org || []) tokoh(ctx, t, p.P, p.x, p.f, p.a, p.flip || 1, p.e || {});
  if (o.front) o.front(ctx); if (n > 0) scr(ctx, c => { const g = c.createRadialGradient(540, 860, 420, 540, 960, 1250); g.addColorStop(0, 'rgba(16,20,66,0)'); g.addColorStop(1, `rgba(16,20,66,${.42 * n})`); c.fillStyle = g; c.fillRect(0, 0, W, H); });
}

// ===== 0 HOOK: HP Budi dicabut tiap jam dua malam, biar baterainya nggak kepenuhan. =====
const H0 = { di: wt(0, 'dicabut'), ti: wt(0, 'tiap'), ja: wt(0, 'jam'), bi: wt(0, 'biar'), ba: wt(0, 'baterainya'), ng: wt(0, 'nggak'), ke: wt(0, 'kepenuhan') };
const HPX = 700, HPY = 985;
function hookScene(ctx, lt, t) {
  const te = lt + 80, cam = CKS(lt, [[-2.2, { x: 520, y: 1080, z: 1.3 }], [0, { x: 540, y: 1040, z: 1.5 }, ease], [H0.di, { x: 560, y: 1030, z: 1.62 }, ease], [H0.ja, { x: 620, y: 1050, z: 1.36 }, ease], [H0.bi, { x: 600, y: 1030, z: 1.45 }, ease], [ls(1), { x: 620, y: 1020, z: 1.6 }, ease]], 1.5);
  const rise = easeOut(inv(-1.5, -.9, lt)), up = easeOut(inv(-1.0, -.4, lt)), off = inv(H0.di + .06, H0.di + .16, lt), de = easeOut(inv(H0.di + .1, H0.di + .75, lt)), pull = Math.abs(Math.sin(te * 8)) * 12 * (1 - off) + easeOut(off) * 92;
  const bun = lerp(.3, 1, up) * (1 - de) + .0 + (lt > H0.ba ? .9 * win(lt, H0.ba, H0.ng + .1, .5) : 0), pufs = 1 + .03 * Math.sin(te * 9) * (1 - de);
  const hx = HPX, hy = lerp(1230, HPY, up) + Math.sin(te * 3) * 4, s = .9 * pufs, port = [hx, hy + 200 * s + bun * 10], pk = [port[0] + off * 26, port[1] + 22 + pull];
  const fB = EM(lt, [[-9, 'cemas', { look: [.8, .2], sweat: 0 }], [-.5, 'ngeden', { look: [.8, .4] }], [H0.di + .25, 'lega'], [H0.bi, 'cemas', { look: [.8, 0] }], [H0.ke, 'lega']], 1);
  kamar(ctx, te, cam, { who: 'B', pose: 'duduk', P: PBUDI, f: fB, e: { panda: 1, y: lerp(1750, HCL.ft, rise) }, a: { R: armTo(SX, 1, pk[0] - 8, pk[1] + 14, -1), L: armTo(SX, 1, hx - 108 - bun * 78, hy + 30, 1) },
    meja: c => wekerN(c, te, { h: 2, m: 0, ring: lt < H0.di + .1 || (lt > H0.ja && lt < H0.bi) ? 1 : 0 }),
    front: c => { kabel(c, [pk[0], pk[1] + 34], [300, K + 34], [pk[0] + 30, pk[1] + 170, 470, K + 130]); colokan(c, pk[0], pk[1], 1.05, off * .2);
      drawHPb(c, hx, hy, s, { col: HCP.caseB, t: te, pct: 100, buncit: bun, rot: Math.sin(te * 14) * .025 * (1 - off), face: EM(lt, [[-9, 'ngeden'], [-.4, 'kaget', { look: [0, .5] }], [H0.di + .2, 'lega'], [H0.ba, 'ngeden'], [H0.ke, 'lega']], 2) });
      handDot(c, hx - 108 - bun * 78, hy + 30, 19); handDot(c, pk[0] - 8, pk[1] + 14, 19);
      if (off > 0 && lt < H0.di + .6) { const p = inv(H0.di + .06, H0.di + .6, lt); for (let i = 0; i < 7; i++) { const a = .4 + i * .38; uap(c, port[0] + Math.cos(a) * 150 * p, port[1] + 20 + Math.sin(a) * 100 * p, 34 + 40 * p, .8 * (1 - p)); } } } });
  sfxS(ctx, 'PLOP!', 760, 1240, 130, win(lt, H0.di + .05, H0.di + .85), '#fff', -.1); tag(ctx, 'JAM 02.00', win(lt, H0.ja - .08, H0.bi), '#ffd23a', 540, 290, 138); tag(ctx, 'TAKUT KEPENUHAN', win(lt, H0.ke - .1, ls(1) + .2), '#ff9a6a', 540, 290, 100, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani santai. HP-nya ditinggal nyolok di meja sampai pagi. =====
const T1 = { sa: wt(1, 'santai'), hp: wt(1, 'hpnya'), ny: wt(1, 'nyolok'), me: wt(1, 'meja'), sp: wt(1, 'sampai'), pa: wt(1, 'pagi') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 420, y: 1130, z: 1.4 }], [T1.hp, { x: 480, y: 1120, z: 1.35 }, ease], [T1.me, { x: 800, y: 1080, z: 1.65 }, ease], [ls(2), { x: 720, y: 1040, z: 1.35 }, ease]]), n = 1 - easeInOut(inv(T1.sp - .1, T1.pa + .4, t));
  kamar(ctx, t, cam, { who: 'R', night: n, pose: 'tidur', P: RANI, f: EM(t, [[ls(1), 'lega']], 3), meja: c => hpNakas(c, t, { pct: lerp(64, 100, inv(ls(1), T1.sp, t)), face: EM(t, [[ls(1), 'lega'], [T1.pa, 'bangga']], 4) }), front: c => { drawZzz(c, 250, 1040, 1.1, t); } });
  tag(ctx, 'DITINGGAL NYOLOK', win(t, T1.ny - .1, T1.sp), '#ffb45e', 540, 290, 98); tag(ctx, 'SAMPAI PAGI', win(t, T1.sp, ls(2) + .2), '#ffe07a', 540, 290, 124, .04);
});

// ===== 2 Budi ngeledek: "Lihat aja, baterai kamu yang duluan soak." =====
const T2 = { ng: wt(2, 'ngeledek'), li: wt(2, 'lihat'), ba: wt(2, 'baterai'), du: wt(2, 'duluan'), so: wt(2, 'soak') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 660, y: 1070, z: 1.35 }], [T2.li, { x: 690, y: 1050, z: 1.55 }, ease], [T2.so, { x: 680, y: 1010, z: 1.5 }, ease], [ls(3), { x: 680, y: 1010, z: 1.58 }, ease]]);
  const pt = easeOut(inv(T2.ng, T2.li, t)), jb = t > T2.ba ? Math.abs(Math.sin((t - T2.ba) * 8)) * 14 : 0, h = [lerp(690, 800 + jb, pt), lerp(1330, 1120, pt)];
  kamar(ctx, t, cam, { who: 'R', night: 0, pose: 'duduk', P: RANI, x: 330, f: EM(t, [[ls(2), 'netral', { look: [.8, 0] }], [T2.so, 'datar', { look: [.7, 0] }]], 5), a: { R: armTo(330, 1, 420, 1290, -1), L: armTo(330, 1, 250, 1290, 1) },
    meja: c => hpNakas(c, t, { pct: 100, face: EM(t, [[ls(2), 'bangga'], [T2.ba, 'kaget', { look: [-.8, .1] }]], 6) }), org: [{ P: PBUDI, x: 590, f: EM(t, [[ls(2), 'sombong', { look: [.4, 0] }], [T2.so, 'bangga']], 7), a: { R: armTo(590, 1, h[0], h[1], -1), L: armTo(590, 1, 520, 1300, 1) }, e: { panda: .45 } }],
    front: c => { handDot(c, h[0], h[1], 17); line(c, h[0], h[1], h[0] + 32, h[1] - 2, 12); gelembung(c, 500, 800, 138, win(t, T2.ba, ls(3) + .2, .2), [580, 990], g => { g.fillStyle = '#e6e9f2'; g.fillRect(300, 600, 400, 400); drawHPb(g, 500, 800, .58, { col: '#b9a58c', mati: true, rot: .2, t }); }, '#e6e9f2'); } });
  sfxS(ctx, 'SOAK!', 720, 470, 150, win(t, T2.so - .03, ls(3) + .2), '#ff5a3c', .07);
});

// ===== 3 Padahal HP mereka kembar, belinya barengan. =====
const T3 = { hp: wt(3, 'hp'), me: wt(3, 'mereka'), ke: wt(3, 'kembar'), be: wt(3, 'belinya'), ba: wt(3, 'barengan') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 540, y: 960, z: 1.0 }], [ls(4), { x: 540, y: 960, z: 1.1 }, ease]]); applyCam(ctx, cam, 1); panelBG(ctx, '#e2f7ff', '#8fd3f0', t);
  const a = backOut(inv(ls(3), ls(3) + .3, t)), b = backOut(inv(T3.me - .1, T3.me + .2, t)), hop = t > T3.ke ? Math.abs(Math.sin((t - T3.ke) * 8)) * 26 : 0, fc = s => EM(t, [[ls(3), 'netral', { look: [0, 0] }], [T3.ke, 'bangga']], s);
  ellipse(ctx, 540, 1200, 430, 44); ctx.fillStyle = 'rgba(30,60,90,.2)'; ctx.fill();
  if (a > 0) drawHPb(ctx, 330, 960 - hop, 1.12 * a, { col: HCP.caseB, pct: 100, face: fc(8), t, rot: -.05 }); if (b > 0) drawHPb(ctx, 750, 960 - hop, 1.12 * b, { col: HCP.caseR, pct: 100, face: fc(9), t, rot: .05 });
  text(ctx, 'BUDI', 330, 676, 66, '#7cf0a0', INK, 14); if (b > 0) text(ctx, 'RANI', 750, 676, 66, '#ffb45e', INK, 14);
  tag(ctx, 'KEMBAR', win(t, T3.ke - .05, T3.be), '#ffd23a', 540, 330, 150); const k = win(t, T3.be - .05, ls(4) + .2); if (k > 0) scr(ctx, c => { c.save(); c.translate(540, 400); c.rotate(-.05); const q = backOut(k); c.scale(q, q); path(c, [[-190, -150], [190, -150], [190, 130], [152, 105], [114, 130], [76, 105], [38, 130], [0, 105], [-38, 130], [-76, 105], [-114, 130], [-152, 105], [-190, 130]]); fillStroke(c, '#fffdf5', 10); text(c, 'STRUK', 0, -108, 50, INK, INK, 0); line(c, -150, -74, 150, -74, 5); text(c, 'HP  x 2', 0, -24, 64, INK, INK, 0); text(c, 'HARI YANG SAMA', 0, 54, 38, '#e0592f', INK, 0); c.restore(); });
});

// ===== 4 Tiap malam alarm bunyi, Budi bangun, cabut, tidur lagi. Matanya udah kayak panda. =====
const T4 = { al: wt(4, 'alarm'), bu: wt(4, 'bunyi'), bd: wt(4, 'bangun'), ca: wt(4, 'cabut'), ti: wt(4, 'tidur'), la: wt(4, 'lagi'), ma: wt(4, 'matanya'), ka: wt(4, 'kayak'), pa: wt(4, 'panda') };
SH(ls(4), T4.bd - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const r = t > T4.al - .05 ? 1 : 0, cam = CKS(t, [[ls(4), { x: 900, y: 1140, z: 1.9 }], [T4.al, { x: 880, y: 1130, z: 2.1 }, ease], [T4.bu + .1, { x: 560, y: 1120, z: 1.3 }, ease], [T4.bd, { x: 500, y: 1110, z: 1.35 }, ease]], r * 5);
  kamar(ctx, t, cam, { who: 'B', pose: 'tidur', P: PBUDI, f: EM(t, [[ls(4), 'lega'], [T4.bu, 'kaget', { look: [.8, 0] }]], 10), e: { panda: .6 }, meja: c => wekerN(c, t, { h: r ? 2 : 1, m: r ? 0 : 59, ring: r }), front: c => { if (!r) drawZzz(c, 250, 1040, 1, t); } });
  sfxS(ctx, 'KRIIING!', 600, 380, 150, win(t, T4.al, T4.bd), '#ffd23a', -.07);
});
SH(T4.bd - .1, T4.ma - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T4.bd - .1, { x: 500, y: 1080, z: 1.3 }], [T4.ca, { x: 560, y: 1050, z: 1.5 }, ease], [T4.ti, { x: 460, y: 1120, z: 1.35 }, ease], [T4.ma, { x: 360, y: 1130, z: 1.5 }, ease]]), dn = t > T4.ti - .04;
  const rise = backOut(inv(T4.bd - .05, T4.bd + .25, t)), off = inv(T4.ca, T4.ca + .12, t), hx = 660, hy = 1040, pk = [hx + off * 60, hy + 170 + off * 80];
  if (!dn) kamar(ctx, t, cam, { who: 'B', pose: 'duduk', P: PBUDI, f: EM(t, [[T4.bd - .1, 'kaget', { look: [.8, .2] }], [T4.ca - .05, 'ngeden', { look: [.8, .4] }]], 11), e: { panda: .75, y: lerp(1760, HCL.ft, rise) }, a: { R: armTo(SX, 1, pk[0], pk[1] + 14, -1), L: armTo(SX, 1, hx - 92, hy + 30, 1) }, meja: c => wekerN(c, t, { h: 2, m: 1 }),
    front: c => { if (rise > .4) { kabel(c, [pk[0], pk[1] + 34], [300, K + 34], [pk[0] + 30, pk[1] + 130, 470, K + 130]); colokan(c, pk[0], pk[1]); drawHPb(c, hx, hy, .8, { col: HCP.caseB, pct: 100, t, face: EM(t, [[T4.bd, 'datar'], [T4.ca, 'kaget', { look: [0, .6] }]], 12) }); handDot(c, hx - 92, hy + 30, 18); handDot(c, pk[0], pk[1] + 14, 18); } } });
  else kamar(ctx, t, cam, { who: 'B', pose: 'tidur', P: PBUDI, f: EM(t, [[T4.ti - .1, 'lega']], 13), e: { panda: .85 }, meja: c => wekerN(c, t, { h: 2, m: 2 }), front: c => drawZzz(c, 250, 1040, 1, t) });
  sfxS(ctx, 'CABUT', 760, 420, 120, win(t, T4.ca, T4.ti), '#fff', .06); sfxS(ctx, 'BRUK', 620, 480, 130, win(t, T4.ti, T4.la + .2), '#fff', -.08);
  const ml = Math.min(99, 1 + Math.floor(inv(T4.ti, T4.ma, t) * 120)); if (dn) tag(ctx, 'MALAM KE-' + ml, win(t, T4.ti + .05, T4.ma + .1), '#9fd3ff', 540, 290, 108);
});
SH(T4.ma - .05, ls(5), { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T4.ma - .05, { x: 400, y: 1110, z: 2.0 }], [T4.pa, { x: 400, y: 1120, z: 2.9 }, ease], [ls(5), { x: 400, y: 1118, z: 3.1 }, ease]]), e = backOut(inv(T4.pa - .05, T4.pa + .2, t));
  kamar(ctx, t, cam, { who: 'B', night: .15, pose: 'duduk', P: PBUDI, f: EM(t, [[T4.ma - .05, 'datar', { look: [0, .2] }], [T4.pa + .1, 'meringis']], 14), a: idleArms(t), e: { panda: 1 }, front: c => { } });
  if (e > 0) scr(ctx, c => { const a = toScreen(cam, SX - 82, HY - 92), b = toScreen(cam, SX + 82, HY - 92); for (const p of [a, b]) { circle(c, p[0], p[1], 96 * e); fillStroke(c, '#2b2730', 14); circle(c, p[0], p[1] + 8, 48 * e); c.fillStyle = '#5a5262'; c.fill(); } });
  tag(ctx, 'PANDA', win(t, T4.pa - .05, ls(5) + .2), '#fff', 540, 290, 150);
});

// ===== 5 Setahun kemudian, HP Rani masih tahan seharian. =====
const T5 = { ke: wt(5, 'kemudian'), hp: wt(5, 'hp'), ra: wt(5, 'rani'), ma: wt(5, 'masih'), ta: wt(5, 'tahan'), se: wt(5, 'seharian') };
SH(ls(5), ls(6), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 640, y: 1020, z: 1.35 }], [T5.hp, { x: 640, y: 1020, z: 1.55 }, ease], [ls(6), { x: 660, y: 1010, z: 1.7 }, ease]]), q = inv(T5.hp, ls(6) - .1, t), n = inv(.65, 1, q), x = 520, hp = [770, 1040];
  kamar(ctx, t, cam, { who: 'R', night: n, org: [{ P: RANI, x, f: EM(t, [[ls(5), 'netral', { look: [.8, 0] }], [T5.ta, 'bangga']], 15), a: { R: armTo(x, 1, hp[0] - 78, hp[1] + 60, -1), L: idleArms(t).L } }], front: c => { drawHPb(c, hp[0], hp[1], .86, { col: HCP.caseR, pct: lerp(100, 46, q), t, face: EM(t, [[ls(5), 'netral'], [T5.ta, 'bangga']], 16) }); handDot(c, hp[0] - 78, hp[1] + 60, 19); } });
  const k = win(t, ls(5), T5.hp + .05, .12); if (k > 0) scr(ctx, c => { const b = 1 + Math.min(11, Math.floor(inv(ls(5) + .1, T5.hp - .2, t) * 12)); c.save(); c.translate(540, 420); c.rotate(-.04); const s = backOut(k); c.scale(s, s); rrect(c, -190, -190, 380, 380, 26); fillStroke(c, '#fffaf0', 12); rrect(c, -190, -190, 380, 104, [26, 26, 0, 0]); fillStroke(c, '#e8453c', 12); text(c, 'BULAN', 0, -134, 62, '#fff', INK, 0); text(c, String(b), 0, 56, 210, INK, INK, 0); c.restore(); });
  tag(ctx, 'TAHAN SEHARIAN', win(t, T5.ta - .1, ls(6) + .2), '#7cf0a0', 540, 290, 106);
});

// ===== 6 HP Budi? Baru 30 persen, tiba-tiba mati. =====
const T6 = { bu: wt(6, 'budi'), ba: wt(6, 'baru'), pe: wt(6, 'persen'), ti: wt(6, 'tibatiba'), ma: wt(6, 'mati') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 620, y: 1040, z: 1.5 }], [T6.ba, { x: 670, y: 1020, z: 1.85 }, ease], [T6.ti, { x: 670, y: 1020, z: 1.92 }, ease], [T6.ma + .05, { x: 640, y: 1030, z: 1.6 }, ease], [ls(7), { x: 640, y: 1030, z: 1.65 }, ease]]);
  const dead = t > T6.ma, fl = t > T6.ti && !dead && Math.sin(t * 46) > .2, x = 500, hp = [760, 1030];
  kamar(ctx, t, cam, { who: 'B', night: 0, org: [{ P: PBUDI, x, f: EM(t, [[ls(6), 'sombong', { look: [.8, .1] }], [T6.ti, 'cemas', { look: [.9, .1] }], [T6.ma + .05, 'kaget', { look: [.9, .1] }]], 17), a: { R: armTo(x, 1, hp[0] - 88, hp[1] + 60, -1), L: dead ? armTo(x, 1, x - 92, HY - 70, -1) : idleArms(t).L }, e: { panda: 1 } }],
    front: c => { drawHPb(c, hp[0], hp[1], .95, { col: HCP.caseB, pct: 30, mati: dead || fl, t, rot: dead ? .14 * easeOut(inv(T6.ma, T6.ma + .2, t)) : 0, face: EM(t, [[ls(6), 'datar'], [T6.ba, 'cemas', { look: [0, .4], sweat: 1 }], [T6.ti, 'ngeden']], 18) }); handDot(c, hp[0] - 88, hp[1] + 60, 19); if (dead) handDot(c, x - 92, HY - 70, 18); } });
  tag(ctx, 'MASIH 30%', win(t, wt(6, '30') - .05, T6.ti), '#ffd23a', 540, 290, 130); sfxS(ctx, 'PET!', 560, 440, 190, win(t, T6.ma, ls(7) + .2), '#ff5a3c', -.08);
});

// ===== 7 Budi nggak terima. Sampai Rani ngangkat bantalnya. =====
const T7 = { te: wt(7, 'terima'), sa: wt(7, 'sampai'), ng: wt(7, 'ngangkat'), ba: wt(7, 'bantalnya') };
const HPB = [205, 1252];
SH(ls(7), T7.sa - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 600, y: 1080, z: 1.4 }], [T7.sa, { x: 590, y: 1060, z: 1.6 }, ease]], 6), st = Math.abs(Math.sin(t * 11)) * 26, x = 600;
  kamar(ctx, t, cam, { who: 'B', night: 0, org: [{ P: PBUDI, x, f: EM(t, [[ls(7), 'ngeden']], 19), a: { R: armTo(x, 1, x + 120, 1180 - st, -1), L: armTo(x, 1, x - 120, 1180 - (26 - st), 1) }, e: { panda: 1, bob: st * .0008 } }], front: c => { for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { const p = (t * 1.6 + i * .5) % 1; uap(c, x + sd * (130 + 90 * p), HY - 40 - 60 * p, 30 + 30 * p, .85 * (1 - p)); } } });
  sfxS(ctx, 'NGGAK TERIMA!', 540, 360, 120, win(t, ls(7) + .25, T7.sa + .1), '#ff5a3c', -.05);
});
SH(T7.sa - .05, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T7.sa - .1, { x: 400, y: 1110, z: 1.45 }], [T7.ng, { x: 330, y: 1150, z: 1.9 }, ease], [ls(8), { x: 270, y: 1180, z: 2.4 }, ease]]), u = easeInOut(inv(T7.ng, ls(8) - .05, t)), bt = [lerp(205, 250, u), lerp(1262, 1120, u), -.42 * u], h = [bt[0] + 138, bt[1] - 18 - 40 * u];
  kamar(ctx, t, cam, { who: 'B', night: 0, bantal: bt, tengah: c => { if (u > .05) { innerGlow(c, HPB[0], HPB[1], 80, .9 * u, t, '255,110,50'); c.save(); c.globalAlpha = clamp(u * 2); drawHPb(c, HPB[0], HPB[1] + 8, .5, { col: HCP.caseB, rot: -1.2, t, hot: 1, face: EM(t, [[T7.ng, 'meringis']], 20) }); c.restore(); drawBantal(c, bt[0], bt[1], 1, bt[2], 0); } },
    org: [{ P: RANI, x: 560, flip: -1, f: EM(t, [[T7.sa - .1, 'curiga', { look: [.8, .6] }], [T7.ba, 'kaget', { look: [.8, .6] }]], 21), a: { R: armTo(560, -1, h[0], h[1], 1), L: idleArms(t).L } }, { P: PBUDI, x: 800, flip: -1, f: EM(t, [[T7.sa - .1, 'cemas', { look: [.8, .4] }]], 22), a: idleArms(t), e: { panda: 1 } }], front: c => handDot(c, h[0], h[1], 18) });
});

// ===== 8 HP Budi ada di situ, lagi dicas, panasnya kayak baru diangkat dari wajan. =====
const T8 = { ad: wt(8, 'ada'), la: wt(8, 'lagi'), di: wt(8, 'dicas'), pa: wt(8, 'panasnya'), ka: wt(8, 'kayak'), an: wt(8, 'diangkat'), wa: wt(8, 'wajan') };
SH(ls(8), T8.ka - .08, { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 260, y: 1190, z: 2.5 }], [T8.la, { x: 240, y: 1200, z: 3.0 }, ease], [T8.pa, { x: 235, y: 1190, z: 3.2 }, ease], [T8.ka, { x: 235, y: 1185, z: 3.4 }, ease]], 3);
  kamar(ctx, t, cam, { who: 'B', night: 0, bantal: false, front: c => { kabel(c, [HPB[0] + 96, HPB[1] + 20], [470, K + 60], [330, K + 30, 400, K + 90], 8); drawHPb(c, HPB[0], HPB[1] - 34, .56, { col: HCP.caseB, rot: -.35, t, pct: t > T8.la ? 100 : 100, hot: .6 + .4 * inv(T8.pa - .2, T8.pa + .1, t), face: EM(t, [[ls(8), 'meringis'], [T8.pa, 'ngeden']], 23) }); for (let i = 0; i < 6; i++) { const p = (t * .8 + i * .17) % 1; uap(c, HPB[0] - 80 + i * 32, HPB[1] - 130 - p * 130, 18 + 26 * p, .75 * (1 - p)); } if (t > T8.di - .1) drawBolt(c, HPB[0] + 112, HPB[1] - 70, .42 * backOut(inv(T8.di - .1, T8.di + .1, t)), .1, 1); } });
  tag(ctx, 'DI BAWAH BANTAL', win(t, ls(8) + .1, T8.la), '#fff', 540, 290, 102); tag(ctx, 'LAGI DICAS', win(t, T8.la, T8.pa), '#ffd23a', 540, 290, 124, .04); tag(ctx, 'PANAS!', win(t, T8.pa - .03, T8.ka + .1), '#ff5a3c', 540, 290, 160);
});
SH(T8.ka - .08, ls(9), { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T8.ka - .08, { x: 540, y: 1000, z: 1.1 }], [ls(9), { x: 540, y: 980, z: 1.22 }, ease]], 3), u = easeOut(inv(T8.an, T8.wa, t)), y = lerp(1090, 800, u);
  applyCam(ctx, cam, 1); panelBG(ctx, '#ffd9a0', '#ff9a5a', t); for (let i = 0; i < 6; i++) { const fx = 340 + i * 80; innerGlow(ctx, fx, 1400, 30, .3, t); ctx.beginPath(); ctx.moveTo(fx, 1330 - 14 * Math.sin(t * 20 + i)); ctx.quadraticCurveTo(fx + 34, 1400, fx + 18, 1420); ctx.lineTo(fx - 18, 1420); ctx.quadraticCurveTo(fx - 34, 1400, fx, 1330 - 14 * Math.sin(t * 20 + i)); ctx.closePath(); fillStroke(ctx, '#ffb327', 7); }
  drawWajanH(ctx, 540, 1310, 1.1); line(ctx, 250, 560, lerp(430, 470, u), y + 120, 30); line(ctx, 250, 560, lerp(430, 470, u), y + 120, 17, STEEL); rrect(ctx, 400, y + 110, 300, 34, 14); fillStroke(ctx, STEEL, 9);
  drawHPb(ctx, 548, y - 40, .78, { col: HCP.caseB, hot: 1, t, rot: -.16, face: EM(t, [[T8.ka - .1, 'meringis'], [T8.wa, 'ngeden']], 24) }); const r = rng(5); for (let i = 0; i < 16; i++) { const p = (t * 2 + r()) % 1, a = -Math.PI * (.2 + .6 * r()); circle(ctx, 540 + Math.cos(a) * 320 * p, 1170 + Math.sin(a) * 260 * p + 200 * p * p, 11 * (1 - p) + 3); fillStroke(ctx, '#ffce4a', 4); }
  sfxS(ctx, 'SRENGGG', 560, 350, 160, win(t, T8.ka + .05, ls(9) + .1), '#ffd23a', -.06);
});

// ===== mekanisme: HP tembus pandang + baterai. o: { isi 0..1, palang 0..1, petir 0..1 }
function hpTembus(ctx, t, o = {}) {
  const X = 540, Y = 860, s = 2.0; // kabel dari bawah
  line(ctx, X, 2300, X, 1330, 74); line(ctx, X, 2300, X, 1330, 54, '#f7f7fb'); rrect(ctx, X - 62, 1300, 124, 100, 18); fillStroke(ctx, '#f7f7fb', 10);
  rrect(ctx, X - 300, Y - 560, 600, 1010, 80); fillStroke(ctx, HCP.caseB, 14); rrect(ctx, X - 262, Y - 522, 524, 934, 56); fillStroke(ctx, o.panas ? mixC('#31406e', '#a8402c', o.panas) : '#31406e', 10);
  ctx.strokeStyle = 'rgba(140,200,255,.35)'; ctx.lineWidth = 8; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(X - 230, Y - 440 + i * 70); ctx.lineTo(X - 120 - i * 10, Y - 440 + i * 70); ctx.lineTo(X - 80, Y - 400 + i * 70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X + 230, Y - 440 + i * 70); ctx.lineTo(X + 120 + i * 10, Y - 440 + i * 70); ctx.lineTo(X + 80, Y - 400 + i * 70); ctx.stroke(); }
}
// ===== 9 Jadi begini. Begitu penuh, HP berhenti ngecas sendiri. Nggak ada yang namanya kepenuhan. =====
const T9 = { be: wt(9, 'begitu'), pe: wt(9, 'penuh'), hp: wt(9, 'hp'), br: wt(9, 'berhenti'), se: wt(9, 'sendiri'), ng: wt(9, 'nggak'), na: wt(9, 'namanya'), ke: wt(9, 'kepenuhan') };
SH(ls(9), T9.ng - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 540, y: 960, z: .95 }], [T9.be, { x: 540, y: 980, z: 1.08 }, ease], [T9.br, { x: 540, y: 1130, z: 1.35 }, ease], [T9.ng, { x: 540, y: 1110, z: 1.45 }, ease]]);
  applyCam(ctx, cam, 1); panelBG(ctx, '#eaf6ff', '#a9cdf0', t); hpTembus(ctx, t); const isi = lerp(.35, 1, easeInOut(inv(ls(9) + .2, T9.pe + .25, t))), tt = backOut(inv(T9.br - .1, T9.br + .2, t)), on = t < T9.br;
  for (let i = 0; i < 6; i++) { const p = on ? (t * .9 + i / 6) % 1 : clamp(i / 6 * .55), y = lerp(1900, on ? 1080 : 1480, p); if (on && y < 1330) ctx.globalAlpha = clamp((y - 1060) / 120); drawBolt(ctx, 540, on ? y : 1480 + i * 130, .85, 0, 1); ctx.globalAlpha = 1; }
  drawBaterai(ctx, 540, 800, 1.2, { fill: isi, t, face: EM(t, [[ls(9), 'netral', { look: [0, .7] }], [T9.pe, 'lega'], [T9.br, 'sombong', { look: [0, .8] }]], 25) }); text(ctx, Math.round(isi * 100) + '%', 540, 940, 92, '#fff', INK, 18);
  if (tt > 0) { for (const sd of [-1, 1]) { const x = 540 + sd * lerp(260, 62, tt); rrect(ctx, sd > 0 ? x - 60 : x - 160, 1180, 220, 84, 14); fillStroke(ctx, '#ff4a3a', 11); for (let i = 0; i < 3; i++) { path(ctx, [[(sd > 0 ? x - 40 : x - 140) + i * 70, 1186], [(sd > 0 ? x - 10 : x - 110) + i * 70, 1186], [(sd > 0 ? x - 30 : x - 130) + i * 70, 1258], [(sd > 0 ? x - 60 : x - 160) + i * 70, 1258]]); ctx.fillStyle = '#fff'; ctx.fill(); } } }
  tag(ctx, 'PENUH', win(t, T9.pe - .05, T9.br - .05), '#7cf0a0', 540, 290, 150); tag(ctx, 'STOP SENDIRI', win(t, T9.br - .02, T9.ng + .1), '#ff5a3c', 540, 290, 112, .04);
});
SH(T9.ng - .06, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T9.ng - .1, { x: 540, y: 960, z: 1.0 }], [ls(10), { x: 540, y: 950, z: 1.1 }, ease]]); applyCam(ctx, cam, 1); panelBG(ctx, '#eaf6ff', '#a9cdf0', t); const k = backOut(inv(T9.ke - .1, T9.ke + .15, t)), b = lerp(.2, 1, easeOut(inv(T9.ng, T9.na, t)));
  ctx.save(); ctx.globalAlpha = 1 - .45 * clamp(k); drawHPb(ctx, 540, 900, 1.75, { col: HCP.caseB, pct: 100, buncit: b, t, face: EM(t, [[T9.ng - .1, 'ngeden'], [T9.ke, 'datar']], 26) }); ctx.restore();
  if (k > 0) { ctx.save(); ctx.translate(540, 900); ctx.scale(k, k); line(ctx, -300, -300, 300, 300, 84); line(ctx, 300, -300, -300, 300, 84); line(ctx, -300, -300, 300, 300, 56, '#ff4a3a'); line(ctx, 300, -300, -300, 300, 56, '#ff4a3a'); ctx.restore(); }
  tag(ctx, 'KEPENUHAN?', win(t, T9.na - .1, ls(10) + .2), '#fff', 540, 290, 128);
});

// ===== 10 Yang bikin baterai cepat tua itu panas. Di bawah bantal, panasnya nggak bisa keluar. =====
const T10 = { ba: wt(10, 'baterai'), ce: wt(10, 'cepat'), tu: wt(10, 'tua'), it: wt(10, 'itu'), pa: wt(10, 'panas'), di: wt(10, 'di'), bn: wt(10, 'bantal'), pn: wt(10, 'panasnya'), ng: wt(10, 'nggak'), kl: wt(10, 'keluar') };
SH(ls(10), T10.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 540, y: 930, z: 1.05 }], [T10.tu, { x: 540, y: 900, z: 1.3 }, ease], [T10.di, { x: 540, y: 900, z: 1.4 }, ease]], t > T10.pa ? 5 : 2); const h = inv(ls(10) + .1, T10.pa, t), tu = easeInOut(inv(T10.ba + .1, T10.tu + .3, t));
  applyCam(ctx, cam, 1); panelBG(ctx, mixC('#ffe9d0', '#ffb27a', h), mixC('#ffc48a', '#f0522e', h), t);
  for (let i = 0; i < 9; i++) { const p = (t * .7 + i * .12) % 1, x = 120 + i * 105, y = 1500 - p * 1000; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - 46, y - 60, x + 46, y - 110, x, y - 170); ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,${Math.round(120 - 60 * h)},40,${.75 * Math.sin(p * Math.PI) * h})`; ctx.stroke(); }
  ellipse(ctx, 540, 1250, 260, 34); ctx.fillStyle = 'rgba(80,20,10,.25)'; ctx.fill(); drawBaterai(ctx, 540, 960, 1.45, { fill: lerp(1, .34, tu), tua: tu, hot: h * .8, t, face: EM(t, [[ls(10), 'netral', { look: [0, 0] }], [T10.ce, 'cemas', { look: [0, .3], sweat: 1 }], [T10.pa, 'meringis']], 27) });
  tag(ctx, 'CEPAT TUA', win(t, T10.ce - .05, T10.it), '#fff', 540, 290, 134); tag(ctx, 'PANAS!', win(t, T10.pa - .05, T10.di + .1), '#ffd23a', 540, 290, 170, .04);
});
SH(T10.di - .06, ls(11), { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T10.di - .1, { x: 540, y: 960, z: 1.0 }], [T10.pn, { x: 540, y: 980, z: 1.12 }, ease], [ls(11), { x: 540, y: 980, z: 1.24 }, ease]], 2), dn = backOut(inv(T10.di, T10.bn + .1, t)), by = lerp(260, 760, dn), hot = lerp(.5, 1, inv(T10.bn, T10.kl, t));
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 0, 0, 1900); g.addColorStop(0, '#8fc7d9'); g.addColorStop(1, '#5f9cba'); ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4200, 5000);
  rrect(ctx, -300, 1250, 1680, 700, 60); fillStroke(ctx, HCP.kasur, 13); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-200 + i * 190, 1400, 14, 0, TAU); fillStroke(ctx, '#e5dcc8', 5); }
  innerGlow(ctx, 540, 1130, 190, .75 * hot, t, '255,90,40'); kabel(ctx, [745, 1180], [1500, 1300], [980, 1190, 1150, 1330], 16); drawHPb(ctx, 540, 1150, 1.0, { col: HCP.caseB, rot: -Math.PI / 2, hot: 0, t }); ctx.save(); ctx.translate(540, 1150); ctx.scale(.98, .98); rrect(ctx, -172, -76, 344, 152, 16); fillStroke(ctx, mixC(HCP.layar, '#ff7a4a', hot), 7); propFace(ctx, 0, -6, 160, EM(t, [[T10.di - .1, 'cemas', { look: [0, -.7], sweat: 1 }], [T10.pn, 'ngeden']], 28), { t }); ctx.restore();
  drawBantal(ctx, 540, by, 3.1, .01 * Math.sin(t * 5), 0);
  for (let i = 0; i < 7; i++) { const p = (t * 1.1 + i * .29) % 1, x = 240 + i * 100, u = p < .5 ? p * 2 : 1, d = p < .5 ? 0 : (p - .5) * 2, sd = i < 3 ? -1 : i > 3 ? 1 : (i % 2 ? 1 : -1), yy = lerp(1055, by + 190, u) + d * 80, xx = x + sd * d * 60; if (dn < .6) continue; ctx.save(); ctx.globalAlpha = p < .5 ? 1 : 1 - d; ctx.translate(xx, yy); ctx.rotate(p < .5 ? 0 : sd * (1.2 + d)); path(ctx, [[0, -46], [34, 0], [14, 0], [14, 40], [-14, 40], [-14, 0], [-34, 0]]); fillStroke(ctx, mixC('#ffb327', '#ff3a20', hot), 7); ctx.restore(); }
  tag(ctx, 'KETUTUP BANTAL', win(t, T10.bn - .2, T10.pn), '#fff', 540, 290, 104); tag(ctx, 'NGGAK BISA KELUAR', win(t, T10.ng - .05, ls(11) + .2), '#ff5a3c', 540, 290, 94, .03);
});

// ===== 11 Kayak kamu disuruh lari keliling lapangan, tapi pakai selimut. =====
const T11 = { la: wt(11, 'lari'), lp: wt(11, 'lapangan'), ta: wt(11, 'tapi'), se: wt(11, 'selimut') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const sc = (t - ls(11)) * 620, wc = walkCycle((t - ls(11)) * 640, 600, 1, { amp: .8 }), cam = CKS(t, [[ls(11), { x: 540, y: 1150, z: 1.15 }], [T11.ta, { x: 540, y: 1180, z: 1.4 }, ease], [ls(12), { x: 540, y: 1170, z: 1.55 }, ease]]), b = (wc.bob || 0) * 600, on = t > T11.ta + .05;
  lapanganBG(ctx, t, cam, sc); const Y = 1620 + b; if (on) selimutBack(ctx, 540, Y, 600, t, .6);
  tokoh(ctx, t, BUDI, 540, EM(t, [[ls(11), 'lega'], [T11.ta + .05, 'kaget', { look: [0, .6] }], [T11.se + .05, 'meringis', {}]], 29), wc.arms, 1, { y: 1620, legs: wc.legs, bob: wc.bob, footDir: 1, lean: .05 }); if (on) { selimutFront(ctx, 540, Y, 600, t, .6); innerGlow(ctx, 540, Y - 459, 110, .35 * inv(T11.ta, T11.se + .2, t), t, '255,90,40'); }
  for (let i = 0; i < 7; i++) { const p = (t * 1.5 + i * .15) % 1; if (on) sweat(ctx, 540 - 120 - 130 * p + i * 18, Y - 520 + i * 22 + 120 * p * p, 24, 1 - p); } for (let i = 0; i < 4; i++) { const p = (t * 2 + i * .25) % 1; uap(ctx, 470 - 200 * p, 1620 - 14 * p, 22 + 34 * p, .7 * (1 - p), '240,210,180'); }
  tag(ctx, 'LARI KELILING', win(t, T11.la - .05, T11.ta), '#fff', 540, 290, 116); tag(ctx, 'PAKAI SELIMUT!', win(t, T11.ta + .1, ls(12) + .2), '#ff5a3c', 540, 290, 114, .04);
});

// ===== 12 Taruh aja di meja, kena udara, terus tidur yang nyenyak. =====
const T12 = { me: wt(12, 'meja'), ke: wt(12, 'kena'), ud: wt(12, 'udara'), te: wt(12, 'terus'), ti: wt(12, 'tidur'), ny: wt(12, 'nyenyak') };
SH(ls(12), ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 860, y: 1090, z: 1.7 }], [T12.ke, { x: 890, y: 1080, z: 2.0 }, ease], [T12.te, { x: 560, y: 1100, z: 1.25 }, ease], [ls(13), { x: 440, y: 1110, z: 1.4 }, ease]]), dr = backOut(inv(ls(12) + .05, T12.me + .1, t));
  kamar(ctx, t, cam, { who: 'B', pose: 'tidur', P: PBUDI, f: EM(t, [[ls(12), 'lega']], 30), e: { panda: .3 },
    meja: c => { c.save(); c.translate(0, -130 * (1 - dr)); hpNakas(c, t, { col: HCP.caseB, pct: lerp(60, 92, inv(ls(12), ls(13), t)), face: EM(t, [[ls(12), 'netral'], [T12.ke, 'lega']], 31) }); c.restore(); const w = win(t, T12.ke - .05, ls(13) + .3, .3); if (w > 0) for (let i = 0; i < 6; i++) { const p = (t * .7 + i * .17) % 1, y = 960 + i * 46; c.save(); c.globalAlpha = w * Math.sin(p * Math.PI); c.beginPath(); const x = lerp(640, 1120, p); c.moveTo(x - 110, y); c.bezierCurveTo(x - 60, y - 24, x - 20, y + 24, x + 40, y - 4); c.lineWidth = 10; c.lineCap = 'round'; c.strokeStyle = '#eafaff'; c.stroke(); c.restore(); } },
    front: c => { if (t > T12.te) drawZzz(c, 250, 1030, 1.2, t); } });
  tag(ctx, 'DI MEJA', win(t, T12.me - .05, T12.ke), '#7cf0a0', 540, 290, 140); tag(ctx, 'KENA UDARA', win(t, T12.ke - .02, T12.te), '#9fe0ff', 540, 290, 124, .04); tag(ctx, 'TIDUR NYENYAK', win(t, T12.ti - .05, ls(13) + .2), '#ffd23a', 540, 290, 110);
});

// ===== 13 Sekarang HP Budi tidurnya di meja. Tapi karena udah kebiasaan, (loop) =====
const T13 = { ti: wt(13, 'tidurnya'), me: wt(13, 'meja'), ta: wt(13, 'tapi'), ka: wt(13, 'karena'), ke: wt(13, 'kebiasaan') };
SH(ls(13), T13.ta - .05, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(13), { x: 620, y: 1090, z: 1.3 }], [T13.me, { x: 860, y: 1080, z: 1.75 }, ease], [T13.ta, { x: 870, y: 1080, z: 1.85 }, ease]]);
  kamar(ctx, t, cam, { who: 'B', pose: 'tidur', P: PBUDI, f: EM(t, [[ls(13), 'lega']], 32), e: { panda: .3 }, meja: c => { hpNakas(c, t, { col: HCP.caseB, pct: 100, face: EM(t, [[ls(13), 'lega']], 33) }); path(c, [[NK[0] - 74, NK[1] - 286], [NK[0] + 62, NK[1] - 286], [NK[0] + 96, NK[1] - 352]]); fillStroke(c, HCP.selB, 8); circle(c, NK[0] + 98, NK[1] - 354, 17); fillStroke(c, '#fff', 6); }, front: c => { drawZzz(c, 250, 1030, 1.1, t); drawZzz(c, NK[0] + 60, NK[1] - 330, .7, t + .4); } });
});
SH(T13.ta - .05, T13.ke + .02, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T13.ta - .1, { x: 250, y: 1150, z: 2.0 }], [T13.ke, { x: 225, y: 1160, z: 2.7 }, ease]]), m = t > T13.ka + .1;
  kamar(ctx, t, cam, { who: 'B', pose: 'tidur', P: PBUDI, f: EM(t, [[T13.ta - .1, 'lega'], [T13.ka, 'kaget', { look: [0, 0] }]], 34), e: { panda: .6 } });
  scr(ctx, c => { drawWeker(c, 800, 420, .95, { h: m ? 2 : 1, m: m ? 0 : 59, t, ring: m ? 1 : 0 }); }); sfxS(ctx, 'KRIIING!', 420, 330, 110, win(t, T13.ka + .1, T13.ke + .2), '#ffd23a', -.08);
});
SH(T13.ke + .02, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

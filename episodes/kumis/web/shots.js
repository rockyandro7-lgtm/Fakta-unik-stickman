// ---------- Fakta Unik: "Kumis dicukur biar cepat tebal" (~52,9 dtk, tanpa CTA) ----------
// Bentuk cerita kedua puluh empat: "rahasia yang ketahuan" (Budi diam-diam memakai silet Bapak; bukti palsu kasar + hitam; Bapak heran siletnya tumpul lalu menyembunyikannya;
// seminggu kemudian kumis balik tipis; foto Bapak seumuran Budi juga tipis). Tanpa taruhan, tanpa lelucon sisipan.
// Latar: kamar mandi (env_kumis.js). Rani dari env_nasi. Loop: shot terakhir = hook dengan waktu negatif (Budi mengambil silet dari wastafel), frame terakhir = frame 0.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: hatBudiK, belt: false };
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
const _warned = new Set();
const gapCheck = (keys, seed) => { for (let i = 1; i < keys.length; i++) if (keys[i][0] - keys[i - 1][0] < .55 && !_warned.has(seed)) { _warned.add(seed); console.log('PERINGATAN ekspresi seed ' + seed + ': jarak ganti ' + (keys[i][0] - keys[i - 1][0]).toFixed(2) + ' dtk < 0,55'); } };
const EM = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false }));
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104) => scr(ctx, c => popText(c, str, 540, y, size, k, col, INK, -.05));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 300) => list.forEach(([str, a, b, col, size, yy]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', yy || y, size || 104));
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
const handDot = (ctx, x, y) => { circle(ctx, x, y, .03 * S * 1.05); ctx.fillStyle = INK; ctx.fill(); };
const hitShake = (t, hits, amp = 14) => { let a = 0; hits.forEach(h => { const d = t - h; if (d > 0 && d < .25) a = Math.max(a, amp * (1 - d / .25)); }); return a ? shake(t, a, 3, 1) : [0, 0]; };
const shCam = (cam, sh) => Object.assign({}, cam, { x: cam.x + sh[0] / cam.z, y: cam.y + sh[1] / cam.z });

const S = KM_S, BK = KML.feet, BX = KML.budi, DX = KML.door;
const LIP = [BX, BK + (-.765 + .062) * S];          // titik kumis Budi di dunia
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// ===== waktu kunci
const L1 = { ha: ls(1), ke: wt(1, 'ketiga'), di: wt(1, 'dirabain'), ka: wt(1, 'kasar'), tu: wt(1, 'tuh'), mu: wt(1, 'mulai') };
const L6 = { se: ls(6), di: wt(6, 'dicukur'), ku: wt(6, 'kumis'), tu: wt(6, 'tumbuh'), ti: wt(6, 'tipis'), pe: wt(6, 'persis'), sb: wt(6, 'sebulan') };
// kumis Budi menurut waktu cerita: busa di hook, pangkal hitam (L1-L5), tumbuh lagi tipis (L6+)
function kumisB(t) {
  if (t < ls(1)) return { stub: .35, foam: 0 };
  if (t < L6.di) return { stub: 1 };
  const g = easeInOut(inv(L6.di, L6.tu + .4, t)); return { stub: 1 - g, tipis: g };
}
// ===== kamar mandi bersama. o: { fB, armsB, kumis, budiX, fP, armsP, px, bapakX, fR, armsR, rani, door, night, cal, sink {}, front(ctx) }
function kamar(ctx, t, cam, o = {}) {
  kamarMandiBG(ctx, t, cam, { night: o.night || 0, door: o.door == null ? .15 : o.door, cal: o.cal });
  if (o.fP) tokoh(ctx, t, BAPAK, o.px == null ? DX : o.px, o.fP, o.armsP, 1, o.bapakX || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? DX : o.rx, o.fR, o.armsR, 1, o.raniX || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, 1, Object.assign({ kumis: o.kumis || kumisB(t) }, o.budiX || {}));
  if (o.behind) o.behind(ctx);
  wastafelFG(ctx, o.sink || {});
  if (o.front) o.front(ctx);
}
// silet di tangan: kepala silet menuju titik target (bibir). Mengembalikan posisi tangan.
const RZ = .34, RZL = 175 * RZ, RDIR = [-.6, -.8];
const handFor = tg => [tg[0] - RDIR[0] * RZL, tg[1] - RDIR[1] * RZL];
function siletDi(ctx, hand, rot = Math.atan2(RDIR[0], -RDIR[1]), o = {}) { drawSilet(ctx, hand[0], hand[1], RZ, rot, o); handDot(ctx, hand[0], hand[1]); }
// mirror POV: bingkai cermin di layar
function cerminPOV(ctx, k = 1) {
  scr(ctx, c => { c.save(); c.globalAlpha = k; c.lineWidth = 70; c.strokeStyle = '#e9eef3'; rrect(c, 20, 20, W - 40, H - 40, 60); c.stroke(); c.lineWidth = 8; c.strokeStyle = INK; rrect(c, 55, 55, W - 110, H - 110, 40); c.stroke(); rrect(c, -15, -15, W + 30, H + 30, 80); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 40; c.lineCap = 'round'; c.beginPath(); c.moveTo(160, 520); c.lineTo(420, 200); c.stroke(); c.beginPath(); c.moveTo(150, 700); c.lineTo(330, 480); c.stroke(); c.restore(); });
}
const mirrorCam = (ctx, f) => { ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); f(); ctx.restore(); };

// ===== 0 HOOK: "Tiap pagi, Budi diam-diam nyukur kumis tipisnya, biar cepat tebal."
// Waktu negatif (shot loop): tangan mengambil silet dari wastafel lalu membawanya ke bibir. Frame 0 = silet menempel di busa sisi kanan.
const H0 = { di: wt(0, 'diamdiam'), ny: wt(0, 'nyukur'), ku: wt(0, 'kumis'), bi: wt(0, 'biar'), ce: wt(0, 'cepat') };
const STROKES = [[0, 1.05, 1, .5], [1.5, 2.6, .5, 0]];         // [mulai, selesai, cut awal, cut akhir] sapuan silet
function hookState(tl) {
  // posisi target silet + sisa busa
  const sp = KML.razorSpot, grab = [sp[0] - 10, sp[1] - 60];
  if (tl < -.15) { const u = easeInOut(inv(-1.45, -.15, tl)); const tg = handFor([LIP[0] + 45, LIP[1]]); return { hand: [lerp(grab[0], tg[0], u), lerp(grab[1], tg[1], u) - Math.sin(u * Math.PI) * 90], cut: 1, held: tl > -1.3 }; }
  let cut = 1, tx = 45;
  for (const [a, b, c0, c1] of STROKES) { if (tl >= a) { const u = easeInOut(inv(a, b, tl)); cut = lerp(c0, c1, u); tx = lerp(45, -45, (1 - cut)); } }
  // di antara sapuan: tangan menjauh sedikit lalu kembali ke tepi busa
  const gap = win(tl, 1.05, 1.5, .1) * 30, rest = tl > 2.6 ? easeInOut(inv(2.6, 3.2, tl)) : 0;
  const tg = [LIP[0] + tx + gap, LIP[1] - gap * .6];
  const h = handFor(tg); return { hand: [lerp(h[0], BX + 170, rest), lerp(h[1], BK - 380, rest)], cut, held: true, rest };
}
function hookScene(ctx, tl) {
  const te = tl + 100, st = hookState(tl);
  const cam = CKS(tl, [[-1.5, { x: 640, y: 1170, z: 2.2 }], [0, { x: 610, y: 1150, z: 2.7 }, ease], [1.3, { x: 605, y: 1150, z: 2.8 }, easeOut], [H0.bi, { x: 600, y: 1155, z: 2.85 }, ease], [ls(1), { x: 600, y: 1150, z: 2.95 }, ease]], 2);
  const fB = EM(tl, [[-9, { eyes: 'half', mouth: 'flat', look: [.3, .5] }], [H0.di - .1, { eyes: 'normal', mouth: 'flat', look: [-.95, 0] }], [H0.ny + .2, { eyes: 'half', mouth: 'flat', look: [.2, .6] }], [H0.bi, 'licik', { look: [0, .2] }]], 1);
  const armsB = { R: reach(BX, BK, S, 1, st.hand[0], st.hand[1], -1), L: idleArms(te, 1).L };
  kamar(ctx, te, cam, { fB, armsB, kumis: { stub: .35, foam: 1, cut: st.cut }, door: .35, sink: { razor: st.held ? 'hand' : true },
    front: c => { if (st.held) siletDi(c, st.hand); } });
  if (tl >= 0) tagSeq(ctx, tl, [['TIAP PAGI', -1, H0.ny, '#fff', 104], ['NYUKUR KUMIS', H0.ny - .05, H0.bi, '#fff', 104], ['BIAR CEPAT TEBAL', H0.bi - .05, null, '#ffd23a', 100]], 290);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 "Hari ketiga, dirabain, kasar. Tuh kan, mulai tebal!"
SH(ls(1), ls(2), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 360, y: 760, z: 1.8 }], [L1.ke + .4, { x: 350, y: 740, z: 1.9 }, ease], [L1.di - .05, { x: 600, y: 1120, z: 3.0 }, easeInOut], [L1.tu - .1, { x: 600, y: 1125, z: 3.15 }, ease], [L1.tu + .3, { x: 590, y: 1160, z: 2.0 }, easeInOut], [ls(2), { x: 590, y: 1160, z: 2.05 }, ease]], 2);
  const rub = t > L1.di - .2 && t < L1.tu ? Math.sin((t - L1.di) * 16) * 26 : 0;
  const pump = Math.abs(Math.sin((t - L1.tu) * 9)) * win(t, L1.tu - .1, ls(2) + 1, .1);
  const armsB = t < L1.di - .3 ? idleArms(t, 1) : t < L1.tu ? { L: reach(BX, BK, S, 1, LIP[0] + rub, LIP[1] + 8, 1), R: idleArms(t, 1).R }
    : { R: reach(BX, BK, S, 1, BX + 130, BK - 640 - 40 * pump, 1), L: reach(BX, BK, S, 1, BX - 60, BK - 330, -1) };
  kamar(ctx, t, cam, { cal: 3, fB: EM(t, [[ls(1) - .2, 'netral'], [L1.di, { eyes: 'half', mouth: 'flat', look: [0, .6] }], [L1.ka, 'takjub', { look: [0, .5] }], [L1.tu, 'bangga']], 1),
    armsB, budiX: { bob: pump * .015 }, front: c => { if (t > L1.di - .3 && t < L1.tu) { const fx = LIP[0] + rub, fy = LIP[1] + 4; line(c, fx - 40, fy + 46, fx, fy, 16); handDot(c, fx - 40, fy + 46); circle(c, fx, fy, 11); c.fillStyle = INK; c.fill(); } } });
  if (t > L1.ka - .05 && t < L1.tu + .2) inCam(ctx, cam, c => sfxText(c, 'KRESEK', LIP[0] - 95, LIP[1] - 70, 34, inv(L1.ka - .05, L1.ka + .15, t), '#fff', -.12));
  tagSeq(ctx, t, [['HARI KETIGA', ls(1) - .05, L1.di, '#fff', 110], ['KASAR!', L1.ka - .05, L1.tu, '#ffd23a', 124], ['MULAI TEBAL!', L1.tu - .05, null, '#ffd23a', 110]], 290);
});

// ===== 2 "Di cermin juga kelihatan lebih hitam." (sudut pandang cermin)
const L2 = { ce: wt(2, 'cermin'), ke: wt(2, 'kelihatan'), le: wt(2, 'lebih'), hi: wt(2, 'hitam') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 600, y: 1150, z: 2.4 }], [L2.ke, { x: 600, y: 1135, z: 3.3 }, easeInOut], [ls(3), { x: 600, y: 1132, z: 3.6 }, ease]], 2);
  mirrorCam(ctx, () => kamar(ctx, t, cam, { fB: EM(t, [[ls(2) - .2, { eyes: 'normal', mouth: 'flat', look: [0, .55] }], [L2.hi, 'bangga']], 1), budiX: { lean: .03 } }));
  const gk = inv(L2.hi - .1, L2.hi + .25, t); if (gk > 0) { const [sx, sy] = toScreen(cam, LIP[0], LIP[1]); scr(ctx, c => { c.save(); c.globalAlpha = gk; ellipse(c, W - sx, sy + 8, 150, 70); c.lineWidth = 12; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); sparkle(c, W - sx + 150, sy - 50, 40 * gk); }); }
  cerminPOV(ctx);
  tagSeq(ctx, t, [['DI CERMIN', ls(2) - .05, L2.le, '#fff', 110], ['LEBIH HITAM', L2.le - .05, null, '#ffd23a', 112]], 290);
});

// ===== 3a "Masalahnya, dia pakai silet Bapak," ===== 3b "dan Bapak mulai heran siletnya cepat tumpul."
const L3 = { ma: ls(3), pa: wt(3, 'pakai'), si: wt(3, 'silet'), ba: wt(3, 'bapak'), da: wt(3, 'dan'), ba2: wt(3, 'bapak', 0, 1), he: wt(3, 'heran'), sn: wt(3, 'siletnya'), ce: wt(3, 'cepat'), tu: wt(3, 'tumpul') };
SH(ls(3), L3.da, { tr: 'whip' }, (ctx, lt, t) => {
  const lift = easeOut(inv(ls(3) - .1, L3.pa + .2, t));
  const hand = [lerp(KML.razorSpot[0] - 10, BX + 150, lift), lerp(KML.razorSpot[1] - 60, BK - 560, lift)];
  const cam = CKS(t, [[ls(3), { x: 650, y: 1150, z: 2.0 }], [L3.si, { x: 720, y: 1080, z: 2.5 }, easeInOut], [L3.da, { x: 725, y: 1075, z: 2.6 }, ease]], 2);
  kamar(ctx, t, cam, { fB: EM(t, [[ls(3) - .2, 'licik', { look: [.7, -.3] }], [L3.ba, 'cemas', { look: [-.9, 0] }]], 1), sink: { razor: 'hand' },
    armsB: { R: reach(BX, BK, S, 1, hand[0], hand[1], -1), L: idleArms(t, 1).L },
    front: c => { siletDi(c, hand, -.15); const k = inv(L3.ba - .05, L3.ba + .2, t); if (k > 0) { c.save(); c.translate(hand[0] + 40, hand[1] - 190); c.scale(backOut(k), backOut(k)); rrect(c, -10, -36, 230, 72, 14); fillStroke(c, '#fff', 6); text(c, 'PUNYA BAPAK', 105, 0, 30, INK, null, 0); c.restore(); } } });
  tagSeq(ctx, t, [['MASALAHNYA...', ls(3) - .05, L3.si, '#fff', 104], ['SILET BAPAK', L3.si - .05, null, '#ffd23a', 112]], 290);
});
SH(L3.da, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[L3.da, { x: 400, y: 1090, z: 1.45 }], [L3.he, { x: 330, y: 1060, z: 1.6 }, ease], [L3.tu, { x: 250, y: 1040, z: 1.95 }, easeInOut], [ls(4), { x: 245, y: 1035, z: 2.0 }, ease]], 2);
  const ph = [DX + 120, BK - 640], th = Math.sin(t * 10) * 8 * win(t, L3.ce, ls(4) + 1);
  kamar(ctx, t, cam, { door: .95, sink: { razor: false },
    fP: EM(t, [[L3.da - .2, { eyes: 'normal', mouth: 'flat', look: [.6, -.5] }], [L3.he, 'curiga', { look: [.5, -.6] }], [L3.tu, { eyes: 'wide', mouth: 'frown', browAng: -.2, look: [.6, -.6] }]], 4),
    armsP: { R: reach(DX, BK, S, 1, ph[0], ph[1], -1), L: reach(DX, BK, S, 1, ph[0] - 50 + th, ph[1] - 40, 1) },
    fB: EM(t, [[L3.da - .2, 'cemas', { look: [-.9, 0] }]], 1), armsB: { L: reach(BX, BK, S, 1, BX - 40, BK - 300, -1), R: reach(BX, BK, S, 1, BX + 40, BK - 300, 1) },
    front: c => { drawSilet(c, ph[0], ph[1], RZ, .1, { blunt: inv(L3.ce, L3.tu + .2, t) }); handDot(c, ph[0], ph[1]); handDot(c, ph[0] - 50 + th, ph[1] - 40);
      if (t > L3.he) for (let i = 0; i < 2; i++) qmark(c, DX - 40 + i * 110, BK - 860 - i * 30, 70, (i - .5) * .3, inv(L3.he + i * .15, L3.he + i * .15 + .2, t)); } });
  tagSeq(ctx, t, [['BAPAK HERAN', L3.he - .05, L3.sn, '#fff', 110], ['KOK CEPAT TUMPUL?', L3.sn - .05, null, '#ffd23a', 98]], 290);
});

// ===== 4 "Budi makin semangat: nyukur pagi dan malam."
const L4 = { bu: ls(4), se: wt(4, 'semangat'), ny: wt(4, 'nyukur'), pa: wt(4, 'pagi'), ma: wt(4, 'malam') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const n = easeInOut(inv(L4.ma - .3, L4.ma + .2, t));
  const cam = CKS(t, [[ls(4), { x: 720, y: 1000, z: 1.45 }], [L4.pa, { x: 740, y: 990, z: 1.5 }, ease], [ls(5), { x: 745, y: 985, z: 1.55 }, ease]], 2);
  const sw = Math.sin((t - L4.se) * 14), tg = [LIP[0] + sw * 42, LIP[1]], hand = handFor(tg), on = t > L4.se - .2;
  kamar(ctx, t, cam, { night: n, sink: { razor: on ? 'hand' : true },
    kumis: { stub: 1, foam: on ? 1 : 0, cut: .5 + .5 * Math.max(0, sw) }, fB: EM(t, [[ls(4) - .2, 'bangga'], [L4.se, { eyes: 'half', mouth: 'grin', browAng: -.3, look: [0, .4] }]], 1),
    armsB: on ? { R: reach(BX, BK, S, 1, hand[0], hand[1], -1), L: idleArms(t, 1).L } : idleArms(t, 1), front: c => { if (on) siletDi(c, hand); } });
  timeGrade(ctx, n * .6, 'malam');
  tagSeq(ctx, t, [['MAKIN SEMANGAT', L4.se - .05, L4.pa, '#fff', 100], ['PAGI', L4.pa - .05, L4.ma, '#ffd23a', 130], ['MALAM', L4.ma - .05, null, '#9fd3ff', 130]], 290);
});

// ===== 5 "Sampai akhirnya, siletnya disembunyiin Bapak."
const L5 = { sa: ls(5), ak: wt(5, 'akhirnya'), si: wt(5, 'siletnya'), di: wt(5, 'disembunyiin'), ba: wt(5, 'bapak') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 260, y: 1040, z: 1.9 }], [L5.di, { x: 250, y: 1030, z: 2.05 }, ease], [L5.ba - .05, { x: 700, y: 1170, z: 2.1 }, easeInOut], [ls(6), { x: 710, y: 1180, z: 2.2 }, ease]], 2);
  const ins = easeInOut(inv(L5.si, L5.di + .3, t)), pocket = [DX + 40, BK - 520];
  const ph = [lerp(DX + 130, pocket[0], ins), lerp(BK - 620, pocket[1] - 30, ins)];
  const paw = t > L5.ba - .2 ? Math.sin((t - L5.ba) * 12) * 40 : 0;
  kamar(ctx, t, cam, { door: .95, sink: { razor: false },
    fP: EM(t, [[ls(5) - .2, 'datar', { look: [.8, .2] }], [L5.di, 'sombong', { look: [.8, .1] }]], 4),
    armsP: { R: reach(DX, BK, S, 1, ph[0], ph[1], -1), L: idleArms(t, 2).L },
    fB: EM(t, [[ls(5) - .2, 'netral', { look: [.5, .6] }], [L5.ba, 'kaget', { look: [.6, .7] }]], 1),
    armsB: t > L5.ba - .3 ? { R: reach(BX, BK, S, 1, KML.razorSpot[0] - 20 + paw, KML.razorSpot[1] - 30, -1), L: reach(BX, BK, S, 1, BX - 60, BK - 330, -1) } : idleArms(t, 1),
    behind: c => { if (ins < 1) { drawSilet(c, ph[0], ph[1], RZ * .9, .2); handDot(c, ph[0], ph[1]); } else { rrect(c, pocket[0] - 40, pocket[1] - 30, 80, 70, 10); fillStroke(c, KMP.bapakBaju2, 5); drawSilet(c, pocket[0] + 8, pocket[1] - 10, RZ * .5, .15); rrect(c, pocket[0] - 40, pocket[1] - 10, 80, 50, 10); fillStroke(c, KMP.bapakBaju2, 5); } } });
  tagSeq(ctx, t, [['SAMPAI AKHIRNYA...', ls(5) - .05, L5.si, '#fff', 96], ['DISEMBUNYIIN!', L5.di - .05, null, '#ffd23a', 108]], 290);
});

// ===== 6a "Seminggu nggak dicukur, kumis Budi tumbuh lagi. Tipis." ===== 6b "Persis kayak sebulan lalu."
SH(ls(6), L6.pe, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 360, y: 760, z: 1.8 }], [L6.di + .3, { x: 350, y: 745, z: 1.9 }, ease], [L6.ku, { x: 600, y: 1125, z: 3.0 }, easeInOut], [L6.ti - .05, { x: 600, y: 1130, z: 3.2 }, ease], [L6.ti + .3, { x: 600, y: 1133, z: 4.4 }, easeOut], [L6.pe, { x: 600, y: 1133, z: 4.5 }, ease]], 2);
  const day = Math.min(7, 1 + Math.floor(6.99 * inv(ls(6) + .1, L6.di + .4, t)));
  kamar(ctx, t, cam, { cal: day, fB: EM(t, [[ls(6) - .2, 'datar', { look: [-.6, -.5] }], [L6.ku, { eyes: 'normal', mouth: 'flat', look: [0, .6] }], [L6.ti, 'sadar', { look: [0, .5] }]], 1) });
  tagSeq(ctx, t, [['SEMINGGU', ls(6) - .05, L6.ku, '#fff', 120], ['TUMBUH LAGI', L6.tu - .05, L6.ti, '#fff', 110], ['TIPIS.', L6.ti - .05, null, '#9fd3ff', 140]], 290);
});
// polaroid: wajah Budi close-up dengan kumis tertentu
function polaroid(ctx, x, y, rot, label, kumis, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12; rrect(ctx, -230, -260, 460, 580, 10); ctx.fillStyle = '#fffdf6'; ctx.fill(); ctx.shadowColor = 'transparent'; rrect(ctx, -230, -260, 460, 580, 10); fillStroke(ctx, null, 6);
  ctx.save(); rrect(ctx, -200, -230, 400, 420, 4); ctx.clip(); ctx.fillStyle = KMP.tile; ctx.fillRect(-200, -230, 400, 420);
  const s2 = 1700; drawStick(ctx, C(BUDI, { x: 0, y: -20 + .765 * s2 - 40, s: s2, flip: 1, legs: standL, arms: idleArms(t, 1), face: { eyes: 'normal', mouth: 'flat', look: [0, .3] }, kumis, shadow: false })); ctx.restore();
  rrect(ctx, -200, -230, 400, 420, 4); fillStroke(ctx, null, 5); text(ctx, label, 0, 255, 44, INK, null, 0);
  ctx.restore();
}
SH(L6.pe, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bfe6ee'); g.addColorStop(1, '#8fcbdc'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let y = 0; y < H; y += 110) for (let x = (y / 110 % 2) * 55; x < W; x += 110) ctx.fillRect(x, y, 104, 104);
  const zz = 1 + .04 * inv(L6.pe, ls(7), t); scr(ctx, c => { c.translate(540, 900); c.scale(zz, zz); c.translate(-540, -900);
    polaroid(c, 300, 760, -.08, 'SEBULAN LALU', { tipis: 1 }, inv(L6.pe - .05, L6.pe + .25, t), t);
    polaroid(c, 780, 980, .07, 'SEKARANG', { tipis: 1 }, inv(L6.sb - .1, L6.sb + .2, t), t); });
  tagSeq(ctx, t, [['SAMA PERSIS', L6.sb - .05, null, '#ffd23a', 112]], 250);
});

// ===== 7 "Budi bengong: Lho, kok balik?" (cermin)
const L7 = { bu: ls(7), be: wt(7, 'bengong'), lh: wt(7, 'lho'), ba: wt(7, 'balik') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const sh = hitShake(t, [L7.lh], 10);
  const cam = shCam(CKS(t, [[ls(7), { x: 600, y: 1130, z: 2.6 }], [L7.lh, { x: 600, y: 1120, z: 2.9 }, easeOut], [ls(8), { x: 600, y: 1118, z: 3.0 }, ease]], 2), sh);
  mirrorCam(ctx, () => kamar(ctx, t, cam, { fB: EM(t, [[ls(7) - .2, { eyes: 'half', mouth: 'flat', look: [0, .55] }], [L7.lh, 'kaget', { look: [0, .3] }]], 1),
    armsB: t > L7.lh - .1 ? { L: reach(BX, BK, S, 1, BX - 110, BK - 520, 1), R: reach(BX, BK, S, 1, BX + 110, BK - 520, -1) } : idleArms(t, 1) }));
  cerminPOV(ctx);
  tagSeq(ctx, t, [['BENGONG', L7.be - .05, L7.lh, '#fff', 110], ['LHO, KOK BALIK?', L7.lh - .05, null, '#ffd23a', 104]], 290);
});

// ===== 8a "Kata Rani," ===== 8b "silet cuma motong ujungnya. Akarnya di bawah kulit nggak kesentuh sama sekali." (penampang)
const L8 = { ka: ls(8), si: wt(8, 'silet'), cu: wt(8, 'cuma'), mo: wt(8, 'motong'), uj: wt(8, 'ujungnya'), ak: wt(8, 'akarnya'), ba: wt(8, 'bawah'), ku: wt(8, 'kulit'), ng: wt(8, 'nggak'), ke: wt(8, 'kesentuh'), sa: wt(8, 'sama') };
SH(ls(8), L8.si, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 330, y: 1060, z: 1.7 }], [L8.si, { x: 300, y: 1050, z: 1.85 }, ease]], 2);
  const hb = [DX + 150, BK - 600];
  kamar(ctx, t, cam, { door: .95, rx: DX, fR: EM(t, [[ls(8) - .2, { eyes: 'half', mouth: 'smirk', browOne: 1, look: [.8, 0] }]], 3),
    armsR: { R: reach(DX, BK, S, 1, hb[0], hb[1], -1), L: idleArms(t, 2).L }, fB: EM(t, [[ls(8) - .2, 'sadar', { look: [-.8, 0] }]], 1),
    front: c => { c.save(); c.translate(hb[0], hb[1]); c.rotate(-.5); rrect(c, -8, -150, 16, 150, 6); fillStroke(c, '#ff7fb6', 4); rrect(c, -10, -190, 20, 44, 4); fillStroke(c, '#fff', 4); c.restore(); handDot(c, hb[0], hb[1]); } });
  tagSeq(ctx, t, [['KATA RANI', ls(8) - .05, null, '#fff', 112]], 290);
});
SH(L8.si, ls(9), { tr: 'portal', zoomOut: { x: 540, y: 960, r: 300 } }, (ctx, lt, t) => {
  const rx = lerp(-250, 1350, easeInOut(inv(L8.cu - .1, L8.uj + .3, t)));
  const zz = 1 + .06 * inv(L8.ak, ls(9), t);
  scr(ctx, c => { c.translate(540, 1100); c.scale(zz, zz); c.translate(-540, -1100);
    penampangKulit(c, { t, rx, root: win(t, L8.ak - .05, ls(9) + 1, .2), check: inv(L8.ke - .05, L8.ke + .5, t) });
    if (rx < 1300) drawSilet(c, rx - 204 * 1.5, PK.surf - 20, 1.5, Math.PI / 2);
    const lk = inv(L8.ak - .05, L8.ak + .2, t); if (lk > 0) { c.save(); c.globalAlpha = lk; text(c, 'AKAR', PK.hx[1], PK.bulb + 150, 60, '#fff', INK, 10); c.restore(); } });
  tagSeq(ctx, t, [['CUMA UJUNGNYA', L8.cu - .05, L8.ak, '#fff', 104], ['DI BAWAH KULIT', L8.ba - .05, L8.ng, '#fff', 100], ['NGGAK KESENTUH', L8.ng - .05, null, '#7dff9a', 104]], 300);
});

// ===== 9 "Ujung rambut yang tadinya runcing jadi tumpul, makanya kerasa kasar dan kelihatan lebih hitam." (makro satu helai)
const L9 = { uj: ls(9), ru: wt(9, 'runcing'), ja: wt(9, 'jadi'), tu: wt(9, 'tumpul'), ma: wt(9, 'makanya'), ke: wt(9, 'kerasa'), ka: wt(9, 'kasar'), kl: wt(9, 'kelihatan'), le: wt(9, 'lebih'), hi: wt(9, 'hitam') };
SH(ls(9), ls(10), { tr: 'portal', zoomOut: { x: 540, y: 960, r: 260 } }, (ctx, lt, t) => {
  makroBG(ctx, t);
  const cut = t > L9.ja + .15 ? 1 : 0, hx = lerp(540, 680, easeInOut(inv(L9.kl - .1, L9.kl + .4, t)));
  const zz = 1 + .05 * inv(ls(9), ls(10), t);
  scr(ctx, c => { c.translate(540, 1000); c.scale(zz, zz); c.translate(-540, -1000);
    // helai pembanding (asli, runcing) muncul saat "kelihatan"
    const ck = inv(L9.kl - .1, L9.kl + .3, t); if (ck > 0) { c.save(); c.globalAlpha = ck; drawHelai(c, 330, 1750, { h: 1050, w: 70 }); text(c, 'ASLI', 330, 1600, 48, '#fff', INK, 8); c.restore(); }
    drawHelai(c, hx, 1750, { h: 1050, w: 70, cut, dark: t > L9.le });
    if (ck > 0) { c.save(); c.globalAlpha = ck; text(c, 'DICUKUR', hx, 1600, 48, '#ffd23a', INK, 8); c.restore(); }
    // potongan atas terbang
    const fk = inv(L9.ja + .1, L9.ja + .9, t); if (fk > 0 && fk < 1) { c.save(); c.translate(hx + fk * 380, 700 - fk * 200 + fk * fk * 600); c.rotate(fk * 3); c.globalAlpha = 1 - fk; drawHelai(c, 0, 0, { h: 440, w: 60 }); c.restore(); }
    // silet menyapu saat "jadi"
    const sk = inv(L9.ja - .3, L9.ja + .3, t); if (sk > 0 && sk < 1) drawSilet(c, lerp(-300, 1100, sk) - 300, 1140, 1.5, Math.PI / 2);
    // panah runcing
    const rk = win(t, L9.ru - .05, L9.ja, .15); if (rk > 0) { c.save(); c.globalAlpha = rk; line(c, hx + 180, 760, hx + 40, 720, 12, '#ffd23a'); path(c, [[hx + 20, 712], [hx + 70, 690], [hx + 64, 744]]); fillStroke(c, '#ffd23a', 4); c.restore(); }
    // jari meraba ujung tumpul
    const jk = easeOut(inv(L9.ke - .2, L9.ka, t)) * (1 - easeInOut(inv(L9.kl - .2, L9.kl + .2, t)));
    if (jk > 0) { const top = 1750 - 1050 * (1 - .42); drawJariBesar(c, lerp(1250, hx + 30, jk) + Math.sin(t * 20) * 6 * (t > L9.ka ? 1 : 0), top - 70, 1, -.15);
      if (t > L9.ka) for (let i = 0; i < 5; i++) { const a = -2.6 + i * .35; line(c, hx + Math.cos(a) * 80, top + Math.sin(a) * 80, hx + Math.cos(a) * 130, top + Math.sin(a) * 130, 9, '#ffd23a'); } }
    const gk = inv(L9.hi - .05, L9.hi + .25, t); if (gk > 0 && cut) { c.save(); c.globalAlpha = gk; ellipse(c, hx, 1750 - 1050 * .58, 90, 50); c.lineWidth = 10; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); } });
  tagSeq(ctx, t, [['RUNCING', L9.ru - .05, L9.ja, '#fff', 120], ['TUMPUL', L9.tu - .05, L9.ke, '#ffd23a', 130], ['KASAR', L9.ka - .05, L9.kl, '#ffd23a', 130], ['LEBIH HITAM', L9.le - .05, null, '#fff', 112]], 290);
});

// ===== 10a "Kumis tebal itu urusan umur." ===== 10b "Foto Bapak seumuran Budi? Kumisnya juga tipis."
const L10 = { ku: ls(10), te: wt(10, 'tebal'), ur: wt(10, 'urusan'), um: wt(10, 'umur'), fo: wt(10, 'foto'), ba: wt(10, 'bapak'), se: wt(10, 'seumuran'), bu: wt(10, 'budi'), km: wt(10, 'kumisnya'), ju: wt(10, 'juga'), ti: wt(10, 'tipis') };
SH(ls(10), L10.fo, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 200, y: 1110, z: 2.6 }], [L10.ur - .05, { x: 360, y: 1060, z: 1.5 }, easeInOut], [L10.fo, { x: 370, y: 1055, z: 1.55 }, ease]], 2);
  const st = Math.sin(t * 9) * 14 * (t < L10.ur ? 1 : 0);
  kamar(ctx, t, cam, { door: .95, fP: EM(t, [[ls(10) - .2, 'bangga']], 4), armsP: t < L10.ur ? { R: reach(DX, BK, S, 1, DX + 60 + st, BK - 430, -1), L: idleArms(t, 2).L } : idleArms(t, 2),
    fB: EM(t, [[ls(10) - .2, 'datar', { look: [-.9, -.1] }]], 1) });
  tagSeq(ctx, t, [['KUMIS TEBAL', ls(10) - .05, L10.ur, '#fff', 112], ['URUSAN UMUR', L10.ur - .05, null, '#ffd23a', 112]], 290);
});
SH(L10.fo, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c68a55'); g.addColorStop(1, '#8a5a34'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(60,30,10,.25)'; ctx.lineWidth = 6; for (let y = 40; y < H; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(300, y + 20, 700, y - 20, W, y + 10); ctx.stroke(); }
  const zk = easeInOut(inv(L10.km - .2, L10.ti + .3, t)), z = lerp(1, 2.3, zk);
  scr(ctx, c => { c.translate(540, lerp(900, 1020, zk)); c.scale(z, z); c.translate(-540, -900);
    drawFotoLama(c, 540, 860, 560, 700, -.04, cc => { const s2 = 1250; drawStick(cc, C(BAPAK, { cols: ['#b9935f', '#a8865a'], x: 0, y: -80 + .765 * s2 - 60, s: s2, flip: 1, legs: standL, arms: idleArms(t, 2), sepia: true, kumis: { tebal: 0, tipis: 1 }, face: { eyes: 'normal', mouth: 'smile', look: [0, 0] }, shadow: false })); }, 'BAPAK, DULU');
    const ak = inv(L10.km - .05, L10.km + .3, t); if (ak > 0) { c.save(); c.globalAlpha = ak; ellipse(c, 537, 785, 95, 40); c.lineWidth = 7; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); } });
  tagSeq(ctx, t, [['SEUMURAN BUDI', L10.se - .05, L10.km, '#fff', 104], ['JUGA TIPIS', L10.ju - .05, null, '#ffd23a', 120]], 260);
});

// ===== 11a "Besoknya, Budi beli silet sendiri." ===== 11b "Soalnya," -> loop
const L11 = { be: ls(11), bu: wt(11, 'budi'), bl: wt(11, 'beli'), si: wt(11, 'silet'), se: wt(11, 'sendiri'), so: wt(11, 'soalnya') };
SH(ls(11), L11.so, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 620, y: 1100, z: 1.8 }], [L11.bl, { x: 640, y: 1060, z: 2.05 }, easeOut], [L11.so, { x: 640, y: 1055, z: 2.15 }, ease]], 2);
  const up = easeOut(inv(L11.bl - .3, L11.bl + .15, t)), pk = [BX + 150, lerp(BK - 300, BK - 560, up)];
  kamar(ctx, t, cam, { fB: EM(t, [[ls(11) - .2, 'netral'], [L11.bl, 'sombong', { look: [.6, -.2] }]], 1),
    armsB: { R: reach(BX, BK, S, 1, pk[0] - 10, pk[1] - 20, -1), L: idleArms(t, 1).L },
    front: c => { drawPaketSilet(c, pk[0], pk[1] + 60, .55, { rot: .08 }); handDot(c, pk[0] - 10, pk[1] - 20); } });
  tagSeq(ctx, t, [['BESOKNYA', ls(11) - .05, L11.bl, '#fff', 112], ['BELI SENDIRI', L11.bl - .05, null, '#ffd23a', 112]], 290);
});
SH(L11.so, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));

// ---------- Fakta Unik: "Motor harus dipanasin lama tiap pagi?" (~62 dtk, tanpa CTA) ----------
// Standar naskah 9-12: kebiasaan yang hampir semua pemotor lakukan + uji banding (dua motor, bensin sebotol sama persis; motor dipanasin 15 menit vs semenit lalu jalan pelan).
// Latar: garasi (garasiBG env_motor) + jalan (jalanBG env_ac) + papan (papanBG env_ac). Rani dari env_nasi.
// Loop: shot terakhir = hook dengan waktu negatif (Rani mulai jalan, motor Budi berasap di garasi), frame terakhir = frame 0.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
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
const EF = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false, idleBlink: false }));
const EM = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed, saccade: false }));
const EC = (t, keys, seed) => (gapCheck(keys, seed), exprTrack(t, keys, { seed }));
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104) => scr(ctx, c => popText(c, str, 540, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 300) => list.forEach(([str, a, b, col, size, yy]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', yy || y, size || 104));
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
const mono = keys => { for (let i = 1; i < keys.length; i++) if (keys[i][0] <= keys[i - 1][0]) keys[i][0] = keys[i - 1][0] + .04; return keys; };
const hitShake = (t, hits, amp = 14) => { let a = 0; hits.forEach(h => { const d = t - h; if (d > 0 && d < .25) a = Math.max(a, amp * (1 - d / .25)); }); return a ? shake(t, a, 3, 1) : [0, 0]; };
const shCam = (cam, sh) => Object.assign({}, cam, { x: cam.x + sh[0] / cam.z, y: cam.y + sh[1] / cam.z });
const handDot = (ctx, x, y) => { circle(ctx, x, y, .03 * S * 1.05); ctx.fillStyle = INK; ctx.fill(); };
// raih titik dunia untuk tokoh yang condong (lean)
function reachLean(px, py, s, flip, wx, wy, lean = 0, bend = 1) { const a = (wx - px) / (s * flip), b = (wy - py) / s, c = Math.cos(-lean), d = Math.sin(-lean); return { ik: [a * c - b * d, a * d + b * c], bend }; }

const S = 480, G = MTL.ground, MS = MTL.ms, RS = MTL.rs, ROAD = MTL.road;
const BUDIH = C(BUDI, { hat: hatHelmM(MTP.helmB) }), RANIH = C(RANI, { hat: hatHelmM(MTP.helmR) });
const sitL = { L: [-1.25, 1.25], R: [1.25, -1.25] };
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}, gy = G) {
  drawStick(ctx, C(P, Object.assign({ x, y: gy, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// pengendara di atas motor (menghadap kanan). o: { bounce, arms, lean, idle }
function rider(ctx, t, P, mx, gy, face, o = {}) {
  const b = o.bounce || 0, sh = o.idle ? Math.sin(t * 55) * 2 * o.idle : 0, seatY = gy + b + sh - 212 * MS, figY = seatY + .27 * RS;
  const bar = [mx + 140 * MS, gy - 330 * MS + b + sh];
  drawStick(ctx, C(P, { x: mx - 20, y: figY, s: RS, flip: 1, armLen: 1.4, legs: sitL, shadow: false, lean: o.lean == null ? .05 : o.lean,
    arms: o.arms || { R: reach(mx - 20, figY, RS, 1, bar[0], bar[1], -1), L: reach(mx - 20, figY, RS, 1, bar[0] - 8, bar[1] + 8, 1) }, face }));
  return { figY, bar };
}
const motB = (ctx, x, gy, t, o = {}) => drawMotorM(ctx, x, gy, MS, Object.assign({ col: MTP.motB, colDk: MTP.motBDk, t }, o));
const motR = (ctx, x, gy, t, o = {}) => drawMotorM(ctx, x, gy, MS, Object.assign({ col: MTP.motR, colDk: MTP.motRDk, t }, o));
const MB = MTL.motB[0], MR = MTL.motR[0];
const inset = (ctx, a, f) => { if (a <= 0) return; scr(ctx, c => { c.save(); c.globalAlpha = clamp(a * 2); f(c, .7 + .3 * easeOut(a)); c.restore(); }); };
const gaugeIn = (ctx, x, y, s, v, label, a = 1, blink = 0, t = 0) => inset(ctx, a, (c, k) => drawFuelGauge(c, x, y, s * k, { v, label, blink, t }));
const swIn = (ctx, x, y, s, sec, label, a = 1, col) => inset(ctx, a, (c, k) => drawStopwatch(c, x, y, s * k, { sec, label, col }));
const speedLines = (ctx, x, y, t, a = 1) => { for (let i = 0; i < 4; i++) { const q = ((t * 3 + i / 4) % 1); line(ctx, x - q * 300, y - i * 45, x - 80 - q * 300, y - i * 45, 7, `rgba(255,255,255,${.8 * a * (1 - q)})`); } };

// ===== 0 HOOK: "Rani udah jalan dari tadi, motor Budi masih dipanasin di garasi."
// Waktu negatif (shot loop): Rani mulai menjalankan motor dari depan pagar; motor Budi sudah berasap. tl = 0: Rani sedang menjauh, Budi duduk menunggu.
const H0 = { ud: wt(0, 'udah'), ja: wt(0, 'jalan'), ta: wt(0, 'tadi'), mo: wt(0, 'motor'), ma: wt(0, 'masih'), di: wt(0, 'dipanasin'), ga: wt(0, 'garasi') };
const raniGo = tl => tl < -1.5 ? MR : MR + 40 * (tl + 1.5) * (tl + 1.5) + 60 * Math.max(0, tl) * Math.max(0, tl) * Math.max(0, tl);
function hookScene(ctx, tl) {
  const te = tl + 100;
  const cam = CKS(tl, [[-2, { x: 830, y: 1330, z: 1.15 }], [0, { x: 830, y: 1330, z: 1.15 }, ease], [H0.ta, { x: 840, y: 1330, z: 1.2 }, ease], [H0.mo - .1, { x: MB - 20, y: 1330, z: 1.5 }, easeInOut], [ls(1), { x: MB - 30, y: 1320, z: 1.58 }, ease]], 2);
  garasiBG(ctx, te, cam, { hari: 'SELASA' });
  const rx = raniGo(tl), moving = tl > -1.5;
  motB(ctx, MB, G, te, { idle: 1, smoke: 1 });
  rider(ctx, te, BUDIH, MB, G, EM(tl, [[-9, { eyes: 'half', mouth: 'flat', look: [.9, .2] }], [H0.ma, 'sombong', { look: [.3, .1] }]], 1), { idle: 1,
    arms: tl > H0.ma ? { L: [.9, -2.1], R: [.9, -2.1] } : null });
  motR(ctx, rx, G, te, { wheel: (rx - MR) / (62 * MS), idle: moving ? 0 : .4 });
  rider(ctx, te, RANIH, rx, G, EM(tl, [[-9, { eyes: 'normal', mouth: 'smile', look: [.8, 0] }]], 2), { lean: moving ? .1 : .05 });
  if (moving) speedLines(ctx, rx - 240, G - 150, te, inv(-1.2, -.6, tl));
  if (tl >= 0) inCam(ctx, cam, c => { const k = win(tl, H0.di - .2, ls(1) + 1, .15); if (k > 0) sfxText(c, 'BRUM BRUM', MB - 330, G - 330, 56, k, '#fff', -.1); });
  if (tl >= 0) tagSeq(ctx, tl, [['RANI UDAH JALAN', H0.ud - .05, H0.mo, '#fff', 100], ['MASIH DIPANASIN', H0.ma - .05, null, '#ffd23a', 104]], 300);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 'Budi: "Motor itu kayak orang, harus pemanasan dulu, 15 menit!"'
const T1 = { bu: ls(1), mo: wt(1, 'motor'), ka: wt(1, 'kayak'), or: wt(1, 'orang'), ha: wt(1, 'harus'), pe: wt(1, 'pemanasan'), n15: wt(1, '15'), me: wt(1, 'menit') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: MB - 30, y: 1300, z: 1.58 }], [T1.or, { x: MB - 10, y: 1290, z: 1.62 }, ease], [T1.n15 - .1, { x: 920, y: 1300, z: 1.25 }, easeInOut], [ls(2), { x: 925, y: 1300, z: 1.27 }, ease]], 2);
  garasiBG(ctx, t, cam, { hari: 'SELASA' });
  const str = win(t, T1.or - .1, T1.n15, .2), wig = Math.sin(t * 6) * .25;
  motB(ctx, MB, G, t, { idle: 1, smoke: 1 });
  rider(ctx, t, BUDIH, MB, G, EM(t, [[ls(1) - .2, 'bangga', { look: [.4, 0] }], [T1.or, { eyes: 'happy', mouth: 'o', browUp: .4 }], [T1.n15, 'sombong', { look: [.8, 0] }]], 1), { idle: 1,
    arms: str > 0 ? { L: reach(MB - 20, G - 212 * MS + .27 * RS, RS, 1, MB - 120 + wig * 80, G - 212 * MS + .27 * RS - 1.3 * RS, -1), R: reach(MB - 20, G - 212 * MS + .27 * RS, RS, 1, MB + 70 + wig * 80, G - 212 * MS + .27 * RS - 1.3 * RS, 1) } : (t > T1.n15 ? { R: reach(MB - 20, G - 212 * MS + .27 * RS, RS, 1, MB + 140, G - 560, -1), L: [.9, -2.1] } : null), lean: str > 0 ? wig * .3 : .05 });
  motR(ctx, MR, G, t, {});
  tokoh(ctx, t, RANIH, MR + 240, EM(t, [[ls(1) - .2, 'datar', { look: [-.9, 0] }]], 2), null, -1);
  swIn(ctx, 540, 1620, 1, 15 * 60 * inv(T1.n15 - .1, T1.me + .5, t) / 15, '15 MENIT', inv(T1.n15 - .1, T1.n15 + .2, t));
  tagSeq(ctx, t, [['KAYAK ORANG', T1.ka - .05, T1.ha, '#fff', 110], ['HARUS PEMANASAN', T1.ha - .05, T1.n15, '#ffd23a', 100]], 300);
});

// ===== 2 "Rani cuma nyalain semenit, terus langsung jalan pelan."
const T2 = { ra: ls(2), cu: wt(2, 'cuma'), ny: wt(2, 'nyalain'), se: wt(2, 'semenit'), te: wt(2, 'terus'), la: wt(2, 'langsung'), ja: wt(2, 'jalan'), pe: wt(2, 'pelan') };
const rx2 = t => MR + Math.max(0, t - T2.la) * 260;
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const rx = rx2(t), cam = CKS(t, [[ls(2), { x: MR, y: 1320, z: 1.45 }], [T2.la, { x: MR + 40, y: 1320, z: 1.45 }, ease], [ls(3), { x: rx2(ls(3)) + 60, y: 1320, z: 1.35 }, easeInOut]], 2);
  garasiBG(ctx, t, cam, { hari: 'SELASA' });
  motB(ctx, MB, G, t, { idle: 1, smoke: 1 });
  const on = t > T2.ny;
  motR(ctx, rx, G, t, { wheel: (rx - MR) / (62 * MS), idle: on && t < T2.la ? .4 : 0, smoke: on && t < T2.la ? .25 : 0 });
  rider(ctx, t, RANIH, rx, G, EM(t, [[ls(2) - .2, 'netral', { look: [.8, .1] }], [T2.la, 'lega', { look: [.8, 0] }]], 2), { lean: t > T2.la ? .1 : .05 });
  if (t > T2.la) speedLines(ctx, rx - 240, G - 150, t, .6);
  if (on && t < T2.ny + .5) inCam(ctx, cam, c => sfxText(c, 'BRRM', rx - 250, G - 440, 56, inv(T2.ny, T2.ny + .1, t) * (1 - inv(T2.ny + .35, T2.ny + .5, t)), '#fff', -.1));
  swIn(ctx, 540, 1620, 1, 60 * inv(T2.ny, T2.se + .3, t), '1 MENIT', win(t, T2.ny - .1, T2.la, .2), '#3a8bff');
  tagSeq(ctx, t, [['CUMA SEMENIT', T2.cu - .05, T2.la, '#fff', 106], ['LANGSUNG JALAN PELAN', T2.la - .05, null, '#9fd3ff', 80]], 300);
});

// ===== 3 'Budi yakin: "Seminggu lagi, mesinmu pasti rewel."'
const T3 = { bu: ls(3), ya: wt(3, 'yakin'), se: wt(3, 'seminggu'), la: wt(3, 'lagi'), me: wt(3, 'mesinmu'), pa: wt(3, 'pasti'), re: wt(3, 'rewel') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: MB + 90, y: 1260, z: 1.45 }], [T3.re, { x: MB + 100, y: 1240, z: 1.52 }, ease], [ls(4), { x: MB + 100, y: 1240, z: 1.54 }, ease]], 2);
  garasiBG(ctx, t, cam, { hari: 'SELASA' });
  motB(ctx, MB, G, t, { idle: 1, smoke: 1 });
  rider(ctx, t, BUDIH, MB, G, EM(t, [[ls(3) - .2, 'sombong', { look: [.8, -.2] }], [T3.pa, 'licik', { look: [.8, -.3] }]], 1), { idle: 1,
    arms: { R: reach(MB - 20, G - 212 * MS + .27 * RS, RS, 1, MB + 150, G - 600, -1), L: [.9, -2.1] } });
  // balon pikiran: motor Rani batuk-batuk
  const bk = backOut(inv(T3.me - .2, T3.me + .2, t));
  if (bk > 0) inCam(ctx, cam, c => { const bx = MB + 230, by = G - 590; c.save(); c.translate(bx, by); c.scale(bk * .8, bk * .8);
    ellipse(c, 0, 0, 230, 150); fillStroke(c, '#fff', 7); for (const [cx, cy, r] of [[-170, 150, 26], [-210, 200, 16]]) { circle(c, cx, cy, r); fillStroke(c, '#fff', 6); }
    drawMotorM(c, 10, 90, .55, { col: MTP.motR, colDk: MTP.motRDk, t, idle: .6, sputter: inv(T3.pa, T3.re, t), face: { eyes: 'x', mouth: 'wobble' } }); c.restore(); });
  tagSeq(ctx, t, [['SEMINGGU LAGI', T3.se - .05, T3.pa, '#fff', 106], ['PASTI REWEL!', T3.pa - .05, null, '#ff8a5a', 112]], 300);
});

// ===== 4 "Senin, dua motor diisi bensin eceran sebotol, sama persis." (warung bensin pinggir jalan)
const T4 = { se: ls(4), du: wt(4, 'dua'), mo: wt(4, 'motor'), di: wt(4, 'diisi'), be: wt(4, 'bensin'), ec: wt(4, 'eceran'), sb: wt(4, 'sebotol'), sa: wt(4, 'sama'), pe: wt(4, 'persis') };
const W4 = { b: 560, r: 1150, rack: 855, bx: 470, rx: 1250 };
const fuel4 = t => .08 + .92 * easeInOut(inv(T4.di, T4.sb + .4, t));
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 850, y: 1250, z: .95 }], [T4.di, { x: 850, y: 1270, z: 1.0 }, ease], [ls(5), { x: 850, y: 1270, z: 1.02 }, ease]], 2);
  jalanBG(ctx, t, cam);
  drawRakBensin(ctx, W4.rack, ROAD - 140, .75, { taken: true });
  const pour = inv(T4.di - .3, T4.di + .1, t) * (1 - inv(T4.sa, T4.sa + .3, t)), lv = 1 - inv(T4.di, T4.sb + .4, t);
  const tb = [W4.b + 40, ROAD - 330], tr = [W4.r - 160, ROAD - 330];
  tokoh(ctx, t, BUDI, W4.bx, EM(t, [[ls(4) - .2, 'netral', { look: [.8, .3] }], [T4.sa, 'bangga']], 1), { R: reach(W4.bx, ROAD - 40, S, 1, tb[0] - 30, tb[1] - 20, 1), L: idleArms(t, 1).L }, 1, {}, ROAD - 40);
  tokoh(ctx, t, RANI, W4.rx, EM(t, [[ls(4) - .2, 'netral', { look: [-.8, .3] }], [T4.sa, 'datar', { look: [-.8, .1] }]], 2), { R: reach(W4.rx, ROAD - 40, S, -1, tr[0] + 120, tr[1] - 20, 1), L: idleArms(t, 2).L }, -1, {}, ROAD - 40);
  motB(ctx, W4.b, ROAD, t); motR(ctx, W4.r, ROAD, t);
  drawBotolBensin(ctx, tb[0], tb[1], .55, { level: lv, rot: lerp(.2, 2.3, pour) }); handDot(ctx, tb[0] - 30, tb[1] - 20);
  drawBotolBensin(ctx, tr[0] + 100, tr[1], .55, { level: lv, rot: lerp(-.2, -2.3, pour) }); handDot(ctx, tr[0] + 120, tr[1] - 20);
  if (pour > .8) for (const [x, y] of [[tb[0] + 70, tb[1] + 40], [tr[0] + 30, tr[1] + 40]]) { line(ctx, x, y, x, ROAD - 200, 9, MTP.bensin); }
  scr(ctx, c => drawKalenderHari(c, 540, 1620, .9, 'SENIN', win(t, ls(4) - .05, T4.di, .2)));
  gaugeIn(ctx, 290, 1640, .9, fuel4(t), 'BUDI', inv(T4.di - .2, T4.di + .1, t)); gaugeIn(ctx, 790, 1640, .9, fuel4(t), 'RANI', inv(T4.di - .2, T4.di + .1, t));
  tagSeq(ctx, t, [['BENSIN ECERAN SEBOTOL', T4.be - .05, T4.sa, '#fff', 76], ['SAMA PERSIS', T4.sa - .05, null, '#ffd23a', 112]], 300);
});

// ===== 5 "Tiap pagi, motor Budi brum-brum di tempat, sementara Budi sarapan."
const T5 = { ti: ls(5), pa: wt(5, 'pagi'), mo: wt(5, 'motor'), br: wt(5, 'brumbrum'), te: wt(5, 'tempat'), se: wt(5, 'sementara'), bu: wt(5, 'budi', 0, 1), sa: wt(5, 'sarapan') };
const HARI5 = ['SELASA', 'RABU', 'KAMIS'];
const fuelB = t => t < ls(5) ? 1 : t < ls(6) ? 1 - .82 * inv(ls(5), ls(6), t) : Math.max(0, .18 - .18 * inv(ls(6), wt(6, 'mogok'), t));
const BANGKU = [1120, G];
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: MB, y: 1300, z: 1.4 }], [T5.br, { x: MB - 40, y: 1310, z: 1.55 }, easeOut], [T5.se, { x: 920, y: 1290, z: 1.2 }, easeInOut], [ls(6), { x: 925, y: 1290, z: 1.22 }, ease]], 2);
  const day = Math.min(2, Math.floor(inv(ls(5), ls(6), t) * 3));
  garasiBG(ctx, t, cam, { hari: HARI5[day] });
  motB(ctx, MB, G, t, { idle: 1, smoke: 1 });
  // Budi duduk di bangku makan
  drawBangku(ctx, BANGKU[0], BANGKU[1], .8);
  const seat = BANGKU[1] - 230 * .8, fy = seat + .27 * S, chew = Math.abs(Math.sin(t * 9)) * win(t, T5.se, ls(6) + 1, .1);
  const plate = [BANGKU[0] + 90, fy - .5 * S];
  drawStick(ctx, C(BUDI, { x: BANGKU[0], y: fy, s: S, flip: 1, armLen: 1.4, legs: sitL, shadow: false, lean: .04,
    arms: { L: reach(BANGKU[0], fy, S, 1, plate[0] - 40, plate[1] + 10, -1), R: reach(BANGKU[0], fy, S, 1, plate[0] - 20 - 40 * chew, plate[1] - 60 - 60 * chew, 1) },
    face: EM(t, [[ls(5) - .2, { eyes: 'happy', mouth: 'smile' }], [T5.sa, { eyes: 'happy', mouth: 'o', look: [.5, .4] }]], 1) }));
  { const px = plate[0], py = plate[1] + 30; ellipse(ctx, px, py, 60, 12); fillStroke(ctx, '#f7f7f2', 5); ctx.beginPath(); ctx.moveTo(px - 42, py - 2); ctx.quadraticCurveTo(px, py - 50, px + 42, py - 2); ctx.closePath(); fillStroke(ctx, '#fffdf2', 5); }
  inCam(ctx, cam, c => { const k = win(t, T5.br - .1, ls(6) + 1, .15); if (k > 0) sfxText(c, 'BRUM BRUM', MB - 120, G - 380 + Math.sin(t * 10) * 6, 60, k, '#fff', -.1); });
  scr(ctx, c => drawKalenderHari(c, 280, 1640, .8, HARI5[day], 1));
  gaugeIn(ctx, 790, 1640, .9, fuelB(t), 'BUDI', inv(ls(5), ls(5) + .3, t));
  tagSeq(ctx, t, [['TIAP PAGI', ls(5) - .05, T5.br, '#fff', 112], ['BRUM-BRUM DI TEMPAT', T5.br - .05, T5.se, '#ffd23a', 78], ['SAMBIL SARAPAN', T5.se - .05, null, '#fff', 104]], 300);
});

// ===== 6 "Kamis, motor Budi mogok di tengah jalan. Bensinnya habis duluan."
const T6 = { ka: ls(6), mo: wt(6, 'motor'), mg: wt(6, 'mogok'), te: wt(6, 'tengah'), be: wt(6, 'bensinnya'), ha: wt(6, 'habis'), du: wt(6, 'duluan') };
const V6 = 420, STOP6 = T6.mg + .5;
const bx6 = t => 300 + V6 * (Math.min(t, T6.mg) - ls(6)) + (t > T6.mg ? V6 * (Math.min(t, STOP6) - T6.mg) * (1 - .5 * inv(T6.mg, STOP6, Math.min(t, STOP6)) ) : 0);
const STALL = bx6(STOP6 + 1);
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const bx = bx6(t), moving = t < STOP6, bounce = moving ? Math.sin(t * 9) * 3 : 0;
  const cam = { x: bx + 80 + Math.sin(t * 1.3) * 8, y: 1300, z: lerp(1.05, 1.3, easeInOut(inv(T6.mg, T6.be, t))), r: 0 };
  jalanBG(ctx, t, cam);
  const jolt = t > T6.mg && t < T6.mg + .4 ? Math.sin(inv(T6.mg, T6.mg + .4, t) * Math.PI) * .2 : 0;
  motB(ctx, bx, ROAD, t, { wheel: bx / (62 * MS), bounce, sputter: win(t, T6.mg - .4, STOP6 + .3, .1) });
  rider(ctx, t, BUDIH, bx, ROAD, EM(t, [[ls(6) - .2, 'netral', { look: [.8, 0] }], [T6.mg, 'kaget', { look: [.6, .2] }], [T6.ha, 'sadar', { look: [-.3, .6] }]], 1), { bounce, lean: .05 + jolt });
  if (moving) speedLines(ctx, bx - 240, ROAD - 150, t, 1 - inv(T6.mg, STOP6, t));
  if (t > T6.mg) inCam(ctx, cam, c => sfxText(c, 'TEK.. TEK..', bx - 280, ROAD - 420, 52, inv(T6.mg, T6.mg + .15, t) * (1 - inv(T6.be - .2, T6.be, t)), '#fff', -.1));
  scr(ctx, c => drawKalenderHari(c, 540, 1640, .9, 'KAMIS', win(t, ls(6) - .05, T6.mg, .2)));
  gaugeIn(ctx, 540, 1640, 1.05, fuelB(t), 'BUDI', inv(T6.be - .2, T6.be + .1, t), inv(T6.ha - .1, T6.ha, t), t);
  tagSeq(ctx, t, [['MOGOK!', T6.mg - .05, T6.be, '#ff5a5a', 130], ['BENSIN HABIS DULUAN', T6.be - .05, null, '#ffd23a', 80]], 300);
});

// ===== 7 "Motor Rani lewat, mesinnya masih halus."
const T7 = { mo: ls(7), ra: wt(7, 'rani'), le: wt(7, 'lewat'), me: wt(7, 'mesinnya'), ma: wt(7, 'masih'), ha: wt(7, 'halus') };
const RSTOP = STALL + 520;
const rx7 = t => lerp(STALL - 900, RSTOP, easeOut(inv(ls(7) - .3, ls(8) + .1, t)));
const fuelR = t => t < T4.sb + .4 ? fuel4(t) : .55;
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const rx = rx7(t), cam = CKS(t, [[ls(7), { x: STALL + 30, y: 1300, z: 1.05 }], [T7.ha, { x: STALL + 220, y: 1300, z: 1.1 }, easeInOut], [ls(8), { x: STALL + 230, y: 1300, z: 1.12 }, ease]], 2);
  jalanBG(ctx, t, cam);
  const bxs = STALL - 260;
  motB(ctx, STALL, ROAD, t);
  tokoh(ctx, t, BUDIH, bxs, EM(t, [[ls(7) - .2, 'sadar', { look: [-.8, 0] }], [T7.le, 'kaget', { look: [.8, 0] }]], 1), { L: reach(bxs, ROAD, S, 1, STALL - 60, ROAD - 330, -1), R: idleArms(t, 1).R }, 1, {}, ROAD);
  const vb = Math.sin(t * 9) * 2;
  motR(ctx, rx, ROAD, t, { wheel: rx / (62 * MS), bounce: vb, idle: .15 });
  rider(ctx, t, RANIH, rx, ROAD, EM(t, [[ls(7) - .2, 'lega', { look: [-.5, 0] }]], 2), { bounce: vb });
  speedLines(ctx, rx - 240, ROAD - 150, t, 1 - inv(ls(8) - .4, ls(8), t));
  gaugeIn(ctx, 290, 1640, .9, 0, 'BUDI', 1, 1, t); gaugeIn(ctx, 790, 1640, .9, fuelR(t), 'RANI', inv(T7.me - .2, T7.me + .1, t));
  tagSeq(ctx, t, [['MASIH HALUS', T7.ma - .05, null, '#9fd3ff', 116]], 300);
});

// ===== 8 "Budi nempelin kuping ke mesin Rani. Nggak ada suara aneh sama sekali."
const T8 = { bu: ls(8), ne: wt(8, 'nempelin'), ku: wt(8, 'kuping'), me: wt(8, 'mesin'), ng: wt(8, 'nggak'), su: wt(8, 'suara'), an: wt(8, 'aneh'), se: wt(8, 'sekali') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: RSTOP - 80, y: 1330, z: 1.5 }], [T8.ku, { x: RSTOP - 140, y: 1360, z: 1.85 }, easeInOut], [ls(9), { x: RSTOP - 140, y: 1360, z: 1.9 }, ease]], 2);
  jalanBG(ctx, t, cam);
  const bend = easeInOut(inv(T8.ne - .2, T8.ku + .1, t)), bxs = lerp(RSTOP - 470, RSTOP - 380, bend);
  motR(ctx, RSTOP, ROAD, t, { idle: .25, smoke: .1 });
  rider(ctx, t, RANIH, RSTOP, ROAD, EM(t, [[ls(8) - .2, 'datar', { look: [-.6, .5] }], [T8.ng, 'sombong', { look: [-.6, .5] }]], 2));
  tokoh(ctx, t, BUDIH, bxs, EM(t, [[ls(8) - .2, 'curiga', { look: [.8, .5] }], [T8.ng, { eyes: 'wide', mouth: 'flat', browUp: .4, look: [.8, .5] }], [T8.se, 'sadar', { look: [.8, .4] }]], 1),
    { L: reach(bxs, ROAD, S, 1, RSTOP - 150, ROAD - 230, -1), R: reach(bxs, ROAD, S, 1, RSTOP - 110, ROAD - 250, 1) }, 1, { lean: .32 * bend, headTilt: -.25 * bend }, ROAD);
  const sk = inv(T8.ng - .2, T8.ng + .1, t);
  if (sk > 0) scr(ctx, c => { c.save(); c.globalAlpha = sk; rrect(c, 140, 1540, 800, 200, 40); fillStroke(c, '#173d4a', 8); drawGelombangSuara(c, 190, 1640, 700, { rough: 0, t }); c.restore(); });
  tagSeq(ctx, t, [['NEMPELIN KUPING', T8.ne - .05, T8.ng, '#fff', 100], ['NGGAK ADA SUARA ANEH', T8.ng - .05, null, '#ffd23a', 74]], 300);
});

// ===== 9a "Kata Rani, motor sekarang pakai injeksi." ===== 9b "Ada sensor yang tahu mesin masih dingin, terus ngatur bensinnya sendiri."
const T9 = { ka: ls(9), ra: wt(9, 'rani'), mo: wt(9, 'motor'), sk: wt(9, 'sekarang'), pa: wt(9, 'pakai'), in: wt(9, 'injeksi'), ad: wt(9, 'ada'), se: wt(9, 'sensor'), ta: wt(9, 'tahu'), me: wt(9, 'mesin'), di: wt(9, 'dingin'), te: wt(9, 'terus'), ng: wt(9, 'ngatur'), be: wt(9, 'bensinnya'), sd: wt(9, 'sendiri') };
SH(ls(9), T9.ad, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: RSTOP - 60, y: 1300, z: 1.55 }], [T9.in, { x: RSTOP - 40, y: 1290, z: 1.7 }, easeOut], [T9.ad, { x: RSTOP - 40, y: 1290, z: 1.72 }, ease]], 2);
  jalanBG(ctx, t, cam);
  motR(ctx, RSTOP, ROAD, t, { idle: .25 });
  const fy = ROAD - 212 * MS + .27 * RS;
  rider(ctx, t, RANIH, RSTOP, ROAD, EM(t, [[ls(9) - .2, 'netral', { look: [-.8, 0] }], [T9.in, 'bangga', { look: [-.8, 0] }]], 2),
    { arms: { L: reach(RSTOP - 20, fy, RS, 1, RSTOP - 160, fy - 380, -1), R: reach(RSTOP - 20, fy, RS, 1, RSTOP + 126, ROAD - 297, -1) } });
  tokoh(ctx, t, BUDIH, RSTOP - 430, EM(t, [[ls(9) - .2, 'curiga', { look: [.8, -.1] }]], 1), null, 1, {}, ROAD);
  tagSeq(ctx, t, [['KATA RANI', ls(9) - .05, T9.pa, '#fff', 110], ['INJEKSI', T9.pa - .05, null, '#ffd23a', 130]], 300);
});
SH(T9.ad, ls(10), { tr: 'portal' }, (ctx, lt, t) => {
  papanBG(ctx, t);
  const think = inv(T9.ta - .2, T9.ta + .2, t), spray = .35 + .65 * easeOut(inv(T9.ng - .2, T9.be, t));
  drawMesinDiagram(ctx, 590, 1640, 1.25, { t, temp: .1, spray, think, face: EM(t, [[T9.ad - .2, 'netral'], [T9.di, 'sadar', { look: [-.6, .3] }], [T9.ng, 'bangga']], 6) });
  const tk = inv(T9.me - .2, T9.me + .1, t); if (tk > 0) scr(ctx, c => { c.save(); c.globalAlpha = tk; drawTermoMesin(c, 940, 1470, .75, { v: .1, label: 'DINGIN' }); c.restore(); });
  tagSeq(ctx, t, [['SENSOR', T9.se - .05, T9.me, '#9fd3ff', 120], ['MESIN MASIH DINGIN', T9.me - .05, T9.ng, '#9fd3ff', 92], ['NGATUR BENSIN SENDIRI', T9.ng - .05, null, '#ffd23a', 76]], 300);
});

// ===== 10a "Semenit udah cukup." ===== 10b "Sisanya, mesin lebih cepat anget kalau dibawa jalan pelan, daripada didiemin." (layar terbelah)
const T10 = { se: ls(10), ud: wt(10, 'udah'), cu: wt(10, 'cukup'), si: wt(10, 'sisanya'), me: wt(10, 'mesin'), le: wt(10, 'lebih'), ce: wt(10, 'cepat'), an: wt(10, 'anget'), ka: wt(10, 'kalau'), db: wt(10, 'dibawa'), ja: wt(10, 'jalan'), pe: wt(10, 'pelan'), da: wt(10, 'daripada'), dd: wt(10, 'didiemin') };
SH(ls(10), T10.si, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: MR - 40, y: 1310, z: 1.5 }], [T10.si, { x: MR - 40, y: 1300, z: 1.6 }, ease]], 2);
  garasiBG(ctx, t, cam, { hari: 'JUMAT' });
  motR(ctx, MR, G, t, { idle: .4, smoke: .25 });
  rider(ctx, t, RANIH, MR, G, EM(t, [[ls(10) - .2, 'lega', { look: [.6, -.2] }]], 2));
  swIn(ctx, 540, 1620, 1, 60 * inv(ls(10) - .3, T10.cu, t), '1 MENIT', inv(ls(10) - .1, ls(10) + .2, t), '#3a8bff');
  if (t > T10.cu) scr(ctx, c => { const k = backOut(inv(T10.cu, T10.cu + .25, t)); c.save(); c.translate(720, 1540); c.scale(k, k); circle(c, 0, 0, 60); fillStroke(c, '#39d98a', 7); path(c, [[-28, 2], [-6, 24], [30, -22]], false); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); c.restore(); });
  tagSeq(ctx, t, [['SEMENIT CUKUP', T10.ud - .05, null, '#ffd23a', 112]], 300);
});
const V10 = 300;
SH(T10.si, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const kJ = .1 + .9 * easeInOut(inv(T10.me, T10.pe + .2, t)), kD = .1 + .3 * easeInOut(inv(T10.me, ls(11) + 1, t));
  // panel atas: jalan pelan
  const rx = 400 + V10 * (t - T10.si), vb = Math.sin(t * 8) * 2;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 955); ctx.clip();
  const camA = { x: rx + 120, y: 1300 + 480 / 1.0, z: 1.0, r: 0 };
  jalanBG(ctx, t, camA);
  motR(ctx, rx, ROAD, t, { wheel: rx / (62 * MS), bounce: vb });
  rider(ctx, t, RANIH, rx, ROAD, EM(t, [[T10.si - .2, 'lega', { look: [.8, 0] }]], 2), { bounce: vb });
  speedLines(ctx, rx - 240, ROAD - 150, t, .6);
  ctx.restore();
  // panel bawah: didiemin di garasi
  ctx.save(); ctx.beginPath(); ctx.rect(0, 965, W, 955); ctx.clip();
  const camB = { x: MB + 80, y: 1330 - 480 / 1.05, z: 1.05, r: 0 };
  garasiBG(ctx, t, camB, { hari: 'JUMAT' });
  motB(ctx, MB, G, t, { idle: 1, smoke: 1 });
  rider(ctx, t, BUDIH, MB, G, EM(t, [[T10.si - .2, 'datar', { look: [.8, .2] }]], 1), { idle: 1, arms: { L: [.9, -2.1], R: [.9, -2.1] } });
  ctx.restore();
  scr(ctx, c => { c.fillStyle = INK; c.fillRect(0, 952, W, 16); });
  scr(ctx, c => { drawTermoMesin(c, 960, 560, .7, { v: kJ }); drawTermoMesin(c, 960, 1520, .7, { v: kD }); });
  tagSeq(ctx, t, [['DIBAWA JALAN PELAN', T10.db - .05, null, '#ffd23a', 80, 150]]);
  tagSeq(ctx, t, [['DIDIEMIN', T10.dd - .05, null, '#fff', 100, 1110]]);
  tagSeq(ctx, t, [['LEBIH CEPAT ANGET', T10.ce - .05, T10.db, '#ff8a5a', 92, 150]]);
});

// ===== 11 "Lagian, pemanasan itu gerak pelan, bukan duduk diam 15 menit." (analogi olahraga)
const T11 = { la: ls(11), pe: wt(11, 'pemanasan'), ge: wt(11, 'gerak'), pl: wt(11, 'pelan'), bu: wt(11, 'bukan'), du: wt(11, 'duduk'), di: wt(11, 'diam'), n15: wt(11, '15'), me: wt(11, 'menit') };
SH(ls(11), ls(12), { tr: 'portal' }, (ctx, lt, t) => {
  papanBG(ctx, t);
  const sit = t > T11.bu - .05, gy = 1420, s = 720;
  scr(ctx, c => { line(c, 60, gy, 1020, gy, 8, 'rgba(255,255,255,.6)'); });
  if (!sit) {
    const dist = (t - ls(11)) * 260, wc = walkCycle(dist, s, 1, { amp: .45 });
    for (let i = 0; i < 6; i++) { const x = ((i * 200 - dist) % 1200 + 1200) % 1200 - 60; line(ctx, x, gy + 40, x + 80, gy + 40, 6, 'rgba(255,255,255,.35)'); }
    drawStick(ctx, C(BUDI, { x: 540, y: gy, s, flip: 1, armLen: 1.4, legs: wc.legs, arms: wc.arms, bob: wc.bob, lean: wc.lean, footDir: 1,
      face: EM(t, [[ls(11) - .2, 'lega', { look: [.8, 0] }]], 1) }));
    if (t > T11.ge) scr(ctx, c => { const k = backOut(inv(T11.ge, T11.ge + .25, t)); c.save(); c.translate(860, 640); c.scale(k, k); circle(c, 0, 0, 70); fillStroke(c, '#39d98a', 8); path(c, [[-32, 2], [-8, 28], [36, -26]], false); c.lineWidth = 14; c.strokeStyle = '#fff'; c.stroke(); c.restore(); });
  } else {
    drawBangku(ctx, 540, gy, 1.4);
    const fy = gy - 322 + .27 * s;
    drawStick(ctx, C(BUDI, { x: 540, y: fy, s, flip: 1, armLen: 1.4, legs: sitL, shadow: false, arms: { L: [.9, -2.1], R: [.9, -2.1] },
      face: EM(t, [[T11.bu - .2, 'datar', { look: [.3, .1] }]], 1) }));
    swIn(ctx, 870, 620, .85, 60 * inv(T11.n15 - .2, T11.me + .5, t), '15 MENIT', inv(T11.n15 - .2, T11.n15 + .1, t));
    if (t > T11.di) scr(ctx, c => { const k = backOut(inv(T11.di, T11.di + .25, t)); c.save(); c.translate(540, 1100); c.scale(k, k); c.lineCap = 'round'; c.lineWidth = 40; c.strokeStyle = '#ff5a3a'; line(c, -260, -260, 260, 260, 40, '#ff5a3a'); line(c, 260, -260, -260, 260, 40, '#ff5a3a'); c.restore(); });
  }
  tagSeq(ctx, t, [['PEMANASAN =', T11.pe - .05, T11.bu, '#fff', 104, 300], ['GERAK PELAN', T11.ge - .05, T11.bu, '#39d98a', 120, 430]]);
  tagSeq(ctx, t, [['BUKAN DUDUK DIAM', T11.bu - .05, null, '#ff8a5a', 92, 300]]);
});

// ===== 12a "Budi akhirnya dorong motor ke warung bensin." ===== 12b "Tapi kebiasaan susah hilang." ===== 12c "Besok paginya," -> loop
const T12 = { bu: ls(12), ak: wt(12, 'akhirnya'), do: wt(12, 'dorong'), wa: wt(12, 'warung'), be: wt(12, 'bensin'), ta: wt(12, 'tapi'), ke: wt(12, 'kebiasaan'), su: wt(12, 'susah'), hi: wt(12, 'hilang'), bs: wt(12, 'besok') };
SH(ls(12), T12.ta, { tr: 'whip' }, (ctx, lt, t) => {
  const mx = 500 + (t - ls(12)) * 110, bxs = mx - 300, wc = walkCycle(mx - 500, S, 1, { amp: .22 });
  const cam = { x: mx + 30, y: 1290, z: 1.12, r: 0 };
  jalanBG(ctx, t, cam);
  drawRakBensin(ctx, 500 + (T12.ta - ls(12)) * 110 + 620, ROAD - 140, .85, {});
  tokoh(ctx, t, BUDIH, bxs, EM(t, [[ls(12) - .2, { eyes: 'flinch', mouth: 'teeth', browAng: .3, sweat: 1 }], [T12.wa, { eyes: 'normal', mouth: 'wobble', browAng: .3, sweat: 1, look: [.8, -.2] }]], 1),
    { L: reach(bxs, ROAD, S, 1, mx - 110, ROAD - 330, -1), R: reach(bxs, ROAD, S, 1, mx + 120, ROAD - 300, 1) }, 1, { legs: wc.legs, bob: wc.bob, lean: .3, footDir: 1 }, ROAD);
  motB(ctx, mx, ROAD, t, { wheel: mx / (62 * MS) });
  inCam(ctx, cam, c => { const k = win(t, T12.do - .1, T12.ta + 1, .15); if (k > 0) sfxText(c, 'HUFF', bxs + 60, ROAD - 600, 54, k * (.6 + .4 * Math.abs(Math.sin(t * 4))), '#fff', -.1); });
  tagSeq(ctx, t, [['DORONG KE WARUNG BENSIN', T12.do - .05, null, '#fff', 70]], 300);
});
SH(T12.ta, T12.bs, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T12.ta, { x: MB, y: 1310, z: 1.5 }], [T12.hi, { x: MB - 20, y: 1290, z: 1.75 }, easeInOut], [T12.bs, { x: MB - 20, y: 1290, z: 1.78 }, ease]], 2);
  garasiBG(ctx, t, cam, { hari: 'JUMAT' });
  motB(ctx, MB, G, t, {});
  const fy = G - 212 * MS + .27 * RS, reachK = easeInOut(inv(T12.su - .3, T12.hi, t));
  rider(ctx, t, BUDIH, MB, G, EM(t, [[T12.ta - .2, 'datar', { look: [.8, .3] }], [T12.su, 'licik', { look: [.9, .4] }]], 1),
    { arms: { R: reach(MB - 20, fy, RS, 1, lerp(MB + 126, MB + 60, reachK), lerp(G - 297, G - 250, reachK), -1), L: reach(MB - 20, fy, RS, 1, MB + 118, G - 290, 1) } });
  swIn(ctx, 540, 1620, 1, 60 * inv(T12.su, T12.hi + .4, t), '15 MENIT?', inv(T12.su - .1, T12.su + .2, t));
  tagSeq(ctx, t, [['KEBIASAAN SUSAH HILANG', T12.ke - .05, null, '#ffd23a', 72]], 300);
});
SH(T12.bs, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));

// ---------- Fakta Unik: "Garam biar air cepat mendidih" (~45 dtk, tanpa CTA) ----------
// Bentuk cerita kedua puluh tiga: "sukses palsu + tenggat" (garam bikin air bergolak 3 detik lalu diam; bola mulai 5 menit lagi; panci Rani tanpa garam tapi ditutup malah mendidih duluan).
// Tanpa taruhan, tanpa lelucon sisipan. Latar: dapur (dapurBack/dapurMeja env_listrik + drawStove env_kerupuk) + env_garam.js. Rani dari env_nasi.
// Loop: shot terakhir = hook dengan waktu negatif (Budi meraup garam dari toples), frame terakhir = frame 0.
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


const S = 600, BK = GML.back, G = BK;
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const BX = GML.budi, RX = GML.rani, PB = GML.potB, PR = GML.potR, PS = GML.potS, RIM = PB[1] - 180 * PS;
// ===== waktu kunci
const T1 = { ai: ls(1), be: wt(1, 'bergolak'), bu: wt(1, 'budi'), tu: wt(1, 'tuh') };
const T2 = { ta: ls(2), n3: wt(2, '3'), di: wt(2, 'diam'), ng: wt(2, 'nggak'), ge: wt(2, 'gelembung') };
const T4 = { bu: ls(4), na: wt(4, 'nambah'), ga: wt(4, 'garam'), be: wt(4, 'bergolak'), te: wt(4, 'terus'), di: wt(4, 'diam') };
const T5 = { pa: ls(5), ra: wt(5, 'rani'), ta: wt(5, 'tanpa'), ma: wt(5, 'malah'), me: wt(5, 'mendidih'), du: wt(5, 'duluan') };
// letupan buih panci Budi (dua kali) + air garam mengendap
const burstB = t => Math.max(easeOut(inv(T1.ai - .2, T1.be + .1, t)) * (1 - easeInOut(inv(T2.n3, T2.di + .1, t))),
  easeOut(inv(T4.be - .3, T4.be + .15, t)) * (1 - easeInOut(inv(T4.te + .1, T4.di + .1, t))));
const saltB = t => t < .6 ? 0 : t < T4.ga + .6 ? .5 : 1;
const potBudi = (t, o = {}) => Object.assign({ t, red: true, boil: .12, burst: burstB(t), salt: saltB(t), steam: .3 }, o);
const boilR = t => easeInOut(inv(T5.ma - .2, T5.me + .2, t));
const potRani = (t, o = {}) => Object.assign({ t, lid: 1, rattle: boilR(t), steam: .15 + .8 * boilR(t) }, o);
// ===== dapur bersama. o: { fB, armsB, bx, budiX: {}, fR, armsR, rx, budiP, pB {}, pR {}, sec, jar {level, open, x, y, hide}, front(ctx), extra(ctx), jam }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, { jam: o.jam == null ? 7.75 : o.jam });
  drawTVBola(ctx, GML.tv[0], GML.tv[1], .9, { t, sec: o.sec == null ? 300 : o.sec });
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, -1, o.raniX || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, 1, o.budiX || {});
  dapurMeja(ctx);
  drawStove(ctx, GML.stoveB[0], GML.stoveB[1], .78, { t, fire: .8 });
  drawStove(ctx, GML.stoveR[0], GML.stoveR[1], .78, { t: t + 3, fire: .8 });
  drawPanciAir(ctx, PB[0], PB[1], PS, potBudi(t, o.pB || {}));
  drawPanciAir(ctx, PR[0], PR[1], PS, potRani(t, o.pR || {}));
  const J = o.jar || {}; if (!J.hide) drawGaramToples(ctx, J.x == null ? GML.jar[0] : J.x, J.y == null ? GML.jar[1] : J.y, .6, { level: J.level == null ? .75 : J.level, open: J.open == null ? true : J.open });
  if (o.front) o.front(ctx);
  if (o.extra) o.extra(ctx);
}
const JARM = [GML.jar[0], GML.jar[1] - 120];        // mulut toples (tangan meraup)
const THROW = [PB[0] - 40, RIM - 80];              // tangan di atas panci saat menabur

// ===== 0 HOOK: "Budi nabur garam segenggam ke panci, biar airnya cepat mendidih."
// Waktu negatif (shot loop): Budi meraup garam dari toples lalu membawa genggaman ke atas panci. Frame 0 = tangan baru membuka di atas panci, garam mulai jatuh.
const H0 = { ga: wt(0, 'garam'), se: wt(0, 'segenggam'), bi: wt(0, 'biar'), ce: wt(0, 'cepat'), me: wt(0, 'mendidih') };
function saltHand(tl) {   // posisi tangan kanan Budi + apakah menggenggam garam
  if (tl < -1.0) { const dip = Math.sin(inv(-1.6, -1.0, tl) * Math.PI) * 30; return [[JARM[0], JARM[1] + dip], tl > -1.3]; }
  if (tl < -.12) { const u = easeInOut(inv(-1.0, -.12, tl)); return [[lerp(JARM[0], THROW[0], u), lerp(JARM[1], THROW[1], u) - Math.sin(u * Math.PI) * 120], true]; }
  const u = easeOut(inv(.9, 2.0, tl)); return [[lerp(THROW[0], THROW[0] - 120, u), lerp(THROW[1], THROW[1] + 40, u)], false];
}
function hookScene(ctx, tl) {
  const te = tl + 100, sk = inv(-.12, 1.0, tl);
  const cam = CKS(tl, [[-2, { x: 480, y: 1100, z: 1.85 }], [0, { x: 500, y: 1100, z: 1.9 }, ease], [1.2, { x: 510, y: 1100, z: 1.92 }, easeOut], [H0.bi, { x: 520, y: 1095, z: 1.95 }, ease], [ls(1), { x: 540, y: 1095, z: 2.0 }, ease]], 2);
  const [hp, hold] = saltHand(tl);
  const fB = EM(tl, [[-9, 'licik', { look: [.6, .5] }], [-.6, 'licik', { look: [.9, .2] }], [H0.bi, 'bangga'], [H0.ce, 'licik', { look: [.9, .3] }]], 1);
  const armsB = { R: reach(BX, BK, S, 1, hp[0], hp[1], 1), L: tl > H0.ce - .2 ? reach(BX, BK, S, 1, BX + 70, BK - 330, -1) : idleArms(te, 1).L };
  dapur(ctx, te, cam, { fB, armsB, pB: { burst: 0, salt: tl > .6 ? .5 : 0 }, sec: 312,
    front: c => { if (hold) garamGenggam(c, hp[0] + 8, hp[1] - 12, .9); handDot(c, hp[0], hp[1]); garamJatuh(c, [hp[0], hp[1] + 10], [PB[0], RIM - 6], sk, te, 34); } });
  if (tl >= 0) tagSeq(ctx, tl, [['SEGENGGAM GARAM', H0.se - .05, H0.bi, '#fff', 94], ['BIAR CEPAT MENDIDIH', H0.bi - .05, null, '#ffd23a', 96]], 300);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 "Airnya langsung bergolak. Budi: Tuh kan!"
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const sh = hitShake(t, [T1.be], 10);
  const cam = shCam(CKS(t, [[ls(1), { x: PB[0], y: 1120, z: 2.5 }], [T1.be, { x: PB[0], y: 1110, z: 2.7 }, easeOut], [T1.bu - .1, { x: PB[0] - 10, y: 1110, z: 2.75 }, ease], [T1.bu + .25, { x: 480, y: 1100, z: 1.9 }, easeInOut], [ls(2), { x: 490, y: 1100, z: 1.92 }, ease]], 2), sh);
  const pump = Math.abs(Math.sin((t - T1.tu) * 9)) * win(t, T1.tu - .1, ls(2) + 1, .1);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(1) - .2, 'takjub', { look: [.9, .4] }], [T1.bu, 'bangga']], 1),
    armsB: t > T1.bu ? { R: reach(BX, BK, S, 1, BX + 120, BK - 640 - 40 * pump, 1), L: reach(BX, BK, S, 1, BX + 70, BK - 330, -1) } : idleArms(t, 1), budiX: { bob: pump * .015 } });
  tagSeq(ctx, t, [['BERGOLAK!', T1.be - .05, T1.bu, '#9fd3ff', 120], ['TUH KAN!', T1.tu - .05, null, '#ffd23a', 128]], 320);
});

// ===== 2 "Tapi 3 detik kemudian, diam lagi. Nggak ada gelembung sama sekali."
SH(ls(2), ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: PB[0] - 40, y: 1130, z: 2.2 }], [T2.di, { x: PB[0] - 20, y: 1135, z: 2.4 }, easeInOut], [T2.ng, { x: 520, y: 1100, z: 1.9 }, easeInOut], [ls(3), { x: 525, y: 1100, z: 1.95 }, ease]], 2);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(2) - .2, 'bangga'], [T2.di, 'curiga', { look: [.9, .5] }], [T2.ge, 'sadar', { look: [.9, .5] }]], 1),
    armsB: t > T2.ng ? { R: reach(BX, BK, S, 1, BX + 60, BK - 560, 1), L: idleArms(t, 1).L } : idleArms(t, 1), budiX: { lean: t > T2.ng ? .06 : 0 } });
  // hitung 1-2-3
  const n = t < T2.n3 ? 0 : Math.min(3, 1 + Math.floor((t - T2.n3) / .45));
  if (n > 0 && t < T2.di + .2) scr(ctx, c => { for (let i = 0; i < n; i++) popText(c, String(i + 1), 360 + i * 180, 560, 150, inv(T2.n3 + i * .45, T2.n3 + i * .45 + .15, t), i === 2 ? '#ffd23a' : '#fff', INK, -.05); });
  tagSeq(ctx, t, [['3 DETIK KEMUDIAN', T2.n3 - .05, T2.di + .2, '#fff', 96], ['DIAM LAGI', T2.di - .05, T2.ng, '#9fd3ff', 120], ['NGGAK ADA GELEMBUNG', T2.ng - .05, null, '#fff', 78]], 320);
});

// ===== 3 "Padahal bola mulai 5 menit lagi, dan Budi belum makan."
const T3 = { pa: ls(3), bo: wt(3, 'bola'), n5: wt(3, '5'), da: wt(3, 'dan'), be: wt(3, 'belum'), ma: wt(3, 'makan') };
const BOWL = [GML.budi - 150, GML.top];
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: GML.tv[0], y: 900, z: 2.0 }], [T3.n5, { x: GML.tv[0], y: 900, z: 2.15 }, easeOut], [T3.da + .05, { x: 150, y: 1080, z: 1.8 }, easeInOut], [ls(4), { x: 160, y: 1085, z: 1.85 }, ease]], 2);
  const sec = 300 - Math.max(0, t - T3.bo) * 1;
  const growl = win(t, T3.be - .1, ls(4) + 1, .1);
  dapur(ctx, t, cam, { sec, fB: EM(t, [[ls(3) - .2, 'cemas', { look: [-.9, -.3] }], [T3.be, { eyes: 'half', mouth: 'wobble', browAng: .35, sweat: 1, look: [.3, .6] }]], 1),
    armsB: t > T3.be - .2 ? { L: reach(BX, BK, S, 1, BX + 30, BK - 300, -1), R: reach(BX, BK, S, 1, BX + 90, BK - 270, 1) } : idleArms(t, 1), budiX: { bob: growl * Math.sin(t * 30) * .006 },
    front: c => drawMangkokMi(c, BOWL[0], BOWL[1], .62, { mi: 0 }) });
  if (growl > 0) inCam(ctx, cam, c => sfxText(c, 'KRUCUK!', BX - 170, BK - 560, 64, growl, '#ffd23a', -.12));
  tagSeq(ctx, t, [['BOLA 5 MENIT LAGI', T3.bo - .05, T3.da, '#fff', 100], ['BELUM MAKAN', T3.be - .05, null, '#ffd23a', 112]], 300);
});

// ===== 4 "Budi nambah garam lagi. Bergolak, terus diam lagi."
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const tl = t - T4.na - .2;  // gerak tabur kedua (sama dengan hook): raup di -1.6..-1.0, tabur di 0
  const sk = inv(-.12, 1.0, tl), [hp, hold] = saltHand(Math.min(tl, 1.0));
  const sh = hitShake(t, [T4.be], 8);
  const cam = shCam(CKS(t, [[ls(4), { x: 520, y: 1100, z: 1.9 }], [T4.ga, { x: 560, y: 1100, z: 2.0 }, ease], [T4.be, { x: PB[0] - 20, y: 1120, z: 2.3 }, easeOut], [T4.di, { x: PB[0] - 30, y: 1130, z: 2.4 }, ease], [ls(5), { x: PB[0], y: 1130, z: 2.4 }, ease]], 2), sh);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(4) - .2, { eyes: 'normal', mouth: 'teeth', browAng: -.35 }], [T4.be, 'bangga'], [T4.di, 'datar', { look: [.9, .5] }]], 1),
    armsB: { R: reach(BX, BK, S, 1, hp[0], hp[1], 1), L: idleArms(t, 1).L }, jar: { level: .55 },
    front: c => { if (hold) garamGenggam(c, hp[0] + 8, hp[1] - 12, .9); handDot(c, hp[0], hp[1]); garamJatuh(c, [hp[0], hp[1] + 10], [PB[0], RIM - 6], sk, t, 40); } });
  tagSeq(ctx, t, [['TAMBAH LAGI', T4.na - .05, T4.be, '#fff', 110], ['BERGOLAK...', T4.be - .05, T4.di, '#9fd3ff', 112], ['DIAM LAGI', T4.di - .05, null, '#fff', 120]], 320);
});

// ===== 5 "Panci Rani di sebelahnya, tanpa garam sedikit pun, malah mendidih duluan."
SH(ls(5), ls(6), { tr: 'dissolve' }, (ctx, lt, t) => {
  const sh = hitShake(t, [T5.me], 8);
  const cam = shCam(CKS(t, [[ls(5), { x: 820, y: 1100, z: 1.6 }], [T5.ra, { x: 1220, y: 1090, z: 1.65 }, easeInOut], [T5.ta, { x: 1250, y: 1090, z: 1.72 }, ease], [T5.me, { x: PR[0] + 60, y: 1110, z: 1.95 }, easeOut], [ls(6), { x: PR[0] + 50, y: 1110, z: 2.0 }, ease]], 2), sh);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(5) - .2, 'datar', { look: [.9, .4] }], [T5.me, 'kaget', { look: [.9, -.1] }]], 1),
    fR: EM(t, [[ls(5) - .2, 'sombong', { look: [.6, .3] }], [T5.me, { eyes: 'half', mouth: 'smirk', browOne: 1, look: [.8, .6] }]], 3),
    armsR: { L: reach(RX, BK, S, -1, RX - 40, BK - 360, -1), R: reach(RX, BK, S, -1, RX - 70, BK - 330, 1) } });
  tagSeq(ctx, t, [['PANCI RANI', T5.ra - .05, T5.ta, '#fff', 110], ['TANPA GARAM', T5.ta - .05, T5.ma, '#9fd3ff', 112], ['MENDIDIH DULUAN!', T5.me - .05, null, '#ffd23a', 104]], 300);
});

// ===== 6 "Budi bengong: Garamku kurang?"
const T6 = { bu: ls(6), be: wt(6, 'bengong'), ga: wt(6, 'garamku'), ku: wt(6, 'kurang') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 400, y: 1080, z: 1.8 }], [T6.ga, { x: 390, y: 1070, z: 1.95 }, easeOut], [ls(7), { x: 390, y: 1065, z: 2.0 }, ease]], 2);
  const jy = lerp(GML.top - 40, BK - 420, easeOut(inv(T6.ga - .3, T6.ga + .1, t))), jx = BX + 150;
  dapur(ctx, t, cam, { fB: EM(t, [[ls(6) - .2, { eyes: 'wide', mouth: 'flat', browUp: .5, look: [.9, .1] }], [T6.ga, { eyes: 'normal', mouth: 'o', browUp: .6, look: [.5, -.4] }]], 1),
    armsB: { L: reach(BX, BK, S, 1, jx - 45, jy - 60, -1), R: reach(BX, BK, S, 1, jx + 45, jy - 60, 1) }, jar: { hide: true },
    front: c => { drawGaramToples(c, jx, jy, .6, { level: .35, open: true }); } });
  tagSeq(ctx, t, [['GARAMKU KURANG?', T6.ga - .05, null, '#ffd23a', 96]], 300);
});

// ===== 7a "Kata Rani," ===== 7b "garam malah bikin air harus sedikit lebih panas buat mendidih."
const T7 = { ka: ls(7), ga: wt(7, 'garam'), ma: wt(7, 'malah'), ai: wt(7, 'air'), ha: wt(7, 'harus'), se: wt(7, 'sedikit'), le: wt(7, 'lebih'), pa: wt(7, 'panas'), me: wt(7, 'mendidih') };
SH(ls(7), T7.ga, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 1310, y: 1080, z: 1.8 }], [T7.ga, { x: 1320, y: 1075, z: 1.9 }, ease]], 2);
  dapur(ctx, t, cam, { fR: EM(t, [[ls(7) - .2, { eyes: 'normal', mouth: 'smile', browUp: .3, look: [-.7, 0] }]], 3),
    armsR: { L: reach(RX, BK, S, -1, RX - 230, BK - 560, -1), R: idleArms(t, 2).R }, fB: EM(t, [[ls(7) - .2, 'datar']], 1) });
  tagSeq(ctx, t, [['KATA RANI', ls(7) - .05, null, '#fff', 110]], 300);
});
SH(T7.ga, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffe7b0'); g.addColorStop(1, '#ffcf7a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; for (let y = 0; y < H; y += 120) for (let x = (y / 120 % 2) * 60; x < W; x += 120) { circle(ctx, x, y, 7); ctx.fill(); }
  const rise = easeInOut(inv(T7.ga, T7.me + .2, t)), lvA = .1 + .6 * rise, lvB = .1 + .6 * rise;
  const mk = .74 + .05 * easeOut(inv(T7.ha, T7.le, t));   // garis didih air garam naik sedikit
  const ap = inv(T7.ga - .1, T7.ga + .3, t);
  ctx.save(); ctx.globalAlpha = ap;
  drawTermoDidih(ctx, 300, 1500, 1, { level: lvA, mark: .7, markLabel: '', label: 'AIR', col: '#e43b3b' });
  drawTermoDidih(ctx, 760, 1500, 1, { level: lvB, mark: mk, label: 'AIR + GARAM', col: '#e43b3b' });
  // gelembung di termometer AIR saat mencapai garis didih
  const boilA = inv(.68, .7, lvA); if (boilA > 0) { burst(ctx, 300, 1500 - 60 - 700 * .7, 70 * boilA, 9, 'rgba(255,255,255,.8)', 4, .6); text(ctx, 'MENDIDIH', 300, 1500 - 60 - 700 * .7 - 90, 44, '#2f6fe0', INK, 8); }
  // panah "naik sedikit"
  const ak = inv(T7.se, T7.le + .2, t); if (ak > 0) { const y0 = 1500 - 60 - 700 * .7, y1 = 1500 - 60 - 700 * mk; ctx.globalAlpha = ap * ak; line(ctx, 900, y0, 900, y1 + 20, 10, '#2f6fe0'); path(ctx, [[900, y1 - 10], [878, y1 + 28], [922, y1 + 28]]); fillStroke(ctx, '#2f6fe0', 4); }
  ctx.restore();
  tagSeq(ctx, t, [['BUTUH LEBIH PANAS', T7.ha - .05, null, '#fff', 96]], 300);
  tagSeq(ctx, t, [['SEDIKIT', T7.se - .05, null, '#ffd23a', 100]], 430);
});

// ===== 8a "Gelembung tadi cuma kepancing keluar sama butiran garam yang kasar." (dunia mikro)
const T8 = { ge: ls(8), ta: wt(8, 'tadi'), ke: wt(8, 'kepancing'), kl: wt(8, 'keluar'), bu: wt(8, 'butiran'), ka: wt(8, 'kasar'), ai: wt(8, 'airnya'), se: wt(8, 'sendiri'), be: wt(8, 'belum'), me: wt(8, 'mendidih') };
const MB = (() => { const r = rng(8), o = []; for (let i = 0; i < 18; i++) { const side = i % 4, u = r() - .5; o.push({ side, u, r: 14 + r() * 22, d: r() * .9, sp: .7 + r() * .6, dx: (r() - .5) * 120 }); } return o; })();
SH(ls(8), T8.ai, { tr: 'portal' }, (ctx, lt, t) => {
  airMikroBG(ctx, t);
  const cx = 540, cy = 1080, R = 230, dis = easeInOut(inv(T8.bu, T8.ai + .3, t)) * .75, rel = inv(T8.ke - .1, T8.ke + .4, t);
  // gelembung menempel di sisi kristal yang kasar, lalu lepas naik
  MB.forEach(b => { const rr = R * (1 - .85 * dis) * 1.12; const pos = [[b.u * 2 * rr, -rr], [rr, b.u * 2 * rr], [b.u * 2 * rr, rr], [-rr, b.u * 2 * rr]][b.side];
    const up = Math.max(0, (t - T8.ke - b.d * .5)) * 420 * b.sp, gone = inv(T8.ka + .2, T8.ai, t);
    gelembungMikro(ctx, cx + pos[0] + (up > 0 ? Math.sin(up * .01 + b.d * 9) * 30 + b.dx * inv(0, 600, up) : 0), cy + pos[1] - up, b.r * (up > 0 ? 1.4 : 1) * inv(ls(8) - .1, ls(8) + .3 + b.d * .4, t), (1 - gone) * (up > 900 ? 0 : 1)); });
  drawKristalGaram(ctx, cx, cy, R, { dissolve: dis, t, face: dis < .5 ? EM(t, [[ls(8) - .2, 'licik', { look: [0, -.5] }], [T8.bu, 'bangga']], 6) : null });
  // garis tunjuk ke sisi kasar
  const sk = win(t, T8.bu, T8.ai + 1, .15); if (sk > 0) { ctx.save(); ctx.globalAlpha = sk; for (const [x, y] of [[cx - R - 20, cy - R + 40], [cx + R + 20, cy + 60]]) { circle(ctx, x, y, 36); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); } ctx.restore(); }
  tagSeq(ctx, t, [['CUMA KEPANCING', T8.ke - .05, T8.bu, '#9fd3ff', 108], ['BUTIRAN KASAR', T8.bu - .05, null, '#ffd23a', 112]], 300);
});
// ===== 8b "Airnya sendiri belum mendidih."
SH(T8.ai, ls(9), { tr: 'portal' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T8.ai, { x: PB[0], y: 1130, z: 2.3 }], [ls(9), { x: PB[0], y: 1130, z: 2.45 }, ease]], 2);
  dapur(ctx, t, cam, { pB: { burst: 0, boil: .1 }, fB: EM(t, [[T8.ai - .2, 'datar']], 1) });
  scr(ctx, c => { c.save(); c.globalAlpha = inv(T8.ai, T8.ai + .3, t); drawTermoDidih(c, 900, 1500, .55, { level: .55, mark: .74, col: '#e43b3b' }); c.restore(); });
  tagSeq(ctx, t, [['BELUM MENDIDIH', T8.be - .05, null, '#fff', 112]], 300);
});

// ===== 9 "Panci Rani menang karena ditutup. Panasnya nggak kabur ke udara."
const T9 = { pa: ls(9), ra: wt(9, 'rani'), me: wt(9, 'menang'), di: wt(9, 'ditutup'), pn: wt(9, 'panasnya'), ka: wt(9, 'kabur'), ud: wt(9, 'udara') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: PR[0], y: 1080, z: 1.9 }], [T9.di, { x: PR[0], y: 1060, z: 2.0 }, ease], [T9.pn - .05, { x: (PB[0] + PR[0]) / 2, y: 1010, z: 1.2 }, easeInOut], [ls(10), { x: (PB[0] + PR[0]) / 2, y: 1005, z: 1.22 }, ease]], 2);
  dapur(ctx, t, cam, { fB: EM(t, [[ls(9) - .2, 'datar']], 1), fR: EM(t, [[ls(9) - .2, 'bangga']], 3), pR: { rattle: .7, steam: .2 } });
  const ak = inv(T9.pn - .1, T9.pn + .4, t);
  if (ak > 0) inCam(ctx, cam, c => {
    // panci Budi: panas kabur ke atas
    for (let i = 0; i < 3; i++) { const p = ((t * .6 + i * .33) % 1); panahPanas(c, PB[0] - 80 + i * 80, RIM - 30 - p * 260, 150, -Math.PI / 2, ak * (1 - p), t + i); }
    // panci Rani: panas mantul di tutup
    for (let i = 0; i < 3; i++) { const x = PR[0] - 70 + i * 70, y0 = RIM - 20; c.save(); c.globalAlpha = ak; c.lineWidth = 12; c.strokeStyle = GMP.hot; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y0 + 80); c.quadraticCurveTo(x, y0 - 60, x + 26, y0 - 10); c.stroke(); path(c, [[x + 40, y0 + 6], [x + 4, y0 - 4], [x + 30, y0 - 36]]); fillStroke(c, GMP.hot, 4); c.restore(); }
    if (inv(T9.ka - .1, T9.ka + .2, t) > 0) sfxText(c, 'KABUR!', PB[0], RIM - 420, 70, inv(T9.ka - .1, T9.ka + .2, t), '#ff8a5a', -.1);
  });
  tagSeq(ctx, t, [['DITUTUP', T9.di - .05, T9.pn, '#ffd23a', 120]], 300);
  tagSeq(ctx, t, [['PANASNYA NGGAK KABUR', T9.pn - .05, null, '#fff', 84]], 300);
});

// ===== 10a "Mi Budi akhirnya keasinan," ===== 10b "soalnya" -> loop (hook dengan waktu negatif)
const T10 = { mi: ls(10), ak: wt(10, 'akhirnya'), ke: wt(10, 'keasinan'), so: wt(10, 'soalnya') };
SH(ls(10), T10.so, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 330, y: 1090, z: 1.8 }], [T10.ke, { x: 330, y: 1080, z: 2.0 }, easeOut], [T10.so, { x: 330, y: 1075, z: 2.05 }, ease]], 2);
  const by = BK - 470, bxm = BX + 120, sl = t < T10.ke ? Math.abs(Math.sin(t * 7)) : 0;
  dapur(ctx, t, cam, { jam: 8.3, sec: 0, fB: EM(t, [[ls(10) - .2, { eyes: 'happy', mouth: 'o', look: [.5, .5] }], [T10.ke, { eyes: 'flinch', mouth: 'wobble', browAng: .35, sweat: 1 }]], 1),
    armsB: { L: reach(BX, BK, S, 1, bxm - 60, by + 20, -1), R: reach(BX, BK, S, 1, bxm + 10, by - 70 - 40 * sl, 1) }, budiX: { headTilt: t > T10.ke ? -.12 : 0 },
    front: c => { drawMangkokMi(c, bxm, by + 60, .5, { mi: 1, salt: true, steam: .6, t }); line(c, bxm + 10, by - 70 - 40 * sl, bxm - 30, by - 10, 7, '#c98d58'); line(c, bxm + 22, by - 66 - 40 * sl, bxm - 18, by - 6, 7, '#c98d58'); } });
  if (t > T10.ke) inCam(ctx, cam, c => sfxText(c, 'ASIN!', BX - 100, BK - 640, 84, inv(T10.ke, T10.ke + .2, t), '#ffd23a', .1));
  tagSeq(ctx, t, [['KEASINAN!', T10.ke - .05, null, '#fff', 120]], 300);
});
SH(T10.so, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));

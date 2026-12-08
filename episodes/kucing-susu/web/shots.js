// ---------- Fakta Unik: "Kucing dikasih susu malah mencret" (~49,9 dtk, tanpa CTA) ----------
// Bentuk cerita kedua puluh lima: "kebaikan yang salah + ultimatum" (Rani memberi susu tiap sore; keset Ibu kena mencret; Ibu memberi peringatan terakhir;
// Rani mengira susunya basi lalu memberi 2 mangkok, makin parah; jawaban Ibu: doyan belum tentu cocok). Tanpa taruhan, tanpa lelucon sisipan.
// Latar: teras sore/pagi (env_kucing.js). Rani dari env_nasi. Loop: shot terakhir = hook dengan waktu negatif (kucing datang, Rani memiringkan kotak susu), frame terakhir = frame 0.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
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

const S = 600, BK = KCL.feet, RX = KCL.rani, IX = KCL.ibu, CX = KCL.cat, CS = .75, BW = KCL.bowl, BWS = .55;
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// ===== teras bersama. o: { pagi, door, fR, armsR, rx, raniX, fI, armsI, ix, ibuX, cat {x, ...opsi drawKucingK} | null, bowls [{x,y,fill,liq}], mat {}, front(ctx), mid(ctx) }
function teras(ctx, t, cam, o = {}) {
  terasKC(ctx, t, cam, { pagi: o.pagi || 0, door: o.door || 0 });
  drawKeset(ctx, KCL.mat[0], KCL.mat[1], 1, Object.assign({ t }, o.mat || {}));
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, 1, o.ibuX || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, 1, o.raniX || {});
  (o.bowls || []).forEach(b => drawMangkokK(ctx, b.x, b.y || BW[1], BWS, Object.assign({ t, ripple: true }, b)));
  if (o.mid) o.mid(ctx);
  if (o.cat) drawKucingK(ctx, o.cat.x == null ? CX : o.cat.x, BK, CS, Object.assign({ t }, o.cat));
  if (o.front) o.front(ctx);
}
// tangan Rani + kotak susu menuang ke mangkok
const POUR_HAND = [480, 1250], CARTON_S = .7;
function pourAt(hand, rot) { const c = Math.cos(rot), s = Math.sin(rot), ly = -170 * CARTON_S; return [hand[0] - s * ly, hand[1] + c * ly]; }

// ===== 0 HOOK: "Tiap sore, Rani ngasih semangkok susu ke kucing kampung, biar cepat gemuk."
// Waktu negatif (shot loop): kucing berjalan masuk dari kanan, Rani memiringkan kotak susu. Frame 0 = susu mengalir ke mangkok, kucing menjilat.
const H0 = { so: wt(0, 'sore'), ra: wt(0, 'rani'), se: wt(0, 'semangkok'), ku: wt(0, 'kucing'), bi: wt(0, 'biar'), ge: wt(0, 'gemuk') };
function hookScene(ctx, tl) {
  const te = tl + 100;
  const cam = CKS(tl, [[-1.8, { x: 560, y: 1330, z: 1.4 }], [0, { x: 520, y: 1320, z: 1.5 }, ease], [H0.ku, { x: 540, y: 1360, z: 1.75 }, easeInOut], [H0.bi, { x: 545, y: 1365, z: 1.8 }, ease], [ls(1), { x: 550, y: 1370, z: 1.85 }, ease]], 2);
  const walk = easeOut(inv(-1.7, -.4, tl)), cx = lerp(1050, CX, walk), drink = easeInOut(inv(-.45, -.05, tl));
  const rot = lerp(.35, 2.0, easeInOut(inv(-1.1, -.25, tl))), mouth = pourAt(POUR_HAND, rot), sk = inv(-.3, .05, tl) * (1 - inv(H0.bi + .3, H0.bi + .6, tl));
  const fill = .3 + .6 * inv(-.1, 3, tl);
  teras(ctx, te, cam, { fR: EM(tl, [[-9, 'netral', { look: [.5, .6] }], [H0.ku, 'bangga', { look: [.5, .6] }]], 3),
    armsR: { R: reach(RX, BK, S, 1, POUR_HAND[0], POUR_HAND[1], -1), L: idleArms(te, 2).L },
    bowls: [{ x: BW[0], fill }], cat: { x: cx, walk: walk < 1 ? cx : null, drink, lap: drink > .9, happy: true, face: EM(tl, [[-9, { eyes: 'normal', mouth: 'smile', look: [-.6, .3] }], [-.1, 'lega']], 7) },
    front: c => { drawKotakSusu(c, POUR_HAND[0], POUR_HAND[1] - 10, CARTON_S, rot); handDot(c, POUR_HAND[0], POUR_HAND[1]); aliranSusu(c, mouth[0], mouth[1], BW[0], BW[1] - 45, sk, te); } });
  if (tl >= 0) tagSeq(ctx, tl, [['TIAP SORE', -1, H0.se, '#fff', 110], ['SEMANGKOK SUSU', H0.se - .05, H0.bi, '#fff', 104], ['BIAR CEPAT GEMUK', H0.bi - .05, null, '#ffd23a', 100]], 290);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 "Kucingnya doyan banget. Habis dalam semenit."
const L1 = { ku: ls(1), do: wt(1, 'doyan'), ba: wt(1, 'banget'), ha: wt(1, 'habis'), se: wt(1, 'semenit') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 600, y: 1470, z: 2.5 }], [L1.ha, { x: 590, y: 1475, z: 2.7 }, ease], [ls(2), { x: 595, y: 1470, z: 2.75 }, ease]], 2);
  const fill = .9 * (1 - easeInOut(inv(ls(1), L1.ha + .2, t))), done = t > L1.ha + .15;
  teras(ctx, t, cam, { bowls: [{ x: BW[0], fill }], cat: { drink: done ? .3 : 1, lap: true, happy: true, face: EM(t, [[ls(1) - .2, 'lega'], [L1.ha + .15, { eyes: 'happy', mouth: 'grin' }]], 7) } });
  if (t > L1.ha) scr(ctx, c => drawStopwatch(c, 820, 620, 110, inv(L1.ha, L1.se + .3, t), '1 MENIT'));
  tagSeq(ctx, t, [['DOYAN BANGET', L1.do - .05, L1.ha, '#ffd23a', 110], ['HABIS!', L1.ha - .05, null, '#fff', 130]], 290);
});

// ===== 2 "Tapi besok paginya, keset depan pintu kena mencret."
const L2 = { ta: ls(2), be: wt(2, 'besok'), pa: wt(2, 'paginya'), ke: wt(2, 'keset'), ken: wt(2, 'kena'), me: wt(2, 'mencret') };
SH(ls(2), ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const p = easeInOut(inv(ls(2), L2.pa + .3, t));
  const sh = hitShake(t, [L2.me], 10);
  const cam = shCam(CKS(t, [[ls(2), { x: 550, y: 1250, z: 1.4 }], [L2.pa, { x: 640, y: 1250, z: 1.45 }, ease], [L2.ke - .05, { x: KCL.mat[0] - 40, y: 1290, z: 1.8 }, easeInOut], [ls(3), { x: KCL.mat[0] - 40, y: 1295, z: 1.88 }, ease]], 2), sh);
  const open = easeOut(inv(L2.ke - .3, L2.ke + .2, t));
  teras(ctx, t, cam, { pagi: p, door: open, mat: { mess: 1 }, fI: t > L2.ke - .25 ? EM(t, [[ls(2), { eyes: 'normal', mouth: 'flat', look: [0, .8] }], [L2.me, 'kaget', { look: [0, .8] }]], 5) : null, ibuX: { alpha: open },
    armsI: t > L2.me ? { L: reach(IX, BK, S, 1, IX - 90, BK - 560, 1), R: reach(IX, BK, S, 1, IX + 90, BK - 560, -1) } : idleArms(t, 2) });
  tagSeq(ctx, t, [['BESOK PAGINYA', L2.be - .05, L2.ke, '#fff', 110], ['KESET KENA MENCRET!', L2.ken - .3, null, '#ffd23a', 92]], 290);
});

// ===== 3 "Ibu ngasih peringatan: sekali lagi, kucingnya nggak boleh mampir."
const L3 = { ib: ls(3), pe: wt(3, 'peringatan'), se: wt(3, 'sekali'), la: wt(3, 'lagi'), ku: wt(3, 'kucingnya'), ng: wt(3, 'nggak'), mp: wt(3, 'mampir') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 700, y: 1130, z: 1.9 }], [L3.se, { x: 690, y: 1120, z: 2.0 }, ease], [L3.ku - .05, { x: 520, y: 1260, z: 1.45 }, easeInOut], [ls(4), { x: 520, y: 1265, z: 1.5 }, ease]], 2);
  const wag = Math.sin(t * 12) * 18 * win(t, L3.se, ls(4) + 1);
  teras(ctx, t, cam, { pagi: 1, door: 1, ix: IX, mat: { mess: 1 },
    fI: EM(t, [[ls(3) - .2, { eyes: 'normal', mouth: 'frown', browAng: -.4, look: [-.8, 0] }], [L3.se, { eyes: 'half', mouth: 'teeth', browAng: -.45, look: [-.9, 0] }]], 5),
    armsI: { L: reach(IX, BK, S, 1, IX - 170 + wag, BK - 700, 1), R: reach(IX, BK, S, 1, IX + 60, BK - 330, -1) },
    fR: EM(t, [[ls(3) - .2, 'cemas', { look: [.8, -.2] }]], 3), raniX: { lean: -.04 },
    cat: { x: 590, sit: 1, ears: t > L3.ku ? 1 : .3, face: EM(t, [[ls(3) - .2, { eyes: 'normal', mouth: 'flat', look: [.7, -.4] }], [L3.ng, { eyes: 'normal', mouth: 'wobble', browAng: .3, look: [.6, -.5] }]], 7) } });
  tagSeq(ctx, t, [['PERINGATAN!', L3.pe - .05, L3.se, '#ff6a5a', 112], ['SEKALI LAGI...', L3.se - .05, L3.ku, '#fff', 110], ['NGGAK BOLEH MAMPIR', L3.ng - .05, null, '#ffd23a', 92]], 290);
});

// ===== 4 "Rani curiga susunya basi. Diganti susu baru, sekalian 2 mangkok."
const L4 = { ra: ls(4), cu: wt(4, 'curiga'), su: wt(4, 'susunya'), ba: wt(4, 'basi'), di: wt(4, 'diganti'), sb: wt(4, 'baru'), se: wt(4, 'sekalian'), n2: wt(4, '2'), mk: wt(4, 'mangkok') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 360, y: 1120, z: 2.3 }], [L4.ba, { x: 350, y: 1110, z: 2.45 }, ease], [L4.di - .05, { x: 440, y: 1250, z: 1.6 }, easeInOut], [L4.n2, { x: 490, y: 1330, z: 1.6 }, ease], [ls(5), { x: 495, y: 1335, z: 1.65 }, ease]], 2);
  const sniff = t < L4.di - .1, nh = [RX + 70, BK - 470];
  const rot = sniff ? .1 : lerp(.2, 2.0, easeInOut(inv(L4.se - .4, L4.se, t)));
  const B4 = [560, 700], hold = [RX + 200, BK - 430], pk = inv(L4.se - .45, L4.se - .1, t);
  const pp = [lerp(B4[0] - 108, B4[1] - 108, inv(L4.n2 - .3, L4.n2, t)), POUR_HAND[1]], ph = [lerp(hold[0], pp[0], easeInOut(pk)), lerp(hold[1], pp[1], easeInOut(pk))], mouth = pourAt(ph, rot);
  const tg = inv(L4.n2 - .3, L4.n2, t), bx = lerp(B4[0], B4[1], tg), sk = sniff ? 0 : inv(L4.se - .1, L4.se + .2, t);
  teras(ctx, t, cam, { fR: EM(t, [[ls(4) - .2, 'curiga', { look: [.6, .2] }], [L4.ba, { eyes: 'flinch', mouth: 'wobble', browAng: .3 }], [L4.di, 'bangga', { look: [.5, .6] }]], 3),
    armsR: { R: reach(RX, BK, S, 1, sniff ? nh[0] : ph[0], sniff ? nh[1] : ph[1], -1), L: idleArms(t, 2).L },
    bowls: [{ x: B4[0], fill: .1 + .8 * inv(L4.se, L4.n2 - .3, t) }, { x: B4[1], fill: .1 + .8 * inv(L4.n2, ls(5), t) }],
    front: c => { const hp = sniff ? nh : ph; drawKotakSusu(c, hp[0], hp[1] - 10, CARTON_S, rot, { baru: !sniff }); handDot(c, hp[0], hp[1]);
      if (sniff && t > L4.su) stink(c, hp[0], hp[1] - 130, .7, t, inv(L4.su, L4.su + .3, t));
      if (!sniff) { aliranSusu(c, mouth[0], mouth[1], bx, BW[1] - 45, sk, t); if (t < L4.se) sparkle(c, hp[0] + 70, hp[1] - 150, 40 * inv(L4.di, L4.di + .2, t)); } } });
  tagSeq(ctx, t, [['BASI?', L4.ba - .05, L4.di, '#ffd23a', 130], ['SUSU BARU', L4.di - .05, L4.n2, '#fff', 110], ['2 MANGKOK!', L4.n2 - .05, null, '#ffd23a', 120]], 290);
});

// ===== 5 "Besoknya, mencret lagi. Malah lebih parah."
const L5 = { be: ls(5), me: wt(5, 'mencret'), la: wt(5, 'lagi'), ma: wt(5, 'malah'), le: wt(5, 'lebih'), pa: wt(5, 'parah') };
SH(ls(5), ls(6), { tr: 'dissolve' }, (ctx, lt, t) => {
  const sh = hitShake(t, [L5.le], 10);
  const cam = shCam(CKS(t, [[ls(5), { x: 760, y: 1330, z: 2.0 }], [L5.ma, { x: 700, y: 1340, z: 1.7 }, easeInOut], [ls(6), { x: 695, y: 1345, z: 1.75 }, ease]], 2), sh);
  const big = inv(L5.ma, L5.le + .2, t);
  teras(ctx, t, cam, { pagi: 1, mat: { mess: 1 + .5 * big, mess2: big, flies: 3 + Math.round(big * 3) },
    cat: { x: 610, lie: 1, ears: 1, face: EM(t, [[ls(5) - .2, 'meringis'], [L5.le, { eyes: 'x', mouth: 'wobble' }]], 7) } });
  tagSeq(ctx, t, [['MENCRET LAGI', L5.me - .05, L5.ma, '#fff', 110], ['LEBIH PARAH!', L5.le - .05, null, '#ff6a5a', 116]], 290);
});

// ===== 6 "Rani bingung: Padahal dia suka banget."
const L6 = { ra: ls(6), bi: wt(6, 'bingung'), pa: wt(6, 'padahal'), su: wt(6, 'suka'), ba: wt(6, 'banget') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 420, y: 1250, z: 1.7 }], [L6.pa, { x: 430, y: 1270, z: 1.85 }, ease], [ls(7), { x: 432, y: 1275, z: 1.9 }, ease]], 2);
  const scratch = Math.sin(t * 14) * 14;
  teras(ctx, t, cam, { fR: EM(t, [[ls(6) - .2, { eyes: 'normal', mouth: 'wobble', browAng: .3, look: [.5, .7] }], [L6.pa, { eyes: 'half', mouth: 'frown', browAng: .35, look: [.6, .8] }]], 3),
    armsR: { R: reach(RX, BK, S, 1, RX + 80 + scratch, BK - 760, -1), L: idleArms(t, 2).L }, bowls: [{ x: 160, fill: 0 }],
    cat: { x: 470, rub: 1, happy: true, face: EM(t, [[ls(6) - .2, 'lega']], 7) },
    front: c => { for (let i = 0; i < 3; i++) { const k = ((t * .8 + i * .33) % 1); hatiK(c, 360 + i * 30, 1400 - k * 220, 22, 1 - k); } if (t > L6.bi) for (let i = 0; i < 2; i++) qmark(c, RX - 120 + i * 230, BK - 860 - i * 20, 70, (i - .5) * .3, inv(L6.bi + i * .15, L6.bi + i * .15 + .2, t)); } });
  tagSeq(ctx, t, [['BINGUNG', L6.bi - .05, L6.pa, '#fff', 116], ['PADAHAL SUKA BANGET', L6.pa - .05, null, '#ffd23a', 90]], 290);
});

// ===== 7a "Kata Ibu, doyan belum tentu cocok." ===== 7b "Banyak kucing dewasa nggak kuat gula susu." (dunia susu)
const L7 = { ka: ls(7), ib: wt(7, 'ibu'), do: wt(7, 'doyan'), be: wt(7, 'belum'), co: wt(7, 'cocok'), ba: wt(7, 'banyak'), ku: wt(7, 'kucing'), de: wt(7, 'dewasa'), ng: wt(7, 'nggak'), gu: wt(7, 'gula'), su: wt(7, 'susu') };
SH(ls(7), L7.ba, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 700, y: 1130, z: 1.8 }], [L7.be, { x: 690, y: 1120, z: 1.95 }, ease], [L7.ba, { x: 685, y: 1118, z: 2.0 }, ease]], 2);
  teras(ctx, t, cam, { pagi: .3, door: 1, mat: { mess: 0 }, fI: EM(t, [[ls(7) - .2, { eyes: 'normal', mouth: 'smile', look: [-.6, 0] }], [L7.be, { eyes: 'half', mouth: 'smirk', browOne: 1, look: [-.6, 0] }]], 5),
    armsI: { L: reach(IX, BK, S, 1, IX - 120, BK - 760, 1), R: idleArms(t, 2).R }, fR: EM(t, [[ls(7) - .2, 'sadar', { look: [.9, -.2] }]], 3) });
  tagSeq(ctx, t, [['KATA IBU', ls(7) - .05, L7.do, '#fff', 112], ['DOYAN...', L7.do - .05, null, '#fff', 112, 260], ['BELUM TENTU COCOK', L7.be - .05, null, '#ffd23a', 92, 390]]);
});
const LAK = (() => { const r = rng(17), o = []; for (let i = 0; i < 9; i++) o.push({ x: 120 + r() * 840, y: 600 + r() * 900, r: 60 + r() * 30, sp: .5 + r(), ph: r() * TAU, rot: (r() - .5) * .8 }); return o; })();
SH(L7.ba, ls(8), { tr: 'portal', zoomOut: { x: 540, y: 960, r: 260 } }, (ctx, lt, t) => {
  const g = ctx.createRadialGradient(540, 900, 100, 540, 960, 1200); g.addColorStop(0, '#fffdf6'); g.addColorStop(1, '#ece2c8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,230,160,.35)'; for (let i = 0; i < 26; i++) { circle(ctx, (i * 397) % W, (i * 233 + t * 40) % H, 16 + (i % 3) * 8); ctx.fill(); }
  const k = inv(L7.gu - .2, L7.su + .3, t);
  LAK.forEach((l, i) => drawLaktosa(ctx, l.x + Math.sin(t * l.sp + l.ph) * 30, l.y + Math.cos(t * l.sp + l.ph) * 24, l.r * (1 + .25 * k), { rot: l.rot + Math.sin(t + i) * .1, face: i % 3 === 0 ? EM(t, [[L7.ba - .2, 'licik']], 20 + i) : null, t }));
  // kucing dewasa (kepala) meringis di bawah
  drawKucingK(ctx, 640, 1830, 1.4, { t, face: EM(t, [[L7.ba - .2, 'netral', { look: [-.4, -.6] }], [L7.ng, 'meringis']], 7), ears: inv(L7.ng, L7.ng + .3, t) });
  tagSeq(ctx, t, [['KUCING DEWASA', L7.ku - .05, L7.ng, '#fff', 104], ['NGGAK KUAT', L7.ng - .05, L7.gu, '#ff6a5a', 116], ['GULA SUSU', L7.gu - .05, null, '#ffd23a', 120]], 290);
});

// ===== 8a "Waktu masih bayi," ===== 8b "ususnya bikin zat pencerna susu. Begitu disapih, zatnya makin sedikit." (usus)
const L8 = { wa: ls(8), ma: wt(8, 'masih'), ba: wt(8, 'bayi'), us: wt(8, 'ususnya'), bi: wt(8, 'bikin'), za: wt(8, 'zat'), pe: wt(8, 'pencerna'), be: wt(8, 'begitu'), di: wt(8, 'disapih'), zn: wt(8, 'zatnya'), mk: wt(8, 'makin'), se: wt(8, 'sedikit') };
SH(ls(8), L8.us, { tr: 'portal', zoomOut: { x: 700, y: 1200, r: 70 } }, (ctx, lt, t) => {
  const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1100); g.addColorStop(0, '#ffe9c2'); g.addColorStop(1, '#e8b37a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  scr(ctx, c => { c.translate(540, 1150); const z = 1.9 + .12 * inv(ls(8), L8.us, t); c.scale(z, z); c.translate(-650, -1420);
    rrect(c, -100, 1420, 1300, 600, 0); c.fillStyle = '#d98f5a'; c.fill();
    drawKucingK(c, 700, 1480, 1.1, { t, lie: 1, face: { eyes: 'happy', mouth: 'smile' } });
    [730, 820].forEach((kx, i) => drawKucingK(c, kx, 1490, .42, { t: t + i * .4, kit: true, drink: .5, lap: true, happy: true, face: EM(t, [[ls(8) - .2, { eyes: 'happy', mouth: 'smile' }]], 8 + i) }));
    for (let i = 0; i < 3; i++) { const k = ((t * .7 + i * .33) % 1); hatiK(c, 730 + i * 50, 1330 - k * 160, 14, 1 - k); } });
  timeGrade(ctx, .25, 'senja');
  tagSeq(ctx, t, [['WAKTU MASIH BAYI', ls(8) - .05, null, '#fff', 100]], 290);
});
const ENZ = (() => { const r = rng(23), o = []; for (let i = 0; i < 8; i++) o.push({ x: 140 + (i % 4) * 260 + r() * 60, y: i < 4 ? 760 : 1260, ph: r() * TAU }); return o; })();
SH(L8.us, ls(9), { tr: 'dissolve' }, (ctx, lt, t) => {
  ususBG(ctx, t, {});
  const fade = inv(L8.di, L8.mk + .3, t);
  ENZ.forEach((e, i) => { const keep = i === 2; const a = keep ? 1 : 1 - fade; if (a <= 0) return;
    const ph = ((t * .9 + e.ph) % 1), sp = clamp((ph - .35) / .3);
    ctx.save(); ctx.globalAlpha = a; drawLaktosa(ctx, e.x + 130, e.y, 46, { split: sp, t }); drawEnzim(ctx, e.x, e.y, 60, { t: t + i, rot: 0, chomp: sp > 0 && sp < 1 ? .1 : Math.abs(Math.sin((t + i) * 8)) }); ctx.restore(); });
  scr(ctx, c => drawMeterK(c, 190, 1640, 700, 70, 1 - .85 * fade, 'ZAT PENCERNA SUSU'));
  tagSeq(ctx, t, [['ZAT PENCERNA', L8.za - .05, L8.di, '#7dff9a', 116], ['DISAPIH', L8.di - .05, L8.mk, '#fff', 120], ['MAKIN SEDIKIT', L8.mk - .05, null, '#ffd23a', 112]], 290);
});

// ===== 9 "Gula susu yang nggak kecerna narik air ke usus. Jadilah mencret." (usus)
const L9 = { gu: ls(9), ng: wt(9, 'nggak'), ke: wt(9, 'kecerna'), na: wt(9, 'narik'), ai: wt(9, 'air'), us: wt(9, 'usus'), ja: wt(9, 'jadilah'), me: wt(9, 'mencret') };
const SUG = [[260, 900], [560, 1060], [840, 880], [380, 1200], [720, 1240]];
const DROPS = (() => { const r = rng(31), o = []; for (let i = 0; i < 18; i++) o.push({ x: 60 + r() * 960, top: r() < .5, d: r() * .8, s: .6 + r() * .5 }); return o; })();
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const pull = inv(L9.na - .1, L9.ja, t), flow = inv(L9.ja - .1, L9.me, t), sw = .9 * pull;
  const sh = hitShake(t, [L9.me], 14);
  scr(ctx, c => { c.translate(sh[0], sh[1]);
    const [top, bot] = ususBG(c, t, { swell: sw, flow });
    drawEnzim(c, 900, bot - 140, 50, { t, chomp: .1, sleep: true });
    const fx = flow * flow * 1400;
    SUG.forEach(([x, y], i) => drawLaktosa(c, x + fx, y, 58, { t, face: EM(t, [[ls(9) - .2, 'licik'], [L9.ja, 'kaget']], 30 + i) }));
    DROPS.forEach((d, i) => { const k = clamp((pull - d.d * .6) / .4); if (k <= 0) return; const tg = SUG[i % SUG.length], y0 = d.top ? top - 60 : bot + 60;
      drawTetesK(c, lerp(d.x, tg[0], k * .7) + fx, lerp(y0, tg[1] + (d.top ? -90 : 90), k), 22 * d.s, 1 - flow * .5); });
    if (flow > 0) sfxText(c, 'WUSHH!', 540 + fx * .2, 1660, 110, flow, '#fff', -.08); });
  tagSeq(ctx, t, [['NGGAK KECERNA', L9.ng - .05, L9.na, '#fff', 104], ['NARIK AIR', L9.na - .05, L9.ja, '#8fd8ff', 120], ['MENCRET!', L9.me - .05, null, '#ffd23a', 130]], 290);
});

// ===== 10a "Sekarang mangkoknya isi air putih. Kucingnya tetap mampir." ===== 10b "Padahal dulu," -> loop
const L10 = { se: ls(10), mk: wt(10, 'mangkoknya'), ai: wt(10, 'air'), pu: wt(10, 'putih'), ku: wt(10, 'kucingnya'), te: wt(10, 'tetap'), mp: wt(10, 'mampir'), pa: wt(10, 'padahal') };
SH(ls(10), L10.pa, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 600, y: 1470, z: 2.4 }], [L10.ku - .05, { x: 560, y: 1340, z: 1.6 }, easeInOut], [L10.pa, { x: 565, y: 1345, z: 1.65 }, ease]], 2);
  const pet = Math.sin(t * 5) * 20;
  teras(ctx, t, cam, { mat: { mess: 0, clean: win(t, L10.ku, L10.pa + 1) }, bowls: [{ x: BW[0], fill: .85, liq: 'air' }],
    fR: t > L10.ku - .2 ? EM(t, [[ls(10), 'lega', { look: [.6, .7] }]], 3) : EM(t, [[ls(10), 'netral', { look: [.6, .7] }]], 3),
    armsR: t > L10.ku ? { R: reach(RX, BK, S, 1, 600 + pet, BK - 210, -1), L: idleArms(t, 2).L } : idleArms(t, 2),
    cat: { drink: t < L10.ku ? 1 : 0, lap: t < L10.ku, happy: true, face: EM(t, [[ls(10) - .2, 'lega'], [L10.ku, { eyes: 'happy', mouth: 'grin' }]], 7) },
    front: c => { if (t > L10.ku) for (let i = 0; i < 3; i++) { const k = ((t * .8 + i * .33) % 1); hatiK(c, 560 + i * 40, 1380 - k * 220, 22, 1 - k); } } });
  tagSeq(ctx, t, [['AIR PUTIH', L10.ai - .05, L10.ku, '#8fd8ff', 120], ['TETAP MAMPIR', L10.te - .05, null, '#ffd23a', 112]], 290);
});
SH(L10.pa, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));

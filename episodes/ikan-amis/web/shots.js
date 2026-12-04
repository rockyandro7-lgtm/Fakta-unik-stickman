// ---------- Fakta Unik: "Ikan amis dicuci berkali-kali tetap amis" (~58 dtk, tanpa CTA) ----------
// Bentuk cerita kesembilan belas: "penghitung yang terus naik" (kucing di jendela bertambah tiap trik gagal), tanpa taruhan, tanpa lelucon sisipan.
// Dapur = dapurBack/dapurMeja (env_listrik) + ikan/baskom/piring (env_ikan) + aset baru env_amis.js. Loop: shot terakhir = hook dengan waktu negatif.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };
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
const EF = (t, keys, seed) => exprTrack(t, keys, { seed, saccade: false, idleBlink: false });
const EM = (t, keys, seed) => exprTrack(t, keys, { seed, saccade: false });
const EC = (t, keys, seed) => exprTrack(t, keys, { seed });
const _blurBuf = document.createElement('canvas'); _blurBuf.width = W; _blurBuf.height = H; const _bctx = _blurBuf.getContext('2d');
function blurLayer(ctx, draw, px) {
  _bctx.setTransform(1, 0, 0, 1, 0, 0); _bctx.filter = 'none'; _bctx.globalAlpha = 1; _bctx.clearRect(0, 0, W, H); draw(_bctx);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${px}px)`; ctx.drawImage(_blurBuf, -W * .02, -H * .02, W * 1.04, H * 1.04); ctx.restore();
}
const scr = (ctx, f) => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); f(ctx); ctx.restore(); };
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104) => scr(ctx, c => popText(c, str, 540, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 300) => list.forEach(([str, a, b, col, size]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', y, size || 104));
const inCam = (ctx, cam, f) => { ctx.save(); applyCam(ctx, cam, 1); f(ctx); ctx.restore(); };
const BK = AML.back, S = 600, BS = AML.basin, PL = AML.plate, BX = AML.budi, IX = AML.ibu;
const RIM = BS[1] - 120 * AML.basinS;   // bibir baskom
const headPos = (px, flip, lean = 0, s = S, py = BK) => [px + flip * s * .765 * Math.sin(lean), py - s * .765 * Math.cos(lean)];
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.3, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const CAT_EXPR = (t, seed, kaget) => i => EF(t, kaget != null && t > kaget ? [[-99, 'kaget', { look: [.8, .3] }]] : [[-99, 'licik', { look: [.8, .5] }]], seed + i);
const ALWAYS = -99;

// ===== adegan dapur bersama =====
// o: { cats:{pops,gone,kaget}, fB, armsB, bx, flipB, bExtra, fI, armsI, ix, flipI, iExtra, fR, armsR, rx, flipR,
//      basinFish:{y,rot,face}, plateFish:{...}, ice 0..1, slosh, bau:{x,y,k,mix}, bowlN, can(false = sedang dipegang), jam, fast, extra }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, { jam: o.jam == null ? 10 : o.jam, fast: o.fast || 0 });
  const cs = o.cats || {}; catsJendela(ctx, t, { pops: cs.pops || [ALWAYS, ALWAYS, ALWAYS], gone: cs.gone || 0, face: CAT_EXPR(t, 100, cs.kaget) });
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? AML.rani : o.rx, o.fR, o.armsR, o.flipR || 1, o.rExtra || {});
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, o.flipI || 1, o.iExtra || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, o.flipB || -1, o.bExtra || {});
  dapurMeja(ctx);
  drawMangkukJeruk(ctx, AML.bowl[0], AML.bowl[1], .9, o.bowlN == null ? 3 : o.bowlN);
  if (o.can !== false) drawPengharum(ctx, AML.can[0], AML.can[1], .55, 0, {});
  drawPiringIkan(ctx, PL[0], PL[1], .9, { puddle: o.puddle || 0 });
  if (o.plateFish) drawIkan(ctx, PL[0] + 6, PL[1] - 50, .75, Object.assign({ t }, o.plateFish));
  drawBaskomAir(ctx, BS[0], BS[1], AML.basinS, { t, slosh: o.slosh || 0 });
  if (o.ice) [[-70, -8, .1], [10, 4, .7], [80, -6, 1.3]].forEach(([dx, dy, r], i) => { const k = clamp(o.ice * 3 - i); if (k > 0) drawEs(ctx, BS[0] + dx, lerp(RIM - 200, RIM + dy, easeIn(k)), .7, r + t * .2); });
  if (o.basinFish) { const f = o.basinFish; ctx.save(); if (!f.out) { ctx.beginPath(); ctx.rect(-3000, -3000, 6000, 3000 + RIM + 6); ctx.clip(); }
    drawIkan(ctx, f.x == null ? BS[0] : f.x, f.y, .7, { t, wet: 1, drip: f.drip || 0, rot: f.rot || 0, face: f.face }); ctx.restore(); }
  if (o.bau) { const b = o.bau; drawBau(ctx, b.x, b.y, 1, t, b.k, { mix: b.mix || 0 }); }
  if (o.extra) o.extra(ctx);
}
// gumpal bau melayang dari ikan ke jendela (para kucing mencium)
function bauKeJendela(ctx, t, from, k, mix = 0) {
  if (k <= 0) return; for (let i = 0; i < 5; i++) { const q = (t * .32 + i / 5) % 1, x = lerp(from[0], 250, q), y = lerp(from[1], 430, q) - Math.sin(q * Math.PI) * 160;
    gumpalBau(ctx, x, y, 26 + 26 * q, t, k * Math.sin(q * Math.PI) * .85, mix, i + 2); }
}
// pose Budi mencuci: kedua tangan memegang ikan di (fx, fy)
const armsCuci = (fx, fy, bx = BX) => ({ R: reach(bx, BK, S, -1, fx + 70, fy + 6, -1), L: reach(bx, BK, S, -1, fx + 20, fy + 14, -1) });
// siklus celup (deterministik dari waktu): y ikan
const DIP = .82;
const dipY = t => { const ph = ((t / DIP) % 1 + 1) % 1; return RIM - 70 + 150 * Math.sin(Math.PI * clamp((ph - .15) / .55)); };

// ===== 0 HOOK: Ikan ini udah Budi cuci lima kali, tapi amisnya masih kecium sampai teras =====
const H0 = { ik: wt(0, 'ikan'), cu: wt(0, 'cuci'), li: wt(0, 'lima'), ka: wt(0, 'kali'), am: wt(0, 'amisnya'), ma: wt(0, 'masih'), ke: wt(0, 'kecium'), te: wt(0, 'teras') };
const cam0 = tl => CKS(tl, [[-3, { x: 820, y: 1070, z: 1.5 }], [0, { x: 820, y: 1070, z: 1.55 }, ease], [.7, { x: 820, y: 1090, z: 1.75 }, easeOut], [H0.am - .1, { x: 800, y: 1110, z: 1.85 }, ease],
  [H0.ke, { x: 780, y: 1040, z: 1.7 }, ease], [H0.te + .25, { x: 520, y: 880, z: 1.02 }, easeInOut], [ls(1), { x: 510, y: 870, z: 1.0 }, ease]], 2);
function hookScene(ctx, t, cam, tl) {
  const fy = dipY(tl), sniff = inv(H0.ma - .1, H0.ma + .2, tl) * (tl > 0 ? 1 : 0);
  dapur(ctx, tl + 100, cam, { slosh: 1, basinFish: { y: fy, rot: -.05, face: EF(tl, [[-99, 'meringis', { look: [.5, -.3] }]], 9) },
    bau: { x: BS[0] - 10, y: fy - 50, k: 1 },
    fB: EM(tl, [[-99, 'ngeden', { look: [-.7, .6] }], [H0.ma, 'meringis', { look: [-.6, .5] }], [H0.te, 'cemas', { look: [-.9, -.2] }]], 30),
    bExtra: { lean: -.06 - sniff * .1 }, armsB: armsCuci(BS[0], fy),
    extra: c => bauKeJendela(c, tl + 100, [BS[0], fy - 160], 1) });
  // cipratan saat ikan masuk air
  const ph = ((tl / DIP) % 1 + 1) % 1, sp = inv(.3, .55, ph);
  if (sp > 0 && sp < 1) inCam(ctx, cam, c => { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .45; ellipse(c, BS[0] + Math.cos(a) * 150 * sp, RIM - 10 + Math.sin(a) * 110 * sp + 240 * sp * sp, 9, 12); fillStroke(c, IKP.drop, 3, IKP.dropDk); } });
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = cam0(t); hookScene(ctx, t, cam, t);
  tagSeq(ctx, t, [['DICUCI 5x', H0.li - .1, H0.am, '#9fd3ff', 120], ['MASIH AMIS!', H0.ma - .05, null, '#9dff7a', 120]], 290);
});

// ===== 1 Rani tutup hidung: "Kurang lama, Bud. Cuci lagi." =====
const T1 = { ra: wt(1, 'rani'), tu: wt(1, 'tutup'), hi: wt(1, 'hidung'), ku: wt(1, 'kurang'), la: wt(1, 'lama'), bu: wt(1, 'bud'), cu: wt(1, 'cuci'), lg: wt(1, 'lagi') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 760, y: 1080, z: 1.3 }], [ls(2), { x: 800, y: 1070, z: 1.4 }]], 2);
  blurLayer(ctx, c => dapur(c, t, cam, { slosh: .5, basinFish: { y: dipY(t) }, bau: { x: BS[0] - 10, y: dipY(t) - 50, k: 1 }, fB: EXPR.cemas, armsB: armsCuci(BS[0], dipY(t)) }), 7);
  scr(ctx, c => {
    const z = lerp(1.06, 1, easeOut(inv(ls(1), ls(1) + .7, t))); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    const pinch = easeOut(inv(T1.ra, T1.tu + .2, t)), fan = t > T1.cu ? Math.sin(t * 14) * .25 : 0;
    drawStick(c, C(RANI, { x: 260, y: 2250, s: 1800, shadow: false, flip: 1, armLen: 1.3, headTilt: -.05 + (t > T1.ku ? Math.sin(t * 6) * .02 : 0),
      arms: { R: pinch > 0 ? reach(260, 2250, 1800, 1, lerp(520, 330, pinch), lerp(1500, 930, pinch), 1) : [.3, -.2], L: t > T1.cu ? [-.2 + fan, -.9] : [.3, -.2] },
      face: EC(t, [[ls(1), 'curiga', { look: [.8, .1] }], [T1.ku, 'sombong', { look: [.6, -.2] }], [T1.cu, 'licik', { look: [.8, 0] }]], 2) }));
    // jari menjepit hidung (digambar di atas wajah)
    if (pinch > .7) { const a = inv(.7, 1, pinch), hx = 300, hy = 935; c.save(); c.globalAlpha = a; circle(c, hx, hy, 58); fillStroke(c, HEAD, 9); line(c, hx - 30, hy - 6, hx + 30, hy - 6, 7); line(c, hx - 30, hy + 18, hx + 26, hy + 18, 7); c.restore(); }
    for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; gumpalBau(c, lerp(1150, 450, q), 700 + i * 160 + Math.sin(q * 6) * 30, 60, t, Math.sin(q * Math.PI) * .7, 0, i); }
  });
  tagSeq(ctx, t, [['KURANG LAMA!', T1.ku - .05, T1.cu, '#fff', 116], ['CUCI LAGI!', T1.cu - .05, null, '#9fd3ff', 120]], 250);
});

// ===== 2 Masalahnya, sejak ikan ini masuk rumah, kucing di jendela terus nambah =====
const T2 = { ma: wt(2, 'masalahnya'), se: wt(2, 'sejak'), ik: wt(2, 'ikan'), mr: wt(2, 'masuk'), ru: wt(2, 'rumah'), ku: wt(2, 'kucing'), je: wt(2, 'jendela'), te: wt(2, 'terus'), na: wt(2, 'nambah') };
const POP2 = [T2.se + .05, T2.ru, T2.je];
SH(ls(2), ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 520, y: 760, z: 1.3 }], [T2.se, { x: 330, y: 560, z: 1.75 }, easeOut], [T2.je, { x: 250, y: 520, z: 2.0 }, ease], [ls(3), { x: 245, y: 510, z: 2.1 }, ease]], 2);
  dapur(ctx, t, cam, { cats: { pops: POP2 }, basinFish: { y: dipY(t) }, bau: { x: BS[0] - 10, y: dipY(t) - 50, k: 1 }, fB: EXPR.ngeden, armsB: armsCuci(BS[0], dipY(t)), slosh: .6,
    extra: c => bauKeJendela(c, t, [BS[0], dipY(t) - 160], 1) });
  POP2.forEach((p, i) => { const q = toScreen(cam, AML.cats[i][0], AML.cats[i][1] - 150); sfxS(ctx, '+1', q[0] + 40, q[1], 70, win(t, p, p + .6), '#ffd23a', .1); });
  const n = POP2.filter(p => t > p).length;
  tagSeq(ctx, t, [['SEJAK IKAN MASUK...', T2.se - .05, T2.ku, '#fff', 88]], 290);
  if (t > T2.ku - .05) scrTag(ctx, 'KUCING: ' + n, inv(T2.ku - .05, T2.ku + .1, t), '#ffd23a', 290, 120);
  scrTag(ctx, 'TERUS NAMBAH!', inv(T2.na - .05, T2.na + .1, t), '#ff8a5a', 1620, 104);
});

// ===== 3 Direndam air es sejam, tetap amis. Kucingnya empat. =====
const T3 = { di: wt(3, 'direndam'), ai: wt(3, 'air'), es: wt(3, 'es'), se: wt(3, 'sejam'), te: wt(3, 'tetap'), am: wt(3, 'amis'), ku: wt(3, 'kucingnya'), em: wt(3, 'empat') };
const PSTATE3 = [ALWAYS, ALWAYS, ALWAYS, T3.em - .05];
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 820, y: 1120, z: 1.7 }], [T3.es + .2, { x: 800, y: 1170, z: 1.95 }, easeOut], [T3.te - .1, { x: 810, y: 1110, z: 1.8 }, ease], [T3.ku - .1, { x: 800, y: 1090, z: 1.75 }, ease],
    [T3.ku + .3, { x: 260, y: 540, z: 1.9 }, easeInOut], [ls(4), { x: 255, y: 530, z: 2.0 }, ease]], 2);
  const lift = easeInOut(inv(T3.te - .2, T3.te + .2, t)), fy = lerp(RIM + 8, RIM - 120, lift), sniff = inv(T3.te, T3.te + .2, t);
  dapur(ctx, t, cam, { cats: { pops: PSTATE3 }, ice: inv(T3.es - .1, T3.es + .5, t), jam: lerp(10, 11, easeInOut(inv(T3.se - .1, T3.te - .1, t))), fast: win(t, T3.se - .1, T3.te, .1),
    basinFish: { y: fy, rot: -.05, drip: lift, face: EF(t, [[ls(3), 'cemas', { look: [.3, -.6] }], [T3.se, { eyes: 'flinch', mouth: 'wobble', sweat: 0 }]], 11) },
    bau: { x: BS[0] - 10, y: fy - 50, k: lerp(.35, 1, sniff) },
    fB: EM(t, [[ls(3), 'bangga', { look: [-.7, .6] }], [T3.te + .05, 'meringis', { look: [-.6, .4] }]], 31), bExtra: { lean: -.05 - sniff * .12 }, armsB: armsCuci(BS[0], fy),
    extra: c => { if (t > T3.ku) bauKeJendela(c, t, [BS[0], fy - 160], 1); } });
  if (t > T3.ai && t < T3.te) inCam(ctx, cam, c => { const p = [BS[0] + 20, RIM - 60]; [0, 1, 2].forEach(i => { const q = clamp((t - T3.es - i * .15) / .3); if (q > 0 && q < 1) sfxText(c, 'PLUNG', p[0] - 120 + i * 120, p[1] - 80 - q * 40, 48, Math.sin(q * Math.PI), '#fff', -.1); }); });
  const q = toScreen(cam, AML.cats[3][0], AML.cats[3][1] - 150); sfxS(ctx, '+1', q[0] + 40, q[1], 70, win(t, T3.em - .05, ls(4) + .3), '#ffd23a', .1);
  tagSeq(ctx, t, [['AIR ES', T3.ai - .05, T3.se, '#9fd3ff', 120], ['SEJAM...', T3.se - .05, T3.te, '#fff', 120], ['TETAP AMIS!', T3.te - .05, T3.ku - .05, '#9dff7a', 120]], 290);
  if (t > T3.ku - .05) scrTag(ctx, 'KUCING: ' + (t > T3.em - .05 ? 4 : 3), inv(T3.ku - .05, T3.ku + .1, t), '#ffd23a', 290, 120);
});

// ===== 4 Disemprot pengharum ruangan, jadi amis rasa melati. Kucingnya lima. =====
const T4 = { di: wt(4, 'disemprot'), pe: wt(4, 'pengharum'), ru: wt(4, 'ruangan'), ja: wt(4, 'jadi'), am: wt(4, 'amis'), ra: wt(4, 'rasa'), me: wt(4, 'melati'), ku: wt(4, 'kucingnya'), li: wt(4, 'lima') };
const PSTATE4 = [ALWAYS, ALWAYS, ALWAYS, ALWAYS, T4.li - .05];
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 880, y: 1050, z: 1.55 }], [T4.pe, { x: 860, y: 1060, z: 1.7 }, easeOut], [T4.ja - .1, { x: 840, y: 1070, z: 1.75 }, ease], [T4.me, { x: 860, y: 1030, z: 1.9 }, ease],
    [T4.ku - .1, { x: 850, y: 1040, z: 1.85 }, ease], [T4.ku + .3, { x: 260, y: 520, z: 1.9 }, easeInOut], [ls(5), { x: 255, y: 510, z: 2.0 }, ease]], 2);
  const spray = win(t, T4.di, T4.ja + .2, .12), mix = easeInOut(inv(T4.pe, T4.me, t)), hand = [900, 1090], cough = t > T4.am && t < T4.ku;
  const fy = RIM - 10;
  dapur(ctx, t, cam, { cats: { pops: PSTATE4 }, ice: 1, can: false, basinFish: { y: fy, rot: -.05, face: EF(t, [[ls(4), 'cemas', { look: [.6, -.5] }], [T4.ja, 'meringis', {}]], 12) },
    bau: { x: BS[0] - 10, y: fy - 50, k: 1, mix: mix * .6 },
    fB: EM(t, [[ls(4), 'licik', { look: [-.7, .5] }], [T4.am, { eyes: 'flinch', mouth: 'wobble', sweat: 1, browAng: .25 }]], 32), bExtra: { headTilt: cough ? Math.sin(t * 18) * .06 : 0 },
    armsB: { R: reach(BX, BK, S, -1, hand[0] + 20, hand[1] - 40, -1), L: cough ? reach(BX, BK, S, -1, BX - 70, 1060, -1) : [.3, -.3] },
    extra: c => { drawPengharum(c, hand[0], hand[1] + 40, .55, -.35, { press: spray });
      const m = pengharumMulut(hand[0], hand[1] + 40, .55, -.35); kabutMelati(c, m[0], m[1], Math.atan2(fy - 60 - m[1], BS[0] - m[0]), t, spray);
      if (t > T4.ku) bauKeJendela(c, t, [BS[0], fy - 160], 1, mix * .6); } });
  const bp = toScreen(cam, BX - 160, 760); sfxS(ctx, 'PSSST!', bp[0], bp[1], 74, win(t, T4.di, T4.ja), '#ff9ad0', -.12); sfxS(ctx, 'UHUK!', bp[0] + 220, bp[1] - 40, 80, win(t, T4.me, T4.ku), '#fff', .12);
  const q = toScreen(cam, AML.cats[4][0], AML.cats[4][1] - 150); sfxS(ctx, '+1', q[0] + 60, q[1], 70, win(t, T4.li - .05, ls(5) + .3), '#ffd23a', .1);
  tagSeq(ctx, t, [['PENGHARUM RUANGAN', T4.pe - .05, T4.ja, '#ff9ad0', 92], ['AMIS RASA MELATI', T4.am - .05, T4.ku - .05, '#ff9ad0', 96]], 290);
  if (t > T4.ku - .05) scrTag(ctx, 'KUCING: ' + (t > T4.li - .05 ? 5 : 4), inv(T4.ku - .05, T4.ku + .1, t), '#ffd23a', 290, 120);
});

// ===== 5a Ibu pulang, peras satu jeruk nipis ke ikan =====
const T5 = { ib: wt(5, 'ibu'), pu: wt(5, 'pulang'), pe: wt(5, 'peras'), sa: wt(5, 'satu'), je: wt(5, 'jeruk'), ni: wt(5, 'nipis'), ke: wt(5, 'ke'), ik: wt(5, 'ikan'), tu: wt(5, 'tunggu'), sb: wt(5, 'sebentar'), te: wt(5, 'terus'), di: wt(5, 'dibilas'), sk: wt(5, 'sekali') };
const CATS5 = [ALWAYS, ALWAYS, ALWAYS, ALWAYS, ALWAYS];
const IXIN = -260;
SH(ls(5), T5.tu, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 470, y: 1020, z: 1.2 }], [T5.pu + .3, { x: 480, y: 1040, z: 1.3 }, easeOut], [T5.pe, { x: 560, y: 1130, z: 1.7 }, easeInOut], [T5.tu, { x: 580, y: 1150, z: 1.85 }, ease]], 2);
  const ix = kf(t, [[ls(5) - .2, IXIN], [T5.pu + .35, IX, easeOut]]), walking = ix < IX - .5, wk = walkCycle(ix - IXIN, S, 1);
  const sq = win(t, T5.pe, T5.tu + .2, .12), hand = [PL[0] - 20, 1110 - sq * 10];
  dapur(ctx, t, cam, { cats: { pops: CATS5 }, ice: 1, plateFish: { wet: .5, face: EF(t, [[ls(5), 'cemas', { look: [-.6, -.6] }], [T5.ik, 'kaget', { look: [0, -.8] }]], 13) },
    bau: { x: PL[0], y: PL[1] - 110, k: 1 }, bowlN: t > T5.pe - .3 ? 2 : 3,
    fI: EM(t, [[ls(5), 'netral', { look: [.7, .3] }], [T5.pe, 'licik', { look: [.6, .8] }]], 33), ix,
    iExtra: walking ? { legs: wk.legs, bob: wk.bob, lean: wk.lean } : {},
    armsI: t > T5.pe - .3 ? { R: reach(ix, BK, S, 1, hand[0] - 20, hand[1] + 20, 1), L: [.3, -.3] } : (walking ? wk.arms : idleArms(t)),
    fB: EM(t, [[ls(5), 'cemas', { look: [-.8, .2] }], [T5.pe + .2, 'curiga', { look: [-.8, .4] }]], 34), bExtra: { headTilt: .04 },
    extra: c => { if (t > T5.pe - .3) { drawJeruk(c, hand[0], hand[1], 46, { half: true, squeeze: sq * (.6 + .4 * Math.sin(t * 16)), rot: 1.2 }); perasan(c, hand[0] + 10, hand[1] + 40, PL[1] - 60, t, sq); } } });
  if (t > T5.je - .05 && t < T5.tu) inCam(ctx, cam, c => glint(c, PL[0] - 30, 1060, 60, t, T5.je));
  tagSeq(ctx, t, [['IBU PULANG', T5.ib - .05, T5.pe, '#ff9ad0', 112], ['1 JERUK NIPIS', T5.sa - .05, null, '#c9ea6a', 112]], 290);
});
// ===== 5b tunggu sebentar, terus dibilas sekali =====
SH(T5.tu, ls(6), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.tu, { x: 620, y: 1140, z: 1.75 }], [T5.te, { x: 650, y: 1140, z: 1.7 }, ease], [T5.sk, { x: 700, y: 1120, z: 1.65 }, ease], [ls(6), { x: 710, y: 1110, z: 1.62 }, ease]], 2);
  const lift = easeInOut(inv(T5.te - .1, T5.di + .1, t)), dip = Math.sin(Math.PI * inv(T5.di + .1, T5.sk + .25, t)), back = easeInOut(inv(T5.sk + .25, ls(6) - .05, t));
  const fx = lerp(lerp(PL[0] + 6, BS[0], lift), PL[0] + 6, back), fy = lerp(lerp(PL[1] - 50, RIM - 70, lift), PL[1] - 50, back) + dip * 120;
  const onPlate = lift <= 0 || back >= 1;
  dapur(ctx, t, cam, { cats: { pops: CATS5 }, ice: 1, slosh: dip, plateFish: onPlate ? { wet: back >= 1 ? 1 : .5, face: EF(t, [[T5.tu, 'cemas', { look: [0, -.6] }]], 14) } : null,
    basinFish: onPlate ? null : { x: fx, y: fy, out: dip < .2, drip: 1 },
    bau: { x: fx, y: fy - 60, k: lerp(1, .7, inv(T5.tu, T5.te, t)) },
    fI: EM(t, [[T5.tu, 'netral', { look: [.5, .6] }], [T5.di, 'bangga', { look: [.6, .5] }]], 35),
    armsI: onPlate ? idleArms(t) : { R: reach(IX, BK, S, 1, fx - 60, fy + 6, 1), L: reach(IX, BK, S, 1, fx - 110, fy + 14, 1) },
    fB: EM(t, [[T5.tu, 'curiga', { look: [-.8, .4] }]], 36) });
  // jam pasir kecil untuk "tunggu sebentar"
  scr(ctx, c => { const k = win(t, T5.tu, T5.te + .1); if (k <= 0) return; c.save(); c.translate(900, 560); c.scale(backOut(k), backOut(k)); c.rotate(Math.sin(t * 3) * .08);
    rrect(c, -70, -110, 140, 22, 8); fillStroke(c, '#c68a55', 6); rrect(c, -70, 88, 140, 22, 8); fillStroke(c, '#c68a55', 6);
    c.beginPath(); c.moveTo(-50, -88); c.lineTo(50, -88); c.lineTo(8, 0); c.lineTo(50, 88); c.lineTo(-50, 88); c.lineTo(-8, 0); c.closePath(); fillStroke(c, 'rgba(220,240,255,.85)', 6);
    const s = inv(T5.tu, T5.te, t); c.beginPath(); c.moveTo(-40 * (1 - s), -80 + 70 * s); c.lineTo(40 * (1 - s), -80 + 70 * s); c.lineTo(0, -6); c.closePath(); c.fillStyle = '#ffd23a'; c.fill();
    c.beginPath(); c.moveTo(-44, 84); c.lineTo(44, 84); c.lineTo(44 * (1 - s * .5), 84 - 50 * s); c.lineTo(-44 * (1 - s * .5), 84 - 50 * s); c.closePath(); c.fill(); c.restore(); });
  if (dip > .3) inCam(ctx, cam, c => sfxText(c, 'BYUR', BS[0] + 150, RIM - 150, 64, dip, '#9fd3ff', .1));
  tagSeq(ctx, t, [['TUNGGU SEBENTAR...', T5.tu - .05, T5.te, '#fff', 96], ['BILAS SEKALI', T5.di - .05, null, '#9fd3ff', 112]], 290);
});

// ===== 6 Amisnya nyaris hilang. Kucing-kucingnya bubar. =====
const T6 = { am: wt(6, 'amisnya'), ny: wt(6, 'nyaris'), hi: wt(6, 'hilang'), ku: wt(6, 'kucingkucingnya'), bu: wt(6, 'bubar') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 700, y: 1100, z: 1.6 }], [T6.ny, { x: 680, y: 1130, z: 1.85 }, easeOut], [T6.ku - .1, { x: 670, y: 1120, z: 1.9 }, ease], [T6.ku + .3, { x: 260, y: 520, z: 1.8 }, easeInOut], [ls(7), { x: 270, y: 480, z: 1.65 }, ease]], 2);
  const sniff = easeInOut(inv(ls(6), T6.ny, t)), gone = inv(T6.ku + .1, T6.bu + .45, t);
  dapur(ctx, t, cam, { cats: { pops: CATS5, gone, kaget: T6.ku }, ice: 1, plateFish: { wet: .8, dryShine: inv(T6.hi - .1, T6.hi + .2, t), face: EF(t, [[ls(6), 'cemas', { look: [.3, -.6] }], [T6.hi, 'lega', {}]], 15) },
    bau: { x: PL[0], y: PL[1] - 110, k: lerp(.7, .12, easeOut(inv(T6.am, T6.hi + .1, t))) },
    fI: EM(t, [[ls(6), 'bangga', { look: [.5, .5] }]], 37),
    fB: EM(t, [[ls(6), 'curiga', { look: [-.8, .6] }], [T6.hi, 'takjub', { look: [-.7, .5] }]], 38), bx: lerp(BX, 820, sniff), bExtra: { lean: -.28 * sniff } });
  if (t > T6.hi - .05 && t < T6.ku) inCam(ctx, cam, c => glint(c, PL[0] - 40, PL[1] - 110, 70, t, T6.hi));
  [0, 1, 2].forEach(i => { const p = toScreen(cam, AML.cats[i][0] + 20, AML.cats[i][1] - 230); sfxS(ctx, 'MEONG!', p[0] + (i - 1) * 60, p[1] - i * 50, 56, win(t, T6.ku + .15 + i * .12, ls(7) + .3), '#fff', (i - 1) * .15); });
  tagSeq(ctx, t, [['NYARIS HILANG!', T6.ny - .05, T6.ku - .05, '#9dff7a', 112], ['BUBAR!', T6.bu - .1, null, '#ffd23a', 130]], 290);
});

// ===== 7 Rani nggak percaya: "Itu cuma ketutup wangi jeruk, kan?" =====
const T7 = { ra: wt(7, 'rani'), ng: wt(7, 'nggak'), pe: wt(7, 'percaya'), it: wt(7, 'itu'), cu: wt(7, 'cuma'), ke: wt(7, 'ketutup'), wa: wt(7, 'wangi'), je: wt(7, 'jeruk'), ka: wt(7, 'kan') };
// gelembung pikiran Rani: awan bau ditutupi kabut wangi jeruk (ruang LAYAR). k = muncul, x = dicoret
function pikirRani(c, t, cx, cy, k, cover, xk = 0) {
  if (k <= 0) return; c.save(); c.translate(cx, cy); c.scale(k, k); c.translate(-cx, -cy);
  for (const [x, y, r] of [[cx + 190, cy + 300, 22], [cx + 140, cy + 230, 34]]) { circle(c, x, y, r); fillStroke(c, '#fff', 6); }
  cloudShape(c, cx, cy, 230, 4); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); cloudShape(c, cx, cy, 230, 4); c.fillStyle = '#fff'; c.fill();
  gumpalBau(c, cx, cy + 10, 120, t, 1, 0, 6); propFace(c, cx, cy + 20, 120, EF(t, [[-99, 'licik', { look: [.3, -.2] }]], 60), { t });
  if (cover > 0) { c.save(); c.globalAlpha = .85 * cover; cloudShape(c, cx, cy + 10, 175 * (.6 + .4 * cover), 9); c.fillStyle = '#d9f58c'; c.fill(); c.lineWidth = 6; c.strokeStyle = AMP.jerukDk; c.stroke(); c.restore();
    for (let i = 0; i < 3; i++) drawJeruk(c, cx - 100 + i * 100, cy - 90 + (i % 2) * 30, 26 * cover, { half: true, rot: i }); }
  c.restore();
  if (xk > 0) { const s = backOut(xk); c.save(); c.translate(cx, cy); c.scale(s, s); drawX(c, 0, 0, 130); c.restore(); }
}
const PIK = [700, 560];
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 600, y: 1100, z: 1.35 }], [ls(8), { x: 620, y: 1100, z: 1.42 }]], 2);
  blurLayer(ctx, c => dapur(c, t, cam, { cats: { pops: [] }, ice: 1, plateFish: { wet: .8 }, fI: EXPR.bangga, fB: EXPR.takjub, bx: 820 }), 7);
  scr(ctx, c => {
    const z = lerp(1.06, 1, easeOut(inv(ls(7), ls(7) + .7, t))); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    const up = easeOut(inv(T7.ra, T7.ng + .3, t)), hand = [lerp(560, 370, up), lerp(1500, 980, up)];
    drawStick(c, C(RANI, { x: 240, y: 2250, s: 1800, shadow: false, flip: 1, armLen: 1.3, headTilt: -.06 + (t > T7.ka ? .05 : 0),
      arms: { R: reach(240, 2250, 1800, 1, hand[0] + 40, hand[1] + 60, 1), L: [.3, -.2] },
      face: EC(t, [[ls(7), 'curiga', { look: [.6, .5] }], [T7.ke, 'licik', { look: [.8, -.4] }], [T7.ka, 'sombong', { look: [.6, -.3] }]], 3) }));
    drawJeruk(c, hand[0], hand[1], 70, { half: true, rot: .6 });
    pikirRani(c, t, PIK[0], PIK[1], backOut(inv(T7.it - .1, T7.it + .2, t)), easeOut(inv(T7.wa - .1, T7.je + .2, t)));
  });
  tagSeq(ctx, t, [['NGGAK PERCAYA', T7.ng - .05, T7.cu, '#fff', 104], ['KETUTUP WANGI JERUK?', T7.ke - .05, null, '#d9f58c', 84]], 1620);
});

// ===== 8a Kata Ibu, bukan. =====
const T8 = { ka: wt(8, 'kata'), ib: wt(8, 'ibu'), bu: wt(8, 'bukan'), am: wt(8, 'amis'), it: wt(8, 'itu'), da: wt(8, 'dari'), za: wt(8, 'zat'), ya: wt(8, 'yang'), si: wt(8, 'sifatnya'), ba: wt(8, 'basa'), dn: wt(8, 'dan'), ga: wt(8, 'gampang'), te: wt(8, 'terbang'), ke: wt(8, 'ke'), hi: wt(8, 'hidung') };
SH(ls(8), T8.am, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 600, y: 1100, z: 1.35 }], [T8.am, { x: 580, y: 1100, z: 1.42 }]], 2);
  blurLayer(ctx, c => dapur(c, t, cam, { cats: { pops: [] }, ice: 1, plateFish: { wet: .8 }, fB: EXPR.takjub, bx: 820 }), 7);
  scr(ctx, c => {
    const z = lerp(1.06, 1, easeOut(inv(ls(8), ls(8) + .6, t))) + .05 * inv(T8.bu, T8.am, t); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    const shakeH = t > T8.bu - .05 && t < T8.bu + .6 ? Math.sin((t - T8.bu) * 26) * .09 : 0;
    drawStick(c, C(IBU, { x: 820, y: 2250, s: 1800, shadow: false, flip: -1, armLen: 1.3, headTilt: shakeH - .03,
      arms: { L: [.3, -.2], R: t > T8.bu - .2 ? [-.15, -1.0] : [.3, -.2] },
      face: EC(t, [[ls(8), 'netral', { look: [-.7, -.2] }], [T8.bu, 'licik', { look: [-.6, -.1] }]], 4) }));
    pikirRani(c, t, 300, 520, 1 - easeIn(inv(T8.am - .3, T8.am, t)), 1, inv(T8.bu, T8.bu + .25, t));
  });
  tagSeq(ctx, t, [['BUKAN!', T8.bu - .05, null, '#ff6a6a', 150]], 1620);
});

// ===== 8b Amis itu dari zat yang sifatnya basa, dan gampang terbang ke hidung (dunia mikro) =====
const SURF = 1050, NOSE = [540, 300];
const ZAT0 = [[200, 1, .0], [380, 1, .12], [560, 1, .05], [740, 1, .18], [900, 1, .08]];   // [x, ., jeda]
function mikro(c, t, o = {}) { dagingBG(c, t, { surf: SURF, wave: o.wave || 0, waveX: o.waveX }); drawHidung(c, NOSE[0], NOSE[1], .9, { sniff: o.sniff || 0, t }); }
SH(T8.am, ls(9), { tr: 'dissolve' }, (ctx, lt, t) => {
  scr(ctx, c => {
    const z = lerp(1.12, 1, easeOut(inv(T8.am, T8.am + .8, t))); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    const sniff = inv(T8.hi - .2, T8.hi + .2, t) * (1 - inv(ls(9) - .2, ls(9), t));
    mikro(c, t, { sniff });
    ZAT0.forEach(([x, , d], i) => { const pop = backOut(inv(T8.za - .1 + d, T8.za + .2 + d, t)); if (pop <= 0) return;
      const fly = easeIn(inv(T8.ga + d, T8.hi + .1 + d * .5, t)), tx = NOSE[0] + (i - 2) * 50, ty = NOSE[1] + 70;
      const x1 = lerp(x, tx, fly) + Math.sin(t * 3 + i) * 20 * fly * (1 - fly), y1 = lerp(SURF - 80, ty, fly) - (fly > 0 ? 0 : Math.abs(Math.sin(t * 4 + i)) * 10);
      drawZat(c, x1, y1, 80 * pop * (1 - fly * .5), { t, wing: inv(T8.ga - .2, T8.ga + .1, t), label: i === 2 && t > T8.ba - .1 ? 'BASA' : null,
        face: EF(t, [[T8.za, 'licik', { look: [0, -.6] }], [T8.ga, 'bangga', { look: [0, -.9] }]], 70 + i) }); });
    if (t > T8.ba - .05 && t < T8.ga) glint(c, 600, 1110, 70, t, T8.ba);
    sfxText(c, 'AMIS!', 820, 420, 96, win(t, T8.hi, ls(9) + .2), '#9dff7a', .12);
  });
  tagSeq(ctx, t, [['ZAT AMIS', T8.za - .05, T8.si, '#9dff7a', 116], ['SIFATNYA BASA', T8.si - .05, T8.ga, '#8fd3ff', 108], ['GAMPANG TERBANG!', T8.ga - .05, null, '#fff', 104]], 1620);
});

// ===== 9 Air cuma ngebilas kulit luarnya, padahal zat itu terus keluar dari dagingnya =====
const T9 = { ai: wt(9, 'air'), cu: wt(9, 'cuma'), ng: wt(9, 'ngebilas'), ku: wt(9, 'kulit'), lu: wt(9, 'luarnya'), pa: wt(9, 'padahal'), za: wt(9, 'zat'), te: wt(9, 'terus'), ke: wt(9, 'keluar'), da: wt(9, 'dari'), dg: wt(9, 'dagingnya') };
const DALAM = [[230, 1300, 0], [430, 1480, .15], [640, 1280, .3], [850, 1420, .1], [330, 1700, .45], [740, 1740, .55]];
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  scr(ctx, c => {
    const z = 1 + .04 * inv(ls(9), ls(10), t); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    const wx = lerp(-400, 1500, inv(T9.ai, T9.lu + .3, t)), wave = win(t, T9.ai - .1, T9.pa + .1);
    mikro(c, t, { wave, waveX: wx, sniff: .3 + .3 * Math.sin(t * 5) });
    // zat di permukaan: hanyut ikut air
    [200, 420, 640, 860].forEach((x, i) => { const hit = clamp((wx - x + 120) / 300); const xx = x + hit * hit * 900, yy = SURF - 75 - hit * 90;
      if (xx > 1250) return; drawZat(c, xx, yy, 72, { t, wing: .3, face: EF(t, [[ls(9), 'licik', { look: [0, -.4] }], [T9.ng, 'kaget', { look: [-.8, 0] }]], 80 + i) }); });
    // zat di dalam daging: terus keluar
    DALAM.forEach(([x, y, d], i) => { const em = easeOut(inv(T9.te + d, T9.dg + .2 + d, t)), up = easeIn(inv(T9.dg + d, ls(10) + d, t));
      const yy = lerp(y, SURF - 75, em) - up * 500;
      c.save(); c.globalAlpha = em > 0 ? 1 : .55; drawZat(c, x + Math.sin(t * 2 + i) * 10, yy, 56 + em * 14, { t, wing: up, face: em > 0 ? EF(t, [[T9.te, 'licik', { look: [0, -.8] }]], 90 + i) : null }); c.restore(); });
  });
  tagSeq(ctx, t, [['CUMA KULIT LUAR', T9.ku - .1, T9.pa, '#8fd3ff', 104], ['TERUS KELUAR!', T9.te - .05, null, '#9dff7a', 116]], 1620);
});

// ===== 10 Asam jeruk nipis ngiket zat itu, jadi nggak bisa terbang lagi =====
const T10 = { as: wt(10, 'asam'), je: wt(10, 'jeruk'), ni: wt(10, 'nipis'), ng: wt(10, 'ngiket'), za: wt(10, 'zat'), it: wt(10, 'itu'), ja: wt(10, 'jadi'), gk: wt(10, 'nggak'), bi: wt(10, 'bisa'), te: wt(10, 'terbang'), la: wt(10, 'lagi') };
const PAIR = [[220, 820, 0], [420, 700, .1], [620, 860, .05], [820, 740, .15]];
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  scr(ctx, c => {
    const z = 1 + .04 * inv(ls(10), ls(11), t); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    mikro(c, t, { sniff: lerp(.5, 0, inv(T10.ja, T10.te, t)) });
    PAIR.forEach(([x, y, d], i) => {
      const grab = easeInOut(inv(T10.ng + d, T10.za + .2 + d, t)), drop = easeIn(inv(T10.ja + d * .5, T10.te + d, t)), bounce = drop >= 1 ? Math.abs(Math.sin((t - T10.te - d) * 8)) * 12 * Math.exp(-(t - T10.te - d) * 4) : 0;
      const zx = x + Math.sin(t * 3 + i) * 18 * (1 - grab), zy = lerp(y + Math.sin(t * 4 + i) * 14 * (1 - grab), SURF - 100, drop) - bounce;
      drawZat(c, zx, zy, 74, { t, wing: 1, bound: grab, face: EF(t, [[ls(10), 'bangga', { look: [0, -.8] }], [T10.ng + d, 'kaget', { look: [.6, -.2] }], [T10.te, 'cemas', { look: [0, -.8] }]], 100 + i) });
      const fall = easeIn(inv(T10.as - .1 + d, T10.ng + d, t)), ax = lerp(x + 50, zx + 84, grab), ay = lerp(-150, y - 10, fall) + (grab > 0 ? lerp(y - 10, zy - 12, grab) - (y - 10) : 0);
      if (fall > 0) drawAsam(c, ax, ay, 46, { t, label: i === 1 && t < T10.ng ? 'ASAM' : null, face: EF(t, [[T10.as, 'licik', { look: [-.4, .6] }], [T10.ng + d, 'bangga', {}]], 110 + i) });
      if (grab > .8) { line(c, zx + 40, zy, ax - 24, ay + 10, 8, AMP.asamDk); }
    });
    if (t > T10.te) qmark(c, NOSE[0] + 170, NOSE[1] + 40, 110, .15 + Math.sin(t * 6) * .08, inv(T10.te, T10.te + .2, t));
  });
  tagSeq(ctx, t, [['ASAM JERUK NIPIS', T10.as - .05, T10.ng, '#ffe14d', 100], ['NGIKET!', T10.ng - .05, T10.ja, '#fff', 130], ['NGGAK BISA TERBANG', T10.gk - .05, null, '#9dff7a', 92]], 1620);
});

// ===== 11 Kayak balon gas yang diikat pemberat. Masih ada, tapi nggak bisa naik ke hidung. =====
const T11 = { ka: wt(11, 'kayak'), ba: wt(11, 'balon'), ga: wt(11, 'gas'), di: wt(11, 'diikat'), pe: wt(11, 'pemberat'), ma: wt(11, 'masih'), ad: wt(11, 'ada'), ta: wt(11, 'tapi'), ng: wt(11, 'nggak'), na: wt(11, 'naik'), hi: wt(11, 'hidung') };
const BW = [540, 1560];
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  scr(ctx, c => {
    const z = lerp(1.08, 1, easeOut(inv(ls(11), ls(11) + .7, t))); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bfe6ff'); g.addColorStop(1, '#fff3cf'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#e9c27a'; c.fillRect(0, BW[1], W, H - BW[1]); line(c, 0, BW[1], W, BW[1], 8);
    drawHidung(c, NOSE[0], NOSE[1] - 40, .8, { sniff: .4 + .3 * Math.sin(t * 5), t });
    const bp = backOut(inv(T11.ba - .1, T11.ba + .25, t)), wd = easeIn(inv(T11.di - .1, T11.pe, t)), tug = Math.sin(t * 7) * 18;
    const by = t < T11.di ? lerp(1100, 760, easeOut(inv(T11.ba, T11.di, t))) : 900 + Math.max(0, tug) - wd * 0;
    const wy = lerp(BW[1] - 700, BW[1], wd), bounce = wd >= 1 ? Math.abs(Math.sin((t - T11.pe) * 10)) * 30 * Math.exp(-(t - T11.pe) * 5) : 0;
    if (bp > 0) drawBalon(c, 540 + Math.sin(t * 2) * 14, by, 150 * bp, 540, wd > 0 ? wy - 210 - bounce : by + 400, { t, face: EF(t, [[ls(11), 'bangga', { look: [0, -.8] }], [T11.pe, 'ngeden', { look: [0, -.9] }], [T11.ng, 'cemas', { look: [0, -.9] }]], 120) });
    if (wd > 0) drawPemberat(c, 540, wy - bounce, 1.1);
    if (t > T11.ma - .05 && t < T11.ta) glint(c, 440, by - 120, 80, t, T11.ma);
    const ak = inv(T11.na - .1, T11.na + .2, t);
    if (ak > 0) { c.save(); c.globalAlpha = ak; c.setLineDash([22, 16]); line(c, 540, by - 190, 540, NOSE[1] + 40, 10, '#fff'); c.setLineDash([]); c.restore(); drawX(c, 540, (by - 190 + NOSE[1] + 40) / 2, 70 * backOut(ak)); }
    sfxText(c, 'DUK!', 780, BW[1] - 440, 90, win(t, T11.pe, T11.ma), '#fff', .12);
  });
  tagSeq(ctx, t, [['BALON GAS', T11.ba - .05, T11.di, '#9dff7a', 116], ['DIIKAT PEMBERAT', T11.di - .05, T11.ma, '#c9ea6a', 100], ['MASIH ADA', T11.ma - .05, T11.ta, '#fff', 116], ['NGGAK BISA NAIK!', T11.ng - .05, null, '#ff8a5a', 100]], 1660);
});

// ===== 12a Minggu depannya, jeruk nipisnya habis. =====
const T12 = { mi: wt(12, 'minggu'), de: wt(12, 'depannya'), je: wt(12, 'jeruk'), ni: wt(12, 'nipisnya'), ha: wt(12, 'habis'), ja: wt(12, 'jadi') };
const BX12 = 380;
SH(ls(12), T12.ja, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 380, y: 1080, z: 1.45 }], [T12.je, { x: 300, y: 1170, z: 1.8 }, easeInOut], [T12.ja, { x: 290, y: 1180, z: 1.9 }, ease]], 2);
  const peek = easeInOut(inv(T12.je - .2, T12.ni, t));
  dapur(ctx, t, cam, { cats: { pops: [] }, bowlN: 0, plateFish: { wet: 1, face: EF(t, [[ls(12), 'netral', { look: [-.6, -.3] }]], 16) }, bau: { x: PL[0], y: PL[1] - 110, k: .9 },
    fB: EM(t, [[ls(12), 'netral', { look: [-.6, .5] }], [T12.ha, 'cemas', { look: [-.4, .8], sweat: 1 }]], 39), bx: BX12, bExtra: { lean: -.18 * peek } });
  scr(ctx, c => { const k = backOut(inv(T12.ha, T12.ha + .25, t)); if (k > 0) { const q = toScreen(cam, AML.bowl[0], AML.bowl[1] - 200); c.save(); c.translate(q[0], q[1]); c.scale(k, k); drawX(c, 0, 0, 60); c.restore(); } });
  tagSeq(ctx, t, [['MINGGU DEPANNYA...', T12.mi - .05, T12.je, '#fff', 96], ['JERUK NIPIS HABIS!', T12.je - .05, null, '#c9ea6a', 96]], 290);
});
// ===== 12b loop: komposisi frame 0 (Budi mencuci ikan, bau, 3 kucing) =====
SH(T12.ja, ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  const tl = t - ENDT + 1 / 30;
  hookScene(ctx, t, cam0(tl), tl);
});

// ---------- Fakta Unik: "AC diset 16 derajat biar cepat dingin" (~60 dtk, tanpa CTA) ----------
// Bentuk cerita ketujuh belas: "uji dua kamar" (Budi 16, Rani 25, termometer di dua kamar; tanpa taruhan, tanpa lelucon sisipan).
// Dua kamar turun sama cepat; kamar Rani berhenti di 25, AC Budi ngebut terus, Budi menggigil, meteran prabayar bunyi.
// Penjelas: Rani ("angka di remote itu tujuan, bukan gas"), analogi ojek kebablasan. Loop: "gara-gara siang itu," = frame 0.
// Set: rumah potongan dua kamar (rumahAC, env_ac), tembok luar (luarAC), papan (papanBG), jalan (jalanBG). Split screen lewat AC_DX.
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const OJEK = { cols: [ACP.jaket, ACP.jaket], hat: hatHelmOjek, belt: false };
const C = (b, e) => Object.assign({}, b, e);
const LN = {}; WORDS.forEach(w => { (LN[w.line] = LN[w.line] || []).push(w); });
const ls = i => LN[i][0].s;
const nrm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const fw = (i, str, n = 0) => { const w = LN[i].filter(w => nrm(w.w) === str)[n]; if (!w) throw new Error('kata tidak ada di baris ' + i + ': ' + str); return w.s; };
const fe = (i, str, n = 0) => { const w = LN[i].filter(w => nrm(w.w) === str)[n]; if (!w) throw new Error('kata tidak ada di baris ' + i + ': ' + str); return w.e; };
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
const scrTag = (ctx, str, k, col = '#ffd23a', y = 300, size = 104, x = 540) => scr(ctx, c => popText(c, str, x, y, size, k, col, INK, -.05));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const tagSeq = (ctx, t, list, y = 300) => list.forEach(([str, a, b, col, size, x]) => scrTag(ctx, str, inv(a, a + .15, t) * (b == null ? 1 : 1 - inv(b - .1, b, t)), col || '#fff', y, size || 104, x || 540));
const S = AL.s, FT = AL.feet, BX = AL.person, RXL = AL.person, RX = AL.R + AL.person;
const [TX, TY] = AL.termo, ACX = AL.ac[0], ACY = AL.ac[1];
const SLEEP = { eyes: 'normal', blink: 1, mouth: 'flat' };
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const rH = (px, flip, wx, wy, bend = 1) => reach(px, FT, S, flip, wx, wy, bend);
const remoteAt = (ctx, h, o = {}) => drawRemoteAC(ctx, h[0] + 6, h[1] - 44, o.s || .55, Object.assign({ rot: .22 }, o));

// ===== set rumah (bersama) =====
// o.B / o.R (isi kamar): { ac: opsi drawACIndoor, termo: opsi drawTermoRuang | null, under(ctx), people: [fn(ctx)], over(ctx) }
function isiKamar(ctx, t, ox, k) {
  if (!k) return;
  drawACIndoor(ctx, ox + ACX, ACY, AL.acS, Object.assign({ t, mode: 'off', set: null }, k.ac || {}));
  if (k.termo) drawTermoRuang(ctx, ox + TX, TY, 1, Object.assign({ t }, k.termo));
  if (k.under) k.under(ctx);
  (k.people || []).forEach(p => p(ctx));
  if (k.over) k.over(ctx);
}
function rumah(ctx, t, cam, o = {}) { rumahAC(ctx, t, cam, o.bg || {}); isiKamar(ctx, t, AL.B, o.B); isiKamar(ctx, t, AL.R, o.R); if (o.extra) o.extra(ctx); }
// split screen: kiri kamar Budi, kanan kamar Rani (fL/fR menggambar dengan kamera masing-masing; AC_DX menggeser layar)
function split(ctx, fL, fR) {
  for (const [side, fn] of [[-1, fL], [1, fR]]) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(side < 0 ? 0 : 540, 0, 540, H); ctx.clip(); AC_DX = side * 270; fn(ctx); AC_DX = 0; ctx.restore(); }
  scr(ctx, c => { line(c, 540, -10, 540, H + 10, 18, '#ffffff'); line(c, 540, -10, 540, H + 10, 7, INK); });
}
const nameTags = (ctx, t, a, l, r) => { scrTag(ctx, l, a, '#9dff7a', 150, 64, 270); scrTag(ctx, r, a, '#ffc08a', 150, 64, 810); };
// suhu ruangan per waktu (satu sumber untuk semua shot)
let TEMP = null;
const tempB = t => kf(t, TEMP.B, easeInOut), tempR = t => kf(t, TEMP.R, easeInOut);

// ===== 0 HOOK: Budi nyalain AC, terus mencet tombolnya sampai 16 derajat, biar kamarnya cepat dingin. =====
const H0 = { bu: wt(0, 'budi'), ny: wt(0, 'nyalain'), ac: wt(0, 'ac'), te: wt(0, 'terus'), me: wt(0, 'mencet'), to: wt(0, 'tombolnya'), sa: wt(0, 'sampai'), en: wt(0, '16'), de: wt(0, 'derajat'), bi: wt(0, 'biar'), ka: wt(0, 'kamarnya'), ce: wt(0, 'cepat'), di: wt(0, 'dingin') };
const HR0 = [548, 1015];   // tangan kanan Budi memegang remote
const setAt = tl => tl < H0.me ? 24 : Math.round(lerp(24, 16, easeInOut(inv(H0.me, H0.en + .05, tl))));
const cam0 = tl => CKS(tl, [[-3, { x: 540, y: 880, z: 1.12 }], [0, { x: 540, y: 880, z: 1.15 }, ease], [.7, { x: 530, y: 905, z: 1.28 }, easeOut], [H0.to, { x: 515, y: 985, z: 1.85 }, ease],
  [H0.en - .1, { x: 620, y: 640, z: 1.45 }, easeInOut], [H0.de + .25, { x: 660, y: 430, z: 1.85 }, easeInOut], [H0.bi + .35, { x: 540, y: 870, z: 1.1 }, easeInOut], [ls(1), { x: 545, y: 865, z: 1.05 }, ease]], 2);
function hookScene(ctx, t, cam, tl) {
  const on = tl >= H0.ac - .1, mash = tl > H0.me && tl < H0.en + .08, press = mash ? (Math.sin(tl * 26) > 0 ? 1 : 0) : (tl > H0.ny - .1 && tl < H0.ac ? 1 : 0);
  const happy = easeInOut(inv(H0.bi - .1, H0.bi + .3, tl)), set = on ? setAt(tl) : null;
  const wind = !on ? 0 : lerp(.5, 1, inv(H0.me, H0.en, tl));
  rumah(ctx, t, cam, { bg: { heat: 1 - .5 * inv(H0.bi, H0.di + .5, tl) },
    B: { ac: { set, mode: on ? 'on' : 'off', wind, face: EF(tl, [[-9, SLEEP], [H0.ac - .05, 'kaget'], [H0.me + .35, 'cemas'], [H0.en, 'ngeden']], 1) },
      people: [c => {
        const arms = { R: rH(BX, 1, lerp(HR0[0], 545, happy), lerp(HR0[1], 1010, happy), -1), L: happy > 0 ? rH(BX, 1, lerp(330, 300, happy), lerp(1330, 1010, happy), 1) : [.25, -.3] };
        tokoh(c, t, BUDI, BX, EM(tl, [[-9, { eyes: 'normal', mouth: 'teeth', browAng: -.3, sweat: 1, look: [.6, -.7] }], [H0.bi, { eyes: 'happy', mouth: 'grin', sweat: .4 }]], 2), arms, 1,
          { armLen: 1.55, headTilt: -.08 + .04 * happy + Math.sin(tl * 26) * .012 * (mash ? 1 : 0) });
        const h = [lerp(HR0[0], 545, happy), lerp(HR0[1], 1010, happy)];
        remoteAt(c, h, { set: on ? set : null, press, beam: press * .9 });
      }] } });
  if (tl > H0.en - .05) scr(ctx, c => { const p = toScreen(cam, ACX + 178 * AL.acS, ACY - 24 * AL.acS); glint(c, p[0] + 60, p[1] - 50, 80, tl, H0.en); });
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => {
  hookScene(ctx, t, cam0(t), t);
  tagSeq(ctx, t, [['16°C!', H0.en - .05, H0.bi, '#ff5a5a', 150], ['BIAR CEPAT DINGIN', H0.bi - .05, null, '#8fd8f2', 88]], 1650);
});

// ===== 1 Di kamar sebelah, Rani pakai AC yang sama, tapi cuma pasang 25. =====
const T1 = { di: wt(1, 'di'), se: wt(1, 'sebelah'), ra: wt(1, 'rani'), pa: wt(1, 'pakai'), ac: wt(1, 'ac'), ya: wt(1, 'yang'), sa: wt(1, 'sama'), ta: wt(1, 'tapi'), cu: wt(1, 'cuma'), ps: wt(1, 'pasang'), n: wt(1, '25') };
const HRR = [RX + 150, 1040];
const budiAngin = (c, t, f) => { tokoh(c, t, BUDI, BX, f, { R: rH(BX, 1, 545, 1010, -1), L: rH(BX, 1, 300, 1010, 1) }, 1, { armLen: 1.55, headTilt: -.04 + Math.sin(t * 2) * .02 }); remoteAt(c, [545, 1010], { set: 16 }); };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 545, y: 865, z: 1.05 }], [T1.ra, { x: 1680, y: 875, z: 1.08 }, easeInOut], [T1.ya, { x: 1690, y: 875, z: 1.12 }, ease], [T1.sa + .2, { x: 1120, y: 880, z: .47 }, easeInOut], [ls(2), { x: 1120, y: 875, z: .5 }, ease]], 2);
  const onR = t > T1.pa, pressR = (t > T1.pa - .1 && t < T1.pa + .2) || (t > T1.ps - .05 && t < T1.ps + .3) ? 1 : 0;
  rumah(ctx, t, cam, { bg: { heat: .5 },
    B: { ac: { set: 16, mode: 'on', wind: 1, face: EF(t, [[ls(1), 'ngeden']], 3) }, people: [c => budiAngin(c, t, EF(t, [[ls(1), 'bangga']], 4))] },
    R: { ac: { set: onR ? 25 : null, mode: onR ? 'on' : 'off', wind: onR ? 1 : 0, face: EF(t, [[ls(1) - 1, SLEEP], [T1.pa + .05, 'kaget'], [T1.ac + .6, 'ngeden']], 5) },
      people: [c => { tokoh(c, t, RANI, RX, EM(t, [[ls(1) - 1, { eyes: 'half', mouth: 'smile', look: [.5, -.6] }], [T1.ps, { eyes: 'half', mouth: 'smirk', look: [.4, -.6] }]], 6), { R: rH(RX, 1, HRR[0], HRR[1], -1), L: [.25, -.3] }, 1, { armLen: 1.45 });
        remoteAt(c, HRR, { set: 25, press: pressR, beam: pressR * .9 }); }] } });
  const k = inv(T1.sa, T1.sa + .3, t);
  if (k > 0) scr(ctx, c => { const a = toScreen(cam, ACX, ACY - 170), b = toScreen(cam, AL.R + ACX, ACY - 170), m = toScreen(cam, 1120, ACY);
    popText(c, '16°', a[0], a[1], 96, backOut(k), '#ff5a5a', INK, -.05); popText(c, '=', m[0], m[1], 110, backOut(k), '#fff', INK, 0);
    popText(c, '25°', b[0], b[1], 96, backOut(inv(T1.n - .05, T1.n + .2, t)), '#ffc08a', INK, .05); });
  tagSeq(ctx, t, [['KAMAR SEBELAH', T1.di - .05, T1.ya, '#ffc08a', 96], ['AC-NYA SAMA', T1.sa - .05, null, '#fff', 100]], 1650);
});

// ===== 2 Budi naruh termometer di dua kamar, mau buktiin kamarnya duluan adem. =====
const T2 = { bu: wt(2, 'budi'), na: wt(2, 'naruh'), te: wt(2, 'termometer'), di: wt(2, 'di'), du: wt(2, 'dua'), ka: wt(2, 'kamar'), ma: wt(2, 'mau'), bk: wt(2, 'buktiin'), km: wt(2, 'kamarnya'), dl: wt(2, 'duluan'), ad: wt(2, 'adem') };
TEMP = { B: [[0, 33], [wt(3, 'duaduanya'), 33], [fe(3, '30'), 30], [wt(4, 'duaduanya'), 30], [fe(4, '28'), 28], [wt(5, 'kamar'), 28], [fe(5, '25'), 25], [ls(6) + .3, 25], [ls(7) - .2, 23.4], [ls(7), 19], [99, 19]],
  R: [[0, 33], [wt(3, 'duaduanya'), 33], [fe(3, '30'), 30], [wt(4, 'duaduanya'), 30], [fe(4, '28'), 28], [wt(5, 'kamar'), 28], [fe(5, '25'), 25], [99, 25]] };
const BX2 = 560, SLAP = [742, 1025];
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 1120, y: 875, z: .5 }], [T2.te, { x: 1110, y: 880, z: .54 }, ease], [T2.ka + .2, { x: 1140, y: 885, z: .56 }, ease], [T2.ma + .15, { x: 640, y: 930, z: 1.0 }, easeInOut], [ls(3), { x: 620, y: 930, z: 1.05 }, ease]], 2);
  const inR = t >= T2.du - .12 && t < T2.ma - .08;              // Budi "teleport" ke kamar Rani (puff)
  const bx = inR ? AL.R + BX2 : BX2, placedB = t >= T2.te + .1, placedR = t >= T2.ka + .1;
  const slapK = inR ? inv(T2.du, T2.ka + .1, t) : inv(T2.na - .1, T2.te + .1, t);
  const back = t >= T2.ma - .08, point = easeInOut(inv(T2.ma, T2.bk, t));
  const hand = back ? [lerp(SLAP[0] - 70, SLAP[0] - 40, point), lerp(1200, 1050, point)] : [lerp(BX2 + 80, SLAP[0], easeInOut(slapK)) + (inR ? AL.R : 0), lerp(1150, SLAP[1], easeInOut(slapK))];
  const holding = !back && ((!inR && !placedB) || (inR && !placedR));
  const fB = EM(t, [[ls(2) - .5, { eyes: 'normal', mouth: 'grin', look: [.8, -.3] }], [T2.ma, 'sombong'], [T2.dl, 'bangga']], 7);
  const budi = c => { tokoh(c, t, BUDI, bx, fB, { R: rH(bx, 1, hand[0], hand[1], -1), L: [.25, -.3] }, 1, { armLen: 1.55 });
    if (holding) drawTermoRuang(c, hand[0] + 10, hand[1] + 40, .42, { t, v: 33, badge: false }); };
  rumah(ctx, t, cam, { bg: { heat: .5 },
    B: { ac: { set: 16, mode: 'on', wind: 1, face: EF(t, [[ls(2), 'ngeden']], 8) }, termo: placedB ? { v: 33 } : null, people: inR ? [] : [budi] },
    R: { ac: { set: 25, mode: 'on', wind: 1, face: EF(t, [[ls(2), 'ngeden']], 9) }, termo: placedR ? { v: 33 } : null,
      people: [c => { tokoh(c, t, RANI, RX - 60, EM(t, [[ls(2) - .5, { eyes: 'half', mouth: 'smile', look: [.5, -.6] }], [T2.du, 'curiga', { look: [.8, 0] }]], 10), { R: rH(RX - 60, 1, RX + 20, 1180, -1), L: [.25, -.3] }, 1, { armLen: 1.3 });
        remoteAt(c, [RX + 20, 1180], { set: 25, s: .5 }); }].concat(inR ? [budi] : []) },
    extra: c => { for (const [tp, px] of [[T2.du - .12, BX2], [T2.du - .12, AL.R + BX2], [T2.ma - .08, AL.R + BX2], [T2.ma - .08, BX2]]) { const k = inv(tp - .05, tp + .3, t); if (k > 0 && k < 1) puff(c, px, FT - 300, 230 * (.6 + .4 * k), t + px, '#ffffff', 7, 1 - k); } } });
  const pk = inv(T2.ka + .05, T2.ka + .3, t);
  if (pk > 0 && t < T2.ma) scr(ctx, c => { for (const ox of [AL.B, AL.R]) { const p = toScreen(cam, ox + TX, TY - 300); glint(c, p[0] + 50, p[1] - 20, 60, t, ox ? T2.ka + .1 : T2.te + .1); } });
  tagSeq(ctx, t, [['33° DUA-DUANYA', T2.ka, T2.ma, '#ff5a5a', 92], ['KAMARKU DULUAN!', T2.dl - .05, null, '#9dff7a', 96]], 1650);
});

// ===== 3-5 split screen (dua kamar berdampingan) =====
const camL = (t, a, b, z0, z1) => CKS(t, [[a, { x: 565, y: 880, z: z0 }], [b, { x: 575, y: 885, z: z1 }, ease]], 2);
const camR = (t, a, b, z0, z1) => CKS(t, [[a, { x: AL.R + 565, y: 880, z: z0 }], [b, { x: AL.R + 575, y: 885, z: z1 }, ease]], 2);
// o: { fB, fR, acB, acR (opsi), shakeB, armsB, extraL, extraR, heat }
function splitScene(ctx, t, cL, cR, o) {
  split(ctx,
    c => rumah(c, t, cL, { bg: { heat: o.heat || 0 }, B: { ac: Object.assign({ set: 16, mode: 'on', wind: 1 }, o.acB), termo: { v: tempB(t), shake: o.shakeB || 0 },
      people: [cc => { tokoh(cc, t, BUDI, BX, o.fB, o.armsB || { R: rH(BX, 1, 540, 1150, -1), L: [.25, -.3] }, 1); if (!o.armsB) remoteAt(cc, [540, 1150], { set: 16, s: .5 }); }], over: o.extraL } }),
    c => rumah(c, t, cR, { bg: { heat: o.heat || 0 }, R: { ac: Object.assign({ set: 25, mode: 'on', wind: 1 }, o.acR), termo: { v: tempR(t) },
      people: [cc => { tokoh(cc, t, RANI, RX, o.fR, { R: rH(RX, 1, RX + 140, 1150, -1), L: [.25, -.3] }, 1, { armLen: 1.3 }); remoteAt(cc, [RX + 140, 1150], { set: 25, s: .5 }); }], over: o.extraR } }));
}
// ===== 3 Lima menit, dua-duanya turun ke 30. =====
const T3 = { li: wt(3, 'lima'), me: wt(3, 'menit'), du: wt(3, 'duaduanya'), tu: wt(3, 'turun'), ke: wt(3, 'ke'), n: wt(3, '30') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  splitScene(ctx, t, camL(t, ls(3), ls(4), .84, .88), camR(t, ls(3), ls(4), .84, .88), { heat: .4,
    fB: EM(t, [[ls(3), { eyes: 'wide', mouth: 'grin', look: [.8, -.5] }], [T3.n, { eyes: 'normal', mouth: 'flat', look: [.8, -.5] }]], 11),
    fR: EM(t, [[ls(3), { eyes: 'half', mouth: 'smile', look: [.7, -.5] }]], 12),
    acB: { face: EF(t, [[ls(3), 'ngeden']], 13) }, acR: { face: EF(t, [[ls(3), 'ngeden']], 14) } });
  nameTags(ctx, t, 1, 'BUDI 16°', 'RANI 25°');
  tagSeq(ctx, t, [['5 MENIT', T3.li - .05, null, '#fff', 110]], 1650);
});
// ===== 4a Sepuluh menit, dua-duanya 28, =====
const T4 = { se: wt(4, 'sepuluh'), me: wt(4, 'menit'), du: wt(4, 'duaduanya'), n: wt(4, '28'), bu: wt(4, 'budi'), ng: wt(4, 'ngetokngetok'), te: wt(4, 'termometernya'), di: wt(4, 'dikira'), ru: wt(4, 'rusak') };
SH(ls(4), T4.bu, { tr: 'whip' }, (ctx, lt, t) => {
  splitScene(ctx, t, camL(t, ls(4), T4.bu, .88, .94), camR(t, ls(4), T4.bu, .88, .92), { heat: .3,
    fB: EM(t, [[ls(4), { eyes: 'normal', mouth: 'flat', look: [.8, -.5] }], [T4.n, 'curiga', { look: [.85, -.4] }]], 15),
    fR: EM(t, [[ls(4), { eyes: 'half', mouth: 'smile', look: [.7, -.5] }]], 16),
    acB: { face: EF(t, [[ls(4), 'ngeden']], 17) }, acR: { face: EF(t, [[ls(4), 'ngeden']], 18) } });
  nameTags(ctx, t, 1, 'BUDI 16°', 'RANI 25°');
  tagSeq(ctx, t, [['10 MENIT', T4.se - .05, T4.n + .1, '#fff', 110], ['SAMA!', T4.n + .1, null, '#ffd23a', 120]], 1650);
});
// ===== 4b Budi ngetok-ngetok termometernya, dikira rusak. =====
const BX4 = 585, KNOCK = [742, 1015];
SH(T4.bu, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T4.bu, { x: 640, y: 950, z: 1.5 }], [T4.ng, { x: 680, y: 930, z: 1.65 }, easeOut], [T4.di, { x: 660, y: 945, z: 1.6 }, ease], [ls(5), { x: 640, y: 950, z: 1.55 }, ease]], 2);
  const knock = inv(T4.ng - .1, T4.ng + .05, t) * (1 - inv(T4.di - .1, T4.di + .05, t)), tap = Math.max(0, Math.sin(t * 22));
  const hand = [lerp(BX4 + 90, KNOCK[0] - 14 + 14 * tap, inv(T4.bu, T4.ng, t)), lerp(1200, KNOCK[1], inv(T4.bu, T4.ng, t))];
  rumah(ctx, t, cam, { bg: { heat: .25 },
    B: { ac: { set: 16, mode: 'on', wind: 1, face: EF(t, [[T4.bu, 'ngeden']], 19) }, termo: { v: tempB(t), shake: knock * tap },
      people: [c => tokoh(c, t, BUDI, BX4, EC(t, [[T4.bu, 'curiga', { look: [.9, -.3] }], [T4.ng + .1, { eyes: 'half', mouth: 'frown', browAng: -.3, look: [.9, -.2] }], [T4.di, { eyes: 'squint', mouth: 'wobble', browAng: .2 }]], 20),
        { R: rH(BX4, 1, hand[0], hand[1], -1), L: [.25, -.3] }, 1, { armLen: 1.5 })] } });
  const p = toScreen(cam, TX, TY);
  if (knock > .2) sfxS(ctx, 'TOK TOK', p[0] + 150, p[1] - 160, 76, knock, '#fff', .12);
  if (t > T4.di) scr(ctx, c => { const q = toScreen(cam, BX4 - 40, 960); qmark(c, q[0], q[1], 120, .15 + .05 * Math.sin(t * 6), win(t, T4.di, ls(5) + 1)); });
  tagSeq(ctx, t, [['RUSAK?', T4.ru - .05, null, '#ffd23a', 120]], 1650);
});
// ===== 5 Dua puluh menit, kamar Rani sampai 25, dan AC-nya langsung kalem. =====
const T5 = { du: wt(5, 'dua'), pu: wt(5, 'puluh'), me: wt(5, 'menit'), ka: wt(5, 'kamar'), ra: wt(5, 'rani'), sa: wt(5, 'sampai'), n: wt(5, '25'), da: wt(5, 'dan'), ac: wt(5, 'acnya'), la: wt(5, 'langsung'), kl: wt(5, 'kalem') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const calm = easeInOut(inv(T5.da, T5.la, t));
  splitScene(ctx, t, camL(t, ls(5), ls(6), .92, .96), CKS(t, [[ls(5), { x: AL.R + 575, y: 885, z: .92 }], [T5.da, { x: AL.R + 575, y: 830, z: 1.0 }, easeInOut], [ls(6), { x: AL.R + 570, y: 810, z: 1.05 }, ease]], 2), { heat: .15,
    fB: EM(t, [[ls(5), 'curiga', { look: [.85, -.4] }]], 21),
    fR: EM(t, [[ls(5), { eyes: 'half', mouth: 'smile', look: [.7, -.5] }], [T5.da + .1, 'lega']], 22),
    acB: { face: EF(t, [[ls(5), 'ngeden']], 23) },
    acR: { wind: lerp(1, .25, calm), mode: calm > .5 ? 'kalem' : 'on', face: EF(t, [[ls(5), 'ngeden'], [T5.da + .05, 'lega']], 24) },
    extraR: c => { const k = backOut(inv(fe(5, '25'), fe(5, '25') + .25, t)); if (k > 0) { c.save(); c.translate(AL.R + TX - 100, TY - 300); c.scale(k, k); drawCheck(c, 0, 0, 46); c.restore(); } } });
  nameTags(ctx, t, 1, 'BUDI 16°', 'RANI 25°');
  tagSeq(ctx, t, [['20 MENIT', T5.du - .05, T5.n, '#fff', 110]], 1650);
  if (t > T5.kl - .1) scrTag(ctx, 'KALEM', inv(T5.kl - .1, T5.kl + .05, t), '#9dff7a', 1650, 110, 810);
  { const t25 = fe(5, '25') - .1; if (t > t25) scrTag(ctx, '25°', inv(t25, t25 + .15, t), '#ffc08a', 1650, 110, 270); }
});

// ===== 6 Kamar Budi juga 25, tapi AC-nya terus ngebut. =====
const T6 = { ka: wt(6, 'kamar'), bu: wt(6, 'budi'), ju: wt(6, 'juga'), n: wt(6, '25'), ta: wt(6, 'tapi'), ac: wt(6, 'acnya'), te: wt(6, 'terus'), ng: wt(6, 'ngebut') };
SH(ls(6), ls(7), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 700, y: 760, z: 1.55 }], [T6.ta, { x: 690, y: 790, z: 1.45 }, ease], [T6.ac + .1, { x: 560, y: 470, z: 1.6 }, easeInOut], [ls(7), { x: 550, y: 440, z: 1.78 }, easeIn]], 2);
  const hard = inv(T6.ta, T6.ac + .2, t), blink = Math.sin(t * 14) > 0;
  rumah(ctx, t, cam, { bg: { heat: 0 },
    B: { ac: { set: 16, mode: hard > .5 ? 'ngebut' : 'on', wind: 1, shake: hard, lcdCol: hard > .5 && blink ? '#ff8a80' : null, face: EF(t, [[ls(6), 'ngeden'], [T6.ac, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }]], 25) },
      termo: { v: tempB(t) },
      people: [c => { tokoh(c, t, BUDI, BX, EM(t, [[ls(6), 'lega'], [T6.te, 'bangga']], 26), { R: rH(BX, 1, 540, 1150, -1), L: [.25, -.3] }, 1); remoteAt(c, [540, 1150], { set: 16, s: .5 }); }] } });
  tagSeq(ctx, t, [['JUGA 25°', T6.ju - .05, T6.ta, '#ffc08a', 110]], 1650);
  tagSeq(ctx, t, [['NGEBUT TERUS!', T6.ng - .1, null, '#ff5a5a', 110]], 1650);
});

// ===== 7a Sejam kemudian, Budi menggigil pakai selimut, =====
const T7 = { se: wt(7, 'sejam'), ke: wt(7, 'kemudian'), bu: wt(7, 'budi'), me: wt(7, 'menggigil'), pa: wt(7, 'pakai'), sl: wt(7, 'selimut'), da: wt(7, 'dan'), mt: wt(7, 'meteran'), li: wt(7, 'listrik'), bn: wt(7, 'bunyi'), ti: wt(7, 'tittittit') };
const TIT = [T7.ti, T7.ti + .33, T7.ti + .71];   // jarak tit di audio final (timemap)
function budiBeku(c, t, x, face, flip = 1) {   // Budi terbungkus selimut, menggigil
  selimutBack(c, x, FT, S, t, 1);
  tokoh(c, t, BUDI, x + Math.sin(t * 47) * 3, face, { L: [.15, -.2], R: [.15, -.2] }, flip, { headTilt: Math.sin(t * 40) * .02 });
  selimutFront(c, x, FT, S, t, 1);
  drawNapasDingin(c, x + flip * 100, FT - 450, 1, t, 1);
}
SH(ls(7), T7.da, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 520, y: 880, z: 1.2 }], [T7.me, { x: 470, y: 930, z: 1.4 }, easeOut], [T7.da, { x: 455, y: 950, z: 1.55 }, ease]], 2);
  rumah(ctx, t, cam, { bg: { coldB: 1, dusk: .35 },
    B: { ac: { set: 16, mode: 'ngebut', wind: 1, shake: .6, frost: 1, face: EF(t, [[ls(7) - .5, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }]], 27) }, termo: { v: 19 },
      people: [c => budiBeku(c, t, BX, EM(t, [[ls(7) - .5, { eyes: 'wide', mouth: 'teeth', browAng: .35, look: [.3, -.5] }], [T7.sl, { eyes: 'wide', mouth: 'wobble', browAng: .4, look: [.9, -.2] }]], 28))] } });
  if (t > T7.me - .1) sfxS(ctx, 'BRRR', 300, 640, 90, inv(T7.me - .1, T7.me + .1, t), '#bfe9ff', -.1);
  tagSeq(ctx, t, [['SEJAM KEMUDIAN', ls(7) - .05, null, '#fff', 96]], 1650);
});
// ===== 7b dan meteran listrik bunyi tit-tit-tit. (tembok luar: meteran + unit outdoor) =====
SH(T7.da, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T7.da, { x: 560, y: 660, z: 1.65 }], [T7.ti, { x: 560, y: 680, z: 1.55 }, easeOut], [TIT[2] + .1, { x: 565, y: 830, z: 1.0 }, easeInOut], [ls(8), { x: 565, y: 860, z: .92 }, ease]], 2);
  const led = TIT.some(b => t > b && t < b + .22) ? 1 : 0, warn = inv(TIT[0], TIT[0] + .1, t);
  luarAC(ctx, t, cam, { dusk: .35 });
  drawUnitLuar(ctx, LU.unitR[0], LU.unitR[1], LU.unitS, { t, run: .05, ang: .4, face: EF(t, [[T7.da - 1, SLEEP]], 29), label: 'RANI', zzz: true });
  drawUnitLuar(ctx, LU.unitB[0], LU.unitB[1], LU.unitS, { t, run: 1, ang: t * 40, face: EF(t, [[T7.da - 1, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }]], 30), label: 'BUDI' });
  drawMeteran(ctx, LU.meter[0], LU.meter[1], 1, { t, led, warn, kwh: '0,9' });
  TIT.forEach((b, i) => { if (t > b - .02) { const p = toScreen(cam, LU.meter[0] + [-150, 160, 0][i], LU.meter[1] - [260, 230, 330][i]); sfxS(ctx, 'TIT!', p[0], p[1], 84, win(t, b - .02, b + .5), '#ff5a5a', [-.15, .12, -.05][i]); } });
  if (t > TIT[2] + .1) scr(ctx, c => { const p = toScreen(cam, LU.unitB[0], LU.unitB[1] - 230); sfxText(c, 'NGUUUNG', p[0], p[1], 64, inv(TIT[2] + .1, TIT[2] + .3, t), '#ffd23a', -.08); });
  tagSeq(ctx, t, [['TOKEN MENIPIS', TIT[0] - .05, null, '#ff5a5a', 92]], 1650);
});

// ===== 8 Kata Rani, angka di remote itu tujuan, bukan gas. =====
const T8 = { ka: wt(8, 'kata'), ra: wt(8, 'rani'), an: wt(8, 'angka'), di: wt(8, 'di'), re: wt(8, 'remote'), it: wt(8, 'itu'), tu: wt(8, 'tujuan'), bu: wt(8, 'bukan'), ga: wt(8, 'gas') };
const RX8 = 735, HR8 = [578, 1040];
SH(ls(8), ls(9), { tr: 'match', zoomOut: { x: 540, y: 960, r: 200 } }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 540, y: 950, z: 1.15 }], [T8.an, { x: 575, y: 960, z: 1.6 }, easeInOut], [T8.tu, { x: 580, y: 900, z: 1.7 }, ease], [T8.bu, { x: 540, y: 900, z: 1.55 }, easeInOut], [ls(9), { x: 540, y: 905, z: 1.6 }, ease]], 2);
  const lift = easeOut(inv(ls(8) - .2, T8.an, t)), h = [lerp(RX8 - 60, HR8[0], lift), lerp(1250, HR8[1], lift)];
  rumah(ctx, t, cam, { bg: { coldB: .7, dusk: .35 },
    B: { ac: { set: 16, mode: 'ngebut', wind: 1, shake: .5, frost: .8, face: EF(t, [[ls(8) - 1, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }]], 31) }, termo: { v: 19 },
      people: [c => budiBeku(c, t, 330, EM(t, [[ls(8) - .5, { eyes: 'wide', mouth: 'wobble', browAng: .4, look: [.8, -.2] }], [T8.tu, { eyes: 'wide', mouth: 'o', browUp: .6, look: [.8, -.4] }]], 32)),
        c => { tokoh(c, t, RANI, RX8, EM(t, [[ls(8) - .3, 'datar', { look: [-.7, -.2] }], [T8.an, 'sombong', { look: [-.6, -.5] }], [T8.bu, { eyes: 'half', mouth: 'flat', browAng: -.2, look: [-.8, 0] }]], 33),
          { R: rH(RX8, -1, h[0], h[1], -1), L: [.25, -.3] }, -1, { armLen: 1.35 });
          drawRemoteAC(c, h[0] - 6, h[1] - 44, .5, { set: 16, rot: -.3 }); }],
      over: c => {
        const fk = backOut(inv(T8.tu - .05, T8.tu + .25, t)) * (1 - inv(T8.bu - .1, T8.bu + .05, t)); if (fk > 0) { c.save(); c.translate(HR8[0] - 30, HR8[1] - 110); c.scale(fk, fk); drawBenderaTujuan(c, 0, 0, 1.05, 'TUJUAN', { col: '#e8453c', left: true }); c.restore(); }
        const gk = backOut(inv(T8.bu - .05, T8.bu + .25, t)); if (gk > 0) { c.save(); c.translate(445, 790); c.scale(gk, gk); drawPedalGas(c, 0, 0, .5, .3); c.restore(); drawX(c, 445, 790, 80, inv(T8.ga - .05, T8.ga + .1, t)); }
      } } });
  tagSeq(ctx, t, [['TUJUAN', T8.tu - .05, T8.bu, '#ffd23a', 120], ['BUKAN GAS', T8.bu - .05, null, '#ff5a5a', 120]], 1650);
});

// ===== 9 papan: Mau 16 atau 25, suhunya turun sama cepat. Bedanya, yang 16 nggak pernah sampai, jadi nggak pernah berhenti. =====
const T9 = { ma: wt(9, 'mau'), a: wt(9, '16'), at: wt(9, 'atau'), b: wt(9, '25'), su: wt(9, 'suhunya'), tu: wt(9, 'turun'), sa: wt(9, 'sama'), ce: wt(9, 'cepat'),
  be: wt(9, 'bedanya'), ya: wt(9, 'yang'), c: wt(9, '16', 0, 1), ng: wt(9, 'nggak'), pe: wt(9, 'pernah'), sp: wt(9, 'sampai'), ja: wt(9, 'jadi'), ng2: wt(9, 'nggak', 0, 1), br: wt(9, 'berhenti') };
const PX16 = 250, PX25 = 830, PY = 820, PS = 1.85;
const v16 = t => kf(t, [[0, 33], [T9.su, 33], [fe(9, 'cepat'), 25], [T9.sp + .2, 21], [99, 20.5]], easeInOut);
const v25 = t => kf(t, [[0, 33], [T9.su, 33], [fe(9, 'cepat'), 25], [99, 25]], easeInOut);
function papanScene(ctx, t, z, cx) {
  papanBG(ctx, t);
  ctx.save(); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-cx, -960);
  const yv = v => PY + termoY(v) * PS;
  for (const [x, v, tgt, col, lab] of [[PX16, v16(t), 16, '#9dff7a', 'SET 16'], [PX25, v25(t), 25, '#ffc08a', 'SET 25']]) {
    drawBenderaTujuan(ctx, x + (tgt === 16 ? 135 : -135), yv(tgt) + 30, 1.15, tgt + '°', { col: tgt === 16 ? '#2cb35e' : '#f28c38', left: tgt !== 16 });
    drawTermoRuang(ctx, x, PY, PS, { t, v });
    rrect(ctx, x - 130, 1470, 260, 90, 30); fillStroke(ctx, col, 7); text(ctx, lab, x, 1516, 52, INK, INK, 0);
  }
  // panah turun sama cepat
  const dk = win(t, T9.su, T9.be); if (dk > 0) for (const x of [PX16, PX25]) { ctx.save(); ctx.globalAlpha = dk; pushArrow(ctx, x - 150, yv(lerp(33, 25, inv(T9.su, fe(9, 'cepat'), t))) - 60, Math.PI / 2, 130, dk); ctx.restore(); }
  // 25: sampai -> centang + unit tidur
  const ok = backOut(inv(T9.be - .05, T9.be + .25, t)); if (ok > 0) { ctx.save(); ctx.translate(PX25 - 125, PY - 345 * PS); ctx.scale(ok, ok); drawCheck(ctx, 0, 0, 52); ctx.restore(); }
  // 16: celah yang tidak pernah tertutup
  const gk = inv(T9.ng - .1, T9.ng + .2, t); if (gk > 0) { ctx.save(); ctx.globalAlpha = gk; ctx.setLineDash([16, 14]); line(ctx, PX16 - 60, yv(v16(t)), PX16 - 60, yv(16), 7, '#ff5a5a'); ctx.setLineDash([]); qmark(ctx, PX16 - 125, (yv(v16(t)) + yv(16)) / 2, 90, -.1, gk); ctx.restore(); }
  const uk = backOut(inv(T9.ja - .05, T9.ja + .25, t));
  if (uk > 0) { for (const [x, run, f, sd] of [[PX16, 1, { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }, 34], [PX25, 0, SLEEP, 35]]) { ctx.save(); ctx.translate(x, 1760); ctx.scale(uk, uk); drawUnitLuar(ctx, 0, 0, .42, { t, run, ang: run ? t * 40 : .4, face: EF(t, [[T9.ja - 1, f]], sd), zzz: !run }); ctx.restore(); } }
  ctx.restore();
}
SH(ls(9), T9.be, { tr: 'whip' }, (ctx, lt, t) => {
  papanScene(ctx, t, lerp(1.0, 1.04, inv(ls(9), T9.be, t)), 540);
  tagSeq(ctx, t, [['SAMA CEPAT', T9.sa - .05, null, '#ffd23a', 110]], 105);
});
SH(T9.be, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  papanScene(ctx, t, lerp(1.04, 1.08, easeInOut(inv(T9.be, ls(10), t))), lerp(540, 505, easeInOut(inv(T9.be, T9.ng, t))));
  tagSeq(ctx, t, [['NGGAK PERNAH SAMPAI', T9.ng - .05, T9.ja, '#ff5a5a', 80], ['NGGAK BERHENTI', T9.ja - .05, null, '#ff5a5a', 96]], 105);
});

// ===== 10 Kayak bilang ke ojek, "Ke ujung kota", ojeknya nggak jadi ngebut, kamu cuma kebablasan. =====
const T10 = { ky: wt(10, 'kayak'), bi: wt(10, 'bilang'), ke: wt(10, 'ke'), oj: wt(10, 'ojek'), ke2: wt(10, 'ke', 0, 1), uj: wt(10, 'ujung'), ko: wt(10, 'kota'), ojn: wt(10, 'ojeknya'), ng: wt(10, 'nggak'), ja: wt(10, 'jadi'), nb: wt(10, 'ngebut'), ka: wt(10, 'kamu'), cu: wt(10, 'cuma'), kb: wt(10, 'kebablasan') };
const VOJ = 520, MS = .9, RS = 430, ROAD = 1530;
const motorX = t => 300 + VOJ * (t - ls(10));
const HOUSE10 = motorX(T10.kb) - 420;
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const mx = motorX(t), bounce = Math.sin(t * 9) * 3;
  const cam = { x: mx + 90 + Math.sin(t * 1.3) * 10, y: lerp(1300, 1240, inv(ls(10), ls(11), t)), z: lerp(1.0, 1.06, inv(ls(10), ls(11), t)), r: 0 };
  jalanBG(ctx, t, cam);
  drawRumahKecil(ctx, HOUSE10, ROAD - 140, 1, {}); drawPapanJalan(ctx, HOUSE10 + 260, ROAD - 130, .75, 'RUMAH', { col: '#2c8a4e' });
  drawPapanJalan(ctx, motorX(T10.uj) + 900, ROAD - 130, .75, 'UJUNG KOTA 25 KM', { col: '#2f63c9', size: 30 });
  // motor + penumpang
  const seatY = ROAD + bounce - 212 * MS, figY = seatY + .27 * RS, sitL = { L: [-1.25, 1.25], R: [1.25, -1.25] };
  const look = easeInOut(inv(T10.kb - .2, T10.kb + .2, t));
  const point = win(t, T10.ke2 - .1, T10.ojn + .1, .2);
  drawStick(ctx, C(OJEK, { x: mx + 40, y: figY, s: RS, flip: 1, armLen: 1.4, legs: sitL, shadow: false, lean: .08,
    arms: { R: reach(mx + 40, figY, RS, 1, mx + 140 * MS, ROAD - 330 * MS + bounce, -1), L: reach(mx + 40, figY, RS, 1, mx + 135 * MS, ROAD - 320 * MS + bounce, 1) },
    face: EF(t, [[ls(10) - 1, { eyes: 'half', mouth: 'smile', look: [.6, 0] }]], 36) }));
  drawStick(ctx, C(BUDI, { x: mx - 90, y: figY, s: RS, flip: look > .5 ? -1 : 1, armLen: 1.4, legs: sitL, shadow: false, lean: .05,
    arms: point > 0 && look < .5 ? { R: reach(mx - 90, figY, RS, 1, lerp(mx + 20, mx + 230, point), lerp(figY - 230, figY - 330, point), -1), L: [.3, -.3] } : { R: [.5, -.4], L: [.4, -.4] },
    face: EM(t, [[ls(10) - .5, { eyes: 'normal', mouth: 'smile', look: [.7, -.1] }], [T10.ke2, { eyes: 'wide', mouth: 'grin', look: [.8, -.2] }], [T10.kb, { eyes: 'wide', mouth: 'o', browUp: 1, sweat: 1, look: [.6, 0] }]], 37) }));
  drawMotor(ctx, mx, ROAD, MS, { t, wheel: mx / (62 * MS), bounce });
  for (let i = 0; i < 4; i++) { const q = ((t * 3 + i / 4) % 1); line(ctx, mx - 300 - q * 300, ROAD - 140 - i * 45, mx - 380 - q * 300, ROAD - 140 - i * 45, 7, `rgba(255,255,255,${.8 * (1 - q)})`); }
  // balon "Ke ujung kota!"
  const bk = backOut(inv(T10.ke2 - .1, T10.ke2 + .15, t)) * (1 - inv(T10.ojn - .1, T10.ojn + .1, t));
  if (bk > 0) scr(ctx, c => { const p = toScreen(cam, mx - 90, figY - 560); c.save(); c.translate(p[0], p[1]); c.scale(bk, bk); rrect(c, -230, -70, 460, 120, 44); fillStroke(c, '#fff', 7); path(c, [[-40, 48], [-10, 110], [30, 48]]); fillStroke(c, '#fff', 7); rrect(c, -222, -62, 444, 104, 40); c.fillStyle = '#fff'; c.fill(); text(c, 'KE UJUNG KOTA!', 0, -8, 52, INK, INK, 0); c.restore(); });
  // speedometer tetap 40
  const sk = backOut(inv(T10.ojn - .1, T10.ojn + .2, t)) * (1 - inv(T10.kb - .2, T10.kb, t));
  if (sk > 0) scr(ctx, c => { c.save(); c.translate(540, 400); c.scale(sk, sk); drawSpeedoOjek(c, 0, 0, 1.05, 40 + Math.sin(t * 7) * .3); c.restore(); });
  tagSeq(ctx, t, [['TETAP 40', T10.nb - .05, T10.kb - .1, '#ffd23a', 96], ['KEBABLASAN!', T10.kb - .05, null, '#ff5a5a', 120]], 1680);
});

// ===== 11 Sekarang remote AC Budi dipegang Rani, =====
const T11 = { se: wt(11, 'sekarang'), re: wt(11, 'remote'), ac: wt(11, 'ac'), bu: wt(11, 'budi'), di: wt(11, 'dipegang'), ra: wt(11, 'rani'), ga: wt(11, 'garagara'), si: wt(11, 'siang'), it: wt(11, 'itu') };
const RX11 = 740, REM11 = [600, 1030];
SH(ls(11), T11.ga, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 520, y: 960, z: 1.15 }], [T11.di, { x: 580, y: 960, z: 1.32 }, easeInOut], [T11.ga, { x: 575, y: 950, z: 1.4 }, ease]], 2);
  rumah(ctx, t, cam, { bg: { heat: 0 },
    B: { ac: { set: 25, mode: 'kalem', wind: .3, face: EF(t, [[ls(11) - 1, 'lega']], 38) }, termo: { v: 25 },
      people: [c => tokoh(c, t, BUDI, 330, EM(t, [[ls(11) - .5, { eyes: 'half', mouth: 'frown', browAng: .25, look: [.8, 0] }]], 39), { L: [.9, -2.3], R: [.9, -2.3] }, 1, { headTilt: -.05 }),
        c => { const up = Math.sin(t * 5) * 8; tokoh(c, t, RANI, RX11, EM(t, [[ls(11) - .5, 'bangga']], 40), { R: rH(RX11, -1, REM11[0], REM11[1] + up, -1), L: [.25, -.3] }, -1, { armLen: 1.4 });
          drawRemoteAC(c, REM11[0] - 6, REM11[1] - 44 + up, .5, { set: 25, rot: -.3 }); }] } });
  const p = toScreen(cam, REM11[0], REM11[1] - 44);
  scr(ctx, c => glint(c, p[0] + 50, p[1] - 70, 70, t, T11.di));
  tagSeq(ctx, t, [['DISITA RANI', T11.di - .05, null, '#ffc08a', 110]], 1650);
});
// ===== 12 loop: "gara-gara siang itu," -> komposisi frame 0 =====
SH(T11.ga, ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  const tl = t - ENDT + 1 / 30;
  hookScene(ctx, t, cam0(tl), tl);
});

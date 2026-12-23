// ---------- Mitos Rumahan: "Tidur pakai kipas angin bikin paru-paru basah?" (3D, ~64 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-66 "cabut colok + terdakwa pindah kamar": kipas dicabut-dicolok semalaman -> Budi batuk -> kipas disita ke kamar Rani -> Rani segar bugar -> bedanya dilap.
// Jawaban: paru-paru basah biasanya karena kuman, cairannya dari badan sendiri; yang disembur kipas kotor itu debu. Analogi: ngibasin karpet di depan orang tidur. Loop: jam 1 malam Ibu kepikiran lagi.
const [KX, KZ] = KPR.kip, SOK = KPR.sok, NYALA = { eyes: 'happy', mouth: 'grin' }, KEPALA = NG.kepala, GEL = (ctx, k = .42, o = {}) => malam(ctx, k, Object.assign({ col: '#7880cc', glow: [[820, 520, 820, .26, '255,214,150']] }, o));
const kabelKipas = p => kabel3([KX + .02, .05, KZ - .1], p, .62, .0085, '#f4f4f0', { minY: .014, n: 26 });

// ===== 0 HOOK: Ibu nyabut kipas Budi. =====
const T0 = { ny: wt(0, 'nyabut'), ki: wt(0, 'kipas'), ka: wt(0, 'katanya'), pa: wt(0, 'paruparunya'), ba: wt(0, 'basah') };
function hookScene(ctx, lt) {
  const te = lt + 40, q = easeOut(inv(-.12, .34, lt)), on = 1 - clamp(inv(.1, 1.7, lt)), c1 = lt < T0.ka - .08, c2 = !c1 && lt < T0.pa - .1;
  const p = V3.lerp(V3.add(SOK, [0, 0, .06]), [1.12, 1.16 + .02 * Math.sin(te * 20), -.42], q), cam = potong(lt, [[-9, lht(1.28, .98, -.8, 3.3, -.1, .02), lht(1.3, 1.0, -.8, 2.7, .1, .02), { hentak: [.02] }], [T0.ka - .08, lht(.46, .84, -.3, 4.5, .4, .14), lht(.46, .86, -.3, 4.0, .2, .12)], [T0.pa - .1, bdk(-.05, -.1, 2.9, -.3, .02, -.05), bdk(-.05, -.1, 2.45, -.05, .02, -.05), { hentak: [T0.ba] }]], ls(1)); let B, K;
  draw3d(ctx, cam, () => {
    kamar3d(te, { who: 'B', selimut: false, night: 1 }); if (c1 || c2) K = kipasKotor(KX, KZ, 0, { yaw: KPR.kyaw + (c2 ? 1.6 : 0), t: te, nyala: on > .02 ? on : 0, face: on > .5 ? NYALA : { eyes: on > .05 ? 'spiral' : 'x', mouth: 'wobble' }, key: 'hk' });
    if (c1) { const h = steker3(p, V3.norm([lerp(0, -1, q), lerp(0, .35, q), lerp(-1, .15, q)])); kabelKipas(h); orang({ P: IBU3, x: 1.52, z: -.62, yaw: -.35, t: te, lean: -.1 * q, face: { eyes: 'wide', browAng: -.7, mouth: 'teeth', look: [-.6, 0] }, arms: { L: ke(h, [.6, -.7, 0], 2.6), R: lok(.24, .62, .12, [1.1, -.2, 0]) } }); }
    if (c2) { orang({ P: IBU3, x: .98, z: -.5, yaw: -.45, t: te, face: bicara({ eyes: 'half', browAng: -.5, look: [-.6, 0] }, lt + 0, T0.ka, T0.pa), arms: { L: lok(.34, 1.1, .28, [1, -.4, 0]), R: lok(.24, .62, .12, [1.1, -.2, 0]) } }); orang({ x: -.06, z: -.42, sit: .6, yaw: .5, t: te, face: { eyes: 'wide', mouth: 'flat', look: [.7, .1] }, arms: { L: lok(.2, .5, .2), R: lok(.2, .5, .2) } }); }
    if (!c1 && !c2) { B = orang({ x: -.05, z: -.1, yaw: 0, t: te, face: { eyes: 'wide', mouth: 'wobble', browAng: .6, look: [0, .8] }, arms: { L: lok(.36, .72, .1, [1, -.3, 0]), R: lok(.36, .72, .1, [1, -.3, 0]) } }); dadaParu(B, te, { air: easeInOut(inv(T0.pa - .1, T0.ba + .3, lt)) * .72, ikan: lt > T0.ba - .1 }); }
  });
  GEL(ctx, .3); if (c1 && lt > -.1) { const a = G3.project([SOK[0], SOK[1], SOK[2] + .1]); scr(ctx, c => bintangPukul(c, a[0], a[1], clamp((lt + .02) / .5), 230, 11, '#ffd23a')); }
  sfxS(ctx, 'CEPLOK!', 330, 640, 120, win(lt, .06, T0.ki + .35), '#ffd23a', -.1); tag(ctx, 'DICABUT IBU', win(lt, .02, T0.ka - .1), '#ffffff', 540, 290, 126); tag(ctx, 'KATANYA...', win(lt, T0.ka - .05, T0.pa - .12), '#ffffff', 540, 290, 130, .03); tag(ctx, 'PARU-PARU BASAH?', win(lt, T0.pa, ls(1) + .05), '#9fe0ff', 540, 240, 98, .04);
}
SH(0, ls(1), {}, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Budi gerah, kipasnya dicolok lagi. =====
const T1 = { ge: wt(1, 'gerah'), ki: wt(1, 'kipasnya'), co: wt(1, 'dicolok') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const b = t > T1.ki - .08, cam = potong(t, [[ls(1), bdk(-.35, -.42, 2.6, .3, .04, .06), bdk(-.35, -.42, 1.9, .1, .04, .02), { hentak: [T1.ge] }], [T1.ki - .08, lht(1.16, .9, -1.1, 1.9, .5, .1), lht(1.2, .88, -1.2, 1.3, .7, .08), { hentak: [T1.co + .1] }]], ls(2)); let B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: 1 }); if (!b) B = orang({ x: -.35, z: -.42, sit: .6, yaw: .1, t, face: { eyes: 'half', mouth: 'wobble', browAng: .5, sweat: 1 }, arms: { R: lok(.16, .98 + .06 * Math.sin(t * 22), .34, [1, -.6, 0]), L: lok(.3, .5, .1) } }); else { const q = easeOut(inv(T1.ki + .05, T1.co + .1, t)), p = V3.lerp([1.02, 1.05, -.8], V3.add(SOK, [0, 0, .055]), q); const h = steker3(p, [0, 0, -1]), g = V3.add(h, [-.05, .03, .02]); kabelKipas(h); batang3(M4.I(), g, [.62, 1.2, -.1], .034, INK, 0); G3.add({ mesh: SPH(), M: M4.chain(M4.T(g), M4.S(.052)), col: INK }); } });
  GEL(ctx, .3); if (!b) { const h = kepalaScr(B.head); scr(ctx, c => { for (let i = 0; i < 6; i++) { const q = (t * .9 + i / 6) % 1; drawTetesK(c, h[0] + (i % 2 ? 1 : -1) * h[2] * (.75 + .1 * (i % 3)), h[1] - h[2] * .6 + q * h[2] * 1.7, 17); } }); } else { const a = G3.project([SOK[0], SOK[1], SOK[2] + .1]); scr(ctx, c => bintangPukul(c, a[0], a[1], inv(T1.co + .1, T1.co + .5, t), 260, 11, '#7cf0a0')); }
  tag(ctx, 'GERAH!', win(t, T1.ge - .1, T1.ki - .1), '#ff8a5a', 540, 290, 156); tag(ctx, 'COLOK LAGI', win(t, T1.co - .1, ls(2) + .05), '#7cf0a0', 540, 290, 130, .04);
});

// ===== 2 Dicabut. Dicolok. Dicabut. Dicolok. Sampai jam 12 malam. =====
const T2 = { a: wt(2, 'dicabut'), b: wt(2, 'dicolok'), c: wt(2, 'dicabut', 0, 1), d: wt(2, 'dicolok', 0, 1), sa: wt(2, 'sampai'), ja: wt(2, 'jam'), du: wt(2, '12') };
SH(ls(2), ls(3), {}, (ctx, lt, t) => {
  const s = t < T2.b - .08 ? 0 : t < T2.c - .08 ? 1 : t < T2.d - .08 ? 2 : t < T2.sa - .1 ? 3 : 4, a0 = [T2.a, T2.b, T2.c, T2.d, T2.sa][s], q = easeOut(inv(a0 - .05, a0 + .28, t)), cam = potong(t, [[ls(2), bdk(1.38, -.62, 2.3, -.2, .02), bdk(1.36, -.62, 2.0, -.1, .02), { hentak: [T2.a] }], [T2.b - .08, bdk(-.1, -.42, 2.3, .35, .04), bdk(-.1, -.42, 1.9, .2, .04), { hentak: [T2.b] }], [T2.c - .08, bdk(1.36, -.62, 1.8, .2, .02), bdk(1.36, -.62, 1.55, .05, .02), { hentak: [T2.c] }], [T2.d - .08, lht(KX, .86, KZ, 1.6, -.5, .04), lht(KX, .86, KZ, 1.3, -.25, .04), { hentak: [T2.d] }], [T2.sa - .1, lht(.57, 1.08, -.4, 5.2, .2, .02), lht(.57, 1.06, -.4, 4.6, .0, .02), { hentak: [T2.du] }]], ls(3)); let K;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', selimut: false, night: 1 });
    if (s === 0 || s === 2) { const p = V3.lerp(V3.add(SOK, [0, 0, .06]), [1.02, 1.14, -.3], q); const h2 = steker3(p, V3.norm([-1 * q, .35 * q, -1 + 1.1 * q])); kabelKipas(h2); orang({ P: IBU3, x: 1.44, z: -.62, yaw: -.2, t, face: { eyes: s ? 'squint' : 'half', browAng: -.8, mouth: s ? 'teeth' : 'frown', look: [-.4, .2] }, arms: { L: ke(h2, [.6, -.7, 0], 2.6), R: lok(.24, .62, .12, [1.1, -.2, 0]) } }); }
    if (s === 1) { orang({ x: -.1, z: -.42, sit: .6, yaw: .25, t, headTilt: .06 * Math.sin(t * 9), face: { eyes: 'happy', mouth: 'grin' }, arms: { L: lok(.34, 1.0, .16, [1, -.4, 0]), R: lok(.34, 1.0, .16, [1, -.4, 0]) } }); }
    if (s === 3) K = kipasKotor(KX, KZ, 0, { yaw: -.15, t, nyala: q, face: q > .4 ? NYALA : { eyes: 'spiral', mouth: 'wobble' }, key: 'k3' });
    if (s === 4) { const tk = Math.sin(t * 8) * .09, m = [.62 + tk, .98, -.1]; K = kipasKotor(KX - .02, KZ - .6, 0, { yaw: .1, t, nyala: 0, face: { eyes: 'spiral', mouth: 'wobble' }, key: 'k4', tinggi: .56 }); orang({ P: IBU3, x: 1.12 + tk, z: -.35, yaw: -.7, lean: .2 + tk, t, face: { eyes: 'half', browAng: -.8, mouth: 'teeth' }, arms: { L: ke(V3.add(m, [.16, 0, 0]), [.6, -.7, 0], 2.4), R: ke(V3.add(m, [.28, .02, .05]), [.6, -.7, 0], 2.4) } }); orang({ x: .02 + tk, z: -.35, yaw: .7, lean: -.2 + tk, t, face: { eyes: 'half', browAng: -.6, mouth: 'teeth' }, arms: { L: ke(V3.add(m, [-.28, .02, .05]), [.6, -.7, 0], 2.4), R: ke(V3.add(m, [-.16, 0, 0]), [.6, -.7, 0], 2.4) } }); batang3(M4.I(), V3.add(m, [-.34, .01, .03]), V3.add(m, [.34, .01, .03]), .014, '#ffffff', .006); jamDinding3(.98, 1.84, -1.22, lerp(9, 12, easeInOut(inv(T2.sa - .1, T2.du, t))), { s: 1.35, id: 'm' }); }
  });
  GEL(ctx, .3); if (s === 1) { const h = G3.project([-.1, 1.2, -.2]); anginS(ctx, [.7, 1.2, .1], [-.6, 1.25, -.3], t, .9, { w: 230 }); } if (s === 0 || s === 2) { const a = G3.project([SOK[0], SOK[1], SOK[2] + .1]); scr(ctx, c => bintangPukul(c, a[0], a[1], inv(a0, a0 + .4, t), 200, 10, '#ffd23a')); }
  tag(ctx, 'DICABUT', win(t, T2.a - .05, T2.b - .1), '#ff6a5a', 540, 290, 146); tag(ctx, 'DICOLOK', win(t, T2.b - .05, T2.c - .1), '#7cf0a0', 540, 290, 146, .03); tag(ctx, 'DICABUT', win(t, T2.c - .05, T2.d - .1), '#ff6a5a', 540, 290, 156, -.03); tag(ctx, 'DICOLOK', win(t, T2.d - .05, T2.sa - .12), '#7cf0a0', 540, 290, 156, .04); tag(ctx, 'JAM 12 MALAM', win(t, T2.ja - .1, ls(3) + .05), '#ffffff', 540, 290, 114);
});

// ===== 3 Paginya, Budi batuk. Ibu langsung: "Tuh, kan! Basah!" =====
const T3 = { bu: wt(3, 'budi'), ba: wt(3, 'batuk'), ib: wt(3, 'ibu'), tu: wt(3, 'tuh'), bs: wt(3, 'basah') }, BATUK = [T3.ba - .02, T3.ba + .34];
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > T3.ib - .08, hk = Math.max(...BATUK.map(x => win(t, x, x + .16, .07))), cam = potong(t, [[ls(3), lht(-.3, .92, -.42, 3.0, -.35, .06), bdk(-.3, -.42, 1.9, -.05, .04, .04), { goyang: BATUK, amp: .012 }], [T3.ib - .08, bdk(.4, -.3, 2.7, .35, .02), bdk(.4, -.3, 2.0, .05, .02), { hentak: [T3.tu, T3.bs] }]], ls(4)); let B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false }); if (!b) B = orang({ x: -.3, z: -.42, sit: .6, yaw: .1, pitch: .32 * hk, t, face: { eyes: hk > .2 ? 'flinch' : 'half', mouth: hk > .2 ? 'o' : 'wobble', browAng: .5, talk: hk }, arms: { R: lok(.08, .92, .32, [1, -.6, 0]), L: lok(.3, .5, .1) } }); else { B = orang({ P: IBU3, x: .5, z: -.3, yaw: -.15, t, tt: t, hop: [T3.bs], hopH: .06, kaget: false, keep: 1, face: bicara({ eyes: 'wide', browAng: -.6, mouth: 'frown', look: [-.4, .1] }, t, T3.tu, ls(4)), arms: { L: lok(.36, t > T3.tu ? 1.06 : .8, .32, [1, -.4, 0]), R: lok(.24, .62, .12, [1.1, -.2, 0]) } }); if (t > T3.tu - .1) jari3(B.hand.L, [-1, .1, .5], .1); } });
  if (!b) { const h = kepalaScr(B.head); sfxS(ctx, 'UHUK!', h[0] + 250, h[1] + 330, 116, win(t, T3.ba, T3.ba + .55), '#ffffff', .1); }
  tag(ctx, 'PAGINYA...', win(t, ls(3) + .05, T3.bu), '#ffd23a', 540, 290, 132); tag(ctx, 'BATUK!', win(t, T3.ba - .05, T3.ib - .1), '#ffffff', 540, 290, 156); tag(ctx, 'TUH, KAN!', win(t, T3.tu, T3.bs - .05), '#ffffff', 540, 290, 146, .03); tag(ctx, 'BASAH!', win(t, T3.bs, ls(4) + .05), '#9fe0ff', 540, 290, 170, .04);
});

// ===== 4 Kipasnya disita, dipindah ke kamar Rani. =====
const T4 = { di: wt(4, 'disita'), pi: wt(4, 'dipindah'), ra: wt(4, 'rani') };
SH(ls(4), ls(5), {}, (ctx, lt, t) => {
  const b = t > T4.pi - .06, d = inv(ls(4), T4.pi, t), x = lerp(.9, -.7, d), cam = potong(t, [[ls(4), t => lht(lerp(.9, -.7, inv(ls(4), T4.pi, t)) - .2, .88, -.2, 3.1, -.2, .04), t => lht(lerp(.9, -.7, inv(ls(4), T4.pi, t)) - .2, .88, -.2, 2.8, .1, .04), { hentak: [T4.di] }], [T4.pi - .06, lht(.4, .85, -.3, 4.9, .3, .14), lht(.42, .84, -.3, 4.2, .1, .1), { hentak: [T4.ra], goyang: [T4.ra - .1], amp: .008 }]], ls(5));
  draw3d(ctx, cam, () => { kamar3d(t, { who: b ? 'R' : 'B', selimut: false }); if (!b) { const y = .16 + .04 * Math.abs(Math.sin(t * 9)), fx = x - .42; orang({ P: IBU3, x, z: -.2, yaw: -1.05, t, lean: -.06, walk: { dist: d * 1.6, amp: .42, w: 1 }, face: { eyes: 'half', browAng: -.5, mouth: 'smirk' }, arms: { L: ke([fx, .3 + y, .1], [.6, -.6, 0], 2.4), R: ke([fx, .46 + y, .1], [.6, -.6, 0], 2.4) } }); G3_geser([fx, y, .1], () => kipasKotor(0, 0, 0, { yaw: -.3, t, nyala: 0, tinggi: .7, face: { eyes: 'wide', mouth: 'wobble', browAng: .6 }, key: 'gd' })); } else { const q = easeIn(inv(T4.pi, T4.ra - .08, t)); G3_geser([KX, .5 * (1 - q), KZ], () => kipasKotor(0, 0, 0, { yaw: -.5, t, nyala: 0, face: { eyes: 'wide', mouth: 'flat', look: [-.6, 0] }, key: 'gd' })); orang({ P: IBU3, x: KX + .45, z: KZ - .3, yaw: -.5, t, face: EXPR.bangga, arms: { L: q < 1 ? ke([KX + .06, .8 + .5 * (1 - q), KZ], [.6, -.6, 0], 2.4) : lok(.24, .62, .12, [1.1, -.2, 0]), R: lok(.24, .62, .12, [1.1, -.2, 0]) } }); orang({ P: RANI3, x: -.1, z: -.42, sit: .6, yaw: .4, t, face: { eyes: 'wide', mouth: 'o', look: [.7, 0] }, arms: { L: lok(.2, .5, .2), R: lok(.2, .5, .2) } }); } });
  tag(ctx, 'DISITA!', win(t, T4.di - .1, T4.pi - .08), '#ff6a5a', 540, 290, 156); tag(ctx, 'KE KAMAR RANI', win(t, T4.pi + .1, ls(5) + .05), '#ffb46a', 540, 290, 110, .03);
});

// ===== 5 Semalaman nyala, ngadep ke Rani. Paginya, Rani segar bugar. =====
const T5 = { ny: wt(5, 'nyala'), ng: wt(5, 'ngadep'), pa: wt(5, 'paginya'), se: wt(5, 'segar'), bu: wt(5, 'bugar') };
SH(ls(5), T5.pa - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(5), lht(-.42, .7, -.3, 5.9, .35, .42), lht(-.46, .68, -.35, 5.2, .15, .5), { hentak: [T5.ny] }], [T5.ng - .1, lht(-1.1, .75, -.62, 3.3, .2, .8), lht(-1.2, .75, -.64, 2.6, .0, .92)]], T5.pa); let K;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false, night: 1 }); K = kipasKotor(KX, KZ, 0, { yaw: KPR.kyaw, t, nyala: 1 }); rebah3d({ P: RANI3, who: 'R', t, face: { eyes: 'normal', blink: 1, mouth: 'o', talk: .25 + .2 * Math.sin(t * 2.6) } }); });
  GEL(ctx, .55, { col: '#5f68bc' }); anginS(ctx, K.pusat, V3.add(KEPALA, [0, .2, .1]), t, .9, { w: t > T5.ng - .1 ? 200 : 110 });
  tag(ctx, 'NYALA SEMALAMAN', win(t, T5.ny - .3, T5.ng - .1), '#ffffff', 540, 290, 98); tag(ctx, 'KE MUKA RANI', win(t, T5.ng, T5.pa), '#ffb46a', 540, 290, 118, .03);
});
SH(T5.pa - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const s = Math.sin(t * 5), cam = potong(t, [[T5.pa - .06, lht(.0, .95, .1, 3.4, -.3, .0), bdk(.0, .1, 2.3, .05, .02), { e: geserDi(T5.pa, ls(6), T5.se - .3, T5.se + .3), hentak: [T5.bu] }]], ls(6)); let B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false }); const u = t > T5.se - .1; B = orang({ P: RANI3, x: 0, z: .14, yaw: .15 * s, lean: .1 * s, y: .04 * Math.abs(s), t, face: { eyes: 'happy', mouth: 'grin' }, arms: u ? { L: lok(.36, 1.2 + .06 * s, .1, [1, .3, 0]), R: lok(.36, 1.2 - .06 * s, .1, [1, .3, 0]) } : { L: lok(.24, 1.42, .05, [1, .2, 0]), R: lok(.24, 1.42, .05, [1, .2, 0]) } }); });
  sekrap(ctx, B.head, t, inv(T5.se - .1, T5.se + .2, t)); tag(ctx, 'PAGINYA...', win(t, T5.pa, T5.se - .2), '#ffd23a', 540, 290, 132); tag(ctx, 'SEGAR BUGAR!', win(t, T5.se, ls(6) + .05), '#7cf0a0', 540, 290, 118, .04);
});

// ===== 6 Ibu bingung. Kipasnya sama, anginnya sama. =====
const T6 = { bi: wt(6, 'bingung'), ki: wt(6, 'kipasnya'), s1: wt(6, 'sama'), an: wt(6, 'anginnya'), s2: wt(6, 'sama', 0, 1) };
SH(ls(6), ls(7), {}, (ctx, lt, t) => {
  const b = t > T6.ki - .08, cam = potong(t, [[ls(6), bdk(.5, -.3, 2.2, .3, .02), bdk(.5, -.3, 1.7, .05, .02)], [T6.ki - .08, lht(KX, .8, KZ, 2.4, -.4, .06), lht(KX, .82, KZ, 1.7, .1, .04), { hentak: [T6.s1, T6.s2] }]], ls(7)); let B, K;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false }); if (!b) B = orang({ P: IBU3, x: .5, z: -.3, yaw: 0, t, headTilt: .14, face: { eyes: 'wide', mouth: 'wobble', browAng: .5, look: [.5, -.5] }, arms: { R: lok(.16, 1.3 + .02 * Math.sin(t * 14), .12, [1, -.2, 0]), L: lok(.24, .62, .12, [1.1, -.2, 0]) } }); else K = kipasKotor(KX, KZ, 0, { yaw: .05 + .25 * Math.sin(t * 1.8), t, nyala: 1, face: { eyes: 'normal', mouth: 'smile', look: [Math.sin(t * 3) * .5, 0] }, key: 'sm' }); });
  if (!b) { const h = kepalaScr(B.head); scr(ctx, c => { [[-1.2, -.2, 150], [1.12, -.5, 180], [1.2, .5, 120]].forEach(([x, y, s], i) => { const k = backOut(clamp((t - ls(6) - .1 - i * .15) / .25)); if (k > 0) text(c, '?', h[0] + x * h[2], h[1] + y * h[2] + Math.sin(t * 5 + i) * 10, s * k, '#ffd23a', INK, 16); }); }); } else { centangS(ctx, 250, 760, 82, win(t, T6.s1, ls(7) + .2)); centangS(ctx, 830, 760, 82, win(t, T6.s2, ls(7) + .2)); if (t > T6.an) for (const d of [-1, 1]) anginS(ctx, V3.add(K.pusat, [d * .1, 0, .05]), [KX + d * .62, .82, KZ + .5], t, inv(T6.an, T6.an + .2, t), { w: 230, n: 8, lw: 11 }); }
  tag(ctx, 'BINGUNG', win(t, T6.bi - .1, T6.ki - .1), '#ffd23a', 540, 290, 146); tag(ctx, 'KIPAS SAMA', win(t, T6.s1 - .1, T6.an - .02), '#ffffff', 540, 290, 128); tag(ctx, 'ANGIN SAMA', win(t, T6.s2 - .15, ls(7) + .05), '#ffffff', 540, 290, 128, .03);
});

// ===== 7 Bedanya, sebelum dipakai, kipasnya dilap dulu. Debunya setebal selimut. =====
const T7 = { be: wt(7, 'bedanya'), se: wt(7, 'sebelum'), ki: wt(7, 'kipasnya'), di: wt(7, 'dilap'), de: wt(7, 'debunya'), st: wt(7, 'setebal'), sl: wt(7, 'selimut') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const s = t < T7.ki - .08 ? 0 : t < T7.de - .08 ? 1 : 2, w = Math.sin(t * 13), cam = potong(t, [[ls(7), lht(KX - .2, .86, KZ - .1, 3.2, .3, .02), lht(KX, .86, KZ, 1.35, .0, .04), { e: geserDi(ls(7), T7.ki, T7.se - .1, T7.se + .6) }], [T7.ki - .08, lht(KX - .1, .95, KZ, 2.6, -.4, .05), lht(KX - .06, .93, KZ, 2.1, -.1, .05), { hentak: [T7.di] }], [T7.de - .08, bdk(.0, -.1, 2.8, .25, .02, -.02), bdk(.0, -.1, 2.3, .0, .02, -.02), { hentak: [T7.sl] }]], ls(8)); let K, B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false, night: 1 }); const bersih = s === 1 ? inv(T7.di - .1, T7.de, t) : 0; if (s < 2) K = kipasKotor(KX, KZ, 1 - bersih * .85, { yaw: s ? -.1 : 0, t, nyala: 0, face: s ? { eyes: 'flinch', mouth: 'grin' } : { eyes: 'half', mouth: 'wobble', browAng: .5 }, key: 'kt' }); if (s === 0) orang({ P: RANI3, x: KX - .62, z: KZ - .5, yaw: .7, t, face: { eyes: 'half', mouth: 'wobble', browAng: -.2, look: [.6, .1] }, arms: { R: lok(.2, .6, .1), L: lok(.2, .6, .1) } }); if (s === 1) { const p = [KX + .15 * w, .9 + .08 * Math.cos(t * 7), KZ + .13]; lap3(p, w * .4); orang({ P: RANI3, x: KX - .5, z: KZ - .22, yaw: .75, t, face: { eyes: 'squint', mouth: 'teeth', look: [.5, .3] }, arms: { R: ke(V3.add(p, [-.05, 0, .04]), [.6, -.5, 0], 2.5), L: lok(.2, .62, .1, [1.1, -.2, 0]) } }); } if (s === 2) { const q = backOut(inv(T7.de - .1, T7.de + .25, t)), a = [-.36, .78 + .06 * q, .3], b = [.36, .78 + .06 * q, .3]; B = orang({ P: RANI3, x: 0, z: -.1, yaw: 0, t, headPitch: -.05, face: { eyes: 'wide', mouth: 'teeth', browUp: .8, look: [0, .7] }, arms: { L: ke(a, [1, -.4, 0], 2.4), R: ke(b, [1, -.4, 0], 2.4) } }); selimutDebu(a, b, t, { eyes: 'flinch', mouth: 'o' }); } });
  GEL(ctx, .16); if (s === 1) debuAngin(ctx, [KX, .95, KZ + .1], [KX + .5, 1.25, KZ + .3], t, .9, { n: 14, w: 210, r: 26 }); if (s === 2) debuAngin(ctx, [0, .5, .35], [0, .1, .4], t, .8, { n: 10, w: 330, r: 22 });
  tag(ctx, 'BEDANYA...', win(t, T7.be, T7.ki - .1), '#ffd23a', 540, 290, 132); tag(ctx, 'DILAP DULU', win(t, T7.di - .1, T7.de - .1), '#7cf0a0', 540, 290, 130, .03); tag(ctx, 'SETEBAL SELIMUT!', win(t, T7.st - .1, ls(8) + .05), '#ffffff', 540, 290, 98, .04);
});

// ===== 8 Jadi begini. Paru-paru basah itu biasanya karena kuman, bukan kemasukan angin. =====
const T8 = { pa: wt(8, 'paruparu'), bi: wt(8, 'biasanya'), ku: wt(8, 'kuman'), bu: wt(8, 'bukan'), an: wt(8, 'angin') };
SH(ls(8), ls(9), { tr: 'match', zoomOut: { x: 540, y: 900 } }, (ctx, lt, t) => {
  const s = t < T8.bi - .06 ? 0 : t < T8.bu - .06 ? 1 : 2, cam = potong(t, [[ls(8), lht(0, .86, 0, 4.2, -.35, .06), lht(0, .8, 0, 3.2, .0, .02), { hentak: [T8.pa] }], [T8.bi - .06, lht(.05, .84, .1, 3.5, .4, .08), lht(.0, .82, .1, 3.1, .2, .05), { hentak: [T8.ku] }], [T8.bu - .06, lht(0, .84, 0, 3.6, -.2, .0), lht(0, .82, 0, 3.2, .05, .0), { hentak: [T8.an] }]], ls(9));
  draw3d(ctx, cam, () => { dalamBadan(t); paru3(t, { cepat: s === 1, sakit: s === 1 ? inv(T8.ku, T8.bu, t) * .8 : 0, f: s === 0 ? { eyes: 'happy', mouth: 'smile' } : s === 1 ? { eyes: 'wide', mouth: 'wobble', browAng: .7, look: [.5, 0] } : { eyes: 'half', mouth: 'smirk' } }); if (s === 1) for (let i = 0; i < 6; i++) { const q = easeOut(inv(T8.bi + i * .1, T8.ku + .15 + i * .1, t)), a = [[.5, .56], [-.52, .52], [.56, .0], [-.56, -.06], [.36, -.42], [-.34, -.44]][i]; kuman3([lerp(a[0] * 3.4 + .3, a[0], q), lerp(a[1] + 1.8, a[1] + .95, q), lerp(1.2, .3, q)], .115 + .015 * (i % 3), { id: i, t }); } });
  if (s === 2) { anginS(ctx, [-1.2, 1.1, .3], [1.2, 1.1, .3], t, .95, { w: 420, n: 14, lw: 11 }); silangS(ctx, 840, 1080, 120, win(t, T8.an - .05, ls(9) + .2)); }
  tag(ctx, 'PARU-PARU BASAH', win(t, T8.pa - .1, T8.bi), '#9fe0ff', 540, 290, 100); tag(ctx, 'KARENA KUMAN', win(t, T8.ku - .15, T8.bu - .08), '#a8f07a', 540, 290, 118, .03); tag(ctx, 'BUKAN ANGIN', win(t, T8.bu, ls(9) + .05), '#ffffff', 540, 290, 126, .04);
});

// ===== 9 Basahnya juga bukan dari luar. Itu cairan badan sendiri, waktu paru-parunya lagi sakit. =====
const T9 = { ba: wt(9, 'basahnya'), lu: wt(9, 'luar'), ca: wt(9, 'cairan'), se: wt(9, 'sendiri'), pa: wt(9, 'paruparunya'), sa: wt(9, 'sakit') };
SH(ls(9), ls(10), {}, (ctx, lt, t) => {
  const s = t < T9.ca - .3 ? 0 : t < T9.pa - .4 ? 1 : 2, cam = potong(t, [[ls(9), lht(0, .98, 0, 3.8, .35, .1), lht(0, .96, 0, 3.4, .1, .1), { hentak: [T9.lu] }], [T9.ca - .3, lht(0, .92, 0, 3.4, -.35, .08), lht(0, .92, 0, 2.7, .0, .04), { hentak: [T9.se] }], [T9.pa - .4, lht(0, .84, 0, 3.4, .25, .04), lht(0, .76, .1, 2.7, .0, .02), { hentak: [T9.sa] }]], ls(10));
  draw3d(ctx, cam, () => { dalamBadan(t); if (s === 1) kantong3(t, easeInOut(inv(T9.ca - .1, T9.se + .5, t)), { f: { eyes: 'wide', mouth: 'wobble', browAng: .6, look: [0, .6] } }); else paru3(t, { cepat: s === 2, sakit: s === 2 ? .9 : 0, termo: s === 2, f: s === 2 ? { eyes: 'half', mouth: 'wobble', browAng: .7 } : { eyes: 'normal', mouth: 'flat', look: [0, -.8] } }); });
  if (s === 0) { const a = G3.project([0, 1.85, .2]); scr(ctx, c => { for (let i = 0; i < 3; i++) { const q = (t * 1.1 + i / 3) % 1; c.globalAlpha = 1 - q * .6; drawTetesK(c, a[0] + (i - 1) * 90, a[1] - 60 - 260 * (1 - q), 34); } c.globalAlpha = 1; }); silangS(ctx, a[0], Math.max(560, a[1] - 130), 110, win(t, T9.lu - .25, T9.ca - .3)); }
  tag(ctx, 'BUKAN DARI LUAR', win(t, T9.lu - .5, T9.ca - .3), '#ffffff', 540, 290, 102); tag(ctx, 'CAIRAN SENDIRI', win(t, T9.ca - .1, T9.pa - .42), '#9fe0ff', 540, 290, 112, .03); tag(ctx, 'LAGI SAKIT', win(t, T9.pa, ls(10) + .05), '#ff8a7a', 540, 290, 130, .04);
});

// ===== 10 Nah, yang disembur kipas ke muka Budi semalaman itu debu. Makanya dia batuk. =====
const TA = { di: wt(10, 'disembur'), mu: wt(10, 'muka'), se: wt(10, 'semalaman'), de: wt(10, 'debu'), ma: wt(10, 'makanya'), ba: wt(10, 'batuk') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const s = t < TA.mu - .4 ? 0 : t < TA.ma - .08 ? 1 : 2, hk = Math.max(...[TA.ba, TA.ba + .3].map(x => win(t, x, x + .16, .07))), cam = potong(t, [[ls(10), lht(KX, .84, KZ, 2.2, .45, .04), lht(KX - .05, .86, KZ, 1.6, .2, .04), { hentak: [TA.di] }], [TA.mu - .4, lht(-.5, .72, -.35, 4.9, .3, .5), lht(-1.2, .78, -.64, 2.6, .05, .9), { e: easeInOut, hentak: [TA.de] }], [TA.ma - .08, bdk(-.3, -.42, 2.4, .25, .04, .02), bdk(-.3, -.42, 1.95, .05, .04, .0), { goyang: [TA.ba, TA.ba + .3], amp: .014 }]], ls(11)); let K, B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: s < 2 }); if (s < 2) K = kipasKotor(KX, KZ, 1, { yaw: s ? KPR.kyaw : -.35, t, nyala: 1, face: s ? null : { eyes: 'half', mouth: 'o', browAng: -.3 }, key: 'kt' }); if (s === 1) rebah3d({ P: BUDI3, who: 'B', t, face: { eyes: 'normal', blink: 1, mouth: 'wobble', browAng: .5 } }); if (s === 2) B = orang({ x: -.3, z: -.42, sit: .6, yaw: .05, pitch: .34 * hk, t, face: { eyes: hk > .2 ? 'flinch' : 'half', mouth: hk > .2 ? 'o' : 'wobble', browAng: .5, talk: hk }, arms: { R: lok(.08, .92, .32, [1, -.6, 0]), L: lok(.3, .5, .1) } }); });
  if (s < 2) { GEL(ctx, .28); const A = K.pusat, Z = s ? V3.add(KEPALA, [.05, .2, .1]) : [KX - .75, .8, KZ + 1.1]; anginS(ctx, A, Z, t, .6, { w: s ? 150 : 260 }); debuAngin(ctx, A, Z, t, 1, { n: 26, w: s ? 170 : 230, r: s ? 24 : 30, f: 1 }); } else { const h = kepalaScr(B.head); sfxS(ctx, 'UHUK!', h[0] + 250, h[1] + 330, 116, win(t, TA.ba, TA.ba + .5), '#ffffff', .1); debuAngin(ctx, [-.3, 1.0, 0], [.3, 1.2, .5], t, .8 * hk, { n: 8, w: 160, r: 20 }); }
  tag(ctx, 'YANG DISEMBUR...', win(t, TA.di - .2, TA.se), '#ffffff', 540, 290, 98); tag(ctx, 'DEBU!', win(t, TA.de - .1, TA.ma - .1), '#ffd23a', 540, 290, 180, .03); tag(ctx, 'MAKANYA BATUK', win(t, TA.ma, ls(11) + .05), '#ffffff', 540, 290, 112, .04);
});

// ===== 11 Kayak ngibasin karpet di depan orang tidur. =====
const TB = { ng: wt(11, 'ngibasin'), ka: wt(11, 'karpet'), de: wt(11, 'depan'), ti: wt(11, 'tidur') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(11), lht(.95, .95, -.2, 3.2, -.35, .04), lht(1.36, .85, -.3, 4.4, .0, .08), { e: easeInOut, hentak: [TB.ka, TB.ti] }]], ls(12)); const w = Math.sin(t * 13);
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, colok: false }); const a = [.64, .92 + .07 * w, .16], b = [1.12, .92 + .07 * w, .12]; orang({ P: RANI3, x: .84, z: -.16, yaw: .25, t, face: { eyes: 'flinch', mouth: 'teeth' }, arms: { L: ke(a, [1, -.2, 0], 2.5), R: ke(b, [1, -.2, 0], 2.5) } }); karpetKibas(a, b, t); orang({ x: 1.86, z: -.62, sit: .44, yaw: -.2, lean: .2, headTilt: .3, t, face: { eyes: t > TB.ti ? 'flinch' : 'normal', blink: t > TB.ti ? 0 : 1, mouth: 'wobble', browAng: .4 }, arms: { L: lok(.18, .5, .2), R: lok(.18, .5, .2) } }); });
  debuAngin(ctx, [1.05, .8, .2], [2.0, 1.15, -.3], t, 1, { n: 24, w: 190, r: 28 });
  tag(ctx, 'NGIBASIN KARPET', win(t, TB.ng - .1, TB.de + .1), '#ffd23a', 540, 290, 100); tag(ctx, 'KE ORANG TIDUR', win(t, TB.de + .15, ls(12) + .05), '#ffffff', 540, 290, 106, .04);
});

// ===== 12 Jadi yang perlu dilap itu kipasnya, bukan dicabut colokannya. =====
const TC = { di: wt(12, 'dilap'), ki: wt(12, 'kipasnya'), bu: wt(12, 'bukan'), ca: wt(12, 'dicabut'), co: wt(12, 'colokannya') };
SH(ls(12), ls(13), {}, (ctx, lt, t) => {
  const b = t > TC.bu - .08, w = Math.sin(t * 13), cam = potong(t, [[ls(12), lht(KX + .26, .95, KZ, 3.1, .4, .05), lht(KX + .26, .93, KZ, 2.6, .05, .05), { hentak: [TC.di, TC.ki] }], [TC.bu - .08, lht(1.2, .92, -1.1, 2.0, -.7, .06), lht(1.22, .92, -1.15, 1.6, -.5, .05), { hentak: [TC.co] }]], ls(13)); let K;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false }); if (!b) { const q = inv(ls(12), TC.bu, t), p = [KX + .15 * w, .9 + .08 * Math.cos(t * 7), KZ + .13]; K = kipasKotor(KX, KZ, Math.max(0, .5 - q), { yaw: .1, t, nyala: 0, face: { eyes: 'happy', mouth: 'grin' }, key: 'kt' }); lap3(p, w * .4); orang({ P: IBU3, x: KX + .5, z: KZ - .22, yaw: -.75, t, face: { eyes: 'happy', mouth: 'smile', look: [-.5, .3] }, arms: { L: ke(V3.add(p, [.05, 0, .04]), [.6, -.5, 0], 2.5), R: lok(.2, .62, .1, [1.1, -.2, 0]) } }); } else { const g = .012 * Math.max(0, Math.sin(t * 9)), p = V3.add(SOK, [0, 0, .055 + g]), h = steker3(p, [0, 0, -1]), G = V3.add(h, [.05, .03, .02]); kabelKipas(h); batang3(M4.I(), G, [1.78, 1.2, -.2], .034, INK, 0); G3.add({ mesh: SPH(), M: M4.chain(M4.T(G), M4.S(.052)), col: INK }); } });
  if (!b) sekrap(ctx, K.pusat, t, inv(TC.ki - .3, TC.ki, t), 330); else { const a = G3.project(SOK); silangS(ctx, clamp(a[0] - 250, 200, 880), a[1] - 280, 130, win(t, TC.co - .15, ls(13) + .1)); }
  tag(ctx, 'DILAP KIPASNYA', win(t, TC.di - .1, TC.bu - .1), '#7cf0a0', 540, 290, 108); tag(ctx, 'BUKAN DICABUT', win(t, TC.bu, ls(13) + .05), '#ff6a5a', 540, 290, 116, .04);
});

// ===== 13 Sekarang kipasnya kinclong, Budi tidur nyenyak. Sampai jam 1 malam, Ibu kepikiran lagi. Jadi, -> loop =====
const TD = { ki: wt(13, 'kinclong'), bu: wt(13, 'budi'), ny: wt(13, 'nyenyak'), sa: wt(13, 'sampai'), ja: wt(13, 'jam'), ib: wt(13, 'ibu'), ke: wt(13, 'kepikiran'), jd: wt(13, 'jadi') };
SH(ls(13), TD.jd - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const s = t < TD.bu - .08 ? 0 : t < TD.sa - .06 ? 1 : t < TD.ib - .1 ? 2 : 3, cam = potong(t, [[ls(13), lht(KX, .84, KZ, 1.9, -.4, .04), lht(KX, .86, KZ, 1.35, .0, .04), { hentak: [TD.ki] }], [TD.bu - .08, lht(-.42, .7, -.35, 5.6, .3, .45), lht(-1.0, .72, -.5, 3.7, .1, .62), { e: easeInOut }], [TD.sa - .06, lht(1.05, 1.72, -1.2, 2.9, .25, .02), lht(1.05, 1.72, -1.2, 1.9, .05, .02), { hentak: [TD.ja + .2] }], [TD.ib - .1, bdk(1.46, -.4, 2.4, -.2, .02), bdk(1.46, -.4, 1.95, -.05, .02), { hentak: [TD.ke] }]], TD.jd); let K;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: 1 }); if (s < 2) K = kipasKotor(KX, KZ, 0, { yaw: s ? KPR.kyaw : 0, t, nyala: 1, face: s ? null : { eyes: 'happy', mouth: 'grin' }, key: 'bs' }); if (s === 1) rebah3d({ P: BUDI3, who: 'B', t, face: { eyes: 'normal', blink: 1, mouth: 'smile' } }); if (s === 2) jamDinding3(1.05, 1.72, -1.22, lerp(11.2, 13, easeInOut(inv(TD.sa, TD.ja + .3, t))), { s: 1.7, id: 'n' }); if (s === 3) orang({ P: IBU3, x: 1.3, z: -.4, yaw: -.1, t, face: { eyes: 'wide', mouth: 'wobble', browAng: .6, look: [-.7 + .1 * Math.sin(t * 9), .1] }, arms: { L: lok(.12, .92, .32, [1, -.6, 0]), R: lok(.12, .92, .32, [1, -.6, 0]) } }); });
  GEL(ctx, s === 0 ? .15 : .42); if (s === 0) sekrap(ctx, K.pusat, t, inv(TD.ki - .3, TD.ki, t), 460); if (s === 1) anginS(ctx, K.pusat, V3.add(KEPALA, [0, .2, .1]), t, .8, { w: 130 });
  if (s === 3) { const k = backOut(inv(TD.ke - .15, TD.ke + .15, t)); if (k > 0) scr(ctx, c => { c.save(); c.translate(850, 560); c.scale(k * .86, k * .86); for (const [x, y, r] of [[-190, 190, 20], [-150, 140, 32]]) { circle(c, x, y, r); fillStroke(c, '#ffffff', 8); } ellipse(c, 0, 0, 190, 150); fillStroke(c, '#ffffff', 10); paruS(c, 0, 14, .92, { air: .6, t, ikan: 1 }); c.restore(); }); }
  tag(ctx, 'KINCLONG!', win(t, TD.ki - .1, TD.bu - .1), '#7cf0a0', 540, 290, 140); tag(ctx, 'NYENYAK', win(t, TD.ny - .1, TD.sa - .1), '#9fe0ff', 540, 290, 146, .03); tag(ctx, 'JAM 1 MALAM', win(t, TD.ja - .1, TD.ib - .1), '#ffffff', 540, 290, 120); tag(ctx, 'KEPIKIRAN LAGI', win(t, TD.ke - .1, TD.jd + .02), '#ffd23a', 540, 290, 106, .04);
});
SH(TD.jd - .06, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

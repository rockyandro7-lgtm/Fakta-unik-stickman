// ---------- Mitos Rumahan: "Teflon baret, masakannya jadi racun?" (3D, ~64 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-70 "alarm salah wajan": Budi pamitan gara-gara serpihan teflon (ternyata cuma mules susu), sementara teflon baru yang mulus dipanasin kosong.
// Jawaban: serpihan numpang lewat, wajan kosong kepanasan yang ngeluarin gas. Analogi setrika. Loop: Budi ngebalik telur pakai sendok besi.
const MJ3 = MJ.y, KX = .16, KZ = .22, WY = MJ3 + TKP.h, TL = [0, MJ3, .24];
const dapT = (t, w = 1.25) => { dapur3d(t); meja3d(0, { w }); }, tgn = { L: lok(.2, .72, .3, [.9, -.4, 0]), R: lok(.2, .72, .3, [.9, -.4, 0]) };
const budiT = o => orang(Object.assign({ x: 0, z: -.38, yaw: 0 }, o));
const mulutB = [0, 1.02, -.06];

// ===== 0 HOOK: Budi nemu serpihan hitam di telur dadarnya, padahal udah ketelan separuh. =====
const T0 = { ne: wt(0, 'nemu'), se: wt(0, 'serpihan'), hi: wt(0, 'hitam'), te: wt(0, 'telur'), pa: wt(0, 'padahal'), ke: wt(0, 'ketelan'), sp: wt(0, 'separuh') };
function hookScene(ctx, lt) {
  const te = lt + 80, st = easeInOut(inv(.02, .3, lt)), nm = easeInOut(inv(-1.15, -.12, lt)), cam = potong(lt, [[-9, lht(.02, .94, -.1, 2.9, .28, .08), lht(.02, .98, -.1, 2.35, .08, .06), { hentak: [T0.ne - .05] }], [T0.se - .06, lht(TL[0], MJ3 + .04, TL[2], 1.3, .3, .82), lht(TL[0] - .04, MJ3 + .03, TL[2], .84, .05, .72), { hentak: [T0.hi] }], [T0.pa - .08, lht(0, 1.06, -.2, 2.5, -.25, .02), lht(0, .98, -.2, 1.95, -.05, .02), { hentak: [T0.ke] }]], ls(1)); let B;
  draw3d(ctx, cam, () => {
    dapT(te); piringT3(TL); dadar3(M4.chain(M4.T(TL[0], MJ3 + .028, TL[2]), M4.RY(.3)), .37, { sisa: .55, serpih: lt > -1 ? 1 : .4 }); const p0 = [.14, .78, .26], p1 = V3.add(mulutB, [.05, -.03, .06]), F = lt < .1 ? V3.lerp(p0, p1, nm) : V3.lerp(p1, [.2, .92, .2], st), c2 = lt > T0.pa - .08, hd = V3.add(F, [.16, -.07, .06]);
    if (!c2) garpu3(hd, F, { isi: 1 }); const gu = inv(T0.ke - .1, T0.ke + .25, lt);
    B = budiT({ t: te, tt: lt, headPitch: c2 ? 0 : .06, bob: gu > 0 && gu < 1 ? .02 * Math.sin(gu * Math.PI) : 0, face: lt < .08 ? { eyes: 'happy', mouth: lt > -.35 ? 'o' : 'smile' } : EM(lt, [[.08, 'sadar', { look: [.3, .5] }], [T0.pa - .1, { eyes: 'round', mouth: 'wobble', browAng: .4, browUp: .7, sweat: 1 }, { look: [0, .4] }], [T0.ke, 'kaget', { look: [0, .7] }]], 1), arms: { R: c2 ? lok(.16, .86, .24, [.9, -.5, 0]) : ke(hd, [.9, -.7, 0], 2.4), L: c2 ? lok(.12, .56, .28, [.9, -.3, 0]) : lok(.24, .72, .3, [.9, -.4, 0]) } });
    if (c2) perutT3(B, inv(T0.ke - .06, T0.ke + .1, lt), (c, w) => { [[-60, 40], [20, 66], [-10, 6], [70, 30], [-100, 0]].forEach(([x, y], i) => { c.save(); c.translate(w / 2 + x, w / 2 + y + Math.sin(te * 5 + i) * 6); c.rotate(i); ellipse(c, 0, 0, 34, 22); fillStroke(c, TFN.telur, 7); path(c, [[-14, -6], [-2, -13], [13, -5], [10, 9], [-5, 12]]); c.fillStyle = '#262936'; c.fill(); c.restore(); }); }, { s: 1.05 });
  });
  tag(ctx, 'SERPIHAN HITAM!', win(lt, T0.se - .05, T0.pa - .1), '#ffffff', 540, 290, 108); tag(ctx, 'UDAH KETELAN', win(lt, T0.ke - .08, ls(1) + .2), '#ff7a5a', 540, 290, 124, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Dicek, teflonnya baret semua. "Rani, aku keracunan!" =====
const T1 = { te: wt(1, 'teflonnya'), ba: wt(1, 'baret'), ra: wt(1, 'rani'), ak: wt(1, 'aku'), ke: wt(1, 'keracunan') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const c3 = t > T1.ra - .07, cam = potong(t, [[ls(1), lht(0, 1.02, -.1, 2.8, .25, .04), lht(0, 1.0, -.05, 2.35, .1, .03)], [T1.ba - .12, lht(-.06, .86, .1, 1.35, -.2, .05), lht(.04, .84, .1, 1.0, .0, .03), { e: geserDi(T1.ba, T1.ra, T1.ba + .1, T1.ba + .8) }], [T1.ra - .07, lht(.1, 1.02, -.2, 3.3, -.2, .04), lht(.02, 1.08, -.2, 2.6, -.04, .03), { hentak: [T1.ke], goyang: [T1.ke], amp: .014 }]], ls(2));
  draw3d(ctx, cam, () => { dapT(t); if (!c3) { const g = Math.sin(t * 4) * .06, M = M4.chain(M4.T(0, .84, .12), M4.RY(g), M4.RX(Math.PI / 2 - .2)), F = teflon3(M, { baret: 1, lupas: .55, gagang: -.35 }); budiT({ t, face: EM(t, [[ls(1), 'curiga', { look: [0, .6] }]], 2), y: .0, arms: { L: ke([-.25, .82, .1], [.9, -.6, 0], 2.4), R: ke(F.ujung, [.9, -.7, 0], 2.6) } }); }
    else { budiT({ x: -.26, t, yaw: .2, face: bicara({ eyes: 'x', mouth: 'o', browUp: .8 }, t, T1.ra, T1.ke + .8), headTilt: Math.sin(t * 16) * .06, arms: { L: lok(.34, 1.3, .12, [1, -.2, 0]), R: lok(.34, 1.3, .12, [1, -.2, 0]) } }); orang({ P: RANI3, x: .42, z: -.45, yaw: -.3, t, face: EM(t, [[T1.ra - .2, 'datar', { look: [-.6, 0] }]], 3), arms: tgn }); piringT3(TL); dadar3(M4.chain(M4.T(TL[0], MJ3 + .028, TL[2]), M4.RY(.3)), .37, { sisa: .55, serpih: 1 }); } });
  tag(ctx, 'BARET SEMUA', win(t, T1.ba - .1, T1.ra - .1), '#ffd23a', 540, 1680, 128); tag(ctx, 'AKU KERACUNAN!', win(t, T1.ak - .05, ls(2) + .1), '#8fe05a', 540, 290, 106, -.03);
});

// ===== 2 Dia minum susu 3 gelas, terus rebahan, siap-siap pamitan. =====
const T2 = { mi: wt(2, 'minum'), su: wt(2, 'susu'), g3: wt(2, '3'), te: wt(2, 'terus'), re: wt(2, 'rebahan'), si: wt(2, 'siapsiap'), pa: wt(2, 'pamitan') };
const ATAS = (x, d, el = .82, az = 0) => lht(x, .8, NG.z + .08, d, az, el);
SH(ls(2), T2.te - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const G = [ls(2) + .05, T2.su - .05, T2.g3], n = nHit(t, G), u = t - G[Math.max(0, n - 1)], cam = potong(t, [[ls(2), lht(.02, .98, -.05, 2.8, -.3, .05), lht(.02, 1.0, -.05, 2.1, -.05, .04), { hentak: G }]], T2.te);
  draw3d(ctx, cam, () => { dapT(t); for (let i = 0; i < 3; i++) if (i !== n - 1) gelas3d(M4.T(-.4 + i * .17, MJ3, .3), { isi: i < n - 1 ? 0 : .95, col: '#ffffff' }); const mg = M4.chain(M4.T(.035, 1.0, .04), M4.RZ(.0), M4.RX(-1.15), M4.S(1.25)); gelas3d(mg, { isi: .9 * (1 - inv(.05, .42, u)), col: '#ffffff' }); budiT({ t, headPitch: -.22, face: { eyes: 'x', mouth: 'o', browAng: .3 }, bob: .012 * Math.sin(t * 24), arms: { R: ke([.12, .98, .08], [.9, -.6, 0], 2.4), L: lok(.2, .72, .3, [.9, -.4, 0]) } }); });
  hitungan(ctx, 'SUSU: ' + n, win(t, ls(2), T2.te), '#ffffff', 1 - inv(0, .22, u), { y: 285 });
});
SH(T2.te - .06, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const c2 = t > T2.si - .06, cam = potong(t, [[T2.te - .06, ATAS(-1.0, 3.8, .85, .15), ATAS(-1.06, 3.3, .9, .05), { hentak: [T2.re] }], [T2.si - .06, ATAS(-1.12, 3.0, .78, -.22), ATAS(-1.16, 2.6, .84, -.08), { hentak: [T2.pa] }]], ls(3));
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B' }); rebah3d({ t, tutup: 0, selimut: true, face: EM(t, [[ls(2), 'cemas', { look: [0, 0] }], [T2.si, { eyes: 'happy', mouth: 'wobble' }]], 4), armL: lok(.06, .72, .24, [.9, -.3, 0]), armR: lok(.06, .7, .26, [.9, -.3, 0]) }); const b = [NG.kakiX - .66, NG.lieY + .3, NG.z]; bunga3(V3.add(b, [-.05, .05, .03]), 1); if (c2) suratT3(M4.chain(M4.T(NG.kakiX - .25, NG.lieY + .34, NG.z + .12), M4.RX(-1.15), M4.RZ(.12)), .3 * backOut(inv(T2.si, T2.si + .2, t))); });
  tag(ctx, 'REBAHAN', win(t, T2.re - .1, T2.si - .08), '#ffffff', 540, 290, 140); tag(ctx, 'SIAP PAMITAN', win(t, T2.si, ls(3) + .1), '#ffb0c8', 540, 290, 120, .03);
});

// ===== 3 Sejam lewat. Dua jam lewat. Budi sehat, cuma mules kebanyakan susu. =====
const T3 = { du: wt(3, 'dua'), bu: wt(3, 'budi'), se: wt(3, 'sehat'), cu: wt(3, 'cuma'), mu: wt(3, 'mules'), ke: wt(3, 'kebanyakan') };
SH(ls(3), T3.bu - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const c2 = t > T3.du - .06, cam = potong(t, [[ls(3), ATAS(-1.08, 3.6, .9, .18), ATAS(-1.12, 3.2, .9, .08)], [T3.du - .06, ATAS(-1.26, 2.5, .84, -.18), ATAS(-1.3, 2.15, .88, -.06)]], T3.bu), kd = Math.sin(t * 5) > .2;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B' }); rebah3d({ t, tutup: 0, selimut: true, headYaw: c2 ? .15 : 0, face: c2 ? { eyes: kd ? 'half' : 'normal', mouth: 'flat', look: [Math.sin(t * 3) * .8, 0] } : { eyes: 'happy', mouth: 'wobble' }, armL: lok(.06, .72, .24, [.9, -.3, 0]), armR: lok(.06, .7, .26, [.9, -.3, 0]) }); bunga3([NG.kakiX - .71, NG.lieY + .35, NG.z + .03], 1); });
  scr(ctx, c => jamCepat(c, 540, 400, 1.15, c2 ? inv(T3.du, T3.bu, t) : inv(ls(3), T3.du, t), {})); tag(ctx, c2 ? '2 JAM' : '1 JAM', win(t, c2 ? T3.du : ls(3), c2 ? T3.bu : T3.du), '#ffffff', 540, 1580, 150);
});
SH(T3.bu - .06, ls(4), {}, (ctx, lt, t) => {
  const c2 = t > T3.cu - .06, cam = potong(t, [[T3.bu - .06, lht(-.1, 1.06, -.2, 2.7, .25, .03), lht(-.1, 1.1, -.2, 2.2, .08, .02), { hentak: [T3.se] }], [T3.cu - .06, lht(0, .96, -.1, 2.6, -.3, .04), lht(0, .84, -.1, 1.9, -.08, .04), { hentak: [T3.mu], goyang: deret(T3.mu, 5, .18), amp: .008 }]], ls(4)); let B;
  draw3d(ctx, cam, () => { dapur3d(t); if (!c2) budiT({ x: -.1, z: -.2, t, hop: [T3.se - .04], hopH: .12, kaget: false, keep: 1, face: EM(t, [[ls(3), 'curiga'], [T3.se - .1, 'bangga']], 5), arms: { L: lok(.36, 1.16, .16, [1, -.3, 0]), R: lok(.36, 1.16, .16, [1, -.3, 0]) } }); else { const g = Math.sin(t * 34) * .008; B = budiT({ x: g, z: -.1, t, face: EM(t, [[T3.cu - .1, 'sadar'], [T3.mu, 'meringis']], 6), legs: { L: [-.12, .2], R: [-.12, .2] }, arms: { L: lok(.26, .5, .24, [.9, -.3, 0]), R: lok(.26, .48, .24, [.9, -.3, 0]) } }); perutX3(B, inv(T3.mu - .05, T3.mu + .1, t), (c, w) => { c.save(); c.beginPath(); c.moveTo(60, 270); for (let i = 0; i <= 20; i++) c.lineTo(60 + i * 20, 262 + Math.sin(i * .8 + t * 11) * 16); c.lineTo(460, 380); c.lineTo(60, 380); c.closePath(); c.globalAlpha = .9; c.fillStyle = '#ffffff'; c.fill(); c.restore(); }, { s: 1.15 }); } });
  if (c2) sfxS(ctx, 'krucuk krucuk', 540, 1640, 92, win(t, T3.mu, ls(4)), '#ffd23a', -.04); tag(ctx, 'SEHAT!', win(t, T3.se - .08, T3.cu - .06), '#7cf0a0', 540, 290, 150); tag(ctx, 'CUMA MULES', win(t, T3.mu - .1, T3.ke + .1), '#ffd23a', 540, 290, 132, .03); tag(ctx, 'KEBANYAKAN SUSU', win(t, T3.ke + .12, ls(4) + .1), '#ffffff', 540, 290, 86);
});

// ===== 4 Ibu beli teflon baru. Mulus, kinclong, dilarang kena sendok besi. =====
const T4 = { te: wt(4, 'teflon'), ba: wt(4, 'baru'), mu: wt(4, 'mulus'), ki: wt(4, 'kinclong'), di: wt(4, 'dilarang'), se: wt(4, 'sendok'), be: wt(4, 'besi') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const c2 = t > T4.mu - .06 && t < T4.di - .06, c3 = t >= T4.di - .06, cam = potong(t, [[ls(4), lht(.16, 1.02, -.1, 3.0, .3, .03), lht(.17, 1.04, -.1, 2.55, .08, .02), { hentak: [T4.ba] }], [T4.mu - .06, lht(.4, 1.1, .1, 1.4, -.35, .04), lht(.4, 1.1, .1, 1.12, -.1, .02), { hentak: [T4.ki] }], [T4.di - .06, lht(0, 1.0, .0, 2.6, .2, .05), lht(.02, .98, .0, 2.1, .05, .05), { hentak: [T4.se] }]], ls(5));
  draw3d(ctx, cam, () => { dapT(t); const P = c3 ? [-.12, MJ3, .22] : [.4, 1.1 + .015 * Math.sin(t * 5), .06], M = c3 ? M4.T(P) : M4.chain(M4.T(P), M4.RX(Math.PI / 2 - .12), M4.RZ(0)), F = teflon3(M, { col: TFN.baru, key: 'b', kilap: c2 ? inv(T4.mu, T4.di, t) * 1.6 % 1.001 : null, gagang: c3 ? 2.7 : -Math.PI / 2 + .5 });
    if (!c3) orang({ P: IBU3, x: -.06, z: -.36, yaw: .1, t, face: EM(t, [[ls(4), 'bangga'], [T4.mu, 'takjub', { look: [.7, 0] }]], 7), arms: { R: ke(F.ujung, [.9, -.6, 0], 2.6), L: lok(.2, .74, .28, [.9, -.4, 0]) } });
    else { const u = easeOut(inv(T4.di, T4.se - .05, t)), g = Math.sin(t * 22) * .012 * inv(T4.se, T4.be, t), b = V3.lerp([.6, 1.1, .3], [.12, MJ3 + .2, .26], u); sutil3([b[0] + .3 + g, b[1] + .24, b[2] + .06], [b[0] + g, b[1], b[2]], { yaw: .5 }); orang({ P: IBU3, x: -.2, z: -.4, yaw: .15, t, face: EM(t, [[T4.di - .2, 'sombong', { look: [.6, .3] }], [T4.se - .1, { eyes: 'wide', mouth: 'teeth', browAng: .6 }, { look: [.6, .4] }]], 8), arms: { R: ke([.02, MJ3 + .27, .2], [.8, -.7, 0], 2.4), L: lok(.24, .74, .28, [.9, -.4, 0]) } }); } });
  if (c2) scr(ctx, c => { const a = G3.project([.4, 1.1, .1]); for (let i = 0; i < 6; i++) star5(c, a[0] + Math.cos(i * 1.05 + .4) * 330, a[1] + Math.sin(i * 1.05 + .4) * 330, 46 * Math.max(0, Math.sin(t * 6 + i * 1.7)), t + i, '#fff6b0'); }); if (c3) { const a = G3.project([.14, MJ3 + .3, .3]); silangS(ctx, a[0] + 60, a[1] - 60, 100, win(t, T4.se, ls(5) + .1)); }
  tag(ctx, 'TEFLON BARU', win(t, T4.te - .05, T4.mu - .08), '#ff8a7a', 540, 290, 124); tag(ctx, 'MULUS, KINCLONG', win(t, T4.mu, T4.di - .08), '#fff6b0', 540, 290, 102, .03); tag(ctx, 'JANGAN SENDOK BESI!', win(t, T4.di, ls(5) + .1), '#ffffff', 540, 290, 88);
});

// ===== 5 Terus dipanasin kosongan, api paling besar, ditinggal ngangkat jemuran. =====
const T5 = { di: wt(5, 'dipanasin'), ko: wt(5, 'kosongan'), ap: wt(5, 'api'), be: wt(5, 'besar'), dt: wt(5, 'ditinggal'), ng: wt(5, 'ngangkat'), je: wt(5, 'jemuran') };
SH(ls(5), T5.dt - .06, {}, (ctx, lt, t) => {
  const cp = inv(T5.ap - .06, T5.be, t), api = .8 + .75 * cp, cam = potong(t, [[ls(5), lht(KX, WY + .16, KZ, 2.0, -.35, .34), lht(KX, WY + .08, KZ, 1.6, -.12, .42), { hentak: [T5.ko] }], [T5.ap - .06, lht(KX + .06, WY - .03, KZ + .1, 1.3, .3, .06), lht(KX + .06, WY - .02, KZ + .1, 1.05, .12, .04), { hentak: [T5.be], goyang: deret(T5.be, 3, .14), amp: .006 }]], T5.dt); let K;
  draw3d(ctx, cam, () => { dapT(t); K = komporT3(KX, KZ, api, t, { putar: .4 + .6 * cp }); teflon3(M4.T(KX, WY, KZ), { col: TFN.baru, key: 'b', gagang: .55, panas: .12 * cp }); orang({ P: IBU3, x: KX - .12, z: -.44, t, face: EM(t, [[ls(5), 'lega', { look: [.2, .7] }]], 9), arms: { R: t > T5.ap - .06 ? ke(K.kenop, [.9, -.3, .5], 2.8) : lok(.28, .8, .3, [.9, -.4, 0]), L: tgn.L } }); });
  tag(ctx, 'KOSONG', win(t, T5.di, T5.ap - .08), '#ffffff', 540, 1650, 150); tag(ctx, 'API PALING BESAR', win(t, T5.ap, T5.dt - .06), '#ffb04a', 540, 1650, 104, .03);
});
SH(T5.dt - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const am = inv(T5.ng, T5.je + .2, t), cam = potong(t, [[T5.dt - .06, lht(.1, 1.0, -.1, 3.8, -.25, .04), lht(.05, 1.04, -.1, 3.2, -.05, .04), { hentak: [T5.je] }]], ls(6));
  draw3d(ctx, cam, () => { kebun3d(t, { matahari: [1.3, 2.5], bunga: 1 }); jemurT3(t, am > .5 ? 2 : 3); const p = [lerp(.62, .5, easeInOut(am)), lerp(1.5, .92, easeInOut(am)), lerp(-.3, .1, am)]; if (am > .5) kaosT3(M4.chain(M4.T(p[0], p[1] - .06, p[2] + .1), M4.RZ(.2)), .44, { col: '#ff9ac0', id: 'j2' }); orang({ P: IBU3, x: .3, z: -.05, yaw: .15, t, face: EM(t, [[T5.dt - .1, 'lega', { look: [.4, -.4] }]], 10), arms: { R: ke(p, [.9, -.3, 0], 2.6), L: am > .5 ? ke([p[0] - .3, p[1] - .04, p[2]], [.9, -.5, 0], 2.4) : lok(.2, .66, .24, [.9, -.4, 0]) } }); });
  scr(ctx, c => nadaLagu(c, 250, 700, 1.3, t, 3)); tag(ctx, 'DITINGGAL...', win(t, T5.dt, ls(6) + .1), '#ffffff', 540, 290, 126);
});

// ===== 6 Rani lari matiin kompornya. "Nah, yang ini baru bahaya!" =====
const T6 = { la: wt(6, 'lari'), ma: wt(6, 'matiin'), ko: wt(6, 'kompornya'), na: wt(6, 'nah'), in: wt(6, 'ini'), ba: wt(6, 'baru'), bh: wt(6, 'bahaya') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const u = easeOut(inv(ls(6), T6.ma + .05, t)), of = easeInOut(inv(T6.ma + .1, T6.ko + .1, t)), api = 1.55 * (1 - of), pn = 1 - .35 * inv(T6.ko, ls(7), t), cam = potong(t, [[ls(6), lht(.05, .92, -.1, 3.6, .25, .08), lht(.12, .9, 0, 2.7, .05, .1)], [T6.ma - .06, lht(KX + .16, MJ3 + .1, KZ + .1, 1.5, -.3, .14), lht(KX + .16, MJ3 + .08, KZ + .1, 1.2, -.12, .1), { hentak: [T6.ko] }], [T6.na - .06, lht(.02, 1.04, -.15, 2.6, .25, .04), lht(.04, 1.04, -.15, 2.2, .08, .04), { hentak: [T6.in] }], [T6.ba - .06, lht(.06, 1.0, -.05, 2.9, -.28, .16), lht(.06, .94, .0, 2.45, -.1, .2), { hentak: [T6.bh] }]], ls(7)); let K;
  draw3d(ctx, cam, () => { dapT(t); K = komporT3(KX, KZ, api, t, { putar: 1 - of }); teflon3(M4.T(KX, WY, KZ), { col: TFN.baru, key: 'b', gagang: .55, panas: pn, lupas: .6 }); const x = lerp(-1.4, -.14, u), c3 = t > T6.na - .06; orang({ P: RANI3, x, z: -.42, yaw: lerp(1.2, .1, u), t, walk: { dist: x * 1.6, w: 1 - inv(.85, 1, u) }, face: c3 ? bicara(EM(t, [[T6.na - .1, { eyes: 'wide', mouth: 'o', browAng: .5 }, { look: [.2, .2] }]], 12), t, T6.na, ls(7) - .2) : EM(t, [[ls(6), 'ngeden', { look: [.6, .4] }]], 11), arms: { R: c3 ? ke([KX - .02, WY + .3, KZ - .06], [.9, -.6, 0], 2.4) : t > T6.la + .15 ? ke(K.kenop, [.9, -.3, .5], 2.8) : lok(.3, .9, .3, [.9, -.5, 0]), L: lok(.22, .76, .28, [.9, -.4, 0]) } }); });
  asapS(ctx, [KX, WY + .08, KZ], t, .8 * pn, { a: .42 }); if (t < T6.la + .4) { scr(ctx, c => { for (let i = 0; i < 6; i++) { const y = 700 + i * 130; line(c, 20, y, 180 + (i % 3) * 90, y, 10, 'rgba(255,255,255,.6)'); } }); }
  tag(ctx, 'MATIIN!', win(t, T6.ma - .05, T6.na - .08), '#ffffff', 540, 290, 150); tag(ctx, 'YANG INI', win(t, T6.in - .1, T6.ba - .06), '#ffb04a', 540, 290, 140); tag(ctx, 'BARU BAHAYA!', win(t, T6.ba, ls(7) + .1), '#ff5a4a', 540, 1620, 124, .04);
});

// ===== 7 Jadi begini. Serpihan teflon yang ketelan itu cuma numpang lewat. Perut kita nggak bisa nyerna, jadi keluar lagi. =====
const T7 = { se: wt(7, 'serpihan'), ke: wt(7, 'ketelan'), nu: wt(7, 'numpang'), le: wt(7, 'lewat'), pe: wt(7, 'perut'), ng: wt(7, 'nggak'), ny: wt(7, 'nyerna'), kl: wt(7, 'keluar'), la: wt(7, 'lagi') };
SH(ls(7), T7.pe - .06, { tr: 'match', zoomOut: { x: 540, y: 900 } }, (ctx, lt, t) => {
  const c2 = t > T7.ke - .02, u = inv(T7.ke - .1, T7.pe + .3, t), fk = TFS(clamp(u * .9)), cam = potong(t, [[ls(7), lht(.02, 1.04, 0, 2.2, -.3, .03), lht(.03, 1.04, 0, 1.85, -.05, .02), { e: easeInOut, hentak: [T7.se] }], [T7.ke - .02, lht(0, 1.35, 0, 3.7, .2, .05), lht(0, .95, .1, 3.2, .02, .08), { hentak: [T7.nu, T7.le] }]], T7.pe);
  draw3d(ctx, cam, () => { if (!c2) { latar3d('#ffb45a', '#fff0cc'); serpihan3([0, 1.02 + .02 * Math.abs(Math.sin(t * 6)), 0], .62, EM(t, [[ls(7), 'netral', { look: [0, 0] }], [T7.se, 'bangga']], 13), t, { koper: 1, lambai: t > T7.se }); } else { latar3d('#ff9db8', '#ffe6ec'); perosotan3(t); for (let i = 0; i < 4; i++) { const q = u * 1.15 - i * .13; if (q <= 0 || q >= 1) continue; serpihan3(TFS(q), .3, i % 2 ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'wide', mouth: 'grin' }, t, { id: i + 1, koper: 1, rot: Math.sin(t * 7 + i) * .16 }); } } });
  tag(ctx, 'SERPIHAN TEFLON', win(t, T7.se, T7.ke - .04), '#ffffff', 540, 290, 102); tag(ctx, 'NUMPANG LEWAT', win(t, T7.nu - .08, T7.pe - .06), '#ffffff', 540, 290, 98, .03);
});
SH(T7.pe - .06, ls(8), {}, (ctx, lt, t) => {
  const c2 = t > T7.kl - .4, cam = potong(t, [[T7.pe - .06, lht(0, 1.04, 0, 2.7, .2, .02), lht(0, 1.04, 0, 2.3, .02, .02), { hentak: [T7.ng, T7.ny] }], [T7.kl - .4, lht(-.02, .78, 0, 3.3, -.3, .04), lht(.0, .74, 0, 2.8, -.08, .04), { hentak: [T7.kl] }]], ls(8)), u = easeInOut(inv(T7.kl - .4, ls(8) - .1, t));
  draw3d(ctx, cam, () => { if (!c2) { latar3d('#ff9db8', '#ffe6ec'); lambungF3([0, 1.02, 0], 1.12, t, EM(t, [[T7.pe - .1, 'ngeden', { look: [0, .8] }], [T7.ny, { eyes: 'squint', mouth: 'wobble', sweat: 1 }, { look: [0, .8] }]], 14), { remas: 1 }); } else { latar3d('#ff9db8', '#ffe6ec'); pintuKeluar3(.12, -.35, t, easeOut(inv(T7.kl - .4, T7.kl, t))); for (let i = 0; i < 3; i++) { const q = clamp(u * 1.4 - i * .2); serpihan3([lerp(-.75, .16, q), .5 + .02 * Math.abs(Math.sin(t * 9 + i)), lerp(.35, -.2, q) + (i - 1) * .08], .5 * (1 - .15 * q), { eyes: 'happy', mouth: 'grin' }, t, { id: i + 1, jalan: 1, koper: 1, lambai: 1 }); } } });
  tag(ctx, 'NGGAK BISA DICERNA', win(t, T7.ng - .05, T7.kl - .42), '#ffffff', 540, 290, 92); tag(ctx, 'KELUAR LAGI', win(t, T7.kl - .08, ls(8) + .1), '#7cf0a0', 540, 290, 134, .03);
});

// ===== 8 Tapi kalau wajannya kosong dan kepanasan, lapisannya rusak, ngeluarin gas yang nggak kelihatan. Kehirup, badan bisa meriang kayak flu. =====
const T8 = { wa: wt(8, 'wajannya'), ko: wt(8, 'kosong'), ke: wt(8, 'kepanasan'), la: wt(8, 'lapisannya'), ru: wt(8, 'rusak'), ng: wt(8, 'ngeluarin'), ga: wt(8, 'gas'), ns: wt(8, 'nggak'), kl: wt(8, 'kelihatan'), kh: wt(8, 'kehirup'), ba: wt(8, 'badan'), me: wt(8, 'meriang'), fl: wt(8, 'flu') };
SH(ls(8), T8.ba - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const pn = inv(T8.ko, T8.la, t), rs = inv(T8.la, T8.ru + .15, t), gs = inv(T8.ng - .1, T8.ga + .1, t), c4 = t > T8.kh - .4, cam = potong(t, [[ls(8), lht(KX, WY + .12, KZ, 2.1, .35, .24), lht(KX, WY + .08, KZ, 1.55, .12, .28), { hentak: [T8.ke] }], [T8.la - .06, lht(KX, WY + .04, KZ, 1.05, -.3, .78), lht(KX, WY + .03, KZ, .78, -.1, .84), { hentak: [T8.ru] }], [T8.ng - .06, lht(KX, WY + .42, KZ, 2.6, .25, .06), lht(KX, WY + .46, KZ, 2.2, .06, .04), { hentak: [T8.ga] }], [T8.kh - .4, lht(0, 1.08, -.1, 2.5, -.25, .03), lht(-.02, 1.1, -.1, 2.0, -.06, .02), { hentak: [T8.kh] }]], T8.ba);
  draw3d(ctx, cam, () => { dapT(t); komporT3(KX, KZ, 1.55, t); teflon3(M4.T(KX, WY, KZ), { col: TFN.baru, key: 'b', gagang: .55, panas: pn, lupas: rs }); if (c4) orang({ P: IBU3, x: -.12, z: -.42, yaw: .2, t, headPitch: t > T8.kh - .1 && t < T8.kh + .35 ? -.14 : .04, face: EM(t, [[T8.kh - .5, 'lega', { look: [.3, .2] }], [T8.kh + .1, { eyes: 'half', mouth: 'wobble', sweat: 1 }, { look: [.3, .2] }]], 15), arms: tgn }); });
  if (gs > 0) gasS(ctx, [KX - (c4 ? .12 : 0), WY + .08, KZ], t, gs * (c4 ? .9 : 1), { n: 5, naik: c4 ? .62 : .95, s: c4 ? 1.0 : 1.55, lebar: c4 ? 1.6 : 1.1 }); termoS2(ctx, 890, 760, 1.05, win(t, T8.ko - .1, T8.la - .08), .25 + .75 * pn);
  tag(ctx, 'KOSONG + KEPANASAN', win(t, T8.ko - .05, T8.la - .08), '#ffb04a', 540, 290, 90); tag(ctx, 'LAPISANNYA RUSAK', win(t, T8.la, T8.ng - .08), '#ff7a5a', 540, 290, 98, .03); tag(ctx, 'GAS...', win(t, T8.ga - .1, T8.ns - .04), '#d5e8ff', 540, 290, 150); tag(ctx, 'NGGAK KELIHATAN', win(t, T8.ns, T8.kh - .42), '#d5e8ff', 540, 290, 90, .03); tag(ctx, 'KEHIRUP', win(t, T8.kh - .06, T8.ba), '#ffffff', 540, 290, 140);
});
SH(T8.ba - .06, ls(9), { tr: 'dissolve' }, (ctx, lt, t) => {
  const g = Math.sin(t * 40) * .01, cam = potong(t, [[T8.ba - .06, ATAS(-1.05, 3.4, .86, .18), ATAS(-1.16, 2.6, .88, .04), { hentak: [T8.me], goyang: deret(T8.me, 6, .15), amp: .005 }]], ls(9));
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R' }); rebah3d({ P: IBU3, who: 'R', t, tutup: .12, headTilt: g * 5, face: { eyes: 'squint', mouth: 'teeth', browAng: .3, sweat: 1 } }); });
  termoS(ctx, 870, 620, .95, win(t, T8.ba, ls(9) + .1), .8, null, '#ff5a4a'); tag(ctx, 'MERIANG KAYAK FLU', win(t, T8.me - .1, ls(9) + .1), '#9fd8ff', 540, 290, 96);
});

// ===== 9 Kayak setrika. Baret sedikit nggak masalah, ditinggal nyala baru masalah. =====
const T9 = { st: wt(9, 'setrika'), ba: wt(9, 'baret'), ng: wt(9, 'nggak'), ma: wt(9, 'masalah'), di: wt(9, 'ditinggal'), ny: wt(9, 'nyala'), br: wt(9, 'baru'), m2: wt(9, 'masalah', 0, 1) };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const c2 = t > T9.di - .06, gs = inv(T9.ny - .2, T9.m2 + .2, t), cam = potong(t, [[ls(9), lht(0, 1.0, .0, 2.8, -.35, .12), lht(0, .94, .05, 2.3, -.12, .12), { hentak: [T9.st] }], [T9.ba - .06, lht(-.02, MJ3 + .12, .24, 1.3, .3, .1), lht(-.06, MJ3 + .1, .24, .96, .1, .08), { hentak: [T9.ma] }], [T9.di - .06, lht(0, MJ3 + .16, .2, 2.0, -.3, .36), lht(0, MJ3 + .14, .2, 1.55, -.08, .4), { hentak: [T9.m2] }]], ls(10));
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, sofa: false, colok: false, karpet: false }); meja3d(0, { w: 1.4 }); G3.add({ mesh: G3.mesh.rbox(1.24, .02, .5, .009), M: M4.T(0, MJ3 + .01, .2), col: '#9fd8c8', line: .007 }); kaosT3(M4.chain(M4.T(-.0, MJ3 + .026, .2), M4.RX(-Math.PI / 2), M4.RZ(Math.PI / 2 * 0)), .62, { id: 's', col: '#ffd23a', gosong: c2 ? gs : 0 }); const gx = c2 ? 0 : Math.sin(t * 4.2) * .1 * (t < T9.ba ? 1 : .4), S0 = [.01 + gx, MJ3 + (c2 ? .032 : .034), .235]; setrika3(M4.chain(M4.T(S0), M4.RY(-.06), M4.S(1.12)), { t, nyala: 1, baret: 1, f: c2 ? EM(t, [[T9.di - .1, 'curiga'], [T9.ny, { eyes: 'x', mouth: 'teeth', sweat: 1 }]], 16) : EM(t, [[ls(9), 'lega'], [T9.ma, 'bangga']], 17) }); if (t < T9.ba) orang({ P: IBU3, x: .02, z: -.44, t, face: EXPR.lega, arms: { R: ke([S0[0] - .02, MJ3 + .32, S0[2]], [.9, -.5, .2], 2.6), L: tgn.L } }); else if (!c2) { } });
  if (c2) asapS(ctx, [.02, MJ3 + .1, .24], t, gs, { a: .6, col: '110,100,100', s: 1.1 }); if (!c2 && t > T9.ba) centangS(ctx, 860, 640, 110, win(t, T9.ng, T9.di - .06)); if (c2) silangS(ctx, 860, 620, 120, win(t, T9.m2 - .1, ls(10) + .1));
  tag(ctx, 'KAYAK SETRIKA', win(t, T9.st - .1, T9.ba - .08), '#ffffff', 540, 290, 116); tag(ctx, 'BARET DIKIT: AMAN', win(t, T9.ba, T9.di - .08), '#7cf0a0', 540, 290, 92); tag(ctx, 'DITINGGAL NYALA!', win(t, T9.di, ls(10) + .1), '#ff5a4a', 540, 290, 100, .03);
});

// ===== 10 Jadi jangan dipanasin kosong. Dan kalau lapisannya udah ngelupas banyak, ganti aja. =====
const TA = { ja: wt(10, 'jangan'), di: wt(10, 'dipanasin'), ko: wt(10, 'kosong'), da: wt(10, 'dan'), ng: wt(10, 'ngelupas'), ba: wt(10, 'banyak'), ga: wt(10, 'ganti') };
SH(ls(10), ls(11), {}, (ctx, lt, t) => {
  const c2 = t > TA.da - .06 && t < TA.ga - .1, c3 = t >= TA.ga - .1, cam = potong(t, [[ls(10), lht(KX - .1, .98, 0, 2.7, .25, .08), lht(KX - .1, .92, 0, 2.2, .08, .1), { hentak: [TA.ko] }], [TA.da - .06, lht(.02, 1.0, .1, 1.7, -.3, .04), lht(.02, 1.0, .1, 1.2, -.08, .03), { hentak: [TA.ng] }], [TA.ga - .1, lht(.06, .82, 0, 3.4, .25, .08), lht(.06, .82, 0, 2.9, .08, .08), { goyang: [TA.ga + .36], amp: .014 }]], ls(11));
  draw3d(ctx, cam, () => { if (c3) dapur3d(t); else dapT(t); if (!c2 && !c3) { const K = komporT3(KX, KZ, .9 * (1 - inv(TA.ko, TA.ko + .2, t)), t, { putar: 1 - inv(TA.ko, TA.ko + .2, t) }); teflon3(M4.T(KX, WY, KZ), { col: TFN.baru, key: 'b', gagang: .55, panas: .2 }); orang({ P: RANI3, x: -.12, z: -.42, yaw: .15, t, headYaw: t < TA.ko ? Math.sin(t * 9) * .2 : 0, face: bicara(EM(t, [[ls(10), 'curiga', { look: [.2, .3] }]], 18), t, ls(10), TA.da - .2), arms: { R: t > TA.di ? ke(K.kenop, [.9, -.3, .5], 2.8) : lok(.3, .98, .3, [.9, -.5, 0]), L: tgn.L } }); }
    else if (c2) { const F = teflon3(M4.chain(M4.T(.0, 1.0, .1), M4.RY(Math.sin(t * 3) * .07), M4.RX(Math.PI / 2)), { baret: 1, lupas: 1, gagang: -.35 }); orang({ P: RANI3, x: 0, z: -.38, t, face: EXPR.cemas, arms: { R: ke(F.ujung, [.9, -.7, 0], 2.6), L: ke([-.24, .94, .06], [.9, -.6, 0], 2.4) } }); }
    else { const u = easeInOut(inv(TA.ga - .1, TA.ga + .34, t)); tong3d(.42, 0, .05, easeOut(inv(TA.ga - .2, TA.ga, t))); const p = [lerp(.0, .42, u), .66 + Math.sin(u * Math.PI) * .3 - u * .24, lerp(.24, .05, u)]; if (u < .97) teflon3(M4.chain(M4.T(p), M4.RZ(-u * 2.2), M4.RX(1.0)), { baret: 1, lupas: 1, gagang: 1.2 }); orang({ P: RANI3, x: -.24, z: -.2, yaw: .3, t, face: EM(t, [[TA.ga - .2, 'ngeden', { look: [.6, .3] }], [TA.ga + .4, 'bangga']], 19), arms: { R: u < .5 ? ke(V3.add(p, [-.06, .1, 0]), [.8, -.6, 0], 2.4) : lok(.36, .8, .3, [.9, -.4, 0]), L: lok(.24, .7, .28, [.9, -.4, 0]) } }); } });
  if (!c2 && !c3) silangS(ctx, 860, 900, 100, win(t, TA.ko - .05, TA.da - .06)); tag(ctx, 'JANGAN DIPANASIN KOSONG', win(t, TA.ja, TA.da - .08), '#ffffff', 540, 290, 72); tag(ctx, 'NGELUPAS BANYAK?', win(t, TA.ng - .1, TA.ga - .12), '#ffd23a', 540, 290, 98); tag(ctx, 'GANTI!', win(t, TA.ga, ls(11) + .1), '#7cf0a0', 540, 290, 156, .03);
});

// ===== 11 Budi lega, masak lagi. Ngebaliknya pakai sendok besi. Jadi, -> loop =====
const TB = { le: wt(11, 'lega'), ma: wt(11, 'masak'), ng: wt(11, 'ngebaliknya'), se: wt(11, 'sendok'), be: wt(11, 'besi'), ja: wt(11, 'jadi') };
SH(ls(11), TB.ja - .05, {}, (ctx, lt, t) => {
  const c2 = t > TB.ng - .06, k = Math.sin(t * 13), cam = potong(t, [[ls(11), lht(.05, 1.02, -.05, 2.8, -.28, .06), lht(.05, 1.0, -.05, 2.3, -.08, .07), { hentak: [TB.le] }], [TB.ng - .06, lht(KX, WY + .12, KZ, 1.9, .3, .42), lht(KX, WY + .06, KZ, 1.25, .1, .5), { hentak: [TB.se], goyang: deret(TB.se, 4, .16), amp: .006 }]], TB.ja), b = [KX - .02 + (c2 ? k * .07 : k * .03), WY + .05, KZ + .04];
  draw3d(ctx, cam, () => { dapT(t); komporT3(KX, KZ, .8, t); teflon3(M4.T(KX, WY, KZ), { col: TFN.baru, key: 'l', gagang: 2.75, baret: c2 ? inv(TB.ng, TB.ja, t) : 0, lupas: c2 ? .5 * inv(TB.se, TB.ja, t) : 0 }); dadar3(M4.chain(M4.T(KX - .03, WY + .026, KZ), M4.RY(k * .08)), .27, { serpih: c2 ? inv(TB.se - .1, TB.ja, t) : 0, key: 'w' }); const a = [b[0] + .26, b[1] + .3, b[2] - .1]; sutil3(a, b, { yaw: .2 + k * .2 }); budiT({ x: .12, t, z: -.42, face: EM(t, [[ls(11), 'lega'], [TB.ma, 'bangga'], [TB.ng, 'lega', { look: [.1, .8] }]], 20), arms: { R: ke(a, [.9, -.5, 0], 2.4), L: lok(.24, .76, .3, [.9, -.4, 0]) } }); });
  asapS(ctx, [KX, WY + .06, KZ], t, .4, { a: .35 }); if (c2) sfxS(ctx, 'kreeek', 850, 900, 104, win(t, TB.se - .05, TB.ja), '#ffffff', -.12); tag(ctx, 'MASAK LAGI~', win(t, TB.ma - .1, TB.ng - .08), '#7cf0a0', 540, 290, 124); tag(ctx, 'PAKAI SENDOK BESI', win(t, TB.ng, TB.ja), '#ff7a5a', 540, 1640, 92, .03);
});
SH(TB.ja - .05, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

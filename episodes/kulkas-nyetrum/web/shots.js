// ---------- Mitos Rumahan: "Kulkas nyetrum dikit, wajar?" (3D, ~64 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-68 "sandal wajib serumah": kulkas nyetrum -> solusinya sandal jepit gantian -> lantai habis dipel, sandal ikut basah -> JEDER, es krim nyangkut di plafon.
// Jawaban: listrik bocor ke badan kulkas dan nyari jalan ke tanah lewat badan kita; sandal cuma ember di bawah atap bocor; yang bener: cabut, panggil tukang, kasih kabel sendiri ke tanah. Loop: kabelnya copot kesenggol sapu.
const HND = [-.47, .62, -.47], BX = .05, BZ = -.2, PLF = 3.0;
const kulkasN = (t, o = {}) => { kabel3([-.12, 1.12, -1.17 + (o.cabut || 0)], [-.4, .75, -1.2], .16, .012, '#39415f'); if (o.colok !== false) colok3(-.12, 1.12, DP.wall, o.cabut || 0); return kulkas3d(Object.assign({ t, mood: 'happy', look: .4 }, o)); };
const dapurN = (t, o) => { dapur3d(t); return kulkasN(t, o); };
// tokoh yang rambutnya bisa berdiri (hanya untuk Budi)
const budiS = (o, k, g = 1) => { const B = orang(Object.assign({}, o, k > .02 ? { hat: null } : {})); rambutSetrum(B.HM, k, o.t, { getar: g }); return B; };
const kakiSandal = (x, z, yaw = 0, o = {}) => sepasang3(x + Math.sin(yaw) * .035, 0, z + Math.cos(yaw) * .035, yaw, Object.assign({ jarak: .092 }, o));

// ===== 0 HOOK: Budi cuma megang kulkas, rambutnya langsung berdiri semua. =====
const T0 = { me: wt(0, 'megang'), ku: wt(0, 'kulkas'), ra: wt(0, 'rambutnya'), be: wt(0, 'berdiri'), se: wt(0, 'semua') };
const ZAP = .38;
function hookScene(ctx, lt) {
  const te = lt + 80, za = inv(ZAP, ZAP + .1, lt) * (1 - inv(1.5, 1.8, lt)), rb = .42 * inv(ZAP, ZAP + .16, lt) + .58 * inv(T0.be - .1, T0.be + .1, lt);
  const cam = potong(lt, [[-9, lht(-.3, .98, -.35, 3.1, .3, .05), lht(-.22, 1.0, -.32, 2.55, .14, .05), { goyang: [ZAP], amp: .022 }], [T0.ku - .12, lht(HND[0], HND[1] + .02, HND[2], 1.25, .5, .16), lht(HND[0] + .02, HND[1], HND[2], .98, .34, .12)], [T0.ra - .08, lht(BX, 1.24, BZ, 2.0, .1, .02), lht(BX, 1.3, BZ, 1.72, -.06, .0), { hentak: [T0.be], goyang: [T0.be], amp: .012 }]], ls(1));
  const k = easeInOut(inv(-.7, ZAP - .02, lt)), H = V3.lerp([-.12, .84, -.1], HND, k), gt = za * Math.sin(lt * 90) * .012; let B;
  draw3d(ctx, cam, () => {
    dapurN(te, { shake: za, mood: lt > ZAP ? 'kaget' : 'happy' });
    B = budiS({ x: BX + gt, z: BZ, yaw: lt > T0.ra - .08 ? -.12 : -.42, t: te, tt: lt, face: EM(lt, [[-3, 'netral', { look: [-.7, .3] }], [ZAP, { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .3 }, { look: [-.4, 0] }], [T0.ra, 'sadar', { look: [0, -.4] }], [T0.be - .22, 'kaget', { look: [0, -.8] }]], 1), arms: { L: lt > T0.ra - .08 ? lok(.34, .86, .16, [.9, -.4, 0]) : ke(H, [.5, -1, .3], 2.2), R: lt > ZAP ? lok(.36, .82, .14, [.9, -.4, 0]) : [.3, -.12] } }, rb, 1);
    percik3(H, za, te, { r: .19 });
  });
  if (za > 0 && lt < T0.ra) sfxS(ctx, 'BZZT!', 640, 640, 130, win(lt, ZAP, T0.ku - .12), '#ffe45a', .1);
  if (lt > T0.ra) asapKepala(ctx, B.head, te, .7);
  tag(ctx, 'CUMA MEGANG', win(lt, .05, T0.ku - .05), '#ffffff', 540, 290, 118); tag(ctx, 'BERDIRI SEMUA!', win(lt, T0.be - .08, ls(1) + .2), '#ffe45a', 540, 290, 116, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Ibu: "Nyetrum dikit doang. Dari dulu juga gitu." =====
const T1 = { ny: wt(1, 'nyetrum'), di: wt(1, 'dikit'), da: wt(1, 'dari'), du: wt(1, 'dulu'), gi: wt(1, 'gitu') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const c2 = t > T1.da - .08, za = c2 ? inv(T1.du, T1.du + .12, t) : 0, cam = potong(t, [[ls(1), lht(.3, 1.02, -.2, 2.9, .3, .03), lht(.26, 1.04, -.2, 2.45, .1, .03), { hentak: [T1.di] }], [T1.da - .08, lht(-.22, 1.06, -.3, 2.6, .36, .04), lht(-.16, 1.08, -.3, 2.05, .18, .03), { goyang: deret(T1.du, 5, .17), amp: .007 }]], ls(2)); let B;
  draw3d(ctx, cam, () => {
    if (!c2) { dapurN(t, { mood: 'calm' }); B = budiS({ x: -.02, z: -.3, yaw: .3, t, face: EM(t, [[ls(1), 'cemas', { look: [.8, 0] }], [T1.di, 'curiga', { look: [.8, 0] }]], 2), arms: { L: lok(.2, .6, .2, [.9, -.4, 0]), R: lok(.2, .6, .2, [.9, -.4, 0]) } }, 1, .3);
      orang({ P: IBU3, x: .62, z: -.2, yaw: -.35, t, face: bicara(EM(t, [[ls(1), 'datar', { look: [-.6, 0] }], [T1.ny, 'lega']], 3), t, T1.ny, T1.da - .1), arms: { L: lok(.3, 1.0 + .03 * Math.sin(t * 11), .24, [.9, -.6, 0]), R: lok(.17, .55, .2, [.9, -.4, 0]) } }); }
    else { dapurN(t, { mood: 'calm', shake: za }); const g = za * Math.sin(t * 90) * .011, H = V3.lerp([-.2, .84, -.1], HND, easeInOut(inv(T1.da - .1, T1.du, t))); orang({ P: IBU3, x: BX + g, z: BZ, yaw: -.3, t, headTilt: g * 5, face: za > .5 ? bicara({ eyes: 'happy', mouth: 'teeth' }, t, T1.du, ls(2)) : bicara(EXPR.lega, t, T1.da, T1.du), arms: { L: ke(H, [.5, -1, .3], 2.2), R: lok(.17, .55, .2, [.9, -.4, 0]) } }); percik3(H, za, t, { r: .15 }); }
  });
  if (!c2) asapKepala(ctx, B.head, t, .6); else sfxS(ctx, 'bzzt bzzt', 330, 760, 84, win(t, T1.du, ls(2)), '#ffe45a', .06);
  tag(ctx, 'NYETRUM DIKIT DOANG', win(t, T1.ny, T1.da - .06), '#ff9ac0', 540, 290, 86); tag(ctx, 'DARI DULU GITU', win(t, T1.da, ls(2) + .1), '#ff9ac0', 540, 290, 112, .03);
});

// ===== 2 Solusinya gampang. Di depan kulkas, ditaruh sandal jepit. =====
const T2 = { so: wt(2, 'solusinya'), ga: wt(2, 'gampang'), di: wt(2, 'di'), dt: wt(2, 'ditaruh'), sa: wt(2, 'sandal'), je: wt(2, 'jepit') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const jt = easeIn(inv(T2.dt, T2.sa - .1, t)), cam = potong(t, [[ls(2), lht(.05, 1.12, -.1, 2.35, -.25, .03), lht(.05, 1.12, -.1, 2.05, -.05, .02), { hentak: [T2.ga] }], [T2.di - .08, lht(-.3, .42, -.1, 2.3, .42, .3), lht(-.24, .22, .02, 1.5, .2, .42), { e: geserDi(T2.di, ls(3), T2.dt - .2, T2.sa + .1), goyang: [T2.sa - .1], amp: .012 }]], ls(3));
  draw3d(ctx, cam, () => {
    dapurN(t, { mood: 'happy', look: .3 }); if (t < T2.di - .08) { const y = 1.02 + .02 * Math.sin(t * 6); orang({ P: IBU3, x: .05, z: -.2, yaw: 0, t, hop: [T2.ga - .1], hopH: .09, kaget: false, keep: 1, face: EM(t, [[ls(2), 'licik', { look: [0, 0] }], [T2.ga, 'bangga']], 4), arms: { L: lok(.32, y - .14, .26, [.9, -.6, 0]), R: lok(.32, y - .14, .26, [.9, -.6, 0]) } }); for (const s of [-1, 1]) sandal3(M4.chain(M4.T(.05 + s * .31, y - .04, .16), M4.RX(Math.PI / 2 - .2), M4.RY(Math.PI + s * .2))); }
    else sepasang3(-.24, lerp(.62, 0, jt), .06, Math.PI, {});
  });
  debu(ctx, [-.24, .02, .1], inv(T2.sa - .1, T2.sa + .45, t), { n: 8, s: .55 }); tag(ctx, 'SOLUSI GAMPANG', win(t, T2.so, T2.di - .06), '#ffd23a', 540, 290, 110); tag(ctx, 'SANDAL JEPIT', win(t, T2.sa - .1, ls(3) + .1), '#ff9ac0', 540, 290, 128, .04);
});

// ===== 3 Satu pasang, gantian serumah. Berhasil! Seminggu nggak ada yang teriak. =====
const T3 = { pa: wt(3, 'pasang'), ga: wt(3, 'gantian'), se: wt(3, 'serumah'), be: wt(3, 'berhasil'), sm: wt(3, 'seminggu'), te: wt(3, 'teriak') };
SH(ls(3), ls(4), {}, (ctx, lt, t) => {
  const GT = [ls(3), T3.ga - .06, T3.se - .04], i = nHit(t, GT) - 1, PP = [BUDI3, RANI3, IBU3][Math.max(0, i)], u = t - GT[Math.max(0, i)], cam = potong(t, [[ls(3), lht(-.2, .92, -.3, 3.3, .32, .1), lht(-.16, .92, -.3, 2.8, .14, .1), { hentak: [GT[1], GT[2]] }], [T3.be - .06, lht(BX, 1.08, -.2, 2.4, -.2, .02), lht(BX, 1.1, -.2, 2.0, .02, .02), { hentak: [T3.be] }], [T3.sm - .06, lht(.22, .98, -.25, 4.5, .06, .05), lht(.24, .98, -.25, 4.0, -.03, .05)]], ls(4));
  draw3d(ctx, cam, () => {
    dapurN(t, { mood: 'happy', look: .4 }); const n1 = t < T3.be - .06, n2 = t < T3.sm - .06;
    if (n1) { const y = .036 + .16 * (1 - easeOut(inv(0, .16, u))); orang({ P: PP, x: BX, z: BZ, y, yaw: -.4, t, face: EM(t, [[ls(3), 'netral', { look: [-.6, .4] }], [GT[1], 'lega'], [GT[2], 'bangga']], 5), arms: { L: ke(HND, [.5, -1, .3], 2.2), R: lok(.17, .55, .2, [.9, -.4, 0]) } }); kakiSandal(BX, BZ, -.4); }
    else if (n2) { orang({ x: BX, z: BZ, y: .036, yaw: -.05, t, hop: [T3.be], hopH: .14, kaget: false, keep: 1, face: EXPR.bangga, arms: { L: ke(HND, [.5, -1, .3], 2.6), R: lok(.36, 1.22, .1, [1, -.2, 0]) } }); kakiSandal(BX, BZ, -.05); }
    else [[-.27, BUDI3, 6], [.25, RANI3, 7], [.77, IBU3, 8]].forEach(([x, P, s]) => orang({ P, x, z: -.25, yaw: 0, t: t + s, hop: [T3.te - .1 + (s - 6) * .1], hopH: .1, kaget: false, face: EM(t, [[ls(3), 'lega'], [T3.te, 'bangga']], s), arms: { L: lok(.2, .62, .2, [.9, -.4, 0]), R: lok(.2, .62, .2, [.9, -.4, 0]) } }));
  });
  tag(ctx, 'SATU PASANG', win(t, ls(3), T3.ga - .04), '#ffffff', 540, 290, 124); tag(ctx, 'GANTIAN SERUMAH', win(t, T3.ga, T3.be - .04), '#ff9ac0', 540, 290, 104, .03); tag(ctx, 'BERHASIL!', win(t, T3.be - .05, T3.sm - .04), '#7cf0a0', 540, 290, 146);
  if (t > T3.sm - .06) kalenderS(ctx, 175, 500, .62, inv(T3.sm - .06, T3.te + .2, t), null, t, { n: 7 }); tag(ctx, 'NGGAK ADA YANG TERIAK', win(t, T3.sm + .4, ls(4) + .1), '#7cf0a0', 540, 290, 78);
});

// ===== 4 Sampai Rani habis ngepel. Lantainya basah, sandalnya juga basah. =====
const T4 = { ra: wt(4, 'rani'), ng: wt(4, 'ngepel'), la: wt(4, 'lantainya'), ba: wt(4, 'basah'), sa: wt(4, 'sandalnya'), b2: wt(4, 'basah', 0, 1) };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const s = Math.sin(t * 5.5), cam = potong(t, [[ls(4), lht(.1, .8, -.1, 3.6, -.3, .12), lht(.1, .78, -.05, 3.15, -.08, .12)], [T4.la - .06, lht(0, .16, .1, 2.6, .5, .22), lht(-.1, .12, .12, 2.0, .22, .16), { hentak: [T4.ba] }], [T4.sa - .06, lht(-.24, .08, .08, 1.35, -.45, .62), lht(-.24, .07, .08, .98, -.18, .52), { hentak: [T4.b2] }]], ls(5));
  draw3d(ctx, cam, () => { dapurN(t, { mood: 'calm' }); const gr = easeOut(inv(ls(4), T4.ng + .5, t)); basah3(0, .08, 1.35, .62, .35 + .65 * gr); sepasang3(-.24, 0, .06, Math.PI, { basah: inv(T4.ng, T4.sa, t) });
    const b = [.32 + s * .3, .02, .34]; const R = orang({ P: RANI3, x: .42, z: -.26, yaw: -.1 + s * .18, t, face: EM(t, [[ls(4), 'lega'], [T4.ng, 'netral', { look: [-.2, .8] }]], 9), headPitch: .14, arms: { L: ke([.36 + s * .1, .74, .0], [.8, -.6, 0], 2.2), R: ke([.42 + s * .06, .92, -.04], [.9, -.6, 0], 2.2) } }); pel3([.44 + s * .04, 1.04, -.08], b); });
  if (t > T4.la) scr(ctx, c => { for (let i = 0; i < 4; i++) { const a = G3.project([-.4 + i * .26, .02, .3 - (i % 2) * .25]), q = Math.max(0, Math.sin(t * 4 + i * 1.7)); star5(c, a[0], a[1], 26 * q, t + i, '#ffffff'); } });
  tag(ctx, 'HABIS DIPEL', win(t, T4.ng - .1, T4.la - .04), '#8fe6ff', 540, 290, 128); tag(ctx, 'LANTAI BASAH', win(t, T4.la, T4.sa - .04), '#8fe6ff', 540, 290, 124); tag(ctx, 'SANDAL IKUT BASAH', win(t, T4.sa, ls(5) + .1), '#ff9ac0', 540, 290, 96, .04);
});

// ===== 5 Budi mau ngambil es krim. Jeder! Es krimnya nyangkut di plafon. =====
const T5 = { ng: wt(5, 'ngambil'), kr: wt(5, 'krim'), je: wt(5, 'jeder'), es: wt(5, 'es', 0, 1), kn: wt(5, 'krimnya'), ny: wt(5, 'nyangkut'), pl: wt(5, 'plafon') };
const JD = T5.je - .04, SP5 = T5.ny - .06;
SH(ls(5), JD, { tr: 'whip' }, (ctx, lt, t) => {
  const am = easeInOut(inv(T5.ng - .1, T5.kr + .2, t)), dr = easeInOut(inv(ls(5), T5.ng + .1, t)) * .62, E = V3.lerp([-.5, .8, -.62], [.24, .72, .2], am), cam = potong(t, [[ls(5), lht(-.32, .84, -.3, 3.3, .24, .09), lht(-.14, .9, -.25, 2.75, .12, .08), { hentak: [T5.kr] }]], JD);
  draw3d(ctx, cam, () => { dapurN(t, { mood: 'happy', door: dr }); basah3(0, .08, 1.35, .62); kakiSandal(BX, BZ, -.35, { basah: 1 }); esKrim3(M4.chain(M4.T(V3.add(E, [0, -.07, 0])), M4.RZ(.1)), {}); orang({ x: BX, z: BZ, y: .036, yaw: -.35 + .25 * am, t, face: EM(t, [[ls(5), 'takjub', { look: [-.7, .2] }], [T5.kr, 'bangga']], 10), arms: { R: ke(E, [.9, -.6, 0], 2.4), L: ke([-.36, .86, -.36], [.5, -1, .3], 2.3) } }); });
  tag(ctx, 'ES KRIM~', win(t, T5.ng, JD), '#ff9ac0', 540, 290, 140);
});
SH(JD, T5.es - .06, {}, (ctx, lt, t) => {
  const g = Math.sin(t * 95) * .016, cam = potong(t, [[JD, lht(0, .92, 0, 2.9, .0, .03), lht(0, .92, 0, 2.55, .04, .03), { goyang: [JD, JD + .2, JD + .4], amp: .035 }]], T5.es - .06), E = [.45 + .1 * lt, 1.35 + lt * .8, .1];
  draw3d(ctx, cam, () => { latar3d('#ffe45a', '#fff9cf'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .8), M4.RX(-Math.PI / 2), M4.S(8, 6, 1)), col: '#ffd23a', cast: false }); budiS({ x: g, z: 0, y: .14, yaw: 0, t, face: { eyes: 'x', mouth: 'teeth', browUp: 1 }, headTilt: g * 5, arms: { L: lok(.62, .98 + g, .1, [.3, -1, 0]), R: lok(.62, 1.04 - g, .1, [.3, -1, 0]) }, legs: { L: [.85, -.1], R: [.85, -.1] } }, 1); for (const [x, y] of [[-.42, .5], [.42, .55], [-.36, 1.45], [.34, 1.5], [0, .3]]) percik3([x, y, .18], 1, t + x, { r: .26, n: 5 }); esKrim3(M4.chain(M4.T(E), M4.RZ(-lt * 7)), {}); });
  const a = G3.project([0, .9, 0]); scr(ctx, c => { bintangPukul(c, a[0], a[1], clamp(lt / .75), 420, 14, '#ffffff'); }); sfxS(ctx, 'JEDER!', 540, 400, 210, inv(JD, JD + .12, t), '#ff5a3c', -.06);
});
SH(T5.es - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const q = easeOut(inv(T5.es - .1, SP5, t)), yE = lerp(1.2, PLF - .325, q), nk = t >= SP5, w = nk ? Math.exp(-(t - SP5) * 5) * Math.sin((t - SP5) * 26) * .16 : 0, cam = potong(t, [[T5.es - .06, u => lht(.1, lerp(1.15, 2.5, easeOut(inv(T5.es - .1, SP5, u))), -.1, 2.5, .15, -.1), u => lht(.1, lerp(1.15, 2.55, easeOut(inv(T5.es - .1, SP5, u))), -.1, 2.3, .1, -.2)], [T5.ny - .02, lht(.1, PLF - .2, -.1, 1.55, -.35, -.42), lht(.1, PLF - .2, -.1, 1.2, -.1, -.34), { goyang: [SP5], amp: .02 }]], ls(6));
  draw3d(ctx, cam, () => { dapurN(t); plafon3(PLF); if (nk) kartu3('ny:ciprat', M4.chain(M4.T(.1, PLF - .012, -.1), M4.RX(Math.PI / 2)), .5 * backOut(inv(SP5, SP5 + .15, t)), .5 * backOut(inv(SP5, SP5 + .15, t)), 400, 400, (c, W0) => { c.clearRect(0, 0, W0, W0); c.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, R = i % 2 ? 100 : 165 + 24 * Math.sin(i * 3); i ? c.lineTo(200 + Math.cos(a) * R, 200 + Math.sin(a) * R) : c.moveTo(200 + Math.cos(a) * R, 200 + Math.sin(a) * R); } c.closePath(); fillStroke(c, NYT.es, 10); }, { dyn: false }); esKrim3(M4.chain(M4.T(.1, yE + (nk ? 0 : 0), -.1), M4.RZ(nk ? w : (1 - q) * 12)), { f: nk ? (t > T5.pl - .1 ? { eyes: 'round', mouth: 'o' } : { eyes: 'x', mouth: 'wobble' }) : { eyes: 'wide', mouth: 'o' }, t, tetes: nk ? 1 : 0 }); });
  if (nk) sfxS(ctx, 'PLOK!', 250, 900, 130, win(t, SP5, SP5 + .75), '#fff', .1); tag(ctx, 'NYANGKUT!', win(t, T5.ny, ls(6) + .1), '#ff9ac0', 540, 290, 140, .04);
});

// ===== 6 Ibu langsung pucat. Kok makin kencang? =====
const T6 = { la: wt(6, 'langsung'), pu: wt(6, 'pucat'), ko: wt(6, 'kok'), ma: wt(6, 'makin'), ke: wt(6, 'kencang') };
SH(ls(6), ls(7), {}, (ctx, lt, t) => {
  const c2 = t > T6.ko - .06, cam = potong(t, [[ls(6), lht(.5, 1.12, -.2, 2.15, -.3, .02), lht(.5, 1.16, -.2, 1.6, -.08, .0), { hentak: [T6.pu] }], [T6.ko - .06, lht(.08, .8, -.2, 3.6, .26, .08), lht(.08, .8, -.2, 3.1, .08, .07), { hentak: [T6.ke] }]], ls(7)); let B;
  draw3d(ctx, cam, () => { dapurN(t, { mood: 'calm', look: .8 }); orang({ P: IBU3, x: .5, z: -.25, yaw: c2 ? -.35 : 0, t, face: EM(t, [[ls(6), 'kaget', { look: [-.3, .1] }], [T6.pu, { eyes: 'round', mouth: 'wobble', browAng: .4, browUp: .6, sweat: 1 }], [T6.ko, 'cemas', { look: [-.7, .2] }]], 11), arms: { L: lok(.18, .98, .24, [.9, -.5, 0]), R: lok(.18, .98, .24, [.9, -.5, 0]) } });
    if (c2) { basah3(0, .08, 1.35, .62); B = budiS({ x: -.12, z: .02, yaw: .1, sit: .1, t, face: { eyes: 'spiral', mouth: 'wobble' }, headTilt: Math.sin(t * 4) * .14, arms: { L: lok(.36, .2, .1, [.9, .4, 0]), R: lok(.36, .2, .1, [.9, .4, 0]) } }, 1, .3); } });
  scr(ctx, c => { const k = inv(T6.pu - .1, T6.pu + .3, t) * (c2 ? 0 : 1); if (k > 0) { c.globalCompositeOperation = 'multiply'; c.fillStyle = mixC('#ffffff', '#b9d2f2', k); c.fillRect(0, 0, W, H); } }); if (B) asapKepala(ctx, B.head, t, 1);
  tag(ctx, 'PUCAT!', win(t, T6.pu - .1, T6.ko - .04), '#cfe4ff', 540, 290, 150); tag(ctx, 'KOK MAKIN KENCANG?', win(t, T6.ko, ls(7) + .1), '#ffe45a', 540, 290, 84, .03);
});

// ===== 7 Jadi begini. Ada listrik yang bocor ke badan kulkas. Dan listrik itu nyari jalan ke tanah. =====
const T7 = { ad: wt(7, 'ada'), bo: wt(7, 'bocor'), ba: wt(7, 'badan'), da: wt(7, 'dan'), ny: wt(7, 'nyari'), ja: wt(7, 'jalan'), ta: wt(7, 'tanah') };
SH(ls(7), ls(8), { tr: 'match', zoomOut: { x: 420, y: 900 } }, (ctx, lt, t) => {
  const kx = inv(T7.ad - .3, T7.ad, t), bc = inv(T7.bo - .08, T7.bo + .1, t), p = [KL3.x + .02, .52, 0], c4 = t > T7.ny - .06, cam = potong(t, [[ls(7), lht(KL3.x + .1, .78, -.6, 3.1, .3, .05), lht(KL3.x + .06, .62, -.5, 2.1, .1, .05), { e: easeInOut }], [T7.ad + .35, lht(p[0] - .02, p[1], -.45, 1.5, -.12, .02), lht(p[0] + .08, p[1] + .02, -.45, 1.15, .04, .02), { hentak: [T7.bo] }], [T7.da - .08, lht(KL3.x + .3, .74, -.45, 2.7, -.3, .04), lht(KL3.x + .26, .78, -.45, 2.2, -.08, .04)], [T7.ny - .06, lht(-.2, .7, -.1, 3.7, .0, .06), lht(-.2, -.08, .1, 4.0, .0, .02), { e: geserDi(T7.ny, ls(8), T7.ja, T7.ta + .15), hentak: [T7.ta] }]], ls(8));
  draw3d(ctx, cam, () => { if (c4) irisan3N(t); else dapur3d(t); kulkasN(t, { mood: bc > 0 ? 'kaget' : 'happy', shake: bc * .6 }); if (t < T7.da - .08) rontgenK(kx, t, { bocor: bc, f: bc ? EXPR.meringis : EXPR.netral });
    else { const K = [[-1.05, 1.3], [-.55, 1.32], [-1.08, .5], [-.62, .3]]; K.forEach(([x, y], i) => percik3([x, y, KL3.z + .42], .8, t + i, { r: .13, n: 4 })); const u = inv(T7.da, ls(8), t), x = -.62 + Math.sin(u * 9) * .16; listrik3([x, c4 ? .93 + Math.sin(u * 5) * .06 : .9, KL3.z + .56], .42, EM(t, [[T7.da - .1, 'curiga', { look: [.8, .3] }], [T7.ny + .1, 'curiga', { look: [-.6, .8] }], [T7.ta, 'takjub', { look: [.2, .9] }]], 12), t, { jalan: 1, id: 1 }); } });
  if (c4) scr(ctx, c => { const a = G3.project([-.2, -.4, IR.zf]); const k = inv(T7.ta - .2, T7.ta, t); if (k > 0) { panahTebal(c, a[0], a[1] - 210, Math.PI / 2, 190 * backOut(k), '#ffe45a', 40); } });
  tag(ctx, 'LISTRIK BOCOR', win(t, T7.ad + .1, T7.da - .04), '#ffe45a', 540, 290, 116); tag(ctx, 'NYARI JALAN...', win(t, T7.da, T7.ta - .15), '#ffffff', 540, 290, 114); tag(ctx, 'KE TANAH', win(t, T7.ta - .1, ls(8) + .1), '#ffb46a', 540, 1600, 142, .04);
});

// ===== 8 Begitu dipegang, jalannya lewat kamu. Kalau basah, jalannya makin lancar. =====
const T8 = { di: wt(8, 'dipegang'), ja: wt(8, 'jalannya'), ka: wt(8, 'kamu'), kl: wt(8, 'kalau'), ba: wt(8, 'basah'), ma: wt(8, 'makin'), la: wt(8, 'lancar') };
const JLR = [[-.68, .5, -.46], [-.47, .62, -.4], [-.24, .68, -.06], [.03, .8, .17], [.05, .52, .2], [.1, .28, .17], [.13, .05, .2], [.13, .03, .4], [.08, -.35, .42], [-.02, -.82, .42]];
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const bs = t > T8.kl - .06, q = bs ? 1 : easeInOut(inv(T8.di + .1, T8.ka + .25, t)), cam = potong(t, [[ls(8), lht(-.2, .86, -.1, 2.9, .22, .04), lht(-.18, .84, -.1, 2.4, .08, .04), { hentak: [T8.di + .1] }], [T8.ja - .04, lht(.0, .8, 0, 2.9, .0, .03), lht(.0, .42, .1, 3.6, .0, .02), { hentak: [T8.ka] }], [T8.kl - .06, lht(.08, .02, .2, 1.9, -.35, .22), lht(.08, -.02, .2, 1.6, -.1, .14), { hentak: [T8.ba] }], [T8.ma - .3, lht(-.12, .56, 0, 4.4, .1, .03), lht(-.12, .52, 0, 3.95, .0, .02), { hentak: [T8.la] }]], ls(9));
  const z = q > .05; draw3d(ctx, cam, () => { irisan3N(t); kulkasN(t, { shake: z ? .7 : 0, mood: 'kaget' }); if (bs) basah3(.05, -.12, .95, .42, easeOut(inv(T8.kl - .06, T8.ba + .2, t))); const g = z ? Math.sin(t * 90) * (bs ? .014 : .008) : 0;
    budiS({ x: BX + g, z: -.06, yaw: -.12, t, face: z ? { eyes: bs ? 'x' : 'wide', mouth: 'teeth', browUp: 1, browAng: .3 } : EM(t, [[ls(8), 'netral', { look: [-.7, .4] }]], 13), arms: { L: ke(V3.lerp([-.25, .8, 0], [HND[0], HND[1], -.42], inv(ls(8), T8.di + .08, t)), [.5, -1, .3], 2.2), R: z ? lok(.4, .84, .12, [.9, -.4, 0]) : [.3, -.12] } }, z ? (bs ? 1 : .6) : 0, 1); aliran3(JLR, q, t, { v: bs ? 1.9 : .8, butir: bs ? 14 : 6, r: bs ? .021 : .015 });
    const m = bs ? 5 : 1; for (let i = 0; i < m; i++) { const u = bs ? (t * .85 + i / m) % 1 : clamp(q - .02); const p = titikDi(JLR, u); listrik3([p[0], p[1], p[2] + .1], bs ? .26 : .3, bs ? { eyes: 'happy', mouth: 'grin' } : EM(t, [[ls(8), 'takjub', { look: [.5, .3] }], [T8.ka, 'bangga']], 14), t, { id: 20 + i, rot: bs ? -.5 : 0 }); } });
  tag(ctx, 'BEGITU DIPEGANG', win(t, T8.di - .1, T8.ja - .02), '#ffffff', 540, 290, 106); tag(ctx, 'LEWAT KAMU!', win(t, T8.ka - .3, T8.kl - .04), '#ff7a5a', 540, 1690, 132, .04); tag(ctx, 'KALAU BASAH...', win(t, T8.kl, T8.ma - .32), '#8fe6ff', 540, 290, 116); tag(ctx, 'MAKIN LANCAR', win(t, T8.ma - .1, ls(9) + .1), '#ffe45a', 540, 1690, 122, .03);
});

// ===== 9 Sandal itu kayak ember di bawah atap bocor. Lantainya kering, tapi atapnya tetap bolong. =====
const T9 = { em: wt(9, 'ember'), at: wt(9, 'atap'), bo: wt(9, 'bocor'), la: wt(9, 'lantainya'), ke: wt(9, 'kering'), ta: wt(9, 'tapi'), an: wt(9, 'atapnya'), te: wt(9, 'tetap'), bl: wt(9, 'bolong') };
const LB = [.35, -.35, .17], PL9 = 2.42;
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const c1 = t < T9.em - .1, cam = potong(t, [[ls(9), lht(0, .06, 0, 1.5, -.4, .6), lht(0, .05, 0, 1.2, -.1, .5)], [T9.em - .1, lht(LB[0], .3, LB[1], 2.1, .3, .2), lht(LB[0], 1.35, LB[1], 4.3, .05, -.06), { e: geserDi(T9.em, T9.la, T9.at - .25, T9.bo + .1) }], [T9.la - .06, lht(-.02, .86, -.2, 3.5, -.24, .06), lht(-.02, .88, -.2, 3.1, -.04, .05)], [T9.ta - .06, lht(LB[0], 1.7, LB[1], 3.3, .2, -.12), lht(LB[0], PL9 - .12, LB[1], 1.75, .05, -.5), { e: easeInOut, hentak: [T9.bl] }]], ls(10));
  draw3d(ctx, cam, () => {
    if (c1) { dapur3d(t); basah3(0, 0, .9, .5); sepasang3(0, 0, 0, .1, { basah: 1 }); return; }
    ruang3d(t, { hujan: 1, sofa: false, colok: false, karpet: false }); plafon3(PL9, { lubang: LB }); const isi = .3 + .3 * inv(T9.em, ls(10), t); ember3(LB[0], 0, LB[1], { isi }); for (let i = 0; i < 3; i++) { const u = (t * 1.25 + i / 3) % 1; G3.add({ mesh: SPH(), M: M4.chain(M4.T(LB[0] + (i - 1) * .02, lerp(PL9 - .03, .26, u * u), LB[1]), M4.S(.026, .045, .026)), col: '#7cc8ff', line: .006, rim: .8 }); }
    if (t > T9.la - .2) { orang({ x: -.32, z: -.15, yaw: .2, t, face: EM(t, [[T9.la - .3, 'sombong', { look: [.7, .3] }], [T9.ta - .05, 'sadar', { look: [.6, -.9] }]], 15), headPitch: t > T9.ta ? -.25 : 0, arms: { L: lok(.17, .6, .2, [.9, -.4, 0]), R: t > T9.ta ? lok(.2, .6, .2, [.9, -.4, 0]) : lok(.36, .94, .26, [.9, -.5, 0]) } }); } });
  tag(ctx, 'SANDAL ITU KAYAK...', win(t, ls(9), T9.em - .06), '#ff9ac0', 540, 290, 90); tag(ctx, 'EMBER', win(t, T9.em, T9.at - .1), '#8fe6ff', 540, 290, 150, .03); tag(ctx, 'ATAP BOCOR', win(t, T9.at, T9.la - .04), '#8fe6ff', 540, 290, 128, .03); tag(ctx, 'LANTAI KERING', win(t, T9.la, T9.ta - .04), '#7cf0a0', 540, 290, 118); tag(ctx, 'TETAP BOLONG!', win(t, T9.te, ls(10) + .1), '#ff7a5a', 540, 1560, 122, .04);
});

// ===== 10 Makanya, nyetrum dikit itu bukan wajar, tapi tanda bahaya. Cabut colokannya, panggil tukang listrik. =====
const TA = { ny: wt(10, 'nyetrum'), bu: wt(10, 'bukan'), wa: wt(10, 'wajar'), ta: wt(10, 'tapi'), ba: wt(10, 'bahaya'), ca: wt(10, 'cabut'), co: wt(10, 'colokannya'), pa: wt(10, 'panggil'), tu: wt(10, 'tukang'), li: wt(10, 'listrik') };
SH(ls(10), ls(11), {}, (ctx, lt, t) => {
  const cb = easeOut(inv(TA.ca + .1, TA.ca + .3, t)) * .3, d = t > TA.pa - .08, c = t > TA.ca - .08 && !d, cam = potong(t, [[ls(10), lht(HND[0], HND[1] + .04, -.45, 1.7, .5, .12), lht(HND[0], HND[1] + .04, -.45, 1.35, .28, .1)], [TA.bu - .08, lht(.16, 1.02, -.2, 2.6, -.2, .03), lht(.16, 1.04, -.2, 2.2, .0, .03), { hentak: [TA.wa] }], [TA.ca - .08, lht(-.1, 1.12, -1.15, 1.75, -.12, .06), lht(-.06, 1.1, -1.0, 1.45, -.2, .06), { goyang: [TA.ca + .25], amp: .014 }], [TA.pa - .08, lht(.1, .96, -.2, 3.3, -.26, .04), lht(.1, .96, -.2, 2.8, -.05, .04), { hentak: [TA.tu] }]], ls(11));
  draw3d(ctx, cam, () => { dapurN(t, { mood: d || cb > .1 ? 'calm' : 'kaget', colok: false, cabut: d ? .34 : cb }); const G = colok3(-.12, 1.12, DP.wall, d ? .34 : cb);
    if (t < TA.bu - .08) { const H = HND, z = 1; orang({ x: BX + Math.sin(t * 90) * .008, z: BZ, yaw: -.4, t, face: EXPR.meringis, arms: { L: ke(H, [.5, -1, .3], 2.2), R: [.3, -.12] } }); percik3(H, z, t, { r: .15 }); }
    else if (!c && !d) { orang({ P: RANI3, x: .16, z: -.25, yaw: 0, t, face: bicara(EM(t, [[TA.bu - .1, 'curiga', { look: [0, 0] }], [TA.ta, 'cemas', { look: [0, 0] }]], 16), t, TA.bu, TA.ca - .2), headYaw: t < TA.ta ? Math.sin(t * 9) * .22 : 0, arms: { L: lok(.2, .62, .22, [.9, -.4, 0]), R: lok(.26, 1.02, .28, [.9, -.6, 0]) } }); }
    else if (c) { orang({ P: RANI3, x: .66, z: -.6, yaw: -.9, t, face: EM(t, [[TA.ca - .1, 'ngeden', { look: [-.8, .3] }], [TA.ca + .28, 'lega']], 17), arms: { L: ke(V3.add(G, [.02, 0, .02]), [.5, -1, .3], 2.6), R: lok(.2, .6, .2, [.9, -.4, 0]) } }); }
    else { const u = easeOut(inv(TA.pa - .05, TA.tu, t)); const B = orang({ P: TUKANG3, x: lerp(1.5, .12, u), z: -.12, yaw: lerp(-1.1, -.05, u), t, walk: { dist: lerp(1.5, 0, u), w: 1 - inv(.8, 1, u) }, face: EM(t, [[TA.pa - .1, 'netral'], [TA.li - .1, 'bangga']], 18), arms: { L: lok(.18, .62, .2, [.9, -.4, 0]), R: lok(.34, 1.06, .2, [.9, -.5, 0]) } }); helm3d(B, SK, '#ffd23a'); G3.add({ mesh: G3.mesh.rbox(.26, .1, .2, .03), M: M4.mul(B.B, M4.T(0, .31 * SK, .03)), col: '#8a5a34', line: .009 }); } });
  if (t > TA.wa - .1 && t < TA.ta) { silangS(ctx, 540, 1500, 100, win(t, TA.wa + .05, TA.ta - .02)); } rambuS(ctx, 540, 1600, .62, win(t, TA.ta + .1, TA.ca - .08), t);
  tag(ctx, 'NYETRUM DIKIT', win(t, TA.ny, TA.bu - .06), '#ffe45a', 540, 290, 116); tag(ctx, 'BUKAN WAJAR', win(t, TA.bu, TA.ta - .02), '#ff7a5a', 540, 290, 128); tag(ctx, 'TANDA BAHAYA', win(t, TA.ta + .1, TA.ca - .06), '#ff5a4a', 540, 290, 122, .03); tag(ctx, 'CABUT!', win(t, TA.ca, TA.pa - .06), '#ffffff', 540, 290, 160); tag(ctx, 'PANGGIL TUKANG LISTRIK', win(t, TA.pa, ls(11) + .1), '#ffd23a', 540, 290, 78, .02);
});

// ===== 11 Sama tukang, kulkasnya dikasih kabel sendiri ke tanah. Listriknya lewat situ, bukan lewat kamu. =====
const TB = { tu: wt(11, 'tukang'), di: wt(11, 'dikasih'), ka: wt(11, 'kabel'), se: wt(11, 'sendiri'), ta: wt(11, 'tanah'), li: wt(11, 'listriknya'), si: wt(11, 'situ'), bu: wt(11, 'bukan'), km: wt(11, 'kamu') };
const KBL = [[-.36, .42, -.56], [-.3, .3, -.5], [-.27, .03, -.4], [-.27, .03, .42], [-.27, -.3, .44], [-.27, -.78, .44]];
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const c1 = t < TB.ka - .1, q = c1 ? 0 : easeInOut(inv(TB.ka - .1, TB.ta + .1, t)), al = t > TB.li - .06, bd = t > TB.bu - .3, cam = potong(t, [[ls(11), lht(-.08, .84, -.2, 2.9, .3, .06), lht(-.1, .8, -.2, 2.45, .14, .06)], [TB.ka - .1, lht(-.3, .52, -.1, 2.7, -.2, .06), lht(-.24, -.18, .2, 3.1, .0, .03), { e: geserDi(TB.ka, TB.li, TB.se - .1, TB.ta + .05), hentak: [TB.ta] }], [TB.li - .06, lht(-.28, .1, .1, 2.5, .25, .08), lht(-.28, -.12, .1, 2.2, .1, .05)], [TB.bu - .3, lht(-.04, .74, -.05, 4.2, -.1, .03), lht(-.02, .76, -.05, 3.75, .0, .03), { hentak: [TB.km] }]], ls(12));
  draw3d(ctx, cam, () => { if (c1) dapur3d(t); else irisan3N(t); kulkasN(t, { mood: al ? 'calm' : 'happy', look: .6 });
    if (c1) { const h = [.02, .8 + .02 * Math.sin(t * 5), .12], B = orang({ P: TUKANG3, x: .16, z: -.2, yaw: -.2, t, face: EM(t, [[ls(11), 'sombong', { look: [-.5, .3] }]], 19), arms: { L: ke(V3.add(h, [-.1, 0, 0]), [.9, -.5, 0], 2.2), R: ke(V3.add(h, [.12, .02, 0]), [.9, -.5, 0], 2.2) } }); helm3d(B, SK, '#ffd23a'); for (const r of [.1, .075]) { const P = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU; P.push([h[0] + Math.cos(a) * r, h[1] + Math.sin(a) * r, h[2] + .06]); } kabelArde(P, .013); } }
    else { const N = 24, P = []; for (let i = 0; i <= Math.ceil(N * q); i++) P.push(titikDi(KBL, Math.min(q, i / N))); if (P.length > 1) kabelArde(P); if (q > .75) batang3(M4.I(), [-.27, -.5, .44], [-.27, lerp(-.5, -1.2, inv(.75, 1, q)), .44], .032, '#d98a4a', .009, { rim: .4 });
      if (al) { const m = 5; for (let i = 0; i < m; i++) { const u = (t * .62 + i / m) % 1, p = titikDi(KBL, u); listrik3([p[0] + .02, p[1] + .08, p[2] + .12], .27, { eyes: 'happy', mouth: 'grin' }, t, { id: 30 + i, jalan: 1 }); } }
      if (bd) orang({ x: .34, z: -.06, yaw: -.3, t, face: EM(t, [[TB.bu - .35, 'cemas', { look: [-.7, .3] }], [TB.bu + .25, 'lega']], 20), arms: { L: ke([-.47, .62, -.45], [.5, -1, .3], 2.6), R: lok(.2, .62, .2, [.9, -.4, 0]) } }); } });
  if (bd) { const a = G3.project([.34, .62, .15]); centangS(ctx, a[0] + 10, a[1] + 40, 66, win(t, TB.km - .1, ls(12) + .2)); }
  tag(ctx, 'KABEL SENDIRI', win(t, TB.ka - .1, TB.ta - .25), '#7cf0a0', 540, 290, 122); tag(ctx, 'LANGSUNG KE TANAH', win(t, TB.ta - .2, TB.li - .04), '#ffb46a', 540, 290, 94, .03); tag(ctx, 'LEWAT SITU', win(t, TB.li, TB.bu - .32), '#ffe45a', 540, 290, 130); tag(ctx, 'BUKAN LEWAT KAMU', win(t, TB.bu - .1, ls(12) + .1), '#7cf0a0', 540, 290, 98, .03);
});

// ===== 12 Budi megang lagi, aman. Sampai kabelnya kesenggol sapu, copot. Jadi, -> loop =====
const TC = { me: wt(12, 'megang'), am: wt(12, 'aman'), sa: wt(12, 'sampai'), ka: wt(12, 'kabelnya'), ke: wt(12, 'kesenggol'), sp: wt(12, 'sapu'), co: wt(12, 'copot'), ja: wt(12, 'jadi') };
SH(ls(12), TC.ja - .05, {}, (ctx, lt, t) => {
  const c2 = t > TC.sa - .06, cp = inv(TC.co - .08, TC.co + .22, t), pg = easeInOut(inv(ls(12) + .1, TC.me + .25, t)), cam = potong(t, [[ls(12), lht(-.2, .98, -.3, 2.7, .3, .04), lht(-.16, 1.0, -.3, 2.2, .1, .03), { hentak: [TC.am] }], [TC.sa - .06, lht(.2, .8, -.2, 3.5, -.3, .08), lht(.14, .74, -.2, 3.0, -.12, .1)], [TC.ke - .08, lht(-.24, .22, -.4, 1.75, .45, .3), lht(-.26, .2, -.4, 1.4, .28, .26), { goyang: [TC.co - .06], amp: .02, hentak: [TC.co] }]], TC.ja);
  const s = Math.sin(t * 7), sw = c2 ? (t > TC.ke - .1 ? lerp(.15, -.32, easeInOut(inv(TC.ke, TC.sp + .35, t))) : .25 + s * .16) : 0;
  draw3d(ctx, cam, () => { dapurN(t, { mood: cp > 0 ? 'kaget' : 'calm', look: .5 }); const e = [lerp(-.375, -.16, easeOut(cp)), .4 - .36 * cp * cp + .12 * Math.sin(cp * Math.PI), lerp(-.52, -.3, cp)]; kabelArde([e, [lerp(-.3, -.12, cp), lerp(.2, .03, cp), -.46], [-.24, .02, -.5], [-.22, .02, -.8], [-.2, .02, -1.2]], .015); G3.add({ mesh: G3.mesh.rbox(.05, .05, .02, .008), M: M4.T(-.375, .4, -.55), col: '#c8d0de', line: .006 });
    if (!c2) { const tk = 1 - inv(TC.me + .25, TC.am, t), H = V3.lerp([-.2, .84, -.1], HND, pg); orang({ x: BX, z: BZ, yaw: -.3, t, face: EM(t, [[ls(12), 'meringis'], [TC.am - .05, 'lega']], 21), headYaw: .3 * tk * pg, arms: { L: ke(H, [.5, -1, .3], 2.2), R: lok(.24, tk > .5 ? 1.02 : .7, .2, [.9, -.4, 0]) } }); }
    else { orang({ P: RANI3, x: .52, z: -.3, yaw: -.4, t, face: EM(t, [[TC.sa - .1, 'lega'], [TC.co, 'kaget', { look: [-.6, .8] }]], 22), headPitch: .14, arms: { L: ke([.3 + sw * .3, .72, -.12], [.8, -.6, 0], 2.3), R: ke([.42 + sw * .16, .92, -.12], [.9, -.6, 0], 2.3) } }); sapu3([.46 + sw * .14, 1.02, -.12], [-.02 + sw, .03, -.24], {}); } });
  if (cp > 0) { const a = G3.project([-.375, .4, -.5]); scr(ctx, c => bintangPukul(c, a[0], a[1], inv(TC.co - .08, TC.co + .35, t), 60, 9, '#ffe45a')); sfxS(ctx, 'COPOT!', 640, 620, 130, win(t, TC.co - .05, TC.ja), '#ff7a5a', .08); }
  tag(ctx, 'AMAN~', win(t, TC.am - .1, TC.sa - .04), '#7cf0a0', 540, 290, 150); tag(ctx, 'KESENGGOL SAPU', win(t, TC.ke - .08, TC.co - .1), '#ffffff', 540, 290, 108);
});
SH(TC.ja - .05, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

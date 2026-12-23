// ---------- Mitos Rumahan: "Rayap udah disemprot, kok balik lagi?" (3D, ~61 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-61 "yang ambruk naik level, malah dikasih makan": pintu bolong -> kaki meja patah -> kursi ambruk -> Rani malah naruh makanan rayap (umpan).
// Jawaban: yang kena semprot cuma pekerja di luar; rumah + ratunya di bawah tanah; umpan beracun pelan dibawa pulang sendiri. Analogi: pesan antar. Loop: pintu kamar mandi belum dicek.
const PX = .32, PZ = -1.2, BK = .8, NP = [-Math.sin(BK), 0, Math.cos(BK)];
const ruangR = (t, o = {}) => ruang3d(t, Object.assign({ hujan: 0, sofa: false, colok: false, karpet: false }, o));
const pintuR = (o = {}) => pintu3(PX + .46, PZ, Object.assign({ buka: BK, dalam: '#4a6a8a' }, o));
const budiPintu = o => orang(Object.assign({ x: -.06, z: -.44, yaw: .72 }, o));
const TT = [.04, 1.02];   // titik colek di daun pintu (px, y)

// ===== 0 HOOK: Jari Budi nyentuh pintu, pintunya langsung bolong. =====
const T0 = { ny: wt(0, 'nyentuh'), pi: wt(0, 'pintu'), pn: wt(0, 'pintunya'), la: wt(0, 'langsung'), bo: wt(0, 'bolong') };
const TC0 = { jd: wt(12, 'jadi') - ENDT };
function hookScene(ctx, lt) {
  const te = lt + 80, bl = lt >= T0.bo - .06, cam = potong(lt, [[-9, lht(.2, .94, -.55, 3.3, .1, .06), lht(.26, .96, -.6, 2.75, .04, .06)], [T0.pi - .08, lht(.56, .96, -.82, 1.35, -.35, .1), lht(.58, .97, -.84, 1.05, -.3, .08)], [T0.bo - .06, lht(.24, .96, -.6, 2.35, .06, .03), lht(.22, .97, -.6, 2.8, .12, .05), { goyang: [T0.bo - .04], amp: .03 }]], ls(1));
  const k = easeInOut(inv(-1.1, T0.pi - .05, lt)), tm = easeOut(inv(T0.bo - .12, T0.bo, lt));
  draw3d(ctx, cam, () => {
    ruangR(te); const D = pintuR(), U = D.titik(TT[0], TT[1], .036), ret = inv(T0.pi, T0.bo - .1, lt); lubang3(M4.chain(D.D, M4.T(.46 + TT[0], TT[1], .042)), bl ? inv(T0.bo - .06, T0.bo + .1, lt) : 0, bl ? 1 : ret, 'h');
    const uj = V3.add(U, V3.mul(NP, .1 - tm * .24)), aw = V3.add(U, V3.mul(NP, .42)), H = V3.lerp(aw, uj, k), f = EM(lt, [[-3, 'netral', { look: [.6, .1] }], [T0.pi - .1, 'curiga', { look: [.7, .1] }], [T0.bo - .04, 'kaget', { look: [.6, .1] }]], 1);
    const B = budiPintu({ t: te, tt: lt, face: f, headYaw: .05, arms: { L: lok(.18, .62, .2, [.9, -.4, 0]), R: ke(H, [.4, -1, .2], 2.2) } }); jari3(B.hand.R, V3.mul(NP, -1), .09, .018);
  });
  if (bl) { const D = V3.add([PX + .46, 0, PZ], [0, 0, 0]); serpih(ctx, [.66, 1.02, -.74], inv(T0.bo - .05, T0.bo + .75, lt), { n: 20, seed: 8 }); }
  tag(ctx, 'CUMA DISENTUH', win(lt, T0.ny, T0.la + .1), '#ffffff', 540, 290, 108); tag(ctx, 'BOLONG!', win(lt, T0.bo - .05, ls(1) + .2), '#ff6a5a', 540, 290, 150, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Dari luar masih mulus. Dalamnya kosong, habis dimakan rayap. =====
const T1 = { mu: wt(1, 'mulus'), da: wt(1, 'dalamnya'), ko: wt(1, 'kosong'), ha: wt(1, 'habis'), ra: wt(1, 'rayap') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const c0 = [.66, 1.0, -.87], cam = potong(t, [[ls(1), lht(c0[0] - .12, 1.2, c0[2], 3.3, -.45, .02), lht(c0[0] - .08, .95, c0[2], 2.9, -.3, .06)], [T1.da - .05, lht(c0[0], 1.1, c0[2], 1.9, -.9, .1), lht(c0[0] - .02, .97, c0[2] + .02, .78, -.78, .12), { e: geserDi(T1.da, ls(2), T1.ha - .35, T1.ha + .45), hentak: [T1.ko] }]], ls(2));
  const lp = easeIn(inv(T1.da - .12, T1.da + .26, t));
  draw3d(ctx, cam, () => {
    ruangR(t); const D = pintuR(), n = V3.norm(M4.dir(D.D, [0, 0, 1])); if (t < T1.da) lubang3(M4.chain(D.D, M4.T(.46 + TT[0], TT[1], .042)), 1, 1, 'h');
    if (t > T1.da - .1) { G3.add({ mesh: G3.mesh.plane(), M: M4.chain(D.D, M4.T(.46, 1.0, .048), M4.S(.88, 1.96, 1)), mode: 1, tex: texKeropos(), col: '#d9a566', flat: .5, cast: false }); G3.add({ mesh: G3.mesh.rbox(.9, 1.98, .03, .012), M: M4.chain(D.D, M4.T(.46 - lp * 1.5, 1.0 - lp * lp * .5, .07 + lp * .35), M4.RZ(lp * .5)), col: '#c98b4e', line: .01 });
      for (let i = 0; i < 26; i++) { const r = rng(i + 2), x = .1 + r() * .72, y = .15 + r() * 1.7, a = r() * TAU + Math.sin(t * .7 + i) * .8, p = M4.pt(D.D, [x + Math.cos(a) * .03 * Math.sin(t + i), y + Math.sin(a) * .03 * Math.sin(t + i), .055]), f = M4.dir(D.D, [Math.cos(a), Math.sin(a), 0]); rayapDi(p, f, n, .075, { t, id: i }); }
      if (lp > .55) [[-.12, 1.06, .1, 0], [.1, .93, 2.9, 1], [.02, 1.2, -.5, 2]].forEach(([dx, y, a, i]) => { const p = M4.pt(D.D, [.46 + dx, y, .058]), kr = Math.abs(Math.sin(t * 11 + i)); rayapDi(p, M4.dir(D.D, [Math.cos(a), Math.sin(a), 0]), n, .17, { t, id: 40 + i, jalan: .2, f: { eyes: 'happy', mouth: 'grin', talk: .25 + .7 * kr }, muka: M4.RY(-.75), bawa: '#e3b27a' }); }); }
    if (t < T1.da - .05) budiPintu({ t, x: -.1, z: -.42, yaw: .8, face: EM(t, [[ls(1), 'curiga', { look: [.7, 0] }]], 2), arms: { L: lok(.2, .7, .25, [.9, -.4, 0]), R: lok(.2, .7, .25, [.9, -.4, 0]) } });
  });
  if (t < T1.da) { const g = G3.project([.8, 1.3, -.8]); scr(ctx, c => glint(c, g[0], g[1], 150, t, T1.mu, .6)); }
  tag(ctx, 'LUARNYA MULUS', win(t, T1.mu - .15, T1.da), '#9fd3ff', 540, 290, 112); tag(ctx, 'DALAMNYA KOSONG', win(t, T1.da + .05, T1.ha), '#ffd23a', 540, 290, 98); tag(ctx, 'NYAM NYAM', win(t, T1.ra - .3, ls(2) + .2), '#ff9a6a', 540, 290, 116, .04);
});

// ===== 2 Budi ngambil semprotan. Cesss! Rayapnya tumbang semua. =====
const T2 = { ng: wt(2, 'ngambil'), se: wt(2, 'semprotan'), ce: wt(2, 'cesss'), ra: wt(2, 'rayapnya'), tu: wt(2, 'tumbang') };
SH(ls(2), T2.ra - .04, {}, (ctx, lt, t) => {
  const up = backOut(inv(T2.ng - .1, T2.se + .05, t)), ns = t > T2.ce - .08, cam = potong(t, [[ls(2), lht(-.1, .8, -.35, 2.5, .25, -.02), lht(-.08, 1.05, -.35, 1.75, .12, -.1), { hentak: [T2.se] }], [T2.ce - .08, lht(.2, .98, -.6, 2.9, .3, .05), lht(.26, .98, -.62, 2.45, .16, .03), { goyang: [T2.ce], amp: .014 }]], T2.ra);
  let mlt, tj; draw3d(ctx, cam, () => {
    ruangR(t); const D = pintuR(); lubang3(M4.chain(D.D, M4.T(.46 + TT[0], TT[1], .042)), 1, 1, 'h'); tj = D.titik(TT[0], TT[1], .05);
    const H = ns ? [.2, 1.02, -.42] : V3.lerp([.2, .5, -.1], [.16, 1.12, -.05], up), yaw = ns ? 2.35 : .2, M = M4.chain(M4.T(H), M4.RY(yaw), M4.S(1.15)), S = semprot3(M); mlt = S.mulut;
    budiPintu({ x: ns ? -.16 : -.1, z: -.36, yaw: ns ? .95 : .15, t, tt: t, face: EM(t, [[ls(2), 'ngeden', { look: [.3, .3] }], [T2.se - .05, 'sombong'], [T2.ce - .05, 'ngeden', { look: [.6, 0] }]], 3), arms: { R: ke(V3.add(H, [-.03, 0, .02]), [.5, -1, 0], 2.2), L: lok(.2, .62, .1, [.9, -.3, 0]) } });
  });
  if (ns) sembur(ctx, mlt, tj, win(t, T2.ce - .05, T2.ra + .2, .1, .1), t, { r: 150, n: 16 });
  tag(ctx, 'CESSS!', win(t, T2.ce - .05, T2.ra + .1), '#9fe8ff', 540, 290, 160, .04);
});
const lantaiMakro = (col = '#e7d3b3') => { latar3d('#cdbcf0', '#e9defa'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .5), M4.RX(-Math.PI / 2), M4.S(9, 5, 1)), col, cast: false }); G3.add({ mesh: G3.mesh.rbox(8, 1.2, .2, .05), M: M4.T(0, .6, -1.3), col: '#fff6e6', line: .012 }); };
SH(T2.ra - .04, ls(3), {}, (ctx, lt, t) => {
  const cam = potong(t, [[T2.ra - .04, lht(0, .35, .1, 2.3, -.25, .22), lht(.05, .3, .1, 1.8, .12, .3), { goyang: [T2.tu, T2.tu + .18, T2.tu + .36], amp: .014 }]], ls(3));
  draw3d(ctx, cam, () => { lantaiMakro(); [[-.62, .1, .5], [-.05, .35, .62], [.55, .05, .5], [-.35, -.45, .44], [.35, -.5, .44], [.95, .5, .5], [-1.0, .55, .5]].forEach(([x, z, s], i) => { const k = easeOut(inv(T2.tu - .15 + i * .09, T2.tu + .1 + i * .09, t)); rayap3(M4.chain(M4.T(x, .02 + Math.sin(k * Math.PI) * .22, z), M4.RY(i % 2 ? .4 : 2.7), M4.S(s)), { sk: s, t, id: 50 + i, jalan: k > .5 ? .25 : 1, telentang: k, f: k > .5 ? { eyes: 'x', mouth: 'wobble' } : { eyes: 'wide', mouth: 'o' }, muka: M4.RY(0) }); }); });
  if (t < T2.tu + .5) scr(ctx, c => { for (let i = 0; i < 9; i++) uap(c, 120 + i * 105, 560 + 60 * Math.sin(i * 2 + t * 2) - (t - T2.ra) * 60, 200, .45 * (1 - inv(T2.tu, T2.tu + .5, t)), '235,248,255'); });
  tag(ctx, 'TUMBANG SEMUA', win(t, T2.tu - .05, ls(3) + .1), '#7cf0a0', 540, 290, 110, .04);
});

// ===== 3 Seminggu kemudian, Ibu naruh piring. Kaki mejanya patah. =====
const T3 = { se: wt(3, 'seminggu'), ib: wt(3, 'ibu'), na: wt(3, 'naruh'), pi: wt(3, 'piring'), ka: wt(3, 'kaki'), pa: wt(3, 'patah') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const p = easeIn(inv(T3.pa - .06, T3.pa + .3, t)), rt = inv(T3.ka, T3.pa, t), tr = easeInOut(inv(T3.ib, T3.pi + .1, t)), cam = potong(t, [[ls(3), lht(.05, .9, -.1, 3.3, -.3, .08), lht(.1, .85, -.05, 2.6, .05, .1)], [T3.ka - .06, lht(.62, .26, .3, 1.15, .35, .06), lht(.6, .26, .3, .95, .2, .04)], [T3.pa - .06, lht(.15, .84, 0, 2.6, .1, .02), lht(.2, .84, 0, 2.95, -.08, .06), { goyang: [T3.pa, T3.pa + .3], amp: .035 }]], ls(4));
  draw3d(ctx, cam, () => {
    ruangR(t); const J = mejaPatah3(.1, .05, p), sl = p * .62, pm = p >= 1 ? 1 : p, lp = V3.lerp([.1, 1.0, -.02], M4.pt(J.M, [.28, .03, .02]), tr), PM = p > 0 ? M4.chain(J.M, M4.T(.28 + sl * .55, .03, .02)) : M4.T(lp); piring3(PM, 1.25, true);
    if (rt > 0 && p <= 0) kartu3('ry:rkaki', M4.T(.64, .3, .31), .22, .22, 256, 256, c => { c.lineCap = 'round'; c.lineWidth = 13; c.strokeStyle = '#4a2a18'; c.beginPath(); c.moveTo(70, 100); c.lineTo(lerp(70, 110, rt), lerp(100, 140, rt)); if (rt > .4) c.lineTo(lerp(110, 190, rt), lerp(140, 120, rt)); c.stroke(); });
    orang({ P: IBU3, x: lerp(-.35, .1, easeOut(inv(ls(3), T3.na, t))), z: -.52, yaw: 0, t, tt: t, hop: [T3.pa + .02], hopH: .12, walk: t < T3.na ? { dist: (t - ls(3)) * .5, amp: .6 } : null, face: EM(t, [[ls(3), 'netral', { look: [.2, .6] }], [T3.pa - .05, 'kaget', { look: [.5, .7] }]], 4), arms: p > 0 ? { L: lok(.4, 1.02, .2, [.9, -.5, 0]), R: lok(.4, 1.02, .2, [.9, -.5, 0]) } : { R: ke(V3.add(lp, [.15, .02, -.03]), [.9, -.6, 0], 2.2), L: ke(V3.add(lp, [-.15, .02, -.03]), [.9, -.6, 0], 2.2) } });
  });
  if (p > 0) serpih(ctx, [.64, .3, .3], inv(T3.pa - .05, T3.pa + .7, t), { n: 14, seed: 3 });
  kalenderS(ctx, 830, 560, .8, win(t, ls(3) + .02, T3.na + .15) * clamp(inv(ls(3), T3.ib, t) + .05), null, t); tag(ctx, 'SEMINGGU KEMUDIAN', win(t, T3.se - .05, T3.na), '#ffd23a', 540, 290, 90); tag(ctx, 'KRAK...', win(t, T3.ka, T3.pa - .03), '#ffffff', 540, 290, 130, -.03); tag(ctx, 'PATAH!', win(t, T3.pa - .05, ls(4) + .1), '#ff6a5a', 540, 290, 156, .04);
});

// ===== 4 Disemprot lagi. Minggu depannya, Rani duduk. Kursinya yang ambruk. =====
const T4 = { di: wt(4, 'disemprot'), mi: wt(4, 'minggu'), ra: wt(4, 'rani'), du: wt(4, 'duduk'), ku: wt(4, 'kursinya'), am: wt(4, 'ambruk') };
SH(ls(4), T4.mi - .06, {}, (ctx, lt, t) => {
  const cam = potong(t, [[ls(4), lht(-.05, .98, -.1, 2.9, -.3, .12), lht(-.05, 1.0, -.1, 2.4, -.05, .08), { darat: 1, goyang: deret(ls(4) + .05, 5, .2), amp: .012 }]], T4.mi); let a, b;
  draw3d(ctx, cam, () => { ruangR(t); mejaPatah3(.35, .15, 1); const g = Math.sin(t * 16) * .02, H1 = [.3, 1.0 + g, .12], H2 = [-.42, .96 - g, .14]; a = semprot3(M4.chain(M4.T(H1), M4.RY(.7), M4.RX(.5), M4.S(1.15))); b = semprot3(M4.chain(M4.T(H2), M4.RY(-.7), M4.RX(.5), M4.S(1.15)), { col: '#2f7fd8' }); orang({ x: -.06, z: -.3, yaw: 0, t, face: EM(t, [[ls(4) - 1, 'ngeden', { look: [.2, .5] }]], 5), headTilt: Math.sin(t * 9) * .05, arms: { L: ke(V3.add(H2, [0, 0, -.03]), [.9, -.5, 0], 2.2), R: ke(V3.add(H1, [0, 0, -.03]), [.9, -.5, 0], 2.2) } }); });
  const k = win(t, ls(4) + .05, T4.mi, .1, .1); sembur(ctx, a.mulut, V3.add(a.mulut, [.42, -.35, .4]), k, t, { r: 150 }); sembur(ctx, b.mulut, V3.add(b.mulut, [-.42, -.35, .4]), k, t + .3, { r: 150 });
  tag(ctx, 'SEMPROT LAGI!', win(t, ls(4) - .05, T4.mi + .1), '#9fe8ff', 540, 290, 122, .04);
});
SH(T4.mi - .06, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const am = easeIn(inv(T4.am - .05, T4.am + .22, t)), du = easeInOut(inv(T4.ra, T4.du + .1, t)), wb = t > T4.ku && am <= 0 ? Math.sin(t * 34) * .03 : 0, cam = potong(t, [[T4.mi - .06, lht(0, .9, -.1, 3.3, .35, .08), lht(.1, .82, -.1, 2.5, -.12, .06)], [T4.am - .06, lht(.1, .64, 0, 2.2, .15, .04), lht(.1, .62, 0, 2.6, -.05, .1), { goyang: [T4.am + .16], amp: .04 }]], ls(5));
  draw3d(ctx, cam, () => { ruangR(t); const K = kursi3(.1, -.1, wb, { ambruk: am }); const jatuh = am, y = lerp(.45, .12, jatuh);
    if (du < 1) orang({ P: RANI3, x: lerp(-.75, .1, easeOut(inv(T4.mi - .1, T4.du - .1, t))), z: lerp(.25, .08, du), yaw: lerp(1.2, 0, inv(T4.ra - .2, T4.du - .1, t)), t, walk: t < T4.du - .15 ? { dist: (t - T4.mi) * .7, amp: .7 } : null, sit: du > .4 ? lerp(.45, .47, du) : null, face: EM(t, [[T4.mi - .1, 'lega']], 6), arms: { L: [.3, -.12], R: [.3, -.12] } });
    else orang({ P: RANI3, x: .1 + wb, z: -.04, yaw: wb * 2, t, sit: y, headTilt: wb * 2, face: EM(t, [[T4.du, 'lega'], [T4.ku + .15, 'sadar', { look: [0, .8] }], [T4.am - .02, 'meringis']], 7), arms: am > 0 ? { L: lok(.5, 1.0 + .06 * Math.sin(t * 20) * (1 - am), .2, [.9, -.3, 0]), R: lok(.5, 1.0, .2, [.9, -.3, 0]) } : { L: lok(.3, .55, .2, [.9, -.4, 0]), R: lok(.3, .55, .2, [.9, -.4, 0]) } });
  });
  if (am > 0) debu(ctx, [.1, .08, .3], inv(T4.am + .1, T4.am + .75, t)); if (am > 0) serpih(ctx, [.1, .3, .1], inv(T4.am - .02, T4.am + .75, t), { n: 20, seed: 12 });
  tag(ctx, 'MINGGU DEPANNYA', win(t, T4.mi - .05, T4.ra + .1), '#ffd23a', 540, 290, 100); tag(ctx, 'KREK... KREK...', win(t, T4.ku - .02, T4.am - .03), '#ffffff', 540, 290, 112, -.03); tag(ctx, 'AMBRUK!', win(t, T4.am - .05, ls(5) + .1), '#ff6a5a', 540, 290, 150, .04);
});

// ===== 5 Budi ngos-ngosan. "Perasaan udah mati semua!" =====
const T5 = { ng: wt(5, 'ngosngosan'), pe: wt(5, 'perasaan'), ma: wt(5, 'mati'), se: wt(5, 'semua') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const n = Math.sin(t * 7.5) * .5 + .5, cam = potong(t, [[ls(5), lht(0, .85, -.2, 3.2, .45, .02), lht(0, 1.02, -.1, 1.75, -.1, .0), { e: geserDi(ls(5), ls(6), T5.pe - .3, T5.pe + .25), hentak: [T5.se] }]], ls(6)), bc = t > T5.pe - .08, bg = 1 - easeInOut(inv(T5.pe - .3, T5.pe, t));
  draw3d(ctx, cam, () => { ruangR(t); kursi3(.95, -.55, .4, { ambruk: 1 }); mejaPatah3(-1.05, -.6, 1); for (const [x, z, r, c] of [[-.45, .2, 1.4, '#e5392f'], [.42, .28, -.4, '#2f7fd8'], [.6, .05, .8, '#e5392f']]) semprot3(M4.chain(M4.T(x, .06, z), M4.RY(r), M4.RX(Math.PI / 2)), { col: c });
    const S = orang({ x: 0, z: -.2, yaw: .05, t, pitch: lerp(.04, .5 + n * .1, bg), headPitch: -.35 * bg, bob: n * .012 * bg, face: bc ? bicara(EM(t, [[T5.pe - .1, 'cemas', { look: [0, 0] }], [T5.se - .1, 'ngeden']], 8), t, T5.pe - .05, ls(6)) : Object.assign({}, EXPR.cemas, { eyes: 'half', look: [0, .2], talk: .3 + .5 * n }), arms: { L: camp(lok(.42, .92 + .02 * Math.sin(t * 12), .25, [.9, -.5, 0]), ke([-.16, .36, .08], [.9, .2, -.2], 2), bg), R: camp(lok(.42, .92 - .02 * Math.sin(t * 12), .25, [.9, -.5, 0]), ke([.16, .36, .08], [.9, .2, -.2], 2), bg) } }); });
  tag(ctx, 'NGOS-NGOSAN', win(t, T5.ng - .1, T5.pe - .05), '#ff9a6a', 540, 290, 116); tag(ctx, 'MASIH BANYAK?!', win(t, T5.pe + .1, ls(6) + .2), '#ffd23a', 540, 290, 116, .04);
});

// ===== 6 Terus Rani naruh kotak kecil di dekat tembok. Isinya makanan rayap. =====
const T6 = { ra: wt(6, 'rani'), na: wt(6, 'naruh'), ko: wt(6, 'kotak'), te: wt(6, 'tembok'), is: wt(6, 'isinya'), ma: wt(6, 'makanan') };
const KU = [.42, 0, -1.02];
SH(ls(6), ls(7), {}, (ctx, lt, t) => {
  const tr = easeInOut(inv(ls(6), T6.ko + .1, t)), bk = backOut(inv(T6.is, T6.is + .35, t)), cam = potong(t, [[ls(6), lht(.12, .72, -.7, 2.9, -.3, .03), lht(.16, .5, -.75, 2.25, -.05, .06), { darat: 1 }], [T6.is - .06, lht(KU[0], .07, KU[2], 1.3, .3, .36), lht(KU[0] + .02, .04, KU[2] + .05, 1.02, .05, .26)]], ls(7));
  draw3d(ctx, cam, () => { ruangR(t, { colok: true }); const p = V3.lerp([.25, .75, -.62], KU, tr); umpan3(M4.chain(M4.T(p), M4.RY(lerp(-.3, 0, tr))), { buka: bk }); if (tr >= 1) bayang3(KU[0], 0, KU[2], .24, .2, .3);
    const pit = lerp(.15, 1.15, tr) * (1 - inv(T6.te, T6.is, t) * .5); if (t < T6.is) orang({ P: RANI3, x: -.12, z: -.72, yaw: .95, t, pitch: pit, headPitch: -.6 * tr, headYaw: -.45, face: EM(t, [[ls(6), 'netral', { look: [.5, .5] }], [T6.te - .1, 'licik', { look: [0, .2] }]], 9), arms: { L: ke(V3.add(p, [-.05, .1, -.14]), [.3, .3, -.2], 2.4), R: ke(V3.add(p, [-.08, .1, .14]), [.3, .3, -.2], 2.4) } });
    if (t > T6.is) for (let i = 0; i < 3; i++) { const q = easeOut(inv(T6.is + .1 + i * .16, T6.ma + .5 + i * .16, t)), x = lerp(-.35 + i * .72 - (i === 1 ? .0 : 0), KU[0] - .22 + i * .22, q); rayapDi([x, .006, KU[2] + .22 + (i === 1 ? .06 : 0)], [i === 2 ? -1 : 1, 0, -.35], [0, 1, 0], .17, { t, id: 60 + i, jalan: q < 1 ? 1 : .2, f: { eyes: i === 1 ? 'wide' : 'happy', mouth: 'grin' }, muka: M4.RY(.1) }); } });
  tag(ctx, 'KOTAK KECIL', win(t, T6.ko - .1, T6.is - .02), '#ffd23a', 540, 290, 120); tag(ctx, 'MAKANAN RAYAP', win(t, T6.ma - .1, ls(7) + .2), '#7cf0a0', 540, 290, 106, .04);
});

// ===== 7 Budi melongo: "Lah, malah dikasih makan?" =====
const T7 = { me: wt(7, 'melongo'), la: wt(7, 'lah'), ma: wt(7, 'malah'), mk: wt(7, 'makan') };
SH(ls(7), ls(8), {}, (ctx, lt, t) => {
  const cam = potong(t, [[ls(7), lht(-.32, 1.02, -.35, 1.85, .3, .02), lht(.17, .87, -.45, 3.35, .0, .06), { darat: 1, e: geserDi(ls(7), ls(8), T7.la - .3, T7.la + .2), hentak: [T7.mk] }]], ls(8)), tj = easeOut(inv(T7.la, T7.la + .2, t));
  draw3d(ctx, cam, () => { ruangR(t, { colok: true }); umpan3(M4.T(.22, 0, -.6), { buka: 1 }); for (let i = 0; i < 3; i++) rayapDi([.02 + i * .2, .006, -.38 + (i % 2) * .05], [i === 2 ? -1 : 1, 0, -.4], [0, 1, 0], .13, { t, id: 60 + i, jalan: .2 });
    const B = orang({ x: -.32, z: -.4, yaw: .35, t, tt: t, hop: [T7.la - .04], hopH: .1, headPitch: .06, face: bicara(EM(t, [[ls(7), 'kaget', { look: [.5, .5] }], [T7.ma, 'cemas', { look: [.6, .5] }]], 10), t, T7.la - .05, ls(8)), arms: { R: camp(lok(.18, .7, .2, [.9, -.4, 0]), lok(.4, .8, .3, [.9, -.6, 0]), tj), L: lok(.3, .95, .2, [.9, -.5, 0]) } }); if (tj > .6) jari3(B.hand.R, [.6, -.7, -.2], .1);
    orang({ P: RANI3, x: .7, z: -.5, yaw: -.35, t, face: EM(t, [[ls(7), 'sombong', { look: [-.6, .1] }]], 11), arms: { L: lok(.04, .72, .26, [.9, -.4, 0]), R: lok(.04, .72, .26, [.9, -.4, 0]) } }); });
  tag(ctx, 'MALAH DIKASIH MAKAN?', win(t, T7.ma - .1, ls(8) + .2), '#ffd23a', 540, 290, 82, .04);
});

// ===== 8 Jadi begini. Yang kena semprot itu cuma tukang belanjanya. Rumahnya di bawah tanah, isinya bisa ratusan ribu. / 9 Ratunya juga di sana, bertelur terus tiap hari. =====
const T8 = { ke: wt(8, 'kena'), se: wt(8, 'semprot'), cu: wt(8, 'cuma'), tu: wt(8, 'tukang'), ru: wt(8, 'rumahnya'), ta: wt(8, 'tanah'), is: wt(8, 'isinya'), ri: wt(8, 'ribu') }, T9 = { be: wt(9, 'bertelur'), ti: wt(9, 'tiap') };
const LZ = (x, y, d, dx = 0, dy = .12) => [x + dx, y + dy, d, x, y, 0, 40];
SH(ls(8), T8.ru - .06, { tr: 'match', zoomOut: { x: 560, y: 1050 } }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(8), LZ(.1, 1.98, 2.6, .3), LZ(.15, 2.05, 2.3, .1), { e: easeOut }], [T8.cu - .06, LZ(.1, 2.12, 1.6, -.35, .1), LZ(.15, 2.12, 1.4, -.1, .08), { hentak: [T8.tu] }]], T8.ru); let S;
  draw3d(ctx, cam, () => { liang3(t); const k = easeOut(inv(T8.ke - .5, T8.ke, t)); S = semprot3(M4.chain(M4.T(lerp(1.7, 1.02, k), 2.72, .35), M4.RY(-Math.PI / 2 - .2), M4.RX(.55), M4.S(2.0))); [[-.1, .22, 0], [.35, .3, 1], [.12, .1, 2]].forEach(([x, z, i]) => { const f = easeOut(inv(T8.cu - .2 + i * .12, T8.cu + .05 + i * .12, t)); rayap3(M4.chain(M4.T(x, 2.12 + Math.sin(f * Math.PI) * .12, z), M4.RY(i === 1 ? Math.PI - .4 : .4), M4.S(.3)), { sk: .3, t, id: 70 + i, telentang: 0, jalan: f > .5 ? .2 : 1, keranjang: 1, f: f > .5 ? { eyes: 'x', mouth: 'wobble' } : { eyes: 'normal', mouth: 'smile', look: [.4, 0] }, muka: f > .5 ? M4.RZ(.35) : M4.I() }); }); });
  sembur(ctx, S.mulut, [.15, 2.2, .3], win(t, T8.se - .1, T8.cu + .3, .1, .2), t, { r: 170, n: 14 });
  tag(ctx, 'YANG KENA SEMPROT', win(t, T8.ke - .1, T8.cu), '#9fe8ff', 540, 290, 92); tag(ctx, 'CUMA TUKANG BELANJA', win(t, T8.tu - .1, T8.ru + .1), '#ffd23a', 540, 290, 76, .02);
});
SH(T8.ru - .06, ls(10), {}, (ctx, lt, t) => {
  const cam = potong(t, [[T8.ru - .06, LZ(-.4, 1.85, 1.9, .1), LZ(0, .95, 2.4, 0), { e: easeOut }], [T8.is - .06, LZ(0, .4, 2.6, .4), LZ(0, .35, 4.2, 0), { e: easeOut }], [ls(9) - .02, LZ(.3, .12, 1.8, .3, .1), LZ(-.6, .08, 1.75, -.1, .14), { e: x => easeInOut(clamp(x * 1.25 - .12)) }]], ls(10));
  draw3d(ctx, cam, () => { liang3(t); if (t < ls(9) + .1) for (let i = 0; i < 46; i++) { const L = i < 40 ? i % LG.lorong.length : 0, q = ((t * .16 + i * .37) % 1), a = diLorong(L, q), b = diLorong(L, Math.min(1, q + .02)), d = V3.sub(b, a), f = V3.len(d) > .001 ? V3.norm(d) : [1, 0, 0]; let n = [-f[1], f[0], 0]; if (n[1] < 0) n = V3.mul(n, -1); rayapDi([a[0], a[1], .06 + (i % 4) * .04], f, n, .15, { t, id: i }); }
    const Q = ratu3(.2, -.0, .12, { t, s: 1.0, f: t < T9.be ? EM(t, [[ls(8), 'sombong', { look: [-.3, .1] }]], 12) : { eyes: 'half', mouth: 'smirk', look: [-.8, .3] } }); telur3R(Q.ekor, t, T9.be - .1, 9, .16); rayapDi([.78, -.02, .2], [-1, 0, 0], [0, 1, 0], .2, { t, id: 80, jalan: .2, f: { eyes: 'happy', mouth: 'smile' } }); });
  tag(ctx, 'DI BAWAH TANAH', win(t, T8.ta - .3, T8.is - .02), '#ffb46a', 540, 290, 108); tag(ctx, 'RATUSAN RIBU', win(t, T8.is + .3, ls(9)), '#ffd23a', 540, 290, 122, .04); tag(ctx, 'RATU RAYAP', win(t, ls(9) + .05, T9.be - .02), '#ffd23a', 540, 290, 122); tag(ctx, 'TELUR TIAP HARI', win(t, T9.be + .1, ls(10) + .1), '#ffffff', 540, 290, 106, .04);
});

// ===== 10 Nah, makanan di kotak itu ada racunnya, tapi pelan. Jadi sempat dibawa pulang, disuapin ke semuanya, sampai ke ratunya. =====
const TA = { ma: wt(10, 'makanan'), ra: wt(10, 'racunnya'), ta: wt(10, 'tapi'), pe: wt(10, 'pelan'), jd: wt(10, 'jadi'), di: wt(10, 'dibawa'), pu: wt(10, 'pulang'), su: wt(10, 'disuapin'), se: wt(10, 'semuanya'), sa: wt(10, 'sampai'), rt: wt(10, 'ratunya') };
SH(ls(10), TA.jd - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(10), lht(.02, .06, 0, 1.3, .4, .5), lht(-.2, .05, .28, 1.2, -.15, .14), { e: geserDi(ls(10), TA.jd, TA.ta - .25, TA.ta + .5), hentak: [TA.ra] }]], TA.jd), q = inv(TA.ta - .1, TA.jd, t);
  draw3d(ctx, cam, () => { ruangR(t, { colok: false }); umpan3(M4.T(0, 0, 0), { buka: 1, racun: t > TA.ra - .1 }); bayang3(0, 0, 0, .26, .2, .3); const x = lerp(.02, -.34, q); if (t > TA.ra) rayapDi([x, .008, .32], [-1, 0, .1], [0, 1, 0], .24, { t, id: 85, jalan: .5, f: { eyes: 'happy', mouth: 'smile' }, muka: M4.RY(-.2), bawa: RY3.racun }); rayapDi([.24, .008, .24], [-1, 0, -.2], [0, 1, 0], .2, { t, id: 86, jalan: .2, f: { eyes: 'happy', mouth: 'grin', talk: .4 + .4 * Math.sin(t * 13) }, muka: M4.RY(.1) }); });
  if (t < TA.ta) { const g = G3.project([0, .13, .02]); scr(ctx, c => glint(c, g[0] + 60, g[1] - 20, 120, t, TA.ra, .6)); } else { const g = G3.project([-.3, .5, .3]); scr(ctx, c => { c.translate(850, 620); c.scale(.72, .72); jamCepat(c, 0, 0, 1, .12 + .1 * (t - TA.ta), { col: '#7be05a' }); }); }
  tag(ctx, 'ADA RACUNNYA', win(t, TA.ra - .1, TA.ta), '#7be05a', 540, 290, 116); tag(ctx, 'TAPI PELAN...', win(t, TA.pe - .15, TA.jd + .05), '#ffffff', 540, 290, 118, .02);
});
const jalurPulang = q => q < .52 ? diLorong(0, q / .52) : diLorong(3, (q - .52) / .48);
const arahP = q => { const a = jalurPulang(q), b = jalurPulang(Math.min(1, q + .015)), c = jalurPulang(Math.max(0, q - .015)), d = V3.sub(b, c); return [a, V3.norm(d)]; };
const naikP = f => { let n = [-f[1], f[0], 0]; if (n[1] < -.05 || (Math.abs(n[1]) <= .05 && n[0] < 0)) n = V3.mul(n, -1); return n; };
SH(TA.jd - .06, ls(11), {}, (ctx, lt, t) => {
  const q = easeInOut(inv(TA.jd - .3, TA.su - .05, t)) * .52, [p, f] = arahP(Math.max(.001, q)), E = LG.ruang.e, cam = potong(t, [[TA.jd - .06, LZ(-.4, 1.85, 1.9, .3), () => LZ(p[0] + .05, p[1] - .06, 1.5, .1), { e: easeOut }], [TA.su - .06, LZ(0, 1.12, 1.6, -.3, .12), LZ(0, 1.1, 1.35, .15, .12), { hentak: [TA.se] }], [TA.sa - .06, LZ(.22, .12, 2.1, .35, .15), LZ(.3, .13, 1.5, -.05, .1), { hentak: [TA.rt] }]], ls(11));
  const sp = (x, i, at) => { const k = clamp(inv(at, at + .25, t)); rayapDi([x, 1.1, .16 + i * .03], [x < 0 ? 1 : -1, 0, 0], [0, 1, 0], .2, { t, id: 90 + i, jalan: .3, f: k > .5 ? { eyes: 'happy', mouth: 'grin', talk: .3 + .4 * Math.sin(t * 14) } : { eyes: 'wide', mouth: 'o' }, bawa: k > 0 && k < 1 ? RY3.racun : null }); };
  draw3d(ctx, cam, () => { liang3(t, { pekerja: true }); if (t < TA.su) rayapDi([p[0], p[1], .14], f, naikP(f), .22, { t, id: 85, f: { eyes: 'happy', mouth: 'smile' }, bawa: RY3.racun }); else if (t < TA.sa) { rayapDi([.02 * Math.sin(t * 9), 1.1, .3], [Math.sin(t * 5) > 0 ? 1 : -1, 0, 0], [0, 1, 0], .23, { t, id: 85, f: { eyes: 'happy', mouth: 'grin' }, bawa: RY3.racun }); sp(-.3, 0, TA.su); sp(.3, 1, TA.su + .4); sp(-.18, 2, TA.se); sp(.18, 3, TA.se + .3); }
    const kn = t > TA.sa - .1, Q = ratu3(.0, 0, .12, { t, s: 1.0, f: t > TA.rt - .05 ? { eyes: 'happy', mouth: 'grin', talk: .35 + .4 * Math.sin(t * 13) } : { eyes: 'half', mouth: 'smirk', look: [.8, 0] } }); if (kn) rayapDi([lerp(.95, .66, easeOut(inv(TA.sa - .1, TA.rt - .1, t))), 0, .2], [-1, 0, 0], [0, 1, 0], .24, { t, id: 85, jalan: t < TA.rt ? 1 : .2, f: { eyes: 'happy', mouth: 'smile' }, muka: M4.RY(-.3), bawa: t < TA.rt + .15 ? RY3.racun : null }); });
  tag(ctx, 'DIBAWA PULANG', win(t, TA.di - .1, TA.su), '#ffb46a', 540, 290, 112); tag(ctx, 'DISUAPIN SEMUA', win(t, TA.su + .05, TA.sa - .02), '#ffd23a', 540, 290, 108, .04); tag(ctx, 'SAMPAI KE RATU', win(t, TA.sa + .1, ls(11) + .1), '#7be05a', 540, 290, 110, .04);
});

// ===== 11 Kayak pesan antar. Kurirnya sendiri yang nganterin sampai ke kamar ratu. =====
const TB = { pe: wt(11, 'pesan'), ku: wt(11, 'kurirnya'), ng: wt(11, 'nganterin'), ka: wt(11, 'kamar'), ra: wt(11, 'ratu') };
SH(ls(11), ls(12), {}, (ctx, lt, t) => {
  const q = lerp(.1, .93, easeInOut(inv(ls(11) - .2, TB.ng - .1, t))), [p, f] = arahP(q), tk = t > TB.ng - .06, sak = inv(TB.ra, TB.ra + .3, t), cam = potong(t, [[ls(11), () => LZ(p[0], p[1] - .06, 1.5, .3, .1), () => LZ(p[0] + .02, p[1] - .05, 1.3, -.1, .1), { goyang: deret(ls(11), 9, .2), amp: .006 }], [TB.ng - .06, LZ(.35, .13, 2.0, .4, .12), LZ(.3, .14, 1.45, .0, .1), { hentak: [TB.ra] }]], ls(12));
  const kurir = (pp, ff, nn, jl) => { rayapDi(pp, ff, nn, .27, { t, id: 87, jalan: jl, helm: '#2fb85a', f: { eyes: 'normal', mouth: 'grin', look: [.4, 0] } }); const M = M4.chain(basisR(pp, ff, nn, .27)); G3.add({ mesh: G3.mesh.rbox(.42, .34, .36, .04), M: M4.mul(M, M4.T(-.3, .52, 0)), col: '#2fb85a', line: .008, rim: .2 }); G3.add({ mesh: G3.mesh.rbox(.3, .04, .02, .008), M: M4.mul(M, M4.T(-.3, .52, .185)), col: '#ffd23a', recv: false }); };
  draw3d(ctx, cam, () => { liang3(t); if (!tk) kurir([p[0], p[1], .16], f, naikP(f), 1.6); else { kurir([lerp(1.0, .72, easeOut(inv(TB.ng - .1, TB.ng + .35, t))), 0, .22], [-1, 0, 0], [0, 1, 0], t < TB.ng + .4 ? 1.3 : .2); }
    ratu3(.0, 0, .12, { t, s: 1.0, sakit: sak, f: sak > .4 ? { eyes: 'spiral', mouth: 'wobble' } : { eyes: 'wide', mouth: 'grin', look: [.8, 0] } }); });
  tag(ctx, 'PESAN ANTAR', win(t, TB.pe - .1, TB.ng - .02), '#7cf0a0', 540, 290, 124); tag(ctx, 'KAMAR RATU', win(t, TB.ka - .1, ls(12) + .1), '#ffd23a', 540, 290, 126, .04);
});

// ===== 12 3 bulan kemudian, rumahnya sepi. Tinggal pintu kamar mandi yang belum dicek. Jadi, -> loop =====
const TC = { bu: wt(12, 'bulan'), ru: wt(12, 'rumahnya'), se: wt(12, 'sepi'), ti: wt(12, 'tinggal'), pi: wt(12, 'pintu'), be: wt(12, 'belum'), jd: wt(12, 'jadi') };
SH(ls(12), TC.ti - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(12), LZ(0, .3, 3.6, .3), LZ(.05, .12, 2.1, -.1)]], TC.ti);
  draw3d(ctx, cam, () => { liang3(t, { pekerja: false }); const r = [[-.2, -.02], [.35, -.02], [.1, .0]]; mahkota3(M4.chain(M4.T(.12, .04, .2), M4.RZ(-1.2), M4.S(.12))); });
  scr(ctx, c => { c.fillStyle = 'rgba(30,18,40,.35)'; c.fillRect(0, 0, W, H); }); kalenderS(ctx, 540, 640, .95, win(t, ls(12) + .02, TC.ru) * clamp(inv(ls(12), TC.ru - .2, t) + .05), null, t, { n: 3, bulan: 1, col: '#2f7fd8' }); tag(ctx, '3 BULAN KEMUDIAN', win(t, ls(12) - .05, TC.ru), '#ffd23a', 540, 290, 98); tag(ctx, 'SEPI...', win(t, TC.se - .15, TC.ti + .05), '#ffffff', 540, 290, 140, .02);
});
SH(TC.ti - .06, TC.jd - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const k = inv(TC.ti - .06, TC.jd, t), cam = potong(t, [[TC.ti - .06, lht(-.12, .9, -.4, 3.7, -.2, .08), lht(.14, .94, -.55, 3.3, .08, .06)]], TC.jd), x = lerp(-1.0, -.3, k);
  draw3d(ctx, cam, () => { ruangR(t); pintuR(); orang({ x, z: lerp(.05, -.3, k), yaw: 1.05, t, walk: { dist: k * .85, amp: .8 }, headYaw: -.25, face: EM(t, [[TC.ti - .1, 'bangga'], [TC.be, 'netral', { look: [.7, 0] }]], 14), arms: { L: { swing: Math.sin(t * 7) * .5 }, R: { swing: -Math.sin(t * 7) * .5 } } }); });
  const a = G3.project([.72, 1.5, -.9]); tag(ctx, 'BELUM DICEK', win(t, TC.be - .1, TC.jd + .1), '#ffd23a', 540, 290, 116, .04);
});
SH(TC.jd - .08, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

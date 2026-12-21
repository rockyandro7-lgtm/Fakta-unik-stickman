// ---------- Mitos Rumahan: "Nutup semua aplikasi biar baterai HP awet?" (~64 dtk, tanpa CTA) ----------
// Bentuk cerita ke-46 "uji banding seharian + tersangka yang salah": HP Budi (ditutup tiap 5 menit) vs HP Rani (40 aplikasi kebuka).
// Jawaban: aplikasi di daftar lagi tidur; ditutup = dibuka dari nol, lebih berat; yang rakus layar terang mentok (sudah silau sejak frame 0).
// Loop: shot terakhir = hook dengan waktu negatif (jempol menggeser kecerahan lagi, lalu menyapu), frame terakhir = frame 0.
setTokoh(HCL.ft, HCL.s);
const HY = HCL.hy, SX = HCL.sit, K = HCL.kasurY;
const HPX = 655, HPY = 985, HPS = .68;
const TIDUR_F = { eyes: 'happy', mouth: 'flat' };
const tanganHP = (hx, hy, s) => ({ L: [hx - 150 * s - 4, hy + 70 * s], R: [hx + 152 * s, hy + 170 * s] });
const lenganHP = (px, g) => ({ L: armTo(px, 1, g.L[0], g.L[1], 1), R: armTo(px, 1, g.R[0], g.R[1], -1) });
const tanganDot = (c, g, r = 19) => { handDot(c, g.L[0], g.L[1], r); handDot(c, g.R[0], g.R[1], r); };
const jamStr = h => String(Math.floor(h)).padStart(2, '0') + '.00';
// kamar siang (env_hpcas): tokoh duduk di ranjang (kaki tertutup selimut), org = tokoh berdiri
function kamarA(ctx, t, cam, o = {}) {
  const who = o.who || 'B'; kamarBG(ctx, t, cam, { who, night: 0 }); ranjangBack(ctx, { night: 0 });
  if (o.f) { ctx.save(); ctx.beginPath(); ctx.rect(-2000, -2000, 5000, 2000 + K + 70); ctx.clip(); tokoh(ctx, t, o.P || BUDI, o.x || SX, o.f, o.a, o.flip || 1, Object.assign({ shadow: false }, o.e || {})); ctx.restore(); }
  selimutHC(ctx, 'duduk', who, 0, t);
  for (const p of o.org || []) tokoh(ctx, t, p.P, p.x, p.f, p.a, p.flip || 1, p.e || {});
  if (o.front) o.front(ctx);
}

// ===== 0 HOOK: Tiap 5 menit, Budi nutup semua aplikasi di HP-nya, biar baterainya awet. =====
const H0 = { li: wt(0, '5'), nu: wt(0, 'nutup'), se: wt(0, 'semua'), ap: wt(0, 'aplikasi'), hp: wt(0, 'hpnya'), bi: wt(0, 'biar'), ba: wt(0, 'baterainya'), aw: wt(0, 'awet') };
const SW0 = [-.15, .62, H0.nu, H0.se, H0.ap + .12, H0.hp + .2, H0.bi + .05];
function hookScene(ctx, lt, t) {
  const te = lt + 50, hx = HPX, hy = HPY + Math.sin(te * 2.2) * 4, s = HPS;
  const cam = CKS(lt, [[-2.8, { x: 500, y: 1060, z: 1.3 }], [-1.2, { x: 560, y: 1020, z: 1.45 }, ease], [0, { x: 575, y: 1005, z: 1.56 }, ease], [H0.nu, { x: 590, y: 1000, z: 1.64 }, ease], [H0.bi, { x: 560, y: 1015, z: 1.5 }, ease], [ls(1), { x: 600, y: 1000, z: 1.62 }, ease]], 1.5);
  const ph = swPh(lt, SW0), f = ph % 1, up = easeOut(inv(0, .55, f)) * (1 - easeInOut(inv(.6, 1, f)));
  const cer = lt < -1.75 ? .15 : lerp(.15, 1, easeInOut(inv(-1.75, -1.1, lt))), terang = inv(.5, 1, cer), home = lt < -.8, op = easeOut(inv(-.8, -.45, lt));
  let tl = [lerp(80, 30, up), lerp(170, -20, up)];
  if (lt < -1.05) tl = lt < -1.75 ? [70 + Math.sin(te * 11) * 16, 170 - Math.abs(Math.sin(te * 7)) * 20] : [lerp(-80, 90, easeInOut(inv(-1.75, -1.1, lt))), 150];
  else if (lt < -.5) { const q = easeInOut(inv(-1.05, -.55, lt)); tl = [lerp(90, 80, q), lerp(150, 170, q)]; }
  const g = tanganHP(hx, hy, s), tip = hpPt(hx, hy, s, tl[0], tl[1]);
  const fB = EM(lt, [[-9, 'datar', { look: [.9, .2] }], [-1.75, 'licik', { look: [.9, .1] }], [-.7, 'ngeden', { eyes: 'squint', look: [.9, 0] }], [H0.bi - .1, 'sombong', { look: [.9, 0] }], [H0.aw, 'bangga']], 1);
  kamarA(ctx, te, cam, { who: 'B', f: fB, a: lenganHP(SX, g), front: c => {
    drawHPL(c, hx, hy, s, { col: APP.caseB, t: te, terang, glowR: 640, pct: 88, jam: '10.05', redup: home ? 1 - terang : 0,
      isi: cc => { if (home) isiHome(cc, { cerah: lt > -1.85 ? cer : null }); else { cc.save(); cc.translate(0, (1 - op) * 600); isiSwitcher(cc, ph, { n: 7 }); cc.restore(); } } });
    tanganDot(c, g); jempolGaris(c, g.R, tip); } });
  if (!home && f > .08 && f < .8) { const p = toScreen(cam, hx - 20, hy - 250 * s - easeIn(f) * 300 * s); sfxS(ctx, 'WUSH', p[0] - 150, p[1], 84, Math.sin(f * Math.PI), '#fff', -.12); }
  tag(ctx, 'TIAP 5 MENIT', win(lt, H0.li - .1, H0.se + .2), '#ffd23a', 540, 300, 112);
  tag(ctx, 'BIAR AWET', win(lt, H0.ba - .1, ls(1) + .2), '#7cf0a0', 540, 300, 124, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 HP Rani? Ada 40 aplikasi kebuka dari kemarin, nggak pernah ditutup. =====
const T1 = { ad: wt(1, 'ada'), em: wt(1, '40'), ke: wt(1, 'kebuka'), km: wt(1, 'kemarin'), ng: wt(1, 'nggak'), di: wt(1, 'ditutup') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const hx = HPX, hy = HPY, s = HPS, cam = CKS(t, [[ls(1), { x: 650, y: 990, z: 2.3 }], [T1.em, { x: 650, y: 985, z: 2.45 }, ease], [T1.km, { x: 560, y: 1030, z: 1.5 }, ease], [ls(2), { x: 540, y: 1040, z: 1.42 }, ease]]);
  const g = tanganHP(hx, hy, s), m = inv(T1.ad - .3, T1.km, t);
  kamarA(ctx, t, cam, { who: 'R', P: RANI, f: EM(t, [[ls(1), 'netral', { look: [.9, .1] }], [T1.km, 'lega'], [T1.di, 'datar', { look: [.9, .1] }]], 2), a: lenganHP(SX, g),
    front: c => { drawHPL(c, hx, hy, s, { col: APP.caseR, t, pct: 100, jam: '07.00', isi: cc => isiTumpuk(cc, m) }); tanganDot(c, g);
      const bk = backOut(inv(T1.em - .05, T1.em + .25, t)); if (bk > 0) { const [bx, by] = hpPt(hx, hy, s, 150, -300); circle(c, bx, by, 46 * bk); fillStroke(c, '#ff4a3a', 7); text(c, '40', bx, by + 2, 44 * bk, '#fff', INK, 0); } } });
  tag(ctx, '40 APLIKASI', win(t, T1.em - .05, T1.ng), '#ffb45e', 540, 300, 112);
  tag(ctx, 'NGGAK PERNAH DITUTUP', win(t, T1.ng - .05, ls(2) + .2), '#fff', 540, 300, 80, .04);
});

// ===== 2 Budi ngeledek: "Tunggu aja, HP kamu yang mati duluan." =====
const T2 = { ng: wt(2, 'ngeledek'), tu: wt(2, 'tunggu'), hp: wt(2, 'hp'), ma: wt(2, 'mati'), du: wt(2, 'duluan') };
const RX = 330, RHP = [520, 1030], RHS = .45;
const gRani = tanganHP(RHP[0], RHP[1], RHS);
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 600, y: 1060, z: 1.3 }], [T2.tu, { x: 640, y: 1040, z: 1.45 }, ease], [T2.ma, { x: 620, y: 1010, z: 1.42 }, ease], [ls(3), { x: 620, y: 1000, z: 1.5 }, ease]]);
  const bx = 790, pt = easeOut(inv(T2.ng, T2.tu, t)), jb = t > T2.hp ? Math.abs(Math.sin((t - T2.hp) * 8)) * 12 : 0, hand = [lerp(760, 660 - jb, pt), lerp(1330, 1040, pt)], bp = [905, 1180];
  kamarA(ctx, t, cam, { who: 'R', P: RANI, x: RX, f: EM(t, [[ls(2), 'netral', { look: [.8, .1] }], [T2.ma, 'datar', { look: [.8, 0] }]], 3), a: lenganHP(RX, gRani),
    org: [{ P: BUDI, x: bx, flip: -1, f: EM(t, [[ls(2), 'sombong', { look: [.5, .1] }], [T2.du, 'bangga']], 4), a: { R: armTo(bx, -1, hand[0], hand[1], 1), L: armTo(bx, -1, bp[0], bp[1], -1) } }],
    front: c => { drawHPL(c, RHP[0], RHP[1], RHS, { col: APP.caseR, t, pct: 100, isi: cc => isiTumpuk(cc, 1) }); tanganDot(c, gRani, 16);
      drawHPL(c, bp[0], bp[1] - 70, .3, { col: APP.caseB, t, terang: 1, glowR: 480, isi: cc => isiSwitcher(cc, 7, { n: 7 }) }); handDot(c, bp[0], bp[1], 16); handDot(c, hand[0], hand[1], 16); line(c, hand[0], hand[1], hand[0] - 34, hand[1] - 4, 12);
      gelembung(c, 600, 740, 130, win(t, T2.hp - .1, ls(3) + .2, .2), [740, 980], gg => { gg.fillStyle = '#e6e9f2'; gg.fillRect(400, 540, 400, 400); drawHPL(gg, 600, 750, .3, { col: APP.caseR, mati: true, rot: .2 }); }, '#e6e9f2'); } });
  sfxS(ctx, 'MATI!', 720, 470, 140, win(t, T2.ma - .03, ls(3) + .2), '#ff5a3c', .07);
});

// ===== panel dua HP (3, 4, 6) =====
function panelDua(ctx, t, cam, o) {
  applyCam(ctx, cam, 1); bgSinar(ctx, '#e2f7ff', '#8fd3f0', t); ellipse(ctx, 540, 1250, 440, 40); ctx.fillStyle = 'rgba(30,60,90,.2)'; ctx.fill();
  drawHPL(ctx, 300, 960 - (o.hopB || 0), .82, { col: APP.caseB, t, terang: .75, glowR: 500, pct: o.pB, jam: o.jam, rot: o.rotB == null ? -.04 : o.rotB, isi: c => isiPersen(c, o.pB, { face: o.fB, t }) });
  drawHPL(ctx, 780, 960 - (o.hopR || 0), .82, { col: APP.caseR, t, pct: o.pR, jam: o.jam, rot: .04, isi: c => isiPersen(c, o.pR, { face: o.fR, t }) });
  text(ctx, 'BUDI', 300, 640, 64, '#7cf0a0', INK, 14); text(ctx, 'RANI', 780, 640, 64, '#ffb45e', INK, 14);
}
// ===== 3 Jam 7 pagi, dua-duanya 100 persen. =====
const T3 = { du: wt(3, 'duaduanya'), se: wt(3, '100'), pe: wt(3, 'persen') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 540, y: 960, z: 1.04 }], [ls(4), { x: 540, y: 960, z: 1.13 }, ease]]);
  const hop = t > T3.du ? Math.abs(Math.sin((t - T3.du) * 9)) * 22 * (1 - inv(T3.pe, ls(4), t)) : 0;
  panelDua(ctx, t, cam, { pB: 100, pR: 100, jam: '07.00', hopB: hop, hopR: hop, fB: EM(t, [[ls(3), 'netral'], [T3.du, 'bangga']], 5), fR: EM(t, [[ls(3), 'netral'], [T3.du, 'bangga']], 6) });
  jamDigital(ctx, '07.00', 540, 300, inv(ls(3), ls(3) + .25, t));
});
// ===== 4 Jam 12, HP Budi tinggal 55. Rani masih 72. =====
const T4 = { ja: wt(4, '12'), hp: wt(4, 'hp'), ti: wt(4, 'tinggal'), b: wt(4, '55'), ra: wt(4, 'rani'), r: wt(4, '72') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 540, y: 960, z: 1.12 }], [T4.hp, { x: 380, y: 980, z: 1.32 }, ease], [T4.ra - .1, { x: 400, y: 980, z: 1.34 }, ease], [T4.r, { x: 700, y: 980, z: 1.32 }, ease], [ls(5), { x: 640, y: 970, z: 1.24 }, ease]]);
  const pB = lerp(100, 55, easeInOut(inv(T4.ja, T4.b + .1, t))), pR = lerp(100, 72, easeInOut(inv(T4.ja, T4.r + .1, t))), sh = t > T4.b ? Math.sin(t * 34) * .03 * (1 - inv(T4.b, T4.b + .5, t)) : 0;
  panelDua(ctx, t, cam, { pB, pR, jam: '12.00', rotB: -.04 + sh, fB: EM(t, [[ls(4), 'netral'], [T4.ti, 'cemas']], 7), fR: EM(t, [[ls(4), 'netral'], [T4.r, 'lega']], 8) });
  jamDigital(ctx, jamStr(lerp(7, 12, inv(ls(4), T4.ja + .3, t))), 540, 300, 1);
});

// ===== 5 Budi makin rajin. Sekarang tiap menit, sampai jempolnya pegal. =====
const T5 = { ma: wt(5, 'makin'), se: wt(5, 'sekarang'), ti: wt(5, 'tiap'), sa: wt(5, 'sampai'), je: wt(5, 'jempolnya'), pe: wt(5, 'pegal') };
const SW5 = []; for (let x = ls(5) + .15; x < T5.sa - .2; x += .27) SW5.push(x);
SH(ls(5), T5.sa - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const hx = HPX, hy = HPY, s = HPS, cam = CKS(t, [[ls(5), { x: 560, y: 1030, z: 1.45 }], [T5.se, { x: 600, y: 1010, z: 1.68 }, ease], [T5.sa, { x: 615, y: 1000, z: 1.85 }, ease]], 3);
  const ph = swPh(t, SW5, .22), f = ph % 1, up = easeOut(inv(0, .55, f)) * (1 - easeInOut(inv(.6, 1, f)));
  const g = tanganHP(hx, hy, s), tip = hpPt(hx, hy, s, lerp(80, 30, up), lerp(170, -20, up));
  kamarA(ctx, t, cam, { who: 'B', f: EM(t, [[ls(5), 'ngeden', { eyes: 'squint', look: [.9, 0] }], [T5.se, 'ngeden', { look: [.9, 0], sweat: 1 }]], 9), a: lenganHP(SX, g),
    front: c => { drawHPL(c, hx, hy, s, { col: APP.caseB, t, terang: 1, glowR: 640, pct: 48, jam: '13.10', isi: cc => isiSwitcher(cc, ph % 5, { n: 6, i0: Math.floor(ph / 5) * 2 }) }); tanganDot(c, g); jempolGaris(c, g.R, tip); } });
  const kj = win(t, T5.ti - .1, T5.sa + .2); if (kj > 0) scr(ctx, c => { c.save(); c.translate(870, 330); const q = backOut(kj); c.scale(q, q); jamCepat(c, 0, 0, .85, (t * 2.2) % 1, { area: false }); c.restore(); });
  tag(ctx, 'MAKIN RAJIN', win(t, T5.ma - .05, T5.ti - .05), '#ffd23a', 540, 300, 110);
  tag(ctx, 'TIAP MENIT', win(t, T5.ti - .05, T5.sa + .2), '#ff9a6a', 430, 300, 106);
});
SH(T5.sa - .05, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.sa - .05, { x: 540, y: 990, z: 1.0 }], [ls(6), { x: 540, y: 960, z: 1.12 }, ease]], 4); applyCam(ctx, cam, 1); bgSinar(ctx, '#ffe1d6', '#ff9f8a', t);
  drawJempol(ctx, 540, 1150, 1.2, -.1, { merah: inv(T5.je - .1, T5.pe + .1, t), t });
  sfxS(ctx, 'NYUT', 820, 620, 110, win(t, T5.pe, ls(6) + .2), '#ff5a3c', .1); tag(ctx, 'PEGAL', win(t, T5.pe - .05, ls(6) + .2), '#ff5a3c', 540, 300, 150);
});

// ===== 6 Jam 4 sore, HP Budi 9 persen. Punya Rani masih 41. =====
const T6 = { ja: wt(6, '4'), hp: wt(6, 'hp'), b: wt(6, '9'), pu: wt(6, 'punya'), r: wt(6, '41') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 540, y: 960, z: 1.12 }], [T6.hp, { x: 380, y: 980, z: 1.34 }, ease], [T6.pu - .1, { x: 400, y: 985, z: 1.38 }, ease], [T6.r, { x: 700, y: 980, z: 1.32 }, ease], [ls(7), { x: 640, y: 970, z: 1.24 }, ease]]);
  const pB = lerp(55, 9, easeInOut(inv(T6.ja, T6.b + .1, t))), pR = lerp(72, 41, easeInOut(inv(T6.ja, T6.r + .1, t))), sh = t > T6.b ? Math.sin(t * 38) * .04 * (1 - inv(T6.b, T6.b + .7, t)) : 0;
  panelDua(ctx, t, cam, { pB, pR, jam: '16.00', rotB: -.04 + sh, fB: EM(t, [[ls(6), 'cemas'], [T6.b, 'meringis']], 10), fR: EM(t, [[ls(6), 'netral'], [T6.r, 'bangga']], 11) });
  jamDigital(ctx, jamStr(lerp(12, 16, inv(ls(6), T6.ja + .3, t))), 540, 300, 1, t > T6.b ? '#ff8a7a' : '#7cf0a0');
});

// ===== 7 Budi curiga: "Kamu diam-diam ngecas, ya?" =====
const T7 = { cu: wt(7, 'curiga'), ka: wt(7, 'kamu'), di: wt(7, 'diamdiam'), ng: wt(7, 'ngecas'), ya: wt(7, 'ya') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 580, y: 1060, z: 1.35 }], [T7.ka, { x: 590, y: 1050, z: 1.52 }, ease], [ls(8), { x: 560, y: 1040, z: 1.6 }, ease]]);
  const bx = lerp(840, 740, easeOut(inv(ls(7), T7.cu + .3, t)));
  kamarA(ctx, t, cam, { who: 'R', P: RANI, x: RX, f: EM(t, [[ls(7), 'netral', { look: [.8, 0] }], [T7.ng, 'datar', { look: [.8, 0] }]], 12), a: lenganHP(RX, gRani),
    org: [{ P: BUDI, x: bx, flip: -1, f: EM(t, [[ls(7), 'curiga', { look: [.7, .4] }]], 13) }],
    front: c => { drawHPL(c, RHP[0], RHP[1], RHS, { col: APP.caseR, t, pct: 41, jam: '16.00', isi: cc => isiTumpuk(cc, 1) }); tanganDot(c, gRani, 16);
      gelembung(c, 590, 720, 135, win(t, T7.di - .1, ls(8) + .2, .2), [720, 980], gg => { gg.fillStyle = '#e6e9f2'; gg.fillRect(400, 520, 400, 400); drawHPL(gg, 545, 720, .3, { col: APP.caseR, t, isi: cc => isiPersen(cc, 100) }); kabel(gg, [545, 812], [700, 800], [545, 900, 690, 900]); colokan(gg, 700, 790, .9, 0); }, '#e6e9f2'); } });
  tag(ctx, 'DICAS?', win(t, T7.ng - .05, ls(8) + .2), '#ffd23a', 540, 300, 140);
});

// ===== 8 Rani buka daftar pemakaian baterai. Aplikasi yang numpuk di belakang? Hampir nol semua. =====
const T8 = { bu: wt(8, 'buka'), da: wt(8, 'daftar'), ap: wt(8, 'aplikasi'), nu: wt(8, 'numpuk'), ha: wt(8, 'hampir'), no: wt(8, 'nol') };
const LS = 1.3, LY = 840, ZZPOS = j => [540 + LW * LS + 34, LY + (-LH + 172 + j * 80) * LS - 10];
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 540, y: 950, z: .98 }], [T8.ap, { x: 525, y: 955, z: 1.05 }, ease], [T8.no, { x: 510, y: 960, z: 1.1 }, ease], [ls(9), { x: 510, y: 960, z: 1.12 }, ease]]);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#fff1e0', '#ffc07a', t);
  const hl = win(t, T8.nu - .1, T8.ha + .2), sl = t > T8.ha;
  const rows = [0, 3, 5, 1, 6].map((i, j) => ({ i, k: inv(T8.da + j * .12, T8.da + j * .12 + .3, t), bar: .03 + (j % 2) * .02, pct: j % 2, hl, face: sl ? TIDUR_F : null }));
  drawHPL(ctx, 540, LY, LS, { col: APP.caseR, t, pct: 41, jam: '16.00', isi: c => isiBaterai(c, rows, { t }) });
  if (sl) for (let j = 0; j < 5; j++) { const [zx, zy] = ZZPOS(j); drawZzz(ctx, zx + 10, zy, .8, t + j * .37); }
  tag(ctx, 'HAMPIR 0%', win(t, T8.ha - .05, ls(9) + .2), '#7cf0a0', 540, 300, 130);
});

// ===== 9 Di HP Budi, yang paling rakus layarnya. Terangnya mentok dari pagi, kayak senter. =====
const T9 = { hp: wt(9, 'hp'), ra: wt(9, 'rakus'), la: wt(9, 'layarnya'), te: wt(9, 'terangnya'), me: wt(9, 'mentok'), ka: wt(9, 'kayak'), se: wt(9, 'senter') };
SH(ls(9), T9.te - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 540, y: 950, z: .98 }], [T9.ra, { x: 525, y: 945, z: 1.06 }, ease], [T9.te, { x: 510, y: 940, z: 1.12 }, ease]]);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#e2f7ff', '#8fd3f0', t);
  const L = easeOut(inv(T9.ra - .1, T9.la + .25, t));
  const rows = [{ i: 'layar', k: inv(ls(9) + .1, ls(9) + .4, t), bar: L, pct: 64 * L, col: '#ff4a3a', hl: win(t, T9.la - .1, T9.te + .5), face: t > T9.ra - .05 ? EM(t, [[T9.ra - .05, 'licik']], 14) : null }].concat([2, 4, 7].map((i, j) => ({ i, k: inv(ls(9) + .25 + j * .1, ls(9) + .55 + j * .1, t), bar: .03, pct: 1 })));
  drawHPL(ctx, 540, LY, LS, { col: APP.caseB, t, terang: .5, glowR: 520, pct: 9, jam: '16.00', isi: c => isiBaterai(c, rows, { t }) });
  tag(ctx, 'LAYAR', win(t, T9.la - .05, T9.te), '#ff9a6a', 540, 300, 150);
});
SH(T9.te - .05, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const hx = HPX, hy = HPY, s = HPS, cam = CKS(t, [[T9.te - .05, { x: 650, y: 990, z: 2.1 }], [T9.me + .25, { x: 655, y: 985, z: 2.3 }, ease], [T9.ka, { x: 560, y: 1020, z: 1.45 }, ease], [ls(10), { x: 560, y: 1010, z: 1.5 }, ease]]);
  const sen = easeOut(inv(T9.ka - .05, T9.se + .2, t)), v = lerp(.72, 1, easeOut(inv(T9.te, T9.me + .1, t)));
  const g = tanganHP(hx, hy, s), tip = hpPt(hx, hy, s, t < T9.ka ? -110 + 220 * v : 80, t < T9.ka ? 150 : 170);
  kamarA(ctx, t, cam, { who: 'B', f: EM(t, [[T9.te - .05, 'licik', { eyes: 'squint', look: [.9, 0] }], [T9.se, 'kaget', { look: [.9, -.2] }]], 15), a: lenganHP(SX, g),
    front: c => { drawHPL(c, hx, hy, s, { col: APP.caseB, t, terang: 1, glowR: 640, pct: 9, isi: cc => isiHome(cc, { cerah: v }) }); tanganDot(c, g); jempolGaris(c, g.R, tip); } });
  if (sen > 0) gelapLayar(ctx, cam, .8 * sen, { lights: [[hx, hy, 260, .9]], cone: { x: hx + 40, y: hy - 150 * s, tx: 1000, ty: 520, r: 260 * sen, k: .95 } });
  tag(ctx, 'MENTOK', win(t, T9.me - .05, T9.ka), '#ffd23a', 540, 300, 140); tag(ctx, 'KAYAK SENTER', win(t, T9.se - .05, ls(10) + .2), '#fff', 540, 300, 104);
});

// ===== dunia di dalam HP (10, 11) =====
const BX = 400, BS = 1.35, BEDS = [[700, 0], [960, 3], [1220, 5]];   // ranjang susun: [y dasar, ikon]
function duniaHP(ctx, t, cam) { applyCam(ctx, cam, 1); bgSinar(ctx, '#4a59a8', '#1b2150', t); ctx.fillStyle = '#2a336e'; ctx.fillRect(-1500, 1220, 4200, 1400); line(ctx, -1500, 1220, 2700, 1220, 8);
  for (const x of [BX - 214, BX + 214]) { rrect(ctx, x - 14, 470, 28, 760, 10); fillStroke(ctx, '#c68a55', 7); } }
const bedIcon = y => [BX - 76 * BS, y - 120 * BS];
// ===== 10 Jadi begini. Aplikasi di daftar itu lagi tidur, hampir nggak makan baterai. =====
const T10 = { be: wt(10, 'begini'), ap: wt(10, 'aplikasi'), ti: wt(10, 'tidur'), ha: wt(10, 'hampir'), ba: wt(10, 'baterai') };
SH(ls(10), ls(11), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 540, y: 960, z: 1.0 }], [T10.ti, { x: 480, y: 1020, z: 1.12 }, ease], [T10.ha, { x: 600, y: 960, z: 1.06 }, ease], [ls(11), { x: 620, y: 950, z: 1.08 }, ease]]);
  duniaHP(ctx, t, cam);
  BEDS.forEach(([y, i], j) => { kasurApp(ctx, BX, y, BS, { i, t, face: TIDUR_F }); const [zx, zy] = bedIcon(y); drawZzz(ctx, zx + 30, zy - 50, .8, t + j * .4); });
  drawBaterai(ctx, 840, 600, .62, { fill: .96, face: EM(t, [[ls(10), 'netral'], [T10.ha, 'lega']], 16), t });
  tag(ctx, 'LAGI TIDUR', win(t, T10.ti - .05, T10.ha), '#9fd3ff', 540, 300, 124); tag(ctx, 'NYARIS 0%', win(t, T10.ha - .05, ls(11) + .2), '#7cf0a0', 540, 300, 124, .04);
});
// ===== 11 Kalau ditutup, nanti dibukanya dari nol, kerjanya malah lebih berat. =====
const T11 = { di: wt(11, 'ditutup'), db: wt(11, 'dibukanya'), no: wt(11, 'nol'), ke: wt(11, 'kerjanya'), be: wt(11, 'berat') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 560, y: 980, z: 1.05 }], [T11.db, { x: 520, y: 960, z: 1.1 }, ease], [T11.ke, { x: 480, y: 900, z: 1.16 }, ease], [ls(12), { x: 470, y: 890, z: 1.2 }, ease]], 2 + 6 * inv(T11.ke, T11.be, t));
  duniaHP(ctx, t, cam);
  const fly = easeIn(inv(T11.di - .05, T11.di + .45, t)), back = inv(T11.db, T11.no + .35, t), kerja = inv(T11.db, T11.be + .2, t);
  kasurApp(ctx, BX, BEDS[0][0], BS, { i: 0, t, face: TIDUR_F }); kasurApp(ctx, BX, BEDS[2][0], BS, { i: 5, t, face: TIDUR_F });
  kasurApp(ctx, BX, BEDS[1][0], BS, { i: 3, kosong: true });
  const [ix, iy] = bedIcon(BEDS[1][0]);
  if (t < T11.db) { if (fly < 1) drawIkon(ctx, ix + fly * 300, iy - fly * 1100, 34 * BS, 3, { rot: -.12 + fly * 2.4, face: fly > 0 ? EXPR.kaget : TIDUR_F, t }); if (t < T11.di - .05) drawZzz(ctx, ix + 30, iy - 50, .8, t); }
  else if (back < .97) { const R = rng(9); for (let q = 0; q < 9; q++) { const p = easeInOut(inv(q * .05, .55 + q * .045, back)), sx = ix + (R() - .5) * 700, sy = iy - 200 - R() * 500, tx = ix + ((q % 3) - 1) * 31, ty = iy + (Math.floor(q / 3) - 1) * 31; rrect(ctx, lerp(sx, tx, p) - 16, lerp(sy, ty, p) - 16, 32, 32, 7); fillStroke(ctx, ikonOf(3)[0], 4); } }
  else drawIkon(ctx, ix, iy, 34 * BS, 3, { rot: -.12, face: EXPR.ngeden, t });
  const js = easeInOut(win(t, T11.di - .25, T11.di + .55, .2)); if (js > 0) drawJempol(ctx, lerp(820, 640, js), lerp(1500, 1120, js) - fly * 120, .6, -.5, {});
  const sh = kerja > 0 && kerja < 1 ? Math.sin(t * 40) * 5 * kerja : 0;
  drawChip(ctx, 850 + sh, 1040, .62, { face: EM(t, [[ls(11), 'netral'], [T11.db, 'ngeden', { sweat: 1 }]], 17), t, label: 'CPU' });
  if (kerja > 0) for (let q = 0; q < 3; q++) { const p = (t * 1.3 + q / 3) % 1; uap(ctx, 760 + q * 90, 930 - p * 140, 30 + 26 * p, .7 * (1 - p) * kerja); }
  drawBaterai(ctx, 840, 600, .62, { fill: lerp(.96, .78, easeInOut(inv(T11.db, T11.be + .3, t))), face: EM(t, [[ls(11), 'lega'], [T11.db + .1, 'kaget'], [T11.be, 'cemas']], 18), t });
  tag(ctx, 'DARI NOL', win(t, T11.no - .1, T11.ke), '#ffd23a', 540, 300, 140); tag(ctx, 'LEBIH BERAT', win(t, T11.be - .05, ls(12) + .2), '#ff9a6a', 540, 300, 124, .04);
});

// ===== 12 Kayak nasi sisa dibuang, terus tiap lapar masak beras lagi dari awal. =====
const T12 = { na: wt(12, 'nasi'), di: wt(12, 'dibuang'), te: wt(12, 'terus'), la: wt(12, 'lapar'), ma: wt(12, 'masak'), br: wt(12, 'beras'), aw: wt(12, 'awal') };
const KY = 1500, BUX = 360;
SH(ls(12), T12.te - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 540, y: 1020, z: 1.25 }], [T12.di, { x: 580, y: 1040, z: 1.38 }, ease], [T12.te, { x: 590, y: 1040, z: 1.42 }, ease]]);
  dapurBack(ctx, t, cam, { jam: 12 }); const tilt = easeInOut(inv(T12.di - .15, T12.di + .25, t)), bw = [lerp(560, 640, tilt), lerp(1160, 1080, tilt)];
  tokoh(ctx, t, BUDI, BUX, EM(t, [[ls(12), 'netral', { look: [.9, .1] }], [T12.di, 'datar', { look: [.9, .3] }]], 19), { R: armTo(BUX, 1, bw[0], bw[1] + 20, -1, { y: KY }), L: armTo(BUX, 1, bw[0] - 60, bw[1] + 30, 1, { y: KY }) }, 1, { y: KY });
  dapurMeja(ctx); drawTongA(ctx, 760, DAPUR.top + 4, .62, tilt);
  ctx.save(); ctx.translate(bw[0], bw[1]); ctx.rotate(tilt * 2.1); drawBowl(ctx, 0, 40, .9, 1 - inv(.55, .9, tilt)); ctx.restore(); handDot(ctx, bw[0], bw[1] + 20, 17); handDot(ctx, bw[0] - 60, bw[1] + 30, 17);
  const fall = inv(T12.di + .05, T12.di + .45, t); if (fall > 0 && fall < 1) { ellipse(ctx, lerp(720, 760, fall), lerp(1110, 1250, easeIn(fall)), 60, 40); fillStroke(ctx, '#fffdf2', 6); }
  sfxS(ctx, 'BUANG', 760, 420, 120, win(t, T12.di, T12.te + .2), '#fff', -.06);
});
SH(T12.te - .05, ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T12.te - .05, { x: 520, y: 1030, z: 1.32 }], [T12.ma, { x: 540, y: 1040, z: 1.4 }, ease], [ls(13), { x: 560, y: 1040, z: 1.46 }, ease]]);
  dapurBack(ctx, t, cam, { jam: 12, fast: 1 }); const po = easeOut(inv(T12.ma - .2, T12.br, t)), sk = [lerp(640, 590, po), lerp(1220, 1000, po)];
  tokoh(ctx, t, BUDI, 790, EM(t, [[T12.te - .05, 'cemas', { look: [-.9, .2] }], [T12.ma, 'ngeden', { look: [-.9, .4], sweat: 1 }]], 20), { R: armTo(790, -1, sk[0] + 60, sk[1] - 40, 1, { y: KY }), L: armTo(790, -1, sk[0] + 40, sk[1] + 90, -1, { y: KY }) }, -1, { y: KY });
  dapurMeja(ctx); drawRiceCooker(ctx, 400, DAPUR.top + 4, .8, { lid: 1, t, face: EM(t, [[T12.te, 'kaget']], 21) });
  drawSack(ctx, sk[0], sk[1] + 120, .8, { rot: -po * 1.35, label: 'BERAS', t });
  if (po > .7) for (let q = 0; q < 14; q++) { const p = (t * 1.8 + q / 14) % 1; ellipse(ctx, lerp(510, 440, p) + Math.sin(q * 3) * 14, lerp(980, 1110, p), 7, 4, .4); ctx.fillStyle = '#fffdf2'; ctx.fill(); }
  handDot(ctx, sk[0] + 60, sk[1] - 40, 17); handDot(ctx, sk[0] + 40, sk[1] + 90, 17);
  sfxS(ctx, 'KRUCUK', 900, 1500 - 300, 90, win(t, T12.la, T12.ma), '#ffd23a', .1);
  const kj = win(t, T12.ma - .1, ls(13) + .2); if (kj > 0) scr(ctx, c => { c.save(); c.translate(870, 330); const q = backOut(kj); c.scale(q, q); jamCepat(c, 0, 0, .8, (t * 1.6) % 1, { area: false }); c.restore(); });
  tag(ctx, 'DARI AWAL', win(t, T12.br - .1, ls(13) + .2), '#ffd23a', 430, 300, 120);
});

// ===== 13 Sekarang layar Budi udah redup. Tapi jempolnya udah kebiasaan, (loop) =====
const T13 = { la: wt(13, 'layar'), re: wt(13, 'redup'), ta: wt(13, 'tapi') };
SH(ls(13), T13.ta - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const hx = HPX, hy = HPY, s = HPS, cam = CKS(t, [[ls(13), { x: 600, y: 1030, z: 1.25 }], [T13.re, { x: 620, y: 1020, z: 1.36 }, ease], [T13.ta, { x: 600, y: 1020, z: 1.42 }, ease]]);
  const g = tanganHP(hx, hy, s), rx = 905, th = easeOut(inv(T13.re - .1, T13.re + .25, t));
  kamarA(ctx, t, cam, { who: 'B', f: EM(t, [[ls(13), 'lega', { look: [.9, 0] }]], 22), a: lenganHP(SX, g),
    org: [{ P: RANI, x: rx, flip: -1, f: EM(t, [[ls(13), 'netral', { look: [.6, .2] }], [T13.re, 'bangga']], 23), a: { R: armTo(rx, -1, rx - 120, lerp(1300, 960, th), 1), L: idleArms(t).L } }],
    front: c => { drawHPL(c, hx, hy, s, { col: APP.caseB, t, pct: 100, jam: '07.00', redup: .85, isi: cc => isiHome(cc) }); tanganDot(c, g); jempolGaris(c, g.R, hpPt(hx, hy, s, 80, 170));
      const hp = [rx - 120, lerp(1300, 960, th)]; handDot(c, hp[0], hp[1], 17); if (th > .5) line(c, hp[0], hp[1], hp[0], hp[1] - 40, 13); } });
  tag(ctx, 'REDUP', win(t, T13.re - .05, T13.ta), '#9fd3ff', 540, 300, 140);
});
SH(T13.ta - .05, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

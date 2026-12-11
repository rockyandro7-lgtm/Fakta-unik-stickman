// ---------- Mitos Rumahan: "Kecoak terbang ngincer orang yang takut?" (~66 dtk, tanpa CTA) ----------
// Resep v8 (11-12-2026): hewan kecil di rumah. Keyakinan: kecoak tahu siapa yang takut lalu mengincarnya. Jawaban: kecoak kaget karena angin (bulu halus di ujung badan),
// loncat dan meluncur lurus seperti pesawat kertas; yang paling dekat sambil ngibas yang ketabrak. Loop: shot terakhir = hook dengan waktu negatif (Budi ambil sapu, ayun, kecoak lepas).
// Latar: ruang tengah malam (rumahBG env_jemur, tanpa hujan). Kacamata hitam lewat o.shades (env_kecoak), helm = hatHelm (env_ikan), sapu = drawSapu (env_semut).
const SHOTS = [];
const easeInOut = x => x * x * (3 - 2 * x);
const BUDI = { cols: ['#2f9b5a', '#2f9b5a'], hat: 'tuft', hatCol: INK, belt: false };
const BUDI_H = { cols: ['#2f9b5a', '#2f9b5a'], hat: hatHelm, belt: false };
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
const tag = (ctx, str, k, col = '#ffd23a', x = 540, y = 300, size = 104, rot = -.05) => scr(ctx, c => popText(c, str, x, y, size, k, col, INK, rot));
const sfxS = (ctx, ...a) => scr(ctx, c => sfxText(c, ...a));
const win = (t, a, b, f = .15) => inv(a, a + f, t) * (1 - inv(b - .1, b, t));
const handDot = (c, x, y, r = 15) => { circle(c, x, y, r); c.fillStyle = INK; c.fill(); };

const FT = JL.feet, S = 600, BX = KCL.budi, RX = KCL.rani, IX = KCL.ibu, SPOT = KCL.spot;
const armTo = (px, flip, wx, wy, bend = 1, py = FT) => reach(px, py, S, flip, wx, wy, bend);
const headPos = (px, flip, lean = 0) => [px + flip * S * .765 * Math.sin(lean), FT - S * .765 * Math.cos(lean)];
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: FT, s: S, flip, armLen: 1.35, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// ===== ruang tengah malam. o: { fB, armsB, bx, bflip, bExtra, bP (preset Budi), fR, armsR, rx, rflip, rExtra, fI, armsI, ix, iflip, iExtra, wall, front }
function ruang(ctx, t, cam, o = {}) {
  rumahBG(ctx, t, cam, { rain: 0, night: .6, jam: 9 });
  if (o.wall) o.wall(ctx);
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, o.iflip || 1, o.iExtra || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, o.rflip || -1, o.rExtra || {});
  if (o.fB) tokoh(ctx, t, o.bP || BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, o.bflip || 1, o.bExtra || {});
  if (o.front) o.front(ctx);
}
// gelembung pikiran bundar (isi digambar di koordinat dunia; dipotong lingkaran)
function gelembung(ctx, x, y, r, k, tailTo, draw) {
  if (k <= 0) return; const sc = backOut(clamp(k)); ctx.save();
  if (tailTo) { const [tx, ty] = tailTo; for (const [q, rr] of [[.55, 22], [.75, 14]]) { circle(ctx, lerp(x, tx, q), lerp(y, ty, q), rr * sc); fillStroke(ctx, '#fff8e6', 6); } }
  ctx.translate(x, y); ctx.scale(sc, sc); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff8e6', 9); ctx.save(); circle(ctx, 0, 0, r - 8); ctx.clip(); ctx.translate(-x, -y); draw(ctx); ctx.restore(); ctx.restore();
}
// sapu di tangan: genggaman (hx,hy), sudut rot (drawSapu: rot 0 = ijuk ke bawah). Ujung ijuk = sapuTip.
const SAPU_S = .95;
const sapuTip = (hx, hy, rot) => [hx - Math.sin(rot) * 270 * SAPU_S, hy + Math.cos(rot) * 270 * SAPU_S];
const sapuRotTo = (hx, hy, tx, ty) => Math.atan2(-(tx - hx), ty - hy);
// kecoak menempel di wajah (tampak atas, kepala ke atas)
const kecoakWajah = (c, hp, t, o = {}) => drawKecoak(c, hp[0] + (o.dx || 0), hp[1] + (o.dy || 8), o.s || .9, Object.assign({ t, rot: (o.rot || 0) + Math.sin(t * 7) * .12, walk: .6, face: 'kaget' }, o));
const kecoakTembok = (c, t, o = {}) => drawKecoak(c, (o.at || SPOT)[0], (o.at || SPOT)[1], o.s || .75, Object.assign({ t, rot: o.rot == null ? -.5 : o.rot, walk: o.walk || 0, face: o.face || 'netral', shadow: true }, o));

// ===== 0 HOOK: Kecoak ini terbang lurus ke muka Budi. (waktu negatif = Budi ambil sapu, ayun ke tembok, kecoak lepas) =====
const H0 = { ke: wt(0, 'kecoak'), te: wt(0, 'terbang'), lu: wt(0, 'lurus'), mu: wt(0, 'muka'), bu: wt(0, 'budi') };
const HL = -.95, HIT = H0.mu;                 // kecoak lepas di HL, sampai di muka Budi di HIT
const HFACE = headPos(BX, 1);
function hookRoach(lt) {
  if (lt < HL) return { p: [SPOT[0], SPOT[1], -.5], s: .62, fly: 0, on: 'wall' };
  if (lt < HIT) { const u = easeIn(inv(HL, HIT, lt)) * .35 + inv(HL, HIT, lt) * .65; const p = lintas([SPOT[0] - 10, SPOT[1] + 10], [HFACE[0] + 14, HFACE[1] + 6], u, 70); return { p, s: lerp(.75, 1.35, u), fly: 1, on: 'air', u }; }
  return { p: [HFACE[0] + 14, HFACE[1] + 6, 0], s: 1.0, fly: clamp(1 - (lt - HIT) * 4), on: 'face' };
}
function hookScene(ctx, lt, t) {
  const cam = CKS(lt, [[-2.6, { x: 560, y: 1000, z: 1.12 }], [HL - .3, { x: 600, y: 980, z: 1.22 }, ease], [0, { x: 560, y: 1010, z: 1.38 }, easeOut], [HIT, { x: 430, y: 1060, z: 1.58 }, easeIn], [ls(1), { x: 470, y: 1060, z: 1.45 }, ease]], 1.5);
  // sapu: tergeletak di tembok -> diambil (-1.8) -> diangkat -> diayun kena tembok (HL - .1) -> diturunkan ketakutan
  const rest = [BX + 150, FT - 40], grab = inv(-2.0, -1.6, lt), lift = easeOut(inv(-1.6, -1.25, lt)), sw = easeIn(inv(-1.25, HL - .08, lt)), back = easeOut(inv(HL + .2, 0, lt));
  const hand = lt < -2.0 ? null : [lerp(lerp(rest[0], BX + 90, grab), BX + 110, lift) + back * 30, lerp(lerp(rest[1] - 160, 1200, grab), 960, lift) + sw * 40 + back * 270];
  const hit = SPOT, rot = lt < -2.0 ? .2 : lerp(lerp(lerp(.2, -2.9, lift), sapuRotTo(hand[0], hand[1], hit[0], hit[1]), sw), -1.2, back);
  const R = hookRoach(lt), scream = lt > HIT - .1;
  const fB = EM(lt, [[-9, 'curiga', { look: [.8, -.4] }], [-1.6, 'ngeden', { look: [.8, -.4] }], [HL + .1, 'kaget', { look: [.8, -.3] }], [HIT - .1, 'meringis']], 1);
  ruang(ctx, t, cam, {
    wall: c => { if (R.on === 'wall') kecoakTembok(c, lt, { walk: lt > -2.4 && lt < -1.4 ? .6 : 0 }); },
    fB, bExtra: { lean: scream ? -.06 + Math.sin(lt * 30) * .02 : 0 },
    armsB: hand ? { R: armTo(BX, 1, hand[0], hand[1], -1), L: scream ? armTo(BX, 1, BX - 160, 960 + Math.sin(lt * 26) * 50, 1) : idleArms(t).L } : idleArms(t),
    front: c => {
      if (hand) { drawSapu(c, hand[0], hand[1], SAPU_S, rot); handDot(c, hand[0], hand[1]); } else drawSapu(c, rest[0], rest[1] - 160, SAPU_S, .2);
      if (R.on === 'air') { jejakTerbang(c, SPOT[0], SPOT[1], R.p[0], R.p[1], .8); drawKecoak(c, R.p[0], R.p[1], R.s, { t: lt, rot: R.p[2], fly: R.fly, face: 'kaget' }); }
      if (R.on === 'face') kecoakWajah(c, HFACE, lt, { s: 1.0, fly: R.fly });
    },
  });
  sfxS(ctx, 'TAK!', 760, 640, 100, win(lt, HL - .12, HL + .5, .08), '#fff', -.1);
  sfxS(ctx, 'BRRRT', 780, 820, 84, win(lt, HL, H0.lu, .1), '#ffd23a', .1);
  sfxS(ctx, 'AAAA!', 300, 560, 120, win(lt, HIT - .05, ls(1) + .2, .1), '#ff5a3c', -.08);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Rani ngakak: "Kecoak itu tahu siapa yang paling takut. Makanya kamu yang diincer." =====
const T1 = { ng: wt(1, 'ngakak'), ke: wt(1, 'kecoak'), ta: wt(1, 'tahu'), pa: wt(1, 'paling'), tk: wt(1, 'takut'), ma: wt(1, 'makanya'), ka: wt(1, 'kamu'), di: wt(1, 'diincer') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 640, y: 1040, z: 1.12 }], [T1.ke, { x: 660, y: 1020, z: 1.08 }, easeOut], [T1.ma, { x: 620, y: 1040, z: 1.12 }, ease], [ls(2), { x: 600, y: 1050, z: 1.18 }, ease]]);
  const flail = Math.sin(t * 24), point = easeOut(inv(T1.ka - .2, T1.ka + .1, t));
  ruang(ctx, t, cam, {
    fB: EM(t, [[ls(1), 'meringis'], [T1.ka, 'cemas', { look: [.8, 0] }]], 2), bExtra: { lean: -.04 + flail * .015 },
    armsB: { L: armTo(BX, 1, BX - 150, 980 + flail * 50, 1), R: armTo(BX, 1, BX + 140, 990 - flail * 50, -1) },
    rx: RX, fR: EM(t, [[ls(1), 'bangga', { look: [-.6, -.2] }], [T1.ke, 'sombong', { look: [-.8, 0] }], [T1.ka, 'licik', { look: [-.9, 0] }]], 3),
    rExtra: { lean: t < T1.ke ? Math.sin(t * 18) * .03 - .04 : 0 },
    armsR: t < T1.ke ? { L: armTo(RX, -1, RX - 40, 1250, 1), R: armTo(RX, -1, RX + 40, 1250, -1) } : { L: armTo(RX, -1, lerp(RX - 90, RX - 200, point), lerp(1250, 1060, point), 1), R: idleArms(t).R },
    front: c => { kecoakWajah(c, HFACE, t, { s: 1.0 });
      gelembung(c, 700, 620, 170, win(t, T1.ke - .1, T1.ma + .1, .2), [RX - 30, 960], g => { drawRadar(g, 700, 620, 150, { t, blip: [-.45, .3] }); drawKecoak(g, 700, 620, .45, { t, rot: -2.2, face: 'netral' }); text(g, 'TAKUT', 610, 730, 34, KCP.bad, INK, 6); });
    },
  });
  sfxS(ctx, 'HAHAHA', 820, 640, 90, win(t, T1.ng - .1, T1.ke + .2), '#ffd23a', .08);
  tag(ctx, 'DIINCER!', win(t, T1.di - .05, ls(2) + .2), '#ff5a3c', 540, 300, 104);
});

// ===== 2 Budi pura-pura berani. Kacamata hitam, dada dibusungin, sapu diayun ke tembok. =====
const T2 = { pu: wt(2, 'purapura'), be: wt(2, 'berani'), ka: wt(2, 'kacamata'), hi: wt(2, 'hitam'), da: wt(2, 'dada'), di: wt(2, 'dibusungin'), sa: wt(2, 'sapu'), ay: wt(2, 'diayun'), te: wt(2, 'tembok') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 520, y: 1040, z: 1.2 }], [T2.ka, { x: 420, y: 1060, z: 1.55 }, ease], [T2.da, { x: 460, y: 1080, z: 1.3 }, ease], [T2.sa, { x: 600, y: 1000, z: 1.15 }, ease], [ls(3), { x: 620, y: 980, z: 1.2 }, ease]]);
  const shades = easeOut(inv(T2.ka - .1, T2.hi, t)), puff = easeInOut(inv(T2.da, T2.di + .3, t));
  const lift = easeOut(inv(T2.sa - .3, T2.ay, t)), sw = easeIn(inv(T2.ay, T2.te, t));
  const hand = [lerp(BX + 90, BX + 110, lift), lerp(1200, 960, lift) + sw * 40];
  const rot = lerp(lerp(.2, -2.9, lift), sapuRotTo(hand[0], hand[1], SPOT[0], SPOT[1]), sw);
  const glassesHand = t > T2.ka - .3 && t < T2.hi + .3;
  ruang(ctx, t, cam, {
    wall: c => kecoakTembok(c, t, { face: t > T2.te ? 'kaget' : 'netral' }),
    fB: EM(t, [[ls(2), 'sombong', { look: [.8, -.2] }], [T2.da, 'bangga', { look: [.6, -.4] }], [T2.sa, 'ngeden', { look: [.8, -.4] }]], 4),
    bExtra: { shades, lean: -.09 * puff * (1 - lift), headTilt: -.06 * puff },
    armsB: { R: armTo(BX, 1, hand[0], hand[1], -1), L: glassesHand ? armTo(BX, 1, BX + 70, 1090, 1) : puff > .1 && lift < .5 ? armTo(BX, 1, BX + 50, 1290, 1) : idleArms(t).L },
    front: c => { drawSapu(c, hand[0], hand[1], SAPU_S, rot); handDot(c, hand[0], hand[1]); if (puff > 0 && lift < .5) { c.save(); c.globalAlpha = puff * (1 - lift * 2); for (let i = 0; i < 3; i++) glint(c, BX + 60 + i * 30, 1250 - i * 40, 26, t, T2.di + i * .1, .5); c.restore(); } },
  });
  tag(ctx, 'BERANI', win(t, T2.be - .05, T2.ka + .1), '#ffd23a', 540, 300, 110);
  sfxS(ctx, 'TAK!', 780, 640, 100, win(t, T2.te - .05, ls(3) + .2, .08), '#fff', -.1);
});

// ===== 3 Kecoaknya loncat, terbang lagi. Ke muka Budi. =====
const T3 = { ke: wt(3, 'kecoaknya'), lo: wt(3, 'loncat'), te: wt(3, 'terbang'), la: wt(3, 'lagi'), mu: wt(3, 'muka'), bu: wt(3, 'budi') };
const HF2 = headPos(BX, 1, -.04);
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 680, y: 960, z: 1.6 }], [T3.te, { x: 600, y: 1000, z: 1.3 }, ease], [T3.mu, { x: 440, y: 1060, z: 1.55 }, ease], [ls(4), { x: 440, y: 1070, z: 1.5 }, ease]]);
  const jump = inv(T3.lo, T3.te, t), fl = inv(T3.te, T3.mu, t), onFace = t >= T3.mu;
  const jp = [SPOT[0] + jump * 20, SPOT[1] - Math.sin(Math.PI * jump) * 60];
  const R = fl > 0 && !onFace ? lintas([SPOT[0] + 20, SPOT[1]], [HF2[0] + 14, HF2[1] + 6], fl, 70) : null;
  const sh = 1 - inv(T3.mu + .05, T3.mu + .5, t);
  ruang(ctx, t, cam, {
    wall: c => { if (fl <= 0) drawKecoak(c, jp[0], jp[1], .62 + jump * .1, { t, rot: -.5, face: 'kaget', fly: jump * .7, shadow: true }); },
    fB: EM(t, [[ls(3), 'sombong', { look: [.9, -.5] }], [T3.lo, 'kaget', { look: [.9, -.5] }], [T3.mu - .1, 'meringis']], 5),
    bExtra: { shades: sh, lean: onFace ? -.06 + Math.sin(t * 30) * .02 : -.02 },
    armsB: onFace ? { L: armTo(BX, 1, BX - 160, 960 + Math.sin(t * 26) * 50, 1), R: armTo(BX, 1, BX + 160, 980 - Math.sin(t * 26) * 50, -1) } : { R: armTo(BX, 1, BX + 140, 1220, -1), L: idleArms(t).L },
    front: c => {
      if (!onFace) drawSapu(c, BX + 140, 1220, SAPU_S, -.3); else { drawSapu(c, BX + 220, FT - 30, SAPU_S, 1.5); }
      if (R) { jejakTerbang(c, SPOT[0], SPOT[1], R[0], R[1], .8); drawKecoak(c, R[0], R[1], lerp(.7, 1.1, fl), { t, rot: R[2], fly: 1, face: 'kaget' }); }
      if (onFace) { kecoakWajah(c, HF2, t, { s: 1.0, fly: clamp(1 - (t - T3.mu) * 4) }); if (sh < 1) { const q = 1 - sh; c.save(); c.translate(HF2[0] + 120 * q, HF2[1] + 400 * q * q); c.rotate(q * 3); rrect(c, -60, -14, 120, 28, 12); fillStroke(c, KCP.shade, 5); c.restore(); } }
    },
  });
  sfxS(ctx, 'TEP!', 760, 700, 84, win(t, T3.lo - .05, T3.te + .1, .08), '#fff', -.1);
  sfxS(ctx, 'AAAA!', 300, 560, 120, win(t, T3.mu - .05, ls(4) + .2, .1), '#ff5a3c', -.08);
});

// ===== 4 Budi pakai helm, terus ngibas pakai handuk. =====
const T4 = { pa: wt(4, 'pakai'), he: wt(4, 'helm'), te: wt(4, 'terus'), ng: wt(4, 'ngibas'), ha: wt(4, 'handuk') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 480, y: 1040, z: 1.4 }], [T4.he, { x: 470, y: 1040, z: 1.48 }, easeOut], [T4.ng, { x: 580, y: 1000, z: 1.2 }, ease], [ls(5), { x: 600, y: 990, z: 1.18 }, ease]]);
  const on = easeOut(inv(T4.pa, T4.he + .1, t)), wave = t > T4.ng - .1;
  const ang = Math.sin((t - T4.ng) * 13) * .9 - .7, hd = [BX + 120 + Math.cos(ang) * 50, 1000 + Math.sin(ang) * 80];
  ruang(ctx, t, cam, {
    wall: c => kecoakTembok(c, t, { face: 'netral', walk: .3 }),
    bP: on > .5 ? BUDI_H : BUDI,
    fB: EM(t, [[ls(4), 'cemas', { look: [.8, -.3] }], [T4.he, 'ngeden', { look: [.9, -.4] }]], 6), bExtra: { visor: 1 },
    armsB: wave ? { R: armTo(BX, 1, hd[0], hd[1], -1), L: idleArms(t).L } : { L: armTo(BX, 1, BX - 60, lerp(1300, 990, on), 1), R: armTo(BX, 1, BX + 70, lerp(1300, 990, on), -1) },
    front: c => {
      if (on <= .5) { const hp = headPos(BX, 1); drawHelmProp(c, hp[0], lerp(hp[1] + 260, hp[1], on * 2), 114, 1, 0); }
      if (wave) { drawHandukKibas(c, hd[0], hd[1], .9, ang - .3, t); handDot(c, hd[0], hd[1]); anginGaris(c, hd[0] + 60, hd[1] - 30, ang - .4, .7, t, 260, 3); }
    },
  });
  sfxS(ctx, 'KLEK', 360, 700, 84, win(t, T4.he, T4.ng, .08), '#fff', -.1);
  sfxS(ctx, 'WUSH WUSH', 760, 620, 80, win(t, T4.ng, ls(5) + .2), '#9fe0ff', .08);
});

// ===== 5 Terbang lagi. Nempel di kaca helm. =====
const T5 = { te: wt(5, 'terbang'), la: wt(5, 'lagi'), ne: wt(5, 'nempel'), ka: wt(5, 'kaca'), he: wt(5, 'helm') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const hp = headPos(BX, 1);
  const cam = CKS(t, [[ls(5), { x: 600, y: 1000, z: 1.2 }], [T5.ne, { x: 420, y: 1100, z: 1.9 }, easeIn], [ls(6), { x: 400, y: 1100, z: 2.2 }, ease]]);
  const fl = inv(ls(5) + .05, T5.ne, t), stuck = t >= T5.ne;
  const R = !stuck ? lintas([SPOT[0], SPOT[1]], [hp[0] + 20, hp[1] - 6], fl, 70) : null;
  const ang = Math.sin((t - ls(5)) * 13) * .9 - .7, hd = [BX + 120 + Math.cos(ang) * 50, 1000 + Math.sin(ang) * 80];
  ruang(ctx, t, cam, {
    bP: BUDI_H, fB: EM(t, [[ls(5), 'ngeden', { look: [.9, -.4] }], [T5.ne - .1, 'kaget', { look: [.3, 0] }]], 7), bExtra: { visor: 1, lean: stuck ? -.05 : 0 },
    armsB: !stuck ? { R: armTo(BX, 1, hd[0], hd[1], -1), L: idleArms(t).L } : { R: armTo(BX, 1, BX + 150, 1330, -1), L: armTo(BX, 1, BX - 140, 1100, 1) },
    front: c => {
      if (!stuck) { drawHandukKibas(c, hd[0], hd[1], .9, ang - .3, t); handDot(c, hd[0], hd[1]); jejakTerbang(c, SPOT[0], SPOT[1], R[0], R[1], .8); drawKecoak(c, R[0], R[1], lerp(.62, 1, fl), { t, rot: R[2], fly: 1, face: 'kaget' }); }
      else { const hp2 = headPos(BX, 1, -.05); drawHandukKibas(c, BX + 150, 1330, .9, 1.4, t * .2); drawKecoak(c, hp2[0] + 18, hp2[1] - 4, .95, { t, rot: .15, fly: clamp(1 - (t - T5.ne) * 4), face: 'netral', walk: .2 }); }
    },
  });
  sfxS(ctx, 'TAK!', 600, 700, 110, win(t, T5.ne - .05, ls(6) + .2, .08), '#fff', -.1);
});

// ===== 6 Rani nggak sabar. Dia nggak takut sama sekali, ngibas pakai koran. =====
const T6 = { ng: wt(6, 'nggak'), sa: wt(6, 'sabar'), di: wt(6, 'dia'), ta: wt(6, 'takut'), se: wt(6, 'sekali'), ki: wt(6, 'ngibas'), ko: wt(6, 'koran') };
const RX6 = 900, SPOT6 = [680, 900];
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 760, y: 1040, z: 1.3 }], [T6.di, { x: 760, y: 1020, z: 1.25 }, ease], [T6.ki, { x: 720, y: 1000, z: 1.2 }, ease], [ls(7), { x: 700, y: 990, z: 1.22 }, ease]]);
  const roll = easeOut(inv(T6.di, T6.ta, t)), sw = t > T6.ki - .1 ? Math.sin((t - T6.ki) * 12) : 0;
  const kh = [lerp(RX6 + 40, RX6 - 110, roll) + sw * 30, lerp(1260, 1000, roll) + sw * 40], krot = lerp(.3, -1.0, roll) + sw * .7;
  ruang(ctx, t, cam, {
    wall: c => kecoakTembok(c, t, { at: SPOT6, face: t > T6.ki ? 'kaget' : 'netral', rot: -.3 }),
    bP: BUDI_H, bx: 330, fB: EM(t, [[ls(6), 'cemas', { look: [.8, -.2] }]], 8), bExtra: { visor: 1 },
    rx: RX6, fR: EM(t, [[ls(6), 'datar', { look: [-.8, -.4] }], [T6.di, 'sombong', { look: [-.7, -.5] }], [T6.ki, 'ngeden', { look: [-.9, -.5] }]], 9),
    armsR: { L: armTo(RX6, -1, kh[0], kh[1], 1), R: idleArms(t).R },
    front: c => { drawKoran(c, kh[0], kh[1], 1, krot); handDot(c, kh[0], kh[1]); if (t > T6.ki) anginGaris(c, kh[0] - 80, kh[1] - 160, Math.PI + .3, .8, t, 260, 3); },
  });
  tag(ctx, 'NGGAK TAKUT', win(t, T6.ta - .1, T6.ki), '#ffd23a', 540, 300, 96);
  sfxS(ctx, 'PLAK! PLAK!', 560, 620, 84, win(t, T6.ki, ls(7) + .2), '#fff', -.06);
});

// ===== 7 Kecoaknya terbang... ke muka Rani. =====
const T7 = { ke: wt(7, 'kecoaknya'), te: wt(7, 'terbang'), k2: wt(7, 'ke'), mu: wt(7, 'muka'), ra: wt(7, 'rani') };
const RF = headPos(RX6, -1);
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  // gerak lambat di jeda "terbang..."
  const u = clamp(inv(ls(7), T7.te, t) * .25 + inv(T7.te, T7.k2, t) * .35 + inv(T7.k2, T7.mu, t) * .4);
  const onFace = t >= T7.mu, R = !onFace ? lintas([SPOT6[0] + 10, SPOT6[1]], [RF[0] - 12, RF[1] + 6], u, 60) : null;
  const slow = win(t, T7.te, T7.k2 + .1, .15);
  const cam = CKS(t, [[ls(7), { x: 720, y: 980, z: 1.4 }], [T7.te, { x: 760, y: 1000, z: 1.8 }, ease], [T7.k2, { x: 820, y: 1050, z: 1.9 }, ease], [T7.mu, { x: 820, y: 1070, z: 1.6 }, ease], [ls(8), { x: 700, y: 1060, z: 1.2 }, ease]]);
  ruang(ctx, t, cam, {
    bP: BUDI_H, bx: 330, fB: EM(t, [[ls(7), 'cemas', { look: [.8, -.2] }], [T7.mu, 'licik', { look: [.9, 0] }]], 10), bExtra: { visor: 1 },
    rx: RX6, fR: EM(t, [[ls(7), 'ngeden', { look: [-.9, -.5] }], [T7.te + .2, 'kaget', { look: [-.6, -.2] }], [T7.mu - .05, 'meringis']], 11),
    rExtra: { lean: onFace ? .06 + Math.sin(t * 30) * .02 : 0 },
    armsR: onFace ? { L: armTo(RX6, -1, RX6 - 160, 980 + Math.sin(t * 26) * 50, 1), R: armTo(RX6, -1, RX6 + 150, 990 - Math.sin(t * 26) * 50, -1) } : { L: armTo(RX6, -1, RX6 - 110, 1000, 1), R: idleArms(t).R },
    front: c => {
      if (!onFace) { drawKoran(c, RX6 - 110, 1000, 1, -1.0); handDot(c, RX6 - 110, 1000); jejakTerbang(c, SPOT6[0], SPOT6[1], R[0], R[1], .8); drawKecoak(c, R[0], R[1], lerp(.65, 1.05, u), { t, rot: R[2], fly: 1, face: 'kaget' }); }
      else { drawKoran(c, RX6 - 40, FT - 20, 1, 1.5); kecoakWajah(c, headPos(RX6, -1, .06), t, { s: 1.0, fly: clamp(1 - (t - T7.mu) * 4) }); }
    },
  });
  if (slow > 0) scr(ctx, c => { c.fillStyle = `rgba(20,20,40,${.18 * slow})`; c.fillRect(0, 0, W, H); popText(c, 'SLOW MOTION', 540, 260, 70, slow, '#fff', INK, 0); });
  sfxS(ctx, 'KYAAA!', 760, 560, 120, win(t, T7.mu - .05, ls(8) + .2, .1), '#ff5a3c', .08);
});

// ===== 8 Ibu masuk, nggak ngibas apa-apa. Cuma minggir selangkah. Kecoaknya lewat, mendarat di lantai, ditutup ember. =====
const T8 = { ib: wt(8, 'ibu'), ma: wt(8, 'masuk'), ng: wt(8, 'nggak'), ki: wt(8, 'ngibas'), cu: wt(8, 'cuma'), mi: wt(8, 'minggir'), se: wt(8, 'selangkah'), ke: wt(8, 'kecoaknya'), le: wt(8, 'lewat'), me: wt(8, 'mendarat'), la: wt(8, 'lantai'), di: wt(8, 'ditutup'), em: wt(8, 'ember') };
const IX0 = 560, IX1 = 700, LAND = [470, 1610];
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 360, y: 1040, z: 1.12 }], [T8.ng, { x: 540, y: 1040, z: 1.12 }, ease], [T8.ke, { x: 560, y: 1080, z: 1.15 }, ease], [T8.me, { x: 520, y: 1220, z: 1.35 }, ease], [ls(9), { x: 520, y: 1240, z: 1.4 }, ease]]);
  const ix = t < T8.mi ? kf(t, [[ls(8), -260], [T8.ng, IX0, easeOut]]) : lerp(IX0, IX1, easeInOut(inv(T8.mi, T8.se + .2, t)));
  const walking = t < T8.ng || (t > T8.mi && t < T8.se + .2), wk = walking ? walkCycle(ix + 300, S, 1) : null;
  // kecoak: dari tembok (SPOT ke kiri bawah) lewat tempat Ibu tadi, mendarat di LAND
  const u = inv(T8.ke - .4, T8.me + .1, t), landed = t > T8.me + .1, cover = easeIn(inv(T8.di, T8.em + .05, t));
  const R = u > 0 && !landed ? lintas([SPOT6[0], SPOT6[1]], LAND, u, 140) : null;
  const emberHeld = t > T8.di - .5;
  const eh = [lerp(IX1 - 150, LAND[0] + 0, easeInOut(inv(T8.di - .3, T8.em, t))), lerp(1250, LAND[1] - 200, cover)];
  ruang(ctx, t, cam, {
    wall: c => { if (u <= 0) kecoakTembok(c, t, { at: SPOT6, face: 'kaget', rot: -.3 }); },
    bP: BUDI_H, bx: 250, fB: EM(t, [[ls(8), 'meringis'], [T8.ke, 'kaget', { look: [.6, .3] }]], 12), bExtra: { visor: 1 },
    rx: 920, fR: EM(t, [[ls(8), 'meringis'], [T8.ke, 'kaget', { look: [-.6, .3] }]], 13),
    ix, fI: EM(t, [[ls(8), 'datar', { look: [.6, -.3] }], [T8.cu, 'netral', { look: [.6, -.4] }], [T8.di, 'datar', { look: [-.4, .8] }]], 14), iflip: emberHeld ? -1 : 1,
    iExtra: Object.assign({ lean: emberHeld ? .25 * cover : 0 }, wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {}),
    armsI: emberHeld ? { L: armTo(ix, -1, eh[0] + 120, eh[1] - 170, 1), R: armTo(ix, -1, eh[0] + 60, eh[1] - 200, -1) } : (wk ? wk.arms : idleArms(t)),
    front: c => {
      if (R) { jejakTerbang(c, SPOT6[0], SPOT6[1], R[0], R[1], .8); drawKecoak(c, R[0], R[1], lerp(.62, .7, u), { t, rot: R[2], fly: 1, face: 'kaget' }); }
      if (landed && cover < 1) drawKecoak(c, LAND[0], LAND[1] - 10, .6, { t, rot: -1.2, face: 'pusing', shadow: true });
      if (emberHeld) drawEmberT(c, eh[0], eh[1] + 200, .8, 1);
      if (t > T8.mi && t < T8.le + .6) { c.save(); c.globalAlpha = win(t, T8.mi, T8.le + .6, .2) * .8; c.setLineDash([18, 16]); c.beginPath(); c.moveTo(SPOT6[0], SPOT6[1]); c.quadraticCurveTo(560, 1250, LAND[0], LAND[1] - 20); c.lineWidth = 7; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    },
  });
  tag(ctx, 'NGGAK NGIBAS', win(t, T8.ki - .05, T8.cu + .2), '#9fe0ff', 540, 260, 92);
  tag(ctx, 'MINGGIR', win(t, T8.mi - .05, T8.ke), '#ffd23a', 540, 260, 104);
  sfxS(ctx, 'TUNG!', 760, 1080, 120, win(t, T8.em, ls(9) + .2, .08), '#fff', -.08);
});

// ===== 9 Ibu cuma bilang: "Dia nggak ngincer siapa-siapa. Dia kaget." =====
const T9 = { ib: wt(9, 'ibu'), bi: wt(9, 'bilang'), di: wt(9, 'dia'), ng: wt(9, 'ngincer'), si: wt(9, 'siapasiapa'), d2: wt(9, 'dia', 0, 1), ka: wt(9, 'kaget') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 600, y: 1060, z: 1.3 }], [T9.di, { x: 640, y: 1040, z: 1.42 }, ease], [ls(10), { x: 640, y: 1040, z: 1.5 }, ease]]);
  const fin = easeOut(inv(T9.bi, T9.di, t)), rattle = t > T9.ka ? Math.sin(t * 50) * 3 * (1 - inv(T9.ka, T9.ka + .6, t)) : 0;
  ruang(ctx, t, cam, {
    bP: BUDI_H, bx: 250, fB: EM(t, [[ls(9), 'takjub', { look: [.8, .3] }]], 15), bExtra: { visor: 1 },
    rx: 920, fR: EM(t, [[ls(9), 'cemas', { look: [-.6, 0] }], [T9.ka, 'sadar', { look: [-.6, .2] }]], 16),
    ix: IX1, iflip: -1, fI: EM(t, [[ls(9), 'datar', { look: [-.3, .5] }], [T9.di, 'netral', { look: [.6, 0] }], [T9.ka, 'lega', { look: [-.4, .3] }]], 17),
    armsI: { L: armTo(IX1, -1, lerp(IX1 - 60, IX1 - 130, fin), lerp(1300, 1010, fin), 1), R: idleArms(t).R },
    front: c => { drawEmberT(c, LAND[0] + rattle, LAND[1], .8, 1); if (fin > .5) { const hx = IX1 - 130, hy = 1010; line(c, hx, hy, hx + 4, hy - 46, 12); } },
  });
  tag(ctx, 'NGGAK NGINCER', win(t, T9.ng - .1, T9.d2), '#ffd23a', 540, 280, 92);
  tag(ctx, 'DIA KAGET', win(t, T9.ka - .05, ls(10) + .2), '#9fe0ff', 540, 280, 110);
  sfxS(ctx, 'tuk tuk', 300, 820, 60, win(t, T9.ka, ls(10) + .2), '#fff', .05);
});

// ===== 10a Jadi begini. Kecoak nggak tahu kamu takut atau nggak. =====
const T10 = { ja: wt(10, 'jadi'), bg: wt(10, 'begini'), ke: wt(10, 'kecoak'), ng: wt(10, 'nggak'), ta: wt(10, 'tahu'), tk: wt(10, 'takut'), di: wt(10, 'di'), uj: wt(10, 'ujung'), ba: wt(10, 'badannya'), bu: wt(10, 'bulu'), ha: wt(10, 'halus'), ny: wt(10, 'ngerasain'), an: wt(10, 'angin'), se: wt(10, 'sepelan') };
SH(ls(10), T10.di, { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#20284a'); g.addColorStop(1, '#3a2f5a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[ls(10), { x: 540, y: 960, z: .95 }], [T10.di, { x: 540, y: 960, z: 1.05 }, ease]], 1); applyCam(ctx, cam, 1);
  drawRadar(ctx, 540, 900, 300, { t, blip: [-.4, .35], cross: inv(T10.ng - .05, T10.ta + .15, t) });
  drawKecoak(ctx, 540, 900, 1.1, { t, rot: -2.4, face: 'netral' });
  tag(ctx, 'NGGAK TAHU', win(t, T10.ng - .05, T10.di + .2), '#ff5a3c', 540, 330, 104);
  tag(ctx, 'TAKUT?', win(t, ls(10) + .2, T10.ng), '#fff', 540, 330, 104);
});
// ===== 10b Di ujung badannya ada bulu halus... (kecoak besar, ekor disorot, kamera menyelam ke ekor) =====
SH(T10.di, T10.bu, { tr: 'portal', zoomOut: { x: 540, y: 1185, r: 110 } }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#efe2c8'; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[T10.di, { x: 540, y: 960, z: 1 }], [T10.bu, { x: 540, y: 1000, z: 1.06 }, easeIn]], 1); applyCam(ctx, cam, 1);
  drawKecoak(ctx, 540, 760, 4.2, { t, rot: 0, face: 'netral', cerci: win(t, T10.uj - .1, T10.bu + .3, .2) * (.6 + .4 * Math.sin(t * 10)) });
  scr(ctx, c => { c.beginPath(); c.arc(540, 1185, 110, 0, TAU); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); });
  tag(ctx, 'UJUNG BADAN', win(t, T10.uj - .05, T10.bu + .2), '#ffd23a', 540, 300, 96);
});
// ===== 10c ...bulu halus yang ngerasain angin, sepelan apa pun. (dunia mikro cerci) =====
SH(T10.bu, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cam = CKS(t, [[T10.bu, { x: 540, y: 1000, z: 1.25 }], [T10.an, { x: 540, y: 960, z: 1.0 }, ease], [ls(11), { x: 540, y: 960, z: .98 }, ease]], 1); applyCam(ctx, cam, 1);
  const breeze = inv(T10.se - .1, T10.se + .4, t) * .35;
  cerciBG(ctx, t, { wind: breeze, dir: 1, hi: win(t, T10.bu, T10.ny + .3, .2), signal: inv(T10.se + .3, T10.se + .5, t) * .8 });
  scr(ctx, c => { if (breeze > 0) anginGaris(c, 40, 700, 0, breeze * 2, t * .5, 360, 3); });
  tag(ctx, 'BULU HALUS', win(t, T10.bu - .05, T10.an), '#f6e2b0', 540, 300, 100);
  tag(ctx, 'SEPELAN APA PUN', win(t, T10.se - .05, ls(11) + .2), '#9fe0ff', 540, 300, 88);
});

// ===== 11a Sapu diayun, koran dikibas, buat dia itu badai. =====
const T11 = { sa: wt(11, 'sapu'), di: wt(11, 'diayun'), ko: wt(11, 'koran'), dk: wt(11, 'dikibas'), bu: wt(11, 'buat'), it: wt(11, 'itu'), ba: wt(11, 'badai'), d2: wt(11, 'dia', 0, 1), ka: wt(11, 'kaget'), lo: wt(11, 'loncat'), me: wt(11, 'melayang') };
SH(ls(11), T11.d2, { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const storm = clamp(inv(ls(11), T11.di + .2, t) * .6 + inv(T11.ko, T11.dk + .2, t) * .2 + inv(T11.it, T11.ba + .2, t) * .2);
  const shk = Math.sin(t * 47) * 8 * inv(T11.ba - .2, T11.ba, t);
  const cam = CKS(t, [[ls(11), { x: 540, y: 960, z: 1.0 }], [T11.ba, { x: 540 + shk, y: 960, z: 1.06 }, ease], [T11.d2, { x: 540 + shk, y: 960, z: 1.08 }, ease]], 1); applyCam(ctx, cam, 1);
  cerciBG(ctx, t, { wind: .4 + storm * .9, dir: 1, stormy: storm > .5, signal: storm });
  // sapu & koran raksasa lewat (siluet)
  scr(ctx, c => {
    const s1 = inv(ls(11) - .1, T11.ko, t), s2 = inv(T11.ko - .1, T11.bu, t);
    if (s1 > 0 && s1 < 1) { c.save(); c.globalAlpha = .9; drawSapu(c, lerp(-500, 1400, easeInOut(s1)), 420, 3.0, -1.9 + s1 * .6); c.restore(); }
    if (s2 > 0 && s2 < 1) { c.save(); c.globalAlpha = .9; drawKoran(c, lerp(1400, -300, easeInOut(s2)), 900, 3.4, -1.6); c.restore(); }
    anginGaris(c, 0, 520, 0, .3 + storm, t, 520, 5); anginGaris(c, 0, 1100, .05, .3 + storm, t + .4, 480, 4);
  });
  tag(ctx, 'BADAI!', win(t, T11.ba - .05, T11.d2 + .2), '#ff5a3c', 540, 300, 140, -.06);
});
// ===== 11b Dia kaget, loncat, melayang. =====
SH(T11.d2, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T11.d2, { x: 680, y: 920, z: 1.9 }], [T11.lo, { x: 640, y: 940, z: 1.6 }, ease], [ls(12), { x: 460, y: 1000, z: 1.3 }, ease]]);
  const jump = inv(T11.lo, T11.lo + .4, t), fl = inv(T11.me - .2, ls(12) + .2, t);
  const R = fl > 0 ? lintas([SPOT6[0] + 10, SPOT6[1] - 20], [200, 1100], fl, 80) : null;
  ruang(ctx, t, cam, {
    wall: c => { if (!R) drawKecoak(c, SPOT6[0], SPOT6[1] - Math.sin(Math.PI * jump) * 50, .62 + jump * .1, { t, rot: -.3, face: t > T11.ka ? 'kaget' : 'netral', fly: jump * .8, shadow: true }); },
    front: c => { if (R) { jejakTerbang(c, SPOT6[0], SPOT6[1], R[0], R[1], .8); drawKecoak(c, R[0], R[1], .8, { t, rot: R[2], fly: 1, face: 'kaget' }); } },
  });
  sfxS(ctx, '!', 760, 640, 160, win(t, T11.ka - .05, T11.lo + .3, .08), '#ff5a3c', 0);
  tag(ctx, 'KAGET', win(t, T11.ka - .05, T11.lo), '#ffd23a', 540, 300, 110);
  tag(ctx, 'LONCAT', win(t, T11.lo - .05, T11.me), '#fff', 540, 300, 110);
  tag(ctx, 'MELAYANG', win(t, T11.me - .05, ls(12) + .2), '#9fe0ff', 540, 300, 104);
});

// ===== 12a Terbangnya payah, cuma meluncur ke depan, (diagram lintasan lurus) =====
const T12 = { te: wt(12, 'terbangnya'), pa: wt(12, 'payah'), cu: wt(12, 'cuma'), me: wt(12, 'meluncur'), de: wt(12, 'depan'), ka: wt(12, 'kayak'), pe: wt(12, 'pesawat'), ke: wt(12, 'kertas'), ya: wt(12, 'yang'), pl: wt(12, 'paling'), dk: wt(12, 'dekat'), sa: wt(12, 'sambil'), ng: wt(12, 'ngibas'), it: wt(12, 'itu'), kt: wt(12, 'ketabrak') };
const PA = [140, 760], PB = [1020, 1150];
const jalurKC = u => lintas(PA, PB, u, 120);
function dashedPath(c, k) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.setLineDash([22, 18]); c.beginPath(); for (let i = 0; i <= 40; i++) { const p = jalurKC(i / 40); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
SH(ls(12), T12.ka, { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3566'); g.addColorStop(1, '#4a3f78'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[ls(12), { x: 540, y: 960, z: 1 }], [T12.ka, { x: 560, y: 980, z: 1.04 }, ease]], 1); applyCam(ctx, cam, 1);
  const u = clamp((t - ls(12)) / (T12.ka - ls(12) - .1)), p = jalurKC(u * .95);
  dashedPath(ctx, inv(T12.me - .1, T12.me + .2, t));
  drawKecoak(ctx, p[0], p[1], 1.0, { t, rot: p[2], fly: 1, face: t < T12.me ? 'pusing' : 'kaget' });
  tag(ctx, 'PAYAH', win(t, T12.pa - .05, T12.cu + .2), '#ff5a3c', 540, 300, 120);
  tag(ctx, 'LURUS KE DEPAN', win(t, T12.me - .05, T12.ka + .2), '#ffd23a', 540, 300, 92);
});
// ===== 12b kayak pesawat kertas. =====
SH(T12.ka, T12.ya, { tr: 'whip' }, (ctx, lt, t) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3566'); g.addColorStop(1, '#4a3f78'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cam = CKS(t, [[T12.ka, { x: 540, y: 960, z: 1.04 }], [T12.ya, { x: 540, y: 980, z: 1.06 }, ease]], 1); applyCam(ctx, cam, 1);
  const u = clamp((t - T12.ka) / (T12.ya - T12.ka)), p = jalurKC(u * .95), p2 = jalurKC(Math.max(0, u * .95 - .12));
  dashedPath(ctx, 1);
  drawPesawat(ctx, p[0], p[1], 1.2, p[2] - Math.PI / 2);
  ctx.save(); ctx.globalAlpha = .55; drawKecoak(ctx, p2[0], p2[1] + 140, .8, { t, rot: p2[2], fly: 1, face: 'kaget' }); ctx.restore();
  tag(ctx, 'PESAWAT KERTAS', win(t, T12.pe - .05, T12.ya + .2), '#fff', 540, 300, 92);
});
// ===== 12c Yang paling dekat sambil ngibas, ya itu yang ketabrak. =====
SH(T12.ya, ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const hp = headPos(BX, 1, -.04);
  const cam = CKS(t, [[T12.ya, { x: 640, y: 1040, z: 1.1 }], [T12.ng, { x: 600, y: 1040, z: 1.18 }, ease], [T12.kt, { x: 460, y: 1080, z: 1.6 }, easeIn], [ls(13), { x: 450, y: 1080, z: 1.62 }, ease]]);
  const fl = inv(T12.dk, T12.kt, t), hit = t >= T12.kt, R = !hit ? lintas([SPOT6[0] + 60, SPOT6[1] - 100], [hp[0] + 16, hp[1] - 4], fl, 90) : null;
  const ang = Math.sin((t - T12.ya) * 13) * .9 - .7, hd = [BX + 120 + Math.cos(ang) * 50, 1000 + Math.sin(ang) * 80];
  ruang(ctx, t, cam, {
    bP: BUDI_H, fB: EM(t, [[T12.ya, 'ngeden', { look: [.9, -.4] }], [T12.kt - .1, 'kaget', { look: [.3, 0] }]], 18), bExtra: { visor: 1, lean: hit ? -.05 : 0 },
    armsB: !hit ? { R: armTo(BX, 1, hd[0], hd[1], -1), L: idleArms(t).L } : { R: armTo(BX, 1, BX + 150, 1330, -1), L: armTo(BX, 1, BX - 140, 1100, 1) },
    rx: 980, fR: EM(t, [[T12.ya, 'datar', { look: [-.8, -.2] }]], 19),
    ix: 1180, iflip: -1, fI: EM(t, [[T12.ya, 'datar', { look: [-.8, 0] }]], 20),
    front: c => {
      if (!hit) { drawHandukKibas(c, hd[0], hd[1], .9, ang - .3, t); handDot(c, hd[0], hd[1]); }
      if (R && fl > 0) { jejakTerbang(c, SPOT6[0] + 60, SPOT6[1] - 100, R[0], R[1], .8); drawPesawat(c, R[0], R[1], .9, R[2] - Math.PI / 2); }
      if (hit) { const h2 = headPos(BX, 1, -.05); drawPesawat(c, h2[0] + 40, h2[1] - 10, .9, Math.PI + .5 + Math.sin(t * 20) * .05); }
      const kd = win(t, T12.pl - .1, T12.ng + .3, .2); if (kd > 0) { c.save(); c.globalAlpha = kd; c.beginPath(); c.arc(BX + 40, 1150, 330, 0, TAU); c.lineWidth = 10; c.setLineDash([24, 18]); c.strokeStyle = '#ffd23a'; c.stroke(); c.restore(); }
    },
  });
  tag(ctx, 'PALING DEKAT', win(t, T12.pl - .05, T12.sa), '#ffd23a', 540, 280, 96);
  tag(ctx, 'SAMBIL NGIBAS', win(t, T12.sa - .05, T12.it), '#9fe0ff', 540, 280, 92);
  sfxS(ctx, 'TUK!', 560, 640, 120, win(t, T12.kt, ls(13) + .2, .08), '#fff', -.1);
});

// ===== 13a Besok malamnya, ada kecoak lagi di tembok. =====
const T13 = { be: wt(13, 'besok'), ma: wt(13, 'malamnya'), ad: wt(13, 'ada'), ke: wt(13, 'kecoak'), te: wt(13, 'tembok'), bu: wt(13, 'budi') };
SH(ls(13), T13.bu, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(13), { x: 560, y: 1000, z: 1.1 }], [T13.ke, { x: 700, y: 930, z: 1.7 }, ease], [T13.bu, { x: 700, y: 930, z: 1.8 }, ease]]);
  ruang(ctx, t, cam, {
    wall: c => kecoakTembok(c, t, { walk: t > T13.ke ? .5 : 0, at: [SPOT[0] + 20 - inv(T13.ke, T13.bu, t) * 20, SPOT[1]] }),
    fB: EM(t, [[ls(13), 'netral', { look: [.8, -.3] }], [T13.ke, 'kaget', { look: [.9, -.4] }]], 21),
    front: c => drawSapu(c, BX + 150, FT - 200, SAPU_S, .2),
  });
  tag(ctx, 'BESOK MALAM', win(t, ls(13), T13.ke), '#fff', 540, 260, 100);
});
// ===== 13b LOOP: Budi refleks ngambil sapu, dan -> hook dengan waktu negatif (frame terakhir = frame 0) =====
SH(T13.bu, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

// ---------- Fakta Unik: "Magic com dicolok seharian biar nasi tetap anget?" (~67 dtk, tanpa CTA) ----------
// Standar naskah 9-12: kebiasaan yang hampir semua orang lakukan + uji banding (nasi Budi vs nasi Ibu, listrik MASAK vs NGANGETIN).
// Latar: dapur (dapurBack/dapurMeja env_listrik) + env_magic.js. Rani dari env_nasi. Ibu & Budi di sini.
// Loop: shot terakhir = hook dengan waktu negatif (Budi menguap lalu menekan tombol magic com saat subuh), frame terakhir = frame 0.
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

const IBU = { cols: ['#ec5b86', '#ec5b86'], hat: 'chef', belt: false, blush: true };

const S = 600, BK = MCL.back;
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.4, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
const BX = MCL.budi, RX = MCL.rani, IX = MCL.ibu, MB = MCL.mcB, MI = MCL.mcI, MS = MCL.mcS, ST = MCL.strip, SS = .7, FR = MCL.fridge;
const HOLE_B = [ST[0] - 30 * SS, ST[1] - 58 * SS], HOLE_I = [ST[0] + 44 * SS, ST[1] - 58 * SS];
const LEVER = [MB[0], MB[1] - 44 * MS], LAMP_C = [MB[0] - 30 * MS, MB[1] - 100 * MS], LAMP_W = [MB[0] + 30 * MS, MB[1] - 100 * MS];
const METER = [845, 1345], MTS = .5, SOCK = [METER[0] + 108 * MTS, METER[1] - 95 * MTS];
// jendela malam (dunia, sesudah dapurBack)
function jendelaMalam(ctx, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 1.2);
  for (const wx of [70, -800]) { rrect(ctx, wx, 150, 330, 400, 20); const g = ctx.createLinearGradient(0, 150, 0, 550); g.addColorStop(0, '#141a4a'); g.addColorStop(1, '#2c3470'); ctx.fillStyle = g; ctx.fill();
    circle(ctx, wx + 250, 240, 36); ctx.fillStyle = '#fff6c8'; ctx.fill(); circle(ctx, wx + 266, 230, 30); ctx.fillStyle = '#141a4a'; ctx.fill();
    ctx.fillStyle = '#fff'; [[40, 200], [120, 420], [200, 330], [70, 480]].forEach(([a, b]) => { circle(ctx, wx + a, b, 4); ctx.fill(); });
    rrect(ctx, wx, 150, 330, 400, 20); ctx.lineWidth = 9; ctx.strokeStyle = '#8a5a34'; ctx.stroke(); line(ctx, wx + 165, 150, wx + 165, 550, 8, '#8a5a34'); line(ctx, wx, 350, wx + 330, 350, 8, '#8a5a34'); }
  ctx.restore();
}
// glow lampu (dunia)
function lampGlow(ctx, x, y, a, col = '255,80,50') { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, 46); g.addColorStop(0, `rgba(${col},${.8 * a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - 50, y - 50, 100, 100); ctx.restore(); }
// nasi di magic com yang tutupnya terbuka (warna)
function nasiMC(ctx, x, y, s, yel, dry = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, -300, 176, 30); ctx.clip();
  ellipse(ctx, 0, -292, 150, 26); ctx.fillStyle = nasiCol(yel); ctx.fill();
  if (dry > 0) { ellipse(ctx, 0, -292, 150, 26); ctx.lineWidth = 16; ctx.strokeStyle = nasiCol(1.6); ctx.globalAlpha = dry; ctx.stroke(); }
  ctx.restore();
}
// ===== dapur bersama. o: { jam, fast, night 0..1, fB, armsB, bx, budiX, fI, armsI, ix, iX, flipI, fR, armsR, rx, raniX,
//   mcB { warm, cook, lid, yel, dry, steam, face, hide }, mcI { warm, cook, lid, plug: 'in'|'out'|[x,y,rot,pins], hide }, plugB: 'in'|'meter'|'out'|[x,y,rot,pins], meter {kwh,w,hot,pos}, fridge {door}, back(ctx), front(ctx) }
function dapur(ctx, t, cam, o = {}) {
  dapurBack(ctx, t, cam, { jam: o.jam == null ? 7 : o.jam, fast: o.fast || 0 });
  jendelaMalam(ctx, o.night || 0);
  if (o.fridge) drawFridge(ctx, FR[0], FR[1], 1, { door: o.fridge.door || 0, t, mood: 'happy' });
  if (o.back) o.back(ctx);
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, o.flipR || -1, o.raniX || {});
  if (o.fI) tokoh(ctx, t, IBU, o.ix == null ? IX : o.ix, o.fI, o.armsI, o.flipI || -1, o.iX || {});
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? BX : o.bx, o.fB, o.armsB, 1, o.budiX || {});
  dapurMeja(ctx);
  drawPowerStrip(ctx, ST[0], ST[1], SS, {});
  // magic com Ibu + kabel
  const I = o.mcI || {};
  if (!I.hide) {
    const pI = I.plug == null ? 'out' : I.plug, pp = pI === 'in' ? [HOLE_I[0], HOLE_I[1], 0, 0] : pI === 'out' ? [MI[0] - 170, MI[1] - 6, -1.45, 1] : pI;
    drawCord(ctx, [MI[0] - 140, MI[1] - 40], [pp[0] + Math.sin(pp[2]) * 60 * .7, pp[1] - Math.cos(pp[2]) * 60 * .7], 30);
    drawPlug(ctx, pp[0], pp[1], .7, pp[2], pp[3]);
    const on = pI === 'in';
    drawRiceCooker(ctx, MI[0], MI[1], MS, { t, warm: on ? (I.warm == null ? 0 : I.warm) : 0, lid: I.lid || 0, rice: true, steam: I.steam || 0, face: I.face });
    if (I.lid) nasiMC(ctx, MI[0], MI[1], MS, 0);
    if (on && I.cook) lampGlow(ctx, MI[0] - 30 * MS, MI[1] - 100 * MS, I.cook);
  }
  // magic com Budi + kabel
  const B = o.mcB || {};
  const drawMeter = () => { if (o.meter) { const M = o.meter, mp = M.pos || METER; drawMeterColok(ctx, mp[0], mp[1], MTS, { kwh: M.kwh, w: M.w, t, hot: M.hot }); } };
  if (!B.hide) {
    const pB = o.plugB || 'in', pp = pB === 'in' ? [HOLE_B[0], HOLE_B[1], 0, 0] : pB === 'meter' ? [SOCK[0], SOCK[1], Math.PI / 2, 0] : pB === 'out' ? [MB[0] + 230, MB[1] - 6, 1.45, 1] : pB;
    drawCord(ctx, [MB[0] + 140, MB[1] - 40], [pp[0] + Math.sin(pp[2]) * 60 * .7, pp[1] - Math.cos(pp[2]) * 60 * .7], 30);
    drawMeter(); drawPlug(ctx, pp[0], pp[1], .7, pp[2], pp[3]);
    const on = pB === 'in' || pB === 'meter';
    drawRiceCooker(ctx, MB[0], MB[1], MS, { t, warm: on ? (B.warm == null ? 1 : B.warm) : 0, lid: B.lid || 0, rice: true, steam: B.steam || 0, face: B.face });
    if (B.lid) nasiMC(ctx, MB[0], MB[1], MS, B.yel || 0, B.dry || 0);
    if (on && B.cook) lampGlow(ctx, LAMP_C[0], LAMP_C[1], B.cook);
  } else drawMeter();
  if (o.front) o.front(ctx);
}
// grade malam di layar (sesudah adegan)
const malam = (ctx, k) => timeGrade(ctx, k, 'malam');
// jam inset (layar)
const jamInset = (ctx, x, y, r, h, fast, a = 1) => { if (a <= 0) return; scr(ctx, c => { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(.6 + .4 * easeOut(a), .6 + .4 * easeOut(a)); drawWallClock(c, 0, 0, r, h, fast); c.restore(); }); };

// ===== 0a HOOK: "Magic com Budi nyala dari subuh, biar nasinya anget terus."
// Waktu negatif (shot loop): subuh gelap, Budi menguap lalu mengulurkan tangan ke tuas. tl = 0: tuas ditekan (KLIK), lampu COOK menyala.
const H0 = { ny: wt(0, 'nyala'), su: wt(0, 'subuh'), bi: wt(0, 'biar'), an: wt(0, 'anget'), te: wt(0, 'terus'), ma: wt(0, 'malamnya') };
const TL = { a: 1.0, b: H0.ma - .15 };                 // time-lapse jam 5 -> 19
const hookJam = tl => tl < TL.a ? 4.9 + Math.max(0, tl) * .1 : lerp(5.0, 19, easeInOut(inv(TL.a, TL.b, tl)));
const hookNight = tl => tl < TL.a ? .55 : tl < 1.8 ? .55 * (1 - inv(TL.a, 1.8, tl)) : .85 * inv(2.4, TL.b, tl);
function hookScene(ctx, tl) {
  const te = tl + 100, lapse = win(tl, TL.a, TL.b, .2);
  const cam = CKS(tl, [[-3, { x: 430, y: 1130, z: 1.8 }], [-1, { x: 440, y: 1135, z: 1.85 }, ease], [0, { x: 470, y: 1150, z: 1.95 }, easeOut], [TL.a, { x: 480, y: 1150, z: 1.9 }, ease], [H0.ma, { x: 540, y: 1170, z: 2.05 }, easeInOut]], 2);
  const hand = tl < -1.1 ? null : tl < -.05 ? (() => { const u = easeInOut(inv(-1.1, -.05, tl)); return [lerp(BX + 100, LEVER[0], u), lerp(BK - 330, LEVER[1] - 20, u) - Math.sin(u * Math.PI) * 60]; })()
    : tl < .5 ? [LEVER[0], LEVER[1] - 20 + 12 * Math.sin(inv(0, .3, tl) * Math.PI)] : (() => { const u = easeInOut(inv(.5, 1.0, tl)); return [lerp(LEVER[0], BX + 100, u), lerp(LEVER[1] - 20, BK - 330, u)]; })();
  // time-lapse: Budi lompat-lompat posisi
  const jit = lapse > 0 ? Math.floor(tl * 4) : 0, R = rng(jit + 3), jx = lapse > 0 ? (R() - .5) * 90 : 0, jl = lapse > 0 ? (R() - .5) * .16 : 0;
  const fB = EM(tl, [[-9, { eyes: 'half', mouth: 'o', look: [.3, .3] }], [-1.2, { eyes: 'half', mouth: 'flat', look: [.9, .5] }], [0, 'netral', { look: [.9, .5] }], [H0.bi, 'bangga'], [H0.te, 'licik', { look: [.9, .4] }]], 1);
  const armsB = hand ? { R: reach(BX + jx, BK, S, 1, hand[0], hand[1], 1), L: idleArms(te, 1).L } : (tl < -1.4 ? { R: reach(BX, BK, S, 1, BX + 40, BK - 760, -1), L: idleArms(te, 1).L } : idleArms(te, 1));
  const cooking = tl >= 0 && tl < 1.6, warm = tl >= 1.6 ? 1 : 0;
  dapur(ctx, te, cam, { jam: hookJam(tl), fast: lapse, night: hookNight(tl), fB, armsB, bx: BX + jx, budiX: { lean: jl },
    mcB: { warm, cook: cooking ? .9 + .1 * Math.sin(te * 9) : 0, steam: tl > .3 && tl < 1.7 ? .9 : 0 }, mcI: { plug: 'out' },
    front: c => { if (hand) handDot(c, hand[0], hand[1]); } });
  malam(ctx, hookNight(tl));
  if (tl >= 0 && tl < .5) inCam(ctx, cam, c => sfxText(c, 'KLIK', LEVER[0] - 90, LEVER[1] - 150, 64, inv(0, .12, tl) * (1 - inv(.35, .5, tl)), '#fff', -.12));
  jamInset(ctx, 880, 520, 100, hookJam(tl), lapse, lapse);
  if (tl >= 0) tagSeq(ctx, tl, [['NYALA DARI SUBUH', H0.ny - .05, H0.bi, '#fff', 96], ['BIAR ANGET TERUS', H0.bi - .05, null, '#ffd23a', 98]], 300);
}
SH(0, H0.ma, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 0b "Malamnya, nasinya kuning, keras, disendok bunyi kletak."
const T0 = { ma: H0.ma, ku: wt(0, 'kuning'), ke: wt(0, 'keras'), di: wt(0, 'disendok'), kl: wt(0, 'kletak') };
SH(T0.ma, T0.ku, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T0.ma, { x: 520, y: 1130, z: 1.9 }], [T0.ku, { x: 570, y: 1110, z: 2.2 }, easeIn]], 2);
  const lid = easeOut(inv(T0.ma + .1, T0.ma + .5, t)), hx = MB[0] + 40, hy = MB[1] - 330 * MS - 40 * lid;
  dapur(ctx, t, cam, { jam: 19, night: .85, bx: 330, fB: EM(t, [[T0.ma - .2, 'netral', { look: [.9, .5] }], [T0.ma + .55, 'kaget', { look: [.9, .6] }]], 1),
    armsB: { R: reach(330, BK, S, 1, hx, hy, 1), L: idleArms(t, 1).L }, mcB: { lid, yel: 1, dry: .7 }, front: c => handDot(c, hx, hy) });
  malam(ctx, .85);
  tagSeq(ctx, t, [['MALAMNYA...', T0.ma - .05, null, '#9fd3ff', 110]], 300);
});
SH(T0.ku, ls(1), { tr: 'whip' }, (ctx, lt, t) => {
  const sh = hitShake(t, [T0.kl + .05], 18);
  // tampak atas: isi magic com memenuhi layar
  const cam = shCam(CKS(t, [[T0.ku, { x: 540, y: 1000, z: 1 }], [T0.kl, { x: 540, y: 1010, z: 1.08 }, ease], [ls(1), { x: 540, y: 1010, z: 1.1 }, ease]], 2), sh);
  inCam(ctx, cam, c => {
    c.fillStyle = LISTRIK.table; c.fillRect(-500, -500, 2100, 3000); c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = -500; y < 2500; y += 90) c.fillRect(-500, y, 2100, 6);
    drawPanciNasi(c, 540, 1050, 1.5, { t, yel: 1, dry: .9, dent: t > T0.kl ? [40, -10] : null });
    // centong: turun -> ditusuk 'kletak' -> mental
    const k1 = easeInOut(inv(T0.di - .3, T0.kl, t)), bounce = t > T0.kl ? Math.sin(inv(T0.kl, T0.kl + .4, t) * Math.PI) * 60 : 0;
    const cx = 640, cy = lerp(700, 1050, k1) - bounce, rot = -.35 + .15 * k1;
    // lengan dari luar layar kanan-atas
    c.save(); c.lineCap = 'round'; c.lineWidth = 22; c.strokeStyle = INK; c.beginPath(); c.moveTo(1250, 120); c.quadraticCurveTo(1000, 260, cx + Math.sin(-rot) * 230 * 1.4 + 20, cy - Math.cos(rot) * 230 * 1.4); c.stroke(); c.restore();
    drawCentong(c, cx, cy, 1.4, rot, { rice: 0 });
    handDot(c, cx + Math.sin(-rot) * 230 * 1.4 + 20, cy - Math.cos(rot) * 230 * 1.4);
    if (t > T0.kl) { const k = inv(T0.kl, T0.kl + .12, t) * (1 - inv(T0.kl + .7, T0.kl + 1, t)); c.save(); c.globalAlpha = k; burst(c, cx, 1060, 120 * k, 10, '#fff', 6); c.restore(); }
  });
  malam(ctx, .45);
  tagSeq(ctx, t, [['KUNING', T0.ku - .05, null, '#ffd23a', 120, 260], ['KERAS', T0.ke - .05, null, '#fff', 120, 400]]);
  if (t > T0.kl) sfxS(ctx, 'KLETAK!', 540, 1560, 150, inv(T0.kl, T0.kl + .12, t), '#fff', -.08);
});

// ===== 1 "Budi langsung nyalahin berasnya: Ini pasti beras murah!"
const T1 = { la: wt(1, 'langsung'), ny: wt(1, 'nyalahin'), in: wt(1, 'ini'), be: wt(1, 'beras'), mu: wt(1, 'murah') };
const SACK = [10, MCL.top];
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 320, y: 1130, z: 1.75 }], [T1.in, { x: 260, y: 1120, z: 1.85 }, easeInOut], [ls(2), { x: 250, y: 1115, z: 1.9 }, ease]], 2);
  const point = inv(T1.in - .25, T1.in + .05, t), jab = Math.abs(Math.sin((t - T1.in) * 10)) * win(t, T1.in, T1.mu + .4, .1);
  dapur(ctx, t, cam, { jam: 19.2, night: .85, fB: EM(t, [[ls(1) - .2, 'curiga', { look: [-.9, .4] }], [T1.in, { eyes: 'normal', mouth: 'teeth', browAng: -.4, look: [-.9, .5] }]], 1),
    armsB: point > 0 ? { L: reach(BX, BK, S, 1, lerp(BX - 60, SACK[0] + 90, point) - 20 * jab, lerp(BK - 330, SACK[1] - 240, point), -1), R: reach(BX, BK, S, 1, BX + 60, BK - 300, 1) } : idleArms(t, 1),
    mcB: { lid: 1, yel: 1, dry: .7 },
    front: c => drawKarung(c, SACK[0], SACK[1], .5, { label: 'MURAH', col: MCP.cheap }) });
  malam(ctx, .85);
  tagSeq(ctx, t, [['INI PASTI', T1.in - .05, null, '#fff', 104, 260], ['BERAS MURAH!', T1.be - .05, null, '#ffd23a', 120, 390]]);
});

// ===== 2a "Besoknya dia beli beras paling mahal." ===== 2b "Malamnya? Kuning lagi."
const T2 = { be: ls(2), bl: wt(2, 'beli'), pa: wt(2, 'paling'), mh: wt(2, 'mahal'), ma: wt(2, 'malamnya'), ku: wt(2, 'kuning') };
SH(ls(2), T2.ma, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 330, y: 1080, z: 1.7 }], [T2.pa, { x: 320, y: 1060, z: 1.8 }, ease], [T2.ma, { x: 320, y: 1055, z: 1.85 }, ease]], 2);
  const lift = easeOut(inv(T2.bl - .2, T2.pa, t)), sx = BX + 150, sy = lerp(BK - 330, BK - 520, lift);
  dapur(ctx, t, cam, { jam: 9, fB: EM(t, [[ls(2) - .2, 'licik', { look: [.6, -.2] }], [T2.pa, 'bangga']], 1),
    armsB: { L: reach(BX, BK, S, 1, sx - 75, sy - 200, -1), R: reach(BX, BK, S, 1, sx + 75, sy - 200, 1) },
    front: c => { drawKarung(c, sx, sy, .5, { label: 'PREMIUM', col: MCP.prem, shine: lift, t }); handDot(c, sx - 75, sy - 200); handDot(c, sx + 75, sy - 200); } });
  tagSeq(ctx, t, [['BESOKNYA', ls(2) - .05, T2.pa, '#fff', 104], ['PALING MAHAL', T2.pa - .05, null, '#ffd23a', 116]], 300);
});
SH(T2.ma, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T2.ma, { x: 500, y: 1130, z: 1.9 }], [T2.ku, { x: 540, y: 1140, z: 2.15 }, easeOut], [ls(3), { x: 545, y: 1140, z: 2.2 }, ease]], 2);
  const lid = easeOut(inv(T2.ma, T2.ma + .35, t));
  dapur(ctx, t, cam, { jam: 19, night: .85, bx: 330, fB: EM(t, [[T2.ma - .2, 'bangga', { look: [.9, .5] }], [T2.ku, 'sadar', { look: [.9, .6] }]], 1),
    armsB: { R: reach(330, BK, S, 1, MB[0] + 40, MB[1] - 330 * MS - 40 * lid, 1), L: idleArms(t, 1).L }, mcB: { lid, yel: 1, dry: .6 },
    front: c => { handDot(c, MB[0] + 40, MB[1] - 330 * MS - 40 * lid); drawKarung(c, SACK[0] + 60, SACK[1], .5, { label: 'PREMIUM', col: MCP.prem }); } });
  malam(ctx, .85);
  tagSeq(ctx, t, [['MALAMNYA?', T2.ma - .05, T2.ku, '#9fd3ff', 116], ['KUNING LAGI', T2.ku - .05, null, '#ffd23a', 120]], 300);
});

// ===== 3 "Padahal nasi Ibu, dari beras murah yang sama, malamnya masih putih dan pulen."
const T3 = { pa: ls(3), ib: wt(3, 'ibu'), be: wt(3, 'beras'), mu: wt(3, 'murah'), sa: wt(3, 'sama'), ma: wt(3, 'malamnya'), pu: wt(3, 'putih'), pl: wt(3, 'pulen') };
SH(ls(3), ls(4), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 470, y: 1110, z: 1.6 }], [T3.ib, { x: 1000, y: 1100, z: 1.6 }, easeInOut], [T3.be, { x: 820, y: 1070, z: 1.08 }, easeInOut], [T3.pu, { x: 830, y: 1060, z: 1.12 }, ease], [ls(4), { x: 830, y: 1060, z: 1.15 }, ease]], 2);
  const pI = [1180 - 140, BK - 300], pB = [430 + 140, BK - 300];
  dapur(ctx, t, cam, { jam: 19.3, night: .85, bx: 430, ix: 1180,
    fB: EM(t, [[ls(3) - .2, 'datar', { look: [.9, .2] }], [T3.pu, 'kaget', { look: [.9, .1] }]], 1),
    fI: EM(t, [[ls(3) - .2, 'netral', { look: [-.6, .3] }], [T3.pu, 'lega']], 2),
    armsB: { L: reach(430, BK, S, 1, pB[0] - 70, pB[1] - 10, -1), R: reach(430, BK, S, 1, pB[0] + 60, pB[1] - 10, 1) },
    armsI: { L: reach(1180, BK, S, -1, pI[0] - 60, pI[1] - 10, -1), R: reach(1180, BK, S, -1, pI[0] + 70, pI[1] - 10, 1) },
    mcB: { hide: true }, mcI: { hide: true },
    front: c => { drawPiringNasi(c, pB[0], pB[1], .42, { yel: 1, dry: .7 }); drawPiringNasi(c, pI[0], pI[1], .42, { yel: 0, steam: 1, t });
      const sk = inv(T3.be - .1, T3.be + .2, t); if (sk > 0) { c.save(); c.globalAlpha = sk; drawKarung(c, 805, MCL.top, .45 * (.8 + .2 * easeOut(sk)), { label: 'MURAH', col: MCP.cheap }); c.restore(); } } });
  malam(ctx, .8);
  tagSeq(ctx, t, [['NASI IBU', T3.ib - .05, T3.be, '#fff', 110], ['BERAS YANG SAMA', T3.be - .05, T3.pu, '#9fd3ff', 100], ['PUTIH & PULEN', T3.pu - .05, null, '#ffd23a', 112]], 300);
});

// ===== 4a "Bedanya, begitu matang, magic com Ibu langsung dicabut."
const T4 = { be: ls(4), bg: wt(4, 'begitu'), mt: wt(4, 'matang'), mg: wt(4, 'magic'), di: wt(4, 'dicabut'), na: wt(4, 'nasinya'), ku: wt(4, 'kulkas'), ma: wt(4, 'malamnya'), dk: wt(4, 'dikukus') };
const IX4 = 840;
SH(ls(4), T4.na, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 1000, y: 1130, z: 1.7 }], [T4.mt, { x: 1010, y: 1150, z: 1.85 }, ease], [T4.di, { x: 960, y: 1160, z: 2.0 }, easeInOut], [T4.na, { x: 960, y: 1160, z: 2.05 }, ease]], 2);
  const done = t > T4.mt, pull = easeOut(inv(T4.di - .05, T4.di + .3, t));
  const reachK = easeInOut(inv(T4.di - .7, T4.di - .1, t));
  const plug = pull > 0 ? [lerp(HOLE_I[0], HOLE_I[0] + 40, pull), lerp(HOLE_I[1], HOLE_I[1] - 120, pull), .3 * pull, pull] : 'in';
  const hand = pull > 0 ? [plug[0] + 10, plug[1] - 50] : [lerp(IX4 + 90, HOLE_I[0] + 5, reachK), lerp(BK - 330, HOLE_I[1] - 55, reachK)];
  dapur(ctx, t, cam, { jam: 6.5 + .5 * inv(ls(4), T4.na, t), ix: IX4, flipI: 1, fI: EM(t, [[ls(4) - .2, 'netral', { look: [.8, .5] }], [T4.di, 'lega', { look: [.8, .6] }]], 2),
    armsI: { R: reachK > 0 ? reach(IX4, BK, S, 1, hand[0], hand[1], 1) : idleArms(t, 2).R, L: idleArms(t, 2).L },
    mcI: { plug, warm: done ? 1 : 0, cook: done ? 0 : .9 + .1 * Math.sin(t * 9), steam: done ? .3 : .9 }, mcB: { hide: true },
    front: c => { if (reachK > 0) handDot(c, hand[0], hand[1]); } });
  if (done && t < T4.mt + .6) inCam(ctx, cam, c => sfxText(c, 'TING!', MI[0] + 150, MI[1] - 380, 70, inv(T4.mt, T4.mt + .12, t) * (1 - inv(T4.mt + .45, T4.mt + .6, t)), '#ffd23a', .1));
  if (pull > 0 && t < T4.di + .6) inCam(ctx, cam, c => sfxText(c, 'CABUT!', HOLE_I[0] + 70, HOLE_I[1] - 330, 62, inv(T4.di, T4.di + .12, t) * (1 - inv(T4.di + .45, T4.di + .6, t)), '#fff', -.1));
  tagSeq(ctx, t, [['BEGITU MATANG', T4.mt - .05, T4.di, '#fff', 106], ['LANGSUNG DICABUT', T4.di - .05, null, '#ffd23a', 100]], 300);
});
// ===== 4b "Nasinya masuk kulkas," ===== 4c "malamnya dikukus."
SH(T4.na, T4.ma, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T4.na, { x: 1500, y: 1120, z: 1.6 }], [T4.ku, { x: 1580, y: 1120, z: 1.7 }, ease], [T4.ma, { x: 1590, y: 1120, z: 1.72 }, ease]], 2);
  const mv = easeInOut(inv(T4.na, T4.ku + .2, t)), door = easeOut(inv(T4.na - .1, T4.na + .4, t)) * (1 - easeInOut(inv(T4.ku + .45, T4.ma, t)));
  const bxp = lerp(1440, FR[0] - 20, mv), byp = lerp(BK - 470, FR[1] - 230, mv), ix = 1400;
  dapur(ctx, t, cam, { jam: 7.2, ix, fI: EM(t, [[T4.na - .2, 'lega', { look: [.8, .3] }]], 2), flipI: 1, fridge: { door },
    armsI: { L: reach(ix, BK, S, 1, bxp - 60, byp - 50, -1), R: reach(ix, BK, S, 1, bxp + 60, byp - 50, 1) }, mcB: { hide: true }, mcI: { hide: true },
    back: c => { if (mv >= .98) drawBox(c, bxp, byp, .5, { fill: .8, food: MCP.rice }); },
    front: c => { if (mv < .98) drawBox(c, bxp, byp, .5, { fill: .8, food: MCP.rice }); handDot(c, bxp - 60, byp - 50); handDot(c, bxp + 60, byp - 50); } });
  tagSeq(ctx, t, [['MASUK KULKAS', T4.ku - .05, null, '#9fd3ff', 110]], 300);
});
SH(T4.ma, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T4.ma, { x: 1200, y: 1110, z: 1.75 }], [T4.dk, { x: 1220, y: 1100, z: 1.85 }, easeOut], [ls(5), { x: 1220, y: 1100, z: 1.88 }, ease]], 2);
  const lift = easeOut(inv(T4.dk - .1, T4.dk + .3, t)) * 120, ix = 1420;
  dapur(ctx, t, cam, { jam: 18.6, night: .85, ix, fI: EM(t, [[T4.ma - .2, 'netral', { look: [-.8, .4] }], [T4.dk, 'lega']], 2),
    armsI: { R: reach(ix, BK, S, -1, 1250, MCL.top - 350 * .55 - 110 * .55 - lift * .55, 1), L: idleArms(t, 2).L }, mcB: { hide: true }, mcI: { hide: true },
    front: c => { drawStove(c, 1250, MCL.top, .6, { t, fire: .8 }); drawDandang(c, 1250, MCL.top - 128 * .6, .55, { t, steam: .6 + .4 * (lift > 0 ? 1 : 0), lift }); handDot(c, 1250, MCL.top - 77 - 350 * .55 - 110 * .55 - lift * .55); } });
  malam(ctx, .8);
  tagSeq(ctx, t, [['MALAMNYA DIKUKUS', T4.ma - .05, null, '#fff', 100]], 300);
});

// ===== 5 "Budi ketawa: Dicabut? Mode anget itu listriknya kecil, Bu!"
const T5 = { bu: ls(5), ke: wt(5, 'ketawa'), di: wt(5, 'dicabut'), mo: wt(5, 'mode'), li: wt(5, 'listriknya'), kc: wt(5, 'kecil'), b: wt(5, 'bu') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 440, y: 1110, z: 1.6 }], [T5.di, { x: 470, y: 1110, z: 1.65 }, ease], [T5.li, { x: 840, y: 1060, z: .86 }, easeInOut], [ls(6), { x: 842, y: 1060, z: .87 }, ease]], 2);
  const laugh = win(t, T5.ke - .1, T5.di, .1), shake2 = Math.sin(t * 26) * laugh;
  const pinch = inv(T5.li - .2, T5.li + .1, t);
  dapur(ctx, t, cam, { jam: 19.4, night: .85, bx: 330,
    fB: EM(t, [[ls(5) - .2, { eyes: 'happy', mouth: 'o', browUp: .4 }], [T5.di, 'sombong', { look: [.9, 0] }], [T5.li, 'licik', { look: [.9, 0] }]], 1),
    budiX: { bob: Math.abs(shake2) * .02, lean: laugh * -.08 },
    armsB: pinch > 0 ? { R: reach(330, BK, S, 1, 330 + 150, BK - 470, 1), L: reach(330, BK, S, 1, 330 + 60, BK - 330, -1) } : laugh > 0 ? { L: reach(330, BK, S, 1, 330 + 70, BK - 420, -1), R: reach(330, BK, S, 1, 330 + 100, BK - 400, 1) } : idleArms(t, 1),
    fI: EM(t, [[ls(5) - .2, 'datar', { look: [-.9, .1] }]], 2), armsI: { L: reach(IX, BK, S, -1, IX - 160, BK - 300, -1), R: reach(IX, BK, S, -1, IX - 20, BK - 300, 1) },
    mcI: { plug: 'out' },
    front: c => { drawPiringNasi(c, IX - 90, BK - 300, .42, { yel: 0, steam: .7, t });  } });
  if (laugh > 0) inCam(ctx, cam, c => sfxText(c, 'HAHAHA', 330, BK - 760, 70, laugh, '#fff', -.1));
  malam(ctx, .8);
  tagSeq(ctx, t, [['DICABUT?', T5.di - .05, T5.li, '#fff', 120], ['LISTRIKNYA KECIL!', T5.li - .05, null, '#ffd23a', 100]], 300);
});

// ===== 6 "Rani nyolokin alat pengukur listrik di magic com Budi."
const T6 = { ra: ls(6), ny: wt(6, 'nyolokin'), al: wt(6, 'alat'), li: wt(6, 'listrik'), mg: wt(6, 'magic'), bu: wt(6, 'budi') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 760, y: 1110, z: 1.55 }], [T6.al, { x: 780, y: 1150, z: 1.75 }, ease], [T6.bu, { x: 790, y: 1200, z: 2.0 }, easeInOut], [ls(7), { x: 790, y: 1210, z: 2.05 }, ease]], 2);
  const down = easeInOut(inv(T6.al, T6.mg - .1, t)), mp = [lerp(RX - 40, METER[0], down), lerp(BK - 420, METER[1], down)];
  const plugIn = t > T6.bu;
  dapur(ctx, t, cam, { jam: 6.2, fR: EM(t, [[ls(6) - .2, 'licik', { look: [-.4, .5] }], [T6.bu, 'sombong', { look: [-.6, .5] }]], 3),
    armsR: { L: reach(RX, BK, S, -1, mp[0] - 50, mp[1] - 120, -1), R: reach(RX, BK, S, -1, mp[0] + 50, mp[1] - 120, 1) },
    fB: EM(t, [[ls(6) - .2, 'curiga', { look: [.9, .3] }]], 1),
    meter: { kwh: '0,00', w: '0 W', pos: mp }, plugB: plugIn ? 'meter' : 'in', mcB: { warm: 0 },
    front: c => { handDot(c, mp[0] - 50, mp[1] - 120); handDot(c, mp[0] + 50, mp[1] - 120); } });
  if (plugIn) inCam(ctx, cam, c => sfxText(c, 'KLIK', SOCK[0] + 30, SOCK[1] + 110, 56, inv(T6.bu, T6.bu + .12, t), '#fff', -.1));
  tagSeq(ctx, t, [['ALAT UKUR LISTRIK', T6.al - .05, null, '#9fd3ff', 96]], 300);
});

// ===== 7-9: angka meteran + batang MASAK vs NGANGETIN (panel di bawah layar)
const T7 = { pa: ls(7), ma: wt(7, 'masak'), an: wt(7, 'angkanya'), na: wt(7, 'naik'), ce: wt(7, 'cepat'), se: wt(7, 'setengah'), ja: wt(7, 'jam'), te: wt(7, 'terus'), be: wt(7, 'berhenti') };
const T8 = { pa: ls(8), mo: wt(8, 'mode'), an: wt(8, 'anget'), nk: wt(8, 'naiknya'), pe: wt(8, 'pelan'), ta: wt(8, 'tapi'), ng: wt(8, 'nggak'), pr: wt(8, 'pernah'), be: wt(8, 'berhenti') };
const T9 = { ma: ls(9), li: wt(9, 'listrik'), ng: wt(9, 'ngangetin'), na: wt(9, 'ngalahin'), ms: wt(9, 'masaknya') };
const KW_M = .11, KW_W = .19, BARK = 5;        // 0,11 kWh masak; 0,19 kWh ngangetin 12 jam; skala batang
const kwMasak = t => KW_M * easeOut(inv(T7.na - .1, T7.be, t));
const kwWarm = t => t < T8.nk ? 0 : t < T9.ma ? .09 * inv(T8.nk, T9.ma, t) : .09 + .1 * easeInOut(inv(T9.ma, T9.na + .1, t));
const jam79 = t => t < T7.be ? 6 + .5 * inv(T7.na - .1, T7.be, t) : t < T9.ma ? 6.5 + 7.5 * inv(T8.nk, T9.ma, t) : 14 + 5 * inv(T9.ma, T9.na + .1, t);
const fmt = v => v.toFixed(2).replace('.', ',');
function meterScene(ctx, t, cam, o = {}) {
  const cooking = t < T7.be, kwh = kwMasak(t) + kwWarm(t);
  dapur(ctx, t, cam, Object.assign({ jam: jam79(t), fast: t > T8.nk ? 1 : 0, meter: { kwh: fmt(kwh), w: cooking ? '350 W' : '15 W', t, hot: o.hot || 0 }, plugB: 'meter',
    mcB: { warm: cooking ? 0 : 1, cook: cooking && t > T7.ma ? 1 : 0, steam: cooking && t > T7.ma ? .7 : 0 },
    fB: o.fB, bx: o.bx }, o.dap || {}));
}
const barPanel = (ctx, t, a = 1) => scr(ctx, c => { c.save(); c.globalAlpha = a; c.translate(0, (1 - easeOut(a)) * 300);
  drawBarListrik(c, 540, 1845, .78, { a: kwMasak(t) * BARK, b: kwWarm(t) * BARK, line: inv(T7.be, T7.be + .3, t), win: inv(T9.na, T9.na + .3, t) }); c.restore(); });
const CAMM = { x: 760, y: 1450, z: 2.6 };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 770, y: 1430, z: 2.4 }], [T7.na, CAMM, easeOut], [ls(8), { x: 760, y: 1455, z: 2.65 }, ease]], 2);
  meterScene(ctx, t, cam);
  barPanel(ctx, t, inv(ls(7), ls(7) + .3, t));
  jamInset(ctx, 900, 1140, 95, jam79(t), 0, inv(T7.se - .2, T7.se + .1, t));
  tagSeq(ctx, t, [['PAS MASAK', ls(7) - .05, T7.na, '#fff', 104], ['NAIK CEPAT', T7.na - .05, T7.se, '#ff8a3a', 108], ['SETENGAH JAM', T7.se - .05, T7.be, '#fff', 96], ['BERHENTI', T7.be - .05, null, '#ffd23a', 116]], 840);
});
SH(ls(8), ls(9), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 760, y: 1455, z: 2.65 }], [ls(9), { x: 750, y: 1460, z: 2.75 }, ease]], 2);
  meterScene(ctx, t, cam);
  barPanel(ctx, t);
  jamInset(ctx, 900, 1140, 95, jam79(t), 1, 1);
  tagSeq(ctx, t, [['MODE ANGET', ls(8) - .05, T8.pe, '#fff', 104], ['NAIK PELAN...', T8.pe - .05, T8.ng, '#e5262a', 104], ['NGGAK PERNAH BERHENTI', T8.ng - .05, null, '#ffd23a', 80]], 840);
});
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const pull = T9.na - .05;
  const cam = CKS(t, [[ls(9), { x: 750, y: 1460, z: 2.75 }], [pull, { x: 750, y: 1465, z: 2.85 }, ease], [pull + .35, { x: 420, y: 1130, z: 1.6 }, easeInOut], [ls(10), { x: 420, y: 1130, z: 1.62 }, ease]], 2);
  const night = inv(ls(9) - .1, ls(9) + .5, t) * .8;
  meterScene(ctx, t, cam, { hot: inv(T9.na - .2, T9.na, t), bx: BX, fB: EM(t, [[ls(9) - .2, 'sombong', { look: [.9, .3] }], [T9.na + .2, 'kaget', { look: [.5, .9] }]], 1), dap: { night } });
  malam(ctx, night);
  barPanel(ctx, t);
  jamInset(ctx, 900, 1140, 95, jam79(t), t < T9.na ? 1 : 0, 1 - inv(pull, pull + .3, t));
  tagSeq(ctx, t, [['MALAMNYA', ls(9) - .05, pull, '#9fd3ff', 110, 840]]);
  tagSeq(ctx, t, [['NGALAHIN!', T9.na + .25, null, '#ffd23a', 130]], 300);
});

// ===== 10a "Jadi begini. Mode anget itu bukan istirahat."
const T10 = { ja: ls(10), bg: wt(10, 'begini'), mo: wt(10, 'mode'), bu: wt(10, 'bukan'), is: wt(10, 'istirahat'), na: wt(10, 'nasinya'), te: wt(10, 'tetap'), di: wt(10, 'dipanasin'), pe: wt(10, 'pelanpelan'), se: wt(10, 'seharian') };
SH(ls(10), T10.na, { tr: 'whip' }, (ctx, lt, t) => {
  const sh = hitShake(t, [T10.bu], 10);
  const cam = shCam(CKS(t, [[ls(10), { x: 600, y: 1180, z: 2.0 }], [T10.bu, { x: 600, y: 1190, z: 2.4 }, easeOut], [T10.na, { x: 600, y: 1190, z: 2.5 }, ease]], 2), sh);
  const face = t < T10.bu ? { eyes: 'happy', mouth: 'o' } : EM(t, [[T10.bu, 'ngeden', { sweat: 1 }]], 7);
  dapur(ctx, t, cam, { jam: 13, fB: EM(t, [[ls(10) - .2, 'datar']], 1), mcB: { warm: 1, face } });
  if (t < T10.bu) inCam(ctx, cam, c => { for (let i = 0; i < 3; i++) { const p = ((t - ls(10)) * .7 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(p * Math.PI); text(c, 'z', MB[0] + 170 + p * 70, MB[1] - 290 - p * 110, 40 + 20 * i, '#fff', INK, 6); c.restore(); } });
  tagSeq(ctx, t, [['JADI BEGINI', ls(10) - .05, T10.mo, '#fff', 110], ['MODE ANGET', T10.mo - .05, T10.bu, '#ffd23a', 110], ['BUKAN ISTIRAHAT', T10.bu - .05, null, '#ff8a5a', 104]], 300);
});
// ===== 10b "Nasinya tetap dipanasin, pelan-pelan, seharian." (potongan magic com)
SH(T10.na, ls(11), { tr: 'portal' }, (ctx, lt, t) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2f4a'); g.addColorStop(1, '#3d2a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const k = inv(T10.na, ls(11), t), hours = 7 + 12 * k;
  drawPotongMagic(ctx, 540, 1560, 1.25, { t, heat: .55 + .45 * (.5 + .5 * Math.sin(t * 3)), yel: .9 * k, vapor: .8 });
  jamInset(ctx, 540, 640, 120, hours, 1, inv(T10.se - .3, T10.se, t));
  tagSeq(ctx, t, [['TETAP DIPANASIN', T10.te - .05, T10.pe, '#ff8a5a', 104], ['PELAN-PELAN', T10.pe - .05, T10.se, '#fff', 110], ['SEHARIAN', T10.se - .05, null, '#ffd23a', 124]], 300);
});

// ===== 11 "Airnya nguap sedikit demi sedikit, nasinya kering, lama-lama berubah warna." (dunia mikro)
const T11 = { ai: ls(11), ng: wt(11, 'nguap'), se: wt(11, 'sedikit'), na: wt(11, 'nasinya'), ke: wt(11, 'kering'), la: wt(11, 'lamalama'), be: wt(11, 'berubah'), wa: wt(11, 'warna') };
const DROPS = (() => { const r = rng(11), o = []; for (let i = 0; i < 16; i++) o.push({ x: -200 + r() * 400, y: -60 + r() * 120, d: r(), sp: .8 + r() * .5 }); return o; })();
SH(ls(11), ls(12), { tr: 'portal' }, (ctx, lt, t) => {
  const yel = easeInOut(inv(T11.be - .2, T11.wa + .4, t)), dry = easeInOut(inv(T11.ng, T11.ke + .4, t));
  butirBG(ctx, t, yel);
  const left = 1 - inv(T11.ng - .2, T11.ke + .3, t);
  drawButir(ctx, 540, 1100, 1.15, { yel, dry, drops: left, t, face: EM(t, [[ls(11) - .2, 'netral'], [T11.ng, 'cemas', { look: [0, -.6] }], [T11.ke, 'meringis'], [T11.be, 'sadar']], 8) });
  DROPS.forEach(d => { const st = T11.ng - .2 + d.d * (T11.ke - T11.ng), p = (t - st) * d.sp; if (p < 0 || p > 1.6) return; const up = p * 900;
    drawUapAir(ctx, 540 + d.x * 1.1 + Math.sin(p * 5 + d.d * 9) * 30, 1100 + d.y - up, 22, 1 - inv(1, 1.6, p)); });
  tagSeq(ctx, t, [['AIRNYA NGUAP', ls(11) - .05, T11.na, '#9fd3ff', 108], ['KERING', T11.ke - .05, T11.be, '#fff', 124], ['BERUBAH WARNA', T11.be - .05, null, '#ffd23a', 108]], 300);
});

// ===== 12 "Kayak sayur yang diangetin terus dari pagi: nggak basi, tapi malamnya udah beda rasa."
const T12 = { ka: ls(12), sa: wt(12, 'sayur'), di: wt(12, 'diangetin'), pa: wt(12, 'pagi'), ng: wt(12, 'nggak'), ba: wt(12, 'basi'), ta: wt(12, 'tapi'), ma: wt(12, 'malamnya'), be: wt(12, 'beda'), ra: wt(12, 'rasa') };
const STV = [620, MCL.top];
SH(ls(12), ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 560, y: 1130, z: 1.75 }], [T12.ng, { x: 540, y: 1130, z: 1.8 }, ease], [T12.be, { x: 470, y: 1120, z: 1.95 }, easeInOut], [ls(13), { x: 470, y: 1120, z: 2.0 }, ease]], 2);
  const day = inv(T12.pa, T12.ma + .2, t), night = inv(T12.ta, T12.ma + .2, t) * .8, old = easeInOut(inv(T12.pa, T12.be, t));
  const taste = inv(T12.be - .4, T12.be, t), sp = [lerp(STV[0] - 40, BX + 170, taste), lerp(STV[1] - 250, BK - 400, taste)];
  dapur(ctx, t, cam, { jam: 6 + 13 * day, fast: win(t, T12.pa, T12.ma + .2), night, mcB: { hide: true }, mcI: { hide: true },
    fB: EM(t, [[ls(12) - .2, 'netral', { look: [.9, .5] }], [T12.ba, 'lega', { look: [.9, .5] }], [T12.be + .1, 'meringis']], 1),
    armsB: { R: reach(BX, BK, S, 1, sp[0], sp[1], 1), L: idleArms(t, 1).L },
    front: c => { drawStove(c, STV[0], STV[1], .78, { t, fire: .35 }); drawPanciSayur(c, STV[0], STV[1] - 128 * .78, .72, { old, steam: .7, t });
      const ex = lerp(-40, -60, taste), ey = lerp(90, -40, taste); line(c, sp[0], sp[1], sp[0] + ex, sp[1] + ey, 9, '#c9ccd6'); ellipse(c, sp[0] + ex * 1.12, sp[1] + ey * 1.12, 22, 12); fillStroke(c, '#c9ccd6', 4); handDot(c, sp[0], sp[1]); } });
  malam(ctx, night);
  tagSeq(ctx, t, [['SAYUR DIANGETIN', T12.di - .05, T12.ng, '#fff', 104], ['NGGAK BASI', T12.ng - .05, T12.ta, '#7ee08a', 116], ['TAPI BEDA RASA', T12.be - .05, null, '#ffd23a', 108]], 300);
});

// ===== 13a "Sekarang Budi nyabut magic com-nya tiap pagi." ===== 13b "Soalnya dia masih ingat, waktu" -> loop
const T13 = { se: ls(13), ny: wt(13, 'nyabut'), ti: wt(13, 'tiap'), pa: wt(13, 'pagi'), so: wt(13, 'soalnya') };
SH(ls(13), T13.so, { tr: 'dissolve' }, (ctx, lt, t) => {
  const bx = 470, cam = CKS(t, [[ls(13), { x: 650, y: 1130, z: 1.7 }], [T13.ny, { x: 700, y: 1160, z: 1.9 }, easeOut], [T13.so, { x: 700, y: 1160, z: 1.95 }, ease]], 2);
  const reachK = easeInOut(inv(ls(13), T13.ny - .05, t)), pull = easeOut(inv(T13.ny - .05, T13.ny + .3, t));
  const plug = pull > 0 ? [lerp(HOLE_B[0], HOLE_B[0] - 30, pull), lerp(HOLE_B[1], HOLE_B[1] - 120, pull), -.3 * pull, pull] : 'in';
  const hand = pull > 0 ? [plug[0] - 10, plug[1] - 50] : [lerp(bx + 100, HOLE_B[0] - 5, reachK), lerp(BK - 330, HOLE_B[1] - 55, reachK)];
  dapur(ctx, t, cam, { jam: 6.6, bx, fB: EM(t, [[ls(13) - .2, 'netral', { look: [.9, .6] }], [T13.ny, 'bangga']], 1),
    armsB: { R: reach(bx, BK, S, 1, hand[0], hand[1], 1), L: idleArms(t, 1).L }, plugB: plug, mcB: { warm: 1 },
    front: c => handDot(c, hand[0], hand[1]) });
  if (pull > 0) inCam(ctx, cam, c => sfxText(c, 'CABUT!', HOLE_B[0] + 20, HOLE_B[1] - 300, 62, inv(T13.ny, T13.ny + .12, t) * (1 - inv(T13.ny + .5, T13.ny + .65, t)), '#fff', .1));
  tagSeq(ctx, t, [['SEKARANG', ls(13) - .05, T13.ti, '#fff', 110], ['TIAP PAGI', T13.ti - .05, null, '#ffd23a', 120]], 300);
});
SH(T13.so, ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));

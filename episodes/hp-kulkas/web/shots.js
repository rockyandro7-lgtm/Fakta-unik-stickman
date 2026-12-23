// ---------- Mitos Rumahan: "HP panas dimasukin kulkas biar adem?" (VERSI 3D, ~62,4 dtk, tanpa CTA) ----------
// Bentuk cerita ke-59 "HP dikira telur, naik level ke freezer": adem 10 menit -> Ibu mau goreng HP -> freezer -> kamera buram, embunnya di DALAM.
// Jawaban: badan HP dingin + udara hangat = uap air nempel jadi embun. Analogi: gelas es teh keringetan. Loop: habis main 2 jam lagi, HP masuk kulkas lagi.
const KX = KL3.x, KFZ = KL3.z + KL3.d / 2;      // depan kulkas
const dapurH = (t, k = {}) => { dapur3d(t); return kulkasF3d(Object.assign({ t, mood: 'happy', look: .5 }, k)); };
const lirik = (x, y = 0, m = 'flat') => ({ eyes: 'normal', mouth: m, look: [x, y] });
const hpDi = (p, yaw = 0, rx = 0, rz = 0) => M4.chain(M4.T(p), M4.RY(yaw), M4.RX(rx), M4.RZ(rz));
const HH = .215;

// ===== 0 HOOK: Budi naruh HP di kulkas, persis di sebelah telur. =====
const T0 = { na: wt(0, 'naruh'), hp: wt(0, 'hp'), ku: wt(0, 'kulkas'), pe: wt(0, 'persis'), te: wt(0, 'telur') };
const M12 = { hb: wt(12, 'habis') - ENDT, ma: wt(12, 'main') - ENDT };
function hookScene(ctx, lt) {
  const te = lt + 80, tr = T0.hp + .12, msk = easeInOut(inv(-.35, tr, lt)), lps = easeInOut(inv(tr + .12, tr + .6, lt)), bk = easeOut(inv(-1.0, -.45, lt));
  const cam = goyang(kam(lt, [[-3, [-.3, 1.4, 3.1, -.38, 1.05, -.4, 40]], [-.5, [-.36, 1.35, 2.35, -.46, 1.0, -.4, 40], ease], [0, [-.32, 1.3, 2.1, -.4, .96, -.4, 40], ease], [T0.ku, [-.4, 1.2, 1.7, -.5, .9, -.5, 40], ease], [T0.te - .15, [-.72, .92, .55, -.78, .76, -.7, 40], ease], [ls(1), [-.74, .9, .46, -.8, .755, -.7, 40], ease]]), lt, [tr], .01);
  const f = EM(lt, [[-3, 'licik', { look: [-.5, .3] }], [-.6, 'netral', { look: [-.7, .4] }], [tr + .2, 'bangga']], 1), hf = lt < tr ? { eyes: 'wide', mouth: 'wobble', look: [-.4, .2] } : { eyes: 'normal', mouth: 'wobble', look: [-.8, 0] };
  draw3d(ctx, cam, () => {
    dapurH(te, { door: lerp(.05, .92, bk), mood: 'happy' }); const kd = win(lt, T0.te - .6, 99); telurRak(te, i => lt < tr ? { eyes: 'normal', mouth: 'flat', look: [.7, -.2] } : lirik(.8, .05, i === 3 ? 'o' : 'flat'));
    const luar = lt < -.35 ? [-.42 + .02 * Math.sin(lt * 5), .98, -.02] : [-.42, .98, -.02], p = V3.lerp(luar, slotHP, msk); p[1] += Math.sin(msk * Math.PI) * .05; const H = hpMuka(hpDi(p, lerp(.25, .12, msk), -.06, lerp(-.12, 0, msk)), lerp(.27, HH, msk), hf, lerp(.95, .7, inv(tr, ls(1), lt)), te, 'A');
    const tg = lps > 0 ? null : H.pt(150, 60, 0); orang({ x: -.06, z: -.18, yaw: -.42, t: te, tt: lt, face: f, headYaw: -.12, headPitch: .06, arms: { R: tg ? ke(tg, [.7, -.7, .3], 2.6) : ke(V3.lerp(slotHP, [-.36, .9, -.05], lps), [.7, -.7, .3], 2.6), L: bk < 1 || lt < .6 ? lok(.04, .74, .26, [.9, -.4, 0]) : lok(.2, .8, .3, [.9, -.5, 0]) } });
  });
  if (lt < tr) { const a = G3.project([-.42, 1.1, 0]); scr(ctx, c => { for (let i = 0; i < 3; i++) { const q = (te * .8 + i / 3) % 1; uap(c, a[0] - 70 + i * 60, a[1] - 40 - q * 130, 40 + 20 * q, .5 * (1 - q) * (1 - msk), '255,220,200'); } }); }
  tag(ctx, 'HP MASUK KULKAS', win(lt, T0.na - .1, T0.pe - .05), '#8fd4ff', 540, 290, 102); tag(ctx, 'SEBELAH TELUR', win(lt, T0.pe, ls(1) + .2), '#ffd23a', 540, 290, 116, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Habis dipakai main 2 jam, HP-nya panas banget. Di kulkas 10 menit, langsung adem. =====
const T1 = { ma: wt(1, 'main'), ja: wt(1, 'jam'), pa: wt(1, 'panas'), di: wt(1, 'di'), me: wt(1, 'menit'), la: wt(1, 'langsung'), ad: wt(1, 'adem') };
const isiGimH = (c, t) => { const g = c.createLinearGradient(0, -LH, 0, LH); g.addColorStop(0, '#5a4fd6'); g.addColorStop(1, '#ff9bd0'); c.fillStyle = g; c.fillRect(-LW, -LH, LW * 2, LH * 2); for (let i = 0; i < 7; i++) { const y = ((t * 170 + i * 97) % 640) - 320, x = Math.sin(i * 2.7) * 95; star5(c, x, y, 22, t * 2 + i, i % 3 ? '#ffe14d' : '#7cf0ff'); } const px = Math.sin(t * 2.1) * 80; path(c, [[px, 130], [px + 34, 200], [px, 180], [px - 34, 200]]); fillStroke(c, '#ffffff', 7); text(c, String(120 + Math.floor(t * 3) * 10), 0, -215, 54, '#fff', INK, 8); };
SH(ls(1), T1.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const pn = easeInOut(inv(T1.ja, T1.pa + .2, t)), cam = kam(t, [[ls(1), [.1, 1.35, 2.3, .08, 1.06, 0, 40]], [T1.di, [.1, 1.32, 1.85, .08, 1.06, 0, 40], ease]]), f = EM(t, [[ls(1), 'ngeden', { look: [.6, .4] }], [T1.pa - .05, 'meringis']], 3);
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, karpetX: .1 }); const P = [.27, .96, .34], H = hp3d(hpDi(P, .1, -.08, -.04 + (pn > .9 ? Math.sin(t * 40) * .02 : 0)), { key: 'gim', h: .42, t, isi: c => { isiGimH(c, t); if (pn > 0) { c.fillStyle = `rgba(255,70,40,${.5 * pn})`; c.fillRect(-LW, -LH, LW * 2, LH * 2); } } }), h = pegangHP(H); const B = orang({ x: -.16, z: -.1, yaw: .2, t, face: f, headYaw: .12, headPitch: .06, arms: { L: ke(h.R, [.9, -.6, 0], 2.4), R: ke(h.L, [.9, -.6, 0], 2.4) } }); if (pn < .9) jempol3(H, B.hand.L, 60 + Math.sin(t * 9) * 40, 120 + Math.cos(t * 12) * 30); });
  const a = G3.project([.27, 1.2, .34]); scr(ctx, c => { for (let i = 0; i < 4; i++) { const q = (t * .9 + i / 4) % 1; uap(c, a[0] - 110 + i * 70, a[1] - 20 - q * 170, 46 + 26 * q, .6 * (1 - q) * pn, '255,200,170'); } });
  jamCepat(ctx, 880, 600, .8, 1 + inv(ls(1), T1.ja + .2, t) * 2, { col: '#ffd23a' }); tag(ctx, 'MAIN 2 JAM', win(t, T1.ma - .1, T1.pa - .1), '#ffd23a', 540, 290, 124); tag(ctx, 'PANAS BANGET!', win(t, T1.pa - .05, T1.di), '#ff6a5a', 540, 290, 116, .04);
});
SH(T1.di - .06, ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const ad = easeInOut(inv(T1.me - .2, T1.ad, t)), cam = kam(t, [[T1.di - .06, [-.72, .95, .72, -.79, .77, -.7, 40]], [ls(2), [-.73, .92, .52, -.79, .765, -.7, 40], ease]]), hf = ad < .5 ? { eyes: 'flinch', mouth: 'wobble' } : { eyes: 'happy', mouth: 'smile' };
  draw3d(ctx, cam, () => { dapurH(t, { door: .95 }); telurRak(t, i => lirik(.8, 0, ad > .6 ? 'smile' : 'flat')); hpMuka(hpDi(slotHP, .1, -.05), HH, hf, lerp(.95, -.1, ad), t, 'A'); });
  jamCepat(ctx, 860, 560, .8, 1 + ad * .17, { col: '#8fd4ff' }); const p = G3.project(slotHP); scr(ctx, c => { glint(c, p[0] - 60, p[1] - 150, 90, t, T1.ad, .6); }); tag(ctx, '10 MENIT', win(t, T1.me - .3, T1.la - .05), '#8fd4ff', 540, 290, 132); tag(ctx, 'LANGSUNG ADEM', win(t, T1.la, ls(2) + .2), '#7cf0a0', 540, 290, 110, .04);
});

// ===== 2 Budi bangga: "Pinter, kan? Panas, kulkasin. Panas lagi, kulkasin lagi." =====
const T2 = { pi: wt(2, 'pinter'), p1: wt(2, 'panas'), k1: wt(2, 'kulkasin'), p2: wt(2, 'panas', 0, 1), k2: wt(2, 'kulkasin', 0, 1) };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(2), [-.16, 1.36, 2.75, -.22, 1.05, -.3, 40]], [ls(3), [-.18, 1.34, 2.4, -.24, 1.04, -.3, 40], ease]]), f = bicara(EM(t, [[ls(2), 'bangga'], [T2.p1 - .05, 'sombong', { look: [.2, .3] }]], 4), t, T2.pi - .05, ls(3));
  const siklus = (p, k) => { if (t < p - .15) return 0; return t < k - .1 ? 0 : easeInOut(inv(k - .1, k + .22, t)) * (1 - easeInOut(inv(k + .42, k + .68, t))); }, m = Math.max(siklus(T2.p1, T2.k1), siklus(T2.p2, T2.k2)), pn = t > T2.p1 - .1 && t < T2.k1 ? 1 : t > T2.p2 - .1 && t < T2.k2 ? 1 : .15;
  draw3d(ctx, cam, () => { dapurH(t, { door: clamp(m * 1.6) * .9, mood: m > .4 ? 'kaget' : 'happy' }); telurRak(t, i => lirik(.7)); const p = V3.lerp([-.36, .98, .16], slotHP, m); p[2] += Math.sin(m * Math.PI) * .12; const H = hpMuka(hpDi(p, .05, -.06), lerp(.3, HH, m), pn > .5 ? { eyes: 'flinch', mouth: 'wobble' } : { eyes: 'normal', mouth: 'smile' }, pn, t, 'A'); orang({ x: .04, z: -.12, yaw: -.1, t, face: f, arms: { R: ke(H.pt(140, 120, 0), [.8, -.7, .2], 2.8), L: lok(.3, .95, .28, [.9, -.6, 0]) } }); });
  tag(ctx, 'PINTER, KAN?', win(t, T2.pi - .05, T2.p1 - .05), '#ffd23a', 540, 290, 124); for (const [p, k, e] of [[T2.p1, T2.k1, T2.p2], [T2.p2, T2.k2, ls(3) + .2]]) { tag(ctx, 'PANAS...', win(t, p, k - .02), '#ff7a5a', 540, 290, 130); tag(ctx, 'KULKASIN!', win(t, k, e - .02), '#8fd4ff', 540, 290, 130, .04); }
});

// ===== 3 Sampai Ibu mau bikin telur dadar, yang keambil malah HP. =====
const T3 = { ib: wt(3, 'ibu'), te: wt(3, 'telur'), da: wt(3, 'dadar'), ke: wt(3, 'keambil'), ma: wt(3, 'malah'), hp: wt(3, 'hp') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const mj = .02, am = easeInOut(inv(T3.da, T3.ke + .15, t)), cam = goyang(kam(t, [[ls(3), [.0, 1.42, 2.7, -.05, 1.04, 0, 40]], [T3.ke, [.02, 1.4, 2.3, -.02, 1.02, 0, 40], ease], [T3.hp, [.03, 1.35, 1.75, .02, 1.02, .1, 40], ease], [ls(4), [.03, 1.34, 1.65, .02, 1.02, .1, 40], ease]]), t, [T3.hp], .018), f = EM(t, [[ls(3), 'netral', { look: [0, .5] }], [T3.te + .1, 'lega', { look: [.2, .3] }], [T3.hp - .02, 'kaget', { look: [0, .5] }]], 5);
  draw3d(ctx, cam, () => { dapurH(t, { door: 0 }); meja3d(mj, { w: 1.2 }); const W0 = wajanHP3(mj + .0, .3, t), P = V3.lerp([-.45, .92, .1], [W0[0] - .02, 1.02, .36], am), gy = t < T3.hp ? 0 : Math.sin(t * 34) * .015; const H = hpMuka(hpDi([P[0] + gy, P[1], P[2]], .0, -.1, lerp(.5, .1, am)), .3, t < T3.hp ? { eyes: 'half', mouth: 'wobble' } : { eyes: 'wide', mouth: 'teeth' }, .1, t, 'A'); orang({ P: IBU3, x: mj, z: SMK, yaw: 0, t, face: f, headPitch: .06, arms: { R: ke(H.pt(-150, 20, -6), [.9, -.6, 0], 2.6), L: t < T3.hp ? ke([W0[0] + .42, W0[1] + .05, .34], [.9, -.6, 0], 2.6) : lok(.36, 1.03, .22, [.9, -.6, 0]) } }); });
  sfxS(ctx, 'LHO?!', 820, 620, 116, win(t, T3.hp + .02, ls(4)), '#fff', .1); tag(ctx, 'MAU BIKIN DADAR', win(t, T3.te - .1, T3.ke - .05), '#ffd23a', 540, 290, 102); tag(ctx, 'KEAMBIL HP!', win(t, T3.ke, ls(4) + .2), '#ff6a5a', 540, 290, 126, .04);
});
const SMK = -.36;

// ===== 4 Besoknya, Budi naik level. Langsung masuk freezer, biar lebih cepat. =====
const T4 = { na: wt(4, 'naik'), la: wt(4, 'langsung'), fr: wt(4, 'freezer'), ce: wt(4, 'cepat') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const bk = easeOut(inv(T4.na - .1, T4.la, t)), m = easeInOut(inv(T4.la, T4.fr + .1, t)), cam = kam(t, [[ls(4), [-.3, 1.5, 2.6, -.4, 1.15, -.4, 40]], [T4.fr, [-.48, 1.5, 1.9, -.58, 1.18, -.4, 40], ease], [ls(5), [-.56, 1.45, 1.45, -.64, 1.18, -.5, 40], ease]]), f = EM(t, [[ls(4), 'licik', { look: [-.4, -.1] }], [T4.fr + .2, 'bangga']], 6);
  draw3d(ctx, cam, () => { const K = dapurH(t, { fz: Math.max(.02, bk * .92), mood: 'kaget' }), sl = [KX + .06, kf3(505) + .15, KL3.z + .2], p = V3.lerp([-.4, 1.0, .1], sl, m); p[2] += Math.sin(m * Math.PI) * .12; const H = hpMuka(hpDi(p, .08, -.05), .27, m < .9 ? { eyes: 'wide', mouth: 'teeth', look: [-.6, 0] } : { eyes: 'flinch', mouth: 'teeth' }, lerp(.8, -.8, inv(T4.fr, ls(5), t)), t, 'A'); orang({ x: .06, z: -.12, yaw: -.4, t, face: f, headYaw: -.1, arms: { R: m < 1 ? ke(H.pt(150, 60, 0), [.7, -.7, .3], 2.8) : lok(.3, 1.02, .26, [.9, -.6, 0]), L: lok(.05, .74, .27, [.9, -.4, 0]) } }); });
  const a = G3.project([KX, 1.15, KFZ + .1]); scr(ctx, c => { for (let i = 0; i < 5; i++) { const q = (t * .5 + i / 5) % 1; uap(c, a[0] - 180 + i * 90, a[1] + 60 + q * 150, 70 + 40 * q, .55 * (1 - q) * bk, '225,244,255'); } }); tag(ctx, 'NAIK LEVEL', win(t, T4.na - .1, T4.la - .05), '#ffd23a', 540, 290, 128); tag(ctx, 'MASUK FREEZER', win(t, T4.la + .1, ls(5) + .2), '#8fd4ff', 540, 290, 114, .04);
});

// ===== 5 Begitu dikeluarin, kameranya buram. Dilap 10 kali, nggak hilang juga. =====
const T5 = { di: wt(5, 'dikeluarin'), ka: wt(5, 'kameranya'), bu: wt(5, 'buram'), dl: wt(5, 'dilap'), kl: wt(5, 'kali'), ng: wt(5, 'nggak'), hi: wt(5, 'hilang') };
const HB = [.12, .98, .36];
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const lp = t > T5.dl - .1 && t < T5.ng, g = Math.sin(t * 17), kb = easeOut(inv(T5.ka - .1, T5.bu + .2, t)), cam = kam(t, [[ls(5), [.05, 1.38, 2.3, .02, 1.07, 0, 40]], [T5.bu, [.1, 1.3, 1.85, .08, 1.03, .1, 40], ease], [T5.dl, [.09, 1.3, 2.05, .06, 1.03, .1, 40], ease], [ls(6), [.1, 1.3, 1.85, .08, 1.03, .1, 40], ease]]), f = EM(t, [[ls(5), 'netral', { look: [.3, .5] }], [T5.bu, 'kaget', { look: [.3, .4] }], [T5.dl, 'ngeden', { look: [.3, .4] }], [T5.ng, 'cemas', { look: [.3, .4], sweat: 1 }]], 7);
  draw3d(ctx, cam, () => { dapurH(t, { door: 0 }); const H = hpBelakang3(hpDi([.24, .96, .34], -.05, -.06, .03), { h: .5, kabut: kb * (.92 + .08 * g), id: 1 }); const cm = H.pt(-56, -190, 60); if (lp) lap3([cm[0] + g * .05, cm[1] + Math.cos(t * 17) * .015, cm[2] + .03], g * .4); orang({ x: -.2, z: -.12, yaw: .15, t, face: f, headYaw: .1, headPitch: .05, arms: { L: ke(H.pt(120, 200, -8), [.9, -.6, 0], 2.4), R: lp ? ke([cm[0] + g * .05 - .02, cm[1] - .03, cm[2] + .01], [.7, -.8, .2], 2.8) : ke(H.pt(-140, 180, -8), [.9, -.6, 0], 2.4) } }); });
  const n = Math.min(10, Math.floor(inv(T5.dl - .05, T5.kl + .35, t) * 10) + 0); if (t > T5.dl) hitungan(ctx, n + 'x', win(t, T5.dl, T5.ng), '#ffd23a', .5 + .5 * g, { x: 880, y: 560 }); tag(ctx, 'KAMERANYA BURAM', win(t, T5.ka - .05, T5.dl - .05), '#9fdcff', 540, 290, 100); tag(ctx, 'DILAP 10 KALI', win(t, T5.dl, T5.ng - .05), '#ffd23a', 540, 290, 118); tag(ctx, 'NGGAK HILANG!', win(t, T5.ng, ls(6) + .2), '#ff6a5a', 540, 290, 118, .04);
});

// ===== 6 Ternyata buramnya bukan di luar. Itu embun, di dalam HP-nya. =====  (HP tembus pandang)
const T6 = { bu: wt(6, 'buramnya'), bk: wt(6, 'bukan'), lu: wt(6, 'luar'), it: wt(6, 'itu'), em: wt(6, 'embun'), da: wt(6, 'dalam') };
// isi HP 2D: papan sirkuit, baterai, kamera; tetes embun menempel dari dalam
function isiMesin(c, k, t, o = {}) {
  rrect(c, -250, -460, 500, 920, 70); c.fillStyle = '#233a5e'; c.fill(); c.save(); rrect(c, -250, -460, 500, 920, 70); c.clip();
  rrect(c, -220, -430, 440, 300, 30); fillStroke(c, '#2f9a6a', 12); c.lineWidth = 9; c.strokeStyle = '#8ff0b8'; for (const P of [[[-190, -180], [-190, -240], [-60, -240], [-60, -300]], [[190, -170], [120, -170], [120, -260]], [[20, -150], [20, -210], [90, -210]]]) { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); } rrect(c, 40, -400, 130, 100, 12); fillStroke(c, '#1c2340', 9); text(c, 'OTAK', 105, -348, 38, '#cfe0ff', INK, 0);
  rrect(c, -170, -90, 340, 480, 34); fillStroke(c, '#3d4a78', 12); text(c, 'BATERAI', 0, 150, 62, '#cfe0ff', INK, 0); c.beginPath(); c.moveTo(16, 200); c.lineTo(-40, 286); c.lineTo(0, 286); c.lineTo(-18, 356); c.lineTo(44, 262); c.lineTo(6, 262); c.closePath(); fillStroke(c, '#ffd23a', 8);
  for (const [x, y] of [[-140, -360], [-60, -330]]) { circle(c, x, y, 46); fillStroke(c, '#8b93a8', 9); circle(c, x, y, 30); c.fillStyle = '#10142c'; c.fill(); }
  const q = rng(8); for (let i = 0; i < 22; i++) { const x = -215 + q() * 430, y = -430 + q() * 850, r = (12 + q() * 15) * clamp(k * 1.6 - i / 34); if (r > 11) { c.beginPath(); c.moveTo(x, y - r * 1.5); c.quadraticCurveTo(x + r * 1.2, y, x, y + r); c.quadraticCurveTo(x - r * 1.2, y, x, y - r * 1.5); fillStroke(c, HPK.embun, 6); circle(c, x - r * .3, y + r * .1, r * .22); c.fillStyle = '#fff'; c.fill(); } } if (k > 0) { c.fillStyle = `rgba(214,236,250,${.18 * k})`; c.fillRect(-260, -470, 520, 940); } c.restore(); rrect(c, -250, -460, 500, 920, 70); fillStroke(c, null, 16);
}
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  bgSinar(ctx, '#2f6f9e', '#3c82b4', t); const bl = easeInOut(inv(T6.it - .25, T6.it + .2, t)), k = easeOut(inv(T6.em - .1, T6.da + .4, t)), s = lerp(.92, 1.02, inv(ls(6), ls(7), t));
  scr(ctx, c => { c.translate(540, 830); c.scale(s * Math.abs(Math.cos(bl * Math.PI)) * .98 + .02, s); if (bl < .5) { rrect(c, -250, -460, 500, 920, 70); fillStroke(c, APP.caseB, 16); rrect(c, -210, -420, 250, 260, 50); fillStroke(c, '#2c3350', 12); for (const [x, y] of [[-140, -350], [-30, -235]]) { circle(c, x, y, 62); fillStroke(c, '#8b93a8', 10); circle(c, x, y, 44); c.fillStyle = '#dfeaf2'; c.fill(); } } else { isiMesin(c, k, t); } });
  silangS(ctx, 800, 470, 110, win(t, T6.lu - .05, T6.it - .15)); const g = win(t, T6.da - .05, ls(7) + .2); if (g > 0) scr(ctx, c => { panahTebal(c, 130, 830, 0, 150 * clamp(g), '#ff5a3c', 46); panahTebal(c, 950, 830, Math.PI, 150 * clamp(g), '#ff5a3c', 46); });
  tag(ctx, 'BUKAN DI LUAR', win(t, T6.bk - .1, T6.it - .1), '#ff9a8a', 540, 290, 114); tag(ctx, 'EMBUN DI DALAM!', win(t, T6.em - .1, ls(7) + .2), '#9fdcff', 540, 290, 106, .04);
});

// ===== 7 Padahal HP Rani juga panas. Cuma dimatiin, ditaruh di meja, adem sendiri. =====
const T7 = { ra: wt(7, 'rani'), pa: wt(7, 'panas'), di: wt(7, 'dimatiin'), dt: wt(7, 'ditaruh'), me: wt(7, 'meja'), ad: wt(7, 'adem') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const mt = t > T7.di + .2, tr = easeInOut(inv(T7.dt, T7.me + .15, t)), ad = inv(T7.di, T7.ad + .1, t), cam = kam(t, [[ls(7), [0, 1.42, 2.6, 0, 1.04, 0, 40]], [T7.dt, [0, 1.42, 2.3, 0, 1.02, 0, 40], ease], [ls(8), [0, 1.45, 2.0, 0, .96, .1, 40], ease]]), f = EM(t, [[ls(7), 'netral', { look: [.2, .6] }], [T7.di, 'datar', { look: [.2, .7] }], [T7.ad - .1, 'lega']], 9);
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, karpet: false }); meja3d(0, { w: 1.15 }); const P = V3.lerp([.02, .85, .32], [.02, MJ.y + .035, .24], tr), M = M4.chain(M4.T(P), M4.RX(lerp(-.1, -1.4, tr))); const H = hp3d(M, { key: 'rani', h: .36, col: '#ff9a3c', t, mati: mt, isi: isiMuka({ eyes: 'flinch', mouth: 'wobble' }, 1, t) }); orang({ P: RANI3, x: 0, z: SMK + .06, yaw: 0, t, face: f, headPitch: .1, arms: tr < 1 ? { L: ke(H.pt(150, 130, -8), [.9, -.6, 0], 2.4), R: ke(H.pt(-150, 130, -8), [.9, -.6, 0], 2.4) } : { L: ke([.36, MJ.y + .05, .12], [.9, -.6, 0], 2.2), R: ke([-.36, MJ.y + .05, .12], [.9, -.6, 0], 2.2) } }); });
  const a = G3.project([.02, .8, .34]); scr(ctx, c => { for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; uap(c, a[0] - 100 + i * 66, a[1] - 60 - q * 170, 42 + 26 * q, .6 * (1 - q) * (1 - ad), '255,200,170'); } glint(c, a[0] + 90, a[1] + 40, 90, t, T7.ad, .6); });
  jamCepat(ctx, 955, 480, .62, 1 + inv(T7.me, T7.ad + .3, t) * 1.0, { col: '#ff9a3c' }); tag(ctx, 'HP RANI JUGA PANAS', win(t, T7.ra - .15, T7.di - .05), '#ff9a6a', 540, 290, 86); tag(ctx, 'CUMA DIMATIIN', win(t, T7.di, T7.ad - .08), '#ffd23a', 540, 290, 112); tag(ctx, 'ADEM SENDIRI', win(t, T7.ad - .05, ls(8) + .2), '#7cf0a0', 540, 290, 116, .04);
});

// ===== 8 Jadi begini. Badan HP-nya dingin, udara di luar hangat. Uap air di udara langsung nempel, jadi embun. =====
const T8 = { ba: wt(8, 'badan'), di: wt(8, 'dingin'), ud: wt(8, 'udara'), ha: wt(8, 'hangat'), ua: wt(8, 'uap'), la: wt(8, 'langsung'), ne: wt(8, 'nempel'), em: wt(8, 'embun') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const hg = easeInOut(inv(T8.ud - .1, T8.ha + .1, t)); bgSinar(ctx, mixC('#3f6fa8', '#e8854a', hg), mixC('#4c80bd', '#f29a5c', hg), t); const s = lerp(1.05, 1.2, inv(ls(8), T8.di, t));
  scr(ctx, c => { c.save(); c.translate(540, 830); c.scale(s, s); rrect(c, -190, -350, 380, 700, 60); fillStroke(c, '#8fcdf5', 16); rrect(c, -160, -318, 320, 636, 40); c.fillStyle = '#c9ebff'; c.fill(); propFace(c, 0, -30, 220, t < T8.ne ? { eyes: 'normal', mouth: 'wobble', look: [t < T8.ua ? 0 : Math.sin(t * 4) * .8, -.1] } : { eyes: 'wide', mouth: 'teeth' }, { t }); for (const [x, y, r] of [[-110, -250, 34], [112, -210, 26], [-104, 220, 28], [100, 250, 36]]) snowK(c, x, y, r); c.restore();
    // butir uap air hangat melayang lalu menempel jadi tetes
    for (let i = 0; i < 12; i++) { const sd = i % 2 ? 1 : -1, r0 = (i * .618) % 1, y0 = 480 + (i * 61 % 700), k = easeIn(inv(T8.ua + .5 + i * .07, T8.ne + i * .07, t)), mu = clamp((t - T8.ua + .2) * 3 - i * .1); if (mu <= 0) continue; const xT = 540 + sd * (205 * s), x = lerp(540 + sd * (345 + 110 * r0) + Math.sin(t * 3 + i) * 16, xT, k), y = y0 + Math.cos(t * 2.6 + i * 2) * 14 * (1 - k) + (k >= 1 ? Math.max(0, t - T8.em) * 26 * r0 : 0); if (k < 1) { circle(c, x, y, 46 * backOut(mu)); fillStroke(c, '#ffe2c4', 9); propFace(c, x, y, 62, { eyes: 'happy', mouth: 'smile' }, { t }); } else { const r = 30; c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r * 1.3, y, x, y + r); c.quadraticCurveTo(x - r * 1.3, y, x, y - r * 1.6); fillStroke(c, HPK.embun, 8); circle(c, x - 8, y + 2, 7); c.fillStyle = '#fff'; c.fill(); } } });
  tag(ctx, 'BADAN HP DINGIN', win(t, T8.ba - .1, T8.ud - .1), '#c9ebff', 540, 290, 104); tag(ctx, 'UDARA HANGAT', win(t, T8.ud, T8.ua - .1), '#ffe45a', 540, 290, 118); tag(ctx, 'UAP AIR NEMPEL', win(t, T8.ua, T8.em - .25), '#ffffff', 540, 290, 106); tag(ctx, 'JADI EMBUN', win(t, T8.em - .2, ls(9) + .2), '#9fdcff', 540, 290, 132, .04);
});

// ===== 9 Kayak gelas es teh yang keringetan. Bedanya, ini yang keringetan mesinnya. =====
const T9 = { ge: wt(9, 'gelas'), ke: wt(9, 'keringetan'), be: wt(9, 'bedanya'), k2: wt(9, 'keringetan', 0, 1), me: wt(9, 'mesinnya') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const b = easeInOut(inv(T9.be - .1, T9.be + .35, t)), kr = inv(T9.ke - .2, T9.ke + .4, t), cam = kam(t, [[ls(9), [0, 1.35, 2.4, 0, .98, .1, 40]], [T9.be, [-.02, 1.33, 2.3, -.02, .95, .1, 40], ease], [ls(10), [.02, 1.33, 2.2, .01, .94, .1, 40], ease]]), f = EM(t, [[ls(9), 'netral', { look: [-.4, .6] }], [T9.be + .1, 'sadar', { look: [.4, .6] }], [T9.k2 + .1, 'cemas', { look: [.4, .6], sweat: 1 }]], 11);
  const G = [-.2, MJ.y, .36], P = [.22, MJ.y + .24, .34]; draw3d(ctx, cam, () => { dapurH(t, { door: 0 }); meja3d(0, { w: 1.2 }); const GM = M4.chain(M4.T(G), M4.S(2.3)); gelas3d(GM, { isi: .85, col: '#a8480c' }); for (const [x, y, z, r] of [[-.02, .11, .015, .02], [.018, .115, .012, .018]]) G3.add({ mesh: G3.mesh.rbox(1, 1, 1, .15), M: M4.chain(GM, M4.T(x, y, z), M4.RY(r * 40), M4.S(r)), col: '#eaf8ff', line: .004, recv: false }); for (let i = 0; i < 9; i++) if (kr > i / 10) { const a = -1.0 + (i * .618 % 1) * 2.0, y = .03 + ((i * .37) % 1) * .1 - ((t * .012 * (1 + i % 3)) % .03); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(GM, M4.T(Math.sin(a) * .049, y, Math.cos(a) * .049), M4.S(.0045, .007, .003)), col: '#bfe8ff', line: .003, recv: false, rim: 1 }); }
    if (b > 0) hpMuka(hpDi([P[0], lerp(1.6, P[1], b), P[2]], -.08, -.06), .46, t > T9.k2 ? { eyes: 'normal', mouth: 'wobble', look: [-.4, .2] } : { eyes: 'half', mouth: 'flat' }, -.4, t, 'A'); orang({ x: 0, z: SMK, yaw: 0, t, face: f, headPitch: .06, arms: { R: ke([G[0] - .17, MJ.y + .14, .28], [.9, -.6, 0], 2.4), L: b >= 1 ? ke([P[0] + .15, P[1] - .1, .28], [.9, -.6, 0], 2.6) : lok(.1, .74, .3, [.9, -.5, 0]) } }); });
  const p = G3.project([P[0], P[1] + .08, P[2] + .03]); if (b >= 1) scr(ctx, c => { const k = win(t, T9.k2 - .1, ls(10) + .3); if (k > 0) for (const [x, y, i] of [[-70, -130, 0], [66, -90, 1], [-64, 40, 2], [72, 90, 3], [-20, 150, 4]]) { const yy = y + ((t * 50 + i * 23) % 60), r = 17 * clamp(k * 1.5 - i * .1); if (r < 1) continue; c.beginPath(); c.moveTo(p[0] + x, p[1] + yy - r * 1.6); c.quadraticCurveTo(p[0] + x + r * 1.3, p[1] + yy, p[0] + x, p[1] + yy + r); c.quadraticCurveTo(p[0] + x - r * 1.3, p[1] + yy, p[0] + x, p[1] + yy - r * 1.6); fillStroke(c, HPK.embun, 7); } });
  tag(ctx, 'ES TEH KERINGETAN', win(t, T9.ge - .1, T9.be - .05), '#ffd23a', 540, 290, 90); tag(ctx, 'INI MESINNYA!', win(t, T9.k2 - .1, ls(10) + .2), '#ff7a5a', 540, 290, 120, .04);
});

// ===== 10 Air ketemu listrik, HP-nya bisa konslet. =====
const TA = { ai: wt(10, 'air'), li: wt(10, 'listrik'), ko: wt(10, 'konslet') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > TA.ko - .05, tk = easeIn(inv(ls(10), TA.li + .05, t)), gt = b ? Math.sin(t * 60) * 10 : 0; bgSinar(ctx, b ? '#8a2f3c' : '#2f4a7e', b ? '#a83c4a' : '#3a5a94', t);
  scr(ctx, c => { c.save(); c.translate(540 + gt, 830); c.scale(1.05, 1.05); isiMesin(c, .55, t); if (b) { c.globalAlpha = .55; rrect(c, -250, -460, 500, 920, 70); c.fillStyle = '#1a1020'; c.fill(); c.globalAlpha = 1; propFace(c, 0, 60, 300, { eyes: 'flinch', mouth: 'teeth' }, { t }); } c.restore(); const y = lerp(380, 560, tk), r = 62; if (tk < 1) { c.beginPath(); c.moveTo(650, y - r * 1.6); c.quadraticCurveTo(650 + r * 1.3, y, 650, y + r); c.quadraticCurveTo(650 - r * 1.3, y, 650, y - r * 1.6); fillStroke(c, HPK.embun, 12); propFace(c, 650, y, 80, { eyes: 'normal', mouth: 'smile' }, { t }); } else for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + t * 2, L = 110 + 50 * Math.sin(t * 31 + i * 3), P = []; for (let j = 0; j <= 4; j++) { const d = 30 + L * j / 4, w = (j % 2 ? 1 : -1) * 22; P.push([650 + gt + Math.cos(a) * d - Math.sin(a) * w, 520 + Math.sin(a) * d + Math.cos(a) * w]); } for (const [lw, col] of [[22, INK], [11, '#ffe45a']]) { c.beginPath(); P.forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = col; c.stroke(); } } });
  sfxS(ctx, 'BZZT!', 260, 520, 130, win(t, TA.li + .05, ls(11)), '#ffe45a', -.12); tag(ctx, 'AIR + LISTRIK', win(t, TA.ai - .05, TA.ko - .05), '#9fdcff', 540, 290, 118); tag(ctx, 'BISA KONSLET!', win(t, TA.ko, ls(11) + .2), '#ffd23a', 540, 290, 118, .04);
});

// ===== 11 Jadi kalau HP panas, matiin dulu, taruh di tempat yang teduh. =====
const TB = { pa: wt(11, 'panas'), ma: wt(11, 'matiin'), ta: wt(11, 'taruh'), te: wt(11, 'teduh') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const mt = t > TB.ma + .15, tr = easeInOut(inv(TB.ta - .05, TB.te - .05, t)), cam = kam(t, [[ls(11), camS(.36, .1, .04)], [ls(12), camS(.34, .3, .04), ease]]), P = V3.lerp([.02, .86, .32], [.2, MJ.y + .035, .24], tr), fB = EM(t, [[ls(11), 'cemas', { look: [.4, .6] }], [TB.ma + .1, 'netral', { look: [.4, .6] }], [TB.te, 'lega']], 12), fR = bicara(EM(t, [[ls(11), 'netral', { look: [-.7, .4] }], [TB.te, 'bangga']], 13), t, ls(11), TB.te + .3);
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, karpet: false }); meja3d(.32, { w: 1.2 }); const H = hp3d(M4.chain(M4.T(P), M4.RX(lerp(-.1, -1.4, tr))), { key: 'budi', h: .34, t, mati: mt, isi: isiMuka({ eyes: 'flinch', mouth: 'wobble' }, 1, t) }); orang({ x: -.06, z: SMK + .02, yaw: .1, t, face: fB, headPitch: .06, arms: tr < 1 ? { L: ke(H.pt(150, 130, -8), [.9, -.6, 0], 2.4), R: ke(H.pt(-150, 130, -8), [.9, -.6, 0], 2.4) } : { L: ke([.02, MJ.y + .05, .1], [.9, -.6, 0], 2.2), R: ke([-.32, MJ.y + .05, .1], [.9, -.6, 0], 2.2) } }); const R = orang({ P: RANI3, x: .8, z: SMK, yaw: -.25, t, face: fR, headYaw: -.12, arms: { L: lok(.2, .9 + .02 * Math.sin(t * 9), .34, [.9, -.6, 0]), R: lok(.06, .74, .28, [.9, -.5, 0]) } }); jari3(R.hand.L, [-.7, -.4, .4], .09); });
  tag(ctx, '1. MATIIN DULU', win(t, TB.ma - .1, TB.ta - .05), '#ffd23a', 540, 290, 112); tag(ctx, '2. TEMPAT TEDUH', win(t, TB.ta, ls(12) + .2), '#7cf0a0', 540, 290, 106, .04);
});

// ===== 12 Untungnya, HP Budi masih selamat. Tapi habis main 2 jam lagi, -> loop =====
const TC = { un: wt(12, 'untungnya'), se: wt(12, 'selamat'), ta: wt(12, 'tapi'), hb: wt(12, 'habis'), ma: wt(12, 'main'), la: wt(12, 'lagi') };
SH(ls(12), TC.ma + .28, { tr: 'whip' }, (ctx, lt, t) => {
  const g = t > TC.ta - .05, pn = easeInOut(inv(TC.hb, TC.ma + .3, t)), cam = kam(t, [[ls(12), [.1, 1.36, 2.4, .08, 1.06, 0, 40]], [TC.la, [.1, 1.32, 1.9, .08, 1.06, 0, 40], ease]]), f = EM(t, [[ls(12), 'lega'], [TC.se, 'bangga'], [TC.ta + .1, 'ngeden', { look: [.6, .4] }]], 14);
  draw3d(ctx, cam, () => { ruang3d(t, { hujan: 0, karpetX: .1 }); const H = hp3d(hpDi([.27, .96, .34], .1, -.08, -.04), { key: 'gim2', h: .42, t, isi: g ? c => { isiGimH(c, t); if (pn > 0) { c.fillStyle = `rgba(255,70,40,${.5 * pn})`; c.fillRect(-LW, -LH, LW * 2, LH * 2); } } : isiMuka({ eyes: 'happy', mouth: 'smile' }, 0, t) }), h = pegangHP(H); const B = orang({ x: -.16, z: -.1, yaw: .2, t, face: f, headYaw: .12, headPitch: .06, arms: { L: ke(h.R, [.9, -.6, 0], 2.4), R: ke(h.L, [.9, -.6, 0], 2.4) } }); if (g) jempol3(H, B.hand.L, 60 + Math.sin(t * 9) * 40, 120 + Math.cos(t * 12) * 30); });
  if (g) jamCepat(ctx, 880, 600, .8, 1 + inv(TC.ta, TC.la, t) * 2, { col: '#ffd23a' }); tag(ctx, 'MASIH SELAMAT', win(t, TC.se - .15, TC.ta - .05), '#7cf0a0', 540, 290, 116); tag(ctx, 'MAIN 2 JAM LAGI', win(t, TC.hb, TC.la + .1), '#ffd23a', 540, 290, 102, .04);
});
SH(TC.ma + .28, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

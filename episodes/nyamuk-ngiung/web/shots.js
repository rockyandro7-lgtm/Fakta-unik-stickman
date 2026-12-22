// ---------- Mitos Rumahan: "Nyamuk sengaja ngiung di kuping?" (VERSI 3D, ~64,6 dtk, tanpa CTA) ----------
// Bentuk cerita ke-47 "dua kamar, satu rahasia": Budi diganggu ngiung tiap malam (tepok, selimut, lampu gagal), Rani di kamar sebelah nyenyak.
// Pagi: Budi bentol 7, Rani 0; rahasianya kipas angin ngadep ke muka. Jawaban: nyamuk nyari kita dari napas (keluar dari muka),
// ngiung = suara sayap yang pelan (baru kedengaran sedekat kuping), angin kipas membuyarkan jejak napas. Analogi: nyari tukang sate dari bau asap.
// Loop: Budi ikut pasang kipas tapi ngadep ke kaki; shot terakhir = hookScene dengan waktu negatif, frame terakhir = frame 0.
const ID2 = { x: 540, y: 960, z: 1 };
const kam = (t, keys, sc) => { const c = kf(t, keys); return { eye: [c[0], c[1], c[2]], at: [c[3], c[4], c[5]], fov: c[6], shCenter: sc || [-.5, .8, -.7] }; };
// kamera mengorbit titik tgt: jarak d, az (0 = dari arah +X / kaki ranjang, positif = ke sisi kamera +Z), el = sudut dari bidang datar
const orb = (tgt, d, az, el, fov = 40) => [tgt[0] + d * Math.cos(el) * Math.cos(az), tgt[1] + d * Math.sin(el), tgt[2] + d * Math.cos(el) * Math.sin(az), tgt[0], tgt[1], tgt[2], fov];
const HD = NG.kepala, TGT = [HD[0] + .3, .78, HD[2] + .02], MID = [(HD[0] + KM3.bedX1 + .5) / 2, .7, HD[2] + .05];
const camTop = q => orb(TGT, lerp(3.6, 2.35, q), lerp(.3, .2, q), lerp(1.0, 1.1, q));       // dari arah kaki ranjang, menunduk ke kepala
const camK = (q, dx = 0) => [lerp(.7, .5, q) + dx, lerp(1.42, 1.3, q), lerp(3.9, 3.0, q), lerp(-.02, .06, q) + dx * .5, lerp(1.0, .98, q), -.5, 40];
const bicara = (f, t, a, b) => Object.assign({}, f, { talk: talkAt(t, a, b) });
const locW = (x, z, yaw, lx, ly, lz) => [x + lx * Math.cos(yaw) + lz * Math.sin(yaw), ly, z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
const jari3 = (hand, d, len = .075, r = .016) => { const e = V3.add(hand, V3.mul(V3.norm(d), len)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, e, r), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(r * 1.1)), col: INK, recv: false }); };
const TIDUR = { eyes: 'happy', mouth: 'flat' };
const MALAM = .6;
// cahaya bulan dari jendela + lampu tidur, di layar (dihitung dari titik 3D)
const glowAt = (p, r, a, col) => { const q = G3.project(p); return [q[0], q[1], r * 2.6 / Math.max(.4, q[2]), a, col]; };
const malamKamar = (ctx, k = MALAM, extra = []) => malam(ctx, k, { glow: [glowAt([KM3.win[0], KM3.win[1], KM3.wall + .1], .7, .35, '160,180,255'), glowAt([HD[0] + .1, HD[1] + .35, HD[2] + .3], .6, .18)].concat(extra) });
// angin (garis hembus) dari layar a ke arah b
function anginLayar(ctx, a, b, t, k, n = 4, spread = 70, len = 420) {
  if (k <= 0) return; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  scr(ctx, c => { c.globalAlpha = clamp(k); for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * spread, p = (t * 1.1 + i * .37) % 1.25; drawWind(c, a[0] - Math.sin(ang) * off, a[1] + Math.cos(ang) * off, ang, len, p, t + i, '#ffffff', 11); } });
}
const KIPAS_B = [KM3.bedX1 + .5, NG.z];   // kipas Budi di ujung kaki ranjang (kalimat 13)
const KIPAS_R = [HD[0] + .45, .38];       // kipas Rani di depan ranjang, dekat kepala

// ===== 0 HOOK: Jam 1 malam, nyamuk ini ngiung tepat di kuping Budi. =====
const KUP = V3.add(NG.kuping, [.08, .07, -.03]), cx = x => clamp(x, 250, 830);
const H0 = { ma: wt(0, 'malam'), ny: wt(0, 'nyamuk'), ng: wt(0, 'ngiung'), te: wt(0, 'tepat'), ku: wt(0, 'kuping'), bu: wt(0, 'budi') };
// posisi nyamuk di hook: lt < -1.5 di luar layar (dekat jendela), lalu terbang ke kepala dan mengitari kuping makin dekat
function nyamukHook(lt) {
  const near = lerp(.17, .11, easeInOut(inv(H0.ng, H0.ku, lt)));
  const o = orbit3(KUP, lt + 9, near, 2.2, .8);
  if (lt >= -1.4) return o;
  const q = easeInOut(inv(-3.2, -1.4, lt)); return V3.lerp([HD[0] + .9, 1.9, HD[2] - .5], o, q);
}
function hookScene(ctx, lt, t) {
  const te = lt + 60;
  const cam = kam(lt, [[-3.4, orb(MID, 3.9, .35, .9)], [-1.9, orb(MID, 3.6, .33, .95), ease], [-.15, camTop(.55), ease], [0, camTop(.62), ease], [H0.ng, camTop(.78), ease], [H0.ku, camTop(.92), ease], [ls(1), camTop(.97), ease]]);
  const hs = shake(te * .3, .004, 1, 3); cam.eye = V3.add(cam.eye, [hs[0], hs[1], 0]);
  const fB = EM(lt, [[-9, 'bangga', { eyes: 'happy' }], [-1.2, 'datar', { eyes: 'half', look: [-.5, -.4] }], [H0.ng, 'curiga', { eyes: 'half', look: [-.9, -.2] }], [H0.ku, 'kaget', { look: [-.9, -.1] }]], 1);
  let KP;
  draw3d(ctx, cam, () => { kamar3d(te, { who: 'B', selimut: false, night: true }); rebah3d({ P: BUDI3, who: 'B', t: te, face: fB });
    KP = kipas3d(KIPAS_B[0], KIPAS_B[1], { yaw: -Math.PI / 2, tilt: .3, t: te, nyala: 1, key: 'b' }); });
  malamKamar(ctx);
  // angin kipas ke kaki (terlihat saat kamera masih lebar)
  if (lt < -.4) { const a = G3.project(KP.pusat), b = G3.project([NG.kakiX - .1, .95, NG.z]); anginLayar(ctx, a, b, te, inv(-.4, -1.0, lt), 3, 60, 380); }
  const p = nyamukHook(lt), sp = nyamuk3(ctx, p, { t: te, s: .68, flip: Math.cos((lt + 9) * 2.2 + .8) > 0 ? -1 : 1 });
  if (sp && lt > -1.4) scr(ctx, c => ngiungGel(c, sp[0], sp[1], lt < 0 ? .6 : 1, te, 130));
  if (sp) sfxS(ctx, 'NGIIING', cx(sp[0] + 30), sp[1] - 150, 92, win(lt, H0.ng - .05, ls(1) + .2), '#fff', -.1);
  tag(ctx, 'JAM 1 MALAM', win(lt, -.05, H0.ng + .1), '#9fd3ff', 540, 300, 112);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Budi nepok kupingnya sendiri. Kupingnya kena, nyamuknya nggak. =====
const T1 = { ne: wt(1, 'nepok'), ku: wt(1, 'kupingnya'), se: wt(1, 'sendiri'), k2: wt(1, 'kupingnya', 0, 1), ke: wt(1, 'kena'), ny: wt(1, 'nyamuknya'), ng: wt(1, 'nggak') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const hit = T1.ku, cam = kam(t, [[ls(1), camTop(.97)], [hit, camTop(1.0), ease], [T1.ke, camTop(.9), ease], [ls(2), camTop(.82), ease]]);
  const hs = hitShake(t, [hit + .05], .02); cam.eye = V3.add(cam.eye, [hs[0] * .02, hs[1] * .02, 0]);
  const up = easeInOut(inv(T1.ne - .25, hit, t)) * (1 - easeInOut(inv(T1.ke + .3, ls(2), t)) * .7);
  const fB = EM(t, [[ls(1), 'kaget', { look: [-.9, -.1] }], [T1.ne - .1, 'ngeden', { eyes: 'squint', look: [-.9, 0] }], [hit + .05, 'meringis', { eyes: 'flinch' }], [T1.ke + .1, 'meringis', { eyes: 'half', look: [-.5, -.6] }]], 2);
  // nyamuk kabur ke atas-kiri saat tepokan, lalu melayang santai
  const esc = easeOut(inv(hit - .15, hit + .45, t)), base = orbit3(KUP, t + 9, .11, 2.2, .8), safe = orbit3([HD[0] + .1, 1.35, HD[2] + .45], t, .08, 1.6);
  const p = V3.lerp(base, safe, esc);
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: true });
    rebah3d({ P: BUDI3, who: 'B', t, face: fB, armL: { mix: [[.15, -.05], { to: V3.add(NG.kuping, [-.02, .06, .04]), poleL: [-.6, -1, .4], max: 1.9 }, up] } }); });
  malamKamar(ctx);
  const sp = nyamuk3(ctx, p, { t, s: .5, flip: -1, face: t > T1.ny - .2 ? EM(t, [[T1.ny - .2, 'sombong']], 3) : null });
  const ear = G3.project(NG.kuping);
  scr(ctx, c => bintangPukul(c, ear[0], ear[1], inv(hit, hit + .35, t), 120, 10, '#ffd23a'));
  sfxS(ctx, 'PLAK!', cx(ear[0] - 40), ear[1] - 190, 140, win(t, hit, T1.ke), '#ffd23a', -.12);
  if (sp && t > hit) scr(ctx, c => ngiungGel(c, sp[0], sp[1], .7, t, 110));
  tag(ctx, 'KENA KUPING', win(t, T1.ke - .05, T1.ny), '#ff9a6a', 540, 300, 112);
  tag(ctx, 'NYAMUK: AMAN', win(t, T1.ny - .05, ls(2) + .2), '#7cf0a0', 540, 300, 104, .04);
});

// ===== 2 Budi ngomel: "Pasti sengaja. Nyamuk tuh hobinya ngiung di kuping orang." =====
const T2 = { ng: wt(2, 'ngomel'), pa: wt(2, 'pasti'), se: wt(2, 'sengaja'), ny: wt(2, 'nyamuk'), ho: wt(2, 'hobinya'), ngi: wt(2, 'ngiung'), ku: wt(2, 'kuping'), or: wt(2, 'orang') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const c2 = q => [KM3.sitX + lerp(.75, .55, q), lerp(1.4, 1.32, q), KM3.sitZ + lerp(3.1, 2.5, q), KM3.sitX + .2, 1.05, KM3.sitZ, 40], cam = kam(t, [[ls(2), c2(0)], [T2.pa, c2(.4), ease], [T2.ho, c2(.6), ease], [ls(3), c2(.75), ease]]);
  const fB = bicara(EM(t, [[ls(2), 'cemas', { look: [.6, -.3] }], [T2.pa, 'curiga', { look: [.7, -.3] }], [T2.ny, 'meringis', { eyes: 'squint', look: [.8, -.3] }]], 4), t, T2.pa - .05, ls(3));
  const nyP = orbit3([KM3.sitX + .55, 1.45, KM3.sitZ + .25], t, .1, 2.4), pt = easeOut(inv(T2.ng, T2.pa + .2, t));
  let B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', night: true });
    B = stick3d(Object.assign({}, BUDI3, { x: KM3.sitX, z: KM3.sitZ, sit: KM3.seat, yaw: .25, t, face: fB, headYaw: .25, headPitch: -.12,
      arms: { R: { mix: [[.3, -.12], { to: V3.lerp(locW(KM3.sitX, KM3.sitZ, .25, .2, 1.1, .3), nyP, .45), poleL: [.4, -1, -.3], max: 1.8 }, pt] }, L: { to: [KM3.sitX - .25, KM3.seat + .1, KM3.sitZ + .2], poleL: [-.5, -1, 0] } } }));
    if (pt > .6) jari3(B.hand.R, V3.sub(nyP, B.hand.R)); });
  malamKamar(ctx);
  const loop = win(t, T2.ngi - .1, ls(3) + .2), q = (t - T2.ngi) * 4.5, np = loop > 0 ? V3.add(nyP, [Math.cos(q) * .12 * loop, Math.sin(q) * .1 * loop, 0]) : nyP;
  const sp = nyamuk3(ctx, np, { t, s: .55, flip: -1, face: EM(t, [[ls(2), 'netral'], [T2.ho, 'licik']], 5) });
  if (sp) scr(ctx, c => ngiungGel(c, sp[0], sp[1], .6, t, 100));
  tag(ctx, 'PASTI SENGAJA!', win(t, T2.pa - .05, T2.ny), '#ff9a6a', 540, 300, 108);
  tag(ctx, 'HOBINYA DI KUPING', win(t, T2.ho - .05, ls(3) + .2), '#ffd23a', 540, 300, 92, .04);
});

// ===== 3 Padahal di kamar sebelah, Rani tidur nyenyak. Nggak ada ngiung sama sekali. =====
const T3 = { ka: wt(3, 'kamar'), se: wt(3, 'sebelah'), ra: wt(3, 'rani'), ti: wt(3, 'tidur'), ny: wt(3, 'nyenyak'), ng: wt(3, 'nggak'), ngi: wt(3, 'ngiung'), sk: wt(3, 'sekali') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(3), camTop(.35)], [T3.ra, camTop(.75), ease], [ls(4), camTop(.9), ease]]);
  const fR = EM(t, [[ls(3), 'lega', TIDUR]], 6);
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false, night: true }); rebah3d({ P: RANI3, who: 'R', t, face: fR }); });
  malamKamar(ctx);
  const z = G3.project([HD[0] - .1, HD[1] + .3, HD[2] - .1]); scr(ctx, c => drawZzz(c, z[0] + 40, z[1] - 40, 1, t));
  tag(ctx, 'KAMAR SEBELAH', win(t, T3.ka - .1, T3.ti), '#ffb45e', 540, 300, 104);
  tag(ctx, 'NYENYAK', win(t, T3.ny - .05, T3.ng), '#9fd3ff', 540, 300, 130);
  const k0 = win(t, T3.ng - .05, ls(4) + .2);
  if (k0 > 0) scr(ctx, c => { const s = backOut(clamp(k0 * 3)); c.save(); c.translate(250, 380); c.scale(s * .85, s * .85); circle(c, 0, 0, 120); fillStroke(c, '#241f45', 12); drawNyamuk(c, 0, 10, .62, { t }); line(c, -85, -85, 85, 85, 18, '#ff5a3c'); c.restore(); });
});

// ===== 4 Budi naik level. Selimutnya ditarik sampai nutup kepala. =====
const T4 = { na: wt(4, 'naik'), le: wt(4, 'level'), se: wt(4, 'selimutnya'), di: wt(4, 'ditarik'), nu: wt(4, 'nutup'), ke: wt(4, 'kepala') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(4), camTop(.55)], [T4.di, camTop(.5), ease], [T4.ke, camTop(.35), ease], [ls(5), camTop(.3), ease]]);
  const tp = easeInOut(inv(T4.di - .1, T4.nu + .15, t)), x0 = lerp(HD[0] + .36, KM3.bedX0 + .08, tp);
  const fB = EM(t, [[ls(4), 'ngeden', { look: [-.6, -.5] }], [T4.se, 'licik', { look: [0, -.8] }]], 7);
  const hand = s => [x0 + .02, KM3.seat + .47, NG.z + s * .2];
  const grip = easeOut(inv(T4.se - .3, T4.di, t)) * (1 - inv(T4.nu + .2, T4.ke + .2, t));
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: true });
    rebah3d({ P: BUDI3, who: 'B', t, face: fB, tutup: tp, armL: { mix: [[.15, -.05], { to: hand(1), poleL: [-.3, -1, .6], max: 2 }, grip] }, armR: { mix: [[.15, -.05], { to: hand(-1), poleL: [.3, -1, .6], max: 2 }, grip] } }); });
  malamKamar(ctx);
  // nyamuk mengitari, lalu menunggu di atas gundukan
  const p = V3.lerp(orbit3(NG.kuping, t + 9, .2, 2.2, .8), orbit3([HD[0], 1.45, HD[2] + .1], t, .1, 1.4), easeInOut(inv(T4.di, T4.ke, t)));
  const sp = nyamuk3(ctx, p, { t, s: .5, flip: -1, face: t > T4.ke - .2 ? EM(t, [[T4.ke - .2, 'datar', { eyes: 'half' }]], 8) : null });
  tag(ctx, 'NAIK LEVEL', win(t, T4.na - .05, T4.se), '#ffd23a', 540, 300, 120);
  tag(ctx, 'TUTUP KEPALA', win(t, T4.nu - .1, ls(5) + .2), '#9fd3ff', 540, 300, 112, .04);
});

// ===== 5 5 menit, gerah. Begitu kepalanya keluar, nyamuknya langsung balik. =====
const T5 = { li: wt(5, '5'), me: wt(5, 'menit'), ge: wt(5, 'gerah'), be: wt(5, 'begitu'), ke: wt(5, 'kepalanya'), kl: wt(5, 'keluar'), ny: wt(5, 'nyamuknya'), la: wt(5, 'langsung'), ba: wt(5, 'balik') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(5), camTop(.3)], [T5.ge, camTop(.45), ease], [T5.kl, camTop(.8), ease], [T5.ba, camTop(.95), ease], [ls(6), camTop(1), ease]]);
  const tp = 1 - easeOut(inv(T5.ke - .1, T5.kl - .05, t)), gerah = inv(ls(5), T5.ge + .3, t) * (tp > .5 ? 1 : 0);
  const fB = EM(t, [[ls(5), 'ngeden', { sweat: 1, look: [0, -.8] }], [T5.ny, 'kaget', { sweat: 1, look: [-.9, -.2] }]], 9);
  const goy = gerah > 0 ? Math.sin(t * 22) * .012 * gerah : 0;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: true });
    rebah3d({ P: BUDI3, who: 'B', t, face: fB, tutup: tp, headTilt: goy }); });
  malamKamar(ctx);
  if (gerah > 0) for (let i = 0; i < 5; i++) { const p = (t * .8 + i / 5) % 1, b = G3.project([HD[0] + .1 + i * .18, 1.1, HD[2] + (i % 2 - .5) * .3]); scr(ctx, c => uap(c, b[0] + Math.sin(p * 5 + i) * 20, b[1] - p * 220, 40 + 40 * p, .55 * Math.sin(p * Math.PI) * gerah, '255,190,150')); }
  const kj = win(t, ls(5), T5.ge + .2); if (kj > 0) scr(ctx, c => { c.save(); c.translate(860, 330); const q = backOut(kj); c.scale(q, q); jamCepat(c, 0, 0, .8, inv(ls(5), T5.me + .4, t) * .99, {}); c.restore(); });
  tag(ctx, '5 MENIT', win(t, ls(5) - .05, T5.ge), '#ffd23a', 430, 300, 112);
  tag(ctx, 'GERAH!', win(t, T5.ge - .05, T5.be + .2), '#ff9a6a', 540, 300, 140, .04);
  // nyamuk menunggu di atas, lalu menukik balik ke kuping begitu kepala keluar
  const back = easeIn(inv(T5.ny - .3, T5.ny + .35, t)), wait = orbit3([HD[0] + .2, 1.6, HD[2] + .2], t, .1, 1.3), at = orbit3(KUP, t + 9, .11, 2.3, .8);
  const sp = nyamuk3(ctx, V3.lerp(wait, at, back), { t, s: .5, flip: -1, face: EM(t, [[ls(5), 'datar', { eyes: 'half' }], [T5.ny - .3, 'licik']], 10) });
  if (sp && back > .9) { scr(ctx, c => ngiungGel(c, sp[0], sp[1], 1, t, 130)); sfxS(ctx, 'NGIIING', cx(sp[0] + 20), sp[1] - 150, 96, win(t, T5.la - .05, ls(6) + .2), '#fff', -.1); }
});

// ===== 6 Lampu dinyalain, nyamuknya ngilang. Lampu dimatiin, ngiung lagi. =====
const T6 = { la: wt(6, 'lampu'), dn: wt(6, 'dinyalain'), ny: wt(6, 'nyamuknya'), ng: wt(6, 'ngilang'), l2: wt(6, 'lampu', 0, 1), dm: wt(6, 'dimatiin'), ngi: wt(6, 'ngiung'), lg: wt(6, 'lagi') };
const SAK = [.92, 1.22], BST = [.45, -.72];
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const on = t > T6.dn + .15 && t < T6.dm + .25 ? 1 : 0;
  const c6 = q => [lerp(.75, .6, q), lerp(1.45, 1.4, q), lerp(2.9, 2.3, q), .5, 1.1, -.85, 40], cam = kam(t, [[ls(6), c6(.2)], [T6.ng, c6(0), ease], [T6.dm, c6(.3), ease], [ls(7), c6(.7), ease]], [.3, .8, -.7]);
  const look = t > T6.dn + .3 && t < T6.dm ? Math.sin((t - T6.dn) * 3.2) * .42 : -.35;
  const fB = EM(t, [[ls(6), 'licik', { look: [-.8, -.2] }], [T6.dn + .3, 'curiga', { eyes: 'squint', look: [.8, -.3] }], [T6.ng, 'curiga', { look: [-.8, -.3] }], [T6.dm + .3, 'cemas', { look: [.9, -.2] }], [T6.ngi, 'kaget', { look: [.9, -.1] }]], 11);
  const tangan = easeInOut(win(t, ls(6) - .1, T6.dn + .6, .4)) + easeInOut(win(t, T6.l2 - .2, T6.dm + .6, .3));
  const kuping3 = locW(BST[0], BST[1], -.3, .2, 1.42, 0);
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', night: true, selimut: false }); saklar3d(SAK[0], SAK[1], on);
    stick3d(Object.assign({}, BUDI3, { x: BST[0], z: BST[1], yaw: -.3, t, face: fB, headYaw: look,
      arms: { R: { mix: [[.3, -.12], { to: [SAK[0] - .01, SAK[1], KM3.wall + .06], poleL: [.5, -1, -.4], max: 1.9 }, clamp(tangan)] }, L: [.3, -.12] } })); });
  malamKamar(ctx, MALAM * (1 - on));
  // saat terang: nyamuk diam menempel di dinding (kecil, tersenyum licik); saat gelap: balik ke kuping Budi
  if (on) { const w = G3.project([.22, 1.52, KM3.wall + .02]); scr(ctx, c => drawNyamuk(c, w[0], w[1], .34, { t, rot: -1.2, face: EM(t, [[T6.ng, 'licik']], 12) })); }
  else if (t > T6.dm) { const sp = nyamuk3(ctx, orbit3(kuping3, t, lerp(.4, .14, inv(T6.dm, T6.ngi, t)), 2.4), { t, s: .5, flip: -1 }); if (sp) { scr(ctx, c => ngiungGel(c, sp[0], sp[1], 1, t, 120)); sfxS(ctx, 'NGIIING', cx(sp[0]), sp[1] - 150, 92, win(t, T6.ngi - .05, ls(7) + .2), '#fff', -.1); } }
  const sk = G3.project([SAK[0], SAK[1], KM3.wall]);
  sfxS(ctx, 'KLIK', cx(sk[0] + 70), sk[1] - 110, 84, win(t, T6.dn, T6.ny) + win(t, T6.dm, T6.ngi), '#fff', .1);
  tag(ctx, 'NGILANG?', win(t, T6.ng - .05, T6.l2), '#ffd23a', 540, 300, 124);
});

// ===== 7 Paginya, Budi bentol 7. Rani? Nol. =====
const T7 = { pa: wt(7, 'paginya'), bu: wt(7, 'budi'), be: wt(7, 'bentol'), tu: wt(7, '7'), ra: wt(7, 'rani'), no: wt(7, 'nol') };
const camP = (fx, d, fy = 1.0) => [fx * .5, fy + .12, d, fx, fy, 0, 40];
// titik bentol di permukaan kepala/lengan (lokal kepala: [x, y] di depan wajah)
const BENTOL = [[-.15, .19], [.16, .17], [-.21, -.07], [.21, -.1]], LENGAN = [.2, .5, .8];
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(7), camP(0, 4.6)], [T7.bu, camP(-.25, 3.9), ease], [T7.ra - .1, camP(-.22, 3.8), ease], [T7.no, camP(.22, 3.9), ease], [ls(8), camP(.1, 4.1), ease]], [0, .8, 0]);
  const fB = EM(t, [[ls(7), 'meringis', { eyes: 'half' }], [T7.tu, 'meringis', { eyes: 'squint' }]], 13), fR = EM(t, [[ls(7), 'lega'], [T7.no, 'bangga']], 14);
  const garuk = Math.abs(Math.sin(t * 9)) * .05; let B, R, hB, aB;
  draw3d(ctx, cam, () => { latar3d('#fff4c8', '#ffc46a');
    B = stick3d(Object.assign({}, BUDI3, { x: -.42, z: 0, yaw: .2, t, face: fB, arms: { L: { to: [-.42 + .13, .66 + garuk, .2], poleL: [-.5, -1, .3], max: 1.8 }, R: [.35, -.15] } }));
    R = stick3d(Object.assign({}, RANI3, { x: .42, z: 0, yaw: -.2, t, face: fR, arms: { L: [.3, -.12], R: [.3, -.12] } }));
    bayang3(-.42, 0, 0, .3, .2); bayang3(.42, 0, 0, .3, .2); });
  // bentol: muncul satu per satu (7)
  const n = Math.floor(lerp(0, 7, inv(T7.be - .1, T7.tu + .25, t)) + .001);
  scr(ctx, c => { for (let i = 0; i < Math.min(n, 7); i++) { const [bx, by] = BENTOL[i] || [0, 0], p = i < 4 ? V3.add(B.head, [bx, by, Math.sqrt(Math.max(0, .285 * .285 - bx * bx - by * by))]) : V3.lerp(B.hand.R, [-.42 + .2, 1.32, .02], LENGAN[i - 4]); const s = G3.project(p); bentol(c, s[0], s[1], 26 * 2.2 / s[2], inv(T7.be - .1 + i * .09, T7.be + .15 + i * .09, t)); } });
  const pb = G3.project(V3.add(B.head, [0, .55, 0])), pr = G3.project(V3.add(R.head, [0, .55, 0]));
  hitungan(ctx, String(Math.min(n, 7)), win(t, T7.be - .1, ls(8) + .2), '#ff5a4e', t > T7.tu && t < T7.tu + .3 ? 1 : 0, { x: pb[0], y: pb[1], s: .8 });
  hitungan(ctx, '0', win(t, T7.no - .1, ls(8) + .2), '#7cf0a0', 0, { x: pr[0], y: pr[1], s: .8, rot: .04 });
  tag(ctx, 'PAGINYA', win(t, ls(7) - .05, T7.bu), '#ffd23a', 540, 300, 120);
});

// ===== 8 Budi ngintip kamar Rani. Ternyata cuma ada kipas angin, nyala ngadep ke mukanya. =====
const T8 = { ng: wt(8, 'ngintip'), ka: wt(8, 'kamar'), ra: wt(8, 'rani'), te: wt(8, 'ternyata'), cu: wt(8, 'cuma'), ki: wt(8, 'kipas'), an: wt(8, 'angin'), ny: wt(8, 'nyala'), nd: wt(8, 'ngadep'), mu: wt(8, 'mukanya') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const BI = [.8, .05], FR = [-1.1, .85, -.17], cam = kam(t, [[ls(8), orb([.75, 1.3, .05], 2.7, 1.45, .12)], [T8.te, orb([-.6, 1.0, -.2], 3.0, 1.0, .3), ease], [T8.ki, orb(FR, 2.9, .75, .42), ease], [T8.mu, orb(FR, 2.6, .65, .45), ease], [ls(9), orb(FR, 2.5, .62, .46), ease]], [-.3, .8, -.5]);
  const fB = EM(t, [[ls(8), 'curiga', { look: [-.9, 0] }], [T8.te + .2, 'kaget', { look: [-.9, .2] }]], 15), fR = EM(t, [[ls(8), 'lega', TIDUR]], 16);
  let KP;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false }); rebah3d({ P: RANI3, who: 'R', t, face: fR });
    KP = kipas3d(KIPAS_R[0], KIPAS_R[1], { yaw: Math.atan2(HD[0] - KIPAS_R[0], HD[2] - KIPAS_R[1]), tilt: .18, t, face: EM(t, [[ls(8), 'netral'], [T8.ki, 'bangga']], 17), key: 'r' });
    stick3d(Object.assign({}, BUDI3, { x: BI[0], z: BI[1], yaw: -.45, lean: -.12, t, face: fB, headYaw: -.35, arms: { L: [.3, -.12], R: [.3, -.12] } })); });
  const a = G3.project(KP.pusat), b = G3.project([HD[0] + .1, HD[1] + .25, HD[2] + .05]);
  anginLayar(ctx, a, b, t, 1, 3, 55, Math.hypot(b[0] - a[0], b[1] - a[1]) * .9);
  scr(ctx, c => drawZzz(c, b[0] - 60, b[1] - 80, .8, t));
  tag(ctx, 'NGINTIP...', win(t, T8.ng - .05, T8.te), '#ffd23a', 540, 300, 112);
  tag(ctx, 'KIPAS ANGIN!', win(t, T8.ki - .05, T8.nd), '#9fd3ff', 540, 300, 120);
  tag(ctx, 'KE MUKA', win(t, T8.nd - .05, ls(9) + .2), '#fff', 540, 300, 130, .04);
});

// ===== 9 Jadi begini. Nyamuk nyari kita dari napas, dan napas keluarnya dari muka. =====
const T9 = { be: wt(9, 'begini'), ny: wt(9, 'nyamuk'), nr: wt(9, 'nyari'), na: wt(9, 'napas'), da: wt(9, 'dan'), n2: wt(9, 'napas', 0, 1), ke: wt(9, 'keluarnya'), mu: wt(9, 'muka') };
SH(ls(9), ls(10), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(9), camTop(.1)], [T9.na, camTop(.3), ease], [T9.ke, camTop(.65), ease], [ls(10), camTop(.75), ease]]);
  const fB = EM(t, [[ls(9), 'lega', TIDUR]], 18);
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: true }); rebah3d({ P: BUDI3, who: 'B', t, face: fB }); });
  malamKamar(ctx);
  // jejak napas: dari mulut naik lalu melayang ke arah jendela; nyamuk menyusuri jejak dari ujung menuju muka
  const m = G3.project(NG.mulut), far = [m[0] + 380, m[1] - 620], k = easeOut(inv(T9.ny - .2, T9.na + .3, t));
  jejakNapas(ctx, m, far, k, t, { bend: 140, a: .5 });
  const q = easeInOut(inv(T9.na, T9.mu + .2, t)), nx = lerp(far[0] + 40, m[0] + 120, q), ny2 = lerp(far[1] - 20, m[1] - 120, q) + Math.sin(t * 5) * 14;
  if (k > .6) scr(ctx, c => drawNyamuk(c, nx, ny2, .8, { t, flip: -1, sniff: 1, rot: -.3 }));
  const mk = win(t, T9.mu - .15, ls(10) + .2); if (mk > 0) scr(ctx, c => { c.beginPath(); c.arc(m[0], m[1], 120 + 10 * Math.sin(t * 6), 0, TAU); c.lineWidth = 12; c.strokeStyle = `rgba(255,210,58,${mk})`; c.stroke(); });
  tag(ctx, 'JEJAK NAPAS', win(t, T9.na - .1, T9.ke), '#9fd3ff', 540, 300, 112);
  tag(ctx, 'DARI MUKA', win(t, T9.ke - .05, ls(10) + .2), '#ffd23a', 540, 300, 124, .04);
});

// ===== 10 Ngiungnya itu suara sayap, pelan banget. Baru kedengaran kalau udah sedekat kuping. =====
const T10 = { su: wt(10, 'suara'), sa: wt(10, 'sayap'), pe: wt(10, 'pelan'), ba: wt(10, 'banget'), br: wt(10, 'baru'), ked: wt(10, 'kedengaran'), sd: wt(10, 'sedekat'), ku: wt(10, 'kuping') };
// kuping besar (2D): (x, y) pusat, s skala; dengar 0..1 = berkilau
function drawKuping(c, x, y, s, dengar = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (dengar > 0) { const g = c.createRadialGradient(0, 0, 40, 0, 0, 320); g.addColorStop(0, `rgba(255,220,90,${.5 * dengar})`); g.addColorStop(1, 'rgba(255,220,90,0)'); c.fillStyle = g; c.fillRect(-340, -340, 680, 680); }
  c.beginPath(); c.moveTo(-60, -230); c.bezierCurveTo(140, -300, 230, -120, 170, 20); c.bezierCurveTo(130, 120, 60, 120, 40, 200); c.bezierCurveTo(20, 270, -80, 270, -90, 190); c.bezierCurveTo(-100, 120, -150, 40, -140, -60); c.bezierCurveTo(-130, -170, -110, -215, -60, -230); c.closePath();
  fillStroke(c, '#f6d2b8', 12);
  c.beginPath(); c.moveTo(-60, -150); c.bezierCurveTo(80, -200, 140, -90, 100, 10); c.bezierCurveTo(70, 80, 20, 70, 10, 130); c.lineWidth = 12; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke();
  c.beginPath(); c.ellipse(-30, 20, 34, 52, .2, 0, TAU); c.fillStyle = '#d99a7c'; c.fill(); c.lineWidth = 9; c.stroke();
  c.restore();
}
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 560, y: 960, z: 1.0 }], [T10.br, { x: 540, y: 960, z: 1.04 }, ease], [T10.ku, { x: 470, y: 960, z: 1.12 }, ease], [ls(11), { x: 460, y: 960, z: 1.14 }, ease]], 2);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#3c4596', '#141a4a', t);
  const near = easeInOut(inv(T10.br, T10.sd + .2, t)), mx = lerp(830, 430, near), my = 900 + Math.sin(t * 4) * 20;
  const R = 150 + 25 * Math.sin(t * 3), reach = mx - R - 170 < 300 ? 1 : 0, dengar = clamp((360 + R) - (mx - 230)) / 120;
  drawKuping(ctx, 220, 920, 1.05, clamp(dengar));
  // batas jangkauan suara (lingkaran putus-putus)
  ctx.save(); ctx.setLineDash([22, 18]); ctx.beginPath(); ctx.arc(mx, my, R + 40, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); ctx.restore();
  ngiungGel(ctx, mx, my, 1, t, R);
  drawNyamuk(ctx, mx, my, 1.05, { t, flip: -1 });
  const sy = win(t, T10.sa - .1, T10.pe); if (sy > 0) { ctx.save(); ctx.globalAlpha = sy; ctx.beginPath(); ctx.arc(mx - 10, my - 70, 120, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore(); }
  if (dengar > .4) sfxS(ctx, 'NGIIING!', 300, 560, 120, clamp(dengar), '#fff', -.08);
  tag(ctx, 'SUARA SAYAP', win(t, T10.su - .1, T10.pe), '#ffd23a', 540, 300, 112);
  tag(ctx, 'PELAN BANGET', win(t, T10.pe - .05, T10.sd - .1), '#9fd3ff', 540, 300, 112, .04);
  tag(ctx, 'SEDEKAT KUPING', win(t, T10.sd - .1, ls(11) + .2), '#7cf0a0', 540, 300, 104);
});

// ===== 11 Angin kipas bikin jejak napas itu buyar, nyamuknya kehilangan arah. =====
const T11 = { an: wt(11, 'angin'), ki: wt(11, 'kipas'), je: wt(11, 'jejak'), bu: wt(11, 'buyar'), ny: wt(11, 'nyamuknya'), ke: wt(11, 'kehilangan'), ar: wt(11, 'arah') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const F11 = [HD[0] + .2, .8, HD[2] + .35], cam = kam(t, [[ls(11), orb(F11, 3.0, .5, 1.0)], [T11.bu, orb(F11, 2.85, .48, 1.03), ease], [ls(12), orb(F11, 2.75, .46, 1.05), ease]]);
  const fR = EM(t, [[ls(11), 'lega', TIDUR]], 19);
  let KP;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', selimut: false, night: true }); rebah3d({ P: RANI3, who: 'R', t, face: fR });
    KP = kipas3d(KIPAS_R[0], KIPAS_R[1], { yaw: Math.atan2(HD[0] - KIPAS_R[0], HD[2] - KIPAS_R[1]), tilt: .18, t, face: EM(t, [[ls(11), 'bangga']], 20), key: 'r' }); });
  malamKamar(ctx);
  const a = G3.project(KP.pusat), m = G3.project(NG.mulut), far = [clamp(m[0] - 300, 220, 860), clamp(m[1] + 430, 480, 1150)];
  anginLayar(ctx, a, [m[0] + 200, m[1] - 260], t, 1, 4, 70, 520);
  const by = easeOut(inv(T11.je, T11.bu + .4, t));
  jejakNapas(ctx, m, far, 1, t, { bend: 140, a: .5, buyar: by, angin: [500, -300], seed: 7 });
  // nyamuk berputar-putar kehilangan arah
  const sp = inv(T11.ny - .2, ls(12), t), nx = far[0] + Math.cos(t * 5) * 90 * sp, ny2 = far[1] + Math.sin(t * 7) * 70 * sp;
  scr(ctx, c => { drawNyamuk(c, nx, ny2, .8, { t, flip: Math.cos(t * 5) > 0 ? 1 : -1, rot: Math.sin(t * 6) * .5 * sp, face: sp > 0 ? EXPR.kaget : null }); for (let i = 0; i < 3; i++) qmark(c, nx - 90 + i * 90, ny2 - 130 - (i % 2) * 40, 64, Math.sin(t * 4 + i) * .3, clamp(sp * 3)); });
  tag(ctx, 'BUYAR', win(t, T11.bu - .1, T11.ny), '#9fd3ff', 540, 300, 140);
  tag(ctx, 'HILANG ARAH', win(t, T11.ke - .1, ls(12) + .2), '#ffd23a', 540, 300, 116, .04);
});

// ===== 12 Kayak nyari tukang sate dari bau asapnya, tapi anginnya kencang. Baunya ke mana-mana. =====
const T12 = { ny: wt(12, 'nyari'), tu: wt(12, 'tukang'), sa: wt(12, 'sate'), ba: wt(12, 'bau'), as: wt(12, 'asapnya'), ta: wt(12, 'tapi'), an: wt(12, 'anginnya'), ke: wt(12, 'kencang'), bn: wt(12, 'baunya'), mm: wt(12, 'manamana') };
SH(ls(12), ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const GR = [-.6, -1.2], cam = kam(t, [[ls(12), [.05, 1.5, 5.4, -.1, 1.0, -.5, 40]], [T12.as, [.05, 1.47, 5.15, -.08, 1.0, -.5, 40], ease], [T12.ke, [.05, 1.45, 5.0, -.05, 1.0, -.45, 40], ease], [ls(13), [.05, 1.45, 4.9, -.05, 1.0, -.45, 40], ease]], [0, .8, -.6]);
  const jal = easeInOut(inv(ls(12), T12.ta, t)), bx = lerp(.8, .35, jal), bz = -.2, stop = t > T12.ta;
  const fB = EM(t, [[ls(12), 'takjub', { eyes: 'happy', look: [-.9, -.3] }], [T12.ke, 'kaget', { look: [.6, -.3] }], [T12.bn, 'curiga', { look: [-.8, -.4] }]], 21);
  const spin = stop ? Math.sin((t - T12.ta) * 6) * .9 * inv(T12.an, T12.ke, t) : 0;
  let G, B;
  draw3d(ctx, cam, () => { jalan3d(); G = gerobak3d(GR[0], GR[1], { t, yaw: .35 });
    B = stick3d(Object.assign({}, BUDI3, { x: bx, z: bz, yaw: -1.25 + spin, t, face: fB, headPitch: -.15, walk: { dist: (.8 - bx), w: stop ? 0 : 1 }, arms: { L: [.3, -.12], R: [.3, -.12] } })); bayang3(bx, 0, bz, .3, .2); });
  malam(ctx, .45, { glow: [glowAt(G.lampu, .9, .5)] });
  const a = G3.project(G.asap), n = G3.project(V3.add(B.head, [-.15, .0, .2])), by = easeOut(inv(T12.an - .1, T12.mm, t));
  jejakNapas(ctx, a, n, easeOut(inv(ls(12), T12.ba + .3, t)), t, { bend: -120, a: .55, col: '220,220,230', buyar: by, angin: [700, -200], seed: 5 });
  if (t > T12.an - .1) anginLayar(ctx, [-100, 700], [1100, 600], t, inv(T12.an - .1, T12.an + .3, t), 5, 120, 640);
  if (t > T12.bn) scr(ctx, c => { for (let i = 0; i < 3; i++) qmark(c, n[0] - 80 + i * 80, n[1] - 220 - (i % 2) * 40, 60, Math.sin(t * 4 + i) * .3, inv(T12.bn, T12.bn + .3, t)); });
  tag(ctx, 'NYARI TUKANG SATE', win(t, T12.ny - .05, T12.ta), '#ffd23a', 540, 300, 92);
  tag(ctx, 'ANGIN KENCANG', win(t, T12.an - .1, T12.bn), '#9fd3ff', 540, 300, 112, .04);
  tag(ctx, 'KE MANA-MANA', win(t, T12.bn - .05, ls(13) + .2), '#fff', 540, 300, 112);
});

// ===== 13 Malamnya, Budi ikut pasang kipas. Tapi kipasnya ngadep ke kaki. Jadi, (loop) =====
const T13 = { ma: wt(13, 'malamnya'), bu: wt(13, 'budi'), ik: wt(13, 'ikut'), pa: wt(13, 'pasang'), ki: wt(13, 'kipas'), ta: wt(13, 'tapi'), kn: wt(13, 'kipasnya'), ng: wt(13, 'ngadep'), ka: wt(13, 'kaki'), ja: wt(13, 'jadi') };
SH(ls(13), T13.ta - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const BS = [KIPAS_B[0] + .45, NG.z + .15], C13 = [KIPAS_B[0] + .05, .95, NG.z + .05], cam = kam(t, [[ls(13), orb(C13, 3.5, 1.3, .2)], [T13.pa, orb(C13, 3.25, 1.27, .22), ease], [T13.ta, orb(C13, 3.1, 1.25, .24), ease]], [.3, .8, -.7]);
  const on = easeOut(inv(T13.ki - .1, T13.ki + .4, t)), yaw = lerp(.2, -Math.PI / 2, easeInOut(inv(T13.ik, T13.ki, t)));
  const fB = EM(t, [[ls(13), 'netral', { look: [-.8, .3] }], [T13.pa, 'bangga', { look: [-.6, .4] }]], 22);
  let KP;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', night: true, selimut: false }); rebah3d({ who: 'B', t, kosong: true });
    KP = kipas3d(KIPAS_B[0], KIPAS_B[1], { yaw, tilt: .3, t, nyala: on, key: 'b' });
    stick3d(Object.assign({}, BUDI3, { key: 'budi2', x: BS[0], z: BS[1], yaw: -.95, t, face: fB, headYaw: .35, arms: { L: [.3, -.12], R: { mix: [[.3, -.12], { to: M4.pt(KP.F, [0, .14, -.1]), poleL: [.4, -1, -.2], max: 1.9 }, easeInOut(win(t, ls(13), T13.ki + .3, .3))] } } })); });
  malamKamar(ctx);
  tag(ctx, 'PASANG KIPAS', win(t, T13.pa - .1, T13.ta), '#9fd3ff', 540, 300, 116);
});
SH(T13.ta - .05, ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  const L = Math.min(0, t - ENDT + 1 / 30);
  hookScene(ctx, L, t);
  tag(ctx, 'NGADEP KE KAKI', win(t, T13.kn - .1, T13.ja + .1), '#ff9a6a', 540, 1150, 108, .04);
});

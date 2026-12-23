// ---------- Mitos Rumahan: "Udah difogging, kok nyamuknya masih banyak?" (3D, ~59 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-64 "pesta yang selalu bubar seminggu kemudian": hujan nyamuk -> merdeka -> seminggu balik -> fogging lagi -> balik lagi -> Rani nyenter bak: jentik joget.
// Jawaban: asap cuma kena yang terbang, jentik di air aman, seminggu tumbuh sayap. Analogi: ngepel tapi keran bocor. Loop: satu ember kelupaan. Tidak ada adegan menghirup asap.
const RF = (t, o = {}) => ruang3d(t, Object.assign({ hujan: 0 }, o));

// ===== 0 HOOK: Budi berpayung di dalam rumah, hujan nyamuk. =====
const T0 = { ny: wt(0, 'nyamuk'), ja: wt(0, 'jatuh'), ka: wt(0, 'kayak'), hu: wt(0, 'hujan'), ha: wt(0, 'habis'), fo: wt(0, 'fogging') };
function hookScene(ctx, lt) {
  const te = lt + 40, P = [.14, 1.62, -.12, .62], b2 = lt > T0.ka - .1 && lt < T0.ha - .06, cam = potong(lt, [[-9, lht(.04, .98, -.2, 3.5, -.3, -.02), lht(.04, 1.02, -.2, 2.9, -.05, .0)], [T0.ka - .1, lht(.1, 1.72, -.1, 1.7, .5, .3), lht(.1, 1.7, -.1, 1.4, .2, .22), { goyang: deret(T0.ka, 4, .3), amp: .007 }], [T0.ha - .06, lht(.04, .82, -.2, 3.3, .35, .16), lht(.04, .8, -.2, 3.7, .1, .12), { hentak: [T0.fo] }]], ls(1));
  draw3d(ctx, cam, () => { RF(te); const g = Math.sin(te * 7) * .02; payung3(M4.chain(M4.T(.27, .82, -.08), M4.RZ(.17 + g)), { col: '#3f8fe0' }); orang({ x: -.04, z: -.28, yaw: .08, t: te, tt: lt, headTilt: .05 * Math.sin(te * 5), face: EM(lt, [[-3, 'kaget', { look: [.3, -.7] }], [T0.ja + .3, 'takjub', { look: [-.3, -.6] }], [T0.ha, 'bangga']], 1), arms: { R: ke([.27, .84, -.06], [.9, -.6, 0], 2.2), L: lok(.42, .9 + .04 * Math.sin(te * 8), .2, [1, -.5, 0]) } }); });
  bangkai(ctx, LANTAI_NY); hujanNyamuk(ctx, te, { n: 46, payung: P });
  if (b2) { const n = Math.floor((lt - T0.ka) / .3), a = G3.project([.1 + [-.2, .22, -.05, .3][((n % 4) + 4) % 4], 1.9, .1]); sfxS(ctx, 'TAK!', a[0], a[1] - 60, 100, win(lt, T0.ka + n * .3, T0.ka + n * .3 + .28, .06), '#ffffff', -.1); }
  tag(ctx, 'HUJAN NYAMUK', win(lt, T0.hu - .1, T0.ha), '#ffffff', 540, 290, 116); tag(ctx, 'HABIS FOGGING', win(lt, T0.fo - .1, ls(1) + .1), '#ffd23a', 540, 290, 112, .04);
}
SH(0, ls(1), {}, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Budi nyapu bangkainya sambil joget. "Merdeka!" =====
const T1 = { ny: wt(1, 'nyapu'), ba: wt(1, 'bangkainya'), jo: wt(1, 'joget'), me: wt(1, 'merdeka') };
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const s = Math.sin((t - ls(1)) * 7.5), cam = potong(t, [[ls(1), lht(.1, .2, .2, 1.8, -.6, .16), lht(.2, .24, .2, 1.6, -.3, .14)], [T1.jo - .3, lht(0, .86, -.1, 3.1, .3, -.02), lht(0, .84, -.1, 2.9, -.05, .02), { hentak: [T1.me], roll: [-.05, .05] }]], ls(2)), jg = t > T1.jo - .3, mr = t > T1.me - .1;
  draw3d(ctx, cam, () => { RF(t); const bw = [.12 + .24 * s, .03, .3]; if (mr) { const a = [.34, .95, .1], b = [.4, 1.5 + .03 * s, .12]; sapu3(b, V3.add(a, [-.02, -.52, 0]), { bendera: 1, t }); orang({ x: 0, z: -.15, yaw: 0, t, tt: t, hop: [T1.me], hopH: .22, kaget: false, keep: 1, face: { eyes: 'happy', mouth: 'grin', talk: .8 }, arms: { R: ke([.38, 1.12, .12], [.9, -.4, 0], 2.4), L: lok(.36, 1.3, .1, [1, -.2, 0]) } }); } else { sapu3([.0 + .1 * s, .86, .06], bw, {}); orang({ x: -.12 + (jg ? .06 * s : 0), z: -.2, yaw: .1 + (jg ? .3 * s : 0), t, y: jg ? .04 * Math.abs(s) : 0, lean: jg ? .12 * s : 0, face: { eyes: 'happy', mouth: 'grin' }, arms: { R: ke([.04 + .1 * s, .72, .1], [.9, -.6, 0], 2.3), L: ke([.0 + .1 * s, .84, .06], [.9, -.6, 0], 2.3) } }); } });
  const nx = i => { const r = rng(i + 9); return [.12 + .24 * s + (r() - .5) * .5, .1 + r() * .5]; }; if (!mr) for (let i = 0; i < 12; i++) { const r = rng(i + 70), [x, z] = nx(i), up = Math.max(0, Math.sin(t * 7.5 + i)) * .12; nyamuk3(ctx, [x, .05 + up, z], { t: 0, s: .26 + r() * .1, rot: Math.PI + t * 3 * (i % 2 ? 1 : -1) }); }
  tag(ctx, 'SAPU BERSIH', win(t, T1.ny, T1.jo - .25), '#ffffff', 540, 290, 124); tag(ctx, 'MERDEKA!', win(t, T1.me - .05, ls(2) + .1), '#ff5a4a', 540, 290, 160, .04);
});

// ===== 2 Malamnya tidur nyenyak. Nggak pakai lotion, nggak pakai selimut. =====
const T2 = { ny: wt(2, 'nyenyak'), ng: wt(2, 'nggak'), lo: wt(2, 'lotion'), n2: wt(2, 'nggak', 0, 1), se: wt(2, 'selimut') }, KPX = NG.kepala[0];
const malamK = (ctx, k = 1) => malam(ctx, .8 * k, { glow: [[760, 260, 620, .22, '150,180,255']] });
SH(ls(2), ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(2), lht(-1.0, .6, -.62, 3.5, .1, .8), lht(-1.12, .62, -.66, 2.9, .0, .95)], [T2.ng - .1, lht(.98, .78, -1.0, 1.35, -.3, .16), lht(1.0, .76, -1.0, 1.15, -.1, .14), { hentak: [T2.lo + .1] }], [T2.n2 - .08, lht(-.72, .45, -.4, 3.6, .5, .55), lht(-.62, .4, -.35, 3.3, .3, .5), { hentak: [T2.se + .1] }]], ls(3));
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: 1 }); rebah3d({ P: BUDI3, who: 'B', t, selimut: false, face: { eyes: 'flinch', mouth: 'o', talk: .2 + .2 * Math.sin(t * 2.6) }, armL: [1.3, .2], armR: [1.2, .3] }); const [nx, nz] = KM3.nakas; G3.add({ mesh: G3.mesh.rbox(.13, .24, .09, .035), M: M4.T(nx - .06, .73, nz + .06), col: '#ff9ab0', line: .009, rim: .3 }); G3.add({ mesh: G3.mesh.rbox(.07, .06, .06, .015), M: M4.T(nx - .06, .88, nz + .06), col: '#ffffff', line: .007 }); kartu3('fg:lotion', M4.T(nx - .06, .73, nz + .107), .11, .14, 220, 280, (c, w, h) => { text(c, 'ANTI', w / 2, 70, 56, '#fff', INK, 0); c.save(); c.translate(w / 2 + 14, 170); drawNyamuk(c, 0, 0, .9, { t: 0 }); c.restore(); }, { dyn: false }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(.1, .1, .28), M4.S(.42, .13, .24)), col: HCP.selB, line: .011, rim: .15 }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(.3, .16, .24), M4.S(.22, .12, .18)), col: HCP.selB, line: .01, rim: .15 }); });
  malamK(ctx); const h = G3.project([KPX + .1, 1.02, -.75]); scr(ctx, c => { for (let i = 0; i < 3; i++) { const q = (t * .45 + i / 3) % 1; c.globalAlpha = Math.sin(q * Math.PI) * (t < T2.ng - .1 || t > T2.n2 ? 1 : 0); text(c, 'Z', h[0] + 40 + q * 200, h[1] - 60 - q * 230, 80 + q * 50, '#ffffff', INK, 12); } });
  if (t < T2.n2) silangS(ctx, 520, 860, 130, win(t, T2.lo + .1, T2.n2)); else { const a = G3.project([.15, .16, .4]); silangS(ctx, clamp(a[0], 200, 880), Math.min(1180, a[1]), 110, win(t, T2.se + .1, ls(3) + .2)); }
  tag(ctx, 'NYENYAK', win(t, T2.ny - .1, T2.ng), '#9fe0ff', 540, 290, 146); tag(ctx, 'TANPA LOTION', win(t, T2.ng, T2.n2), '#ffffff', 540, 290, 118); tag(ctx, 'TANPA SELIMUT', win(t, T2.n2, ls(3) + .1), '#ffffff', 540, 290, 112, .03);
});

// ===== 3 Seminggu kemudian, ngiung. Satu, dua, terus serombongan. =====
const T3 = { ke: wt(3, 'kemudian'), ng: wt(3, 'ngiung'), sa: wt(3, 'satu'), du: wt(3, 'dua'), te: wt(3, 'terus'), se: wt(3, 'serombongan') };
SH(ls(3), ls(4), {}, (ctx, lt, t) => {
  const K0 = [KPX, .82, -.5], cam = potong(t, [[ls(3), lht(-.98, .7, -.62, 3.5, -.2, .62), lht(-1.04, .7, -.62, 3.2, -.05, .7)], [T3.ng - .1, lht(KPX + .06, .86, NG.z, 1.9, .3, .85), lht(KPX + .04, .86, NG.z, 1.5, .1, 1.05), { hentak: [T3.sa, T3.du] }], [T3.te - .08, lht(-1.1, .85, -.6, 2.7, -.2, .55), lht(-1.0, .85, -.6, 3.5, .1, .62), { hentak: [T3.se] }]], ls(4));
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B', selimut: false, night: 1 }); rebah3d({ P: BUDI3, who: 'B', t, selimut: false, face: t < T3.te ? EM(t, [[ls(3), 'datar'], [T3.sa, 'curiga', { look: [.5, .6] }]], 3) : { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [0, .8] }, armL: [1.3, .2], armR: [1.2, .3] }); });
  malamK(ctx, .85); const n = t < T3.ng - .1 ? 0 : t < T3.du - .1 ? 1 : t < T3.te - .05 ? 2 : 2 + 14 * inv(T3.te, T3.se + .5, t); for (let i = 0; i < Math.ceil(n); i++) { const k = clamp(n - i), r = rng(i + 5), c0 = i < 2 ? [K0[0] + (i ? -.18 : .12), 1.18, -.9] : [lerp(-1.6, .5, r()), 1.05 + r() * .9, -.7 + r() * .7], p0 = orbit3(c0, t, i < 2 ? .13 : .2, 2.2 + r(), i * 1.7), p = V3.lerp([.6 + r(), 2.4, .3], p0, easeOut(k)), a = nyamuk3(ctx, p, { t, s: i < 2 ? .6 : .52, flip: Math.sin(t * 2.2 + i * 1.7) > 0 ? -1 : 1, face: i < 4 ? { eyes: 'half', mouth: 'smirk', browAng: -.4 } : null }); if (a && i === 0 && t < T3.te) scr(ctx, c => ngiungGel(c, a[0], a[1], .8, t, 120)); }
  kalenderS(ctx, 800, 480, .85, inv(ls(3) - .1, T3.ng - .15, t) * (t < T3.ng - .1 ? 1 : 0), 'SEMINGGU', t, { n: 7 }); if (t > T3.ng && t < T3.sa) { const a = G3.project([K0[0] + .2, 1.2, -.3]); sfxS(ctx, 'NGIUUUNG', 560, 520, 110, win(t, T3.ng, T3.sa), '#ffffff', -.06); }
  tag(ctx, 'SATU...', win(t, T3.sa - .05, T3.du - .05), '#ffffff', 540, 290, 140); tag(ctx, 'DUA...', win(t, T3.du - .05, T3.te), '#ffffff', 540, 290, 140, .04); tag(ctx, 'SEROMBONGAN!', win(t, T3.se - .1, ls(4) + .1), '#ff8a6a', 540, 290, 118, .03);
});

// ===== 4 Budi bentol 12. "Asapnya palsu, nih! Fogging lagi!" =====
const T4 = { be: wt(4, 'bentol'), du: wt(4, '12'), as: wt(4, 'asapnya'), pa: wt(4, 'palsu'), fo: wt(4, 'fogging') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(4), bdk(0, -.2, 2.0, -.25, .03), bdk(0, -.2, 1.55, -.02, .02), { hentak: [T4.du] }], [T4.as - .08, bdk(0, -.2, 2.6, .35, .02), bdk(0, -.2, 2.0, .05, .02), { hentak: [T4.pa, T4.fo] }]], ls(5)), n = lerp(2, 12, inv(ls(4), T4.du + .2, t)); let B;
  draw3d(ctx, cam, () => { RF(t); const f = t < T4.as - .08 ? { eyes: 'half', mouth: 'wobble', browAng: .3 } : bicara({ eyes: 'wide', browAng: -.6, look: [.2, 0] }, t, T4.as - .05, ls(5)); B = orang({ x: 0, z: -.2, yaw: 0, t, tt: t, hop: [T4.fo], hopH: .06, kaget: false, keep: 1, face: f, arms: t < T4.as ? { L: lok(.2, .66 + .03 * Math.sin(t * 22), .2, [1, -.3, 0]), R: lok(.28, .98 + .03 * Math.sin(t * 22 + 1), .2, [1, -.5, 0]) } : { R: lok(.32, t > T4.fo - .1 ? 1.3 : .98, .2, [1, -.4, 0]), L: lok(.2, .62, .1, [1.1, -.2, 0]) } }); if (t > T4.fo - .1) jari3(B.hand.R, [0, 1, .1], .1); }); bentolMuka(ctx, B.head, n);
  tag(ctx, 'BENTOL 12', win(t, T4.be, T4.as), '#ff6a5a', 540, 290, 140); tag(ctx, 'ASAPNYA PALSU!', win(t, T4.pa - .3, T4.fo - .05), '#ffffff', 540, 290, 108); tag(ctx, 'FOGGING LAGI!', win(t, T4.fo, ls(5) + .1), '#ffd23a', 540, 290, 116, .04);
});

// ===== 5 Asap lagi, sepi lagi. Seminggu kemudian, rombongan baru datang lagi. =====
const T5 = { se: wt(5, 'sepi'), mi: wt(5, 'seminggu'), ro: wt(5, 'rombongan'), ba: wt(5, 'baru'), da: wt(5, 'datang') };
SH(ls(5), T5.se - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(5), lht(.7, 1.15, -1.4, 5.6, -.35, .06), lht(.8, 1.15, -1.4, 4.9, -.2, .05)]], T5.se);
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, rumah: 1 }); });
  scr(ctx, c => { const a = G3.project([1.15, .95, -1.2]); for (let i = 0; i < 34; i++) { const r = rng(i + 3), q = (t * .7 + r()) % 1, an = r() * TAU, d = 90 + q * 520; uap(c, a[0] + Math.cos(an) * d * 1.1, a[1] + Math.sin(an) * d * .55 - q * 160, 130 + q * 210, .85 * Math.sin(q * Math.PI) * inv(ls(5) - .4, ls(5) + .1, t), '236,240,248'); } });
  tag(ctx, 'ASAP LAGI', win(t, ls(5), T5.se), '#ffffff', 540, 290, 134);
});
SH(T5.se - .08, ls(6), {}, (ctx, lt, t) => {
  const kl = t > T5.mi - .1, rb = t > T5.ro - .12, cam = potong(t, [[T5.se - .08, lht(.0, .5, .1, 2.6, .4, .3), lht(.0, .5, .1, 2.3, .2, .26)], [T5.mi - .1, bdk(.24, -.25, 3.4, -.25, .04), bdk(.22, -.25, 3.1, -.1, .04)], [T5.ro - .12, lht(0, 1.24, -.6, 3.2, .0, -.1), lht(0, 1.24, -.4, 2.5, .0, -.04), { goyang: deret(T5.ro, 6, .25), amp: .006, hentak: [T5.da] }]], ls(6));
  draw3d(ctx, cam, () => { RF(t); if (kl && !rb) orang({ x: -.05, z: -.25, yaw: 0, t, face: EM(t, [[T5.mi - .2, 'lega'], [T5.mi + .8, 'curiga', { look: [.5, -.5] }]], 5), arms: { L: lok(.2, .62, .1, [1.1, -.2, 0]), R: lok(.2, .62, .1, [1.1, -.2, 0]) } }); if (rb) orang({ x: 0, z: -.75, yaw: 0, t, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [0, -.6] }, arms: { L: lok(.28, 1.2, .12, [1, -.2, 0]), R: lok(.28, 1.2, .12, [1, -.2, 0]) } }); });
  if (!kl) { bangkai(ctx, LANTAI_NY); scr(ctx, c => { c.fillStyle = 'rgba(240,244,250,.18)'; c.fillRect(0, 0, W, H); }); }
  if (rb) { const q = inv(T5.ro - .12, ls(6), t), F = []; for (let i = 0; i < 15; i++) { const row = i === 0 ? 0 : Math.ceil((Math.sqrt(8 * i + 1) - 1) / 2), first = row * (row + 1) / 2, col = i - first, x = (col - row / 2) * .34, zz = -.7 - row * .22 + q * 1.7, y = 1.5 + row * .1 + Math.sin(t * 6 + i) * .02; F.push([x, y, zz, i]); } F.sort((a, b) => a[2] - b[2]); for (const [x, y, z, i] of F) nyamuk3(ctx, [x, y, z], { t, s: .72, flip: x > .02 ? -1 : 1, face: { eyes: 'half', mouth: 'smirk', browAng: -.5 } }); }
  if (kl && !rb) kalenderS(ctx, 840, 640, .85, inv(T5.mi - .12, T5.ro - .15, t), 'SEMINGGU', t, { n: 7 });
  tag(ctx, 'SEPI LAGI', win(t, T5.se - .05, T5.mi - .05), '#9fe0ff', 540, 290, 134); tag(ctx, 'ROMBONGAN BARU!', win(t, T5.ro - .05, ls(6) + .1), '#ff8a6a', 540, 290, 98, .03);
});

// ===== 6 Rani curiga. Kok selalu pas seminggu? =====
const T6 = { cu: wt(6, 'curiga'), ko: wt(6, 'kok'), se: wt(6, 'seminggu') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(6), bdk(0, -.2, 2.2, .3, .02), bdk(0, -.2, 1.6, .05, .02), { hentak: [T6.cu] }], [T6.ko - .06, lht(1.75, 1.5, -1.25, 3.4, -.3, .02), lht(1.75, 1.46, -1.25, 2.6, -.05, .02), { hentak: [T6.se] }]], ls(7)), b = t > T6.ko - .06;
  draw3d(ctx, cam, () => { RF(t, { colok: false }); if (!b) orang({ P: RANI3, x: 0, z: -.2, yaw: 0, t, face: EM(t, [[ls(6) - .4, 'netral', { look: [.3, -.4] }], [T6.cu - .05, 'curiga', { look: [.5, -.2] }]], 6), headTilt: .1 * inv(T6.cu, T6.cu + .3, t), arms: { R: lok(.12, .9, .3, [1, -.7, 0]), L: lok(.1, .7, .22, [1.1, -.3, 0]) } });
    else kartu3('fg:kal', M4.T(1.75, 1.46, -1.26), 1.0, .87, 1150, 1000, (c, w, h) => { rrect(c, 12, 12, w - 24, h - 24, 40); fillStroke(c, '#fffdf6', 16); rrect(c, 12, 12, w - 24, 150, 40); fillStroke(c, '#e5392f', 16); text(c, 'NYAMUK DATANG', w / 2, 92, 82, '#fff', INK, 0); for (let i = 0; i < 21; i++) { const x = 130 + (i % 7) * 148, y = 300 + Math.floor(i / 7) * 220; text(c, String(i + 1), x, y, 92, INK, INK, 0); } [6, 13, 20].forEach((d, k) => { const p = inv(T6.ko + k * .22, T6.ko + k * .22 + .2, t); if (p <= 0) return; const x = 130 + (d % 7) * 148, y = 300 + Math.floor(d / 7) * 220 - 8; c.beginPath(); c.arc(x, y, 86, -1.4, -1.4 + TAU * p); c.lineWidth = 17; c.strokeStyle = '#ff3b2a'; c.stroke(); }); }); });
  tag(ctx, 'CURIGA...', win(t, T6.cu - .1, T6.ko - .02), '#ffb46a', 540, 290, 134); tag(ctx, 'SELALU SEMINGGU?', win(t, T6.se - .25, ls(7) + .1), '#ffd23a', 540, 290, 96, .04);
});

// ===== 7 Dia nyenter bak mandi. Airnya gerak-gerak sendiri. =====
const T7 = { ny: wt(7, 'nyenter'), ba: wt(7, 'bak'), ai: wt(7, 'airnya'), ge: wt(7, 'gerakgerak') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > T7.ai - .08, cam = potong(t, [[ls(7), lht(-.1, .92, -.6, 3.9, -.35, .1), lht(-.08, .92, -.6, 3.5, -.1, .14)], [T7.ai - .08, lht(MD3.bak.x, .58, MD3.bak.z, 1.7, -.1, 1.05), lht(MD3.bak.x, .58, MD3.bak.z, 1.1, .1, .85), { hentak: [T7.ge] }]], ls(8)); let Rn;
  draw3d(ctx, cam, () => { mandi3d(t, { gelap: 1, riak: b ? 1 : 0 }); if (!b) { Rn = orang({ P: RANI3, x: -.48, z: -.35, yaw: .75, t, face: EM(t, [[ls(7), 'curiga', { look: [.6, .4] }]], 7), arms: { R: ke([-.06, .92, -.3], [.6, -.6, 0], 2.3), L: lok(.2, .62, .1, [1.1, -.2, 0]) } }); const h = [-.06, .92, -.3]; batang3(M4.I(), V3.add(h, [-.09, .03, .02]), V3.add(h, [.1, -.04, -.05]), .035, '#ffd23a', .008); batang3(M4.I(), V3.add(h, [.09, -.035, -.045]), V3.add(h, [.14, -.05, -.07]), .055, '#39415f', .008); } });
  const a = b ? [540 + 30 * Math.sin(t * 3), 900, 560] : (() => { const q = G3.project([MD3.bak.x, .62, MD3.bak.z]), z = easeOut(inv(T7.ny - .1, T7.ba, t)); return [lerp(250, q[0], z), lerp(600, q[1], z), 430]; })(); sorot(ctx, a[0], a[1], a[2], b ? .8 : .72);
  if (b) { const g = Math.sin(t * 26) * 10; sfxS(ctx, 'BLUP', 760 + g, 640, 90, win(t, T7.ge, ls(8)), '#e8fbff', .1); }
  tag(ctx, 'NYENTER BAK', win(t, T7.ny, T7.ai - .05), '#ffd23a', 540, 290, 122); tag(ctx, 'GERAK SENDIRI?!', win(t, T7.ge - .1, ls(8) + .1), '#ffffff', 540, 290, 106, .04);
});

// ===== 8 Isinya ratusan jentik, lagi joget juga. =====
const T8 = { is: wt(8, 'isinya'), ra: wt(8, 'ratusan'), je: wt(8, 'jentik'), jo: wt(8, 'joget') };
const kawanJentik = (t, n, o = {}) => { for (let i = 0; i < n; i++) { const r = rng(i + 21), depan = i < 3, x = depan ? [-.42, .42, 0][i] : -.88 + r() * 1.76, z = depan ? [.0, .02, .22][i] : -.45 + r() * .2, y = depan ? [.32, .34, .18][i] : -.35 + r() * .75, b = Math.abs(Math.sin(t * 6 + i * .5)) * .05 * (o.joget == null ? 1 : o.joget); jentik3(M4.chain(M4.T(x, y + b, z), M4.RZ(.16 * Math.sin(t * 6 + i)), M4.S(depan ? 1 : .55)), { t, id: i, s: depan ? 1 : .55, f: depan ? (o.f || { eyes: 'happy', mouth: 'grin' }) : { eyes: 'happy', mouth: 'smile' }, kc: o.kc && depan, joget: o.joget }); } };
SH(ls(8), ls(9), { tr: 'portal', zoomOut: { x: 540, y: 900 } }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(8), lht(0, .45, 0, 3.8, -.2, .0), lht(0, .45, 0, 3.0, .05, .02)], [T8.jo - .35, lht(-.1, .2, 0, 2.1, .35, .0), lht(.05, .16, 0, 1.8, -.1, .04), { hentak: [T8.jo], goyang: deret(T8.jo, 3, .3), amp: .008 }]], ls(9));
  draw3d(ctx, cam, () => { irisan3(t); kawanJentik(t, 17); });
  scr(ctx, c => { c.globalCompositeOperation = 'lighter'; const h = [[300, 200, '255,90,160'], [800, 300, '90,200,255']]; h.forEach(([x, y, col], i) => { const q = .5 + .5 * Math.sin(t * 3 + i * Math.PI), g = c.createRadialGradient(x, y, 0, x, y, 700); g.addColorStop(0, `rgba(${col},${.22 * q})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }); c.globalCompositeOperation = 'source-over'; nadaLagu(c, 200, 620, 1.3, t, 3); nadaLagu(c, 900, 560, 1.1, t + .4, 3); });
  tag(ctx, 'RATUSAN JENTIK', win(t, T8.ra - .1, T8.jo - .3), '#ffd23a', 540, 290, 106); tag(ctx, 'JOGET JUGA!', win(t, T8.jo - .1, ls(9) + .1), '#ff9ad0', 540, 290, 126, .04);
});

// ===== 9 Jadi begini. Asapnya cuma kena nyamuk yang lagi terbang. Jentiknya di dalam air, aman. =====
const T9 = { as: wt(9, 'asapnya'), ke: wt(9, 'kena'), te: wt(9, 'terbang'), je: wt(9, 'jentiknya'), ai: wt(9, 'air'), am: wt(9, 'aman') };
SH(ls(9), ls(10), {}, (ctx, lt, t) => {
  const cam = potong(t, [[ls(9), lht(0, .85, 0, 4.0, .15, .0), lht(0, .95, 0, 3.7, .0, .0)], [T9.as - .06, lht(0, 1.62, -.2, 3.2, -.25, .0), lht(0, 1.42, -.2, 3.0, .05, .02), { hentak: [T9.ke] }], [T9.je - .08, lht(0, 1.1, 0, 3.0, .1, .0), lht(0, .24, 0, 2.6, .0, .02), { e: q => easeInOut(clamp(q * 1.7)), hentak: [T9.am] }]], ls(10));
  draw3d(ctx, cam, () => { irisan3(t); kawanJentik(t, 11, { kc: t > T9.je - .1, joget: .35, f: t > T9.je - .1 ? { eyes: 'normal', mouth: 'smirk' } : { eyes: 'happy', mouth: 'smile' } }); });
  const as = inv(T9.as - .15, T9.ke, t); if (as > 0) scr(ctx, c => { const y0 = G3.project([0, 1.08, -.3])[1]; c.save(); c.beginPath(); c.rect(0, -50, W, Math.max(0, y0 + 50)); c.clip(); for (let i = 0; i < 24; i++) { const r = rng(i + 8), q = (t * .5 + r()) % 1; uap(c, lerp(-150, 1230, q), y0 - 60 - r() * 850, 170 + r() * 140, .8 * as * Math.sin(q * Math.PI), '248,250,255'); } c.restore(); });
  for (let i = 0; i < 7; i++) { const r = rng(i + 61), x = -.42 + (i % 3) * .4 + r() * .1, y = 1.42 + i * .13 + r() * .05, m = T9.ke + r() * .9, d = Math.max(0, t - m), yy = y - d * d * 3.2; if (yy < 1.09) { if (d < 3) nyamuk3(ctx, [x, 1.08 + .012 * Math.sin(t * 3 + i), -.25], { t: 0, s: .62, rot: Math.PI }); } else nyamuk3(ctx, d > 0 ? [x, yy, -.25] : orbit3([x, y, -.25], t, .08, 2.4, i), { t, s: .72, rot: d * 9, face: d > 0 ? { eyes: 'x', mouth: 'wobble' } : { eyes: 'normal', mouth: 'smile' } }); }
  tag(ctx, 'KENA ASAP: TUMBANG', win(t, T9.ke - .05, T9.je - .05), '#ff8a6a', 540, 290, 90); tag(ctx, 'DI AIR: AMAN', win(t, T9.ai - .1, ls(10) + .1), '#ffd23a', 540, 290, 122, .04);
});

// ===== 10 Seminggu aja, jentik itu udah tumbuh sayap, terus terbang nyari kamu. =====
const TA = { se: wt(10, 'seminggu'), je: wt(10, 'jentik'), tu: wt(10, 'tumbuh'), sa: wt(10, 'sayap'), te: wt(10, 'terbang'), ny: wt(10, 'nyari'), ka: wt(10, 'kamu') };
SH(ls(10), ls(11), { tr: 'match', zoomOut: { x: 540, y: 900 } }, (ctx, lt, t) => {
  const c1 = TA.je + .1, c2 = TA.sa - .1, cam = potong(t, [[ls(10), lht(0, .56, .1, 2.3, -.4, .0), lht(0, 1.0, .1, 2.0, .1, .02), { hentak: [c1, c2] }], [TA.te - .08, lht(0, 1.3, 0, 3.0, .25, .02), lht(0, 1.45, 0, 2.4, .0, .02), { hentak: [TA.ka] }]], ls(11)), fl = t > TA.te - .08;
  draw3d(ctx, cam, () => { irisan3(t); if (t < c1) { const z = 1 - .3 * inv(c1 - .15, c1, t); jentik3(M4.chain(M4.T(0, .5, .1), M4.S(1.25 * z)), { t, id: 0, s: 1.25 * z, f: { eyes: 'happy', mouth: 'smile' } }); } else if (t < c2) { const z = backOut(inv(c1, c1 + .22, t)); kepompong3(M4.chain(M4.T(0, .78 + .015 * Math.sin(t * 4), .1), M4.RZ(.05 * Math.sin(t * 9)), M4.S(1.35 * z)), { t }); } else if (!fl) G3.add({ mesh: SPH(), M: M4.chain(M4.T(0, 1.02, .05), M4.S(.2, .03, .08)), col: FG3.kepompong, line: .006 }); if (!fl) kawanJentik(t, 0); });
  if (t >= c2 && !fl) nyamuk3(ctx, [0, 1.18 + .1 * inv(c2, TA.te, t), .1], { t, s: 1.15 * backOut(inv(c2, c2 + .25, t)), face: { eyes: 'half', mouth: 'smirk', browAng: -.4 } }); if (fl) { const q = inv(TA.te - .08, ls(11), t); for (let i = 0; i < 9; i++) { const r = rng(i + 90), a = i ? .1 + r() * .55 : 0, k = clamp((q + .32 - a * .5) * 1.4), p = V3.lerp([-.7 + r() * 1.4, 1.1, -.4], i ? [(r() - .5) * 2.4, 1.3 + r() * .8, 1.6] : [0, 1.5, 1.28], easeIn(k)); if (k > 0) nyamuk3(ctx, p, { t, s: .8, flip: p[0] > 0 ? -1 : 1, face: { eyes: 'half', mouth: 'grin', browAng: -.5 } }); } }
  const hr = Math.min(7, 1 + Math.floor(6.99 * inv(ls(10), TA.sa, t))); if (t < c2) hitungan(ctx, 'HARI ' + hr, inv(ls(10) - .05, ls(10) + .15, t), '#ffd23a', 0, { s: .9 }); tag(ctx, 'NYARI KAMU!', win(t, TA.ny - .1, ls(11) + .1), '#ff5a4a', 540, 290, 126, .04);
  if (t > c2 && !fl) { const a = G3.project([0, 1.2, .1]); tag(ctx, 'TUMBUH SAYAP', win(t, c2, TA.te), '#ffffff', 540, 290, 110, .03); }
});

// ===== 11 Kayak ngepel lantai, tapi kerannya masih bocor. =====
const TB = { ng: wt(11, 'ngepel'), ta: wt(11, 'tapi'), ke: wt(11, 'kerannya'), bo: wt(11, 'bocor') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const s = Math.sin((t - ls(11)) * 8), b = t > TB.ta - .06, cam = potong(t, [[ls(11), lht(-.1, .8, -.2, 3.2, .3, .1), lht(-.1, .84, -.2, 2.8, .1, .08)], [TB.ta - .06, lht(-.93, .62, -1.0, 1.75, -.2, .06), lht(-.14, .8, -.5, 3.7, -.1, .12), { e: q => easeInOut(clamp(q * 1.5 - .35)), hentak: [TB.bo] }]], ls(12));
  draw3d(ctx, cam, () => { const M = mandi3d(t, { air: 1 }); const kr = [-.98, .78, -1.0]; batang3(M4.I(), [kr[0], kr[1], -1.28], [kr[0], kr[1], -1.0], .026, '#c8d2e0', .008); batang3(M4.I(), kr, V3.add(kr, [0, -.09, .02]), .024, '#c8d2e0', .008); G3.add({ mesh: G3.mesh.rbox(.13, .028, .03, .012), M: M4.T(kr[0], kr[1] + .06, -1.12), col: '#e5392f', line: .006 }); airTurun3(V3.add(kr, [0, -.1, .02]), .01, t, 1, .02); const g = .6 + .25 * inv(ls(11), ls(12), t); G3.add({ mesh: SPH(), M: M4.chain(M4.T(-.75, .004, -.45), M4.S(g, .012, g * .62)), col: '#8fdcff', line: .006, rim: 1, cast: false }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(-.15, .004, .05), M4.S(g * .7, .011, g * .4)), col: '#8fdcff', line: .006, rim: 1, cast: false }); const x = -.1; pel3([x + .1 + .08 * s, .98, .02], [x + .28 * s, .02, .3], {}); orang({ x: x - .05, z: -.2, yaw: b ? -.3 : .1, t, headYaw: b ? -.5 : 0, face: EM(t, [[ls(11), 'ngeden', { look: [0, .8] }], [TB.ta + .1, 'kaget', { look: [-.8, .2] }]], 11), arms: { R: ke([x + .06 + .1 * s, .72, .1], [.9, -.6, 0], 2.3), L: ke([x + .09 + .09 * s, .86, .06], [.9, -.6, 0], 2.3) } }); });
  tag(ctx, 'KAYAK NGEPEL', win(t, TB.ng - .1, TB.ta), '#ffffff', 540, 290, 122); tag(ctx, 'KERANNYA BOCOR', win(t, TB.ke, ls(12) + .1), '#9fe0ff', 540, 290, 94, .04);
});

// ===== 12 Akhirnya baknya dikuras, disikat, ditutup. Seminggu, sepi. Dua minggu, tetap sepi. =====
const TC = { ku: wt(12, 'dikuras'), si: wt(12, 'disikat'), tu: wt(12, 'ditutup'), se: wt(12, 'seminggu'), sp: wt(12, 'sepi'), du: wt(12, 'dua'), te: wt(12, 'tetap') };
SH(ls(12), TC.se - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const B = MD3.bak, q = easeInOut(inv(ls(12), TC.si - .1, t)), s = Math.sin(t * 20), cam = potong(t, [[ls(12), lht(-.1, .84, -.5, 4.1, -.3, .42), lht(-.04, .82, -.5, 3.6, -.1, .36)], [TC.si - .08, lht(B.x - .05, .62, B.z, 1.9, .3, .75), lht(B.x, .6, B.z, 1.6, .05, .7)], [TC.tu - .1, lht(.0, .84, -.5, 4.1, -.25, .2), lht(.04, .84, -.5, 3.6, .0, .2), { hentak: [TC.tu + .32], goyang: [TC.tu + .32], amp: .012 }]], TC.se);
  draw3d(ctx, cam, () => { const tt = inv(TC.tu - .05, TC.tu + .32, t); mandi3d(t, { air: t < TC.si - .08 ? 1 - q : 0, tutup: t > TC.tu - .1 ? Math.max(.01, tt) : 0 }); if (t < TC.si - .08) { const a = Math.sin((t - ls(12)) * 6), E = [-.3 + .2 * a, .78 + .12 * a, -.35]; ember3(E[0], E[1] - .15, E[2], { s: .75, isi: .8, gantung: 1, col: '#ff9a3c' }); orang({ x: -.5, z: -.45, yaw: .8, t, pitch: .12 + .08 * a, face: EXPR.ngeden, arms: { R: ke([E[0] + .1, E[1], E[2] + .1], [.6, -.5, 0], 2.4), L: ke([E[0] - .1, E[1], E[2] + .12], [.6, -.5, 0], 2.4) } }); } else if (t < TC.tu - .1) { const p = [B.x + .22 * s, .34, B.z - .1 + .12 * Math.sin(t * 7)]; G3.add({ mesh: G3.mesh.rbox(.22, .06, .11, .02), M: M4.T(p[0], p[1], p[2]), col: '#ffd23a', line: .009 }); G3.add({ mesh: G3.mesh.rbox(.2, .05, .09, .01), M: M4.T(p[0], p[1] - .05, p[2]), col: '#ffffff', line: .006 }); batang3(M4.I(), [p[0], p[1] + .03, p[2]], [B.x - .1 + .1 * s, 1.0, B.z + .45], .034, INK, 0); G3.add({ mesh: SPH(), M: M4.chain(M4.T(p[0], p[1] + .05, p[2]), M4.S(.055)), col: INK }); for (let i = 0; i < 12; i++) { const r = rng(i), z = .03 + r() * .04; G3.add({ mesh: SPH(), M: M4.chain(M4.T(B.x + (r() - .5) * .8, .14 + r() * .1, B.z + (r() - .5) * .4), M4.S(z)), col: '#ffffff', alpha: .8, line: .003, rim: 1, recv: false }); } } else orang({ x: -.42, z: -.28, yaw: .55, t, face: EM(t, [[TC.tu - .2, 'ngeden', { look: [.6, .5] }], [TC.tu + .4, 'bangga']], 12), arms: { R: ke([.0, lerp(1.1, .82, tt), -.45], [.6, -.5, 0], 2.4), L: lok(.2, .62, .1, [1.1, -.2, 0]) } }); });
  if (t > TC.tu + .3) { const a = G3.project([B.x, .8, B.z + .4]); scr(ctx, c => bintangPukul(c, a[0], a[1], inv(TC.tu + .3, TC.tu + .7, t), 120, 10, '#ffffff')); }
  tag(ctx, 'DIKURAS', win(t, TC.ku - .1, TC.si - .05), '#ffffff', 540, 290, 140); tag(ctx, 'DISIKAT', win(t, TC.si - .05, TC.tu - .07), '#ffd23a', 540, 290, 140, .04); tag(ctx, 'DITUTUP!', win(t, TC.tu, TC.se), '#7cf0a0', 540, 290, 146);
});
SH(TC.se - .1, ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[TC.se - .1, bdk(.24, -.2, 3.4, -.35, .04), bdk(.23, -.2, 3.1, -.2, .03)], [TC.du - .08, bdk(.2, -.2, 2.6, .35, .02), bdk(.18, -.2, 2.3, .2, .02), { hentak: [TC.te] }]], ls(13));
  draw3d(ctx, cam, () => { RF(t); orang({ x: 0, z: -.2, yaw: 0, t, face: EM(t, [[TC.se - .2, 'curiga', { look: [.5 * Math.sin(t * 3), -.4] }], [TC.sp + .1, 'lega'], [TC.te, 'bangga']], 13), arms: t < TC.te ? { L: lok(.2, .62, .1, [1.1, -.2, 0]), R: lok(.3, 1.1, .12, [1, -.4, 0]) } : { L: lok(.38, 1.22, .1, [1, -.2, 0]), R: lok(.38, 1.22, .1, [1, -.2, 0]) } }); });
  kalenderS(ctx, 850, 600, .78, t < TC.du - .08 ? inv(TC.se - .15, TC.du - .1, t) : inv(TC.du - .1, ls(13) - .1, t), t < TC.du - .08 ? '1 MINGGU' : '2 MINGGU', t, { n: t < TC.du - .08 ? 7 : 14, col: '#2cb35e' });
  tag(ctx, 'SEPI', win(t, TC.sp - .1, TC.du - .05), '#7cf0a0', 540, 290, 170); tag(ctx, 'TETAP SEPI', win(t, TC.te - .05, ls(13) + .1), '#7cf0a0', 540, 290, 136, .04);
});

// ===== 13 Tapi di belakang rumah, ada satu ember yang kelupaan. Jadi, -> loop =====
const TD = { be: wt(13, 'belakang'), ad: wt(13, 'ada'), em: wt(13, 'ember'), ke: wt(13, 'kelupaan'), jd: wt(13, 'jadi') };
SH(ls(13), TD.jd - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const E = [.05, 0, .1], cam = potong(t, [[ls(13), lht(-.2, .9, -.6, 4.6, -.5, .12), lht(.0, .45, .0, 2.8, -.2, .14), { e: easeInOut }], [TD.em - .1, lht(E[0], .32, E[2], 1.35, .35, .5), lht(E[0], .33, E[2], .95, .1, .95), { hentak: [TD.ke + .05] }]], TD.jd);
  draw3d(ctx, cam, () => { kebun3d(t, { bunga: 1, rumah: -1 }); ember3(E[0], 0, E[2], { s: 1.25, isi: .85, col: '#ff9a3c', air: '#6fb8d8' }); if (t > TD.em - .1) for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * .4, d = .06 + (i % 3) * .05; G3.add({ mesh: SPH(), M: M4.chain(M4.T(E[0] + Math.cos(a) * d, .31, E[2] + Math.sin(a) * d), M4.RY(-a + Math.sin(t * 12 + i) * .5), M4.S(.035, .008, .01)), col: FG3.jentikDk, recv: false, line: .003 }); } });
  if (t > TD.ke) for (let i = 0; i < 3; i++) nyamuk3(ctx, orbit3([E[0] + (i - 1) * .2, .55 + i * .08, E[2]], t, .1, 3, i * 2), { t, s: .3 * easeOut(inv(TD.ke, TD.ke + .3, t)) });
  tag(ctx, 'BELAKANG RUMAH', win(t, TD.be - .1, TD.ad + .1), '#ffffff', 540, 290, 96); tag(ctx, 'KELUPAAN!', win(t, TD.ke - .1, TD.jd + .05), '#ff6a5a', 540, 290, 140, .04);
});
SH(TD.jd - .06, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

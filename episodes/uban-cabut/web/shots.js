// ---------- Mitos Rumahan: "Uban dicabut satu, tumbuh dua?" (VERSI 3D, ~62,4 dtk, tanpa CTA) ----------
// Bentuk cerita ke-60 "bisnis uban": 100 perak sehelai -> Budi malah pengin tumbuh dobel -> 3 bulan kemudian tiap bekas cabutan tumbuh satu, tapi totalnya nambah.
// Jawaban: satu akar satu rambut; yang nambah itu tetangganya yang memang nunggu giliran. Analogi: daun menguning. Loop: semirnya luntur, Budi kerja lagi.
const IX = 0, IZ = .06, BZ = -.44;
const rumahU = (t, o = {}) => ruang3d(t, Object.assign({ hujan: 0, karpetX: 0 }, o));
const HITAM = '#3a2a30';
// Ibu duduk di karpet, Budi berdiri di dingklik di belakangnya. o: { t, tt, fI, fB, uban, tumbuh, tanpa, angkat (0..1 tinggi pinset), tg (tangan Ibu), bP, helai }
function cabutScene(o) {
  dingklik3(IX, BZ, .2); const I = orang({ P: IBUR3, x: IX + (o.ix || 0), z: IZ, sit: .14, yaw: o.iyaw || 0, t: o.t, tt: o.tt, face: o.fI, headPitch: o.ihp || 0, headTilt: o.tilt || 0, arms: o.armsI || { L: lok(.24, .74, .34, [.9, -.5, 0]), R: lok(.24, .74, .34, [.9, -.5, 0]) } }); rambutIbu3(I.HM, { uban: o.uban, tumbuh: o.tumbuh, tanpa: o.tanpa, col: o.col });
  const d = arahU(0), P0 = M4.pt(I.HM, V3.mul(d, UB.hr * 1.05)), an = o.angkat || 0, tip = [P0[0] + .04 + (o.geser || 0) + .2 * an, P0[1] + .085 + .2 * an, P0[2]]; let B = null;
  if (o.bP !== false) { const hd = [tip[0] + .13, tip[1] + .05, tip[2] - .03]; B = orang({ x: IX + (o.bx || 0), y: .2, z: BZ, yaw: 0, t: o.t, tt: o.tt, face: o.fB, headPitch: o.bhp == null ? .12 : o.bhp, headTilt: .05, arms: { R: o.armBL || ke(hd, [.9, -.3, .3], 2.6), L: o.armBR || ke(M4.pt(I.HM, [-UB.hr * .98, UB.hr * .5, 0]), [.9, -.4, .2], 2.6) } }); if (!o.armBL) { pinset3(B.hand.R, tip); if (an < .04) helaiU(M4.chain(M4.T(P0), m4Tegak(V3.sub(tip, P0))), 'tarik', UB.putih, V3.len(V3.sub(tip, P0)) / .11, 1); else helaiU(M4.chain(M4.T(tip), M4.RZ(Math.PI + .3 + Math.sin(o.t * 9) * .15)), 'lepas', UB.putih, 1.1); } } return { I, B, tip };
}
// naik-turun pinset: pops = waktu helai tercabut
const angkatP = (lt, pops) => { let a = 0; for (const p of pops) if (lt >= p && lt < p + .75) a = easeOut(inv(p, p + .16, lt)) * (1 - easeInOut(inv(p + .42, p + .74, lt))); return a; };
const tegangP = (lt, pops) => { const n = pops.find(p => lt < p); return n == null ? 0 : clamp(1 - (n - lt) / .5); };

// ===== 0 HOOK: Budi nyabut uban Ibu, upahnya 100 perak sehelai. =====
const T0 = { ny: wt(0, 'nyabut'), ub: wt(0, 'uban'), up: wt(0, 'upahnya'), se: wt(0, '100'), pe: wt(0, 'perak'), sh: wt(0, 'sehelai') };
const POP0 = [T0.ub + .02, T0.pe + .12];
function hookScene(ctx, lt) {
  const te = lt + 80, an = angkatP(lt, POP0), tg = lt < 0 ? .4 + .6 * inv(-.6, 0, lt) : tegangP(lt, POP0), kena = POP0.some(p => lt >= p - .05 && lt < p + .3), kn = easeOut(inv(T0.up - .1, T0.up + .3, lt));
  const cam = goyang(kam(lt, [[-3, [0, 1.4, 3.1, 0, .9, -.1, 40]], [-.4, [0, 1.42, 2.8, 0, .86, -.1, 40], ease], [0, [.03, 1.42, 2.4, .03, .83, -.1, 40], ease], [T0.up, [.03, 1.4, 2.5, .03, .84, -.1, 40], ease], [ls(1), [.03, 1.4, 2.75, .03, .86, -.1, 40], ease]]), lt, POP0, .014);
  const fI = EM(lt, [[-3, 'cemas', { look: [0, -.8] }], [-.5, 'meringis'], [POP0[0] + .5, 'cemas', { look: [.6, 0] }]], 1), fI2 = kena ? { eyes: 'flinch', mouth: 'teeth' } : fI, fB = EM(lt, [[-3, 'netral', { look: [0, .8] }], [-.6, 'ngeden', { look: [.1, .9] }], [POP0[0], 'bangga'], [POP0[0] + .6, 'licik', { look: [.1, .9] }]], 2);
  let KP = null; draw3d(ctx, cam, () => { rumahU(te); const S = cabutScene({ t: te, tt: lt, fI: fI2, fB, uban: 15, angkat: an, geser: .012 * Math.sin(lt * 44) * tg * (an > 0 ? 0 : 1), tilt: .06 * tg * (an > 0 ? 0 : 1), armsI: { L: kn > 0 ? camp(lok(.24, .74, .34, [.9, -.5, 0]), lok(.36, 1.0 + .015 * Math.sin(te * 8), .34, [.9, -.6, 0]), kn) : lok(.24, .74, .34, [.9, -.5, 0]), R: lok(.24, .74, .34, [.9, -.5, 0]) } }); if (kn > .3) { KP = V3.add(S.I.hand.L, [.0, .085, .03]); koin3(KP, .062, Math.sin(te * 3) * .5); } });
  if (KP) { const a = G3.project(KP); scr(ctx, c => glint(c, a[0] + 26, a[1] - 26, 80, lt, T0.se, .6)); }
  const a = G3.project([.06, 1.36, .1]); sfxS(ctx, 'CTAK!', 860, a[1] + 130, 100, Math.max(win(lt, POP0[0], POP0[0] + .5), win(lt, POP0[1], POP0[1] + .5)), '#fff', .12);
  tag(ctx, 'JASA CABUT UBAN', win(lt, T0.ny - .15, T0.up - .05), '#ffffff', 540, 290, 98); tag(ctx, '100 PERAK / HELAI', win(lt, T0.up, ls(1) + .2), '#ffd23a', 540, 290, 96, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Rani langsung teriak: "Jangan! Cabut satu, nanti tumbuhnya dua!" =====
const T1 = { ja: wt(1, 'jangan'), ca: wt(1, 'cabut'), sa: wt(1, 'satu'), tu: wt(1, 'tumbuhnya'), du: wt(1, 'dua') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const j = easeOut(inv(ls(1) - .1, T1.ja, t)), cam = goyang(kam(t, [[ls(1), [.32, 1.4, 3.5, .3, .92, -.1, 40]], [T1.ca, [.34, 1.4, 3.3, .32, .9, -.1, 40], ease], [ls(2), [.35, 1.4, 3.15, .34, .89, -.1, 40], ease]]), t, [T1.ja], .03), fR = bicara(EM(t, [[ls(1), 'kaget', { look: [-.7, .1] }], [T1.ca, 'cemas', { look: [-.7, .1] }]], 3), t, T1.ja - .05, ls(2)), fB = EM(t, [[ls(1), 'kaget', { look: [.8, .2] }], [T1.du, 'takjub', { look: [.7, 0] }]], 4), fI = EM(t, [[ls(1), 'kaget', { look: [.8, -.2] }], [T1.tu, 'cemas', { look: [.7, -.4] }]], 5);
  draw3d(ctx, cam, () => { rumahU(t, { karpetX: .1 }); cabutScene({ t, fI, fB, uban: 15, angkat: .5, bhp: 0 }); const R = orang({ P: RANI3, x: lerp(1.5, .74, j), z: .0, yaw: -.4, t, walk: j < 1 ? { dist: j * .8, amp: 1 } : null, face: fR, headYaw: -.12, arms: { L: lok(.24, 1.02 + .02 * Math.sin(t * 11), .4, [.9, -.6, 0]), R: lok(.22, 1.0 + .02 * Math.cos(t * 11), .3, [.9, -.6, 0]) } }); });
  const k = win(t, T1.sa - .05, ls(2) + .3), h = G3.project([.74, 1.5, 0]); gelembung(ctx, 640, 500, 150, k, [h[0] - 50, h[1] + 20], c => { c.translate(640 - 800 * .85, 500 - 520 * .85); c.scale(.85, .85); const g = backOut(inv(T1.tu, T1.du + .1, t)); ellipse(c, 800, 610, 120, 26); fillStroke(c, UB.kulit, 9); helai2(c, 800 - 34 * g, 606, 150, -26 * g + 18 * (1 - g), UB.putih, 22); if (g > 0) helai2(c, 834, 606, 150 * g, 34, UB.putih, 22); });
  tag(ctx, 'JANGAN!', win(t, T1.ja - .05, T1.ca - .05), '#ff6a5a', 540, 290, 170); tag(ctx, 'CABUT 1, TUMBUH 2?', win(t, T1.ca, ls(2) + .2), '#ffd23a', 540, 290, 88, .04);
});

// ===== 2 Budi malah senang. "Berarti duitnya dobel, dong!" =====
const T2 = { se: wt(2, 'senang'), be: wt(2, 'berarti'), du: wt(2, 'duitnya'), dob: wt(2, 'dobel') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = goyang(kam(t, [[ls(2), [0, 1.46, 2.7, 0, .88, -.2, 40]], [T2.dob, [0, 1.48, 2.4, 0, .86, -.2, 40], ease], [ls(3), [0, 1.48, 2.3, 0, .86, -.2, 40], ease]]), t, [T2.dob], .02), fB = bicara(EM(t, [[ls(2), 'takjub'], [T2.be - .05, 'bangga']], 6), t, T2.be - .05, ls(3)), fI = EM(t, [[ls(2), 'cemas', { look: [0, -.8] }], [T2.dob, 'datar', { look: [0, -.8] }]], 7);
  draw3d(ctx, cam, () => { rumahU(t); cabutScene({ t, fI, fB, uban: 15, bhp: 0, armBL: lok(.36, 1.0 + .03 * Math.sin(t * 9), .26, [.9, -.6, 0]), armBR: lok(.36, 1.0 - .03 * Math.sin(t * 9), .26, [.9, -.6, 0]) }); const kali = t > T2.dob ? 1 : 0; for (let i = 0; i < 9; i++) { const q = ((t - ls(2)) * .55 + i * .131) % 1, sd = i % 2 ? 1 : -1; if (!kali && i > 3) continue; koin3([sd * (.3 + (i * .37 % 1) * .24), 1.95 - q * 1.7, -.1 + (i % 3) * .08], .055, t * 5 + i * 2); } });
  tag(ctx, 'MALAH SENANG', win(t, T2.se - .1, T2.du - .05), '#7cf0a0', 540, 290, 116); tag(ctx, 'DUITNYA DOBEL!', win(t, T2.du, ls(3) + .2), '#ffd23a', 540, 290, 112, .04);
});

// ===== 3 Hari itu dapat 20 helai. Budi langsung ngitung: nanti jadi 40, terus 80, terus kaya. =====
const T3 = { da: wt(3, 'dapat'), dp: wt(3, '20'), he: wt(3, 'helai'), ng: wt(3, 'ngitung'), ep: wt(3, '40'), dl: wt(3, '80'), ka: wt(3, 'kaya') };
const jejerU = (n, x, y, z) => { for (let i = 0; i < n; i++) helaiU(M4.chain(M4.T(x + (i % 10 - 4.5) * .05, y, z + (i < 10 ? -.045 : .05)), M4.RX(1.35), M4.RZ(Math.sin(i * 3) * .3)), 'u' + i % 3, UB.putih, .85); };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const n = Math.floor(clamp(inv(ls(3) + .1, T3.dp + .35, t)) * 20), ky = easeOut(inv(T3.ka - .1, T3.ka + .35, t)), cam = goyang(kam(t, [[ls(3), [0, 1.5, 2.3, 0, .95, .05, 40]], [T3.ng, [0, 1.42, 2.35, 0, .98, .05, 40], ease], [T3.ka - .1, [0, 1.4, 2.2, 0, .99, .05, 40], ease], [ls(4), [0, 1.36, 2.5, 0, 1.0, .05, 40], ease]]), t, [T3.ka], .02), f = EM(t, [[ls(3), 'netral', { look: [0, .9] }], [T3.ng - .1, 'licik', { look: [.3, -.5] }], [T3.dl, 'takjub'], [T3.ka - .05, 'bangga']], 8), S = Math.sin(t * 9) * .02;
  draw3d(ctx, cam, () => { rumahU(t, { karpet: false }); meja3d(0, { w: 1.2 }); G3.add({ mesh: G3.mesh.rbox(.58, .008, .26, .004), M: M4.T(0, MJ.y + .004, .32), col: '#6a5acb', line: .007 }); jejerU(n, 0, MJ.y + .02, .32); const m1 = t > T3.ep ? 1 : 0, m2 = t > T3.dl ? 1 : 0, nk = Math.round(lerp(0, 3, m1) + lerp(0, 4, m2) + ky * 5); for (const [x, z, i] of [[-.44, .22, 0], [.44, .22, 1], [-.5, .4, 2], [.5, .4, 3]]) if (nk > 0) tumpukKoin(x, MJ.y, z, Math.max(0, nk - i), .062); const B = orang({ x: 0, z: SMU, yaw: 0, t, face: f, headPitch: t < T3.ng ? .14 : 0, arms: t < T3.ng ? { L: ke([.32, MJ.y + .05, .1], [.9, -.6, 0], 2.2), R: ke([-.32, MJ.y + .05, .1], [.9, -.6, 0], 2.2) } : ky > 0 ? { L: lok(.36, 1.05 + S, .22, [.9, -.6, 0]), R: lok(.36, 1.05 - S, .22, [.9, -.6, 0]) } : { L: lok(.3, .98 + S, .32, [.9, -.6, 0]), R: ke([-.3, MJ.y + .05, .1], [.9, -.6, 0], 2.2) } });
    if (ky > 0) { const y = lerp(.6, .27, ky); G3.add({ mesh: G3.mesh.lathe('ub:mahkota', [[.98, 0], [1.02, 0], [1.06, .55], [1.0, .55], [.98, 0]], 30), M: M4.chain(B.HM, M4.T(0, y - .03, 0), M4.S(.16)), col: '#ffc93a', line: .009, rim: .8 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(B.HM, M4.T(Math.sin(a) * .165, y + .07, Math.cos(a) * .165), M4.S(.022, .045, .022)), col: i % 2 ? '#ff5a6a' : '#ffc93a', line: .007 }); } for (let i = 0; i < 8; i++) { const q = ((t - T3.ka) * .8 + i * .13) % 1; koin3([(i % 2 ? 1 : -1) * (.32 + (i * .41 % 1) * .2), 1.9 - q * 1.3, .1], .05, t * 6 + i); } } });
  if (t > T3.da - .1) hitungan(ctx, t < T3.ep ? n + ' HELAI' : t < T3.dl ? '40 HELAI' : '80 HELAI', win(t, T3.da - .1, T3.ka - .1), t < T3.ep ? '#ffffff' : '#ffd23a', clamp(1 - Math.min(Math.abs(t - T3.ep), Math.abs(t - T3.dl)) * 5), { x: 540, y: 300 }); tag(ctx, 'TERUS KAYA!', win(t, T3.ka - .05, ls(4) + .2), '#ffd23a', 540, 290, 134, .04);
});
const SMU = -.36;

// ===== 4 3 bulan kemudian, dicek lagi. Di tiap bekas cabutan, yang tumbuh cuma satu. =====
const T4 = { bu: wt(4, 'bulan'), di: wt(4, 'dicek'), ti: wt(4, 'tiap'), be: wt(4, 'bekas'), tu: wt(4, 'tumbuh'), cu: wt(4, 'cuma'), sa: wt(4, 'satu') };
SH(ls(4), T4.ti - .15, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(4), [0, 1.44, 2.8, 0, .87, -.1, 40]], [T4.ti, [.04, 1.46, 2.2, .04, .84, -.1, 40], ease]]), fB = EM(t, [[ls(4), 'licik', { look: [0, .9] }], [T4.di, 'curiga', { look: [.1, .9] }]], 9), fI = EM(t, [[ls(4), 'datar', { look: [0, -.8] }]], 10);
  draw3d(ctx, cam, () => { rumahU(t); const p = [.12 + Math.sin(t * 2) * .04, 1.1, .3]; cabutScene({ t, fI, fB, uban: 20, tumbuh: lerp(.35, .8, inv(ls(4), T4.ti, t)), armBL: ke([p[0] + .27, p[1] + .12, p[2] - .04], [.9, -.3, .3], 2.8) }); kacaU3(p, .12, [.9, .42, -.1]); });
  tag(ctx, '3 BULAN KEMUDIAN', win(t, ls(4) + .02, T4.di + .1), '#ffd23a', 540, 290, 98); tag(ctx, 'DICEK LAGI', win(t, T4.di + .15, T4.ti), '#9fd3ff', 540, 290, 124, .04);
});
const PORI_U = [[190, 880], [430, 960], [660, 870], [900, 950]];
SH(T4.ti - .15, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  scr(ctx, c => { const s = lerp(1, 1.08, inv(T4.ti, ls(5), t)); c.translate(540, 900); c.scale(s, s); c.translate(-540, -900); kulitUB(c, t); PORI_U.forEach(([x, y], i) => { const g = easeOut(inv(T4.be + i * .12, T4.cu + i * .08, t)); pori2(c, x, y, 1.2); const w = win(t, T4.ti - .1 + i * .1, T4.tu + .1); if (w > 0) { ellipse(c, x, y, 84 * w, 48 * w); c.lineWidth = 10; c.strokeStyle = '#ff5a3c'; c.setLineDash([26, 18]); c.stroke(); c.setLineDash([]); } helai2(c, x, y, 260 * g, 50, UB.putih, 30); const n = backOut(inv(T4.sa - .1 + i * .07, T4.sa + .2 + i * .07, t)); if (n > 0) { circle(c, x + 10, y + 130, 62 * n); fillStroke(c, '#2fa84f', 11); text(c, '1', x + 10, y + 134, 84 * n, '#fff', INK, 0); } }); });
  tag(ctx, 'BEKAS CABUTAN', win(t, T4.ti - .05, T4.tu - .05), '#ff9a6a', 540, 290, 112); tag(ctx, 'CUMA TUMBUH SATU', win(t, T4.tu, ls(5) + .2), '#7cf0a0', 540, 290, 96, .04);
});

// ===== 5 Tapi pas ditotal, ubannya jadi 26. Rani: "Tuh, kan!" =====
const T5 = { di: wt(5, 'ditotal'), ub: wt(5, 'ubannya'), du: wt(5, '26'), ra: wt(5, 'rani'), tu: wt(5, 'tuh') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const n = Math.round(lerp(20, 26, inv(T5.di, T5.du + .1, t))), rn = easeOut(inv(T5.ra - .15, T5.tu, t)), cam = goyang(kam(t, [[ls(5), [.02, 1.45, 2.8, .02, .88, -.1, 40]], [T5.ra - .1, [.03, 1.45, 2.6, .03, .87, -.1, 40], ease], [T5.tu, [.32, 1.42, 3.3, .32, .9, -.1, 40], ease], [ls(6), [.33, 1.42, 3.2, .33, .9, -.1, 40], ease]]), t, [T5.du], .02), fB = EM(t, [[ls(5), 'curiga', { look: [.1, .9] }], [T5.du, 'kaget', { look: [0, .8] }], [T5.tu + .1, 'cemas', { look: [.7, 0] }]], 11), fI = EM(t, [[ls(5), 'cemas', { look: [0, -.8] }], [T5.du + .1, 'kaget']], 12), fR = bicara(EM(t, [[ls(5), 'sombong', { look: [-.7, .1] }]], 13), t, T5.tu - .05, ls(6));
  draw3d(ctx, cam, () => { rumahU(t, { karpetX: .1 }); cabutScene({ t, fI, fB, uban: n, bhp: .06, armBL: ke([.24 + .04 * Math.sin(t * 10), 1.12, .16], [.9, -.3, .3], 2.6), armsI: t > T5.du ? { L: lok(.36, 1.12, .2, [.9, -.6, 0]), R: lok(.36, 1.12, .2, [.9, -.6, 0]) } : undefined }); if (rn > 0) { const R = orang({ P: RANI3, x: lerp(1.5, .76, rn), z: .0, yaw: -.4, t, face: fR, headYaw: -.12, arms: { L: lok(.3, .98 + .02 * Math.sin(t * 9), .4, [.9, -.6, 0]), R: lok(.02, .72, .26, [.9, -.4, 0]) } }); jari3(R.hand.L, [-.9, .05, .2], .1); } });
  hitungan(ctx, n + ' UBAN', win(t, T5.di - .1, T5.tu - .1), n > 25 ? '#ff6a5a' : '#ffffff', clamp(1 - Math.abs(t - T5.du) * 4), { x: 540, y: 225 }); tag(ctx, 'TUH, KAN!', win(t, T5.tu - .05, ls(6) + .2), '#ffd23a', 540, 290, 150, .04);
});

// ===== 6 Budi lihat lebih dekat. Yang nambah itu sebelahnya, yang kemarin masih hitam. =====
const T6 = { li: wt(6, 'lihat'), de: wt(6, 'dekat'), na: wt(6, 'nambah'), se: wt(6, 'sebelahnya'), ke: wt(6, 'kemarin'), hi: wt(6, 'hitam') };
SH(ls(6), T6.na - .3, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(6), [.02, 1.46, 2.4, .02, .85, -.1, 40]], [T6.na, [.05, 1.46, 1.95, .05, .84, -.1, 40], ease]]);
  draw3d(ctx, cam, () => { rumahU(t); const p = [.13, 1.1, .3]; cabutScene({ t, fI: EM(t, [[ls(6), 'cemas', { look: [0, -.8] }]], 14), fB: EM(t, [[ls(6), 'curiga', { look: [.0, .9] }], [T6.de, 'takjub', { look: [0, .9] }]], 15), uban: 26, bhp: .16, armBL: ke([p[0] + .27, p[1] + .12, p[2] - .04], [.9, -.3, .3], 2.8) }); kacaU3(p, .13, [.9, .42, -.1]); });
  tag(ctx, 'LIHAT LEBIH DEKAT', win(t, T6.li - .1, T6.na), '#9fd3ff', 540, 290, 94, .04);
});
SH(T6.na - .3, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const ht = t > T6.ke - .1 && t < T6.hi + .45, pt = ht ? easeInOut(inv(T6.ke - .1, T6.ke + .2, t)) * (1 - easeInOut(inv(T6.hi + .2, T6.hi + .45, t))) : 0, col = pt > 0 ? mixC('#ffffff', HITAM, pt) : UB.putih;
  scr(ctx, c => { const s = lerp(1, 1.06, inv(T6.na, ls(7), t)); c.translate(540, 900); c.scale(s, s); c.translate(-540, -900); kulitUB(c, t); [[270, 900, 0], [580, 950, 1], [860, 890, 2]].forEach(([x, y, i]) => { pori2(c, x, y, 1.4); helai2(c, x, y, i === 1 ? 400 : i ? 380 : 230, 60, i === 1 ? col : i ? HITAM : UB.putih, 40); }); });
  const p1 = win(t, T6.na - .1, ls(7) + .3); if (p1 > 0) { scr(ctx, c => { panahTebal(c, 580, 1150 - 14 * Math.sin(t * 9), -Math.PI / 2, 120 * clamp(p1), '#ff5a3c', 50); }); } tag(ctx, 'BEKAS CABUT', win(t, T6.na - .1, ls(7) + .2), '#ffffff', 230, 1070, 50, 0); tag(ctx, 'YANG NAMBAH: TETANGGA', win(t, T6.se - .35, T6.ke - .1), '#ffd23a', 540, 290, 76); tag(ctx, 'KEMARIN MASIH HITAM', win(t, T6.ke, ls(7) + .2), '#ff9a6a', 540, 290, 84, .04);
});

// ===== 7 Jadi begini. Satu akar, satu rambut. Dicabut satu, tumbuhnya ya satu. =====
const T7 = { sa: wt(7, 'satu'), ak: wt(7, 'akar'), s2: wt(7, 'satu', 0, 1), ra: wt(7, 'rambut'), di: wt(7, 'dicabut'), tu: wt(7, 'tumbuhnya'), s4: wt(7, 'satu', 0, 3) };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  bgSinar(ctx, '#7cc6f0', '#8fd2f7', t); const cb = easeIn(inv(T7.di, T7.di + .45, t)), tm = easeOut(inv(T7.tu, T7.s4 + .2, t)), lepas = t > T7.di + .05, f = t < T7.di ? { eyes: 'happy', mouth: 'smile' } : t < T7.tu - .1 ? { eyes: 'flinch', mouth: 'teeth' } : { eyes: 'happy', mouth: 'grin' };
  scr(ctx, c => { penampangU(c, t); const h0 = 330 * easeOut(inv(ls(7) - .1, T7.ra, t)); akar2(c, 540, { s: 1.15, h: lepas ? 330 * tm : h0, b: 70, col: UB.putih, f, t, getar: t > T7.di && t < T7.di + .4 ? 1 : 0 }); if (lepas && cb < 1) { const y = -cb * 900; helai2(c, 540, YS + 40 + y, 420, 70, UB.putih, 32); } });
  tag(ctx, '1 AKAR', win(t, T7.sa - .05, T7.s2 - .1), '#ffffff', 540, 290, 150); tag(ctx, '1 AKAR = 1 RAMBUT', win(t, T7.s2 - .05, T7.di - .05), '#ffffff', 540, 290, 98); tag(ctx, 'DICABUT 1', win(t, T7.di, T7.tu - .05), '#ff7a5a', 540, 290, 130); tag(ctx, 'TUMBUHNYA 1', win(t, T7.tu, ls(8) + .2), '#7cf0a0', 540, 290, 122, .04);
});

// ===== 8 Rambut jadi putih karena pabrik warnanya berhenti. Yang di sebelahnya memang lagi nunggu giliran. =====
const T8 = { pu: wt(8, 'putih'), pa: wt(8, 'pabrik'), be: wt(8, 'berhenti'), se: wt(8, 'sebelahnya'), nu: wt(8, 'nunggu'), gi: wt(8, 'giliran') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  bgSinar(ctx, '#7cc6f0', '#8fd2f7', t); const st = t > T8.be, pt = easeInOut(inv(T8.be, T8.be + .8, t)), g = easeInOut(inv(T8.se - .3, T8.se + .15, t));
  scr(ctx, c => { const s = lerp(1.12, 1, g); c.translate(540, 960); c.scale(s, s); c.translate(-540 + lerp(190, 0, g), -960); penampangU(c, t); akar2(c, 350, { s: 1, h: 340, b: 60, col: lerpHex(HITAM, '#ffffff', pt), f: st ? { eyes: 'half', mouth: 'flat' } : { eyes: 'happy', mouth: 'smile' }, t }); pabrikCat2(c, 112, YS + 290, 1.02, lerp(.75, .12, inv(ls(8), T8.be + .3, t)), st ? 0 : 1, st ? { eyes: 'happy', mouth: 'smile' } : { eyes: 'normal', mouth: 'smile', look: [.7, 0] }, t); akar2(c, 830, { s: 1, h: 360, b: 60, col: HITAM, f: t < T8.se - .2 ? { eyes: 'normal', mouth: 'smile', look: [-.6, 0] } : { eyes: 'wide', mouth: 'wobble', look: [-.9, -.1] }, t, getar: t > T8.nu ? .4 : 0 }); pabrikCat2(c, 596, YS + 290, 1.0, lerp(.6, .22, inv(T8.se, ls(9), t)), 1, { eyes: 'half', mouth: 'wobble', look: [.5, 0] }, t); });
  tag(ctx, 'PABRIK WARNA', win(t, T8.pa - .1, T8.be - .05), '#ffd23a', 540, 290, 120); tag(ctx, 'BERHENTI = PUTIH', win(t, T8.be, T8.se - .1), '#ffffff', 540, 290, 100); tag(ctx, 'NUNGGU GILIRAN', win(t, T8.nu - .15, ls(9) + .2), '#ff9a6a', 540, 290, 108, .04);
});

// ===== 9 Kayak daun yang menguning. Dipetik satu, daun sebelahnya tetap nyusul. =====
const T9 = { da: wt(9, 'daun'), me: wt(9, 'menguning'), di: wt(9, 'dipetik'), se: wt(9, 'sebelahnya'), ny: wt(9, 'nyusul') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const pt = easeInOut(inv(T9.di - .05, T9.di + .5, t)), k1 = easeInOut(inv(ls(9), T9.me + .2, t)), k2 = easeInOut(inv(T9.se - .1, T9.ny + .1, t)), cam = kam(t, [[ls(9), [.04, 1.35, 2.4, .04, .98, .05, 40]], [T9.di, [.05, 1.32, 2.3, .05, .97, .05, 40], ease], [ls(10), [.08, 1.32, 2.2, .08, .97, .1, 40], ease]]), f = EM(t, [[ls(9), 'netral', { look: [.6, .3] }], [T9.di, 'bangga'], [T9.ny - .05, 'kaget', { look: [.7, .3] }]], 17);
  draw3d(ctx, cam, () => { rumahU(t, { karpet: false }); meja3d(.05, { w: 1.2 }); const PT = [.24, MJ.y, .32], D1 = [PT[0] - .12, PT[1] + .44, PT[2]], ambil = V3.lerp(D1, [-.1, .94, .4], pt); potDaun3(...PT, [{ a: Math.PI - .5, h: .4, k: k1, ada: pt > 0 ? 0 : 1, f: { eyes: 'half', mouth: 'smile' } }, { a: .5, h: .4, k: k2, ada: 1, f: k2 > .3 ? { eyes: 'half', mouth: 'smile' } : { eyes: 'normal', mouth: 'smile', look: [-.6, 0] } }, { a: Math.PI + .1, h: .27, k: 0, ada: 1 }, { a: -.05, h: .27, k: 0, ada: 1 }, { a: Math.PI / 2, h: .52, k: 0, ada: 1 }], t); if (pt > 0) daun1(M4.chain(M4.T(ambil), M4.RZ(2.6 + pt * .6)), 1, .1, null, 'petik', t); orang({ x: -.24, z: SMU, yaw: .15, t, face: f, headYaw: .1, arms: { R: t > T9.di - .35 ? ke(V3.add(ambil, [-.06, -.05, -.04]), [.9, -.6, 0], 2.6) : ke([.02, MJ.y + .05, .12], [.9, -.6, 0], 2.2), L: ke([-.5, MJ.y + .05, .12], [.9, -.6, 0], 2.2) } }); });
  tag(ctx, 'DAUN MENGUNING', win(t, T9.da - .1, T9.di - .1), '#ffd23a', 540, 290, 106); tag(ctx, 'DIPETIK SATU', win(t, T9.di, T9.se - .15), '#ffffff', 540, 290, 122); tag(ctx, 'SEBELAHNYA NYUSUL', win(t, T9.se - .1, ls(10) + .2), '#ffc93a', 540, 290, 92, .04);
});

// ===== 10 Malah kalau keseringan dicabut, akarnya bisa rusak. Bukannya dobel, malah botak. =====
const TA = { ke: wt(10, 'keseringan'), di: wt(10, 'dicabut'), ak: wt(10, 'akarnya'), ru: wt(10, 'rusak'), bu: wt(10, 'bukannya'), dob: wt(10, 'dobel'), bo: wt(10, 'botak') };
SH(ls(10), TA.bu - .12, { tr: 'whip' }, (ctx, lt, t) => {
  bgSinar(ctx, '#f0a07c', '#f7b48f', t); const r = easeInOut(inv(TA.ak, TA.ru + .3, t)), cy = (t - ls(10)) % .55 / .55, tarik = t < TA.ak, up = tarik ? easeIn(inv(.35, 1, cy)) : 0, h = tarik ? (cy < .35 ? 250 * easeOut(cy / .35) : 0) : 0;
  scr(ctx, c => { penampangU(c, t); akar2(c, 540, { s: 1.15, h, b: 50, col: UB.putih, f: tarik ? { eyes: 'flinch', mouth: 'teeth' } : { eyes: 'spiral', mouth: 'wobble' }, rusak: r, t, getar: tarik ? .8 : 0 }); if (tarik && cy >= .35) helai2(c, 540, YS - up * 700, 250, 50, UB.putih, 32); });
  tag(ctx, 'KESERINGAN DICABUT', win(t, TA.ke - .2, TA.ak - .05), '#ffd23a', 540, 290, 84); tag(ctx, 'AKARNYA RUSAK', win(t, TA.ak, TA.bu), '#ff6a5a', 540, 290, 112, .04);
});
SH(TA.bu - .12, ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const b = backOut(inv(TA.bo - .1, TA.bo + .2, t)), cam = goyang(kam(t, [[TA.bu - .12, [0, 1.4, 2.1, 0, .78, .05, 40]], [ls(11), [0, 1.5, 1.85, 0, .76, .05, 40], ease]]), t, [TA.bo], .02);
  draw3d(ctx, cam, () => { rumahU(t); dingklik3(IX, BZ, .2); const I = orang({ P: IBUR3, x: IX, z: IZ, sit: .14, t, face: EM(t, [[TA.bu - .2, 'cemas', { look: [0, -.8] }], [TA.bo - .05, 'kaget', { look: [0, -.7] }]], 18), headPitch: .2, arms: { L: lok(.36, 1.05, .16, [.9, -.6, 0]), R: lok(.36, 1.05, .16, [.9, -.6, 0]) } }); rambutIbu3(I.HM, { botak: b }); });
  if (b > 0) { const a = G3.project([.06, 1.12, .2]); scr(ctx, c => { glint(c, a[0], a[1], 120, t, TA.bo + .1, .7); }); }
  tag(ctx, 'BUKANNYA DOBEL...', win(t, TA.bu - .05, TA.bo - .15), '#ffffff', 540, 290, 92); tag(ctx, 'MALAH BOTAK!', win(t, TA.bo - .1, ls(11) + .2), '#ff6a5a', 540, 290, 128, .04);
});

// ===== 11 Akhirnya Ibu milih disemir, Budi nganggur. Tapi sebulan kemudian, semirnya luntur. Jadi, -> loop =====
const TB = { mi: wt(11, 'milih'), di: wt(11, 'disemir'), bu: wt(11, 'budi'), ng: wt(11, 'nganggur'), ta: wt(11, 'tapi'), se: wt(11, 'sebulan'), sm: wt(11, 'semirnya'), lu: wt(11, 'luntur'), jd: wt(11, 'jadi') };
SH(ls(11), TB.ta - .12, { tr: 'whip' }, (ctx, lt, t) => {
  const sm = easeInOut(inv(ls(11) + .1, TB.di + .3, t)), col = lerpHex(UB.rambut, UB.semir, sm), cam = kam(t, [[ls(11), [-.12, 1.4, 2.4, -.12, 1.02, -.1, 40]], [TB.di, [-.1, 1.4, 2.4, -.1, 1.02, -.1, 40], ease], [TB.ng, [.16, 1.35, 3.0, .16, .92, -.1, 40], ease], [TB.ta, [.18, 1.33, 2.9, .18, .92, -.1, 40], ease]]), g = Math.sin(t * 8) * .05;
  draw3d(ctx, cam, () => { rumahU(t, { karpetX: .2 }); const kp = [-.02 + g, 1.44, .1], I = orang({ P: IBUR3, x: -.16, z: -.12, t, face: EM(t, [[ls(11), 'netral', { look: [.2, -.7] }], [TB.di, 'bangga']], 19), arms: { R: ke([kp[0] + .13, kp[1] - .02, kp[2]], [.9, -.3, .2], 2.6), L: lok(.05, .76, .3, [.9, -.5, 0]) } }); rambutIbu3(I.HM, { col, kilap: sm > .6, uban: 15, tumbuh: 1 - sm }); kuasSemir3(I.hand.R, kp); bowl3d(M4.chain(M4.T(V3.add(I.hand.L, [.0, .0, .06])), M4.S(.9)), { isi: 0 }); orang({ x: .58, z: .05, sit: .14, yaw: -.2, t, face: EM(t, [[ls(11), 'netral', { look: [-.6, -.4] }], [TB.bu, 'datar', { look: [0, .5] }]], 20), headTilt: .1, headPitch: .08, arms: { L: lok(.1, .8, .26, [.9, -.5, 0]), R: lok(.14, .5, .3, [.9, -.5, 0]) } }); });
  tag(ctx, 'DISEMIR AJA', win(t, TB.mi - .1, TB.bu - .05), '#c9b4ff', 540, 290, 120); tag(ctx, 'BUDI NGANGGUR', win(t, TB.bu, TB.ta), '#ff9a6a', 540, 290, 110, .04);
});
SH(TB.ta - .12, TB.jd - .1, { tr: 'whip' }, (ctx, lt, t) => {
  const lu = easeInOut(inv(TB.se, TB.lu + .2, t)), nk = easeOut(inv(TB.lu - .1, TB.lu + .35, t)), cam = kam(t, [[TB.ta - .12, [0, 1.42, 2.3, 0, .83, -.05, 40]], [TB.lu, [0, 1.42, 2.4, 0, .84, -.05, 40], ease], [TB.jd, [0, 1.42, 2.8, 0, .87, -.1, 40], ease]]);
  draw3d(ctx, cam, () => { rumahU(t); const I = orang({ P: IBUR3, x: IX, z: IZ, sit: .14, t, face: EM(t, [[TB.ta - .2, 'lega'], [TB.sm, 'cemas', { look: [0, -.8] }]], 21), arms: { L: lok(.24, .74, .34, [.9, -.5, 0]), R: lok(.24, .74, .34, [.9, -.5, 0]) } }); rambutIbu3(I.HM, { col: lerpHex(UB.semir, UB.rambut, lu), kilap: lu < .3, uban: 15, tumbuh: lu }); if (nk > 0) { dingklik3(IX, BZ, .2); const B = orang({ x: 0, y: .2 - (1 - nk) * .9, z: BZ, t, face: EM(t, [[TB.lu - .2, 'licik', { look: [0, .8] }]], 22), headPitch: .1, arms: { R: lok(.32, 1.04 + .02 * Math.sin(t * 9), .28, [.9, -.6, 0]), L: ke(M4.pt(I.HM, [-UB.hr * .98, UB.hr * .5, 0]), [.9, -.4, .2], 2.6) } }); pinset3(B.hand.R, V3.add(B.hand.R, [-.03, .16, .04])); } });
  tag(ctx, 'SEBULAN KEMUDIAN', win(t, TB.se - .1, TB.sm - .05), '#ffd23a', 540, 290, 98); tag(ctx, 'SEMIRNYA LUNTUR', win(t, TB.sm, TB.jd), '#ff7a5a', 540, 290, 100, .04);
});
SH(TB.jd - .1, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

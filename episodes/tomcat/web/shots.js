// ---------- Mitos Rumahan: "Tomcat ditepok, kok besoknya melepuh?" (VERSI 3D, ~63,4 dtk, tanpa CTA) ----------
// Bentuk cerita ke-53 "balas dendam yang salah": ditepok = melepuh; Rani nuduh digigit; malam kedua Budi nepok tiga lagi, tangannya garuk pipi, pipinya ikut melepuh;
// Rani cuma niup + cuci sabun, mulus. Jawaban: racunnya di dalam badan, ditepok = tumpah ke kulit. Analogi: nepok saus sachet di leher sendiri. Loop: refleks.
const BT = [.16, .05], TS = .22;
const kamarT = (t, k = {}) => { const m = k.malam == null ? 1 : k.malam; ruang3d(t, Object.assign({ hujan: 0, malam: m, karpetX: .4 }, k)); lampuDinding3(k.lx == null ? .72 : k.lx, k.ly == null ? 1.62 : k.ly, m); };
const gelapT = (ctx, k = 1, lx = .72, ly = 1.62) => { const g = G3.project([lx, ly, RG3.wall + .16]); malam(ctx, .42 * k, { col: '#6a70c0', glow: [[g[0], g[1], 620, .5, '255,205,120']] }); };
const diLeher = (B, phi, s = TS, o = {}) => { const p = titikLeher(phi, o.r || .165, o.y || .9); return M4.chain(B.B, M4.T(p), M4.RY(-phi), M4.RX(Math.PI / 2), M4.RZ(o.arah == null ? 1.9 : o.arah), M4.S(s)); };

// ===== 0 HOOK: Budi nepok tomcat di lehernya, besoknya lehernya melepuh. =====
const T0 = { ne: wt(0, 'nepok') + .02, tm: wt(0, 'tomcat'), be: wt(0, 'besoknya') - .08, le: wt(0, 'lehernya', 0, 1), me: wt(0, 'melepuh') };
const M12 = { be: wt(12, 'berikutnya') - ENDT, bu: wt(12, 'budi') - ENDT, si: wt(12, 'siap') - ENDT, ta: wt(12, 'tapi') - ENDT, ja: wt(12, 'jalan') - ENDT, le: wt(12, 'lehernya') - ENDT, re: wt(12, 'refleks') - ENDT };
function hookScene(ctx, lt) {
  const te = lt + 80, [bx, bz] = BT, siang = lt >= T0.be;
  const cam = goyang(kam(lt, [[-6, camS(.1, .5, .04)], [M12.ta, camS(.06, .62, .05), ease], [M12.le, camS(-.02, 1.0, .06), ease], [-.35, camS(-.02, 1.0, .06), ease], [0, camS(.0, .82, .08), ease], [T0.ne, camS(.0, .95, .07), ease], [T0.be - .05, camS(.02, .8, .07), ease], [T0.be, camS(.06, .5, .05)], [T0.le, camS(.0, 1.0, .06), ease], [ls(1), camS(-.02, 1.15, .05), ease]]), lt, [T0.ne], .03);
  // tangan kiri layar: ayun dari atas, PLAK di leher
  const naik = easeInOut(inv(-.3, -.04, lt)), pukul = easeIn(inv(.02, T0.ne, lt)), lepas = easeOut(inv(T0.ne + .4, T0.ne + .8, lt));
  const fB = EM(lt, [[-9, 'bangga'], [M12.ta + .1, 'curiga', { look: [-.6, .4] }], [M12.re - .05, 'kaget', { look: [-.7, .5] }], [.0, 'ngeden', { eyes: 'flinch' }], [T0.ne + .4, 'bangga', { look: [-.6, .5] }], [T0.be, 'curiga', { look: [-.4, .6] }], [T0.le, 'kaget', { look: [-.4, .6] }]], 1); if (lt >= -.1 && lt < T0.ne - .05) fB.eyes = 'half';
  const px = lt < M12.ja - .5 ? 0 : 1; let B;
  draw3d(ctx, cam, () => {
    kamarT(te, { malam: siang ? 0 : 1 });
    const L = p => locW(bx, bz, siang ? -.1 : -.12, p[0], p[1], p[2]), nk = L(titikLeher(1.15, .2, .91)), atas = L([-.52, 1.5, .28]), siap = L([-.42, .95, .35]);
    const kj = easeIn(inv(-.42, -.05, lt)), kp = lt < -.42 ? [bx + .3, .98 + Math.sin(te * 3) * .012, bz + .42] : V3.lerp([bx + .3, .98, bz + .42], [bx + .52, .012, bz + .62], kj);
    const garuk = easeOut(inv(T0.be, T0.be + .35, lt));
    const aL = siang ? camp([.35, -.2], ke(V3.add(nk, [-.16, -.02, .08]), [.9, -.6, 0]), garuk) : lt < -.3 ? camp([.3, -.12], ke(siap), .0) : lt < .02 ? camp([.3, -.12], ke(atas, [.9, .2, 0]), naik) : camp(ke(V3.lerp(atas, nk, pukul), [.9, .1 - .7 * pukul, 0]), ke(L([-.4, .98, .5])), lepas);
    B = orang({ x: bx, z: bz, yaw: siang ? -.1 : -.12, t: te, tt: lt, face: fB, hop: [T0.le + .02], hopH: .1, hopArm: 0, headTilt: (siang ? .3 * garuk : .26 * inv(M12.ja, M12.le, lt)) - (siang ? 0 : .12 * lepas), headYaw: siang ? 0 : -.1, arms: { L: aL, R: siang ? lok(.36, 1.02, .25, [.8, -.6, 0]) : lt < -.42 ? ke(V3.add(kp, [.15, .0, .04])) : [.42, -.3] } });
    if (!siang) { if (lt < -.05) kertas3(M4.chain(M4.T(kp), M4.RY(.2 + kj * 1.4), M4.RX(.35 * (1 - kj)), M4.RZ(Math.sin(kj * 9) * .5 * (1 - kj)), M4.S(.9))); else kertas3(M4.chain(M4.T(bx + .52, .012, bz + .62), M4.RY(1.6), M4.S(.9)));
      // tomcat merayap dari bahu ke leher, lalu gepeng
      const rp = inv(M12.ja - .5, M12.le + .3, lt), ph = lerp(2.2, 1.12, rp); if (px || lt >= 0) { if (lt < T0.ne + .4) tomcat3(diLeher(B, lt < 0 ? ph : 1.12), { t: te, s: TS, gepeng: inv(T0.ne - .02, T0.ne + .03, lt), jalan: lt < 0 }); }
      if (lepas > 0) { const h = B.hand.L; tomcat3(M4.chain(M4.T(V3.add(h, [.0, .02, .055])), M4.RY(.2), M4.RX(Math.PI / 2 - .2), M4.S(TS)), { t: te, s: TS, gepeng: 1, mati: true }); racun3(titikDunia(B, titikLeher(1.1, .17, .9)), lepas, 3, TCP.racun, 5, .045); }
      cipratan3(nk, lt - T0.ne, TCP.racun, 14, 5, 1.3); }
    else lepuhLeher(B, lerp(.7, 1.1, inv(T0.be, T0.me, lt)) + .05 * Math.sin(te * 8));
  });
  if (!siang) gelapT(ctx); 
  if (B) { const p = G3.project(titikDunia(B, titikLeher(1.1, .2, .9))); scr(ctx, c => { bintangPukul(c, p[0], p[1], inv(T0.ne, T0.ne + .4, lt), 230, 11, '#fff'); const kl = win(lt, T0.me - .3, ls(1) + .3); if (kl > 0) { circle(c, p[0] + 26, p[1], (125 + Math.sin(lt * 9) * 8) * backOut(clamp(kl))); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ff4a3a'; c.stroke(); } }); }
  sfxS(ctx, 'PLAK!', 330, 480, 150, win(lt, T0.ne, T0.ne + .75), '#fff', -.12);
  tag(ctx, 'TOMCAT', win(lt, T0.tm - .1, T0.be - .1), '#ffb52e', 540, 290, 124);
  tag(ctx, 'BESOKNYA', win(lt, T0.be, T0.le - .1), '#9fd3ff', 540, 290, 120); tag(ctx, 'MELEPUH!', win(lt, T0.me - .15, ls(1) + .2), '#ff7a5a', 540, 290, 130, .04);
  tag(ctx, 'SIAP KERTAS', win(lt, M12.si - .15, M12.ta), '#7cf0a0', 540, 290, 112);
}
const titikDunia = (B, p) => M4.pt(B.B, p);
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Rani: "Digigit itu. Kamu telat nepoknya!" =====
const T1 = { di: wt(1, 'digigit'), ka: wt(1, 'kamu'), te: wt(1, 'telat') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(.4, .25, .02)], [T1.ka, camS(.42, .42, .03), ease], [ls(2), camS(.42, .48, .03), ease]]);
  const fR = bicara(EM(t, [[ls(1), 'curiga', { look: [-.8, .2] }], [T1.di, 'sadar', { look: [-.8, .1] }], [T1.ka, 'licik', { look: [-.8, 0] }]], 2), t, T1.di - .05, ls(2)), fB = EM(t, [[ls(1), 'cemas', { sweat: 0, look: [.7, 0] }], [T1.ka + .1, 'datar', { look: [.7, 0] }]], 3);
  draw3d(ctx, cam, () => { kamarT(t, { malam: 0 }); const tj = easeOut(inv(ls(1) + .1, T1.di, t));
    const B = orang({ x: .02, z: .05, yaw: .15, t, face: fB, headTilt: .22, headYaw: .15, arms: { L: lok(.36, .88, .22, [.9, -.6, 0]), R: [.3, -.12] } }); lepuhLeher(B, 1.05);
    const R = orang({ P: RANI3, x: .84, z: -.06, yaw: -.55, t, face: fR, headYaw: -.1, bob: 0, arms: { L: camp([.35, -.2], lok(.3, .98 + Math.sin(t * 9) * .015, .46), tj), R: camp([.3, -.12], lok(.32, .8, .1, [1, -.2, -.6]), tj) } }); if (tj > .7) jari3(R.hand.L, [-1, .05, .1], .1); });
  tag(ctx, 'DIGIGIT?', win(t, T1.di - .05, T1.ka - .05), '#ffd23a', 540, 290, 128); tag(ctx, 'TELAT NEPOK', win(t, T1.te - .1, ls(2) + .2), '#ff9a6a', 540, 290, 112, .04);
});

// ===== 2 Padahal tomcatnya langsung gepeng. Kapan gigitnya? =====
const T2 = { to: wt(2, 'tomcatnya'), la: wt(2, 'langsung'), ge: wt(2, 'gepeng'), ka: wt(2, 'kapan') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const mb = .2, cam = kam(t, [[ls(2), camS(mb, .8, .06)], [T2.la, [mb, 1.55, 1.27, mb, .5, .12, 40], ease], [T2.ka - .15, [mb, 1.5, 1.2, mb, .5, .13, 40], ease], [T2.ka + .3, camS(mb, .82, .06), ease], [ls(3), camS(mb, .9, .06), ease]]);
  const fB = EM(t, [[ls(2), 'curiga', { look: [0, .8] }], [T2.ge, 'datar', { look: [0, .8] }], [T2.ka, 'curiga', { look: [.4, -.4] }]], 4); let B;
  draw3d(ctx, cam, () => { kamarT(t, { malam: 0 }); meja3d(mb, { w: 1.15 }); tomcat3(tcM([mb - .04, MJ.y + .004, .3], .35, .3), { t, s: .3, gepeng: 1, mati: true }); racun3([mb - .02, MJ.y + .008, .36], 1, 7, TCP.racun, 7, .1);
    const tu = easeInOut(inv(T2.ka - .1, T2.ka + .3, t)), pg = lup3(V3.lerp([mb - .02 + Math.sin(t * 1.6) * .02, .74, .5], [mb + .3, .74, .2], tu), .15, [.8, -.6], lerp(.75, .1, tu)); B = orang({ x: mb, z: -.34, yaw: 0, t, face: fB, headPitch: t < T2.ka ? .22 : 0, headTilt: t > T2.ka ? .16 : 0, arms: { R: ke(pg, [.8, -.7, .1], 2.2), L: t > T2.ka ? camp(ke([mb - .3, MJ.y + .04, .1], [.8, -.7, .1], 2.2), lok(.16, .95, .33, [.9, -.6, 0]), easeOut(inv(T2.ka, T2.ka + .3, t))) : ke([mb - .3, MJ.y + .04, .1], [.8, -.7, .1], 2.2) } }); lepuhLeher(B, 1.05); });
  tag(ctx, 'LANGSUNG GEPENG', win(t, T2.la, T2.ka - .05), '#ffd23a', 540, 290, 94); tag(ctx, 'KAPAN GIGITNYA?', win(t, T2.ka, ls(3) + .2), '#9fd3ff', 540, 290, 96, .04);
  const h = kepalaScr(B.head); scr(ctx, c => { const k = win(t, T2.ka + .1, ls(3) + .2); if (k > 0) qmark(c, h[0] + h[2] * 1.5, h[1] - h[2] * .7, 170 * backOut(k), .2); });
});

// ===== 3 Malam kedua, Budi balas dendam. Ada 3 di tembok dekat lampu, ditepok semua pakai tangan. =====
const T3 = { ke: wt(3, 'kedua'), ba: wt(3, 'balas'), de: wt(3, 'dendam'), a3: wt(3, '3'), la: wt(3, 'lampu'), di: wt(3, 'ditepok'), se: wt(3, 'semua'), ta: wt(3, 'tangan') };
SH(ls(3), T3.a3 - .45, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(3), camS(.14, .5, .04)], [T3.a3 - .45, camS(.1, .95, .07), ease]]), fB = EM(t, [[ls(3), 'curiga', { look: [.3, 0] }], [T3.ba, 'ngeden', { look: [.4, 0] }]], 5);
  draw3d(ctx, cam, () => { kamarT(t); const h = Math.abs(Math.sin((t - T3.ba) * 5.5)) * (t > T3.ba ? 1 : 0); const B = orang({ x: .14, z: .05, yaw: .1, t, face: fB, arms: { L: camp([.3, -.12], lok(.14 + .05 * h, .88, .36, [.9, -.5, 0]), easeOut(inv(T3.ke, T3.ba, t))), R: camp([.3, -.12], lok(.14 + .05 * h, .85, .36, [.9, -.5, 0]), easeOut(inv(T3.ke, T3.ba, t))) } }); lepuhLeher(B, 1); });
  gelapT(ctx); tag(ctx, 'MALAM KEDUA', win(t, ls(3), T3.ba - .05), '#9fd3ff', 540, 290, 108); tag(ctx, 'BALAS DENDAM', win(t, T3.ba, T3.a3), '#ff7a5a', 540, 290, 108, .04);
});
const TW = [[.32, 1.16], [.6, 1.36], [.92, 1.14]], PK3 = [T3.di + .12, T3.se + .02, T3.ta + .02];
SH(T3.a3 - .45, ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const Z = RG3.wall + .03, cam = goyang(kam(t, [[T3.a3 - .45, [.62, 1.4, 1.1, .62, 1.3, -1.2, 40]], [T3.la + .1, [.6, 1.4, 1.35, .58, 1.25, -1.2, 40], ease], [T3.di, [.55, 1.35, 2.0, .42, 1.08, -1.0, 40], ease], [ls(4), [.58, 1.35, 1.9, .46, 1.08, -1.0, 40], ease]]), t, PK3, .025), n = nHit(t, PK3);
  const msk = easeOut(inv(T3.la - .1, T3.di - .05, t)), fB = EM(t, [[T3.a3, 'licik', { look: [.8, .1] }], [T3.di - .05, 'ngeden', { look: [.8, 0] }], [T3.ta + .25, 'bangga']], 6), bx = lerp(-.9, -.02, msk) + .22 * inv(PK3[0], PK3[2], t);
  draw3d(ctx, cam, () => { kamarT(t, { sofa: false, colok: false, lx: .62, ly: 1.62 });
    TW.forEach(([x, y], i) => { const hit = t >= PK3[i], jl = hit ? 0 : Math.sin(t * 1.4 + i * 2) * .03; if (!hit) tomcat3(M4.chain(M4.T(x + jl, y + jl * .6, Z), M4.RX(Math.PI / 2), M4.RY([.6, 2.2, 1.3][i] + Math.sin(t * 2 + i) * .15), M4.S(.2)), { t: t + i, s: .2 }); else { tomcat3(M4.chain(M4.T(x, y, Z), M4.RX(Math.PI / 2), M4.RY([.6, 2.2, 1.3][i]), M4.S(.2)), { t, s: .2, gepeng: 1, mati: true }); racun3([x, y - .02, Z], 1, 10 + i, TCP.racun, 8, .08); cipratan3([x, y, Z + .06], t - PK3[i], TCP.racun, 12, 20 + i, 1.1); } });
    let hd = lok(.4, 1.3, .2, [.8, .2, 0]); const i = Math.min(2, n), q = t - (n < 3 ? PK3[i] : 1e9), prev = n > 0 ? [TW[n - 1][0], TW[n - 1][1], Z + .06] : null, tg = n < 3 ? [TW[i][0], TW[i][1], Z + .06] : null, siap = [bx + .4, 1.45, -.75];
    let pt = siap; if (prev && t - PK3[n - 1] < .13) pt = prev; else if (tg && q > -.12) pt = V3.lerp(siap, tg, easeIn(inv(-.12, 0, q))); else if (prev) pt = V3.lerp(prev, siap, easeOut(inv(.13, .26, t - PK3[n - 1])));
    const B = orang({ x: bx, z: -.72, yaw: .95, t, face: fB, headYaw: -.1, walk: { dist: bx + .9, w: 1 - inv(T3.di - .2, T3.di - .05, t), amp: .4 }, arms: { L: ke(pt, [.4, .3, .6], 2.2), R: [.4, -.3] } }); if (n > 0) racun3(B.hand.L, 1, 31, TCP.racun, 6, .05); });
  gelapT(ctx, 1, .62, 1.62);
  tag(ctx, 'ADA 3', win(t, T3.a3 - .1, T3.di - .05), '#ffd23a', 540, 290, 130); scr(ctx, c => TW.forEach(([x, y], i) => { const a = G3.project([x, y, Z]); bintangPukul(c, a[0], a[1], inv(PK3[i], PK3[i] + .3, t), 190, 10, '#fff'); sfxText(c, 'PLAK!', Math.min(a[0] + (i - 1) * 30, 880), a[1] - 150, 104, win(t, PK3[i], PK3[i] + .5), '#fff', -.1 + i * .1); }));
  tag(ctx, 'PAKAI TANGAN', win(t, T3.ta - .1, ls(4) + .2), '#ff9a6a', 540, 290, 108);
});

// ===== 4 Tangannya cuma dilap ke celana, terus dipakai garuk pipi. Besoknya, pipinya ikut melepuh. =====
const T4 = { di: wt(4, 'dilap'), ce: wt(4, 'celana'), te: wt(4, 'terus'), ga: wt(4, 'garuk'), pi: wt(4, 'pipi'), be: wt(4, 'besoknya'), pn: wt(4, 'pipinya'), me: wt(4, 'melepuh') };
SH(ls(4), T4.be - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(4), [.1, 1.2, 2.5, .08, .82, .1, 40]], [T4.te - .1, [.08, 1.2, 2.4, .06, .8, .1, 40], ease], [T4.ga, camS(.04, .95, .07), ease], [T4.be, camS(.02, 1.05, .07), ease]]), gr = easeInOut(inv(T4.te, T4.ga, t)), lp = Math.sin(t * 14);
  const fB = EM(t, [[ls(4), 'bangga'], [T4.di, 'netral', { look: [-.5, .7] }], [T4.ga - .05, 'lega']], 7);
  draw3d(ctx, cam, () => { kamarT(t); const B = orang({ x: .14, z: .05, yaw: -.08, t, face: fB, headTilt: -.1 * gr, arms: { L: camp(lok(.25, lerp(.62, .5, .5 + .5 * lp), .1, [1, -.3, -.2]), ke(locW(.14, .05, -.08, -.27, 1.03 + lp * .03, .2), [.9, -.6, 0]), gr), R: [.3, -.12] } }); lepuhLeher(B, .9); racun3(B.hand.L, 1, 31, TCP.racun, 7, .055); if (t > T4.ga) racun3(M4.pt(B.HM, [-.19, -.11, .17]), inv(T4.ga, T4.pi + .2, t), 8, TCP.racun, 6, .06); });
  gelapT(ctx, .8); tag(ctx, 'CUMA DILAP', win(t, T4.di - .1, T4.te - .05), '#ffd23a', 540, 290, 116); tag(ctx, 'GARUK PIPI', win(t, T4.ga - .1, T4.be + .2), '#ff9a6a', 540, 290, 122, .04);
});
SH(T4.be - .06, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[T4.be - .06, camS(.12, .7, .06)], [T4.pn, camS(.05, 1.05, .1), ease], [ls(5), camS(.02, 1.2, .12), ease]]), fB = EM(t, [[T4.be - .1, 'curiga', { look: [-.6, .3] }], [T4.pn + .1, 'kaget', { look: [-.7, .4] }]], 8); let B;
  draw3d(ctx, cam, () => { kamarT(t, { malam: 0 }); B = orang({ x: .14, z: .05, yaw: .12, t, tt: t, hop: [T4.pn + .1], hopH: .1, hopArm: .3, face: fB, headYaw: .12, arms: { L: lok(.4, .95, .24, [.9, -.6, 0]), R: lok(.38, 1.0, .24, [.9, -.6, 0]) } }); lepuhLeher(B, 1); lepuhPipi(B, 1.15 + .06 * Math.sin(t * 8)); });
  const p = G3.project(M4.pt(B.HM, [-.18, -.12, .18])), kl = win(t, T4.pn, ls(5) + .2); if (kl > 0) scr(ctx, c => { circle(c, p[0], p[1], (120 + Math.sin(t * 9) * 8) * backOut(clamp(kl))); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ff4a3a'; c.stroke(); });
  tag(ctx, 'BESOKNYA', win(t, T4.be, T4.pn - .02), '#9fd3ff', 540, 290, 120); tag(ctx, 'PIPI IKUT KENA', win(t, T4.pn, ls(5) + .2), '#ff7a5a', 540, 290, 104, .04);
});

// ===== Rani mengulurkan lengan kiri; tomcat berjalan di lengan (u 0 bahu .. 1 tangan) =====
const RT = [.32, .06], uluran = [-.46, .1, .34];
function raniLengan(t, face, o = {}) {
  const [x, z] = o.pos || RT, yw = o.yaw || 0, sh = locW(x, z, yw, -.1575, .8, 0), hd = V3.add(sh, uluran), R = orang(Object.assign({ P: RANI3, x, z, yaw: yw, t, face, arms: { L: ke(hd, [.2, -1, .2]), R: [.3, -.12] } }, o.org || {}));
  const di = u => V3.add(V3.lerp(sh, R.hand.L, u), [0, .035, .012]), ar = Math.atan2(-(uluran[2]), uluran[0]); return { R, di, arah: ar };
}
// ===== 5 Giliran Rani yang kedatangan, jalan di lengannya. Budi udah siap nepok. =====
const T5 = { ra: wt(5, 'rani'), ke: wt(5, 'kedatangan'), ja: wt(5, 'jalan'), le: wt(5, 'lengannya'), bu: wt(5, 'budi'), si: wt(5, 'siap'), ne: wt(5, 'nepok') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(5), camS(.16, .5, .04)], [T5.ja, [.08, 1.25, 2.75, .08, .98, .1, 40], ease], [T5.bu - .15, [.07, 1.25, 2.6, .07, .98, .1, 40], ease], [T5.si, camS(.42, .2, .04), ease], [ls(6), camS(.42, .28, .04), ease]]);
  const fR = EM(t, [[ls(5), 'curiga', { look: [-.7, .5] }], [T5.ja, 'takjub', { look: [-.7, .5] }], [T5.bu + .1, 'netral', { look: [-.7, .4] }]], 9), fB = EM(t, [[ls(5), 'netral'], [T5.bu, 'ngeden', { look: [-.8, .2] }]], 10), ma = easeOut(inv(T5.bu - .2, T5.si, t));
  draw3d(ctx, cam, () => { kamarT(t, { lx: .1 }); const L = raniLengan(t, fR, { org: { headYaw: -.4, headPitch: .15 } }), u = lerp(.95, .5, inv(ls(5), ls(6), t)), dr = V3.norm(V3.sub(L.di(0), L.di(1))); tomcat3(M4.chain(M4.T(L.di(u)), M4.RY(Math.atan2(-dr[2], dr[0])), M4.RZ(-.15), M4.S(.19)), { t, s: .19 });
    const bx = lerp(1.75, .98, ma), B = orang({ x: bx, z: -.12, yaw: -.6, t, face: fB, walk: { dist: 1.75 - bx, w: 1 - inv(T5.si - .15, T5.si, t), amp: .4 }, arms: { L: camp([.3, -.12], ke([bx - .3, 1.62 + Math.sin(t * 16) * .015, .1], [.8, .2, .1], 2.2), ma), R: [.4, -.35] } }); lepuhLeher(B, 1); lepuhPipi(B, 1); });
  gelapT(ctx, 1, .1); tag(ctx, 'GILIRAN RANI', win(t, T5.ra - .1, T5.ja - .05), '#ffd23a', 540, 290, 108); tag(ctx, 'SIAP NEPOK', win(t, T5.si - .1, ls(6) + .2), '#ff7a5a', 540, 290, 118, .04);
});

// ===== 6 Rani malah niup pelan. Fuh. Terus lengannya dicuci pakai sabun. =====
const T6 = { ni: wt(6, 'niup'), fu: wt(6, 'fuh'), te: wt(6, 'terus'), di: wt(6, 'dicuci'), sa: wt(6, 'sabun') };
SH(ls(6), T6.te - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(6), camS(.22, .55, .05)], [T6.fu, camS(.08, .8, .07), ease], [T6.te, camS(.05, .78, .07), ease]]), fj = win(t, T6.fu - .05, T6.te), fR = EM(t, [[ls(6), 'netral', { look: [-.7, .4] }], [T6.ni, 'lega', { eyes: 'half', mouth: 'o', look: [-.7, .4] }]], 11); let L, p;
  draw3d(ctx, cam, () => { kamarT(t, { lx: .1 }); L = raniLengan(t, fR, { org: { headYaw: -.55, headPitch: .22 - .12 * inv(T6.ni, T6.fu, t) + .1 * fj, lean: -.06 * fj } }); const tb = Math.max(0, t - T6.fu - .18), dr = V3.norm(V3.sub(L.di(0), L.di(1))); p = V3.add(L.di(.6), [-1.1 * tb, .5 * tb - .25 * tb * tb, .5 * tb]); tomcat3(M4.chain(M4.T(p), M4.RY(Math.atan2(-dr[2], dr[0]) + tb * 5), M4.RZ(-.15 + tb * 6), M4.S(.19)), { t, s: .19 }); });
  gelapT(ctx, 1, .1); const m = G3.project(M4.pt(L.R.HM, [0, -.09, .3])), q = G3.project(V3.add(L.di(.75), [-.15, .05, .1])); scr(ctx, c => angin2(c, m, q, fj, t));
  tag(ctx, 'DITIUP PELAN', win(t, T6.ni - .05, T6.fu - .05), '#7cf0a0', 540, 290, 110); sfxS(ctx, 'FUUH', 330, 420, 140, win(t, T6.fu, T6.te + .1), '#fff', -.08);
});
SH(T6.te - .06, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[T6.te - .06, camS(.1, .7, .05)], [T6.sa, camS(.0, .95, .05), ease], [ls(7), camS(-.02, 1.0, .05), ease]]), bk = inv(T6.di, T6.sa, t), fR = EM(t, [[T6.te - .1, 'netral', { look: [-.4, .7] }], [T6.sa, 'lega']], 12);
  draw3d(ctx, cam, () => { mandi3(); const w = wastafel3(-.2, .32, t, 1), g = Math.sin(t * 13) * .05; const R = orang({ P: RANI3, x: .16, z: -.22, yaw: -.15, t, face: fR, headPitch: .18, headYaw: -.15, arms: { L: ke([-.28, .94, .3], [.8, -.6, 0], 2.2), R: ke([-.12 + g, .97, .33], [.8, -.6, 0], 2.2) } }); busa3([-.2, .97, .34], t, bk, .15, 18); if (bk > 0) for (let i = 0; i < 5; i++) { const p = (t * .5 + i / 5) % 1; G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(-.3 + i * .11 + Math.sin(t * 2 + i) * .03, 1.0 + p * .7, .3), M4.S(.03 * (1 - p * .4) * bk)), col: '#dff4ff', alpha: .7, line: .004, recv: false, rim: .8 }); } });
  tag(ctx, 'DICUCI SABUN', win(t, T6.di - .1, ls(7) + .2), '#7cf0a0', 540, 290, 108);
});

// ===== 7 Dua hari kemudian, lengan Rani mulus-mulus aja. =====
const T7 = { ha: wt(7, 'hari'), le: wt(7, 'lengan'), mu: wt(7, 'mulusmulus') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(7), camS(.36, .2, .03)], [T7.le, camS(.3, .4, .04), ease], [ls(8), camS(.28, .48, .05), ease]]), fR = EM(t, [[ls(7), 'netral', { look: [-.6, .4] }], [T7.mu - .2, 'bangga']], 13), fB = EM(t, [[ls(7), 'cemas', { sweat: 0, look: [-.8, .2] }], [T7.mu, 'datar', { look: [-.8, .2] }]], 14); let L;
  draw3d(ctx, cam, () => { kamarT(t, { malam: 0 }); L = raniLengan(t, fR, { org: { headYaw: -.2 } }); const B = orang({ x: .96, z: -.1, yaw: -.5, t, face: fB, headTilt: .12, arms: { L: lok(.3, .9 + Math.sin(t * 12) * .02, .2, [.9, -.6, 0]), R: [.3, -.12] } }); lepuhLeher(B, 1); lepuhPipi(B, 1); });
  const a = G3.project(L.di(.3)), b = G3.project(L.di(.8)), ks = win(t, T7.mu - .1, ls(8) + .2); if (ks > 0) scr(ctx, c => { for (let i = 0; i < 4; i++) { const q = i / 3, s = 34 * (.5 + .5 * Math.abs(Math.sin(t * 5 + i * 1.7))) * ks; star5(c, lerp(a[0], b[0], q) + Math.sin(i * 4) * 24, lerp(a[1], b[1], q) - 70 - (i % 2) * 34, s, t + i, '#fff3a0'); } });
  tag(ctx, '2 HARI KEMUDIAN', win(t, ls(7), T7.mu - .15), '#9fd3ff', 540, 290, 98); tag(ctx, 'MULUS', win(t, T7.mu - .1, ls(8) + .2), '#7cf0a0', 540, 290, 140, .04); centangS(ctx, 850, 520, 80, win(t, T7.mu + .1, ls(8) + .2));
});

// ===== 8 Jadi begini. Tomcat itu nggak gigit, nggak nyengat juga. Racunnya ada di dalam badannya. =====
const T8 = { to: wt(8, 'tomcat'), gi: wt(8, 'gigit'), ny: wt(8, 'nyengat'), n1: wt(8, 'nggak'), n2: wt(8, 'nggak', 0, 1), ra: wt(8, 'racunnya'), da: wt(8, 'dalam') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 540, y: 930, z: 1.0 }], [T8.to, { x: 540, y: 930, z: 1.05 }, ease], [T8.n1, { x: 680, y: 910, z: 1.25 }, ease], [T8.n2, { x: 420, y: 920, z: 1.25 }, ease], [T8.ra, { x: 540, y: 930, z: 1.05 }, ease], [ls(9), { x: 520, y: 920, z: 1.2 }, ease]], 1.5); applyCam(ctx, cam, 1);
  bgSinar(ctx, '#bfe6c8', '#5fae86', t); ellipse(ctx, 540, 1090, 430, 44); ctx.fillStyle = 'rgba(30,60,50,.28)'; ctx.fill();
  const f = EM(t, [[ls(8), 'netral'], [T8.n1, 'datar'], [T8.n2, 'datar', { look: [-.8, 0] }], [T8.ra, 'licik']], 15), xr = easeInOut(inv(T8.ra + .1, T8.da, t)); tomcat2(ctx, 540, 940, 1.12, { t, f, xray: xr });
  const P = (px, py) => [540 + (px - cam.x) * cam.z, 960 + (py - cam.y) * cam.z], m = P(890, 950), e = P(180, 930); silangS(ctx, m[0], m[1] - 210, 80, win(t, T8.gi - .05, T8.n2)); silangS(ctx, e[0], e[1] - 190, 80, win(t, T8.ny - .05, T8.ra));
  tag(ctx, 'NGGAK GIGIT', win(t, T8.n1, T8.n2 - .05), '#7cf0a0', 540, 290, 118); tag(ctx, 'NGGAK NYENGAT', win(t, T8.n2, T8.ra - .1), '#7cf0a0', 540, 290, 106, .04); tag(ctx, 'RACUNNYA DI DALAM', win(t, T8.ra + .1, ls(9) + .2), '#ffd23a', 540, 290, 86);
  const kp = win(t, T8.da, ls(9) + .2); if (kp > 0) for (const [x, y, a] of [[330, 640, 1.25], [600, 620, 1.75]]) panahTebal(ctx, x, y + Math.sin(t * 8) * 10, a, 160 * easeOut(clamp(kp)), '#ff5a3c', 42);
});

// ===== 9 Begitu ditepok, badannya pecah, racunnya tumpah ke kulit. Makin digosok, makin ke mana-mana. =====
const T9 = { di: wt(9, 'ditepok') + .12, pe: wt(9, 'pecah'), ra: wt(9, 'racunnya'), tu: wt(9, 'tumpah'), ma: wt(9, 'makin'), dg: wt(9, 'digosok'), mn: wt(9, 'manamana') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const Y = 1130, cam = shCam(CKS(t, [[ls(9), { x: 540, y: 960, z: 1.0 }], [T9.di, { x: 540, y: 980, z: 1.08 }, ease], [T9.ra, { x: 540, y: 1000, z: 1.2 }, ease], [T9.ma, { x: 540, y: 960, z: 1.0 }, ease], [ls(10), { x: 540, y: 960, z: .94 }, ease]], 1.5), hitShake(t, [T9.di], 26)); applyCam(ctx, cam, 1);
  bgSinar(ctx, '#c9d6ff', '#7f8fd0', t); const gs = easeInOut(inv(T9.ma, T9.mn + .3, t)), gsx = t > T9.ma ? Math.sin((t - T9.ma) * 9) * lerp(120, 330, gs) : 0;
  const rd = inv(T9.tu - .1, T9.tu + .7, t); kulit2(ctx, Y, t, { merah: [540, lerp(180, 620, gs), rd], lepuh: [[540, 58, inv(T9.tu + .3, T9.tu + .7, t)], [430, 40, inv(T9.dg, T9.dg + .4, t)], [670, 46, inv(T9.dg + .2, T9.dg + .6, t)], [290, 44, inv(T9.mn - .3, T9.mn + .1, t)], [820, 40, inv(T9.mn - .1, T9.mn + .3, t)], [170, 34, inv(T9.mn + .1, T9.mn + .5, t)]] });
  const g = inv(T9.di - .02, T9.di + .05, t), hy = t < T9.di ? lerp(-150, Y - 150, easeIn(inv(T9.di - .35, T9.di, t))) : t < T9.ma ? lerp(Y - 95, Y - 520, easeInOut(inv(T9.di + .25, T9.di + .7, t))) : lerp(Y - 520, Y - 82, easeOut(inv(T9.ma, T9.ma + .2, t)));
  // genangan racun
  const kb = inv(T9.pe, T9.tu + .3, t); if (kb > 0) { ctx.save(); ellipse(ctx, 540, Y - 4, lerp(60, 200, easeOut(kb)) + 380 * gs, 26 * (1 - .4 * gs)); fillStroke(ctx, TCP.racun, 10); ctx.restore(); }
  if (t < T9.ma + .1) tomcat2(ctx, 520, lerp(Y - 104, Y - 34, g), .7, { t, gepeng: g, f: g > .5 ? EXPR.meringis : EM(t, [[ls(9), 'netral', { look: [0, -.8] }]], 16), jalan: g < .5, xray: g > .5 ? 0 : .8 });
  const td = t - T9.di; if (td > 0 && td < 1.1) { const r = rng(9); for (let i = 0; i < 24; i++) { const a = -Math.PI * r(), v = 500 + r() * 800, x = 540 + Math.cos(a) * v * td, y = Y - 60 + Math.sin(a) * v * td + 1300 * td * td; if (y < Y) { circle(ctx, x, y, 12 + r() * 12); fillStroke(ctx, TCP.racun, 6); } } }
  if (t < T9.di + .75 || t > T9.ma) tangan2(ctx, 540 + gsx, hy, -1.05 + (t > T9.ma ? 0 : .1), 92); if (t > T9.ma + .2) for (const [dx, dy] of [[-40, 40], [30, 56], [60, 20], [-64, 6]]) { circle(ctx, 540 + gsx + dx, hy + dy, 17); fillStroke(ctx, TCP.racun, 6); }
  sfxS(ctx, 'PLAK!', 780, 560, 150, win(t, T9.di, T9.pe + .1), '#fff', .1); tag(ctx, 'RACUNNYA TUMPAH', win(t, T9.ra + .1, T9.ma - .05), '#ffb52e', 540, 290, 94); tag(ctx, 'MAKIN KE MANA-MANA', win(t, T9.dg - .1, ls(10) + .2), '#ff7a5a', 540, 290, 84, .04);
});

// ===== 10 Kayak nepok saus sachet di leher sendiri. Yang belepotan ya kamu. =====
const TA = { ne: wt(10, 'nepok'), sa: wt(10, 'saus'), sc: wt(10, 'sachet') + .28, ya: wt(10, 'yang'), be: wt(10, 'belepotan'), ka: wt(10, 'kamu') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const hit = TA.sc, cam = goyang(kam(t, [[ls(10), camS(.06, .75, .06)], [hit, camS(.02, .95, .07), ease], [TA.ya, camS(.1, .7, .05), ease], [ls(11), camS(.08, .85, .06), ease]]), t, [hit], .03), pk = easeIn(inv(hit - .22, hit, t)), lp = easeOut(inv(hit + .25, hit + .6, t));
  const fB = EM(t, [[ls(10), 'netral', { look: [-.5, .5] }], [hit - .15, 'ngeden', { eyes: 'flinch' }], [hit + .42, 'kaget', { look: [0, .3] }], [TA.be, 'datar', { look: [0, 0] }]], 17); let B;
  draw3d(ctx, cam, () => { kamarT(t, { malam: 0 }); const bx = .14, bz = .05, L = p => locW(bx, bz, -.1, p[0], p[1], p[2]), nk = L([-.24, .9, .14]);
    B = orang({ x: bx, z: bz, yaw: -.1, t, face: fB, headTilt: .24 * (1 - lp), arms: { L: t < hit ? ke(V3.lerp(L([-.58, 1.42, .25]), nk, pk), [.9, .1, 0]) : camp(ke(nk, [.9, -.6, 0]), lok(.42, .8, .28, [.9, -.6, 0]), lp), R: camp([.3, -.12], lok(.42, .8, .28, [.9, -.6, 0]), lp) } }); const p = titikDunia(B, [-.2, .93, .12]); if (t < hit + .3) sachet3(M4.chain(M4.T(p), M4.RY(-.7), M4.RZ(.12)), inv(hit - .02, hit + .04, t)); else { const u = t - hit - .3, y = Math.max(.03, p[1] - 3 * u * u); sachet3(M4.chain(M4.T(p[0] - .1 * u, y, p[2] + .3 * Math.min(u, .4)), M4.RX(-1.5 * inv(0, .4, u)), M4.RZ(.12 + Math.min(u, .4) * 3)), 1); }
    nodaSaus(B, easeOut(inv(hit, hit + .22, t))); cipratan3(V3.add(p, [0, 0, .08]), t - hit, TCP.saus, 34, 12, 2.1); });
  sfxS(ctx, 'CROT!', 330, 470, 150, win(t, hit, TA.ya - .05), '#fff', -.12); tag(ctx, 'SAUS SACHET', win(t, TA.sa - .1, hit + .25), '#ffd23a', 540, 290, 112); tag(ctx, 'BELEPOTAN SENDIRI', win(t, TA.be - .1, ls(11) + .2), '#ff7a5a', 540, 290, 90, .04);
});

// ===== 11 Jadi kalau ada yang hinggap, tiup aja, atau naikin ke kertas. =====
const TB = { hi: wt(11, 'hinggap'), ti: wt(11, 'tiup'), at: wt(11, 'atau'), na: wt(11, 'naikin'), ke: wt(11, 'kertas') };
SH(ls(11), TB.at - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(11), camS(.12, .75, .07)], [TB.at, camS(.06, .85, .07), ease]]), fj = win(t, TB.ti, TB.at), fR = EM(t, [[ls(11), 'netral', { look: [-.7, .4] }], [TB.ti - .1, 'lega', { eyes: 'half', mouth: 'o', look: [-.7, .4] }]], 18); let L;
  draw3d(ctx, cam, () => { kamarT(t, { lx: .1 }); L = raniLengan(t, fR, { org: { headYaw: -.55, headPitch: .15 } }); const td = Math.max(0, t - TB.hi + .5), dt = 1 - easeOut(clamp(td / .5)), tb = Math.max(0, t - TB.ti - .2), dr = V3.norm(V3.sub(L.di(0), L.di(1))), p = V3.add(L.di(.6), [-1.1 * tb - .5 * dt, .5 * tb + .5 * dt, .5 * tb]); tomcat3(M4.chain(M4.T(p), M4.RY(Math.atan2(-dr[2], dr[0]) + tb * 5), M4.RZ(-.15 + tb * 6), M4.S(.19)), { t, s: .19 }); });
  gelapT(ctx, 1, .1); const m = G3.project(M4.pt(L.R.HM, [0, -.09, .3])), q = G3.project(V3.add(L.di(.75), [-.15, .05, .1])); scr(ctx, c => angin2(c, m, q, fj, t));
  tag(ctx, 'TIUP AJA', win(t, TB.ti - .05, TB.at + .2), '#7cf0a0', 540, 290, 130);
});
SH(TB.at - .06, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[TB.at - .06, camS(.02, .8, .06)], [ls(12), camS(-.04, 1.0, .05), ease]]), fB = EM(t, [[TB.at - .1, 'netral', { look: [-.4, .7] }], [TB.ke + .1, 'bangga', { eyes: 'normal', look: [-.3, .7] }]], 19);
  draw3d(ctx, cam, () => { kamarT(t); const bx = .3, bz = -.05, sh = [bx - .1575, .8, bz], hd = V3.add(sh, [-.5, .02, .3]), pk = [-.12, .78, .5]; const B = orang({ x: bx, z: bz, yaw: 0, t, face: fB, headPitch: .16, headYaw: -.3, arms: { L: ke(hd, [.2, -1, .2]), R: ke([.14, .8, .5], [.9, -.8, 0], 2.2) } }); lepuhLeher(B, .5);
    kertas3(M4.chain(M4.T(-.09, .82, .5), M4.RY(.35), M4.RX(.12), M4.RZ(.05), M4.S(.95))); const u = inv(TB.at, TB.ke + .3, t), a = V3.add(V3.lerp(sh, hd, .95), [0, .04, .03]), b = [-.08, .84, .5], p = V3.lerp(a, b, easeInOut(u)); tomcat3(M4.chain(M4.T(p), M4.RY(-.5), M4.S(.2)), { t, s: .2, jalan: u < 1 }); });
  gelapT(ctx, .9); tag(ctx, 'NAIKIN KE KERTAS', win(t, TB.na - .1, ls(12) + .2), '#7cf0a0', 540, 290, 96);
});

// ===== 12 Malam berikutnya, Budi udah siap kertas. Tapi begitu ada yang jalan di lehernya, refleks, -> loop =====
SH(ls(12), ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

// ---------- Mitos Rumahan: "Kembang api nggak jadi nyala, aman didekati?" (3D, ~62 dtk, tanpa CTA, irama v9) ----------
// Bentuk cerita ke-65 "hitungan yang bohong": mati -> ditengok -> ditarik Ibu -> tiga detik sunyi -> maju lagi -> DUAR tanpa disulut -> topinya terbang -> siapa yang nyulut?
// Jawaban: apinya mati di luar, baranya jalan di dalam sumbu. Analogi: obat nyamuk bakar. Loop: hitung mundur jam 12, tiga dua satu, eh (mati lagi).
const FX = KA.F, TID = { eyes: 'flinch', mouth: 'flat' }, LICK = { eyes: 'half', mouth: 'smirk', browAng: -.4, look: [-.5, .2] };
const budi = o => { const B = orang(Object.assign({ P: BUDIT }, o)); if (o.topi !== false) topiDi(B, { gosong: o.gosong }); return B; };

// ===== 0 HOOK: kembang api mati, Budi nengokin lubangnya. =====
const T0 = { ma: wt(0, 'mati'), te: wt(0, 'terus'), ne: wt(0, 'nengokin'), lu: wt(0, 'lubangnya') };
function hookScene(ctx, lt) {
  const te = lt + 40, pov = lt >= T0.te - .06 && lt < T0.lu - .08, mk = inv(-1.0, .9, lt), pt = lerp(.42, .86, easeInOut(mk)) + .03 * Math.sin(te * 5), bx = lerp(-.4, -.06, easeOut(inv(-1.1, .3, lt)));
  const cam = potong(lt, [[-9, lht(.1, .74, 0, 3.1, .3, .02), lht(.12, .76, 0, 2.5, .1, .0), { hentak: [T0.ma] }], [T0.te - .06, [FX[0] + .03, .03, FX[2], FX[0] - .07, 1.0, FX[2], 84], [FX[0] + .03, .12, FX[2], FX[0] - .07, 1.0, FX[2], 80], { hentak: [T0.ne] }], [T0.lu - .08, lht(.16, .72, 0, 2.1, -.45, .02), lht(.18, .74, 0, 1.75, -.3, .0), { hentak: [T0.lu + .05] }]], ls(1));
  let T;
  draw3d(ctx, cam, () => {
    halamanTB(te, { kubah: 1 }); if (!pov) T = tabung3(M4.T(FX), { t: te, f: lt < T0.lu - .1 ? TID : { eyes: 'half', mouth: 'smirk', look: [-.7, -.6] } });
    if (pov) budi({ x: FX[0] - .57, z: FX[2], yaw: Math.PI / 2, pitch: .97 + .03 * Math.sin(te * 5), headPitch: .58, headTilt: .12 * Math.sin(te * 3), t: te, face: { eyes: 'wide', mouth: 'o', browUp: .6, look: [.25 * Math.sin(te * 4), 0] }, arms: { L: lok(.25, .5, .3), R: lok(.25, .5, .3) } });
    else budi({ x: bx, z: -.36, yaw: .62, pitch: pt, headPitch: -.12, t: te, face: { eyes: lt < T0.ma ? 'wide' : 'squint', mouth: 'o', browUp: .5, look: [.4, .7] }, arms: { L: lok(.17, .36, .2, [1, -.1, -.3]), R: lok(.17, .36, .2, [1, -.1, -.3]) } });
  });
  if (T) asapTipis(ctx, T.ujung, te, .9);
  if (pov) scr(ctx, c => { const r = lerp(455, 510, inv(T0.te, T0.lu, lt)), x = 540, y = 860; c.beginPath(); c.rect(-20, -20, W + 40, H + 40); c.arc(x, y, r, 0, TAU, true); const g = c.createRadialGradient(x, y, r, x, y, 1150); g.addColorStop(0, '#6a3a34'); g.addColorStop(.25, '#2e1a26'); g.addColorStop(1, '#120c18'); c.fillStyle = g; c.fill(); circle(c, x, y, r); c.lineWidth = 26; c.strokeStyle = '#e5392f'; c.stroke(); circle(c, x, y, r + 16); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); });
  tag(ctx, 'MATI?', win(lt, T0.ma - .1, T0.te - .08), '#ffffff', 540, 290, 160); tag(ctx, 'DITENGOKIN...', win(lt, T0.ne, T0.lu - .08), '#ffd23a', 540, 250, 116, .03); tag(ctx, 'JANGAN!', win(lt, T0.lu + .1, ls(1) + .05), '#ff5a4a', 540, 290, 160, .04);
}
SH(0, ls(1), {}, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Ibu loncat dari teras, narik dia menjauh. "Jangan ditengok!" =====
const T1 = { lo: wt(1, 'loncat'), na: wt(1, 'narik'), me: wt(1, 'menjauh'), ja: wt(1, 'jangan'), di: wt(1, 'ditengok') };
const camJ = t => inv(T1.lo - .15, T1.na - .35, t), camD = t => .95 * easeInOut(inv(T1.na - .05, T1.me + .35, t));
SH(ls(1), ls(2), {}, (ctx, lt, t) => {
  const j = inv(T1.lo - .15, T1.na - .35, t), D = .95 * easeInOut(inv(T1.na - .05, T1.me + .35, t)), ix = lerp(-2.15, -.82, j) - D, iy = .14 * (1 - j) + Math.sin(j * Math.PI) * .5, bx = -.3 - D, c = t > T1.ja - .06;
  const cam = potong(t, [[ls(1), t => lht(lerp(-1.6, -.72, camJ(t)) - camD(t) * .7, 1.03, -.2, 4.2, .35, .0), t => lht(lerp(-1.6, -.72, camJ(t)) - camD(t) * .7, .98, -.2, 3.7, .05, .04), { e: easeInOut, hentak: [T1.na] }], [T1.ja - .06, bdk(-1.62, -.05, 1.9, .3, .02), bdk(-1.62, -.05, 1.6, .05, .02), { hentak: [T1.di + .05] }]], ls(2)); let T;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: TID }); const air = j > .02 && j < .98, tr = D > .02 && D < .93;
    budi({ x: bx - (c ? .35 : 0), z: -.02 - (c ? .5 : 0), yaw: 1.05, pitch: lerp(.86, .0, inv(T1.na - .1, T1.na + .25, t)), lean: tr ? .3 : 0, headPitch: tr ? 0 : .2, t, face: t < T1.na - .1 ? { eyes: 'squint', mouth: 'o', look: [.4, .7] } : EXPR.kaget, legs: tr ? { L: [.6, .1], R: [.5, .3] } : undefined, arms: tr ? { L: [1.6, .4], R: [1.9, .2] } : { L: lok(.24, .5, .22), R: lok(.24, .5, .22) } });
    orang({ P: IBU3, x: c ? -1.62 : ix, y: c ? 0 : iy, z: c ? -.05 : .12, yaw: c ? .35 : 1.2, t, lean: tr ? -.18 : 0, face: c ? bicara({ eyes: 'wide', browAng: -.7, look: [.4, .1] }, t, T1.ja - .05, ls(2)) : { eyes: 'wide', mouth: 'teeth', browAng: -.6 }, legs: air ? { L: [.9, -.7], R: [.9, -.7] } : undefined, arms: c ? { R: lok(.3, 1.25, .25, [1, -.4, 0]), L: lok(.22, .62, .12, [1.1, -.2, 0]) } : j <= .02 ? { L: [1.3, .5], R: [1.3, .5] } : air ? { L: [2.3, .4], R: [2.2, .4] } : { L: ke([bx - .1, .82, .16], [.6, -.6, 0], 2.4), R: ke([bx - .08, .7, .2], [.6, -.6, 0], 2.4) } }); });
  asapTipis(ctx, T.ujung, t, .8); if (D > .02 && !c) debu(ctx, [bx + .1, .03, .1], inv(T1.na, T1.me + .7, t), { s: 1.3 }); if (j >= .98) debu(ctx, [-.82, .03, .15], inv(T1.na - .35, T1.na + .1, t), { s: .9 });
  tag(ctx, 'HAP!', win(t, T1.lo - .05, T1.na - .2), '#ffffff', 540, 290, 160); tag(ctx, 'DITARIK!', win(t, T1.na, T1.ja - .1), '#ffd23a', 540, 290, 140, .04); tag(ctx, 'JANGAN DITENGOK!', win(t, T1.ja, ls(2) + .1), '#ff5a4a', 540, 290, 98);
});

// ===== 2 Kata Budi: "Kan udah mati. Sumbunya aja udah habis." =====
const T2 = { ka: wt(2, 'kan'), ma: wt(2, 'mati'), su: wt(2, 'sumbunya'), ha: wt(2, 'habis') };
SH(ls(2), ls(3), {}, (ctx, lt, t) => {
  const b = t >= T2.su - .08, cam = potong(t, [[ls(2), bdk(-1.0, -.1, 2.5, -.35, .02), bdk(-1.0, -.1, 1.8, -.1, .02), { hentak: [T2.ma] }], [T2.su - .08, lht(FX[0] + .1, .36, FX[2] + .1, 1.5, .5, .3), lht(FX[0] + .14, .38, FX[2] + .1, .95, .25, .22), { hentak: [T2.ha] }]], ls(3)); let T, B;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: b && t > T2.ha + .1 ? { eyes: 'half', mouth: 'flat', look: [.7, -.4] } : TID }); if (!b) { B = budi({ x: -1.0, z: -.1, yaw: .25, t, face: bicara({ eyes: 'half', browUp: .3, mouth: 'smirk', look: [.4, 0] }, t, T2.ka, T2.su), headTilt: .08 * Math.sin(t * 3), arms: { R: lok(.42, .98, .28, [1, -.6, 0]), L: lok(.36, .98 + .04 * Math.sin(t * 8), .2, [1, -.6, 0]) } }); jari3(B.hand.R, [1, -.1, .1], .1); } });
  asapTipis(ctx, T.ujung, t, b ? .7 : .6); if (b) { const a = T.ujung, p = G3.project(a); scr(ctx, c => { const k = easeOut(inv(T2.su, T2.su + .3, t)); c.beginPath(); c.arc(p[0], p[1], 120 + 10 * Math.sin(t * 6), -1.2, -1.2 + TAU * k); c.lineWidth = 12; c.strokeStyle = '#ffd23a'; c.stroke(); }); }
  tag(ctx, 'KAN UDAH MATI', win(t, T2.ka, T2.su - .1), '#ffffff', 540, 290, 116); tag(ctx, 'SUMBUNYA HABIS', win(t, T2.su, ls(3) + .1), '#ffd23a', 540, 290, 106, .04);
});

// ===== 3 Satu detik. Dua detik. Tiga detik. Sunyi. =====
const T3 = { sa: wt(3, 'satu'), du: wt(3, 'dua'), ti: wt(3, 'tiga'), su: wt(3, 'sunyi') };
SH(ls(3), ls(4), {}, (ctx, lt, t) => {
  const s = t < T3.du - .06 ? 0 : t < T3.ti - .06 ? 1 : 2, cam = potong(t, [[ls(3), lht(FX[0], .3, FX[2], 2.0, -.3, .08), lht(FX[0], .3, FX[2], 1.5, -.2, .08)], [T3.du - .06, lht(-1.0, 1.02, -.1, 2.6, .25, .0), lht(-1.0, 1.04, -.1, 2.2, .15, .0)], [T3.ti - .06, lht(-.35, .75, -.1, 4.4, .0, .3), lht(-.35, .75, -.1, 3.9, .0, .24), { hentak: [T3.su] }]], ls(4)); let T;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: t > T3.su ? { eyes: 'half', mouth: 'flat', look: [-.8, -.2] } : TID }); if (s) { const f = s === 1 ? { eyes: 'wide', mouth: 'flat', look: [.7, .2], browUp: .4 } : t < T3.su ? { eyes: 'wide', mouth: 'flat', look: [.7, .3] } : { eyes: 'half', mouth: 'smirk', look: [.6, .2] }; budi({ x: -.82, z: -.02, yaw: .7, t, headTilt: s === 1 ? .1 : 0, face: f, arms: { L: lok(.2, .5, .1), R: lok(.2, .5, .1) } }); orang({ P: IBU3, x: -1.32, z: -.25, yaw: .7, t, face: { eyes: 'wide', mouth: 'flat', browAng: .4, look: [.7, .2] }, arms: { L: lok(.2, .5, .1), R: ke([-.98, .86, -.1], [.6, -.6, 0], 2.2) } }); } });
  asapTipis(ctx, T.ujung, t, .55); const n = s + 1, k = [T3.sa, T3.du, T3.ti][s]; if (t < T3.su - .05) hitungan(ctx, String(n), inv(k - .05, k + .1, t), '#ffffff', 1 - clamp((t - k) / .3), { s: 1.25 }); else { tag(ctx, '...SUNYI...', win(t, T3.su - .03, ls(4) + .1), '#9fb4ff', 540, 290, 124); sfxS(ctx, 'krik krik', 640, 1120, 74, win(t, T3.su, ls(4)), '#d8f5a0', .06); }
});

// ===== 4 Budi nyengir, terus maju lagi sambil bawa korek. =====
const T4 = { ny: wt(4, 'nyengir'), ma: wt(4, 'maju'), ba: wt(4, 'bawa'), ko: wt(4, 'korek') };
SH(ls(4), ls(5), {}, (ctx, lt, t) => {
  const d = easeInOut(inv(T4.ma - .2, ls(5), t)), bx = lerp(-1.6, -.62, d), b = t > T4.ma - .16, cam = potong(t, [[ls(4), bdk(-1.6, -.05, 2.1, .3, .02), bdk(-1.6, -.05, 1.6, .05, .02), { hentak: [T4.ny + .1] }], [T4.ma - .16, [FX[0] + 1.1, .36, FX[2] + 1.9, -.62, .74, -.05, 46], [FX[0] + .82, .32, FX[2] + 1.55, -.36, .72, -.05, 46], { hentak: [T4.ko] }]], ls(5)); let T, B;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: b ? LICK : TID }); B = budi({ x: bx, z: -.05, yaw: b ? 1.15 : .25, t, lean: b ? .04 * Math.sin(t * 9) : 0, face: { eyes: 'smug', mouth: 'grin', browAng: -.3 }, walk: { dist: d * 1.0, amp: .42, w: d > .02 && d < .98 ? 1 : 0 }, arms: { R: lok(.26, 1.05, .34, [1, -.6, 0]), L: lok(.22, .55 + .05 * Math.sin(t * 9), .1) } }); if (b) korek3(B.hand.R, 0, t); });
  asapTipis(ctx, T.ujung, t, .5);
  tag(ctx, 'HEHE...', win(t, T4.ny - .05, T4.ma - .2), '#ffffff', 540, 290, 140); tag(ctx, 'BAWA KOREK', win(t, T4.ba - .05, ls(5) + .02), '#ff9a4a', 540, 290, 128, .04);
});

// ===== 5 Duar! Belum sempat disulut, kembang apinya meledak sendiri. =====
const T5 = { du: wt(5, 'duar'), be: wt(5, 'belum'), di: wt(5, 'disulut'), ke: wt(5, 'kembang'), me: wt(5, 'meledak'), se: wt(5, 'sendiri') };
SH(ls(5), ls(6), {}, (ctx, lt, t) => {
  const s = t < T5.be - .06 ? 0 : t < T5.ke - .06 ? 1 : 2, k = t - T5.du, cam = potong(t, [[ls(5), lht(-.4, .9, 0, 4.5, -.1, -.02), lht(-.4, 1.0, 0, 4.9, -.05, -.04), { goyang: [T5.du, T5.du + .12, T5.du + .26], amp: .03 }], [T5.be - .06, bdk(-.9, -.05, 2.1, -.15, .02), bdk(-.9, -.05, 1.75, .05, .02), { hentak: [T5.di] }], [T5.ke - .06, lht(-.62, 1.5, -.6, 5.2, .1, -.1), lht(-.6, 1.9, -.6, 5.6, -.05, -.12), { hentak: [T5.me] }]], ls(6)); let T;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, sumbu: .1, f: { eyes: 'wide', mouth: 'grin', browAng: -.6 } }); const th = easeOut(inv(T5.du, T5.du + .5, t)), bx = s === 0 ? lerp(-.62, -1.1, th) : -.95; const B = budi({ x: bx, z: -.05, yaw: s === 1 ? .15 : .95, t, topi: s === 0 ? k < .12 : false, y: s === 0 ? Math.sin(th * Math.PI) * .25 : 0, lean: s === 0 ? -.35 * Math.sin(th * Math.PI) : 0, face: s === 1 ? { eyes: 'wide', mouth: 'flat', browUp: .8, look: [.5 * Math.sin(t * 5), .2] } : { eyes: 'wide', mouth: 'teeth', browUp: 1, look: s === 2 ? [.3, -.8] : [.5, 0] }, arms: { R: s === 1 ? lok(.2, .92, .36, [1, -.6, 0]) : s === 2 ? lok(.28, .9, .2, [1, -.5, 0]) : [2.1, .3], L: s === 1 ? lok(.2, .55, .1) : [s === 2 ? .3 : 2.0, .2] } }); if (s) korek3(B.hand.R, 0, t); if (s === 2) orang({ P: IBU3, x: -1.55, z: -.3, yaw: .6, t, face: { eyes: 'wide', mouth: 'o', look: [.3, -.8] }, arms: { L: lok(.28, 1.22, .1, [1, -.2, 0]), R: lok(.28, 1.22, .1, [1, -.2, 0]) } }); if (s === 0 && k > .1) { const q = k - .1; topiK(M4.chain(M4.T(bx + q * .3, 1.45 + q * 2.6, 0), M4.RZ(q * 9)), {}); } });
  percik(ctx, T.lubang, t, s === 0 ? 1 : s === 2 ? .8 : 0, { n: 30, s: s ? 1.4 : 4.2, lebar: 1.7 }); if (s === 0) { const a = G3.project(T.lubang); scr(ctx, c => { for (let i = 0; i < 8; i++) { const q = clamp(k * 1.6 - i * .05); uap(c, a[0] + Math.sin(i * 2) * 120 * q, a[1] - q * (260 + i * 110), 120 + 300 * q, .8 * (1 - q), '245,235,225'); } const be = backOut(clamp(k / .16)) * (1 - easeIn(clamp((k - .34) / .3))); if (be > .01) for (const [R, cl, sd] of [[430, '#ff6a2a', 0], [320, '#ffc02e', .14], [200, '#fff6c8', .3]]) { const P = []; for (let i = 0; i < 26; i++) { const an = i / 26 * TAU + sd + k * .5, rr = R * be * (i % 2 ? .62 : 1 + .16 * Math.sin(i * 5.3)); P.push([a[0] - 40 + Math.cos(an) * rr, a[1] - 120 + Math.sin(an) * rr]); } path(c, P, true); if (R > 400) fillStroke(c, cl, 14); else { c.fillStyle = cl; c.fill(); } } bintangPukul(c, a[0], a[1] - 60, clamp(k / .45), 420, 14, '#ffd23a'); const f = 1 - clamp(k / .16); if (f > 0 && k >= 0) { c.fillStyle = `rgba(255,250,225,${.8 * f})`; c.fillRect(0, 0, W, H); } }); }
  if (s === 0 && k > .2) { letusS(ctx, 760, 330, 330, clamp((k - .2) / .9), KA.warna[0]); letusS(ctx, 300, 210, 220, clamp((k - .34) / .9), KA.warna[2]); } if (s === 2) { const q = t - T5.ke; letusS(ctx, 640, 560, 330, clamp((q - .15) / 1.5), KA.warna[0]); letusS(ctx, 330, 430, 250, clamp((q - .65) / 1.4), KA.warna[2]); letusS(ctx, 780, 330, 230, clamp((q - 1.05) / 1.4), KA.warna[1]); }
  if (s === 1) { const p = G3.project([-.95, 1.15, -.05]); scr(ctx, c => { for (const [x, y, r] of [[-150, 90, 70], [130, -60, 60], [60, 150, 55]]) uap(c, p[0] + x, p[1] + y, r, .5, '50,46,60'); }); }
  sfxS(ctx, 'DUAR!', 540, 470, 250, s === 0 ? win(t, T5.du, T5.be - .1) : 0, '#ffd23a', -.06); tag(ctx, 'BELUM DISULUT!', win(t, T5.di - .3, T5.ke - .08), '#ffffff', 540, 290, 108); tag(ctx, 'MELEDAK SENDIRI', win(t, T5.me - .05, ls(6) + .1), '#ff5a4a', 540, 290, 100, .04);
});

// ===== 6 Untung baru setengah jalan. Yang terbang cuma topinya. =====
const T6 = { se: wt(6, 'setengah'), ja: wt(6, 'jalan'), te: wt(6, 'terbang'), to: wt(6, 'topinya') };
SH(ls(6), ls(7), {}, (ctx, lt, t) => {
  const b = t > T6.te - .22, q = inv(T6.te - .22, ls(7), t), hp = [lerp(-.9, .75, q), 2.2 + Math.sin(q * Math.PI * .92) * .95, -1.0], cam = potong(t, [[ls(6), lht(-.4, .7, 0, 4.0, .0, .55), lht(-.45, .7, 0, 3.4, .1, .42), { hentak: [T6.se] }], [T6.te - .22, t => { const u = inv(T6.te - .22, ls(7), t); return lht(lerp(-.7, .6, u), 2.35 + Math.sin(u * Math.PI * .92) * .8, -1.0, 2.8, 0, -.12); }, t => { const u = inv(T6.te - .22, ls(7), t); return lht(lerp(-.7, .6, u), 2.35 + Math.sin(u * Math.PI * .92) * .8, -1.0, 2.2, 0, -.12); }, { hentak: [T6.to] }]], ls(7)); let T;
  draw3d(ctx, cam, () => { halamanTB(t, { teras: !b }); T = tabung3(M4.T(FX), { t, sumbu: .1, f: { eyes: 'happy', mouth: 'grin' } }); if (!b) { budi({ x: -.95, z: 0, yaw: .5, t, topi: false, sit: .12, face: { eyes: 'wide', mouth: 'wobble', browAng: .5, look: [.6, .2] }, arms: { L: lok(.34, .16, -.1), R: lok(.34, .16, -.1) } }); for (let i = 0; i < 6; i++) G3.add({ mesh: G3.mesh.rbox(.1, .012, .05, .005), M: M4.T(lerp(-2.0, .05, i / 5.5), .012, .42), col: '#ffd23a', flat: 1, recv: false, cast: false }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(-.95, .03, .42), M4.S(.07, .03, .07)), col: '#ff5a4a', line: .007, flat: 1 }); } else topiK(M4.chain(M4.T(hp), M4.RZ(-q * 11), M4.T(0, -.2, 0), M4.S(1.35)), { gosong: .6 }); });
  if (b) { scr(ctx, c => { for (let i = 1; i < 10; i++) { const u = q - i * .035; if (u < 0) continue; const p = G3.project([lerp(-.9, .75, u), 2.2 + Math.sin(u * Math.PI * .92) * .95, -1.02]); uap(c, p[0], p[1], 50 + i * 9, .4 * (1 - i / 10), '225,220,235'); } }); } else asapTipis(ctx, T.lubang, t, 1.2, { col: '240,235,240' });
  tag(ctx, 'SETENGAH JALAN', win(t, T6.se - .1, T6.te - .25), '#ffffff', 540, 290, 106); tag(ctx, 'TOPINYA!', win(t, T6.te, ls(7) + .1), '#ffd23a', 540, 290, 140, .04);
});

// ===== 7 Rani pucat. "Tadi siapa yang nyulut?" =====
const T7 = { pu: wt(7, 'pucat'), ta: wt(7, 'tadi'), si: wt(7, 'siapa'), ny: wt(7, 'nyulut') };
SH(ls(7), ls(8), {}, (ctx, lt, t) => {
  const b = t > T7.ta - .25, cam = potong(t, [[ls(7), bdk(-1.0, -.1, 1.75, -.2, .02), lht(-1.0, .9, -.1, 3.8, .05, .02), { e: geserDi(ls(7), ls(8), T7.ta - .1, T7.si + .25), hentak: [T7.pu, T7.ny] }]], ls(8)); let R3;
  draw3d(ctx, cam, () => { halamanTB(t); R3 = orang({ P: RANI3, x: -1.0 + .006 * Math.sin(t * 42), z: -.1, yaw: 0, t, face: bicara({ eyes: 'wide', mouth: 'wobble', browAng: .7, sweat: 1, look: b ? [Math.sin(t * 5) * .7, 0] : [.2, .1] }, t, T7.ta, ls(8)), arms: { L: lok(.13, .95, .3, [1, -.6, 0]), R: lok(.13, .95, .3, [1, -.6, 0]) } }); const tp = inv(ls(7) - .1, ls(7) + .25, t); topiK(M4.chain(R3.HM, M4.RZ(-.25), M4.T(0, .27 + (1 - tp) * .9, 0)), { gosong: .7 }); if (b) { budi({ x: -1.52, z: -.15, yaw: .5, t, topi: false, face: { eyes: 'wide', mouth: 'flat', look: [.7, 0], browUp: .5 }, arms: { R: ke([-1.24, .92, .14], [.7, -.6, 0], 2.2), L: lok(.36, .95, .2, [1, -.5, 0]) } }); orang({ P: IBU3, x: -.46, z: -.2, yaw: -.5, t, face: { eyes: 'wide', mouth: 'flat', look: [-.7, 0], browUp: .5 }, arms: { L: ke([-.74, .92, .12], [.7, -.6, 0], 2.2), R: lok(.36, .95, .2, [1, -.5, 0]) } }); } });
  tag(ctx, 'PUCAT', win(t, T7.pu - .1, T7.ta + .1), '#9fb4ff', 540, 290, 150); tag(ctx, 'SIAPA YANG NYULUT?', win(t, T7.si - .05, ls(8) + .1), '#ffffff', 540, 290, 92, .04);
});

// ===== 8 Jadi begini. Di luar apinya mati, tapi di dalam sumbunya masih bisa ada bara yang jalan pelan-pelan. =====
const T8 = { lu: wt(8, 'luar'), ma: wt(8, 'mati'), ta: wt(8, 'tapi'), da: wt(8, 'dalam'), su: wt(8, 'sumbunya'), ba: wt(8, 'bara'), pe: wt(8, 'pelanpelan') };
SH(ls(8), T8.ta - .02, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(8), lht(FX[0], .55, FX[2], 3.0, -.6, .2), lht(FX[0] + .03, .32, FX[2], 1.45, .1, .1), { e: easeInOut, hentak: [T8.ma] }]], T8.ta); let T; draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: TID }); }); asapTipis(ctx, T.ujung, t, .7); silangS(ctx, 800, 640, 80, win(t, T8.ma, T8.ta));
  tag(ctx, 'DI LUAR: MATI', win(t, T8.lu - .1, T8.ta + .1), '#9fb4ff', 540, 290, 118);
});
const QB = t => lerp(.14, .93, inv(T8.ta, ls(9) + .3, t));
SH(T8.ta - .02, ls(9), { tr: 'portal', zoomOut: { x: 540, y: 1010 } }, (ctx, lt, t) => {
  const q = QB(t), cam = potong(t, [[T8.ta - .02, lht(.1, .85, 0, 3.6, -.3, .05), lht(.1, .85, 0, 3.0, .0, .04), { hentak: [T8.da] }], [T8.ba - .1, t => { const p = titikSumbu(QB(t)); return lht(p[0] - .06, p[1] - .02, p[2], 1.5, .4, .12); }, t => { const p = titikSumbu(QB(t)); return lht(p[0] - .12, p[1], p[2], 1.25, .1, .08); }, { hentak: [T8.pe] }]], ls(9)); let p;
  draw3d(ctx, cam, () => { p = dalam3(t, q, { f: t < T8.ba ? { eyes: 'flinch', mouth: 'smile' } : { eyes: 'half', mouth: 'flat', look: [.7, .1] } }); }); pijar(ctx, p, t, 1, 120); percik(ctx, p, t, .7, { n: 7, s: .45 });
  tag(ctx, 'DI DALAM...', win(t, T8.da - .1, T8.su + .3), '#ffd23a', 540, 290, 134); tag(ctx, 'ADA BARA!', win(t, T8.ba - .1, T8.pe - .15), '#ff8a3a', 540, 290, 150, .04); tag(ctx, 'JALAN PELAN...', win(t, T8.pe - .1, ls(9) + .1), '#ffffff', 540, 290, 116);
});

// ===== 9 Kayak obat nyamuk bakar. Nggak ada apinya, tapi habis juga. =====
const T9 = { ob: wt(9, 'obat'), ng: wt(9, 'nggak'), ta: wt(9, 'tapi'), ha: wt(9, 'habis') }, KN = t => t < T9.ta - .1 ? .06 : lerp(.1, .97, easeInOut(inv(T9.ta - .1, ls(10) - .15, t)));
SH(ls(9), ls(10), { tr: 'match', zoomOut: { x: 540, y: 940 } }, (ctx, lt, t) => {
  const O = [-2.6, .14, -.4], tip = [O[0] + .22, O[1] + .16, O[2] + .36], cam = potong(t, [[ls(9), lht(O[0], .3, O[2], 2.6, -.35, .85), lht(tip[0], tip[1], tip[2], 1.0, -.45, .5), { e: geserDi(ls(9), T9.ta - .1, T9.ng - .5, T9.ng + .3) }], [T9.ta - .1, lht(O[0], .3, O[2], 2.4, .25, .95), lht(O[0], .3, O[2], 2.1, -.1, .85), { hentak: [T9.ha + .2] }]], ls(10)); let e;
  draw3d(ctx, cam, () => { halamanTB(t); e = obatNyamuk(O[0], O[1], O[2], KN(t), t); }); pijar(ctx, e, t, 1, 70); asapTipis(ctx, e, t, 1.3);
  tag(ctx, 'OBAT NYAMUK', win(t, T9.ob - .1, T9.ng), '#ffffff', 540, 290, 126); tag(ctx, 'NGGAK ADA API', win(t, T9.ng, T9.ta - .05), '#9fb4ff', 540, 290, 118, .03); tag(ctx, 'TETAP HABIS', win(t, T9.ta + .1, ls(10) + .1), '#ff8a3a', 540, 290, 132, .04);
});

// ===== 10 Meledaknya bisa telat semenit, bisa lebih. Dari luar nggak kelihatan. =====
const TA = { te: wt(10, 'telat'), se: wt(10, 'semenit'), le: wt(10, 'lebih'), da: wt(10, 'dari'), ke: wt(10, 'kelihatan') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > TA.da - .1, cam = potong(t, [[ls(10), lht(FX[0], .34, FX[2], 2.3, -.55, .16), lht(FX[0], .32, FX[2], 1.7, .1, .1), { hentak: [TA.se, TA.le] }], [TA.da - .1, lht(-1.35, .95, .0, 3.3, .35, .0), lht(-1.35, .98, .0, 2.9, .2, .0), { hentak: [TA.ke] }]], ls(11)); let T;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: t < TA.se ? TID : { eyes: 'half', mouth: 'smirk', look: [Math.sin(t * 2) * .7, 0], browAng: -.3 } }); if (b) { const sq = .1 + .05 * Math.sin(t * 2.4); budi({ x: -1.68, z: .02, yaw: .7, pitch: .2 + sq, t, topi: false, face: { eyes: 'squint', mouth: 'o', look: [.6, .2] }, arms: { R: lok(.12, 1.3, .3, [1.1, -.2, 0]), L: lok(.2, .55, .1) } }); orang({ P: RANI3, x: -1.06, z: -.25, yaw: .65, pitch: .1 + sq * .6, t, face: { eyes: 'squint', mouth: 'flat', look: [.6, .2] }, arms: { R: lok(.12, 1.3, .3, [1.1, -.2, 0]), L: lok(.2, .55, .1) } }); } });
  asapTipis(ctx, T.ujung, t, .35); if (!b) { const s = Math.round(lerp(0, 94, inv(ls(10) + .1, TA.da - .2, t))); hitungan(ctx, `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, inv(ls(10), ls(10) + .2, t), s >= 60 ? '#ff8a3a' : '#ffffff', 0, { s: 1.1 }); tag(ctx, s >= 60 ? 'BISA LEBIH' : 'BISA TELAT', win(t, TA.te - .1, TA.da - .1), '#ffd23a', 540, 480, 92); }
  tag(ctx, 'NGGAK KELIHATAN', win(t, TA.ke - .3, ls(11) + .1), '#ffffff', 540, 290, 102, .03);
});

// ===== 11 Makanya kalau mati, jangan ditengok, jangan disulut lagi. Mundur, tunggu 20 menit, baru direndam di ember. =====
const TB = { ma: wt(11, 'mati'), ja: wt(11, 'jangan'), di: wt(11, 'ditengok'), j2: wt(11, 'jangan', 0, 1), su: wt(11, 'disulut'), mu: wt(11, 'mundur'), tu: wt(11, 'tunggu'), du: wt(11, '20'), ba: wt(11, 'baru'), re: wt(11, 'direndam'), em: wt(11, 'ember') };
SH(ls(11), TB.mu - .1, {}, (ctx, lt, t) => {
  const s = t < TB.j2 - .08 ? 0 : 1, cam = potong(t, [[ls(11), lht(.14, .74, 0, 3.0, -.4, .04), lht(.14, .74, 0, 2.5, -.15, .04), { hentak: [TB.di] }], [TB.j2 - .08, lht(FX[0] + .28, .5, FX[2], 2.3, .4, .16), lht(FX[0] + .26, .48, FX[2], 1.95, .2, .14), { hentak: [TB.su] }]], TB.mu); let T, B;
  draw3d(ctx, cam, () => { halamanTB(t); T = tabung3(M4.T(FX), { t, f: TID }); if (!s) budi({ x: -.06, z: -.36, yaw: .62, pitch: .82, headPitch: -.12, t, topi: false, face: { eyes: 'squint', mouth: 'o', look: [.4, .7] }, arms: { L: lok(.17, .36, .2, [1, -.1, -.3]), R: lok(.17, .36, .2, [1, -.1, -.3]) } }); else { const h = [FX[0] + .5, .42, FX[2] + .16]; batang3(M4.I(), h, [h[0] + .5, .62, h[2] + .1], .034, INK, 0); G3.add({ mesh: SPH(), M: M4.chain(M4.T(h), M4.S(.052)), col: INK }); korek3([h[0] - .04, h[1] - .02, h[2]], 1, t); } });
  asapTipis(ctx, T.ujung, t, .5); silangS(ctx, s ? 760 : 300, s ? 700 : 1080, 130, s ? win(t, TB.su, TB.mu) : win(t, TB.di, TB.j2 - .05));
  tag(ctx, 'JANGAN DITENGOK', win(t, TB.ja - .1, TB.j2 - .1), '#ff6a5a', 540, 290, 102); tag(ctx, 'JANGAN DISULUT', win(t, TB.j2, TB.mu), '#ff6a5a', 540, 290, 106, .03);
});
SH(TB.mu - .1, ls(12), {}, (ctx, lt, t) => {
  const d = easeInOut(inv(TB.mu - .1, TB.tu + .2, t)), b = t > TB.ba - .1, cam = potong(t, [[TB.mu - .1, lht(-.88, .82, .1, 3.9, .1, .06), lht(-1.38, .95, .0, 3.9, -.05, .02), { e: geserDi(TB.mu - .1, TB.ba - .1, TB.mu - .1, TB.tu + .3), hentak: [TB.du] }], [TB.ba - .1, lht(-.14, .74, .3, 3.7, -.2, .3), lht(-.1, .72, .3, 3.0, .05, .26), { hentak: [TB.re + .42], goyang: [TB.re + .42], amp: .012 }]], ls(12)); let T;
  draw3d(ctx, cam, () => { halamanTB(t); if (!b) { T = tabung3(M4.T(FX), { t, f: TID }); const w = d > .02 && d < .98 ? 1 : 0; for (const [P, x0, z] of [[BUDIT, -.36, .1], [RANI3, -.88, -.1], [IBU3, -1.4, .05]]) { const x = x0 - .5 * d, o = { P, x, z, yaw: .95 - .55 * clamp((t - TB.tu) / .3), t, walk: { dist: -d * .5, amp: .4, w }, face: { eyes: 'wide', mouth: t > TB.du ? 'flat' : 'o', look: [.6, .2], browUp: .4 }, arms: { L: lok(.3, .9, .2, [1, -.5, 0]), R: lok(.3, .9, .2, [1, -.5, 0]) } }; orang(o); } }
    else { const E = [.12, 0, .3], q = inv(TB.re - .1, TB.re + .42, t), y = q < 1 ? lerp(1.05, .27, easeIn(q)) : .27 + .025 * Math.sin(t * 6), M = M4.chain(M4.T(E[0], y, E[2]), M4.RZ(-.28 * q + (q >= 1 ? .05 * Math.sin(t * 5) : 0))); tabung3(M, { t, id: 'r', f: q < 1 ? { eyes: 'wide', mouth: 'o' } : { eyes: 'x', mouth: 'wobble' } }); ember3(E[0], 0, E[2], { s: 1.7, isi: .8, col: '#2f9be0' }); orang({ P: IBU3, x: -.55, z: .05, yaw: .7, t, face: { eyes: 'half', mouth: 'smirk', look: [.5, .5] }, arms: { R: ke([lerp(-.02, -.25, q), lerp(1.2, .95, q), .2], [.7, -.5, 0], 2.4), L: lok(.2, .62, .1, [1.1, -.2, 0]) } }); } });
  if (!b) asapTipis(ctx, T.ujung, t, .4); else { const q = clamp((t - TB.re - .4) / .6), a = G3.project([.12, .5, .3]); if (q > 0 && q < 1) scr(ctx, c => { for (let i = 0; i < 14; i++) { const r = rng(i + 4), an = -Math.PI * (.15 + .7 * r()), v = 260 + r() * 260; circle(c, a[0] + Math.cos(an) * v * q, a[1] + Math.sin(an) * v * q + 420 * q * q, 20 * (1 - q * .6)); fillStroke(c, '#9fe0ff', 5); } }); }
  if (t > TB.tu && !b) hitungan(ctx, `${Math.round(lerp(0, 20, inv(TB.tu + .1, TB.du + .5, t)))} MENIT`, inv(TB.tu, TB.tu + .2, t), '#ffd23a', 0, {}); tag(ctx, 'MUNDUR!', win(t, TB.mu, TB.tu - .02), '#ffffff', 540, 290, 150); tag(ctx, 'BARU DIRENDAM', win(t, TB.re - .2, ls(12) + .1), '#7cf0a0', 540, 290, 114, .04);
});

// ===== 12 Ibu masang alarm. Budi nungguin sambil makan jagung. =====
const TC = { al: wt(12, 'alarm'), bu: wt(12, 'budi'), nu: wt(12, 'nungguin'), ma: wt(12, 'makan'), ja: wt(12, 'jagung') };
SH(ls(12), ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const b = t > TC.bu - .08, m = Math.abs(Math.sin((t - TC.bu) * 9)), cam = potong(t, [[ls(12), lht(-1.9, 1.02, .2, 2.2, -.2, .03), lht(-1.9, 1.02, .2, 1.8, .05, .03), { hentak: [TC.al] }], [TC.bu - .08, lht(-1.4, .72, .1, 2.6, .35, .04), lht(-1.4, .74, .1, 2.1, .1, .04), { hentak: [TC.ja] }]], ls(13));
  draw3d(ctx, cam, () => { halamanTB(t); if (!b) { const p = [-1.9, .82, .42]; orang({ P: IBU3, x: -1.9, z: 0, yaw: .05, t, face: { eyes: 'half', mouth: 'smirk', look: [.1, .8] }, arms: { L: ke([p[0] - .13, p[1] + .1, p[2]], [1, -.5, 0], 2.3), R: ke([p[0] + .13, p[1] + .13, p[2]], [1, -.5, 0], 2.3) } }); weker3(p[0], p[1], p[2], { t, s: .85, jam: 20 / 60 * clamp((t - ls(12)) / .7) * 12, dering: 0 }); } else { const B = budi({ x: -1.4, z: 0, yaw: .1, sit: .36, t, topi: false, headPitch: .06 * m, face: { eyes: 'happy', mouth: m > .5 ? 'o' : 'grin' }, arms: { L: ke([-1.55, .84 + .03 * m, .34], [1, -.6, 0], 2.2), R: ke([-1.25, .88 + .03 * m, .34], [1, -.6, 0], 2.2) } }); G3.add({ mesh: G3.mesh.rbox(.5, .3, .4, .04), M: M4.T(-1.4, .17, -.06), col: '#c98b4e', line: .011 }); jagung3([-1.4, .86 + .03 * m, .4], inv(TC.bu, ls(13), t)); } });
  tag(ctx, 'ALARM 20 MENIT', win(t, TC.al - .2, TC.bu - .05), '#ffd23a', 540, 290, 106); tag(ctx, 'NYAM NYAM', win(t, TC.ma - .05, ls(13) + .1), '#ffffff', 540, 290, 132, .04);
});

// ===== 13 Pas jam 12, kembang api terakhir disulut. Semua ngitung mundur. Tiga, dua, satu, eh, -> loop =====
const TD = { ja: wt(13, 'jam'), du: wt(13, '12'), ke: wt(13, 'kembang'), di: wt(13, 'disulut'), se: wt(13, 'semua'), ti: wt(13, 'tiga'), dd: wt(13, 'dua'), sa: wt(13, 'satu'), eh: wt(13, 'eh') };
SH(ls(13), TD.eh - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = potong(t, [[ls(13), lht(-2.2, 1.75, -1.5, 2.6, .42, .0), lht(-2.2, 1.75, -1.5, 1.75, .3, .0), { hentak: [TD.du] }], [TD.ke - .1, lht(FX[0] + .1, .52, FX[2], 2.6, .5, .1), lht(FX[0] + .12, .48, FX[2], 2.0, .2, .12), { hentak: [TD.di + .1] }], [TD.se - .08, lht(-1.35, .92, -.1, 4.2, .35, -.06), lht(-1.35, .96, -.1, 3.6, .1, -.04)], [TD.ti - .06, bdk(-1.35, -.05, 1.9, -.2, .02), bdk(-1.35, -.05, 1.6, -.1, .02)], [TD.dd - .06, bdk(-1.88, -.1, 1.9, .3, .02), bdk(-1.88, -.1, 1.6, .2, .02)], [TD.sa - .06, bdk(-.82, .0, 1.8, -.1, .02), bdk(-.82, .0, 1.35, .05, .02)]], TD.eh); let T;
  const j = inv(ls(13), TD.du, t);
  draw3d(ctx, cam, () => { halamanTB(t, { teras: t < TD.ke - .1 || t > TD.se - .1 }); if (t < TD.ke - .1) jamDinding3(-2.2, 1.75, -1.6, lerp(11.9, 12, j), { s: 1.6, id: 'ka' }); T = tabung3(M4.T(FX), { t, sumbu: lerp(1, .5, inv(TD.di, TD.eh, t)), gosong: false, f: { eyes: 'half', mouth: 'smirk', look: [-.6, -.2] } });
    if (t > TD.ke - .15 && t < TD.se - .08) { const q = inv(TD.ke, TD.di, t), u = T.ujung, h = [u[0] + .62, u[1] + .32, u[2] + .2], g = V3.lerp(V3.add(u, [.3, .22, .08]), u, easeOut(q)); batang3(M4.I(), h, g, .014, '#c98b4e'); G3.add({ mesh: SPH(), M: M4.chain(M4.T(g), M4.S(.028)), col: KA.bara, flat: 1, line: .005 }); orang({ P: RANI3, x: u[0] + .78, z: u[2] - .05, yaw: -1.0, pitch: .12, t, face: { eyes: 'squint', mouth: 'teeth', look: [-.4, .6] }, arms: { L: ke(h, [.5, -.6, 0], 2.5), R: lok(.2, .6, .1) } }); }
    if (t > TD.se - .1) { const hi = i => .03 * Math.abs(Math.sin(t * 5 + i)), fc = (a, b) => bicara({ eyes: 'happy', browUp: .4 }, t, a, b); orang({ P: IBU3, x: -1.88, y: hi(0), z: -.1, yaw: .3, t, face: fc(TD.se, TD.sa), arms: { L: lok(.36, 1.24, .1, [1, -.2, 0]), R: lok(.2, .56, .14) } }); orang({ P: RANI3, x: -1.35, y: hi(1), z: -.05, yaw: .15, t, face: fc(TD.se, TD.dd), arms: { L: lok(.13, .76, .26, [1, -.6, 0]), R: lok(.13, .76, .26, [1, -.6, 0]) } }); budi({ x: -.82, y: hi(2), z: 0, yaw: .2, t, face: fc(TD.se, TD.eh), arms: { L: lok(.2, .56, .14), R: lok(.36, 1.24, .1, [1, -.2, 0]) } }); } });
  if (t > TD.di - .05 && t < TD.se) { pijar(ctx, T.ujung, t, 1, 80); percik(ctx, T.ujung, t, 1, { n: 14, s: .8 }); }
  tag(ctx, 'JAM 12!', win(t, TD.ja - .1, TD.ke - .12), '#ffd23a', 540, 290, 150); tag(ctx, 'YANG TERAKHIR', win(t, TD.ke, TD.se - .1), '#ffffff', 540, 290, 116, .03); tag(ctx, 'NGITUNG MUNDUR', win(t, TD.se, TD.ti - .1), '#ffffff', 540, 290, 104); [[TD.ti, TD.dd, '3'], [TD.dd, TD.sa, '2'], [TD.sa, TD.eh, '1']].forEach(([a, b, s]) => { if (t >= a - .06 && t < b - .06) hitungan(ctx, s, inv(a - .05, a + .1, t), '#ffd23a', 1 - clamp((t - a) / .3), { s: 1.3 }); });
});
SH(TD.eh - .06, ENDT, {}, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

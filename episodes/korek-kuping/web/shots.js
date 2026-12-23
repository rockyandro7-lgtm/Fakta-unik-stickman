// ---------- Mitos Rumahan: "Kuping dikorek tiap hari, kok makin budek?" (VERSI 3D, ~58,8 dtk, tanpa CTA) ----------
// Bentuk cerita ke-52 "dibersihin malah mampet": bukti palsu (kapasnya kotor, berarti berhasil) -> makin dalem -> makin budek (TV mentok, garam jadi ayam),
// pembanding Rani yang nggak pernah ngorek. Jawaban: yang nempel di kapas cuma sedikit, sisanya kedorong; kuping bersih sendiri. Analogi: eskalator naik.
// Loop: seminggu kemudian normal lagi, tapi begitu gatal sedikit tangannya balik ke cotton bud (hookScene waktu negatif).
const BPK = [.12, .05], NK = [-.52, .0];
const ruangK = (t, k = {}) => ruang3d(t, Object.assign({ hujan: 0, colok: true, karpetX: .3 }, k));
// Budi mengorek kuping sisi s. o: { x, z, yaw, dalam, face, tilt, dua (dua tangan), amp, f (kecepatan), pj }
function ngorek(o) {
  const t = o.t, s = o.s || -1, gs = Math.sin(t * (o.f || 15)) * (o.amp == null ? .022 : o.amp), dl = (o.dalam || .04) + gs, pj = o.pj || .3, pt = Math.sin(t * (o.f || 15) * .5) * .035;
  const hd = { yaw: o.headYaw || 0, pitch: o.headPitch || 0, tilt: (o.tilt == null ? .16 : o.tilt) + pt }, lg = lenganK(s, (pj - dl) * .66, hd), k = s < 0 ? 'L' : 'R', arms = Object.assign({ L: [.3, -.12], R: [.3, -.12] }, o.arms, { [k]: o.arm ? camp(lg, o.arm[0], o.arm[1]) : lg });
  if (o.dua) arms[s < 0 ? 'R' : 'L'] = o.dua;
  const B = orangK(Object.assign({}, o, { arms, headYaw: hd.yaw, headPitch: hd.pitch, headTilt: hd.tilt, kup: { merah: { [k]: o.merah || 0 } } }));
  if (o.korek !== false) B.K = korekDiKuping(B, s, dl, { pj, kotor: o.kotor || 0 }); return B;
}

// ===== 0 HOOK: Budi udah ngorek kuping 5 kali, malah makin budek. =====
const K0 = { ng: wt(0, 'ngorek'), li: wt(0, '5'), ma: wt(0, 'malah'), bu: wt(0, 'budek') };
const N12 = { se: ls(12) - ENDT, no: wt(12, 'normal') - ENDT, ta: wt(12, 'tapi') - ENDT, ga: wt(12, 'gatal') - ENDT, sd: wt(12, 'sedikit') - ENDT };
function hookScene(ctx, lt) {
  const te = lt + 80, neg = lt < 0, [bx, bz] = BPK;
  const cam = goyang(kam(lt, [[-6, camS(.0, .45, .02)], [N12.ta, camS(-.08, .5, .03), ease], [N12.sd, camS(-.12, .5, .04), ease], [0, camS(.0, .82, .08), ease], [K0.li, camS(-.02, .85, .08), ease], [K0.ma, camS(.02, .6, .04), ease], [K0.ma + .5, camS(.36, .22, .02), ease], [K0.bu - .1, camS(.37, .22, .02), ease], [ls(1), camS(.38, .28, .02), ease]]), lt, [K0.ma + .35, K0.ma + .8], .01);
  const amb = easeInOut(inv(N12.sd - .25, N12.sd + .1, lt)), masuk = easeInOut(inv(-.34, -.02, lt)), hah = easeOut(inv(K0.bu - .15, K0.bu + .15, lt)), gr = win(lt, N12.ga - .15, N12.sd - .1);
  const fB = EM(lt, [[-9, 'lega'], [N12.no, 'bangga'], [N12.ga - .1, 'curiga', { look: [-.7, .1] }], [-.45, 'licik', { look: [-.8, .3] }], [.2, 'meringis', { eyes: 'flinch', look: [-.5, 0] }], [K0.li, 'ngeden', { eyes: 'half', look: [-.6, 0] }], [K0.bu - .1, 'curiga', { mouth: 'o', look: [.8, 0] }]], 1);
  if (lt >= -.12 && lt < .8) { fB.eyes = 'half'; }
  const lari = easeInOut(inv(K0.li + .5, K0.ma + .25, lt)), ix = lerp(2.2, .84, lari), fI = EM(lt, [[0, 'ngeden', { look: [-.7, 0] }], [K0.ma + .2, 'ngeden', { mouth: 'o', look: [-.8, 0] }]], 2); fI.talk = lt > K0.ma + .3 ? .5 + .5 * Math.abs(Math.sin(lt * 15)) : 0;
  let B, I;
  draw3d(ctx, cam, () => {
    ruangK(te); const J = nakas3(NK[0], NK[1], { bekas: neg ? 0 : 1 + nHit(lt, [.12, .3, .5, .7]) });
    const jar = V3.add(J.wadah, [.02, .06, .04]);
    if (neg) {   // santai -> gatal, garuk pakai telunjuk -> ambil cotton bud -> masuk ke kuping
      const garuk = lenganK(-1, .05 + Math.sin(te * 26) * .012, { tilt: .1 }), a0 = camp(lok(.3, .95 + Math.sin(te * 5) * .04, .25, [.8, -.6, 0]), garuk, easeInOut(inv(N12.ga - .2, N12.ga + .1, lt))), a1 = camp(a0, ke(jar), amb);
      const hd = { tilt: .1 * gr + .16 * masuk }, dl = .04, lg = lenganK(-1, (.3 - dl) * .66, hd);
      B = orangK({ x: bx, z: bz, yaw: -.05, t: te, face: fB, bob: Math.sin(te * 4) * .004, headTilt: hd.tilt, headYaw: -.25 * amb * (1 - masuk), arms: { L: camp(a1, lg, masuk), R: lt < N12.ta ? camp([.3, -.12], lok(.36, 1.05, .2, [.8, -.6, 0]), win(lt, N12.no - .1, N12.ta)) : [.3, -.12] } });
      if (amb > .9 && masuk < .95) { const h = B.hand.L; korek3(V3.add(h, [-.1, -.03, .05]), V3.add(h, [.18, .05, -.05])); } else if (masuk >= .95) korekDiKuping(B, -1, dl, {});
    } else {
      B = ngorek({ x: bx, z: bz, yaw: -.05 + .12 * hah, t: te, tt: lt, face: fB, dalam: .04, amp: .026 * (1 - hah), f: 17, tilt: .16 - .1 * hah, headYaw: .3 * hah, kotor: 0, hop: [], merah: inv(0, 2.5, lt) * .8, arms: { R: hah > 0 ? camp([.3, -.12], lenganK(1, .06, { yaw: .3, tilt: .06 }), hah) : [.3 + .12 * Math.sin(te * 17), -.35] } });
      if (lt > K0.li + .4) I = orangK(Object.assign({ x: ix, z: -.08, yaw: lerp(-1.1, -.62, lari), t: te, face: fI, headYaw: -.1, walk: { dist: 2.2 - ix, w: 1 - inv(K0.ma, K0.ma + .25, lt), amp: .4 }, bob: lt > K0.ma + .3 ? -Math.abs(Math.sin(lt * 12)) * .012 : 0, arms: { L: camp([.4, -.3], lok(.27, .97, .42, [.9, -.7, 0]), lari), R: camp([.4, -.3], lok(.34, .72, .16), lari) } }, { P: IBU3 }));
    }
  });
  if (I && lt > K0.ma + .3) { const h = kepalaScr(I.head); scr(ctx, c => gelArah(c, h[0] - h[2] * .55, h[1] + h[2] * .3, Math.PI, 1, lt, '255,120,90', 4, 300, 60)); }
  // hitungan + tulisan
  if (!neg) { hitungan(ctx, Math.min(5, 1 + nHit(lt, [.3, .6, .9, K0.li - .02])) + 'X', win(lt, -.05, K0.ma - .05), '#ffd23a', 0, { x: 760, y: 330 }); }
  sfxS(ctx, 'BUDIII!', 610, 360, 150, win(lt, K0.ma + .3, K0.bu + .1), '#ff9a6a', -.07);
  tag(ctx, 'HAH?', win(lt, K0.bu + .08, ls(1) + .2), '#9fd3ff', 420, 330, 150);
  tag(ctx, 'NORMAL LAGI', win(lt, N12.no - .1, N12.ta), '#7cf0a0', 540, 300, 112);
  if (B && gr > 0) { const h = kepalaScr(B.head); scr(ctx, c => { for (const [dx, dy, r] of [[-1.45, -.35, -.5], [-1.6, 0, 0], [-1.45, .35, .5]]) { const q = 1 + .15 * Math.sin(lt * 20 + r * 4); line(c, h[0] + dx * h[2] * .92, h[1] + dy * h[2] * .8, h[0] + dx * h[2] * 1.12 * q, h[1] + dy * h[2] * q, 11, '#ff7a5a'); } }); }
  tag(ctx, 'GATAL DIKIT', win(lt, N12.ga - .05, -.1), '#ff9a6a', 540, 300, 112);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Padahal tiap dikorek, di kapasnya nempel kotoran. Berarti berhasil, kan? =====
const K1 = { ti: wt(1, 'tiap'), ka: wt(1, 'kapasnya'), ko: wt(1, 'kotoran'), be: wt(1, 'berarti'), br: wt(1, 'berhasil') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(1), camS(-.02, .75, .06)], [K1.ka - .35, camS(-.05, .85, .06), ease], [K1.ko - .1, [-.02, 1.12, 2.0, .05, .98, .3, 40], ease], [K1.be - .1, [.0, 1.12, 1.95, .05, .98, .3, 40], ease], [K1.br, camS(.02, .8, .06), ease], [ls(2), camS(.02, .88, .06), ease]]);
  const cb = easeInOut(inv(K1.ka - .55, K1.ka + .05, t)), fB = EM(t, [[ls(1), 'ngeden', { eyes: 'half', look: [-.6, 0] }], [K1.ka - .3, 'takjub', { look: [-.1, .7] }], [K1.be, 'bangga']], 3); let U;
  draw3d(ctx, cam, () => { ruangK(t); nakas3(NK[0], NK[1], { bekas: 5 });
    if (cb <= 0) ngorek({ x: .12, z: .05, yaw: -.05, t, face: fB, f: 16, amp: .026, merah: .5 });
    else { const h = V3.add([.0, .86, .55], [Math.sin(t * 2) * .004, Math.sin(t * 2.6) * .006, 0]), lg = lenganK(-1, .17, { tilt: .1 }), B = orangK({ x: .12, z: .05, yaw: -.05, t, face: fB, headPitch: .12 * (1 - inv(K1.be, K1.br, t)), headTilt: .1 * (1 - cb), arms: { L: camp(lg, ke(V3.add(h, [-.13, -.08, 0])), cb), R: camp([.3, -.12], lok(.32, 1.12, .3, [.8, -.6, 0]), easeOut(inv(K1.be, K1.br, t))) }, kup: { merah: { L: .5 } } });
      const p = B.hand.L; U = V3.add(p, [.2, .16, .02]); korek3(V3.add(p, [-.07, -.055, 0]), U, { kotor: 1, r: 1.35 }); } });
  if (U) { const a = G3.project(U), k = win(t, K1.ko - .35, K1.be); if (k > 0) scr(ctx, c => { const r = 120 + Math.sin(t * 9) * 8; circle(c, a[0], a[1], r * backOut(clamp(k))); c.lineWidth = 26; c.strokeStyle = INK; c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ffd23a'; c.stroke(); }); }
  tag(ctx, 'ADA KOTORANNYA', win(t, K1.ka, K1.be - .05), '#ffd23a', 540, 300, 96);
  tag(ctx, 'BERHASIL?', win(t, K1.br - .1, ls(2) + .2), '#7cf0a0', 540, 300, 124); centangS(ctx, 860, 520, 78, win(t, K1.br, ls(2) + .3));
});

// ===== 2 Kata Budi: "Kurang dalem, nih." Besoknya dikorek lebih dalem lagi. =====
const K2 = { ku: wt(2, 'kurang'), be: wt(2, 'besoknya'), di: wt(2, 'dikorek'), le: wt(2, 'lebih'), la: wt(2, 'lagi') };
SH(ls(2), K2.be - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(2), camS(.05, .7, .05)], [K2.be, camS(.03, .92, .07), ease]]), fB = bicara(EM(t, [[ls(2), 'curiga', { look: [-.3, .6] }], [K2.ku, 'licik', { look: [-.2, .5] }]], 4), t, K2.ku - .05, K2.be);
  draw3d(ctx, cam, () => { ruangK(t); nakas3(NK[0], NK[1], { bekas: 5 });
    const B = orangK({ x: .12, z: .05, yaw: -.08, t, face: fB, headPitch: .1, arms: { L: ke([-.12, .72 + Math.sin(t * 3) * .01, .5]), R: camp([.3, -.12], lok(.36, .98, .28, [.9, -.6, 0]), easeOut(inv(ls(2), K2.ku, t))) }, kup: { merah: { L: .5 } } });
    const p = B.hand.L; korek3(V3.add(p, [-.07, -.055, 0]), V3.add(p, [.17, .14, .02]), { kotor: 1, r: 1.2 }); });
  tag(ctx, 'KURANG DALEM', win(t, K2.ku - .05, K2.be + .2), '#ff9a6a', 540, 300, 108);
});
SH(K2.be - .06, ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const dl = lerp(.05, .2, easeInOut(inv(K2.di, K2.la, t))), cam = goyang(kam(t, [[K2.be - .06, camS(.02, .75, .06)], [K2.le, camS(-.06, 1.0, .1), ease], [ls(3), camS(-.08, 1.1, .12), ease]]), t, [K2.le, K2.la], .012);
  const fB = EM(t, [[K2.be - .1, 'bangga', { look: [-.6, 0] }], [K2.di, 'ngeden', { eyes: 'half', sweat: 1, look: [-.7, 0] }], [K2.le + .1, 'meringis', { eyes: 'flinch', sweat: 1 }]], 5);
  draw3d(ctx, cam, () => { ruangK(t); nakas3(NK[0], NK[1], { bekas: 5, n: 4 });
    ngorek({ x: .12, z: .05, yaw: -.12, t, face: fB, dalam: dl, amp: .02, f: 19, tilt: .2, merah: .5 + .5 * inv(K2.di, K2.la, t), arms: { R: lok(.36, 1.05 + Math.sin(t * 19) * .03, .25, [.8, -.6, 0]) } }); });
  tag(ctx, 'BESOKNYA', win(t, K2.be, K2.di + .1), '#9fd3ff', 540, 300, 118);
  tag(ctx, 'LEBIH DALEM', win(t, K2.le - .15, ls(3) + .2), '#ff9a6a', 540, 300, 122, .04);
});

// ===== 3 Suara TV udah mentok, Budi masih bilang kurang keras. =====
const K3 = { tv: wt(3, 'tv'), me: wt(3, 'mentok'), bu: wt(3, 'budi'), ku: wt(3, 'kurang'), ke: wt(3, 'keras') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const kv = lerp(.3, 1, easeInOut(inv(ls(3), K3.me, t))), cam = goyang(kam(t, [[ls(3), [-.3, 1.3, 1.75, -.42, .95, -.6, 40]], [K3.me, [-.26, 1.3, 1.9, -.38, .95, -.6, 40], ease], [K3.bu + .25, [.24, 1.45, 3.35, .2, .98, -.4, 40], ease], [ls(4), [.26, 1.42, 3.15, .22, .98, -.4, 40], ease]]), t, deret(K3.me, 6, .42), .007);
  const fB = bicara(EM(t, [[ls(3), 'datar', { look: [-.8, 0] }], [K3.bu, 'curiga', { look: [-.7, 0] }], [K3.ku - .05, 'cemas', { sweat: 0, look: [-.8, 0] }]], 6), t, K3.ku - .05, ls(4)); let B;
  draw3d(ctx, cam, () => { ruangK(t, { sofa: false, karpetX: .5 }); tv3d(-.42, -.72, .32, { t, vol: kv, getar: kv * 1.4, isi: (c, w, h) => isiTV(c, w, h, t) });
    B = orangK({ x: .62, z: -.05, yaw: -.55, t, face: fB, headYaw: -.1, headTilt: -.1, arms: { L: lok(.24, 1.0 + (Math.sin(t * 16) > 0 ? .012 : 0), .5), R: lenganK(1, .06, { yaw: -.1, tilt: -.1 }) } });
    const h = B.hand.L; G3.add({ mesh: G3.mesh.rbox(.055, .04, .2, .015), M: M4.chain(M4.T(V3.add(h, [-.02, .035, .04])), M4.RY(-.75)), col: '#2c3350', line: .008 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(V3.add(h, [-.03, .06, .06])), M4.S(.013)), col: '#ff4a3a', recv: false }); });
  const a = G3.project([-.05, .85, -.55]); scr(ctx, c => gelArah(c, a[0], a[1], -.1, kv, t, '255,225,90', 4, 330, 60));
  tag(ctx, 'VOLUME MENTOK', win(t, K3.me - .15, K3.bu + .1), '#ffd23a', 540, 300, 100);
  tag(ctx, 'KURANG KERAS', win(t, K3.ku - .05, ls(4) + .2), '#ff9a6a', 540, 300, 112, .04);
});

// ===== 4 Disuruh Ibu beli garam, pulangnya bawa ayam. =====
const K4 = { ib: wt(4, 'ibu'), be: wt(4, 'beli'), ga: wt(4, 'garam'), pu: wt(4, 'pulangnya'), ba: wt(4, 'bawa'), ay: wt(4, 'ayam') };
const dapurK = t => { dapur3d(t); kulkas3d({ t }); };
SH(ls(4), K4.pu - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(4), camS(.55, .3, .02)], [K4.pu, camS(.5, .45, .02), ease]]), fI = bicara(EM(t, [[ls(4), 'netral', { look: [-.7, 0] }], [K4.be, 'ngeden', { mouth: 'smile', look: [-.7, 0] }]], 7), t, K4.ib - .05, K4.pu), fB = EM(t, [[ls(4), 'curiga', { look: [.7, 0] }], [K4.ga, 'bangga', { eyes: 'normal', look: [.6, -.2] }]], 8);
  draw3d(ctx, cam, () => { dapurK(t);
    orangK({ x: .1, z: -.05, yaw: .5, t, face: fB, headPitch: K4.ga < t ? Math.sin((t - K4.ga) * 14) * .1 : 0, arms: { R: lenganK(1, .06, {}), L: camp([.3, -.12], lok(.26, 1.08, .3, [.8, -.6, 0]), inv(K4.ga, K4.ga + .2, t)) } });
    const I = orangK(Object.assign({ x: .98, z: -.1, yaw: -.55, t, face: fI, arms: { L: lok(.3, .92 + Math.sin(t * 9) * .02, .45), R: [.35, -.2] } }, { P: IBU3 })); jari3(I.hand.L, [-1, .3, .2]); });
  tag(ctx, 'BELI GARAM', 0);
  const kb = win(t, K4.be - .12, K4.pu + .2); if (kb > 0) scr(ctx, c => gelembung(c, 560, 360, 190, kb, [760, 610], d => { d.fillStyle = '#cfeeff'; d.fillRect(300, 120, 520, 520); garam2(d, 560, 368, 1.15); }));
});
SH(K4.pu - .06, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[K4.pu - .06, camS(.5, .3, .02)], [K4.ay, camS(.48, .55, .04), ease], [ls(5), camS(.46, .62, .04), ease]]), lr = easeOut(inv(K4.pu - .1, K4.ba + .1, t)), bx = lerp(-1.1, .12, lr);
  const fB = EM(t, [[K4.pu - .1, 'bangga'], [K4.ay, 'bangga', { mouth: 'grin' }]], 9), fI = EM(t, [[K4.pu - .1, 'netral', { look: [-.7, .1] }], [K4.ba + .15, 'kaget', { look: [-.8, .2] }]], 10);
  draw3d(ctx, cam, () => { dapurK(t); const ay = [bx + .16, .56 + Math.sin(t * 11) * .012, .34];
    orangK({ x: bx, z: -.02, yaw: lerp(1.0, .3, lr), t, face: fB, walk: { dist: bx + 1.1, w: 1 - inv(K4.ba - .1, K4.ba + .1, t), amp: .4 }, arms: { L: ke([ay[0] - .14, ay[1] + .1, ay[2] + .1], [.8, -.7, .1]), R: ke([ay[0] + .12, ay[1] + .08, ay[2] + .06], [.8, -.7, .1]) } });
    ayam3d(M4.chain(M4.T(ay), M4.RY(-.35), M4.S(1.05)), { t, kepak: win(t, K4.ba, ls(5) + .3) * (.4 + .6 * Math.abs(Math.sin(t * 3))), gantung: 1, kepala: [Math.sin(t * 5) * .5, Math.max(0, Math.sin(t * 8)) * .6] });
    orangK(Object.assign({ x: .98, z: -.12, yaw: -.55, t, tt: t, hop: [K4.ay - .05], hopH: .12, hopArm: .5, face: fI, arms: { L: lok(.13, 1.02, .36), R: lok(.13, .99, .36) } }, { P: IBU3 })); });
  tag(ctx, 'MALAH AYAM', win(t, K4.ay - .1, ls(5) + .2), '#ffd23a', 540, 300, 120);
  sfxS(ctx, 'PETOK!', 640, 470, 104, win(t, K4.ay + .1, ls(5) + .2), '#fff', -.12);
});

// ===== 5 Rani malah nggak pernah ngorek sama sekali. Dibisikin dari dapur aja, dia nengok. =====
const K5 = { ng: wt(5, 'nggak'), pe: wt(5, 'pernah'), di: wt(5, 'dibisikin'), da: wt(5, 'dapur'), dia: wt(5, 'dia'), ne: wt(5, 'nengok') };
SH(ls(5), K5.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(5), camS(.3, .6, .04)], [K5.di, camS(.3, .82, .06), ease]]), fR = EM(t, [[ls(5), 'netral'], [K5.ng, 'datar', { look: [-.4, .5] }], [K5.pe + .3, 'bangga']], 11); let p;
  draw3d(ctx, cam, () => { ruangK(t); const tl = easeOut(inv(K5.ng - .1, K5.pe + .1, t));
    const R = orangK(Object.assign({ x: .3, z: .05, yaw: -.05, t, face: fR, headTilt: .05 * Math.sin(t * 2), arms: { L: ke([.02, 1.02, .46]), R: camp([.3, -.12], lok(.3, 1.08, .3, [.8, -.6, 0]), tl) } }, { P: RANI3 })); const h = R.hand.L; korek3(V3.add(h, [-.05, -.08, 0]), V3.add(h, [.06, .2, .02]), { r: 1.2 }); p = V3.add(h, [.03, .12, .02]); });
  const a = G3.project(p); silangS(ctx, a[0] - 75, a[1] - 105, 76, win(t, K5.ng, K5.di + .2)); tag(ctx, 'NGGAK PERNAH', win(t, K5.ng, K5.di + .2), '#7cf0a0', 540, 300, 112);
});
SH(K5.di - .06, K5.dia - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[K5.di - .06, camS(.5, .4, .02)], [K5.dia, camS(.42, .75, .05), ease]]), fI = EM(t, [[K5.di - .1, 'licik', { mouth: 'o', look: [-.8, 0] }]], 12); fI.talk = .25 + .2 * Math.sin(t * 12); let I;
  draw3d(ctx, cam, () => { dapurK(t); I = orangK(Object.assign({ x: .62, z: .0, yaw: -.5, t, face: fI, lean: -.06, arms: { L: lok(.16, 1.16, .4, [.9, -.5, 0]), R: [.3, -.12] } }, { P: IBU3 })); });
  const h = kepalaScr(I.head); scr(ctx, c => { gelArah(c, h[0] - h[2] * .8, h[1] + h[2] * .4, Math.PI, .7, t * .7, '255,255,255', 3, 170, 20); text(c, 'psst... Rani...', 330, 640 + Math.sin(t * 3) * 6, 58, '#fff', INK, 9); });
  tag(ctx, 'BISIK-BISIK', win(t, K5.di, K5.dia), '#9fd3ff', 540, 300, 112);
});
SH(K5.dia - .06, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const nk = easeOut(inv(K5.ne - .1, K5.ne + .08, t)), cam = kam(t, [[K5.dia - .06, camS(.3, .8, .06)], [ls(6), camS(.28, 1.0, .08), ease]]), fR = EM(t, [[K5.dia - .1, 'netral', { look: [.4, .3] }], [K5.ne - .06, 'takjub', { look: [-.7, 0] }]], 13); let R;
  draw3d(ctx, cam, () => { ruangK(t); R = orangK(Object.assign({ x: .32, z: .05, yaw: .15 - .15 * nk, t, tt: t, face: fR, headYaw: lerp(.45, -.55, nk), arms: { L: [.3, -.12], R: [.3, -.12] }, kup: { gerak: { L: Math.sin(t * 40) * .25 * (1 - nk) } } }, { P: RANI3 })); });
  const h = kepalaScr(R.head); scr(ctx, c => { const k = win(t, K5.ne - .05, ls(6) + .2); if (k > 0) popText(c, '!', h[0] - h[2] * 1.45, h[1] - h[2] * .6, 210, k, '#ffd23a', INK, -.15); });
  tag(ctx, 'KEDENGERAN', win(t, K5.ne - .05, ls(6) + .2), '#7cf0a0', 540, 300, 120);
});

// ===== 6 Akhirnya Ibu nyenterin kuping Budi. Kotorannya udah numpuk, jadi sumbat. =====
const K6 = { ib: wt(6, 'ibu'), ny: wt(6, 'nyenterin'), ku: wt(6, 'kuping'), ko: wt(6, 'kotorannya'), nu: wt(6, 'numpuk'), ja: wt(6, 'jadi'), su: wt(6, 'sumbat') };
SH(ls(6), K6.ko - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(6), camS(.42, .3, .02)], [K6.ny, camS(.4, .5, .05), ease], [K6.ko, camS(.32, .95, .1), ease]]), ny = easeOut(inv(K6.ny - .1, K6.ny + .12, t)); let B, I, S;
  const fB = EM(t, [[ls(6), 'cemas', { sweat: 0, look: [.6, 0] }], [K6.ku - .1, 'curiga', { look: [.5, -.2] }]], 14), fI = EM(t, [[ls(6), 'curiga', { look: [-.8, 0] }], [K6.ku, 'kaget', { look: [-.8, .1] }]], 15);
  draw3d(ctx, cam, () => { ruangK(t);
    B = orangK({ x: .05, z: .05, yaw: .1, t, face: fB, headTilt: -.1, arms: { L: [.3, -.12], R: [.3, -.12] }, kup: { merah: { R: .6 } } }); const kp = M4.pt(B.HM, titikK(1, .0));
    const p = V3.add(kp, [.3, -.24, .3]); I = orangK(Object.assign({ x: .9, z: -.14, yaw: -.6, t, face: fI, headYaw: -.1, arms: { L: camp([.35, -.2], ke(V3.add(p, [.05, -.04, .02]), [.6, -.9, .1]), easeOut(inv(ls(6), K6.ib, t))), R: [.3, -.12] } }, { P: IBU3 }));
    S = { s: senter3(V3.add(I.hand.L, [-.04, .03, 0]), kp).ujung, k: kp }; });
  const a = G3.project(S.s), b = G3.project(S.k); malam(ctx, .32 + .1 * ny, { col: '#6a74c4', glow: ny > 0 ? [[b[0], b[1], 250, .55 * ny, '255,235,160']] : [] });
  if (ny > 0) scr(ctx, c => { c.globalCompositeOperation = 'lighter'; const d = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(d), nyy = Math.cos(d), g = c.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, `rgba(255,240,170,${.65 * ny})`); g.addColorStop(1, `rgba(255,240,170,${.2 * ny})`); path(c, [[a[0] + nx * 14, a[1] + nyy * 14], [b[0] + nx * 62, b[1] + nyy * 62], [b[0] - nx * 62, b[1] - nyy * 62], [a[0] - nx * 14, a[1] - nyy * 14]]); c.fillStyle = g; c.fill(); });
  tag(ctx, 'DISENTERIN', win(t, K6.ny - .05, K6.ko + .1), '#ffd23a', 540, 300, 118);
});
SH(K6.ko - .08, ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[K6.ko - .08, { x: 540, y: 900, z: .95 }], [K6.ja, { x: 540, y: 880, z: 1.25 }, ease], [ls(7), { x: 540, y: 870, z: 1.4 }, ease]], 1.5); applyCam(ctx, cam, 1);
  bgSinar(ctx, '#7d88c8', '#3d4684', t);
  kupingBesar(ctx, 550, 830, 1.12, t, { sinar: .9, sumbat: inv(K6.ko, K6.ja + .15, t), f: EM(t, [[K6.ko, 'sombong'], [K6.su - .1, 'licik']], 16) });
  tag(ctx, 'NUMPUK', win(t, K6.nu - .1, K6.ja - .02), '#ffd23a', 540, 270, 130); tag(ctx, 'JADI SUMBAT', win(t, K6.ja, ls(7) + .2), '#ff9a6a', 540, 270, 124, .04);
});

// ===== 7 Jadi begini. Yang nempel di kapas itu cuma sedikit. Sisanya kedorong makin dalam. =====
const K7 = { be: wt(7, 'begini'), ne: wt(7, 'nempel'), ka: wt(7, 'kapas'), cu: wt(7, 'cuma'), sd: wt(7, 'sedikit'), si: wt(7, 'sisanya'), ke: wt(7, 'kedorong'), dl: wt(7, 'dalam') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 540, y: 900, z: .92 }], [K7.ka, { x: 420, y: 890, z: 1.05 }, ease], [K7.cu, { x: 320, y: 880, z: 1.35 }, ease], [K7.si, { x: 420, y: 890, z: 1.1 }, ease], [K7.dl, { x: 600, y: 900, z: 1.12 }, ease], [ls(8), { x: 610, y: 900, z: 1.16 }, ease]], 1.5); applyCam(ctx, cam, 1);
  // gumpalan awal di 470; bud masuk menyentuh, ditarik ke luar membawa sedikit, lalu masuk lagi mendorong
  const x1 = kf(t, [[ls(7), [40]], [K7.ne - .2, [40]], [K7.ka - .05, [410], ease], [K7.cu - .1, [235], ease], [K7.si, [235]], [K7.ke - .05, [430], ease], [K7.dl + .25, [610], ease], [ls(8), [610]]])[0], dor = Math.max(0, x1 - 410);
  liangKuping(ctx, t, { fg: EM(t, [[ls(7), 'netral', { look: [-.6, 0] }], [K7.ke, 'cemas', { look: [-.8, 0] }]], 17) });
  const bx = 482 + dor; blobK(ctx, bx, lkY(bx) + 36, 74, 66 + dor * .06, EM(t, [[ls(7), 'netral', { look: [-.7, 0] }], [K7.ka - .1, 'curiga', { look: [-.8, 0] }], [K7.ke, 'ngeden', { look: [-.7, 0] }]], 18), t, 2); for (const [dx, dy, r] of [[58, 78, 26], [-40, 84, 20], [96, 60, 18]]) blobK(ctx, bx + dx + 10, lkY(bx) + dy, r, r * .85, null, t, dx);
  korek2(ctx, x1, lkY(Math.max(LK.x0, x1)) + 26, { kotor: t > K7.ka ? 1 : 0 });
  tag(ctx, 'CUMA SEDIKIT', win(t, K7.cu - .1, K7.si - .05), '#7cf0a0', 540, 290, 112); tag(ctx, 'SISANYA KEDORONG', win(t, K7.ke - .1, ls(8) + .2), '#ff9a6a', 540, 290, 92, .04);
  const kp = win(t, K7.ke, ls(8) + .2); if (kp > 0) panahTebal(ctx, 560, 650 + Math.sin(t * 9) * 5, 0, 240 * easeOut(kp), '#ff5a3c', 50);
});

// ===== 8 Didorong tiap hari, lama-lama jalannya ketutup. Suaranya nggak bisa lewat. =====
const K8 = { ti: wt(8, 'tiap'), la: wt(8, 'lamalama'), ke: wt(8, 'ketutup'), su: wt(8, 'suaranya'), ng: wt(8, 'nggak'), le: wt(8, 'lewat') };
const DR8 = [ls(8) + .05, ls(8) + .6, ls(8) + 1.15, ls(8) + 1.7, ls(8) + 2.2];
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const n = nHit(t, DR8), cam = shCam(CKS(t, [[ls(8), { x: 560, y: 900, z: 1.05 }], [K8.ke, { x: 610, y: 900, z: 1.16 }, ease], [K8.su, { x: 480, y: 900, z: 1.02 }, ease], [ls(9), { x: 490, y: 900, z: 1.06 }, ease]], 1.5), hitShake(t, DR8, 9)); applyCam(ctx, cam, 1);
  let q = 0; for (const h of DR8) { const d = t - h; if (d > -.2 && d < .3) q = Math.max(q, d < 0 ? 1 + d / .2 : 1 - d / .3); }
  const g = inv(DR8[0], DR8[4] + .1, t), w = lerp(70, 170, g), h8 = lerp(66, 128, g), px = lerp(640, 690, g), tj = t > K8.su - .1, xb = tj ? lerp(420, -60, easeInOut(inv(K8.ke + .3, K8.su, t))) : lerp(330, px - w * .94, q);
  liangKuping(ctx, t, { fg: EM(t, [[ls(8), 'cemas', { look: [-.8, 0] }], [K8.ke, 'datar', { eyes: 'half' }], [K8.ng, 'datar', { eyes: 'closed' }]], 19) });
  blobK(ctx, px, lkY(px) + lerp(36, 0, g), w, h8, EM(t, [[ls(8), 'ngeden', { look: [-.7, 0] }], [K8.ke - .05, 'sombong'], [K8.ng, 'licik', { look: [-.8, 0] }]], 20), t, 2);
  if (xb > -50) korek2(ctx, xb, lkY(Math.max(LK.x0, xb)) + 12, { kotor: 1 });
  // suara: not dan gelombang mental di sumbat
  if (t > K8.su - .05) for (let i = 0; i < 5; i++) { const p = ((t - K8.su) * .85 + i / 5) % 1, xs = px - w - 40, go = p < .55, u = go ? p / .55 : (p - .55) / .45, X = go ? lerp(-60, xs, easeIn(u)) : lerp(xs, xs - 330, easeOut(u)), Y = lkY(clamp(X, LK.x0, 850)) + (go ? (i % 3 - 1) * 46 : (i % 3 - 1) * 46 - 250 * u * (i % 2 ? 1 : -.8)); if ((t - K8.su) * .85 + i / 5 < 1 && i > 0 && p < i / 5) continue; ctx.save(); ctx.globalAlpha = go ? 1 : 1 - u; ctx.translate(X, Y); ctx.rotate(go ? Math.sin(t * 9 + i) * .15 : u * 3); text(ctx, i % 2 ? '♪' : '♫', 0, 0, 110, '#5a4fd6', '#fff', 12); ctx.restore(); }
  scr(ctx, c => { if (t < K8.ke - .1) hitungan(ctx, 'HARI ' + Math.min(5, Math.max(1, n)), win(t, ls(8), K8.ke - .1), '#ffd23a', 0, { y: 300 }); });
  tag(ctx, 'KETUTUP', win(t, K8.ke - .05, K8.su - .05), '#ff9a6a', 540, 290, 134); tag(ctx, 'SUARA MENTAL', win(t, K8.ng - .1, ls(9) + .2), '#9fd3ff', 540, 290, 110, .04);
});

// ===== 9 Padahal kuping itu bersih sendiri. Kotorannya jalan pelan-pelan ke luar. =====
const K9 = { ku: wt(9, 'kuping'), be: wt(9, 'bersih'), se: wt(9, 'sendiri'), ko: wt(9, 'kotorannya'), ja: wt(9, 'jalan'), pe: wt(9, 'pelanpelan'), lu: wt(9, 'luar') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 560, y: 900, z: 1.05 }], [K9.ko, { x: 480, y: 900, z: 1.0 }, ease], [ls(10), { x: 340, y: 910, z: 1.08 }, ease]], 1.5); applyCam(ctx, cam, 1); const jl = (t - ls(9)) * .55;
  liangKuping(ctx, t, { jalan: jl * 1.6, getar: .3, fg: EM(t, [[ls(9), 'lega'], [K9.ko, 'bangga', { eyes: 'normal', look: [-.7, .2] }]], 21) });
  for (let i = 0; i < 4; i++) { const x = 760 - i * 175 - (t - ls(9)) * 78, f = x < LK.x0 - 30, Y = lkY(Math.max(x, LK.x0)) + lkH(Math.max(x, LK.x0)) - 40, fall = f ? Math.max(0, LK.x0 - 30 - x) : 0; if (x > -400) blobK(ctx, x, (f ? LK.y + LK.h + 78 : Y) + fall * fall * .035, 46, 38, i % 2 ? Object.assign({}, EXPR.lega) : Object.assign({}, EXPR.netral, { look: [-.8, 0] }), t, i + 1); }
  for (let i = 0; i < 3; i++) { const p = (t * .6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI) * inv(K9.ja - .2, K9.ja + .1, t); panahTebal(ctx, 700 - i * 170 - p * 60 + 60, 690, Math.PI, 120, '#2fae6a', 38); ctx.restore(); }
  if (t < K9.ko) for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); text(ctx, i % 2 ? '♪' : '♫', lerp(0, 780, p), lkY(500) - 30 + Math.sin(t * 5 + i) * 24, 96, '#5a4fd6', '#fff', 11); ctx.restore(); }
  tag(ctx, 'BERSIH SENDIRI', win(t, K9.be - .05, K9.ko - .05), '#7cf0a0', 540, 290, 108); tag(ctx, 'JALAN KE LUAR', win(t, K9.ja, ls(10) + .2), '#ffd23a', 540, 290, 108, .04);
});

// ===== 10 Kayak eskalator naik, tapi Budi malah ngedorong barangnya balik ke bawah. =====
const KX = { es: wt(10, 'eskalator'), na: wt(10, 'naik'), ta: wt(10, 'tapi'), bu: wt(10, 'budi'), ng: wt(10, 'ngedorong'), ba: wt(10, 'balik'), bw: wt(10, 'bawah') };
SH(ls(10), ls(11), { tr: 'whip' }, (ctx, lt, t) => {
  const ce = (x, d, y) => [x + .12, y + .3, d, x, y, -.1, 40], cam = goyang(kam(t, [[ls(10), ce(-.18, 4.3, 1.1)], [KX.ta, ce(.02, 4.6, 1.3), ease], [KX.ng, ce(.0, 4.4, 1.34), ease], [ls(11), ce(-.12, 4.2, 1.3), ease]]), t, [KX.ng + .1, KX.bw], .012);
  const jl = (t - ls(10)) * 1.5, dor = easeInOut(inv(KX.ng - .1, KX.bw + .15, t)), batas = lerp(1.02, .52, dor), pB = batas + .3; let B;
  const fB = EM(t, [[ls(10), 'datar', { look: [-.6, .3] }], [KX.bu - .1, 'ngeden', { look: [-.7, .4] }], [KX.ng, 'ngeden', { sweat: 1, look: [-.7, .5] }]], 22), fK = i => EM(t, [[ls(10), 'lega'], [KX.ng, 'kaget', { look: [.7, -.4] }], [KX.ba, 'ngeden', { look: [.7, -.2] }]], 23 + i);
  draw3d(ctx, cam, () => { mal3(); eskalator3(t, jl);
    const nat = [0, 1, 2, 3].map(i => .86 - i * .27 + (t - KX.bu) * .16); let lim = batas; for (let i = 0; i < 4; i++) { const p = Math.min(nat[i], lim); lim = p - .185; if (p < -.22) continue; const q = eskPt(p); kotoran3(M4.chain(M4.T(q[0], Math.max(.17, q[1] + .125), q[2] + .02), M4.RZ(dor > 0 && dor < 1 ? Math.sin(t * 24 + i) * .05 : 0)), .125, fK(i), { id: i, t }); }
    const top = pB > 1.05, q = eskPt(Math.min(pB, 1.35)), y = top ? ESK.y1 : q[1] + .02; const h = eskPt(batas);
    B = orangK({ x: q[0] + .06, y, z: ESK.z + .02, yaw: lerp(-.25, -.75, inv(KX.bu - .2, KX.ng, t)), t, face: fB, lean: -.2 * dor, walk: { dist: t * .9, w: clamp(dor * 4) * (1 - inv(.9, 1, dor)) + (dor >= 1 ? .8 : 0), amp: .35 }, arms: { L: camp([.35, -.2], ke([h[0] + .14, h[1] + .2, .1]), inv(KX.bu, KX.ng, t)), R: camp([.35, -.2], ke([h[0] + .14, h[1] + .26, -.12]), inv(KX.bu, KX.ng, t)) } }); });
  tag(ctx, 'ESKALATOR NAIK', win(t, KX.es, KX.ta), '#7cf0a0', 540, 235, 98); tag(ctx, 'MALAH DIDORONG', win(t, KX.ng - .15, ls(11) + .2), '#ff9a6a', 540, 235, 98, .04);
  const a = G3.project(eskPt(.35)), kn = win(t, KX.es, KX.ng - .1), kt = win(t, KX.ng, ls(11) + .2); scr(ctx, c => { if (kn > 0) panahTebal(c, a[0] - 60, a[1] - 330, -.6, 210 * easeOut(kn), '#2fae6a', 50); if (kt > 0) panahTebal(c, a[0] + 110, a[1] - 420, Math.PI - .6, 220 * easeOut(kt), '#ff5a3c', 52); });
});

// ===== 11 Jadi cukup dilap bagian luarnya. Kalau udah mampet, biar dokter yang ambil. =====
const KY1 = { cu: wt(11, 'cukup'), di: wt(11, 'dilap'), lu: wt(11, 'luarnya'), ka: wt(11, 'kalau'), ma: wt(11, 'mampet'), bi: wt(11, 'biar'), dk: wt(11, 'dokter'), am: wt(11, 'ambil') };
SH(ls(11), KY1.ka - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kam(t, [[ls(11), camS(.08, .6, .05)], [KY1.lu, camS(.0, .95, .08), ease], [KY1.ka, camS(.0, 1.0, .08), ease]]), fB = EM(t, [[ls(11), 'netral', { look: [-.6, 0] }], [KY1.di, 'lega']], 28);
  draw3d(ctx, cam, () => { ruangK(t); const a = t * 7, hd = { tilt: .08 + .03 * Math.sin(a) }, B = orangK({ x: .12, z: .05, yaw: -.05, t, face: fB, headTilt: hd.tilt, arms: { L: lenganK(-1, .05, hd, { geser: [.0, Math.sin(a) * .035, Math.cos(a) * .025] }), R: [.3, -.12] } });
    G3.add({ mesh: G3.mesh.rbox(.15, .17, .05, .024), M: M4.chain(M4.T(V3.add(B.hand.L, [.035, 0, .01])), M4.RY(-.5), M4.RZ(Math.sin(a) * .2)), col: '#6fc1e8', line: .009, rim: .2 }); });
  tag(ctx, 'LUARNYA AJA', win(t, KY1.di - .1, KY1.ka + .2), '#7cf0a0', 540, 300, 116); centangS(ctx, 850, 520, 80, win(t, KY1.lu - .05, KY1.ka + .2));
});
SH(KY1.ka - .06, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const tr = easeInOut(inv(KY1.am - .12, KY1.am + .22, t)), dt = easeOut(inv(KY1.bi - .05, KY1.dk + .1, t)), cam = kam(t, [[KY1.ka - .06, camS(.16, .6, .06)], [KY1.dk, camS(.3, .5, .06), ease], [ls(12), camS(.3, .62, .08), ease]]); let B, P;
  const fB = EM(t, [[KY1.ka - .1, 'cemas', { sweat: 0, look: [.6, 0] }], [KY1.dk, 'curiga', { look: [.8, 0] }], [KY1.am + .12, 'lega']], 29);
  draw3d(ctx, cam, () => { ruangK(t); B = orangK({ x: .05, z: .05, yaw: .08, t, face: fB, headTilt: -.06, arms: { L: [.3, -.12], R: [.3, -.12] }, kup: { merah: { R: .4 * (1 - tr) } } });
    const k = M4.pt(B.HM, titikK(1, 0)), d = M4.dir(B.HM, arahK(1)); P = V3.add(k, V3.mul(d, .02 + .24 * tr + .5 * (1 - dt))); dokter3(P, [.8, .1, .3]); if (dt > .95) kotoran3(M4.chain(M4.T(P), M4.RY(.1)), lerp(.03, .07, tr), tr > .6 ? EXPR.kaget : null, { id: 9, t }); });
  tag(ctx, 'UDAH MAMPET?', win(t, KY1.ka, KY1.bi - .02), '#ff9a6a', 540, 300, 108); tag(ctx, 'KE DOKTER', win(t, KY1.dk - .1, ls(12) + .2), '#7cf0a0', 540, 300, 126, .04);
  const a = G3.project(P); sfxS(ctx, 'PLOP!', Math.min(a[0] + 40, 830), a[1] - 230, 120, win(t, KY1.am + .12, ls(12) + .2), '#fff', .1);
});

// ===== 12 Seminggu kemudian, kuping Budi normal lagi. Tapi baru gatal sedikit, -> loop =====
SH(ls(12), ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / FPS)));

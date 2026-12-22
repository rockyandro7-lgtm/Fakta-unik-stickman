// ---------- Mitos Rumahan: "Cegukan harus dikagetin biar hilang?" (VERSI 3D, ~66,6 dtk, tanpa CTA) ----------
// Bentuk cerita ke-50 "obat yang dapat nama": Budi cegukan, dikagetin Rani 3x pakai panci, tetap HIK. Minum air sambil nungging masuk hidung;
// lampu dimatiin + hantu sprei, Budi loncat ke atas kulkas, tetap HIK; yang kelima cuma "dor" pelan, cegukannya hilang ("manjur!").
// Gantian Rani cegukan (bakso buru-buru), dikagetin 5x nggak mempan; Ibu: "Tungguin aja", hilang sendiri.
// Jawaban: otot di bawah paru-paru kejang, pintu di tenggorokan nutup = hik; biasanya berhenti sendiri dalam beberapa menit, jadi cara terakhir
// yang kelihatan manjur. Analogi: klakson di lampu merah. Loop: "Tapi Rani tetap nggak percaya. Besoknya," -> hookScene waktu negatif.
const kam = (t, keys, sc) => { const c = kf(t, keys); return { eye: [c[0], c[1], c[2]], at: [c[3], c[4], c[5]], fov: c[6], shCenter: sc || [.6, .9, -.5] }; };
// kamera dapur: menatap titik x = cx dari depan (q = 0 jauh, 1 dekat), dy = geser tinggi
const camS = (cx0, q, dy = 0) => [cx0 + .15, lerp(1.4, 1.22, q) + dy, lerp(3.7, 2.3, q), cx0, lerp(.98, .88, q) + dy, -.4, 40];
const locW = (x, z, yaw, lx, ly, lz) => [x + lx * Math.cos(yaw) + lz * Math.sin(yaw), ly, z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
const bicara = (f, t, a, b) => Object.assign({}, f, { talk: talkAt(t, a, b) });
const jari3 = (hand, d, len = .075, r = .016) => { const e = V3.add(hand, V3.mul(V3.norm(d), len)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, e, r), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(r * 1.1)), col: INK, recv: false }); return e; };
const kepalaScr = head => { const a = G3.project(head), b = G3.project(V3.add(head, [0, .285, 0])); return [a[0], a[1], Math.abs(a[1] - b[1])]; };
const deret = (a, n, step) => Array.from({ length: n }, (_, i) => a + i * step);
const nHit = (t, hits) => hits.filter(h => t >= h).length;
const goyang = (cam, t, hits, amp = .014) => { let a = 0; for (const h of hits) { const d = t - h; if (d >= 0 && d < .22) a = Math.max(a, amp * (1 - d / .22)); } if (a) { const s = shake(t + 60, a, 1, 6); cam.eye = V3.add(cam.eye, [s[0], s[1], 0]); } return cam; };
const BD = [.34, -.2], RD = [1.27, -.24];     // posisi Budi (kiri) dan Rani (kanan)
const dapurC = (t, k = {}) => { dapur3d(t); kulkas3d(Object.assign({ t, mood: 'happy', look: .6 }, k)); };
const lerpA = (a, b, q) => a.map((v, i) => lerp(v, b[i], q));

// tokoh dengan cegukan (hik) dan lonjakan kaget (hop). tt = waktu kejadian, t = waktu gerak
function orang(o) {
  const tt = o.tt == null ? o.t : o.tt, j = hikJ(tt, o.hik), h = hopJ(tt, o.hop, o.hopW), H = o.hopH == null ? .2 : o.hopH;
  let f = o.face; if (h > .12 && o.kaget !== false) f = Object.assign({}, f, { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .2, talk: 0 }); else if (j > .22) f = Object.assign({}, f, { eyes: 'wide', mouth: 'o', browUp: 1, talk: 0, look: [0, -.2] });
  const A0 = o.arms || {}, up = h * (o.hopArm == null ? 1 : o.hopArm), arms = {};
  for (const k of ['L', 'R']) { const a = A0[k] || [.3, -.12]; arms[k] = Array.isArray(a) ? lerpA(a, [2.2, .5], up) : up > 0 && !o.keep ? { mix: [a, [2.2, .5], up] } : a; }
  const legs = { L: [.1 + .55 * h, -.04 - .9 * h], R: [.1 + .55 * h, -.04 - .9 * h] };
  return stick3d(Object.assign({}, o.P || BUDI3, o, { face: f, arms, legs, y: (o.y || 0) + H * h + .055 * j, headPitch: (o.headPitch || 0) - .22 * j, armLen: o.armLen || 1.5 }));
}
// tokoh memegang panci + sendok sayur. m = 1 panci di kiri layar tokoh, -1 di kanan. turun 0..1 = panci diturunkan
function pukulPanci(o) {
  const m = o.m || 1, tt = o.tt == null ? o.t : o.tt, sw = ayunSendok(tt, o.hits), tr = clamp(o.turun || 0), L = (lx, ly, lz) => locW(o.x, o.z, o.yaw || 0, lx * m, ly + (o.y || 0), lz);
  const pc = L(-.44, lerp(.9, .52, tr), .34), Mp = M4.chain(M4.T(pc), M4.RY((o.yaw || 0) + (m > 0 ? -.25 : Math.PI + .25)), M4.T(0, -.08, 0));
  const p = panci3d(Mp), hs = L(lerp(.1, .15, sw), lerp(.9, 1.02, sw) - .32 * tr, .46), tip = V3.lerp(L(-.25, lerp(.95, .56, tr), .44), L(-.2, lerp(1.24, .74, tr), .5), sw);
  sendok3d(hs, tip);
  const pg = { to: p.pegang, poleL: [.5, -1, -.2], max: 1.9 }, sd = { to: hs, poleL: [.6, -1, -.3], max: 1.9 };
  const B = orang(Object.assign({}, o, { keep: true, arms: m > 0 ? { L: pg, R: sd } : { L: sd, R: pg } }));
  return { B, p };
}
// kilatan + DUANG di panci (layar)
function duang(ctx, P, t, hits, kata = 'DUANG!') {
  const i = nHit(t, hits); if (!i) return; const d = t - hits[i - 1]; if (d > .4) return; const a = G3.project(P.p.tengah);
  scr(ctx, c => { bintangPukul(c, a[0], a[1], clamp(d / .3), 120, 10, '#fff'); });
  sfxS(ctx, kata, clamp(a[0] + 60, 300, 780), 492 - d * 60, 92, 1 - inv(.22, .4, d), '#ffd23a', i % 2 ? -.1 : .08);
}
// tulisan HIK! di dekat mulut
function hikTxt(ctx, B, t, times, o = {}) {
  const i = nHit(t, times); if (!i) return; const d = t - times[i - 1], du = o.du || .55; if (d > du) return; const h = kepalaScr(B.head), dir = o.dir || 1, s = o.s || 1;
  const x = clamp(h[0] + dir * (h[2] * 1.08 + 118 * s), 150, 930), y = h[1] + h[2] * .3 - d * 110;
  scr(ctx, c => { c.globalAlpha = 1 - inv(du * .7, du, d); const m = [h[0] + dir * h[2] * 1.02, h[1] + h[2] * .42]; for (let k = -1; k <= 1; k++) line(c, m[0], m[1] + k * 14, m[0] + dir * (26 + 60 * clamp(d * 8)), m[1] + k * 34, 9, CG.hik); sfxText(c, 'HIK!', x, y - 60, (o.size || 92) * s, clamp(d * 9), CG.hik, dir * .12); });
}

// ===== 0 HOOK: Budi cegukan, dikagetin Rani 3 kali, tetap nggak berhenti. =====
const H0 = { di: wt(0, 'dikagetin'), ti: wt(0, '3'), te: wt(0, 'tetap'), be: wt(0, 'berhenti') };
const HIT0 = [-.06, H0.di + .02, H0.ti + .02], HIK0 = [.58, H0.di + .46, H0.te - .29];
// waktu negatif (loop): Budi berdiri cegukan, Rani mengendap-endap dari kanan membawa panci, frame terakhir = frame 0 (pukulan pertama)
function hookScene(ctx, lt) {
  const te = lt + 50, HIKn = [-2.75, -1.25], hik = HIK0.concat(HIKn).sort((a, b) => a - b), hits = HIT0;
  const jl = easeInOut(inv(-2.1, -.95, lt)), rx = lerp(1.62, RD[0], jl), jalan = win(lt, -2.1, -.95);
  const fB = EM(lt, [[-9, 'netral', { look: [-.5, .1] }], [-2.7, 'datar', { look: [-.4, .2] }], [-1.2, 'cemas', { look: [-.4, 0] }], [.4, 'cemas', { look: [.6, 0] }], [H0.te, 'datar', { look: [0, .3] }]], 1);
  const fR = EM(lt, [[-9, 'curiga', { look: [-.8, 0] }], [-1.9, 'licik', { look: [-.8, 0] }], [H0.te + .15, 'curiga', { look: [-.9, 0] }]], 2);
  const cam = goyang(kam(lt, [[-3.6, camS(1.02, .0)], [-2.2, camS(1.0, .02), ease], [-1.0, camS(.82, -.02), ease], [0, camS(.8, .06)], [H0.di, camS(.8, .12), ease], [H0.te, camS(.66, .3, .04), ease], [ls(1), camS(.64, .36, .04), ease]]), lt, hits);
  let B, P;
  draw3d(ctx, cam, () => {
    dapurC(te, { mood: hopJ(lt, hits) > .1 ? 'kaget' : 'happy' });
    B = orang({ x: BD[0], z: BD[1], yaw: .12, t: te, tt: lt, face: fB, hik, hop: hits, hopH: .2, headYaw: lt > .3 && lt < H0.te ? .25 : 0 });
    P = pukulPanci({ P: RANI3, x: rx, z: RD[1], yaw: lerp(-.95, -.5, easeInOut(inv(-1.3, -.7, lt))), t: te, tt: lt, face: fR, hits, turun: easeInOut(inv(H0.ti + .5, H0.te + .4, lt)) * .8, walk: { dist: 1.62 - rx, w: jalan, amp: .26 }, lean: 0, bob: jalan * .02 });
  });
  duang(ctx, P, lt, hits);
  hikTxt(ctx, B, lt, hik);
  if (lt >= -.02) hitungan(ctx, Math.max(1, nHit(lt, hits)) + 'x', win(lt, -1, H0.te - .1), '#ffd23a', hopJ(lt, hits, .25), { x: 540, y: 300, s: .95 });
  tag(ctx, 'TETAP CEGUKAN', win(lt, H0.te - .1, ls(1) + .2), CG.hik, 540, 300, 104);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt) => hookScene(ctx, lt));

// ===== 1 Kata Rani: "Kurang kaget itu. Harus sampai loncat!" =====
const T1 = { ku: wt(1, 'kurang'), it: wt(1, 'itu'), ha: wt(1, 'harus'), lo: wt(1, 'loncat') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const hik = [T1.it], hopR = [T1.lo - .02];
  const fR = bicara(EM(t, [[ls(1), 'datar', { look: [-.8, 0] }], [T1.ku, 'sombong', { look: [-.8, 0] }], [T1.ha, 'bangga']], 2), t, T1.ku, ls(2));
  const fB = EM(t, [[ls(1), 'datar', { look: [.8, 0] }], [T1.lo, 'curiga', { look: [.8, -.2] }]], 3);
  const cam = kam(t, [[ls(1), camS(.9, .12)], [T1.ku, camS(.94, .2), ease], [T1.ha, camS(.92, .16, .03), ease], [ls(2), camS(.92, .2, .05), ease]]);
  let B, R; const up = easeOut(inv(T1.ha - .1, T1.ha + .25, t));
  draw3d(ctx, cam, () => {
    dapurC(t);
    B = orang({ x: BD[0] + .16, z: BD[1], yaw: .5, t, face: fB, hik, headYaw: .15 });
    const hR = locW(RD[0] + .08, RD[1], -.5, -.36, lerp(.72, 1.12, up) + .03 * Math.sin(t * 9), .28);
    R = orang({ P: RANI3, x: RD[0] + .08, z: RD[1], yaw: -.5, t, face: fR, hop: hopR, hopW: .55, hopH: .3, arms: { R: [.3, -.12], L: up > 0 ? { mix: [[.3, -.12], { to: hR, poleL: [.6, -1, -.3], max: 1.8 }, up] } : [.3, -.12] } });
    if (up > .5 && hopJ(t, hopR, .55) < .05) jari3(R.hand.L, [0, 1, 0], .09);
  });
  hikTxt(ctx, B, t, hik);
  tag(ctx, 'KURANG KAGET?', win(t, T1.ku - .1, T1.ha - .1), '#fff', 540, 300, 108);
  tag(ctx, 'SAMPAI LONCAT!', win(t, T1.ha - .05, ls(2) + .2), '#ffd23a', 540, 300, 106, .04);
});

// ===== 2 Budi coba cara lain: minum air sambil nungging. Malah masuk hidung. =====
const T2 = { co: wt(2, 'coba'), la: wt(2, 'lain'), mi: wt(2, 'minum'), sa: wt(2, 'sambil'), nu: wt(2, 'nungging'), ma: wt(2, 'malah'), mu: wt(2, 'masuk'), hi: wt(2, 'hidung') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const nk = easeInOut(inv(T2.mi - .25, T2.nu + .05, t)) * (1 - .78 * easeOut(inv(T2.mu - .05, T2.mu + .35, t))), hik = [ls(2) + .55, T2.hi + .5];
  const q = inv(T2.mu, T2.mu + 1.1, t);
  const fB = EM(t, [[ls(2), 'licik', { look: [.2, .5] }], [T2.mi, 'ngeden', { look: [0, .2] }], [T2.ma, 'sadar'], [T2.mu + .25, 'meringis']], 4);
  const cam = goyang(kam(t, [[ls(2), camS(.5, .3)], [T2.mi, camS(.5, .34), ease], [T2.nu, [.8, .75, 3.25, .62, .29, -.05, 40], ease], [T2.ma + .1, [.8, .75, 3.1, .62, .3, -.05, 40], ease], [T2.mu + .3, [.76, 1.05, 3.05, .58, .9, -.1, 40], ease], [ls(3), [.74, 1.1, 2.9, .56, .94, -.1, 40], ease]]), t, [T2.mu], .01);
  const x = .36, z = -.35, yaw = lerp(.1, .75, easeInOut(inv(T2.mi - .4, T2.mi + .2, t)));
  let B, g;
  draw3d(ctx, cam, () => {
    dapurC(t, { mood: q > 0 ? 'kaget' : 'happy' });
    const pt = 1.72 * nk;
    // gelas: di depan dada waktu tegak, di depan mulut waktu nungging
    const hd = (() => { const hp = [0, .465, 0], v = (y, zz) => { const c = Math.cos(pt), s = Math.sin(pt); return [0, .465 + (y - .465) * c - zz * s, (y - .465) * s + zz * c]; }; return v(1.1475, 0); })();
    const mulut = locW(x, z, yaw, 0, hd[1] - .1, hd[2] + .3), dada = locW(x, z, yaw, .12, .74, .36), G = V3.lerp(dada, mulut, clamp(nk * 1.15)), tl = nk * .95;
    const Mg = M4.chain(M4.T(G), M4.RY(yaw), M4.RX(-tl), M4.T(0, -.1, 0));
    g = gelas3d(Mg, { isi: lerp(.85, .5, inv(T2.nu, T2.mu, t)) });
    B = orang({ x, z, yaw, t, face: fB, hik, pitch: pt, headPitch: -1.42 * nk, armLen: 1.6, arms: { R: { to: g.sisi(1), poleL: [.8, -.4, -.3], max: 2 }, L: nk > .3 ? { mix: [[.3, -.12], { to: locW(x, z, yaw, -.34, .66, -.26), poleL: [1, .2, -.2], max: 1.6 }, clamp((nk - .3) * 2)] } : [.3, -.12] } });
  });
  const h = kepalaScr(B.head); scr(ctx, c => muncratHidung(c, h[0] + h[2] * .1, h[1] + h[2] * .25, q, h[2], .1));
  hikTxt(ctx, B, t, hik, { dir: 1 });
  tag(ctx, 'CARA LAIN', win(t, T2.co - .1, T2.mi - .1), '#fff', 540, 300, 116);
  tag(ctx, 'SAMBIL NUNGGING', win(t, T2.sa - .1, T2.ma), '#ffd23a', 540, 300, 96, .04);
  tag(ctx, 'MASUK HIDUNG!', win(t, T2.mu - .1, ls(3) + .2), CG.napas, 540, 300, 108);
});

// ===== 3 Rani makin niat. Lampu dimatiin, terus dia muncul pakai sprei, jadi hantu. =====
const T3 = { ni: wt(3, 'niat'), la: wt(3, 'lampu'), di: wt(3, 'dimatiin'), te: wt(3, 'terus'), mu: wt(3, 'muncul'), sp: wt(3, 'sprei'), ja: wt(3, 'jadi'), ha: wt(3, 'hantu') };
const GELAP = '#3f479c', cahayaHantu = (ctx, k, G) => { const h = kepalaScr(G.head); return [[h[0], h[1] + h[2] * .6, h[2] * 4.2, .34 * k, '190,215,255']]; };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const mati = inv(T3.di + .12, T3.di + .2, t), hik = [ls(3) + .5, T3.te - .1], mun = easeOut(inv(T3.mu - .15, T3.mu + .45, t));
  const fR = EM(t, [[ls(3), 'licik', { look: [-.8, .1] }]], 5), fB = EM(t, [[ls(3), 'meringis'], [ls(3) + .8, 'datar', { look: [-.5, .1] }], [T3.te, 'cemas', { look: [-.6, 0] }], [T3.ha + .05, 'kaget', { look: [.8, -.1] }]], 6);
  const cam = kam(t, [[ls(3), camS(1.22, .22)], [T3.la, camS(1.3, .3, .02), ease], [T3.di + .3, camS(1.1, .16), ease], [T3.mu, camS(.88, .12, .04), ease], [T3.ha, camS(.84, .2, .04), ease], [ls(4), camS(.82, .24, .04), ease]]);
  const tgn = easeInOut(inv(T3.la - .35, T3.di + .05, t)); let B, G = null;
  draw3d(ctx, cam, () => {
    dapurC(t, { mood: mati > .5 ? 'kaget' : 'happy' }); saklar3d(1.92, 1.3, mati < .5);
    B = orang({ x: BD[0], z: BD[1], yaw: .12, t, face: fB, hik, headYaw: .5 * easeOut(inv(T3.ja, T3.ha + .1, t)) });
    if (t < T3.te + .1) orang({ P: RANI3, x: 1.5, z: -.55, yaw: -.35, t, face: fR, arms: { L: [.3, -.12], R: tgn > 0 ? { mix: [[.3, -.12], { to: [1.92, 1.28, -1.2], poleL: [.6, -1, -.2], max: 2.1 }, tgn] } : [.3, -.12] } });
    if (t > T3.mu - .15) G = hantu3d(lerp(2.3, 1.3, mun), lerp(-.5, -.3, mun), { t, k: mun, yaw: -.45, y: .16 * mun });
  });
  malam(ctx, mati, { col: GELAP, glow: G ? cahayaHantu(ctx, mun, G) : [] });
  if (t > T3.di + .1 && t < T3.di + .5) sfxS(ctx, 'KLIK', 890, 590, 78, 1 - inv(.35, .5, t - T3.di), '#fff', .1);
  hikTxt(ctx, B, t, hik);
  if (G) sfxS(ctx, 'HUUU', 760, 470 + Math.sin(t * 6) * 14, 118, win(t, T3.sp - .15, ls(4) + .3), '#cfe0ff', .08);
  tag(ctx, 'MAKIN NIAT', win(t, ls(3) + .2, T3.la - .05), '#ff8a5e', 540, 300, 112);
  tag(ctx, 'LAMPU DIMATIIN', win(t, T3.la, T3.te), '#ffd23a', 540, 300, 100, .04);
});

// ===== 4 Budi loncat sampai ke atas kulkas. Tetap cegukan. =====
const T4 = { lo: wt(4, 'loncat'), sa: wt(4, 'sampai'), at: wt(4, 'atas'), ku: wt(4, 'kulkas'), te: wt(4, 'tetap'), ce: wt(4, 'cegukan') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const t0 = T4.lo - .12, t1 = T4.at + .05, q = inv(t0, t1, t), nyala = inv(T4.te - .12, T4.te - .04, t), hik = [T4.te + .32, T4.ce + .28];
  const px = lerp(BD[0], KL3.x, easeInOut(q)), pz = lerp(BD[1], KL3.z + .2, easeInOut(q)), ay = KL3.h, y = q <= 0 ? 0 : q >= 1 ? ay : lerp(0, ay, q) + Math.sin(q * Math.PI) * .5;
  const fB = EM(t, [[ls(4), 'kaget', { look: [.8, -.1], pupil: .3 }], [T4.te - .1, 'cemas', { look: [.7, .4] }], [T4.ce + .7, 'datar', { look: [.6, .5] }]], 7);
  const cam = goyang(kam(t, [[ls(4), camS(.5, .2, .05)], [t0, camS(.42, .1, .1), ease], [(t0 + t1) / 2, [-.05, 1.8, 4.1, -.15, 1.72, -.4, 42], ease], [t1, [-.32, 1.95, 3.6, -.42, 1.8, -.5, 42], ease], [T4.te, [-.34, 2.0, 3.45, -.44, 1.84, -.5, 42], ease], [ls(5), [-.4, 2.1, 3.0, -.52, 1.95, -.5, 42], ease]]), t, [t1], .02);
  const hk = hikJ(t, hik); let B, G;
  draw3d(ctx, cam, () => {
    dapurC(t, { mood: q >= 1 ? 'tired' : 'kaget', look: 0, shake: hk * 2.2 });
    if (q < 1) B = orang({ x: px, z: pz, y, yaw: .15, t, face: Object.assign({}, fB, { mouth: 'grin', eyes: 'wide' }), arms: { L: [2.5 + .3 * Math.sin(t * 30), .3], R: [2.5 - .3 * Math.sin(t * 30), .3] }, lean: -.22 * Math.sin(q * Math.PI) });
    else B = orang({ x: KL3.x, z: KL3.z + .12, sit: ay, y: .01, yaw: .25, t, face: fB, hik, headYaw: .15, arms: { L: { to: [KL3.x - .32, ay + .05, KL3.z + .24], poleL: [1, .2, -.2], max: 1.6 }, R: { to: [KL3.x + .3, ay + .05, KL3.z + .3], poleL: [1, .2, -.2], max: 1.6 } } });
    G = hantu3d(lerp(1.2, .42, easeInOut(inv(t1, T4.te, t))), -.1, { t, k: 1 - easeInOut(inv(T4.te, T4.te + .3, t)), yaw: -.7, face: nyala > .5 ? { eyes: 'half', look: [-.7, -.7] } : null });
  });
  malam(ctx, 1 - nyala, { col: GELAP, glow: cahayaHantu(ctx, 1, G) });
  tag(ctx, 'AAAAA!', win(t, t0, T4.at - .12), '#fff', 540, 300, 130, -.04);
  hikTxt(ctx, B, t, hik, { dir: 1, size: 120, du: .5 });
  tag(ctx, 'KE ATAS KULKAS', win(t, T4.at - .1, T4.te - .05), '#ffd23a', 540, 300, 100);
  tag(ctx, 'TETAP CEGUKAN', win(t, T4.te, ls(5) + .2), CG.hik, 540, 300, 104, .04);
});

// ===== 5 Yang kelima, Rani cuma bilang "dor", pelan. Eh, cegukannya hilang. =====
const T5 = { ke: wt(5, 'kelima'), ra: wt(5, 'rani'), cu: wt(5, 'cuma'), bi: wt(5, 'bilang'), dr: wt(5, 'dor'), pe: wt(5, 'pelan'), eh: wt(5, 'eh'), ce: wt(5, 'cegukannya'), hi: wt(5, 'hilang') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const hik = [ls(5) + .5, T5.bi - .1], tj = easeInOut(inv(T5.cu, T5.dr, t)) * (1 - easeInOut(inv(T5.eh, T5.eh + .4, t))), raba = easeInOut(inv(T5.eh, T5.ce + .1, t));
  const fR = bicara(EM(t, [[ls(5), 'datar', { look: [-.7, .1] }], [T5.eh + .1, 'sadar', { look: [-.8, 0] }], [T5.hi, 'bangga']], 8), t, T5.dr, T5.pe);
  const fB = EM(t, [[ls(5), 'datar', { look: [.4, .2] }], [T5.eh, 'sadar', { look: [0, .4] }], [T5.hi + .05, 'lega']], 9);
  const cam = kam(t, [[ls(5), camS(.86, .12)], [T5.dr, camS(.86, .34, .02), ease], [T5.eh, camS(.62, .4, .02), ease], [ls(6), camS(.62, .48, .02), ease]]);
  let B, R;
  draw3d(ctx, cam, () => {
    dapurC(t);
    const dada = V3.add(locW(BD[0] + .1, BD[1], .15, .03, .74, .2), [0, .015 * Math.sin(t * 5), 0]);
    B = orang({ x: BD[0] + .1, z: BD[1], yaw: .15, t, face: fB, hik, arms: { L: [.3, -.12], R: raba > 0 ? { mix: [[.3, -.12], { to: dada, poleL: [.8, -.8, .1], max: 1.6 }, raba] } : [.3, -.12] } });
    const tg = V3.add(B.head, [.36, -.1, .22]);
    R = orang({ P: RANI3, x: RD[0], z: RD[1], yaw: -.6, t, face: fR, headTilt: -.06, arms: { R: [.3, -.12], L: tj > 0 ? { mix: [[.3, -.12], { to: tg, poleL: [.5, -1, .1], max: 1.7 }, tj] } : [.3, -.12] } });
    if (tj > .6) jari3(R.hand.L, [-1, .1, .1], .07);
  });
  hikTxt(ctx, B, t, hik);
  const dk = win(t, T5.dr - .05, T5.eh - .05); if (dk > 0) { const h = kepalaScr(R.head); scr(ctx, c => { c.globalAlpha = dk; sfxText(c, 'dor', Math.min(960, h[0] - h[2] * .1), h[1] - h[2] * 1.5, 66, 1, '#fff', -.05); }); }
  hitungan(ctx, 'KE-5', win(t, ls(5), T5.cu), '#ffd23a', 0, { x: 540, y: 300, s: .9 });
  tag(ctx, 'PELAN BANGET', win(t, T5.pe - .1, T5.eh), '#fff', 540, 300, 96);
  tag(ctx, 'HILANG!', win(t, T5.hi - .1, ls(6) + .2), '#7cf0a0', 540, 300, 130, .04);
});

// ===== 6 Rani bangga: "Tuh kan, manjur!" =====
const T6 = { ba: wt(6, 'bangga'), tu: wt(6, 'tuh'), ma: wt(6, 'manjur') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const fR = bicara(EM(t, [[ls(6), 'sombong', { look: [.2, 0] }], [T6.tu, 'bangga']], 10), t, T6.tu, ls(7)), ang = easeOut(inv(ls(6) + .1, T6.tu, t));
  const cam = kam(t, [[ls(6), [.15, .9, 3.6, 0, 1.0, 0, 40]], [T6.tu, [.1, .8, 3.0, 0, 1.12, 0, 40], ease], [ls(7), [-.1, .8, 2.85, 0, 1.12, 0, 40], ease]]);
  let R;
  draw3d(ctx, cam, () => {
    latar3d('#ffb43a', '#f0662a');
    const py = lerp(.8, 1.52, ang) + .02 * Math.sin(t * 6), M = M4.chain(M4.T(0, py, .12), M4.RY(-.35), M4.RZ(.12 * Math.sin(t * 4)));
    const p = panci3d(M);
    R = orang({ P: RANI3, x: 0, z: 0, yaw: .08, t, face: fR, hop: [T6.ma], hopH: .1, hopArm: 0, kaget: false, arms: { R: { to: M4.pt(M, [.2, .1, .02]), poleL: [1, .1, 0], max: 2.2 }, L: { to: M4.pt(M, [-.17, .1, .02]), poleL: [1, .1, 0], max: 2.2 } } });
    bayang3(0, 0, 0, .4, .3);
  });
  const h = kepalaScr(R.head);
  scr(ctx, c => { for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + t * .4, r = 420 + 40 * Math.sin(t * 5 + i), k = ang, sx = 540 + Math.cos(a) * r, sy = h[1] - 180 + Math.sin(a) * r * .8; if (Math.hypot(sx - h[0], sy - h[1]) < h[2] * 1.25) continue; bintangM(c, sx, sy, (16 + (i % 3) * 8) * k); } });
  tag(ctx, 'MANJUR!', win(t, T6.ma - .1, ls(7) + .2), '#7cf0a0', 540, 1150, 140);
  tag(ctx, 'TUH KAN', win(t, T6.tu - .1, T6.ma - .05), '#fff', 540, 1150, 120);
});

// ===== 7 Terus gantian Rani yang cegukan, habis makan bakso buru-buru. =====
const MX = .86, RM = [.98, -.28], BM = [.12, -.35];
const T7 = { ga: wt(7, 'gantian'), ce: wt(7, 'cegukan'), ha: wt(7, 'habis'), ma: wt(7, 'makan'), ba: wt(7, 'bakso'), bu: wt(7, 'buruburu') };
function raniMakan(o) { // Rani duduk di bangku, sendok di tangan kanan (layar kanan). ml 0..1 = sendok di mulut
  bangku3d(RM[0], RM[1]); const t = o.t, mg = [RM[0] - .02, MJ.y, MJ.z - .04]; let b = null; if (o.bakso !== false) b = bakso3d(mg[0], mg[1], mg[2], { n: o.n, loncat: o.loncat });
  const arms = o.arms || (() => { const m0 = [mg[0] + .1, mg[1] + .2, mg[2] + .04], m1 = [RM[0] + .13, 1.02, RM[1] + .34], hs = V3.lerp(m0, m1, o.ml || 0), tip = V3.add(hs, V3.lerp([-.1, -.06, 0], [-.12, -.02, -.02], o.ml || 0)); sendok3d(hs, tip); return { R: { to: hs, poleL: [1, -.5, 0], max: 1.8 }, L: { to: [mg[0] - .2, mg[1] + .07, mg[2] - .02], poleL: [1, -.5, 0], max: 1.7 } }; })();
  return { B: orang({ P: RANI3, x: RM[0], z: RM[1], sit: .42, yaw: o.yaw || -.08, t, face: o.face, hik: o.hik, hop: o.hop, hopH: o.hopH == null ? .1 : o.hopH, hopArm: o.hopArm || 0, keep: true, headYaw: o.headYaw || 0, headPitch: o.headPitch || 0, arms }), b, mg };
}
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const hik = [T7.ce - .02, T7.bu + .28], hk = hikJ(t, hik), cepat = t < T7.ce - .1 || t > T7.ha - .1 && t < T7.bu + .2, ml = cepat ? .5 - .5 * Math.cos(t * 17) : .25;
  const fR = Object.assign({}, EM(t, [[ls(7), 'ngeden', { look: [0, .7], eyes: 'squint' }], [T7.ce, 'kaget'], [T7.ha, 'ngeden', { look: [0, .7], eyes: 'squint' }], [T7.bu + .28, 'sadar']], 11), cepat ? { talk: .35 + .6 * Math.abs(Math.sin(t * 17)) } : {});
  const cam = kam(t, [[ls(7), camS(MX + .06, .5, -.02)], [T7.ce, camS(MX + .06, .56, -.02), ease], [T7.ha, camS(MX + .06, .6, -.04), ease], [ls(8), camS(MX + .04, .42), ease]]);
  let R;
  draw3d(ctx, cam, () => { dapurC(t); meja3d(MX); const lon = Math.max(hopJ(t, [hik[0]], .6), hopJ(t, [hik[1]], .6)); R = raniMakan({ t, face: fR, hik, ml, n: 5, loncat: lon }); });
  if (cepat) { const m = kepalaScr(R.B.head); scr(ctx, c => { for (let i = 0; i < 5; i++) { const p = (t * 3 + i / 5) % 1, d = i % 2 ? 1 : -1; circle(c, m[0] + d * (60 + p * 120), m[1] + m[2] * .5 + p * p * 160 - 40 * p, 9 * (1 - p) + 2); c.fillStyle = CG.kuah; c.fill(); } }); }
  hikTxt(ctx, R.B, t, hik);
  tag(ctx, 'GANTIAN RANI', win(t, T7.ga - .1, T7.ha), CG.hik, 540, 300, 108);
  tag(ctx, 'BAKSO BURU-BURU', win(t, T7.ma - .05, ls(8) + .2), '#ffd23a', 540, 300, 94, .04);
});

// ===== 8 Budi balas ngagetin 5 kali. Nggak mempan. =====
const T8 = { ba: wt(8, 'balas'), ng: wt(8, 'ngagetin'), li: wt(8, '5'), ka: wt(8, 'kali'), nk: wt(8, 'nggak'), me: wt(8, 'mempan') };
const HIT8 = deret(T8.ng, 5, (T8.ka + .08 - T8.ng) / 4);
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const hik = [T8.nk + .08, T8.me + .3];
  const fB = EM(t, [[ls(8), 'licik', { look: [.8, 0] }], [T8.ka + .3, 'sadar', { look: [.8, .1] }]], 12), fR = EM(t, [[ls(8), 'datar', { look: [-.6, 0] }], [T8.ka + .3, 'cemas', { look: [0, .3] }]], 13);
  const cam = goyang(kam(t, [[ls(8), camS(.62, .1)], [T8.ng, camS(.62, .2), ease], [T8.nk, camS(.72, .3), ease], [ls(9), camS(.76, .36), ease]]), t, HIT8, .012);
  let P, R;
  draw3d(ctx, cam, () => {
    dapurC(t, { mood: t > T8.ng && t < T8.ka + .3 ? 'kaget' : 'happy' }); meja3d(MX + .08, { w: 1.05 });
    R = raniMakan({ t, face: fR, hik, hop: HIT8, hopH: .12, n: 3, loncat: .5 * hopJ(t, HIT8, .25), ml: .1 });
    P = pukulPanci({ x: BM[0] - .04, z: BM[1] + .1, yaw: .55, m: -1, t, face: fB, hits: HIT8, turun: easeInOut(inv(T8.nk, T8.me + .1, t)) });
  });
  duang(ctx, P, t, HIT8, 'DUANG!');
  hikTxt(ctx, R.B, t, hik, { dir: -1 });
  hitungan(ctx, Math.max(1, nHit(t, HIT8)) + 'x', win(t, HIT8[0] - .05, T8.nk - .05), '#ffd23a', hopJ(t, HIT8, .2), { x: 540, y: 300, s: .95 });
  tag(ctx, 'BUDI BALAS', win(t, ls(8) + .1, HIT8[0] - .05), '#fff', 540, 300, 112);
  tag(ctx, 'NGGAK MEMPAN', win(t, T8.nk - .05, ls(9) + .2), CG.hik, 540, 300, 108, .04);
});

// ===== 9 Ibu cuma bilang: "Tungguin aja." Nggak diapa-apain, cegukannya hilang sendiri. =====
const T9 = { ib: wt(9, 'ibu'), tu: wt(9, 'tungguin'), aj: wt(9, 'aja'), ng: wt(9, 'nggak'), di: wt(9, 'diapaapain'), ce: wt(9, 'cegukannya'), hi: wt(9, 'hilang'), se: wt(9, 'sendiri') };
SH(ls(9), ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const masuk = easeOut(inv(ls(9) - .1, T9.tu - .1, t)), ix = lerp(-.75, .1, masuk), diam = easeInOut(inv(T9.aj + .3, T9.ng + .3, t)), hik = [T9.ib + .35, T9.di + .2, T9.di + .95];
  const fI = bicara(EM(t, [[ls(9), 'netral', { look: [.7, 0] }], [T9.tu, 'lega'], [T9.ng, 'netral', { look: [.6, 0] }], [T9.hi, 'lega']], 14), t, T9.tu, T9.ng);
  const fR = EM(t, [[ls(9), 'cemas', { look: [-.7, -.1] }], [T9.ng, 'datar', { look: [0, .3] }], [T9.ce + .1, 'sadar', { look: [0, -.2] }], [T9.hi + .1, 'lega']], 15);
  const cam = kam(t, [[ls(9), camS(.5, .12)], [T9.tu, camS(.5, .22), ease], [T9.ng, camS(.6, .3), ease], [ls(10), camS(.7, .4), ease]]);
  let I, R;
  draw3d(ctx, cam, () => {
    dapurC(t); meja3d(MX + .08, { w: 1.05 });
    const a = easeInOut(inv(T9.tu - .2, T9.tu + .1, t)) * (1 - diam);
    I = orang({ P: IBU3, x: ix, z: -.3, yaw: lerp(1.0, .4, masuk), t, face: fI, headYaw: .15, walk: { dist: ix + 1, w: 1 - inv(T9.tu - .4, T9.tu - .1, t), amp: .3 }, arms: { L: [.3, -.12], R: a > 0 ? { mix: [[.3, -.12], { to: V3.add(locW(ix, -.3, .4, .3, .98, .26), [0, .02 * Math.sin(t * 9), 0]), poleL: [.6, -1, -.2], max: 1.8 }, a] } : [.3, -.12] } });
    R = raniMakan({ t, face: fR, hik, hopH: 0, bakso: true, n: 3, arms: { L: { to: [RM[0] - .22, MJ.y + .035, MJ.z - .1], poleL: [1, -.6, 0], max: 1.7 }, R: { to: [RM[0] + .22, MJ.y + .035, MJ.z - .1], poleL: [1, -.6, 0], max: 1.7 } } });
  });
  const ku = t < T9.di ? 1 : t < T9.di + .8 ? .75 : .5; hikTxt(ctx, R.B, t, hik, { dir: -1, s: ku });
  const jk = win(t, T9.ng - .15, ls(10) + .2); if (jk > 0) scr(ctx, c => { c.globalAlpha = jk; jamCepat(c, 490, 470, .6, clamp((t - T9.ng) / (T9.hi - T9.ng)) * .42, { jam0: 4 }); });
  tag(ctx, 'TUNGGUIN AJA', win(t, T9.tu - .1, T9.ng - .1), '#ffd23a', 540, 300, 108);
  tag(ctx, 'NGGAK DIAPA-APAIN', win(t, T9.ng - .05, T9.ce), '#fff', 540, 300, 88);
  tag(ctx, 'HILANG SENDIRI', win(t, T9.hi - .1, ls(10) + .2), '#7cf0a0', 540, 300, 104, .04);
});

// ===== 10-11 Penjelasan 2D: otot di bawah paru-paru kejang, napas ketarik, pintu di tenggorokan nutup = HIK =====
const T10 = { be: wt(10, 'begini'), ce: wt(10, 'cegukan'), ot: wt(10, 'otot'), ba: wt(10, 'bawah'), pa: wt(10, 'paruparu'), ti: wt(10, 'tibatiba'), ke: wt(10, 'kejang') };
const T11 = { na: wt(11, 'napasmu'), ke: wt(11, 'ketarik'), me: wt(11, 'mendadak'), pi: wt(11, 'pintu'), tg: wt(11, 'tenggorokan'), nu: wt(11, 'nutup'), it: wt(11, 'itu'), bu: wt(11, 'bunyi'), hi: wt(11, 'hiknya') };
SH(ls(10), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const O = [540, 960], cam = CKS(t, [[ls(10), { x: 540, y: 890, z: .95 }], [T10.ce + .1, { x: 540, y: 892, z: .97 }, ease], [T10.ot, { x: 540, y: 1127, z: 1.8 }, ease], [T10.ke, { x: 540, y: 1130, z: 1.9 }, ease], [T10.ke + .45, { x: 540, y: 1130, z: 1.9 }, ease], [T11.na + .15, { x: 540, y: 896, z: .93 }, ease], [T11.me + .3, { x: 540, y: 892, z: .95 }, ease], [T11.pi, { x: 540, y: 690, z: 1.45 }, ease], [T11.nu, { x: 540, y: 685, z: 1.52 }, ease], [T11.it + .15, { x: 540, y: 685, z: 1.54 }, ease], [T11.hi - .05, { x: 540, y: 890, z: .94 }, ease], [ls(12), { x: 540, y: 888, z: .97 }, ease]], 2);
  const kd = (a, b) => t < a ? 0 : t < a + .09 ? (t - a) / .09 : 1 - easeInOut(inv(b, b + .35, t));
  const kej = Math.max(kd(T10.ti, T10.ti + .12), kd(T10.ke, T10.ke + .25), kd(T11.ke, T11.nu + .15), kd(T11.hi - .16, T11.hi + .25));
  const ud = Math.max(easeOut(inv(T11.ke, T11.me + .5, t)) * (1 - inv(T11.it, T11.it + .3, t)), easeOut(inv(T11.hi - .16, T11.hi + .02, t)) * (1 - inv(T11.hi + .4, T11.hi + .7, t)));
  const pt = Math.max(easeOut(inv(T11.nu - .02, T11.nu + .07, t)) * (1 - easeInOut(inv(T11.it, T11.it + .25, t))), easeOut(inv(T11.hi, T11.hi + .07, t)) * (1 - easeInOut(inv(T11.hi + .35, T11.hi + .6, t))));
  const HK = [T11.nu + .02, T11.hi + .02], hj = hikJ(t, HK), sh = hitShake(t, [T10.ti, T10.ke, T11.ke].concat(HK), 16);
  applyCam(ctx, shCam(cam, sh), 1); bgSinar(ctx, '#33557f', '#131a3a', t);
  const muka = hj > .15 ? { eyes: 'wide', mouth: 'o', browUp: 1 } : EM(t, [[ls(10), 'netral', { look: [0, .5] }], [T10.ti, 'sadar', { look: [0, .5] }], [T11.ke, 'kaget'], [T11.it, 'datar', { look: [0, .3] }]], 16);
  const of = kej > .3 ? { eyes: 'flinch', mouth: 'teeth', browAng: .25 } : EM(t, [[ls(10), 'netral']], 17);
  const pop = backOut(inv(ls(10) - .05, ls(10) + .35, t));
  drawDada(ctx, O[0], O[1], .96 * pop, { kej, udara: ud, pintu: pt, muka, ototFace: of, t });
  if (t > T10.ot - .1 && t < T10.ti) { const k = win(t, T10.ot - .1, T10.ti); ctx.save(); ctx.globalAlpha = k; panahTebal(ctx, O[0], O[1] + 318 + 6 * Math.sin(t * 9), -Math.PI / 2, 92, '#ffd23a', 30); ctx.restore(); }
  if (t > T11.pi - .05 && t < T11.nu) { const k = win(t, T11.pi - .05, T11.nu); for (const d of [-1, 1]) { ctx.save(); ctx.globalAlpha = k; panahTebal(ctx, O[0] + d * 250, O[1] - 196, d > 0 ? Math.PI : 0, 130 + 14 * Math.sin(t * 9), '#ffd23a', 32); ctx.restore(); } }
  for (const h of HK) { const d = t - h; if (d > 0 && d < .4) bintangPukul(ctx, O[0], O[1] - 200, d / .4, 90, 10, '#fff'); }
  for (const h of HK) { const d = t - h; if (d > 0 && d < .75) sfxS(ctx, 'HIK!', 870, (h === HK[1] ? 640 : 560) - d * 60, 138, 1 - inv(.55, .75, d), CG.hik, .1); }
  tag(ctx, 'OTOT DI BAWAH PARU', win(t, T10.ot - .1, T10.ti - .02), '#fff', 540, 300, 82);
  tag(ctx, 'KEJANG!', win(t, T10.ti, T11.na), '#ff8a5e', 540, 300, 130, .04);
  tag(ctx, 'NAPAS KETARIK', win(t, T11.ke - .1, T11.pi - .1), CG.napas, 540, 300, 104);
  tag(ctx, 'PINTUNYA NUTUP', win(t, T11.pi - .05, T11.it), CG.pintu, 540, 300, 100, .04);
});

// ===== 12 Kejangnya biasanya berhenti sendiri dalam beberapa menit, mau dikagetin atau nggak. =====
const T12 = { bi: wt(12, 'biasanya'), be: wt(12, 'berhenti'), se: wt(12, 'sendiri'), da: wt(12, 'dalam'), me: wt(12, 'menit'), ma: wt(12, 'mau'), di: wt(12, 'dikagetin'), ng: wt(12, 'nggak') };
SH(ls(12), ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const HK = [ls(12) + .25, T12.bi + .35, T12.se + .1, T12.da + .45], HP = deret(ls(12) + .1, 7, .52), n = nHit(t, HK), lv = lerp(1, 0, easeInOut(inv(ls(12) + .3, T12.ma, t)));
  const slesai = t > T12.ma - .1;
  const fB = EM(t, [[ls(12), 'cemas', { look: [.4, 0] }], [T12.ma, 'lega']], 18), fR = EM(t, [[ls(12), 'datar', { look: [0, .3] }], [T12.ma, 'lega']], 19);
  const cam = kam(t, [[ls(12), [0, 1.15, 4.35, 0, .98, 0, 40]], [ls(13), [0, 1.12, 4.1, 0, .96, 0, 40], ease]]);
  let B, R, p;
  draw3d(ctx, cam, () => {
    latar3d('#5a6fd0', '#232a63');
    B = orang({ x: -.47, z: 0, yaw: .12, t, face: fB, hik: HK, hop: slesai ? [] : HP, hopH: .1, hopW: .3, hopArm: 0 });
    // panci melayang yang memukul sendiri di dekat kuping Budi
    const sw = ayunSendok(t, HP), pp = [-.02, 1.36, .12]; p = panci3d(M4.chain(M4.T(pp), M4.RY(.5), M4.RZ(.15), M4.T(0, -.08, 0)));
    const hs = [.24, lerp(1.5, 1.6, sw), .3]; sendok3d(hs, V3.lerp([.02, 1.42, .26], [.0, 1.6, .3], sw));
    bangku3d(.5, 0); R = orang({ P: RANI3, x: .5, z: 0, sit: .42, yaw: -.1, t, face: fR, hik: HK, arms: { L: { to: [.4, .5, .28], poleL: [1, -.6, 0], max: 1.6 }, R: { to: [.6, .5, .28], poleL: [1, -.6, 0], max: 1.6 } } });
    bayang3(-.47, 0, 0, .35, .25); bayang3(.5, 0, .05, .35, .25);
  });
  if (n) { const d = t - HK[n - 1], z = 100 * [1, .82, .64, .48][n - 1]; if (d < .5) for (const [x, y] of [[175, 470], [890, 560]]) sfxS(ctx, 'HIK!', x, y - d * 40, z, 1 - inv(.35, .5, d), CG.hik, x < 540 ? -.1 : .1); }
  scr(ctx, c => {
    const k = backOut(inv(ls(12), ls(12) + .3, t));
    for (const [x, s, col] of [[270, 'DIKAGETIN', '#ffd23a'], [810, 'DIDIEMIN', '#fff']]) {
      c.save(); c.translate(x, 1130); c.scale(k, k); text(c, s, 0, -4, 62, col, INK, 14);
      rrect(c, -170, 42, 340, 46, 23); fillStroke(c, '#1a2048', 8); if (lv > .02) { c.save(); rrect(c, -166, 46, 332, 38, 19); c.clip(); c.fillStyle = CG.hik; c.fillRect(-166, 46, 332 * lv, 38); c.restore(); } rrect(c, -170, 42, 340, 46, 23); fillStroke(c, null, 8); c.restore();
    }
    c.save(); c.globalAlpha = win(t, T12.be - .2, ls(13) + .3); jamCepat(c, 540, 455, .54, clamp((t - T12.be) / (T12.ma - T12.be)) * .5, { jam0: 4 }); c.restore();
  });
  tag(ctx, 'BERHENTI SENDIRI', win(t, T12.be - .1, T12.ma - .05), '#7cf0a0', 540, 300, 94);
  tag(ctx, 'SAMA AJA', win(t, T12.ma, ls(13) + .2), '#ffd23a', 540, 300, 128, .04);
});

// ===== 13 Jadi cara terakhir yang dicoba, itu yang kelihatannya manjur. =====
const T13 = { ca: wt(13, 'cara'), te: wt(13, 'terakhir'), di: wt(13, 'dicoba'), it: wt(13, 'itu'), ke: wt(13, 'kelihatannya'), ma: wt(13, 'manjur') };
SH(ls(13), ls(14), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(13), { x: 540, y: 960, z: 1 }], [T13.di, { x: 540, y: 950, z: 1.03 }, ease], [T13.ke, { x: 640, y: 960, z: 1.14 }, ease], [ls(14), { x: 660, y: 960, z: 1.18 }, ease]], 2);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#3f7f78', '#12302f', t);
  const x = 130, y = 1130, w = 800, h = 400, p = easeInOut(inv(ls(13) - .1, T13.di + .5, t)), US = [['panci', .055], ['panci', .275], ['panci', .5], ['hantu', .69], ['dor', .9]];
  ctx.save(); const g = backOut(inv(ls(13) - .15, ls(13) + .2, t)); ctx.translate(540, 900); ctx.scale(g, g); ctx.translate(-540, -900);
  drawGrafik(ctx, x, y, w, h, Math.max(.01, p)); text(ctx, 'CEGUKAN', x + w * .52, y - h * .8, 50, '#1f2a5a', '#fff', 8);
  US.forEach(([j, u], i) => { const k = inv(u - .02, u + .06, p); if (k <= 0) return; const last = i === 4, s = 1.02 * backOut(k) * (last ? 1 + .1 * Math.sin(t * 8) * inv(T13.di + .4, T13.ke, t) : 1), px = x + u * w, py = 580; if (last && t > T13.it - .1) { ctx.save(); ctx.globalAlpha = .8 * inv(T13.it - .1, T13.it + .1, t); circle(ctx, px, py, 96); ctx.fillStyle = 'rgba(255,220,90,.85)'; ctx.fill(); ctx.restore(); } ctx.save(); if (!last && t > T13.it) ctx.globalAlpha = lerp(1, .45, inv(T13.it, T13.it + .3, t)); ikonUsaha(ctx, j, px, py, s); ctx.restore(); });
  medali(ctx, x + .9 * w, 742, 1.05, inv(T13.ma - .12, T13.ma + .15, t));
  ctx.restore();
  tag(ctx, 'CARA TERAKHIR', win(t, T13.te - .1, T13.it), '#ffd23a', 540, 300, 106);
  tag(ctx, 'KELIHATANNYA MANJUR', win(t, T13.ke - .1, ls(14) + .2), '#7cf0a0', 540, 300, 82, .04);
});

// ===== 14 Kayak klakson di lampu merah: pas jadi hijau, dikira gara-gara klaksonnya. =====
const T14 = { kl: wt(14, 'klakson'), la: wt(14, 'lampu'), me: wt(14, 'merah'), pa: wt(14, 'pas'), hi: wt(14, 'hijau'), di: wt(14, 'dikira'), ga: wt(14, 'garagara'), kn: wt(14, 'klaksonnya') };
const TIN = [T14.kl + .02, T14.la, T14.la + .36, T14.pa - .05];
SH(ls(14), ls(15), { tr: 'whip' }, (ctx, lt, t) => {
  const hj = inv(T14.hi - .06, T14.hi, t), tn = hopJ(t, TIN, .3);
  const fB = EM(t, [[ls(14), 'ngeden', { look: [.8, -.6] }], [T14.hi + .02, 'kaget', { look: [.8, -.6] }], [T14.di + .1, 'bangga']], 20);
  const cam = kam(t, [[ls(14), [.5, 1.3, 4.3, .14, 1.24, 0, 40]], [T14.me, [.45, 1.32, 4.0, .16, 1.3, 0, 40], ease], [T14.hi, [.42, 1.32, 3.9, .18, 1.32, 0, 40], ease], [ls(15), [.25, 1.26, 3.6, .04, 1.22, 0, 40], ease]], [0, .9, 0]);
  let B, M, L;
  draw3d(ctx, cam, () => {
    jalanSiang3d(); L = lampuMerah3d(.66, -.45, hj);
    M = motor3d(-.22, .1, .3, { t });
    const s = [-.22 + Math.sin(.3) * -.32, .1 + Math.cos(.3) * -.32], up = easeOut(inv(T14.di, T14.ga, t));
    B = orang({ x: s[0], z: s[1], sit: .76, yaw: .3, hat: null, t, face: fB, y: .03 * tn, arms: { L: { to: M.L, poleL: [1, -.4, -.2], max: 2 }, R: up > 0 ? { mix: [{ to: M.R, poleL: [1, -.4, -.2], max: 2 }, { to: V3.add(B0(s), [.52, .12, .25]), poleL: [.6, -1, -.2], max: 1.9 }, up] } : { to: M.R, poleL: [1, -.4, -.2], max: 2 } } });
    helm3d(B); if (up > .6) jari3(B.hand.R, [0, 1, 0], .09);
  });
  const g = G3.project(hj > .5 ? L.hijau : L.merah), k = hj > .5 ? 1 - inv(T14.hi + 1.2, T14.hi + 1.6, t) * .5 : .8;
  scr(ctx, c => { c.globalCompositeOperation = 'lighter'; const r = 170 + 20 * Math.sin(t * 7), gr = c.createRadialGradient(g[0], g[1], 5, g[0], g[1], r); gr.addColorStop(0, hj > .5 ? `rgba(60,255,120,${.55 * k})` : `rgba(255,70,50,${.55 * k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(g[0] - r, g[1] - r, r * 2, r * 2); });
  const lp = G3.project(M.lampu), i = nHit(t, TIN);
  if (i) { const d = t - TIN[i - 1]; if (d < .5) { scr(ctx, c => { for (let q = 0; q < 3; q++) { const p = clamp(d * 3 - q * .22); if (p > 0 && p < 1) { c.beginPath(); c.arc(lp[0], lp[1], 90 + p * 190, .3, Math.PI - .3); c.lineWidth = 13 * (1 - p) + 2; c.strokeStyle = `rgba(255,255,255,${1 - p})`; c.stroke(); } } }); sfxS(ctx, 'TIN!', i % 2 ? 230 : 800, 1090 - d * 60, 118, 1 - inv(.35, .5, d), '#ffd23a', i % 2 ? -.14 : .12); } }
  tag(ctx, 'LAMPU MERAH', win(t, T14.la - .1, T14.pa), '#ff6a5a', 385, 300, 88);
  tag(ctx, 'HIJAU!', win(t, T14.hi - .05, T14.di + .1), '#7cf0a0', 385, 300, 128, .04);
  tag(ctx, 'KLAKSONKU', win(t, T14.ga - .1, ls(15) + .2), '#ffd23a', 400, 250, 96); tag(ctx, 'MANJUR!', win(t, T14.kn - .05, ls(15) + .2), '#ffd23a', 400, 366, 104);
});
function B0(s) { return [s[0], 1.3, s[1]]; }

// ===== 15 LOOP: Tapi Rani tetap nggak percaya. Besoknya, -> hook (waktu negatif) =====
const T15 = { te: wt(15, 'tetap'), pe: wt(15, 'percaya'), be: wt(15, 'besoknya') };
SH(ls(15), ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  hookScene(ctx, Math.min(0, t - ENDT + 1 / 30));
  tag(ctx, 'NGGAK PERCAYA', win(t, T15.te - .1, T15.be - .05), '#ff8a5e', 540, 300, 104);
  tag(ctx, 'BESOKNYA', win(t, T15.be, ENDT - .2), '#fff', 540, 300, 116, .04);
});

// ---------- Fakta Unik: "Ayam berkokok sebelum terang" (~52,8 dtk, tanpa CTA) ----------
// Bentuk cerita kedua puluh dua: "alarm yang nggak bisa dimatikan" (sabotase gagal dua kali: kandang ditutup sarung, si Jago dipindah -> ayam nomor dua yang mulai).
// Tanpa taruhan, tanpa lelucon sisipan. Latar: halaman belakang rumah Nenek di kampung (env_ayam.js). Nenek dari env_kipas, Rani dari env_nasi.
// Loop: shot terakhir = hook dengan waktu negatif (Budi datang membawa sarung), frame terakhir = frame 0.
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

const G = AYL.ground, S = 600, BK = G, HEADY = BK - .765 * S, HR = .19 * S, KX = AYL.kandang[0];
function tokoh(ctx, t, P, x, face, arms, flip = 1, extra = {}) {
  drawStick(ctx, C(P, Object.assign({ x, y: BK, s: S, flip, armLen: 1.45, legs: standL, arms: arms || idleArms(t, x * .01), face, headTilt: -(face.pop || 0) * .05 }, extra)));
}
// ===== ayam di tenggeran kandang utama. A: { jago: {...}, putih: {...}, ... } (opsi drawAyam per ayam; hide: true = tidak ada)
const PERCH_Y = G - AYL.leg - 80;
function ayamTenggeran(ctx, t, A = {}, local = false) {
  AYAM_ORDER.forEach((k, i) => { const o = A[k] || {}; if (o.hide) return;
    drawAyam(ctx, (local ? 0 : KX) + AYL.perch[i] + (o.dx || 0), local ? -AYL.leg - 80 : PERCH_Y, AYL.ayamS * (o.s || 1), Object.assign({ t: t + i * .7, kind: k, flip: i === 0 ? 1 : -1, eye: 'open' }, o)); });
}
// ===== adegan halaman bersama. o: { siang, door, winOn, sarung, shake, dark, ayam, bale (default true), weker {h,m,ring,back}, people: [fn], over(ctx) }
function halaman(ctx, t, cam, o = {}) {
  halamanMalamBG(ctx, t, cam, { siang: o.siang || 0, door: o.door || 0, winOn: o.winOn });
  if (o.bale !== false) { drawBale(ctx, AYL.bale[0], G, 1, {}); const wk = o.weker || { h: 4, m: 0 }; drawWeker(ctx, AYL.weker[0], AYL.weker[1] - 90, .42, Object.assign({ t }, wk)); }
  drawKandang(ctx, KX, G, 1, { t, sarung: o.sarung || 0, sarungShake: o.shake || 0, dark: o.dark || 0, inside: c => ayamTenggeran(c, t, o.ayam || {}, true) });
  (o.people || []).forEach(f => f(ctx));
  if (o.over) o.over(ctx);
}
// Budi duduk di bale (kaki menjuntai). o: { face, arms, lean, x }
const SEAT = G - 184;
function budiDuduk(ctx, t, o = {}) {
  drawStick(ctx, C(BUDI, { x: o.x == null ? AYL.bale[0] + 60 : o.x, y: SEAT + .3 * S - 6, s: S, flip: o.flip || 1, armLen: 1.4, shadow: false, legs: { L: [1.45, -1.35], R: [1.35, -1.45] },
    arms: o.arms || { L: [.35, -.4], R: [.3, -.5] }, face: o.face, lean: o.lean || 0, headTilt: o.tilt || 0, bob: o.bob || 0 }));
}
// Budi berbaring di bale (kepala di bantal, kiri)
function budiTidur(ctx, t, face, k = 0) { // k: bangun 0..1 (badan terangkat)
  ctx.save(); ctx.translate(AYL.bale[0] - 300, SEAT - 64); ctx.rotate(Math.PI / 2 - k * 1.2);
  drawStick(ctx, C(BUDI, { x: 0, y: 0, s: S * .95, shadow: false, armLen: 1.3, legs: { L: [.05, -.05], R: [.1, -.1] }, arms: { L: [.1, -.1], R: [.15, -.2] }, face, bob: Math.sin(t * 2) * .004 * (1 - k) }));
  ctx.restore();
}

// ===== 0 HOOK: "Budi nutupin kandang ayam Nenek pakai sarung, biar gelap, biar ayamnya nggak berkokok jam 4 pagi."
// Waktu negatif (shot loop): Budi berjalan masuk membawa sarung terlipat, melempar sarung ke atas kandang. Frame 0 = sarung sepertiga menutup, tangan Budi menarik ujung kirinya.
const H0 = { nu: wt(0, 'nutupin'), ka: wt(0, 'kandang'), sa: wt(0, 'sarung'), bi: wt(0, 'biar'), ge: wt(0, 'gelap'), bi2: wt(0, 'biar', 0, 1), ng: wt(0, 'nggak'), be: wt(0, 'berkokok'), ja: wt(0, 'jam'), pa: wt(0, 'pagi') };
const BX0 = 300;
const sarungK = tl => tl < -.6 ? 0 : tl < 0 ? .3 * easeOut(inv(-.6, 0, tl)) : .3 + .7 * easeInOut(inv(0, H0.ge + .1, tl));
function hookScene(ctx, tl) {
  const te = tl + 100, k = sarungK(tl);
  const cam = CKS(tl, [[-2.6, { x: 330, y: 1190, z: 1.3 }], [-.8, { x: 470, y: 1200, z: 1.38 }, easeInOut], [0, { x: 500, y: 1205, z: 1.42 }, ease], [.8, { x: 510, y: 1210, z: 1.48 }, easeOut],
    [H0.bi, { x: 520, y: 1205, z: 1.52 }, ease], [H0.ng, { x: 520, y: 1190, z: 1.58 }, easeInOut], [ls(1), { x: 480, y: 1190, z: 1.52 }, ease]], 2);
  // posisi Budi: jalan masuk di waktu negatif
  const bx = kf(tl, [[-2.6, -300], [-.75, BX0, (x) => x]]), walking = tl < -.75 && tl > -2.6, wk = walking ? walkCycle(bx + 300, S, 1) : null;
  const bot = 1100 - 70 + 420 * k, edge = [KX - 235 - 40 + 12, Math.min(bot, 1440)];
  let arms;
  if (tl < -.6) arms = { L: reach(bx, BK, S, 1, bx + 80, 1240, -1), R: wk ? wk.arms.R : idleArms(te, 1).R };
  else if (tl < 0) { const u = easeOut(inv(-.6, 0, tl)); arms = { L: reach(bx, BK, S, 1, lerp(bx + 80, edge[0], u), lerp(1240, edge[1], u), -1), R: reach(bx, BK, S, 1, lerp(bx + 160, edge[0] + 10, u), lerp(1100, edge[1] + 30, u), 1) }; }
  else { const tug = Math.sin(te * 9) * 8; arms = { L: reach(bx, BK, S, 1, edge[0], edge[1] + tug, -1), R: reach(bx, BK, S, 1, edge[0] + 10, edge[1] + 30 - tug, 1) }; }
  const fB = EM(tl, [[-9, 'netral', { look: [.8, 0] }], [-.4, 'licik', { look: [.9, -.2] }], [H0.ge, 'bangga'], [H0.ng, 'licik', { look: [.9, -.3] }]], 1);
  const ayamFace = { jago: { eye: tl < H0.sa ? 'half' : 'wide', look: [-.6, 0] }, putih: { eye: 'wide' }, hitam: { eye: 'open' }, coklat: { eye: 'half' } };
  halaman(ctx, te, cam, { sarung: k, ayam: ayamFace, weker: { h: 23, m: 0 },
    people: [c => { tokoh(c, te, BUDI, bx, fB, arms, 1, Object.assign({ lean: tl > 0 ? -.05 : 0 }, wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {}));
      if (tl < -.6) { const h = [bx + 80, 1240]; sarungKain(c, [[h[0] - 60, h[1] - 50], [h[0] + 60, h[1] - 60], [h[0] + 70, h[1] + 70], [h[0] - 50, h[1] + 80]], te, { wave: 6 }); }
      handDot(c, ...(tl < -.6 ? [bx + 80, 1240] : [edge[0], edge[1]])); }] });
  // gelembung pikiran: weker jam 4 + KUKURUYUK dicoret
  const bub = win(tl, H0.be - .1, ls(1) + 1, .2);
  if (bub > 0) scr(ctx, c => { c.save(); c.globalAlpha = bub; c.translate(740, 560); c.scale(1.15 + .15 * bub, 1.15 + .15 * bub);
    for (const [x, y, r] of [[-250, 230, 18], [-200, 180, 26]]) { circle(c, x, y, r); fillStroke(c, '#fff', 5); }
    ellipse(c, 0, 0, 210, 150); fillStroke(c, '#fff', 7); drawWeker(c, -80, 10, .42, { h: 4, m: 0, t: tl }); sfxText(c, 'KUKU-', 70, -20, 52, 1, '#ff9a8a', -.1); sfxText(c, 'RUYUK', 90, 40, 52, 1, '#ff9a8a', -.1);
    drawX(c, 80, 10, 70, backOut(inv(H0.ng, H0.ng + .25, tl))); c.restore(); });
  tagSeq(ctx, tl, [['PAKAI SARUNG', H0.ka - .05, H0.bi, '#9fd3ff'], ['BIAR GELAP', H0.ge - .05, H0.be, '#ffd23a', 112], ['JAM 4 PAGI', H0.ja - .1, null, '#fff', 112, 1560]], 280);
  if (tl < 0) tagSeq(ctx, tl, [['MALAM KETIGA', -2.62, -.3, '#9fd3ff', 104]], 280);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, t));

// ===== 1 Rani ngetawain: "Emang ayam bisa dibohongin?"
const T1 = { ng: wt(1, 'ngetawain'), em: wt(1, 'emang'), ay: wt(1, 'ayam'), bi: wt(1, 'bisa'), di: wt(1, 'dibohongin') };
const RX1 = AYL.rani + 40;
SH(ls(1), ls(2), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: -120, y: 1190, z: 1.1 }], [T1.ng + .3, { x: -300, y: 1185, z: 1.15 }, easeOut], [T1.em, { x: -380, y: 1175, z: 1.28 }, easeInOut], [ls(2), { x: -400, y: 1165, z: 1.34 }, ease]], 2);
  const laugh = win(t, T1.ng, T1.em + .1, .1), pt = easeOut(inv(T1.em - .1, T1.em + .2, t));
  halaman(ctx, t, cam, { sarung: 1, door: 1, weker: { h: 23, m: 2 },
    people: [c => tokoh(c, t, BUDI, BX0, EM(t, [[ls(1) - .2, 'bangga'], [T1.em + .2, { eyes: 'normal', mouth: 'flat', look: [-.9, 0] }], [T1.di + .1, 'curiga', { look: [-.9, 0] }]], 1), idleArms(t, 1), 1),
      c => tokoh(c, t, RANI, RX1, EM(t, [[ls(1) - .2, { eyes: 'happy', mouth: 'teeth', browUp: .35 }], [T1.em, 'sombong', { look: [.8, .1] }]], 3),
        { L: laugh > 0 ? reach(RX1, BK, S, 1, RX1 - 30, 1290, -1) : idleArms(t, 2).L, R: reach(RX1, BK, S, 1, lerp(RX1 + 80, RX1 + 240, pt), lerp(1250, 1050, pt), 1) }, 1,
        { bob: laugh * Math.abs(Math.sin(t * 16)) * .02, headTilt: laugh * Math.sin(t * 13) * .07 })] });
  if (laugh > 0) { const p = toScreen(cam, RX1 - 60, HEADY - 170); sfxS(ctx, 'HAHAHA!', p[0], p[1], 80, laugh, '#fff', -.12); }
  tagSeq(ctx, t, [['EMANG AYAM', T1.em - .05, null, '#ffd23a', 110], ['BISA DIBOHONGIN?', T1.bi - .05, null, '#ffd23a', 100, 410]], 290);
});

// ===== 2 "Anehnya, tiap pagi yang mulai selalu si Jago merah. Ayam lain diam, nungguin dia." (kandang terbuka, subuh)
const T2 = { an: ls(2), ti: wt(2, 'tiap'), mu: wt(2, 'mulai'), se: wt(2, 'selalu'), ja: wt(2, 'jago'), me: wt(2, 'merah'), ay: wt(2, 'ayam'), di: wt(2, 'diam'), nu: wt(2, 'nungguin'), dia: wt(2, 'dia') };
SH(ls(2), ls(3), { tr: 'dissolve' }, (ctx, lt, t) => {
  const jx = KX + AYL.perch[0], cam = CKS(t, [[ls(2), { x: KX, y: 1210, z: 1.9 }], [T2.mu, { x: KX - 40, y: 1200, z: 2.2 }, easeOut], [T2.me, { x: jx + 40, y: 1190, z: 2.7 }, easeInOut], [T2.ay, { x: jx + 60, y: 1195, z: 2.65 }, ease], [T2.nu, { x: KX + 60, y: 1210, z: 2.3 }, easeInOut], [ls(3), { x: KX + 80, y: 1215, z: 2.35 }, ease]], 2);
  const cr = win(t, T2.mu, T2.me + .4, .12), stare = t > T2.mu ? [-1, -.2] : [0, 0];
  halaman(ctx, t, cam, { siang: .12, winOn: .3, bale: false,
    ayam: { jago: { crow: cr, eye: cr > .3 ? 'closed' : 'open', flap: cr * .5 }, putih: { eye: t > T2.ay ? 'wide' : 'half', look: stare }, hitam: { eye: t > T2.ay ? 'wide' : 'half', look: stare }, coklat: { eye: t > T2.ay ? 'open' : 'closed', look: stare } } });
  if (cr > 0) { const p = toScreen(cam, jx + 60, PERCH_Y - 230); sfxS(ctx, 'KUKURUYUK!', p[0] + 40, p[1] - 40, 96, cr, '#ffd23a', -.12); }
  inCam(ctx, cam, c => glint(c, jx + 30, PERCH_Y - 160, 60, t, T2.ja));
  if (t > T2.ay) inCam(ctx, cam, c => [1, 2, 3].forEach(i => { const x = KX + AYL.perch[i], a = win(t, T2.ay + i * .12, ls(3) + 1, .15); if (a > 0) { c.save(); c.globalAlpha = a; text(c, '...', x - 10, PERCH_Y - 205, 54, '#fff', INK, 8); c.restore(); } }));
  tagSeq(ctx, t, [['ANEHNYA...', ls(2) - .05, T2.ti, '#fff'], ['TIAP PAGI', T2.ti - .05, T2.se, '#9fd3ff'], ['SELALU SI JAGO', T2.se - .05, T2.ay, '#ffd23a', 108], ['YANG LAIN NUNGGU', T2.ay - .05, null, '#fff', 100]], 280);
});

// ===== 3a "Jam 4," weker di bale, Budi tidur
const T3 = { ja: ls(3), em: wt(3, '4'), di: wt(3, 'di'), da: wt(3, 'dalam'), sa: wt(3, 'sarung'), ma: wt(3, 'masih'), ge: wt(3, 'gelap'), gu: wt(3, 'gulita'), ku: wt(3, 'kukuruyuk'), te: wt(3, 'tepat'), wa: wt(3, 'waktu') };
function wekerScene(ctx, t, t0, t1, k4, o = {}) { // close-up weker di bale: 3:59 -> 4:00 pada k4
  const cam = CKS(t, [[t0, { x: 0, y: 1290, z: 1.8 }], [t1, { x: 30, y: 1295, z: 2.0 }, easeOut]], 1.5);
  halamanMalamBG(ctx, t, cam, {}); drawBale(ctx, AYL.bale[0], G, 1, {});
  budiTidur(ctx, t, EF(t, [[0, { eyes: 'closed', mouth: o.mouth || 'o' }]], 9));
  const m = t < k4 ? 59 : 0, h = t < k4 ? 3 : 4, ring = t > k4 ? win(t, k4, t1 + 1, .05) : 0;
  drawWeker(ctx, AYL.weker[0], AYL.weker[1] - 90, .42, { h, m, t, ring: ring * (o.ringAmt == null ? 0 : o.ringAmt) });
  scr(ctx, c => { c.fillStyle = 'rgba(10,10,40,.25)'; c.fillRect(0, 0, W, H); });
  if (t < k4) { const p = toScreen(cam, AYL.weker[0] + 110, AYL.weker[1] - 210); sfxS(ctx, 'TIK', p[0], p[1], 58, win(t, t0, k4, .05) * (Math.floor(t * 2) % 2), '#fff', .1); }
  return cam;
}
SH(ls(3), T3.di, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = wekerScene(ctx, t, ls(3), T3.di, T3.em);
  inCam(ctx, cam, c => glint(c, AYL.weker[0], AYL.weker[1] - 90, 70, t, T3.em));
  tagSeq(ctx, t, [['JAM 4', T3.em - .05, null, '#ffd23a', 130]], 300);
});
// ===== 3b di dalam sarung: gelap gulita, mata menyala, KUKURUYUK
// posisi mata ayam di layar (gelap) dari tata letak tenggeran, kamera dalam: {x: KX, y: 1230, z: 2.05}
const CAM_IN = { x: KX, y: 1240, z: 2.05 };
const eyeAt = (i, cam) => { const dir = i === 0 ? 1 : -1, ex = KX + AYL.perch[i] + dir * (62 + 8) * AYL.ayamS, ey = PERCH_Y - 211 * AYL.ayamS; return toScreen(cam, ex, ey); };
function gelapKandang(ctx, t, cam, o = {}) { // isi kandang di dalam sarung: hampir hitam, mata ayam menyala; o: { crowI (indeks yang berkokok), cr 0..1, hide [indeks], eyeA [..] }
  ctx.fillStyle = '#05040c'; ctx.fillRect(0, 0, W, H);
  if (o.cr > 0) { const i = o.crowI; const A = {}; AYAM_ORDER.forEach((k, j) => A[k] = { hide: j !== i, crow: o.cr, eye: 'closed', flap: o.cr * .7, rank: o.rank ? j + 1 : 0 });
    ctx.save(); applyCam(ctx, cam, 1); const p = [KX + AYL.perch[i], PERCH_Y - 120]; const g = ctx.createRadialGradient(p[0], p[1], 20, p[0], p[1], 340); g.addColorStop(0, `rgba(255,214,90,${.65 * o.cr})`); g.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 340, p[1] - 340, 680, 680);
    burst(ctx, p[0], p[1] - 40, 230 * o.cr, 13, `rgba(255,210,70,${.55 * o.cr})`, 3, .6); ayamTenggeran(ctx, t, A); ctx.restore(); }
  const eyes = []; for (let i = 0; i < 4; i++) { if ((o.hide || []).includes(i) || (o.cr > 0 && i === o.crowI)) continue; const p = eyeAt(i, cam), bl = (Math.sin(t * 1.3 + i * 2.1) > .96) ? .1 : 1; eyes.push([p[0], p[1], 12, (o.eyeA ? o.eyeA[i] : 1) * bl]); }
  mataGelap(ctx, eyes, 0);
  // serat sarung samar di tepi
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 960, 400, 540, 960, 1150); g.addColorStop(0, 'rgba(47,90,168,0)'); g.addColorStop(1, 'rgba(47,90,168,.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
}
SH(T3.di, T3.te, { tr: 'whip' }, (ctx, lt, t) => {
  const cr = easeOut(inv(T3.ku - .08, T3.ku + .15, t)) * (1 - inv(T3.te - .25, T3.te, t) * .2), sh = hitShake(t, [T3.ku], 22);
  const cam = shCam(CKS(t, [[T3.di, { x: KX, y: 1240, z: 1.85 }], [T3.ku, { x: KX - 20, y: 1240, z: 2.05 }, easeOut], [T3.te, { x: KX - 60, y: 1230, z: 2.25 }, easeOut]], 1), sh);
  gelapKandang(ctx, t, cam, { crowI: 0, cr, eyeA: [1, inv(T3.da, T3.da + .2, t), inv(T3.ma, T3.ma + .2, t), inv(T3.ge, T3.ge + .2, t)] });
  sfxS(ctx, 'KUKURUYUK!', 540, 560, 130, win(t, T3.ku - .05, T3.te + .2, .06), '#ffd23a', -.1);
  tagSeq(ctx, t, [['DI DALAM SARUNG', T3.di - .05, T3.ge, '#9fd3ff', 96], ['GELAP GULITA', T3.ge - .05, T3.ku, '#fff', 112]], 300);
});
// ===== 3c "Tepat waktu." kandang bergoyang, Budi terbangun di bale
SH(T3.te, ls(4), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T3.te, { x: 330, y: 1230, z: 1.02 }], [ls(4), { x: 300, y: 1235, z: 1.1 }, easeOut]], 2);
  const up = easeOut(inv(T3.te, T3.te + .25, t)), jump = Math.sin(Math.PI * inv(T3.te, T3.te + .35, t)) * .05;
  halamanMalamBG(ctx, t, cam, {}); drawKandang(ctx, KX, G, 1, { t, sarung: 1, sarungShake: 1 }); drawBale(ctx, AYL.bale[0], G, 1, {});
  budiDuduk(ctx, t, { face: EF(t, [[0, { eyes: 'wide', mouth: 'o', browUp: 1, sweat: 1 }]], 10), bob: -jump, arms: { L: [1.2 * up, -.5], R: [1.3 * up, -.6] }, lean: -.08 * up });
  drawWeker(ctx, AYL.weker[0], AYL.weker[1] - 90, .42, { h: 4, m: 0, t, ring: 1 });
  const p = toScreen(cam, KX - 60, 920); sfxS(ctx, 'KUKURUYUK!', p[0], p[1], 90, 1, '#ffd23a', .08);
  tagSeq(ctx, t, [['TEPAT WAKTU', T3.te - .05, null, '#ffd23a', 112]], 300);
});

// ===== 4 "Malam kedua, si Jago dipindah ke kandang belakang." Budi menggendong si Jago ke kandang kecil
const T4 = { ma: ls(4), ke: wt(4, 'kedua'), si: wt(4, 'si'), ja: wt(4, 'jago'), di: wt(4, 'dipindah'), kd: wt(4, 'kandang'), be: wt(4, 'belakang') };
const KC = AYL.kecil[0];
SH(ls(4), ls(5), { tr: 'dissolve' }, (ctx, lt, t) => {
  const bx = kf(t, [[ls(4), -520], [T4.be + .1, KC + 250, x => x]]), wk = t < T4.be + .1 ? walkCycle(-520 - bx, S, 1) : null;
  const inK = t > T4.be + .25;
  const cam = CKS(t, [[ls(4), { x: -560, y: 1200, z: 1.15 }], [T4.di, { x: -820, y: 1200, z: 1.2 }, x => x], [ls(5), { x: -1170, y: 1220, z: 1.3 }, easeOut]], 2);
  const hand = [bx - 130, 1180];
  halamanMalamBG(ctx, t, cam, { kecil: { inside: c => { if (inK) drawAyam(c, 0, -AYL.leg - 80, AYL.ayamS, { t, kind: 'jago', flip: 1, eye: 'half' }); } } });
  drawKandang(ctx, KX, G, 1, { t, sarung: 1 });
  tokoh(ctx, t, BUDI, bx, EM(t, [[ls(4) - .2, 'licik', { look: [-.6, .3] }], [T4.be, 'bangga']], 1),
    { L: reach(bx, BK, S, -1, hand[0], hand[1], 1), R: wk ? wk.arms.R : idleArms(t, 1).R }, -1, wk ? { legs: wk.legs, bob: wk.bob, footDir: wk.footDir } : {});
  if (!inK) drawAyam(ctx, hand[0] - 20, hand[1] + 70, .5, { t, kind: 'jago', flip: -1, eye: 'half', look: [.5, 0], flap: .2 + .2 * Math.sin(t * 9) });
  tagSeq(ctx, t, [['MALAM KEDUA', ls(4) - .05, T4.si, '#9fd3ff'], ['SI JAGO DIPINDAH', T4.si - .05, T4.kd, '#ffd23a', 100], ['KANDANG BELAKANG', T4.kd - .05, null, '#fff', 100]], 290);
});

// ===== 5 "Jam 4, gantian ayam nomor dua yang berkokok duluan."
const T5 = { ja: ls(5), em: wt(5, '4'), ga: wt(5, 'gantian'), ay: wt(5, 'ayam'), no: wt(5, 'nomor'), du: wt(5, 'dua'), be: wt(5, 'berkokok'), dl: wt(5, 'duluan') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cr = easeOut(inv(T5.no - .05, T5.no + .2, t)), sh = hitShake(t, [T5.no], 20);
  const cam = shCam(CKS(t, [[ls(5), { x: KX - 40, y: 1240, z: 1.85 }], [T5.ga, { x: KX - 60, y: 1240, z: 2.0 }, easeOut], [T5.no, { x: KX + AYL.perch[1] * .6, y: 1235, z: 2.2 }, easeInOut], [ls(6), { x: KX + AYL.perch[1] * .6, y: 1235, z: 2.3 }, ease]], 1), sh);
  gelapKandang(ctx, t, cam, { crowI: 1, cr, hide: [0], rank: true });
  // tempat si Jago kosong: tanda tanya
  const p0 = eyeAt(0, cam); scr(ctx, c => { c.save(); c.globalAlpha = win(t, T5.ga - .1, T5.no, .12); text(c, '?', p0[0], p0[1], 120, '#9fd3ff', INK, 10); c.restore(); });
  scr(ctx, c => { const a = win(t, ls(5) - .05, T5.ga + .1, .1); if (a > 0) { c.save(); c.globalAlpha = a; drawWeker(c, 540, 760, .6, { h: 4, m: 0, t, ring: 1, glow: 1 }); c.restore(); } });
  sfxS(ctx, 'KUKURUYUK!', 540, 560, 124, win(t, T5.no - .05, ls(6) + .2, .06), '#ffffff', -.1);
  tagSeq(ctx, t, [['JAM 4 LAGI', ls(5) - .05, T5.ga, '#ffd23a', 112], ['AYAM NOMOR DUA!', T5.no - .05, null, '#ffd23a', 104]], 300);
});

// ===== 6 Budi lemas: "Ini ayam pakai alarm?"
const T6 = { bu: ls(6), le: wt(6, 'lemas'), in: wt(6, 'ini'), al: wt(6, 'alarm') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: -80, y: 1180, z: 1.6 }], [T6.in, { x: -60, y: 1170, z: 1.75 }, easeOut], [ls(7), { x: -50, y: 1165, z: 1.85 }, ease]], 2);
  const slump = easeOut(inv(T6.le - .1, T6.le + .4, t));
  halamanMalamBG(ctx, t, cam, { siang: .1 }); drawKandang(ctx, KX, G, 1, { t, sarung: 1, sarungShake: .4 }); drawBale(ctx, AYL.bale[0], G, 1, {});
  budiDuduk(ctx, t, { face: EM(t, [[ls(6) - .2, { eyes: 'half', mouth: 'wobble', browAng: .4, sweat: 1, look: [.3, .4] }], [T6.in, { eyes: 'half', mouth: 'o', browAng: .45, sweat: 1, look: [.9, -.1] }]], 11),
    lean: .12 * slump, tilt: .12 * slump, arms: { L: [.1, -.05], R: [.1, -.05] } });
  // kantung mata
  inCam(ctx, cam, c => drawWeker(c, AYL.weker[0], AYL.weker[1] - 90, .42, { h: 4, m: 5, t }));
  tagSeq(ctx, t, [['BUDI LEMAS', T6.le - .05, T6.in, '#9fd3ff'], ['PAKAI ALARM?', T6.in - .05, null, '#ffd23a', 112]], 290);
});

// ===== 7a "Kata Nenek, memang. Ayam nggak nunggu matahari,"
const T7 = { ka: ls(7), ne: wt(7, 'nenek'), me: wt(7, 'memang'), ay: wt(7, 'ayam'), ng: wt(7, 'nggak'), nu: wt(7, 'nunggu'), mt: wt(7, 'matahari'), di: wt(7, 'di'), ba: wt(7, 'badannya'), ada: wt(7, 'ada'), ja: wt(7, 'jam'), se: wt(7, 'sendiri') };
const NX7 = 120;
SH(ls(7), T7.di, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 40, y: 1150, z: 1.15 }], [T7.me, { x: 60, y: 1140, z: 1.25 }, easeOut], [T7.ay, { x: 120, y: 1060, z: 1.2 }, easeInOut], [T7.mt, { x: 300, y: 900, z: 1.1 }, easeInOut], [T7.di, { x: 320, y: 880, z: 1.08 }, ease]], 2);
  const nod = win(t, T7.me, T7.me + .5, .05) * Math.sin((t - T7.me) * 18) * .06;
  const jh = [NX7 + 150, 1180];
  halaman(ctx, t, cam, { siang: .35, winOn: 0, bale: true, sarung: 0, ayam: { jago: { hide: true }, putih: { eye: 'open' }, hitam: { eye: 'open' }, coklat: { eye: 'half' } }, weker: { h: 6, m: 0 },
    people: [c => { tokoh(c, t, NENEK, NX7, EM(t, [[ls(7) - .2, { eyes: 'happy', mouth: 'smile' }], [T7.ng, 'sombong', { look: [.6, -.6] }]], 4), { R: reach(NX7, BK, S, 1, jh[0], jh[1] - 30, 1), L: idleArms(t, 2).L }, 1, { headTilt: nod });
      drawAyam(c, jh[0] + 40, jh[1] + 90, .55, { t, kind: 'jago', eye: 'half', look: [0, -.5] }); handDot(c, jh[0], jh[1] - 30); },
      c => budiDuduk(c, t, { x: AYL.bale[0] - 60, face: EM(t, [[ls(7) - .2, { eyes: 'half', mouth: 'flat', sweat: .6, look: [.9, 0] }], [T7.mt, 'takjub', { look: [.6, -.8] }]], 1), lean: .08 })] });
  // matahari dicoret
  const sk = backOut(inv(T7.mt - .1, T7.mt + .25, t));
  if (sk > 0) inCam(ctx, cam, c => { c.save(); c.translate(560, 420); c.scale(sk, sk); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .4; line(c, Math.cos(a) * 110, Math.sin(a) * 110, Math.cos(a) * 160, Math.sin(a) * 160, 14, AYP.sunDk); }
    circle(c, 0, 0, 95); fillStroke(c, AYP.sun, 8); c.restore(); drawX(c, 560, 420, 120, backOut(inv(T7.mt + .3, T7.mt + .55, t))); });
  tagSeq(ctx, t, [['KATA NENEK: MEMANG', T7.me - .1, T7.ay, '#ff9ad0', 92], ['NGGAK NUNGGU MATAHARI', T7.ay - .05, null, '#ffd23a', 78]], 300);
});
// ===== 7b "di badannya ada jam sendiri." rontgen si Jago: weker di dalam badan
function rontgenBG(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d2140'); g.addColorStop(1, '#06101f'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(95,182,255,.12)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const sy = (t * 300) % (H + 200) - 100; const sg = ctx.createLinearGradient(0, sy - 60, 0, sy + 60); sg.addColorStop(0, 'rgba(95,182,255,0)'); sg.addColorStop(.5, 'rgba(95,182,255,.18)'); sg.addColorStop(1, 'rgba(95,182,255,0)'); ctx.fillStyle = sg; ctx.fillRect(0, sy - 60, W, 120);
}
SH(T7.di, ls(8), { tr: 'dissolve' }, (ctx, lt, t) => {
  rontgenBG(ctx, t);
  const zk = kf(t, [[T7.di, 1.0], [T7.ja, 1.15, easeOut], [ls(8), 1.2, ease]]), xr = easeInOut(inv(T7.di, T7.ba + .3, t));
  ctx.save(); ctx.translate(540, 960); ctx.scale(zk, zk); ctx.translate(-540, -960);
  drawAyam(ctx, 600, 1330, 2.5, { t, kind: 'jago', xray: xr, eye: 'open', look: [-.4, 0], jamH: 4, jamM: 0 });
  ctx.restore();
  const p = [540 + (600 - 10 * 2.5 - 540) * zk, 960 + (1330 - 112 * 2.5 - 960) * zk]; glint(ctx, p[0] + 60, p[1] - 60, 90, t, T7.ja);
  scr(ctx, c => { c.save(); c.globalAlpha = win(t, T7.ja, ls(8) + 1, .15); c.translate(p[0], p[1]); for (let i = 0; i < 2; i++) { const r = 200 + ((t * 120 + i * 60) % 120); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = 6; c.strokeStyle = 'rgba(255,230,120,.5)'; c.stroke(); } c.restore(); });
  tagSeq(ctx, t, [['DI BADANNYA', T7.ba - .05, T7.ja, '#9fd3ff', 110], ['ADA JAM SENDIRI!', T7.ja - .1, null, '#ffd23a', 104]], 300);
});

// ===== 8a "Gelap atau terang, jamnya bunyi" layar dibelah: kiri gelap (sarung), kanan terang; dua jam berbunyi bersamaan
const T8 = { ge: ls(8), at: wt(8, 'atau'), te: wt(8, 'terang'), ja: wt(8, 'jamnya'), bu: wt(8, 'bunyi'), n2: wt(8, '2'), jm: wt(8, 'jam'), se: wt(8, 'sebelum'), pa: wt(8, 'pagi') };
SH(ls(8), T8.n2, { tr: 'whip' }, (ctx, lt, t) => {
  const ring = win(t, T8.bu - .05, T8.n2 + 1, .06), sl = easeOut(inv(ls(8), ls(8) + .35, t));
  // kiri: gelap
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); ctx.fillStyle = '#070611'; ctx.fillRect(0, 0, 540, H); const g = ctx.createRadialGradient(270, 960, 100, 270, 960, 700); g.addColorStop(0, 'rgba(47,90,168,.25)'); g.addColorStop(1, 'rgba(47,90,168,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 540, H);
  drawAyam(ctx, 280, 1280, 1.45, { t, kind: 'jago', xray: .85, eye: 'glow', ring, crow: ring * .9 }); ctx.restore();
  // kanan: terang
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); const g2 = ctx.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, AYP.skyDay); g2.addColorStop(1, AYP.skyDay2); ctx.fillStyle = g2; ctx.fillRect(540, 0, 540, H);
  circle(ctx, 960, 680, 60); fillStroke(ctx, AYP.sun, 7); ctx.fillStyle = AYP.ground; ctx.fillRect(540, 1290, 540, 700);
  drawAyam(ctx, 800, 1280, 1.45, { t: t + 1, kind: 'jago', xray: .85, eye: 'open', ring, crow: ring * .9 }); ctx.restore();
  line(ctx, 540, 0, 540, H, 14, '#fff'); line(ctx, 540, 0, 540, H, 6);
  scr(ctx, c => { text(c, 'GELAP', 270, 520, 84, '#9fd3ff', INK, 12); text(c, 'TERANG', 810, 520, 84, '#ffd23a', INK, 12); });
  sfxS(ctx, 'KRIIING!', 540, 760, 110, ring, '#fff', -.08);
  tagSeq(ctx, t, [['DUA-DUANYA BUNYI!', T8.bu - .05, null, '#ffd23a', 82]], 330);
});
// ===== 8b "2 jam sebelum pagi." garis waktu jam 2..6, matahari di jam 6, kokok di jam 4
SH(T8.n2, ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#141a40'); g.addColorStop(.7, '#3a3f7a'); g.addColorStop(1, '#ffb070'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) { ctx.globalAlpha = .6; star5(ctx, 60 + (i * 173) % 700, 220 + (i * 97) % 500, 8 + (i % 3) * 3, 0, AYP.star); } ctx.globalAlpha = 1;
  const X = h => 150 + (h - 2) * 195, Y = 1060, gk = easeOut(inv(T8.n2 - .1, T8.n2 + .4, t));
  line(ctx, X(2) - 40, Y, lerp(X(2) - 40, X(6) + 60, gk), Y, 16, '#fff'); line(ctx, X(2) - 40, Y, lerp(X(2) - 40, X(6) + 60, gk), Y, 6);
  for (let h = 2; h <= 6; h++) { const a = inv(T8.n2 + (h - 2) * .08, T8.n2 + (h - 2) * .08 + .15, t); if (a <= 0) continue; ctx.globalAlpha = a; line(ctx, X(h), Y - 30, X(h), Y + 30, 10, '#fff'); text(ctx, 'JAM ' + h, X(h), Y + 90, 44, '#fff', INK, 8); ctx.globalAlpha = 1; }
  // matahari di jam 6 (pagi)
  const sk = backOut(inv(T8.pa - .1, T8.pa + .25, t)); if (sk > 0) { ctx.save(); ctx.translate(X(6), Y - 200); ctx.scale(sk, sk); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .5; line(ctx, Math.cos(a) * 75, Math.sin(a) * 75, Math.cos(a) * 110, Math.sin(a) * 110, 11, AYP.sunDk); } circle(ctx, 0, 0, 65); fillStroke(ctx, AYP.sun, 7); ctx.restore(); text(ctx, 'PAGI', X(6), Y + 160, 52, '#ffd23a', INK, 9); }
  // ayam berkokok di jam 4
  const kk = easeOut(inv(T8.n2, T8.n2 + .5, t)), cx = X(4);
  if (kk > 0) { ctx.save(); ctx.globalAlpha = kk; rrect(ctx, X(4) - 50, Y - 26, 100, 52, 26); ctx.fillStyle = 'rgba(255,210,70,.85)'; ctx.fill(); ctx.restore();
    drawAyam(ctx, cx, Y - 40, .9, { t, kind: 'jago', crow: .5 + .5 * Math.abs(Math.sin(t * 5)), eye: 'closed', alpha: kk }); }
  // panah jarak 2 jam
  const ak = easeOut(inv(T8.jm - .1, T8.se + .2, t)); if (ak > 0) { const y = Y - 420; ctx.save(); ctx.globalAlpha = ak; line(ctx, cx, y, lerp(cx, X(6), ak), y, 10, '#fff'); path(ctx, [[lerp(cx, X(6), ak) + 6, y], [lerp(cx, X(6), ak) - 34, y - 26], [lerp(cx, X(6), ak) - 34, y + 26]]); fillStroke(ctx, '#fff', 5);
    text(ctx, '2 JAM', (cx + X(6)) / 2, y - 60, 64, '#ffd23a', INK, 10); ctx.restore(); }
  tagSeq(ctx, t, [['2 JAM', T8.n2 - .05, T8.se, '#ffd23a', 120], ['SEBELUM PAGI', T8.se - .05, null, '#fff', 110]], 330);
});

// ===== 9 "Dan yang boleh bunyi duluan cuma ayam paling berkuasa. Yang lain nahan, nunggu giliran."
const T9 = { da: ls(9), bo: wt(9, 'boleh'), bu: wt(9, 'bunyi'), du: wt(9, 'duluan'), cu: wt(9, 'cuma'), pa: wt(9, 'paling'), be: wt(9, 'berkuasa'), ya: wt(9, 'yang', 0, 1), la: wt(9, 'lain'), na: wt(9, 'nahan'), nu: wt(9, 'nunggu'), gi: wt(9, 'giliran') };
SH(ls(9), ls(10), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: KX, y: 1225, z: 1.75 }], [T9.pa, { x: KX - 80, y: 1215, z: 2.15 }, easeInOut], [T9.na, { x: KX + 70, y: 1225, z: 2.05 }, easeInOut], [T9.gi, { x: KX, y: 1230, z: 1.85 }, easeInOut], [ls(10), { x: KX, y: 1235, z: 1.8 }, ease]], 2);
  const cr0 = win(t, T9.bu - .05, T9.cu + .3, .1), crown = backOut(inv(T9.be - .05, T9.be + .3, t));
  const hold = win(t, T9.na - .2, T9.gi, .2), turn = i => win(t, T9.gi - .1 + (i - 1) * .32, T9.gi + .3 + (i - 1) * .32, .08);
  const A = { jago: { rank: 1, crown, crow: cr0, eye: cr0 > .3 ? 'closed' : 'half' } };
  ['putih', 'hitam', 'coklat'].forEach((k, j) => { const i = j + 1, tc = turn(i); A[k] = { rank: i + 1, hold: hold * (1 - tc), crow: tc, eye: tc > .3 ? 'closed' : hold > .3 ? 'wide' : 'open', look: [1, -.2] }; });
  halaman(ctx, t, cam, { siang: .2, winOn: .3, bale: false, ayam: A });
  if (cr0 > 0) { const p = toScreen(cam, KX + AYL.perch[0] + 60, PERCH_Y - 250); sfxS(ctx, 'KUKURUYUK!', p[0] + 60, p[1] - 30, 90, cr0, '#ffd23a', -.12); }
  [1, 2, 3].forEach(i => { const a = turn(i); if (a > 0) { const p = toScreen(cam, KX + AYL.perch[i], PERCH_Y - 250); sfxS(ctx, 'KOK!', p[0], p[1] - 40 * i, 80, a, '#fff', i % 2 ? .12 : -.12); } });
  tagSeq(ctx, t, [['YANG BOLEH DULUAN', T9.bo - .05, T9.pa, '#fff', 96], ['PALING BERKUASA', T9.pa - .05, T9.ya, '#ffd23a', 104], ['YANG LAIN NAHAN', T9.ya - .05, T9.gi, '#ff9a8a', 100], ['GILIRAN!', T9.gi - .05, null, '#9fd3ff', 120]], 290);
});

// ===== 10 analogi: "Kayak perut kita yang udah lapar jam 12, padahal belum lihat jam." (siang, Budi di bale, weker membelakangi)
const T10 = { ka: ls(10), pe: wt(10, 'perut'), ki: wt(10, 'kita'), la: wt(10, 'lapar'), ja: wt(10, 'jam'), n12: wt(10, '12'), pd: wt(10, 'padahal'), be: wt(10, 'belum'), li: wt(10, 'lihat'), jm: wt(10, 'jam', 0, 1) };
SH(ls(10), ls(11), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: -80, y: 1230, z: 1.45 }], [T10.la, { x: -120, y: 1260, z: 1.6 }, easeOut], [T10.pd, { x: -60, y: 1270, z: 1.65 }, ease], [T10.jm, { x: -60, y: 1290, z: 1.72 }, easeInOut], [ls(11), { x: -50, y: 1295, z: 1.76 }, ease]], 2);
  const growl = win(t, T10.la - .1, T10.pd, .1), turnK = easeInOut(inv(T10.jm - .05, T10.jm + .3, t));
  halamanMalamBG(ctx, t, cam, { siang: 1, winOn: 0 }); drawKandang(ctx, KX, G, 1, { t, inside: c => ayamTenggeran(c, t, { jago: { hide: true } }, true) }); drawBale(ctx, AYL.bale[0], G, 1, {});
  const bxp = AYL.bale[0] - 60;
  budiDuduk(ctx, t, { x: bxp, face: EM(t, [[ls(10) - .2, 'netral', { look: [.5, .5] }], [T10.la, { eyes: 'wide', mouth: 'o', browUp: .6, look: [0, .8] }], [T10.be, 'curiga', { look: [.9, .2] }], [T10.jm + .2, 'takjub', { look: [.9, .3] }]], 1),
    arms: { L: reach(bxp, SEAT + .3 * S - 6, S, 1, bxp + 10, SEAT - 60, -1), R: reach(bxp, SEAT + .3 * S - 6, S, 1, bxp + 60, SEAT - 50, 1) } });
  // weker membelakangi lalu berputar menghadap: jam 12
  inCam(ctx, cam, c => { const wx = AYL.weker[0] + 30, wy = AYL.weker[1] - 90; c.save(); c.translate(wx, wy); c.scale(Math.max(.05, Math.abs(Math.cos(turnK * Math.PI))), 1); drawWeker(c, 0, 0, .42, { h: 12, m: 0, t, back: turnK < .5, ring: turnK >= 1 ? win(t, T10.jm + .3, ls(11) + 1, .05) : 0 }); c.restore();
    if (growl > 0) { const bx = bxp + 10, by = SEAT - 70; for (let i = 0; i < 3; i++) { c.save(); c.globalAlpha = growl; c.beginPath(); c.arc(bx + 50, by, 40 + i * 26 + Math.sin(t * 20) * 4, -.8, .8); c.lineWidth = 7; c.strokeStyle = '#fff'; c.stroke(); c.restore(); } } });
  if (growl > 0) { const p = toScreen(cam, bxp + 150, SEAT - 160); sfxS(ctx, 'KRUCUK!', p[0], p[1], 84, growl, '#ffd23a', -.1); }
  tagSeq(ctx, t, [['PERUT LAPAR', T10.la - .05, T10.ja, '#fff', 108], ['JAM 12', T10.ja - .05, T10.pd, '#ffd23a', 120], ['BELUM LIHAT JAM', T10.be - .05, null, '#9fd3ff', 100]], 300);
});

// ===== 11 loop: "Malam ketiga, tetap aja," hook diputar dengan waktu negatif, frame terakhir = frame 0
SH(ls(11), ENDT, { tr: 'dissolve' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30)));

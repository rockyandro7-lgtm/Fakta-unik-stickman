// ---------- Mitos Rumahan: "Nutup semua aplikasi biar baterai HP awet?" (~64 dtk, tanpa CTA) ----------
// Bentuk cerita ke-46 "uji banding seharian + tersangka yang salah": HP Budi (ditutup tiap 5 menit) vs HP Rani (40 aplikasi kebuka).
// Jawaban: aplikasi di daftar lagi tidur; ditutup = dibuka dari nol, lebih berat; yang rakus layar terang mentok (sudah silau sejak frame 0).
// Loop: shot terakhir = hook dengan waktu negatif (jempol menggeser kecerahan lagi, lalu menyapu), frame terakhir = frame 0.
setTokoh(HCL.ft, HCL.s);
const HY = HCL.hy, SX = HCL.sit, K = HCL.kasurY;
const HPX = 655, HPY = 985, HPS = .68;
const TIDUR_F = { eyes: 'happy', mouth: 'flat' };
const tanganHP = (hx, hy, s) => ({ L: [hx - 150 * s - 4, hy + 70 * s], R: [hx + 152 * s, hy + 170 * s] });
const lenganHP = (px, g) => ({ L: armTo(px, 1, g.L[0], g.L[1], 1), R: armTo(px, 1, g.R[0], g.R[1], -1) });
const tanganDot = (c, g, r = 19) => { handDot(c, g.L[0], g.L[1], r); handDot(c, g.R[0], g.R[1], r); };
const jamStr = h => String(Math.floor(h)).padStart(2, '0') + '.00';
// kamar siang (env_hpcas): tokoh duduk di ranjang (kaki tertutup selimut), org = tokoh berdiri
function kamarA(ctx, t, cam, o = {}) {
  const who = o.who || 'B'; kamarBG(ctx, t, cam, { who, night: 0 }); ranjangBack(ctx, { night: 0 });
  if (o.f) { ctx.save(); ctx.beginPath(); ctx.rect(-2000, -2000, 5000, 2000 + K + 70); ctx.clip(); tokoh(ctx, t, o.P || BUDI, o.x || SX, o.f, o.a, o.flip || 1, Object.assign({ shadow: false }, o.e || {})); ctx.restore(); }
  selimutHC(ctx, 'duduk', who, 0, t);
  for (const p of o.org || []) tokoh(ctx, t, p.P, p.x, p.f, p.a, p.flip || 1, p.e || {});
  if (o.front) o.front(ctx);
}

// ===== 0 HOOK: Tiap 5 menit, Budi nutup semua aplikasi di HP-nya, biar baterainya awet. =====
const H0 = { li: wt(0, '5'), nu: wt(0, 'nutup'), se: wt(0, 'semua'), ap: wt(0, 'aplikasi'), hp: wt(0, 'hpnya'), bi: wt(0, 'biar'), ba: wt(0, 'baterainya'), aw: wt(0, 'awet') };
const SW0 = [-.15, .62, H0.nu, H0.se, H0.ap + .12, H0.hp + .2, H0.bi + .05];
// ----- 3D: Budi duduk di ranjang, HP besar di depannya menghadap kamera -----
const HP3H = .54;                                            // tinggi HP 3D (tetap lebih besar dari HP asli supaya layar terbaca)
const BUDI_K = [KM3.sitX, KM3.sitZ];                          // tempat duduk di ranjang
// kamera [eye xyz, at xyz, fov]; sudut dasar adegan kamar (dekat = didorong ke HP)
const camK = (q, dx = 0) => [lerp(.7, .5, q) + dx, lerp(1.42, 1.3, q), lerp(3.9, 3.0, q), lerp(-.02, .06, q) + dx * .5, lerp(1.0, .98, q), -.5, 40];
const kamK = (t, keys) => { const c = kf(t, keys); return { eye: [c[0], c[1], c[2]], at: [c[3], c[4], c[5]], fov: c[6], shCenter: [-.2, .8, -.6] }; };
const AIMK = camK(.5).slice(0, 3);        // HP di kamar menghadap titik ini (tidak ikut berputar saat kamera bergerak)
const ID2 = { x: 540, y: 960, z: 1 };       // kamera 2D identitas (untuk efek 2D di koordinat layar)
const RANI_K = [-.5, -.72];                 // Rani duduk di ranjang (kamarnya)
const locW = (x, z, yaw, lx, ly, lz) => [x + lx * Math.cos(yaw) + lz * Math.sin(yaw), ly, z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
const bicara = (f, t, a, b) => Object.assign({}, f, { talk: talkAt(t, a, b) });
const hpScr = (h, lx, ly, lz = 20) => { const a = G3.project(h.pt(lx, ly, lz)), b = G3.project(h.pt(lx + 100, ly, lz)); return [a[0], a[1], Math.hypot(b[0] - a[0], b[1] - a[1]) / 100]; };
// ----- HP dipegang alami (revisi 21-12, masukan pemilik): HP di depan dada, condong ke mata tokoh dan sedikit "dicurangi" ke kamera
// supaya layar tetap terbaca. Tangan jauh (R) menyangga HP dari belakang sisi kiri; tangan dekat (L) memegang sisi kanan,
// atau (o.swipe) menyapu layar dengan telunjuk: nempel saat menyapu ke atas, terangkat saat kembali ke bawah.
function poseHP(o = {}) {
  const X = o.x == null ? KM3.sitX : o.x, Z = o.z == null ? KM3.sitZ : o.z, yaw = o.yaw == null ? .55 : o.yaw, t = o.t || 0, off = o.off || [.46, .93, .2];
  const P = [X + off[0] + Math.sin(t * 1.3) * .003, off[1] + Math.sin(t * 1.7) * .004, Z + off[2]];
  const hy = yaw + (o.headYaw == null ? .05 : o.headYaw), eye = [X + Math.sin(hy) * .25, 1.22, Z + Math.cos(hy) * .25];
  const dC = V3.norm(V3.sub(AIMK, P)), dE = V3.norm(V3.sub(eye, P)), n = V3.norm(V3.lerp(dE, dC, o.cheat == null ? .78 : o.cheat));
  return { P, n, nc: V3.norm(V3.lerp(n, dC, .6)), M: hpHadap(P, V3.add(P, n), { pk: 1, roll: o.roll || 0 }), X, Z, yaw };
}
// kamera dekat ke layar HP (arah = arah layar menghadap), Q dari poseHP
const camHP = (Q, d, fov = 40) => { const e = V3.add(Q.P, V3.mul(Q.nc, d)); return [e[0], e[1], e[2], Q.P[0], Q.P[1], Q.P[2], fov]; };
// kamera dua tokoh (Rani duduk kiri, satu tokoh berdiri kanan)
const camW = q => [lerp(.3, .24, q), lerp(1.45, 1.36, q), lerp(4.5, 3.8, q), lerp(.04, .08, q), lerp(1.0, .98, q), -.5, 40];
// gerak telunjuk menyapu kartu ke atas, sinkron dengan swPh(lt, times, d): nempel dan ikut kartu naik (60% pertama),
// lalu terangkat dan turun lagi sebelum sapuan berikutnya
function usapT(lt, times, d = .3, x0 = 30, y0 = 165, y1 = -175) {
  let i = -1; for (let j = 0; j < times.length; j++) if (lt >= times[j]) i = j;
  if (i < 0) return { x: x0, y: y0, lift: .1 };
  const s0 = times[i], c = s0 + d * .6, nx = i + 1 < times.length ? times[i + 1] : s0 + 1.5;
  if (lt < c) { const q = easeInOut(inv(s0, s0 + d, lt)), y = Math.max(y1, y0 - easeIn(q) * 760); return { x: lerp(x0, x0 - 25, inv(y0, y1, y)), y, lift: 0 }; }
  const r = easeInOut(inv(c, Math.max(c + .1, nx - .02), lt));
  return { x: lerp(x0 - 25, x0, r), y: lerp(y1, y0, r), lift: Math.sin(r * Math.PI) * .75 + .1 * r };
}
const FINGER = { dx: -62, dy: 100, dz: 58 };           // posisi pangkal tangan relatif ujung telunjuk (lokal HP)
function dudukHP(o) {
  const Q = o.pose || poseHP(o);
  const h = hp3d(Q.M, Object.assign({ h: HP3H, key: o.key || 'budi', col: APP.caseB, t: o.t }, o.hp));
  const zb = -HP_D * .5 - 20, s = o.swipe, lz = s ? HP_D / 2 + 5 + (s.lift || 0) * 75 : 0;
  const rest = s ? clamp(s.rest || 0) : 1, hold = h.pt(-40, 270, -50), tip = s && rest < .55 ? h.pt(s.x, s.y, lz) : null, hd = s ? V3.lerp(h.pt(s.x + FINGER.dx, s.y + FINGER.dy, lz + FINGER.dz), hold, easeInOut(rest)) : hold;
  const B = stick3d(Object.assign({}, o.P || BUDI3, { x: Q.X, z: Q.Z, sit: KM3.seat, yaw: Q.yaw, headYaw: o.headYaw == null ? .05 : o.headYaw, armLen: o.armLen || 1.6, headPitch: o.headPitch == null ? .1 : o.headPitch, lean: o.lean || 0, t: o.t, face: o.face,
    arms: { R: { to: h.pt(-172, 150, -50), poleL: [.5, -1, -.3], max: 1.35 }, L: { to: hd, poleL: [.7, -1, .1], max: 1.35 } } }));
  if (tip) { const tp = rest > 0 ? V3.lerp(tip, B.hand.L, rest / .55) : tip; G3.add({ mesh: G3.mesh.tube(), M: M4.seg(B.hand.L, tp, .018), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(tp), M4.S(.02)), col: INK, recv: false }); }
  return { h, B, Q };
}
const budiHP = o => dudukHP(o);
// jari menunjuk / jempol: tabung pendek dari tangan ke arah d
const jari3 = (hand, d, len = .075, r = .016) => { const e = V3.add(hand, V3.mul(V3.norm(d), len)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, e, r), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(r * 1.1)), col: INK, recv: false }); };
// gelembung pikiran di dekat kepala tokoh (koordinat layar)
const pikir = (ctx, head, k, draw, dx = -40, dy = -300, r = 135) => { if (k <= 0) return; const p = G3.project(head); scr(ctx, c => gelembung(c, p[0] + dx, p[1] + dy, r, k, [p[0] + dx * .2, p[1] - 150], gg => { gg.save(); gg.translate(p[0] + dx - 600, p[1] + dy - 740); draw(gg); gg.restore(); }, '#e6e9f2')); };
function hookScene(ctx, lt, t) {
  const te = lt + 50;
  const ph = swPh(lt, SW0), f = ph % 1, up = easeOut(inv(0, .55, f)) * (1 - easeInOut(inv(.6, 1, f)));
  const cer = lt < -1.75 ? .15 : lerp(.15, 1, easeInOut(inv(-1.75, -1.1, lt))), terang = inv(.5, 1, cer), home = lt < -.8, op = easeOut(inv(-.8, -.45, lt));
  // telunjuk: geser kecerahan (lt -1.75..-1.1), lalu sapuan ke atas tiap SW0
  let tl = usapT(lt, SW0);
  if (lt < -1.05) tl = lt < -1.75 ? { x: -77 + Math.sin(te * 2.3) * 8, y: 152, lift: .5 + .25 * Math.sin(te * 3.1) } : { x: -110 + 220 * cer, y: 150, lift: .5 * (1 - easeOut(inv(-1.75, -1.6, lt))) };
  else if (lt < SW0[0]) { const q = easeInOut(inv(-1.05, -.55, lt)); tl = { x: lerp(110, 30, q), y: lerp(150, 165, q), lift: Math.sin(q * Math.PI) * .9 + q * .1 }; }
  const fB = EM(lt, [[-9, 'datar', { look: [.9, .2] }], [-1.75, 'licik', { look: [.9, .1] }], [-.7, 'ngeden', { eyes: 'squint', look: [.9, 0] }], [H0.bi - .1, 'sombong', { look: [.9, 0] }], [H0.aw, 'bangga']], 1);
  const cam = kamK(lt, [[-2.8, camK(0)], [-1.2, camK(.3), ease], [0, camK(.45), ease], [H0.nu, camK(.6), ease], [H0.bi, camK(.4), ease], [ls(1), camK(.58), ease]]);
  const hs = shake(te * .3, .004, 1, 3); cam.eye = V3.add(cam.eye, [hs[0], hs[1], 0]);
  let S;
  draw3d(ctx, cam, () => {
    kamar3d(te, { who: 'B' });
    S = budiHP({ t: te, face: fB, swipe: tl, hp: { terang, glowR: 640, pct: 88, jam: '10.05', redup: home ? 1 - terang : 0,
      isi: cc => { if (home) isiHome(cc, { cerah: lt > -1.85 ? cer : null }); else { cc.save(); cc.translate(0, (1 - op) * 600); isiSwitcher(cc, ph, { n: 7 }); cc.restore(); } } } });
  });
  if (!home && f > .08 && f < .8) { const p = G3.project(S.h.pt(-20, -250 - easeIn(f) * 300)); sfxS(ctx, 'WUSH', p[0] + 60, p[1], 84, Math.sin(f * Math.PI), '#fff', -.12); }
  tag(ctx, 'TIAP 5 MENIT', win(lt, H0.li - .1, H0.se + .2), '#ffd23a', 540, 300, 112);
  tag(ctx, 'BIAR AWET', win(lt, H0.ba - .1, ls(1) + .2), '#7cf0a0', 540, 300, 124, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 HP Rani? Ada 40 aplikasi kebuka dari kemarin, nggak pernah ditutup. =====
const T1 = { ad: wt(1, 'ada'), em: wt(1, '40'), ke: wt(1, 'kebuka'), km: wt(1, 'kemarin'), ng: wt(1, 'nggak'), di: wt(1, 'ditutup') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const Q = poseHP({ x: RANI_K[0], z: RANI_K[1], t }), m = inv(T1.ad - .3, T1.km, t);
  const cam = kamK(t, [[ls(1), camHP(Q, 1.4)], [T1.em, camHP(Q, 1.28), ease], [T1.km, camK(.5, -.1), ease], [ls(2), camK(.56, -.1), ease]]);
  const f = EM(t, [[ls(1), 'netral', { look: [.9, .1] }], [T1.km, 'lega'], [T1.di, 'datar', { look: [.9, .1] }]], 2); let S;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', sit: RANI_K }); S = dudukHP({ P: RANI3, pose: Q, key: 'rani', t, face: f, hp: { col: APP.caseR, pct: 100, jam: '07.00', isi: cc => isiTumpuk(cc, m) } }); });
  const bk = backOut(inv(T1.em - .05, T1.em + .25, t)); if (bk > 0) { const [bx, by, k] = hpScr(S.h, 150, -300); scr(ctx, c => { circle(c, bx, by, 46 * bk * k); fillStroke(c, '#ff4a3a', 7); text(c, '40', bx, by + 2, 44 * bk * k, '#fff', INK, 0); }); }
  tag(ctx, '40 APLIKASI', win(t, T1.em - .05, T1.ng), '#ffb45e', 540, 300, 112);
  tag(ctx, 'NGGAK PERNAH DITUTUP', win(t, T1.ng - .05, ls(2) + .2), '#fff', 540, 300, 80, .04);
});
// ===== 2 Budi ngeledek: "Tunggu aja, HP kamu yang mati duluan." =====
const T2 = { ng: wt(2, 'ngeledek'), tu: wt(2, 'tunggu'), hp: wt(2, 'hp'), ma: wt(2, 'mati'), du: wt(2, 'duluan') };
const RX = 330, RHP = [520, 1030], RHS = .45;
const gRani = tanganHP(RHP[0], RHP[1], RHS);
const BB3 = [.64, -.12], BYAW = -.72;      // Budi berdiri di kamar Rani
// Budi berdiri memegang HP kecil yang silau di tangan kanan (sisi dekat kamera); o.pt 0..1 = menunjuk Rani dengan tangan kiri
function budiBerdiri(t, o) {
  const x = o.x == null ? BB3[0] : o.x, z = BB3[1], yaw = o.yaw == null ? BYAW : o.yaw;
  const Pb = locW(x, z, yaw, .3, .78, .28), bp = hp3d(hpHadap(Pb, AIMK, { pk: .5, yaw: -.3 }), { h: .3, key: 'budi2', col: APP.caseB, t, terang: o.terang == null ? 1 : o.terang, glowR: 480, isi: o.isi || (cc => isiSwitcher(cc, 7, { n: 7 })) });
  const ptT = o.target ? V3.lerp(locW(x, z, yaw, -.15, 1.0, .3), o.target, o.ptK || .42) : null, rest = [.3, -.12];
  const B = stick3d(Object.assign({}, BUDI3, { x, z, yaw, t, face: o.face, headYaw: o.headYaw || 0, walk: o.walk,
    arms: { R: { to: bp.pt(0, 255, -10), poleL: [.4, -1, -.3], max: 1.9 }, L: ptT && o.pt > 0 ? { mix: [rest, { to: ptT, poleL: [-.3, -1, -.2], max: 1.8 }, o.pt] } : (o.armL || rest) } }));
  if (ptT && o.pt > .6) jari3(B.hand.L, V3.sub(o.target, B.hand.L));
  return B;
}
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(2), camW(0)], [T2.tu, camW(.3), ease], [T2.ma, camW(.32), ease], [ls(3), camW(.42), ease]]);
  const pt = easeOut(inv(T2.ng, T2.tu, t)), jb = t > T2.hp ? Math.abs(Math.sin((t - T2.hp) * 8)) * .04 : 0;
  const fR = EM(t, [[ls(2), 'netral', { look: [.8, .1] }], [T2.ma, 'datar', { look: [.8, 0] }]], 3), fB = bicara(EM(t, [[ls(2), 'sombong', { look: [-.5, .1] }], [T2.du, 'bangga']], 4), t, T2.tu, ls(3) + .1);
  let R, B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', sit: RANI_K }); R = dudukHP({ P: RANI3, x: RANI_K[0], z: RANI_K[1], key: 'rani', t, face: fR, hp: { col: APP.caseR, pct: 100, isi: cc => isiTumpuk(cc, 1) } });
    B = budiBerdiri(t, { face: fB, pt, target: V3.add(R.h.pt(0, -60), [0, jb, 0]), ptK: .3 }); });
  pikir(ctx, B.head, win(t, T2.hp - .1, ls(3) + .2, .2), gg => { gg.fillStyle = '#e6e9f2'; gg.fillRect(400, 540, 400, 400); drawHPL(gg, 600, 750, .3, { col: APP.caseR, mati: true, rot: .2 }); }, -150, -320);
  sfxS(ctx, 'MATI!', 720, 470, 140, win(t, T2.ma - .03, ls(3) + .2), '#ff5a3c', .07);
});
// ===== panel dua HP (3, 4, 6) =====
// latar polos bersinar (sama dengan bgSinar 2D) sebagai dinding jauh di belakang benda
function latar3d(a, b) { const tx = G3.tex('latar:' + a + b, 1080, 1920, c => bgSinar(c, a, b, 0)); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 1.0, -3.2), M4.S(8, 14.2, 1)), mode: 1, tex: tx, col: a, flat: 1, recv: false, cast: false, s0: -1, s1: -.9 }); }
const camP = (fx, d, fy = 1.0) => [fx * .5, fy + .1, d, fx, fy, 0, 40];
// dua HP berdiri berdampingan (Budi kiri, Rani kanan), wajah baterai di layar
function panelDua(ctx, t, cam, o) {
  let hB, hR;
  draw3d(ctx, cam, () => {
    latar3d('#e2f7ff', '#8fd3f0');
    const sw = Math.sin(t * 1.3) * .06;
    hB = hp3d(M4.chain(M4.T(-.48, 1.0 + (o.hopB || 0) * .0022, 0), M4.RY(.16 + sw), M4.RZ(-(o.rotB == null ? -.04 : o.rotB))), { h: 1.0, key: 'pB', col: APP.caseB, t, terang: .75, glowR: 500, pct: o.pB, jam: o.jam, isi: c => isiPersen(c, o.pB, { face: o.fB, t }), res: 2 });
    hR = hp3d(M4.chain(M4.T(.48, 1.0 + (o.hopR || 0) * .0022, 0), M4.RY(-.16 - sw), M4.RZ(.04)), { h: 1.0, key: 'pR', col: APP.caseR, t, pct: o.pR, jam: o.jam, isi: c => isiPersen(c, o.pR, { face: o.fR, t }), res: 2 });
    bayang3(0, .43, 0, .95, .22, .25);
  });
  for (const [h, n, col] of [[hB, 'BUDI', '#7cf0a0'], [hR, 'RANI', '#ffb45e']]) { const [x, y, k] = hpScr(h, 0, -380); scr(ctx, c => text(c, n, x, y, 80 * k, col, INK, 14 * k)); }
}
// ===== 3 Jam 7 pagi, dua-duanya 100 persen. =====
const T3 = { du: wt(3, 'duaduanya'), se: wt(3, '100'), pe: wt(3, 'persen') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(3), camP(0, 4.7)], [ls(4), camP(0, 4.3), ease]]);
  const hop = t > T3.du ? Math.abs(Math.sin((t - T3.du) * 9)) * 22 * (1 - inv(T3.pe, ls(4), t)) : 0;
  panelDua(ctx, t, cam, { pB: 100, pR: 100, jam: '07.00', hopB: hop, hopR: hop, fB: EM(t, [[ls(3), 'netral'], [T3.du, 'bangga']], 5), fR: EM(t, [[ls(3), 'netral'], [T3.du, 'bangga']], 6) });
  jamDigital(ctx, '07.00', 540, 300, inv(ls(3), ls(3) + .25, t));
});
// ===== 4 Jam 12, HP Budi tinggal 55. Rani masih 72. =====
const T4 = { ja: wt(4, '12'), hp: wt(4, 'hp'), ti: wt(4, 'tinggal'), b: wt(4, '55'), ra: wt(4, 'rani'), r: wt(4, '72') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(4), camP(0, 4.3)], [T4.hp, camP(-.42, 3.7), ease], [T4.ra - .1, camP(-.38, 3.65), ease], [T4.r, camP(.42, 3.7), ease], [ls(5), camP(.25, 3.95), ease]]);
  const pB = lerp(100, 55, easeInOut(inv(T4.ja, T4.b + .1, t))), pR = lerp(100, 72, easeInOut(inv(T4.ja, T4.r + .1, t))), sh = t > T4.b ? Math.sin(t * 34) * .03 * (1 - inv(T4.b, T4.b + .5, t)) : 0;
  panelDua(ctx, t, cam, { pB, pR, jam: '12.00', rotB: -.04 + sh, fB: EM(t, [[ls(4), 'netral'], [T4.ti, 'cemas']], 7), fR: EM(t, [[ls(4), 'netral'], [T4.r, 'lega']], 8) });
  jamDigital(ctx, jamStr(lerp(7, 12, inv(ls(4), T4.ja + .3, t))), 540, 300, 1);
});

// ===== 5 Budi makin rajin. Sekarang tiap menit, sampai jempolnya pegal. =====
const T5 = { ma: wt(5, 'makin'), se: wt(5, 'sekarang'), ti: wt(5, 'tiap'), sa: wt(5, 'sampai'), je: wt(5, 'jempolnya'), pe: wt(5, 'pegal') };
const SW5 = []; for (let x = ls(5) + .15; x < T5.sa - .2; x += .27) SW5.push(x);
SH(ls(5), T5.sa - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(5), camK(.5)], [T5.se, camK(.75), ease], [T5.sa, camK(.9), ease]]); const hs = shake(t * 2, .012, 1, 3); cam.eye = V3.add(cam.eye, [hs[0], hs[1], 0]);
  const ph = swPh(t, SW5, .22), f = ph % 1, up = easeOut(inv(0, .55, f)) * (1 - easeInOut(inv(.6, 1, f)));
  const fB = EM(t, [[ls(5), 'ngeden', { eyes: 'squint', look: [.9, 0] }], [T5.se, 'ngeden', { look: [.9, 0], sweat: 1 }]], 9);
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B' }); budiHP({ t, face: fB, swipe: usapT(t, SW5, .22), hp: { terang: 1, glowR: 640, pct: 48, jam: '13.10', isi: cc => isiSwitcher(cc, ph % 5, { n: 6, i0: Math.floor(ph / 5) * 2 }) } }); });
  const kj = win(t, T5.ti - .1, T5.sa + .2); if (kj > 0) scr(ctx, c => { c.save(); c.translate(870, 330); const q = backOut(kj); c.scale(q, q); jamCepat(c, 0, 0, .85, (t * 2.2) % 1, { area: false }); c.restore(); });
  tag(ctx, 'MAKIN RAJIN', win(t, T5.ma - .05, T5.ti - .05), '#ffd23a', 540, 300, 110);
  tag(ctx, 'TIAP MENIT', win(t, T5.ti - .05, T5.sa + .2), '#ff9a6a', 430, 300, 106);
});
SH(T5.sa - .05, ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T5.sa - .05, { x: 540, y: 990, z: 1.0 }], [ls(6), { x: 540, y: 960, z: 1.12 }, ease]], 4); applyCam(ctx, cam, 1); bgSinar(ctx, '#ffe1d6', '#ff9f8a', t);
  drawJempol(ctx, 540, 1150, 1.2, -.1, { merah: inv(T5.je - .1, T5.pe + .1, t), t });
  sfxS(ctx, 'NYUT', 820, 620, 110, win(t, T5.pe, ls(6) + .2), '#ff5a3c', .1); tag(ctx, 'PEGAL', win(t, T5.pe - .05, ls(6) + .2), '#ff5a3c', 540, 300, 150);
});

// ===== 6 Jam 4 sore, HP Budi 9 persen. Punya Rani masih 41. =====
const T6 = { ja: wt(6, '4'), hp: wt(6, 'hp'), b: wt(6, '9'), pu: wt(6, 'punya'), r: wt(6, '41') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(6), camP(0, 4.3)], [T6.hp, camP(-.42, 3.65), ease], [T6.pu - .1, camP(-.38, 3.55), ease], [T6.r, camP(.42, 3.7), ease], [ls(7), camP(.25, 3.95), ease]]);
  const pB = lerp(55, 9, easeInOut(inv(T6.ja, T6.b + .1, t))), pR = lerp(72, 41, easeInOut(inv(T6.ja, T6.r + .1, t))), sh = t > T6.b ? Math.sin(t * 38) * .04 * (1 - inv(T6.b, T6.b + .7, t)) : 0;
  panelDua(ctx, t, cam, { pB, pR, jam: '16.00', rotB: -.04 + sh, fB: EM(t, [[ls(6), 'cemas'], [T6.b, 'meringis']], 10), fR: EM(t, [[ls(6), 'netral'], [T6.r, 'bangga']], 11) });
  jamDigital(ctx, jamStr(lerp(12, 16, inv(ls(6), T6.ja + .3, t))), 540, 300, 1, t > T6.b ? '#ff8a7a' : '#7cf0a0');
});

// ===== 7 Budi curiga: "Kamu diam-diam ngecas, ya?" =====
const T7 = { cu: wt(7, 'curiga'), ka: wt(7, 'kamu'), di: wt(7, 'diamdiam'), ng: wt(7, 'ngecas'), ya: wt(7, 'ya') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(7), camW(.1)], [T7.ka, camW(.35), ease], [ls(8), camW(.48), ease]]);
  const q = easeInOut(inv(ls(7), T7.cu + .3, t)), bx = lerp(1.35, BB3[0], q), walking = q < 1;
  const fR = EM(t, [[ls(7), 'netral', { look: [.8, 0] }], [T7.ng, 'datar', { look: [.8, 0] }]], 12), fB = bicara(EM(t, [[ls(7), 'curiga', { look: [-.7, .4] }]], 13), t, T7.ka, ls(8) + .1);
  let B;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'R', sit: RANI_K }); dudukHP({ P: RANI3, x: RANI_K[0], z: RANI_K[1], key: 'rani', t, face: fR, hp: { col: APP.caseR, pct: 41, jam: '16.00', isi: cc => isiTumpuk(cc, 1) } });
    B = budiBerdiri(t, { x: bx, yaw: lerp(-1.45, BYAW, ease3(inv(.6, 1, q))), face: fB, walk: { dist: (1.35 - bx), w: 1 - inv(.85, 1, q) }, terang: .6, isi: cc => isiPersen(cc, 9) }); });
  pikir(ctx, B.head, win(t, T7.di - .1, ls(8) + .2, .2), gg => { gg.fillStyle = '#e6e9f2'; gg.fillRect(400, 520, 400, 400); drawHPL(gg, 545, 720, .3, { col: APP.caseR, t, isi: cc => isiPersen(cc, 100) }); kabel(gg, [545, 812], [700, 800], [545, 900, 690, 900]); colokan(gg, 700, 790, .9, 0); }, -150, -320);
  tag(ctx, 'DICAS?', win(t, T7.ng - .05, ls(8) + .2), '#ffd23a', 540, 300, 140);
});
// ===== 8 Rani buka daftar pemakaian baterai. Aplikasi yang numpuk di belakang? Hampir nol semua. =====
const T8 = { bu: wt(8, 'buka'), da: wt(8, 'daftar'), ap: wt(8, 'aplikasi'), nu: wt(8, 'numpuk'), ha: wt(8, 'hampir'), no: wt(8, 'nol') };
const LS = 1.3, LY = 840, ZZPOS = j => [540 + LW * LS + 34, LY + (-LH + 172 + j * 80) * LS - 10];
// satu HP besar di tengah (daftar pemakaian baterai)
function hpBesar(ctx, t, cam, bg, o) { let h; draw3d(ctx, cam, () => { latar3d(bg[0], bg[1]); h = hp3d(M4.chain(M4.T(0, 1.0, 0), M4.RY(Math.sin(t * .9) * .1), M4.RX(-.04)), Object.assign({ h: 1.0, t, res: 2.6 }, o)); bayang3(0, .42, 0, .5, .16, .22); }); return h; }
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(8), camP(0, 3.25)], [T8.ap, camP(-.03, 3.05), ease], [T8.no, camP(-.05, 2.9), ease], [ls(9), camP(-.05, 2.85), ease]]);
  const hl = win(t, T8.nu - .1, T8.ha + .2), sl = t > T8.ha;
  const rows = [0, 3, 5, 1, 6].map((i, j) => ({ i, k: inv(T8.da + j * .12, T8.da + j * .12 + .3, t), bar: .03 + (j % 2) * .02, pct: j % 2, hl, face: sl ? TIDUR_F : null }));
  const h = hpBesar(ctx, t, cam, ['#fff1e0', '#ffc07a'], { key: 'list', col: APP.caseR, pct: 41, jam: '16.00', isi: c => isiBaterai(c, rows, { t }) });
  if (sl) for (let j = 0; j < 5; j++) { const [zx, zy, k] = hpScr(h, LW + 34 / LS, -LH + 172 + j * 80 - 10 / LS); scr(ctx, c => drawZzz(c, zx + 10, zy, .62 * k / .5 * .5, t + j * .37)); }
  tag(ctx, 'HAMPIR 0%', win(t, T8.ha - .05, ls(9) + .2), '#7cf0a0', 540, 300, 130);
});
// ===== 9 Di HP Budi, yang paling rakus layarnya. Terangnya mentok dari pagi, kayak senter. =====
const T9 = { hp: wt(9, 'hp'), ra: wt(9, 'rakus'), la: wt(9, 'layarnya'), te: wt(9, 'terangnya'), me: wt(9, 'mentok'), ka: wt(9, 'kayak'), se: wt(9, 'senter') };
SH(ls(9), T9.te - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(9), camP(0, 3.25)], [T9.ra, camP(-.03, 3.0), ease], [T9.te, camP(-.05, 2.85), ease]]);
  const L = easeOut(inv(T9.ra - .1, T9.la + .25, t));
  const rows = [{ i: 'layar', k: inv(ls(9) + .1, ls(9) + .4, t), bar: L, pct: 64 * L, col: '#ff4a3a', hl: win(t, T9.la - .1, T9.te + .5), face: t > T9.ra - .05 ? EM(t, [[T9.ra - .05, 'licik']], 14) : null }].concat([2, 4, 7].map((i, j) => ({ i, k: inv(ls(9) + .25 + j * .1, ls(9) + .55 + j * .1, t), bar: .03, pct: 1 })));
  hpBesar(ctx, t, cam, ['#e2f7ff', '#8fd3f0'], { key: 'list', col: APP.caseB, terang: .5, glowR: 520, pct: 9, jam: '16.00', isi: c => isiBaterai(c, rows, { t }) });
  tag(ctx, 'LAYAR', win(t, T9.la - .05, T9.te), '#ff9a6a', 540, 300, 150);
});
SH(T9.te - .05, ls(10), { tr: 'whip' }, (ctx, lt, t) => {
  const Q = poseHP({ t }), cam = kamK(t, [[T9.te - .05, camHP(Q, 1.28)], [T9.me + .25, camHP(Q, 1.16), ease], [T9.ka, camK(.55), ease], [ls(10), camK(.62), ease]]);
  const sen = easeOut(inv(T9.ka - .05, T9.se + .2, t)), v = lerp(.72, 1, easeOut(inv(T9.te, T9.me + .1, t)));
  const fB = EM(t, [[T9.te - .05, 'licik', { eyes: 'squint', look: [.9, 0] }], [T9.se, 'kaget', { look: [.9, -.2] }]], 15); let S;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B' }); S = budiHP({ t, pose: Q, face: fB, swipe: { x: -110 + 220 * v, y: 150, lift: easeOut(inv(T9.me, T9.me + .3, t)) * .6, rest: inv(T9.ka - .2, T9.ka + .25, t) }, hp: { terang: 1, glowR: 640, pct: 9, isi: cc => isiHome(cc, { cerah: v }) } }); });
  if (sen > 0) { const [px, py] = hpScr(S.h, 0, 0); gelapLayar(ctx, ID2, .8 * sen, { lights: [[px, py, 280, .9]], cone: { x: px + 40, y: py - 120, tx: 1000, ty: 520, r: 260 * sen, k: .95 } }); }
  tag(ctx, 'MENTOK', win(t, T9.me - .05, T9.ka), '#ffd23a', 540, 300, 140); tag(ctx, 'KAYAK SENTER', win(t, T9.se - .05, ls(10) + .2), '#fff', 540, 300, 104);
});
// ===== dunia di dalam HP (10, 11) =====
const BX = 400, BS = 1.35, BEDS = [[700, 0], [960, 3], [1220, 5]];   // ranjang susun: [y dasar, ikon]
function duniaHP(ctx, t, cam) { applyCam(ctx, cam, 1); bgSinar(ctx, '#4a59a8', '#1b2150', t); ctx.fillStyle = '#2a336e'; ctx.fillRect(-1500, 1220, 4200, 1400); line(ctx, -1500, 1220, 2700, 1220, 8);
  for (const x of [BX - 214, BX + 214]) { rrect(ctx, x - 14, 470, 28, 760, 10); fillStroke(ctx, '#c68a55', 7); } }
const bedIcon = y => [BX - 76 * BS, y - 120 * BS];
// ===== 10 Jadi begini. Aplikasi di daftar itu lagi tidur, hampir nggak makan baterai. =====
const T10 = { be: wt(10, 'begini'), ap: wt(10, 'aplikasi'), ti: wt(10, 'tidur'), ha: wt(10, 'hampir'), ba: wt(10, 'baterai') };
SH(ls(10), ls(11), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 540, y: 960, z: 1.0 }], [T10.ti, { x: 480, y: 1020, z: 1.12 }, ease], [T10.ha, { x: 600, y: 960, z: 1.06 }, ease], [ls(11), { x: 620, y: 950, z: 1.08 }, ease]]);
  duniaHP(ctx, t, cam);
  BEDS.forEach(([y, i], j) => { kasurApp(ctx, BX, y, BS, { i, t, face: TIDUR_F }); const [zx, zy] = bedIcon(y); drawZzz(ctx, zx + 30, zy - 50, .8, t + j * .4); });
  drawBaterai(ctx, 840, 600, .62, { fill: .96, face: EM(t, [[ls(10), 'netral'], [T10.ha, 'lega']], 16), t });
  tag(ctx, 'LAGI TIDUR', win(t, T10.ti - .05, T10.ha), '#9fd3ff', 540, 300, 124); tag(ctx, 'NYARIS 0%', win(t, T10.ha - .05, ls(11) + .2), '#7cf0a0', 540, 300, 124, .04);
});
// ===== 11 Kalau ditutup, nanti dibukanya dari nol, kerjanya malah lebih berat. =====
const T11 = { di: wt(11, 'ditutup'), db: wt(11, 'dibukanya'), no: wt(11, 'nol'), ke: wt(11, 'kerjanya'), be: wt(11, 'berat') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 560, y: 980, z: 1.05 }], [T11.db, { x: 520, y: 960, z: 1.1 }, ease], [T11.ke, { x: 480, y: 900, z: 1.16 }, ease], [ls(12), { x: 470, y: 890, z: 1.2 }, ease]], 2 + 6 * inv(T11.ke, T11.be, t));
  duniaHP(ctx, t, cam);
  const fly = easeIn(inv(T11.di - .05, T11.di + .45, t)), back = inv(T11.db, T11.no + .35, t), kerja = inv(T11.db, T11.be + .2, t);
  kasurApp(ctx, BX, BEDS[0][0], BS, { i: 0, t, face: TIDUR_F }); kasurApp(ctx, BX, BEDS[2][0], BS, { i: 5, t, face: TIDUR_F });
  kasurApp(ctx, BX, BEDS[1][0], BS, { i: 3, kosong: true });
  const [ix, iy] = bedIcon(BEDS[1][0]);
  if (t < T11.db) { if (fly < 1) drawIkon(ctx, ix + fly * 300, iy - fly * 1100, 34 * BS, 3, { rot: -.12 + fly * 2.4, face: fly > 0 ? EXPR.kaget : TIDUR_F, t }); if (t < T11.di - .05) drawZzz(ctx, ix + 30, iy - 50, .8, t); }
  else if (back < .97) { const R = rng(9); for (let q = 0; q < 9; q++) { const p = easeInOut(inv(q * .05, .55 + q * .045, back)), sx = ix + (R() - .5) * 700, sy = iy - 200 - R() * 500, tx = ix + ((q % 3) - 1) * 31, ty = iy + (Math.floor(q / 3) - 1) * 31; rrect(ctx, lerp(sx, tx, p) - 16, lerp(sy, ty, p) - 16, 32, 32, 7); fillStroke(ctx, ikonOf(3)[0], 4); } }
  else drawIkon(ctx, ix, iy, 34 * BS, 3, { rot: -.12, face: EXPR.ngeden, t });
  const js = easeInOut(win(t, T11.di - .25, T11.di + .55, .2)); if (js > 0) drawJempol(ctx, lerp(820, 640, js), lerp(1500, 1120, js) - fly * 120, .6, -.5, {});
  const sh = kerja > 0 && kerja < 1 ? Math.sin(t * 40) * 5 * kerja : 0;
  drawChip(ctx, 850 + sh, 1040, .62, { face: EM(t, [[ls(11), 'netral'], [T11.db, 'ngeden', { sweat: 1 }]], 17), t, label: 'CPU' });
  if (kerja > 0) for (let q = 0; q < 3; q++) { const p = (t * 1.3 + q / 3) % 1; uap(ctx, 760 + q * 90, 930 - p * 140, 30 + 26 * p, .7 * (1 - p) * kerja); }
  drawBaterai(ctx, 840, 600, .62, { fill: lerp(.96, .78, easeInOut(inv(T11.db, T11.be + .3, t))), face: EM(t, [[ls(11), 'lega'], [T11.db + .1, 'kaget'], [T11.be, 'cemas']], 18), t });
  tag(ctx, 'DARI NOL', win(t, T11.no - .1, T11.ke), '#ffd23a', 540, 300, 140); tag(ctx, 'LEBIH BERAT', win(t, T11.be - .05, ls(12) + .2), '#ff9a6a', 540, 300, 124, .04);
});

// ===== 12 Kayak nasi sisa dibuang, terus tiap lapar masak beras lagi dari awal. =====
const T12 = { na: wt(12, 'nasi'), di: wt(12, 'dibuang'), te: wt(12, 'terus'), la: wt(12, 'lapar'), ma: wt(12, 'masak'), br: wt(12, 'beras'), aw: wt(12, 'awal') };
const KY = 1500, BUX = 360;
const camD = q => [lerp(.95, .88, q), lerp(1.42, 1.32, q), lerp(3.6, 2.9, q), lerp(.72, .74, q), lerp(.95, .92, q), -.45, 40];
SH(ls(12), T12.te - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[ls(12), camD(0)], [T12.di, camD(.45), ease], [T12.te, camD(.55), ease]]); cam.shCenter = [.6, .9, -.6];
  const tilt = easeInOut(inv(T12.di - .15, T12.di + .25, t)), fB = EM(t, [[ls(12), 'netral', { look: [.9, .1] }], [T12.di, 'datar', { look: [.9, .3] }]], 19);
  const bx = .42, bz = -.18, yaw = .95, TG = [1.02, 0, -.52], bw = V3.lerp(locW(bx, bz, yaw, .32, .92, .3), [TG[0] - .04, .98, TG[2] + .1], tilt);
  let mk, tg;
  draw3d(ctx, cam, () => { dapur3d(t); tg = tong3d(TG[0], 0, TG[2], tilt);
    const M = M4.chain(M4.T(bw), M4.RY(yaw + .6), M4.RX(tilt * 2.1)); mk = bowl3d(M, { isi: 1 - inv(.55, .9, tilt) });
    stick3d(Object.assign({}, BUDI3, { x: bx, z: bz, yaw, t, face: fB, arms: { L: { to: M4.pt(M, [-.11, .04, 0]), poleL: [-.3, -1, -.3], max: 1.9 }, R: { to: M4.pt(M, [.11, .04, 0]), poleL: [.3, -1, -.3], max: 1.9 } } }));
    blob3(bx, bz, .3, .25); });
  const fall = inv(T12.di + .05, T12.di + .45, t); if (fall > 0 && fall < 1) { const p = G3.project(V3.lerp(mk.bibir, V3.add(tg.mulut, [0, .05, 0]), easeIn(fall))); scr(ctx, c => { ellipse(c, p[0], p[1], 34, 24); fillStroke(c, '#fffdf2', 5); }); }
  sfxS(ctx, 'BUANG', 760, 420, 120, win(t, T12.di, T12.te + .2), '#fff', -.06);
});
SH(T12.te - .05, ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = kamK(t, [[T12.te - .05, camD(.35)], [T12.ma, camD(.55), ease], [ls(13), camD(.65), ease]]); cam.shCenter = [.6, .9, -.6];
  const po = easeOut(inv(T12.ma - .2, T12.br, t)), fB = EM(t, [[T12.te - .05, 'cemas', { look: [-.9, .2] }], [T12.ma, 'ngeden', { look: [-.9, .4], sweat: 1 }]], 20), fR = EM(t, [[T12.te, 'kaget']], 21);
  const RC = [.5, DP.counterTop, -.95], bx = 1.12, bz = -.4, yaw = -.6, sp = V3.lerp(locW(bx, bz, yaw, -.32, .95, .22), [RC[0] + .3, RC[1] + .36, RC[2] + .2], po);
  let rc, ks;
  draw3d(ctx, cam, () => { dapur3d(t); rc = riceCooker3d(RC[0], RC[1], RC[2], { lid: 1, t, face: fR, key: 'rc' });
    const M = M4.chain(M4.T(sp), M4.RY(yaw), M4.RZ(po * 1.35)); ks = karung3d(M);
    stick3d(Object.assign({}, BUDI3, { x: bx, z: bz, yaw, t, face: fB, headYaw: .15, arms: { L: { to: ks.L, poleL: [-.4, -1, .2], max: 1.9 }, R: { to: ks.R, poleL: [.4, -1, .3], max: 1.9 } } }));
    blob3(bx, bz, .3, .25); });
  if (po > .7) { const a = G3.project(ks.mulut), b = G3.project(rc.mulut); scr(ctx, c => { for (let q = 0; q < 14; q++) { const p = (t * 1.8 + q / 14) % 1; ellipse(c, lerp(a[0], b[0], p) + Math.sin(q * 3) * 12, lerp(a[1], b[1], p), 7, 4, .4); c.fillStyle = '#fffdf2'; c.fill(); } }); }
  sfxS(ctx, 'KRUCUK', 900, 1200, 90, win(t, T12.la, T12.ma), '#ffd23a', .1);
  const kj = win(t, T12.ma - .1, ls(13) + .2); if (kj > 0) scr(ctx, c => { c.save(); c.translate(870, 330); const q = backOut(kj); c.scale(q, q); jamCepat(c, 0, 0, .8, (t * 1.6) % 1, { area: false }); c.restore(); });
  tag(ctx, 'DARI AWAL', win(t, T12.br - .1, ls(13) + .2), '#ffd23a', 430, 300, 120);
});
// ===== 13 Sekarang layar Budi udah redup. Tapi jempolnya udah kebiasaan, (loop) =====
const T13 = { la: wt(13, 'layar'), re: wt(13, 'redup'), ta: wt(13, 'tapi') };
SH(ls(13), T13.ta - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cS = q => camW(q).map((v, i) => i === 0 || i === 3 ? v + .2 : v), cam = kamK(t, [[ls(13), cS(.05)], [T13.re, cS(.3), ease], [T13.ta, cS(.38), ease]]), th = easeOut(inv(T13.re - .1, T13.re + .25, t));
  const fB = EM(t, [[ls(13), 'lega', { look: [.9, 0] }]], 22), fR = EM(t, [[ls(13), 'netral', { look: [-.6, .2] }], [T13.re, 'bangga']], 23);
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B' }); budiHP({ t, face: fB, hp: { pct: 100, jam: '07.00', redup: .85, isi: cc => isiHome(cc) } });
    const x = 1.0, z = -.22, yaw = -.95, hand = locW(x, z, yaw, .42, lerp(.75, 1.12, th), .22);
    const R = stick3d(Object.assign({}, RANI3, { x, z, yaw, t, face: fR, arms: { R: { mix: [[.3, -.12], { to: hand, poleL: [.4, -1, -.2] }, th] }, L: [.3, -.12] } }));
    if (th > .5) jari3(R.hand.R, [0, 1, 0], .07, .018); });
  tag(ctx, 'REDUP', win(t, T13.re - .05, T13.ta), '#9fd3ff', 540, 300, 140);
});
SH(T13.ta - .05, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

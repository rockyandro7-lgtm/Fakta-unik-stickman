// ---------- Mitos Rumahan: "Kutu rambut padahal keramas tiga kali sehari" (~66 dtk, tanpa CTA) ----------
// Bentuk cerita ke-31 "menular satu-satu": yang bersih (Rani) kutuan, yang jarang keramas (Budi) aman, sampai kepala mereka nempel nonton HP.
// Jawaban: kutu cari darah di kulit kepala, kakinya bercapit (tahan sampo), pindah lewat kepala yang nempel. Solusi: sisir serit, diulang.
// Loop: shot terakhir = hook dengan waktu negatif (Rani mulai menggosok sampo), frame terakhir = frame 0.
setTokoh(KTL.feet, KTL.s);
KML.cup[0] = 960;                                        // gelas sikat gigi digeser supaya tidak menutup wajah Budi
const HY = KTL.hy, RX = KTL.rani, HR = KTL.hr;
const F0 = (n, o) => EM(0, [[0, n, o || {}]], 900);     // wajah tetap untuk kutu (tanpa seed ganda)
const fk = (t, keys, seed) => EM(t, keys, seed);
// ===== kamar mandi. o: { night, rx, fR, armsR, rExtra, bx, fB, armsB, bExtra, back, front }
function mandi(ctx, t, cam, o = {}) {
  kamarMandiBG(ctx, t, cam, { night: o.night || 0 }); if (o.back) o.back(ctx);
  if (o.fB) tokoh(ctx, t, BUDI, o.bx == null ? KTL.budi : o.bx, o.fB, o.armsB, o.bflip || 1, o.bExtra || {});
  if (o.fR) tokoh(ctx, t, RANI, o.rx == null ? RX : o.rx, o.fR, o.armsR, o.rflip || 1, o.rExtra || {});
  if (o.mid) o.mid(ctx); wastafelFG(ctx, { can: false, razor: 'hand' }); if (o.front) o.front(ctx);
}
// ===== ruang tengah. o: { night, jam, sofa }
function ruang(ctx, t, cam, o = {}) {
  JMP.sky = o.night ? '#3b4a78' : '#8fd3f7'; JMP.skyDk = o.night ? '#1b2450' : '#5db8ee'; JMP.cloud = o.night ? '#46517f' : '#f4fbff';
  rumahBG(ctx, t, cam, { rain: 0, night: o.night || 0, jam: o.jam == null ? 16 : o.jam, door: o.door || 0 }); if (o.sofa) sofaBack(ctx, o.sx || 540); if (o.back) o.back(ctx);
  for (const p of o.org || []) tokoh(ctx, t, p.P, p.x, p.f, p.a, p.flip || 1, p.e || {});
  if (o.sofa) sofaFront(ctx, o.sx || 540); if (o.front) o.front(ctx);
}
// tangan menggosok kepala (dua sisi), x = pusat kepala
const gosok = (x, t, flip = 1, amp = 1) => { const a = Math.sin(t * 17) * 22 * amp, b = Math.cos(t * 17) * 18 * amp; return { h: [[x - 92 + a, HY - 62 + b], [x + 92 + a, HY - 62 - b]], arms: { L: armTo(x, flip, x - 92 + a, HY - 62 + b, flip > 0 ? -1 : 1), R: armTo(x, flip, x + 92 + a, HY - 62 - b, flip > 0 ? 1 : -1) } }; };

// ===== 0 HOOK: Kutu di rambut Rani nggak hilang-hilang, padahal dia keramas tiga kali sehari. =====
const H0 = { hi: wt(0, 'hilanghilang'), pa: wt(0, 'padahal'), ke: wt(0, 'keramas'), ti: wt(0, 'tiga'), ka: wt(0, 'kali'), se: wt(0, 'sehari') };
function hookScene(ctx, lt, t) {
  const te = lt + 60, cam = CKS(lt, [[-2, { x: 620, y: 1090, z: 1.5 }], [0, { x: 620, y: 1030, z: 1.72 }, ease], [H0.hi, { x: 620, y: 1000, z: 1.95 }, ease], [H0.pa, { x: 620, y: 1005, z: 1.9 }, ease], [H0.ke + .1, { x: 620, y: 1080, z: 1.4 }, ease], [ls(1), { x: 620, y: 1080, z: 1.5 }, ease]], 1.5);
  const g = gosok(RX, te, 1), n = lt < H0.ti ? 0 : lt < H0.ka ? 1 : lt < H0.se ? 2 : 3, pk = lt > H0.ke ? 1 + .12 * Math.abs(Math.sin(lt * 9)) : 1, ky = HY - 192 + Math.sin(te * 2.4) * 7, up = easeOut(inv(-.75, -.2, lt));
  mandi(ctx, te, cam, { night: n === 3 ? 1 : 0, fR: fk(lt, [[-9, 'ngeden', { look: [0, -.8] }], [H0.hi, 'cemas', { look: [0, -.9], sweat: 1 }], [H0.ke, 'ngeden', { look: [0, -.6] }]], 1), armsR: g.arms, rExtra: { bob: Math.sin(te * 17) * .006 },
    front: c => { drawBusa(c, RX, HY - 108, 150 * pk * (.55 + .45 * up), 62 * pk, te, 5, 26);       drawKutu(c, RX + 4, lerp(HY - 120, ky, up), 1, { t: te, rot: Math.sin(te * 1.5) * .06, face: fk(lt, [[-9, 'datar'], [-.5, 'sombong', { look: [.2, .3] }], [H0.hi + .2, 'bangga']], 2) }); drawBusa(c, RX, HY - 98, 128 * pk, 34, te, 15, 18); g.h.forEach(h => { handDot(c, h[0], h[1], 21); drawBusa(c, h[0] + 8, h[1] - 22, 26, 13, te, 12, 6); });
      gelembungSabun(c, RX, HY - 40, 520, 520, te, 14); } });
  const ico = [['PAGI', 200, H0.ti, '#ffe07a'], ['SIANG', 540, H0.ka, '#ffb45e'], ['MALAM', 880, H0.se, '#9fb4ff']]; ico.forEach(([s, x, a, col]) => { const k = win(lt, a - .03, ls(1) + .2); if (k > 0) scr(ctx, c => { c.save(); c.translate(x, 330); const q = backOut(k); c.scale(q, q); circle(c, 0, 0, 112); fillStroke(c, col, 11); drawSampo(c, -14, 78, .66, {}); text(c, s, 0, 160, 58, '#fff', INK, 14); c.restore(); }); });
  if (lt > H0.hi - .1 && lt < H0.ke + .1) tag(ctx, 'NGGAK HILANG!', win(lt, H0.hi, H0.ke), '#ff7a4d', 540, 290, 112);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Budi ngeledek: "Kutuan itu tandanya jorok!" Padahal dia sendiri keramas seminggu sekali, dan kepalanya aman. =====
const T1 = { ng: wt(1, 'ngeledek'), ku: wt(1, 'kutuan'), jo: wt(1, 'jorok'), pa: wt(1, 'padahal'), ke: wt(1, 'keramas'), se: wt(1, 'seminggu'), sk: wt(1, 'sekali'), kp: wt(1, 'kepalanya'), am: wt(1, 'aman') };
SH(ls(1), T1.pa - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(1), { x: 440, y: 1080, z: 1.4 }], [T1.ku, { x: 400, y: 1070, z: 1.55 }, ease], [T1.pa, { x: 410, y: 1070, z: 1.65 }, ease]]);
  const pt = easeOut(inv(T1.ng, T1.ku, t)), jb = t > T1.jo ? Math.abs(Math.sin((t - T1.jo) * 10)) * 16 : 0, h = [lerp(340, 430 + jb, pt), lerp(1260, 1090, pt)];
  mandi(ctx, t, cam, { bx: 230, fB: fk(t, [[ls(1), 'sombong', { look: [.8, 0] }], [T1.jo, 'bangga']], 3), armsB: { R: armTo(230, 1, h[0], h[1], -1), L: armTo(230, 1, 150, 1270, 1) }, bExtra: { bob: t > T1.jo ? Math.abs(Math.sin(t * 12)) * .012 : 0 },
    rx: 680, rflip: -1, fR: fk(t, [[ls(1), 'cemas', { look: [.7, 0] }], [T1.jo, 'datar', { look: [.8, 0] }]], 4), armsR: idleArms(t),
    front: c => { drawBusa(c, 680, HY - 104, 110, 40, t, 5, 18); drawKutu(c, 680, HY - 168, .7, { t, face: fk(t, [[ls(1), 'netral', { look: [-.7, .2] }], [T1.jo, 'kaget', { look: [-.8, .2] }]], 5) }); handDot(c, h[0], h[1], 17); line(c, h[0], h[1], h[0] + 34, h[1] - 4, 12); } });
  sfxS(ctx, 'JOROK!', 560, 420, 170, win(t, T1.jo - .03, T1.pa + .1), '#ff5a3c', -.08);
});
SH(T1.pa - .06, ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T1.pa - .1, { x: 290, y: 1080, z: 1.7 }], [T1.kp, { x: 280, y: 1040, z: 1.95 }, ease], [ls(2), { x: 280, y: 1030, z: 2.05 }, ease]]);
  const ok = t > T1.am - .05, a = ok ? { R: armTo(230, 1, 330, 1180, -1), L: armTo(230, 1, 150, 950, -1) } : idleArms(t);
  mandi(ctx, t, cam, { bx: 230, fB: fk(t, [[T1.pa - .1, 'datar', { look: [.3, .2] }], [T1.am - .1, 'sombong', { look: [.5, .1] }]], 6), armsB: a,
    front: c => { // rambut lepek berminyak + lalat kecil
      const o = win(t, T1.ke, ls(2) + .2, .2); if (o > 0) { c.save(); c.globalAlpha = o; ellipse(c, 190, HY - 78, 34, 11, -.5); c.fillStyle = 'rgba(255,246,170,.9)'; c.fill(); for (let i = 0; i < 3; i++) { c.beginPath(); const x = 150 + i * 80; c.moveTo(x, HY - 130); c.bezierCurveTo(x - 24, HY - 165, x + 24, HY - 190, x + Math.sin(t * 4 + i) * 12, HY - 226); c.lineWidth = 9; c.lineCap = 'round'; c.strokeStyle = '#9bb34a'; c.stroke(); } c.restore(); } } });
  const kk = win(t, T1.ke, T1.kp, .15); if (kk > 0) scr(ctx, c => { c.save(); c.translate(540, 360); c.scale(backOut(kk), backOut(kk)); const d = ['S', 'S', 'R', 'K', 'J', 'S', 'M']; rrect(c, -455, -100, 910, 200, 30); fillStroke(c, '#fffaf0', 11); d.forEach((s, i) => { const x = -380 + i * 127; rrect(c, x - 54, -76, 108, 152, 16); fillStroke(c, i === 6 && t > T1.sk - .3 ? '#7cf0a0' : '#eef2fa', 6); text(c, s, x, -38, 46, INK, INK, 0); if (i === 6 && t > T1.sk - .3) drawSampo(c, x - 8, 70, .28, {}); else line(c, x - 20, 30, x + 20, 30, 10, '#b9c2d6'); }); c.restore(); });
  if (ok) { const q = win(t, T1.am - .05, ls(2) + .2); tag(ctx, 'AMAN', q, '#7cf0a0', 480, 340, 150); scr(ctx, c => drawCheck(c, 800, 330, 60 * q, 1)); }
});

// ===== 2 Rani ganti sampo paling mahal. Busanya segunung. =====
const T2 = { ga: wt(2, 'ganti'), sa: wt(2, 'sampo'), ma: wt(2, 'mahal'), bu: wt(2, 'busanya'), se: wt(2, 'segunung') };
SH(ls(2), T2.bu - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(2), { x: 620, y: 1060, z: 1.6 }], [T2.ma, { x: 650, y: 1030, z: 1.9 }, ease], [T2.bu, { x: 650, y: 1030, z: 1.95 }, ease]]);
  const u = backOut(inv(T2.ga, T2.sa + .1, t)), by = lerp(1330, 1140, u);
  mandi(ctx, t, cam, { rx: 540, fR: fk(t, [[ls(2), 'licik', { look: [.8, .2] }], [T2.ma - .1, 'bangga']], 7), armsR: { R: armTo(540, 1, 750, by - 60, -1), L: idleArms(t).L },
    front: c => { const p = [760, by]; innerGlow(c, 760, by - 130, 190, .7 * u, t, '255,225,120'); drawSampo(c, p[0], p[1], 1, { mewah: true, rot: .04 * Math.sin(t * 4) }); handDot(c, 700, by - 60, 18); for (const [dx, dy, d] of [[-50, -250, 0], [60, -180, .15], [40, -50, .3]]) glint(c, p[0] + dx, p[1] + dy, 34, t, T2.ma + d, .5); kutuKepala(c, 540, HY, [fk(t, [[ls(2), 'netral', { look: [.8, .3] }], [T2.ma, 'takjub', { look: [.8, .2] }]], 8)], t, { s: .62 }); } });
  tag(ctx, 'PALING MAHAL', win(t, T2.ma - .25, T2.bu + .1), '#ffd23a', 540, 290, 112);
});
SH(T2.bu - .05, ls(3), { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T2.bu - .05, { x: 600, y: 1030, z: 1.7 }], [T2.se + .3, { x: 600, y: 880, z: 1.15 }, ease], [ls(3), { x: 600, y: 870, z: 1.12 }, ease]]);
  const k = easeOut(inv(T2.bu, T2.se + .35, t)), g = gosok(600, t, 1);
  mandi(ctx, t, cam, { rx: 600, fR: fk(t, [[T2.bu - .1, 'ngeden', { look: [0, -.5] }], [T2.se, 'takjub', { look: [0, -.9] }]], 9), armsR: g.arms,
    front: c => { for (let i = 4; i >= 0; i--) { const q = clamp(k * 5.4 - i); if (q > 0) drawBusa(c, 600 + Math.sin(i * 2) * 16, HY - 104 - i * 112 * q, (215 - i * 36) * (.5 + .5 * q), (92 - i * 8) * q + 6, t, 20 + i, 26); } gelembungSabun(c, 600, HY, 900, 900, t, 20);
      const top = HY - 104 - 4 * 112 * k - 40; drawKutu(c, 600, top - 46, .8, { t, face: fk(t, [[T2.bu - .1, 'kaget', { look: [0, .6] }], [T2.se, 'bangga']], 10) }); if (k > .9) { line(c, 660, top - 10, 660, top - 170, 9, '#8a5a34'); path(c, [[660, top - 170], [740, top - 145], [660, top - 112]]); fillStroke(c, '#e8453c', 6); } } });
  tag(ctx, 'BUSA SEGUNUNG', win(t, T2.se - .05, ls(3) + .2), '#bfe8ff', 540, 270, 104);
});

// ===== 3 Dibilas, kutunya masih lengkap. Malah jadi wangi. =====
const T3 = { di: wt(3, 'dibilas'), ku: wt(3, 'kutunya'), le: wt(3, 'lengkap'), ma: wt(3, 'malah'), wa: wt(3, 'wangi') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(3), { x: 600, y: 1040, z: 1.5 }], [T3.ku, { x: 600, y: 990, z: 2.1 }, ease], [T3.ma, { x: 600, y: 975, z: 2.3 }, ease], [ls(4), { x: 600, y: 970, z: 2.4 }, ease]]);
  const w = win(t, ls(3) + .05, T3.ku, .12), k = 1 - inv(ls(3) + .25, T3.ku - .05, t), wa = inv(T3.ma, T3.wa, t);
  const f = [11, 12, 13, 14, 15].map((s, i) => fk(t, [[ls(3), 'ngeden', { look: [0, -.5] }], [T3.ku + i * .06, 'datar', { look: [0, .2] }], [T3.wa - .05 + i * .05, 'bangga']], s));
  mandi(ctx, t, cam, { rx: 600, fR: fk(t, [[ls(3), 'meringis'], [T3.ku, 'curiga', { look: [0, -.9] }], [T3.wa, 'datar', { look: [0, -.9] }]], 16), armsR: idleArms(t),
    front: c => { if (k > .03) drawBusa(c, 600, HY - 104, 200 * k + 20, 84 * k + 8, t, 20, 26); kutuKepala(c, 600, HY, f, t, { s: .5, span: 2.1 }); drawEmberK(c, 480, 690 - 520 * inv(T3.ku - .15, T3.ku + .1, t), .9, 1.9); drawGuyur(c, 600, 700, HY + 20, 170, t, w); if (w > 0) for (let i = 0; i < 10; i++) { const a = -2.8 + i * .28, p = (t * 2.4 + i * .17) % 1; sweat(c, 600 + Math.cos(a) * (120 + 130 * p), HY - 40 + Math.sin(a) * 110 + p * p * 160, 18, (1 - p) * w); }
      for (let i = 0; i < 9; i++) { const p = (t * .5 + i * .13) % 1; drawBungaK(c, 600 + Math.sin(i * 2.4) * 180, HY - 130 - p * 190, 19, t + i, wa * (1 - p)); } } });
  const kc = win(t, T3.ku - .05, T3.ma + .05); tag(ctx, 'MASIH LENGKAP', kc, '#ff7a4d', 540, 280, 108); tag(ctx, 'MALAH WANGI', win(t, T3.ma, ls(4) + .2), '#ff9ac4', 540, 280, 112, .04);
});

// ===== 4 Rani berenang seharian. Pulang-pulang, kutunya ikut pulang. =====
const T4 = { be: wt(4, 'berenang'), se: wt(4, 'seharian'), pu: wt(4, 'pulangpulang'), ku: wt(4, 'kutunya'), ik: wt(4, 'ikut') };
SH(ls(4), T4.pu - .06, { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(4), { x: 500, y: 1030, z: 1.15 }], [T4.pu, { x: 580, y: 1020, z: 1.35 }, ease]]);
  const p = inv(ls(4), T4.pu, t), x = lerp(400, 640, p), hari = inv(ls(4) + .2, T4.pu, t), st = t * 8;
  kolamBG(ctx, t, cam, hari);
  tokoh(ctx, t, RANI, x, fk(t, [[ls(4), 'bangga'], [T4.se, 'lega']], 17), { R: armTo(x, 1, x + 190, 1130 + Math.sin(st) * 70, -1, { y: 1540 }), L: armTo(x, 1, x - 170, 1150 - Math.sin(st) * 70, 1, { y: 1540 }) }, 1, { y: 1540 + Math.sin(t * 3) * 10, lean: .12, shadow: false });
  const hx = x + 56, hy = 1540 - 455 + Math.sin(t * 3) * 10; kutuKepala(ctx, hx, hy, [18, 19, 20].map((s, i) => fk(t, [[ls(4), 'takjub', { look: [.6, .2] }], [T4.be + .4 + i * .05, 'bangga']], s)), t, { s: .56, span: 1.5, k: { swim: true } });
  kolamAir(ctx, t); for (let i = 0; i < 8; i++) { const q = (t * 1.8 + i * .13) % 1; sweat(ctx, x + 190 + Math.cos(i) * 60 * q, KLM.lv - 10 - Math.sin(q * Math.PI) * 90, 16, 1 - q); }
  tag(ctx, 'SEHARIAN', win(t, T4.se - .05, T4.pu + .1), '#ffd23a', 540, 280, 124);
});
SH(T4.pu - .06, ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const d = (t - T4.pu) * 190, x = 150 + d, wc = walkCycle(d, S, 1, { amp: 1 }), cam = CKS(t, [[T4.pu - .1, { x: 250, y: 1120, z: 1.35 }], [T4.ku, { x: 340, y: 1010, z: 1.9 }, ease], [ls(5), { x: 480, y: 1000, z: 1.95 }, ease]]);
  ruang(ctx, t, cam, { jam: 17.5, org: [{ P: RANI, x, f: fk(t, [[T4.pu - .1, 'lega'], [T4.ik, 'datar', { look: [0, -.8] }]], 21), a: wc.arms, e: { legs: wc.legs, bob: wc.bob, footDir: wc.footDir, lean: .02 } }],
    front: c => { const b = (wc.bob || 0) * S, hx = x + 8, hy = HY + b; // handuk di leher
      c.beginPath(); c.moveTo(x - 78, 1228 + b); c.quadraticCurveTo(x, 1262 + b, x + 78, 1228 + b); c.lineWidth = 46; c.lineCap = 'round'; c.strokeStyle = INK; c.stroke(); c.lineWidth = 32; c.strokeStyle = '#7fd0ff'; c.stroke();
      kutuKepala(c, hx, hy, [22, 23, 24].map((s, i) => fk(t, [[T4.pu - .1, 'lega'], [T4.ku + i * .05, 'bangga']], s)), t, { s: .56, span: 1.7, k: { koper: true } }); } });
  tag(ctx, 'IKUT PULANG', win(t, T4.ku + .1, ls(5) + .2), '#ff7a4d', 540, 280, 116);
});

// ===== sofa malam: Rani (kiri) dan Budi (kanan), kepala nempel. p = posisi kutu 0..1 (kepala Rani -> kepala Budi) =====
const SRX = KTL.sr, SBX = KTL.sb, HT = [(SRX + SBX) / 2 + 2, HY - 12];
function sofaHP(ctx, t, cam, o = {}) {
  const q = o.nempel == null ? 1 : o.nempel, rx = lerp(SRX - 70, SRX, q), bx = lerp(SBX + 70, SBX, q), hp = [541, 1290];
  ruang(ctx, t, cam, { night: 1, jam: 20, sofa: true, org: [{ P: RANI, x: rx, f: o.fR, a: { R: armTo(rx, 1, hp[0] - 34, hp[1] + 20, 1), L: armTo(rx, 1, rx - 70, 1330, 1) }, e: { headTilt: .1 * q } }, { P: BUDI, x: bx, flip: -1, f: o.fB, a: { R: armTo(bx, -1, hp[0] + 34, hp[1] + 20, -1), L: armTo(bx, -1, bx + 70, 1330, -1) }, e: { headTilt: .1 * q } }],
    front: c => { drawHPBlk(c, hp[0], hp[1], .92, 0, .9); handDot(c, hp[0] - 44, hp[1] + 20, 17); handDot(c, hp[0] + 44, hp[1] + 20, 17); if (o.front) o.front(c, rx, bx); } });
}
// ===== 5 Malamnya, Rani sama Budi nonton HP berdua, kepala nempel kepala. =====
const T5 = { no: wt(5, 'nonton'), hp: wt(5, 'hp'), be: wt(5, 'berdua'), ke: wt(5, 'kepala'), ne: wt(5, 'nempel'), k2: wt(5, 'kepala', 0, 1) };
SH(ls(5), ls(6), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(5), { x: 540, y: 1140, z: 1.15 }], [T5.hp, { x: 540, y: 1140, z: 1.35 }, ease], [T5.ke, { x: 541, y: 1080, z: 1.9 }, ease], [T5.k2, { x: 541, y: 1010, z: 3.0 }, ease], [ls(6), { x: 541, y: 1000, z: 3.2 }, ease]]);
  const q = easeInOut(inv(T5.ke - .2, T5.ne + .1, t)), up = backOut(inv(T5.ne + .1, T5.k2, t)), lh = t > T5.no && t < T5.ke ? Math.abs(Math.sin(t * 10)) * 0 : 0;
  sofaHP(ctx, t, cam, { nempel: q, fR: fk(t, [[ls(5), 'netral', { look: [.5, .8] }], [T5.hp, 'bangga']], 25), fB: fk(t, [[ls(5), 'netral', { look: [.5, .8] }], [T5.hp + .1, 'bangga']], 26),
    front: (c, rx) => { if (up > 0) drawKutu(c, rx + 62, lerp(HY - 60, HY - 122, up), .52, { t, rot: .35, face: fk(t, [[T5.ne, 'licik', { look: [.9, .2] }]], 27) }); } });
  sfxS(ctx, 'TUK', 540, 560, 120, win(t, T5.ne + .08, T5.k2 + .2), '#fff', -.06); tag(ctx, 'KEPALA NEMPEL', win(t, T5.k2 - .1, ls(6) + .2), '#ffd23a', 540, 280, 108);
});

// ===== 6 Seminggu kemudian, yang kutuan jadi dua. =====
const T6 = { ke: wt(6, 'kemudian'), ya: wt(6, 'yang'), ku: wt(6, 'kutuan'), ja: wt(6, 'jadi'), du: wt(6, 'dua') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(6), { x: 540, y: 1110, z: 1.2 }], [T6.ya, { x: 540, y: 1080, z: 1.4 }, ease], [T6.du, { x: 560, y: 1060, z: 1.5 }, ease], [ls(7), { x: 560, y: 1060, z: 1.55 }, ease]]);
  const s = Math.sin(t * 19) * 20, rx = 370, bx = 730, on = inv(T6.ya - .1, T6.ya + .05, t);
  ruang(ctx, t, cam, { jam: 9, org: [{ P: RANI, x: rx, f: fk(t, [[ls(6), 'cemas', { look: [.3, 0] }], [T6.du, 'bangga']], 28), a: { R: armTo(rx, 1, rx + 80 + s, HY - 78, 1), L: idleArms(t).L } }, { P: BUDI, x: bx, flip: -1, f: fk(t, [[ls(6), 'cemas', { look: [.2, -.4] }], [T6.du - .1, 'kaget', { look: [.2, -.8] }]], 29), a: { R: armTo(bx, -1, bx - 84 + s, HY - 78, -1), L: armTo(bx, -1, bx + 84 - s, HY - 78, 1) } }],
    front: c => { handDot(c, rx + 80 + s, HY - 78, 18); handDot(c, bx - 84 + s, HY - 78, 18); handDot(c, bx + 84 - s, HY - 78, 18); kutuKepala(c, rx, HY, [fk(t, [[ls(6), 'datar'], [T6.du, 'bangga']], 30)], t, { s: .6 }); const k = backOut(inv(T6.ja, T6.du + .05, t)); if (k > 0) drawKutu(c, bx, HY - 122 + (1 - k) * 60, .66 * Math.max(.01, k), { t, face: fk(t, [[T6.ja - .1, 'bangga']], 31) }); } });
  const n = 1 + Math.floor(clamp(inv(ls(6) + .1, T6.ya - .05, t)) * 6.99), kk = win(t, ls(6) + .02, T6.ya + .15, .12); if (kk > 0) scr(ctx, c => drawKalK2(c, 540, 400, 1.05 * backOut(kk), 'HARI', Math.min(7, n), { rot: -.04 }));
  tag(ctx, 'YANG KUTUAN: ' + (t > T6.du - .06 ? 2 : 1), win(t, T6.ya + .1, ls(7) + .2), t > T6.du - .06 ? '#ff5a3c' : '#fff', 540, 290, 104);
});

// ===== 7 Ibu ngeluarin sisir serit. Rambut basah disisir pelan dari pangkal, kutunya nyangkut satu-satu. =====
const T7 = { ng: wt(7, 'ngeluarin'), si: wt(7, 'sisir'), se: wt(7, 'serit'), ra: wt(7, 'rambut'), ba: wt(7, 'basah'), di: wt(7, 'disisir'), pe: wt(7, 'pelan'), pa: wt(7, 'pangkal'), ku: wt(7, 'kutunya'), ny: wt(7, 'nyangkut'), sa: wt(7, 'satusatu') };
SH(ls(7), T7.di - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(7), { x: 520, y: 1100, z: 1.35 }], [T7.se, { x: 540, y: 1060, z: 1.6 }, ease], [T7.ra, { x: 480, y: 1060, z: 1.55 }, ease], [T7.di, { x: 440, y: 1050, z: 1.75 }, ease]]);
  const u = easeInOut(inv(ls(7) + .1, T7.si, t)), m = easeInOut(inv(T7.ra, T7.ba + .2, t)), h = [lerp(lerp(620, 560, u), 480, m), lerp(lerp(1240, 960, u), 1010, m)], wet = inv(T7.ra, T7.ba, t);
  ruang(ctx, t, cam, { jam: 9.5, org: [{ P: IBU, x: 690, flip: -1, f: fk(t, [[ls(7), 'licik', { look: [.4, -.2] }], [T7.ra, 'netral', { look: [.7, .4] }]], 32), a: { R: armTo(690, -1, h[0] + 30, h[1], 1), L: idleArms(t).L } }, { P: RANI, x: 380, f: fk(t, [[ls(7), 'cemas', { look: [.8, -.2] }], [T7.se, 'kaget', { look: [.8, -.2] }]], 33), a: idleArms(t), e: {} }],
    front: c => { if (wet > 0) { for (let i = 0; i < 6; i++) { const p = (t * .9 + i * .17) % 1; sweat(c, 300 + i * 32, HY - 70 + p * 220, 15, wet * (1 - p)); } } kutuKepala(c, 380, HY, [fk(t, [[ls(7), 'bangga'], [T7.se, 'kaget', { look: [.8, -.1] }]], 34), fk(t, [[ls(7), 'bangga'], [T7.se + .06, 'kaget', { look: [.8, -.1] }]], 35)], t, { s: .52, span: .9 }); drawSerit(c, h[0], h[1] - 20, .62, lerp(.1, 1.2, m)); handDot(c, h[0] + 34, h[1], 18); if (u > .9) for (const [dx, dy, d] of [[-70, -50, 0], [60, -60, .15]]) glint(c, h[0] + dx, h[1] + dy, 40, t, T7.se + d, .5); } });
  tag(ctx, 'SISIR SERIT', win(t, T7.si - .05, T7.ra), '#ffd23a', 540, 290, 122); tag(ctx, 'RAMBUT BASAH', win(t, T7.ra - .02, T7.di + .1), '#9fd3ff', 540, 290, 108, .04);
});
SH(T7.di - .06, ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T7.di - .1, { x: 540, y: 1010, z: 1.05 }], [T7.ny, { x: 540, y: 960, z: 1.15 }, ease], [ls(8), { x: 540, y: 900, z: 1.2 }, ease]]);
  hutanBG(ctx, t, cam, { wet: true, bg0: '#d5ecf7', bg1: '#f3c9a5', sway: 4 }); for (let i = 0; i < 9; i++) helai(ctx, 150 + i * 98, 1500, t, 30, 1, i, { wet: true, sway: 5 }); kulitKepala(ctx, 1500);
  const y = kf(t, [[T7.di - .1, 1400], [T7.di + .1, 1390], [T7.ku, 1180], [T7.ny + .05, 1010, ease], [T7.sa + .25, 800, ease], [ls(8), 690, easeOut]]);
  const ks = [[300, 1150, 36], [560, 960, 37], [800, 800, 38]]; let n = 0; const atas = [];
  ks.forEach(([x, ky, sd], i) => { const c = y - 92 < ky; if (c) n++; const yy = Math.min(ky, y - 100), tc = [T7.ku, T7.ny, T7.sa][i]; const gb = () => drawKutu(ctx, x, yy, .95, { t, grab: 98, walk: c ? 1 : 0, rot: c ? Math.sin(t * 22 + i) * .12 : 0, face: fk(t, [[T7.di - .1, 'sombong', { look: [0, .5] }], [tc - .05, 'kaget', { look: [0, .8] }]], sd) }); if (c) atas.push(gb); else gb(); });
  drawSerit(ctx, 540, y, 2.7, 0); atas.forEach(f => f()); for (let i = 0; i < 12; i++) { const p = (t * 1.1 + i * .21) % 1; sweat(ctx, 130 + i * 76, y + 250 + p * 160, 18, 1 - p); }
  tag(ctx, 'DARI PANGKAL', win(t, T7.pe, T7.ku), '#fff', 540, 280, 110); if (t > T7.ku) tag(ctx, 'NYANGKUT ' + n, win(t, T7.ku + .1, ls(8) + .2), n === 3 ? '#7cf0a0' : '#ffd23a', 540, 280, 122, .03);
});

// ===== 8 Jadi begini. Kutu nggak peduli rambutmu kotor atau wangi. Yang dia cari darah di kulit kepala. =====
const T8 = { ku: wt(8, 'kutu'), pe: wt(8, 'peduli'), ko: wt(8, 'kotor'), wa: wt(8, 'wangi'), ya: wt(8, 'yang'), ca: wt(8, 'cari'), da: wt(8, 'darah'), ks: wt(8, 'kulit') };
SH(ls(8), ls(9), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(8), { x: 540, y: 960, z: 1.0 }], [T8.ko, { x: 480, y: 960, z: 1.08 }, ease], [T8.wa, { x: 600, y: 960, z: 1.08 }, ease], [T8.da, { x: 540, y: 1180, z: 1.5 }, ease], [ls(9), { x: 540, y: 1200, z: 1.7 }, ease]]);
  hutanBG(ctx, t, cam, {}); for (let i = 0; i < 9; i++) { if (i === 4) continue; helai(ctx, 130 + i * 103, 1500, t, 30, 1, i, {}); }
  const kt = inv(T8.pe, T8.ko, t), wg = inv(T8.ko + .3, T8.wa, t), r = rng(9); // kiri kotor, kanan wangi
  ctx.save(); ctx.globalAlpha = kt * .28; ctx.fillStyle = '#7a6a2a'; ctx.fillRect(-1500, -1500, 2040, 2985); ctx.globalAlpha = wg * .3; ctx.fillStyle = '#ff9ac4'; ctx.fillRect(540, -1500, 2160, 2985); ctx.restore();
  for (let i = 0; i < 15; i++) { const x = 60 + r() * 400, y = 420 + r() * 980; ctx.globalAlpha = kt; circle(ctx, x, y, 12 + r() * 16); fillStroke(ctx, '#9a8a3a', 5); ctx.globalAlpha = 1; } for (let i = 0; i < 11; i++) drawBungaK(ctx, 640 + r() * 400, 420 + r() * 900 + Math.sin(t * 2 + i) * 10, 30 + r() * 14, t * .5 + i, wg);
  kulitKepala(ctx, 1500);
  const dn = easeInOut(inv(T8.ya, T8.da - .1, t)), ky = lerp(960, 1372, dn), sip = t > T8.da ? inv(T8.da, ls(9) - .1, t) : 0;
  // pembuluh darah di bawah kulit
  ctx.save(); ctx.globalAlpha = .35 + .65 * dn; ctx.beginPath(); ctx.moveTo(-300, 1660); ctx.bezierCurveTo(200, 1600, 360, 1640, 540, 1620); ctx.bezierCurveTo(760, 1600, 900, 1680, 1400, 1640); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 42; ctx.strokeStyle = KTP.darah; ctx.stroke(); ctx.restore();
  if (dn > .9) { line(ctx, 540, ky + 118, 540, 1622, 17); line(ctx, 540, ky + 118, 540, 1622, 9, KTP.darah); }
  drawKutu(ctx, 540, ky, 1.25, { t, walk: dn > 0 && dn < 1 ? 1 : 0, rot: dn > .9 ? Math.PI * 0 : 0, full: sip, squash: 1 + .04 * Math.sin(t * 9) * (sip > 0 ? 1 : 0), face: fk(t, [[ls(8), 'datar'], [T8.ko - .05, 'datar', { look: [-.9, 0] }], [T8.wa, 'datar', { look: [.9, 0] }], [T8.ya + .1, 'licik', { look: [0, .9] }], [T8.da + .1, 'lega']], 39) });
  tag(ctx, 'KOTOR', win(t, T8.ko - .05, T8.ya), '#d8c65a', 280, 320, 104); tag(ctx, 'WANGI', win(t, T8.wa - .05, T8.ya), '#ff9ac4', 800, 320, 104, .05); tag(ctx, 'CARI DARAH', win(t, T8.da - .05, ls(9) + .2), '#ff5a3c', 540, 290, 124);
});

// ===== 9 Kakinya punya capit buat pegangan di rambut. Disampoin, diguyur, dia tinggal pegangan lebih kencang. =====
const T9 = { ca: wt(9, 'capit'), pe: wt(9, 'pegangan'), ra: wt(9, 'rambut'), di: wt(9, 'disampoin'), gu: wt(9, 'diguyur'), dt: wt(9, 'dia'), p2: wt(9, 'pegangan', 0, 1), ke: wt(9, 'kencang') };
SH(ls(9), ls(10), { tr: 'match' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(9), { x: 540, y: 960, z: 1.25 }], [T9.ca, { x: 400, y: 930, z: 2.3 }, ease], [T9.pe + .3, { x: 470, y: 940, z: 1.9 }, ease], [T9.di, { x: 540, y: 960, z: 1.15 }, ease], [T9.p2, { x: 540, y: 950, z: 1.4 }, ease], [ls(10), { x: 540, y: 950, z: 1.6 }, ease]]);
  const bu = win(t, T9.di - .05, T9.gu + .1, .25), gy = win(t, T9.gu - .05, T9.dt + .35, .2), tight = easeOut(inv(T9.p2 - .1, T9.ke, t)), sw = 8 + 46 * gy;
  hutanBG(ctx, t, cam, { sway: sw * .4, wet: t > T9.gu }); kulitKepala(ctx, 1820); for (const [i, x] of [[0, 110], [1, 250], [3, 830], [4, 970]]) helai(ctx, x, 1820, t, 30, 1, i, { sway: 8, wet: t > T9.gu });
  for (const [i, x] of [[1, 400], [2, 680]]) helai(ctx, x, 1820, t, 34, 1, i, { sway: 0, wet: t > T9.gu });
  const dy = gy * Math.sin(t * 24) * 10, gl = kf(t, [[ls(9), 0], [T9.ca - .1, 0], [T9.ca + .15, 1, easeOut], [99, 1]]);
  drawKutu(ctx, 540, 950 + dy, 1.35, { t, grab: lerp(70, 94, gl) - 1, squash: 1 - .07 * tight, rot: gy * Math.sin(t * 13) * .05, face: fk(t, [[ls(9), 'netral', { look: [0, .2] }], [T9.ca - .1, 'sombong', { look: [-.8, .1] }], [T9.di, 'datar', { look: [0, -.6] }], [T9.gu + .1, 'ngeden', { look: [0, -.6] }], [T9.ke - .05, 'bangga']], 40) });
  if (gl > .5 && t < T9.di) for (const [dx, dy2, d] of [[-146, -66, 0], [-146, 10, .12], [-146, 86, .24]]) glint(ctx, 540 + dx, 950 + dy2, 44, t, T9.ca + d, .5);
  if (bu > 0) { ctx.save(); ctx.globalAlpha = bu; const r = rng(3); for (let i = 0; i < 7; i++) drawBusa(ctx, 60 + i * 165, 480 + r() * 260 + (1 - bu) * -300 + i % 2 * 560, 150, 90, t, 30 + i, 16); ctx.restore(); }
  if (gy > 0) { ctx.save(); ctx.globalAlpha = gy * .62; for (let i = 0; i < 26; i++) { const x = -60 + i * 48, p = (t * 2.2 + i * .37) % 1; line(ctx, x, -300 + p * 1900, x - 26, p * 1900 + 120, 20, i % 3 ? KTP.air : '#fff'); } ctx.fillStyle = 'rgba(95,176,230,.35)'; ctx.fillRect(-1500, -1500, 4200, 5000); ctx.restore(); }
  tag(ctx, 'CAPIT', win(t, T9.ca - .05, T9.di), '#ffd23a', 540, 290, 136); tag(ctx, 'DISAMPOIN', win(t, T9.di - .05, T9.gu), '#bfe8ff', 540, 290, 116); tag(ctx, 'DIGUYUR', win(t, T9.gu - .05, T9.dt + .1), '#9fd3ff', 540, 290, 124, .04); tag(ctx, 'TETAP NEMPEL', win(t, T9.p2 - .05, ls(10) + .2), '#ff7a4d', 540, 290, 112);
});

// ===== 10 Dia nggak bisa loncat, nggak bisa terbang, cuma merayap. Jadi begitu dua kepala nempel, itu jembatannya. =====
const T10 = { lo: wt(10, 'loncat'), n2: wt(10, 'nggak', 0, 1), te: wt(10, 'terbang'), cu: wt(10, 'cuma'), me: wt(10, 'merayap'), ja: wt(10, 'jadi'), du: wt(10, 'dua'), kp: wt(10, 'kepala'), ne: wt(10, 'nempel'), it: wt(10, 'itu'), je: wt(10, 'jembatannya') };
SH(ls(10), T10.ja - .06, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(10), { x: 540, y: 1180, z: 1.2 }], [T10.cu, { x: 540, y: 1200, z: 1.3 }, ease], [T10.ja, { x: 600, y: 1210, z: 1.4 }, ease]]);
  hutanBG(ctx, t, cam, { kulit: 1420 }); kulitKepala(ctx, 1420);
  const a = t < T10.n2, b = t >= T10.n2 && t < T10.cu, mv = t >= T10.cu ? (t - T10.cu) * 170 : 0, jmp = a ? Math.sin(clamp(inv(T10.lo - .25, T10.lo + .35, t)) * Math.PI) * 34 : 0, flap = b ? Math.sin(t * 34) : 0;
  const kx = 480 + mv, ky = 1312 - jmp;
  if (b) for (const sd of [-1, 1]) { ctx.save(); ctx.translate(kx + sd * 40, ky - 20); ctx.rotate(sd * (.5 + flap * .4)); ellipse(ctx, sd * 92, -20, 98, 34); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.setLineDash([16, 12]); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  drawKutu(ctx, kx, ky, 1.15, { t, walk: t >= T10.cu ? 1 : 0, rot: t >= T10.cu ? .1 : 0, squash: a && jmp < 4 && t > T10.lo + .3 ? .88 : 1, face: fk(t, [[ls(10), 'ngeden', { look: [0, -.8] }], [T10.n2, 'cemas', { look: [0, -.8], sweat: 1 }], [T10.cu, 'datar', { look: [.8, .1] }]], 41) });
  const X = (k) => k > 0 && scr(ctx, c => { c.save(); c.translate(820, 620); const s = backOut(k); c.scale(s, s); c.rotate(.1); line(c, -70, -70, 70, 70, 44); line(c, 70, -70, -70, 70, 44); line(c, -70, -70, 70, 70, 26, '#ff4a3a'); line(c, 70, -70, -70, 70, 26, '#ff4a3a'); c.restore(); });
  X(win(t, T10.lo + .12, T10.n2)); X(win(t, T10.te + .12, T10.cu));
  tag(ctx, 'LONCAT?', win(t, T10.lo - .1, T10.n2), '#fff', 540, 300, 130); tag(ctx, 'TERBANG?', win(t, T10.te - .1, T10.cu), '#fff', 540, 300, 130, .04); tag(ctx, 'CUMA MERAYAP', win(t, T10.cu, T10.ja + .1), '#ffd23a', 540, 300, 112);
});
SH(T10.ja - .06, ls(11), { tr: 'dissolve' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T10.ja - .1, { x: 541, y: 1110, z: 1.35 }], [T10.ne, { x: 541, y: 1000, z: 2.7 }, ease], [T10.je, { x: 541, y: 985, z: 3.1 }, ease], [ls(11), { x: 560, y: 985, z: 3.2 }, ease]]);
  const q = easeInOut(inv(T10.du - .1, T10.ne + .05, t)), p = easeInOut(inv(T10.ne + .15, ls(11) - .1, t));
  const pos = u => { if (u < .5) { const a = lerp(-1.75, -.42, u * 2); return [SRX + 11 + Math.cos(a) * (HR + 22), HY + Math.sin(a) * (HR + 22), a + Math.PI / 2]; } const a = lerp(-Math.PI + .42, -1.5, (u - .5) * 2); return [SBX - 11 + Math.cos(a) * (HR + 22), HY + Math.sin(a) * (HR + 22), a + Math.PI / 2]; };
  sofaHP(ctx, t, cam, { nempel: q, fR: fk(t, [[T10.ja - .1, 'bangga']], 42), fB: fk(t, [[T10.ja - .1, 'bangga']], 43),
    front: c => { if (q < .98) return; c.save(); c.setLineDash([12, 14]); c.lineDashOffset = -t * 40; c.beginPath(); for (let i = 0; i <= 24; i++) { const [x, y] = pos(i / 24); i ? c.lineTo(x, y - 26) : c.moveTo(x, y - 26); } c.lineWidth = 9; c.strokeStyle = '#ffd23a'; c.stroke(); c.restore();
      for (let i = 2; i >= 0; i--) { const u = clamp(p * 1.6 - i * .3); const [x, y, r] = pos(clamp(u * .95 + .02)); drawKutu(c, x, y, .4, { t: t + i, walk: 1, rot: r, face: F0(i ? 'netral' : 'licik', { look: [.8, .1] }) }); } } });
  tag(ctx, 'JEMBATAN', win(t, T10.it, ls(11) + .2), '#ffd23a', 540, 290, 136);
});

// ===== 11 Sisirnya diulang tiap tiga hari, sampai telurnya habis. =====
const T11 = { di: wt(11, 'diulang'), ti: wt(11, 'tiap'), tg: wt(11, 'tiga'), ha: wt(11, 'hari'), sa: wt(11, 'sampai'), te: wt(11, 'telurnya'), hb: wt(11, 'habis') };
SH(ls(11), ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(11), { x: 540, y: 980, z: 1.0 }], [ls(12), { x: 540, y: 960, z: 1.12 }, ease]]);
  hutanBG(ctx, t, cam, { bg0: '#d5ecf7', bg1: '#f3c9a5', sway: 4, wet: true }); for (let i = 0; i < 9; i++) helai(ctx, 150 + i * 98, 1500, t, 30, 1, i, { wet: true, sway: 0 }); kulitKepala(ctx, 1500);
  const st = [T11.di - .1, T11.tg - .05, T11.te - .1], pas = st.filter(a => t > a).length, k = pas ? inv(st[pas - 1], st[pas - 1] + .55, t) : 0, y = lerp(1400, 350, easeInOut(k)), r = rng(5);
  for (let i = 0; i < 18; i++) { const hx = 150 + (i % 9) * 98, ey = 760 + r() * 620, g = i % 3, gone = pas > g + 1 || (pas === g + 1 && y < ey + 60); if (!gone) drawTelurK(ctx, hx + 18, ey, 1.15); else if (pas === g + 1 && k < 1 && y < ey + 60 && y > ey - 160) star5(ctx, hx + 18, ey, 22, t * 4, '#fff3a8'); }
  if (pas && k < 1) drawSerit(ctx, 540, y, 2.7, 0);
  if (t > T11.hb) for (let i = 0; i < 7; i++) glint(ctx, 150 + i * 130, 760 + (i % 3) * 220, 60, t, T11.hb + i * .05, .5);
  scr(ctx, c => drawKalK2(c, 210, 400, .95, 'HARI', [0, 3, 6, 9][pas] || 0, { rot: -.06 + (pas ? (1 - inv(st[pas - 1], st[pas - 1] + .25, t)) * .2 : 0) }));
  tag(ctx, 'TIAP 3 HARI', win(t, T11.ti - .05, T11.te), '#ffd23a', 690, 320, 96); tag(ctx, 'TELUR HABIS', win(t, T11.hb - .05, ls(12) + .2), '#7cf0a0', 690, 320, 94, .04);
});

// ===== 12 Akhirnya semua bersih. Terus Rani selfie bareng sepupunya, kepala nempel, dan (loop) =====
const T12 = { se: wt(12, 'semua'), be: wt(12, 'bersih'), te: wt(12, 'terus'), ra: wt(12, 'rani'), sf: wt(12, 'selfie'), sp: wt(12, 'sepupunya'), ke: wt(12, 'kepala'), ne: wt(12, 'nempel'), da: wt(12, 'dan') };
SH(ls(12), T12.te - .05, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[ls(12), { x: 540, y: 1130, z: 1.15 }], [T12.te, { x: 540, y: 1110, z: 1.25 }, ease]]); const j = Math.abs(Math.sin((t - ls(12)) * 8)) * 30;
  const up = x => ({ R: armTo(x, 1, x + 110, 960 - j, -1, { y: FT - j }), L: armTo(x, 1, x - 110, 960 - j, 1, { y: FT - j }) });
  ruang(ctx, t, cam, { jam: 10, org: [{ P: RANI, x: 250, f: fk(t, [[ls(12), 'bangga']], 44), a: up(250), e: { y: FT - j } }, { P: IBU, x: 545, f: fk(t, [[ls(12), 'bangga']], 45), a: idleArms(t) }, { P: BUDI, x: 840, f: fk(t, [[ls(12), 'bangga']], 46), a: up(840), e: { y: FT - j } }],
    front: c => { for (const [x, d] of [[200, 0], [330, .1], [520, .2], [790, .15], [900, .3]]) glint(c, x, HY - 90 - (d * 100), 52, t, T12.be - .1 + d, .5); } });
  tag(ctx, 'BERSIH!', win(t, T12.be - .1, T12.te + .1), '#7cf0a0', 540, 290, 140);
});
SH(T12.te - .05, T12.da - .08, { tr: 'whip' }, (ctx, lt, t) => {
  const cam = CKS(t, [[T12.te - .1, { x: 520, y: 1090, z: 1.4 }], [T12.ke, { x: 541, y: 1030, z: 1.9 }, ease], [T12.ne + .2, { x: 541, y: 1000, z: 2.7 }, ease], [T12.da, { x: 541, y: 995, z: 2.9 }, ease]]);
  const q = easeInOut(inv(T12.sp, T12.ke + .2, t)), rx = lerp(390, SRX, q), sx = lerp(720, SBX, q), hp = [lerp(230, 240, q), 1010], fl = win(t, T12.ke - .25, T12.ke + .1, .05);
  const p = easeInOut(inv(T12.ne, T12.da, t)), a = lerp(-1.5, -2.65, p), kx = sx + Math.cos(a) * (HR + 14), ky = HY + Math.sin(a) * (HR + 14);
  ruang(ctx, t, cam, { jam: 15, org: [{ P: SEPUPU, x: sx, flip: -1, f: fk(t, [[T12.te - .1, 'bangga']], 47), a: { R: idleArms(t).R, L: armTo(sx, -1, sx + 90, 960, 1) }, e: { headTilt: .08 * q } }, { P: RANI, x: rx, flip: -1, f: fk(t, [[T12.te - .1, 'bangga']], 48), a: { R: armTo(rx, -1, hp[0], hp[1], -1), L: idleArms(t).L }, e: { headTilt: -.08 * q } }],
    front: c => { drawHPBlk(c, hp[0] - 14, hp[1] - 50, .8, -.1, .4); handDot(c, hp[0], hp[1], 18); handDot(c, sx + 90, 960, 17); line(c, sx + 90, 960, sx + 78, 924, 11); line(c, sx + 90, 960, sx + 108, 926, 11); if (t > T12.ke) drawKutu(c, kx, ky, .5, { t, walk: p > 0 && p < 1 ? 1 : 0, rot: a + Math.PI / 2, face: fk(t, [[T12.ke - .05, 'licik', { look: [-.8, .1] }]], 49) }); } });
  if (fl > 0) scr(ctx, c => { c.fillStyle = `rgba(255,255,255,${fl * .75})`; c.fillRect(0, 0, W, H); });
  sfxS(ctx, 'CEKREK', 300, 520, 110, win(t, T12.ke - .25, T12.ne + .2), '#fff', -.08); tag(ctx, 'NEMPEL LAGI...', win(t, T12.ne - .02, T12.da + .1), '#ff7a4d', 540, 290, 110);
});
SH(T12.da - .08, ENDT, { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t));

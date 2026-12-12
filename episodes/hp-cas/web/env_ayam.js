// ---------- Aset episode "Ayam berkokok sebelum terang" (7-12-2026) ----------
// Aturan v6: SATU fungsi per benda, palet AYP terkunci, tata letak AYL terkunci. Latar datar satu skala (v7).
// Halaman belakang rumah Nenek di kampung (malam / siang), kandang bambu + sarung, empat ayam jago, kandang belakang kecil, bale-bale, weker.
const AYP = {
  sky: '#141a40', sky2: '#2d2f68', skyDay: '#8fd4ff', skyDay2: '#eaf8ff', moon: '#fff6c8', star: '#fff6c8',
  wall: '#a8743f', wallDk: '#7d5128', wallLn: '#5e3a1a', roof: '#7a3324', roofDk: '#55211a', winLight: '#ffd979', winLight2: '#ffae45',
  ground: '#6b4a2c', groundDk: '#4f3520', grass: '#3f7d3a', grassDk: '#2c5c2a', banana: '#4fa04a', bananaDk: '#2f6e30', trunk: '#8a9a4a',
  bamboo: '#e0bf6a', bambooDk: '#a98734', bambooLn: '#7a5e20', cageIn: '#2a1c14', cageRoof: '#9a5a2a', straw: '#e8c15a',
  sarung: '#2f5aa8', sarungDk: '#1f3f7a', sarungR: '#d8343a', sarungW: '#f3efe2',
  bale: '#b98446', baleDk: '#8a5c2a', pillow: '#f3e6c8', mat: '#d9b45a',
  // ayam
  jago: '#d9442a', jagoDk: '#a92e1c', jagoNeck: '#f2a23a', putih: '#f4f1ea', putihDk: '#cfc8ba', hitam: '#3b3540', hitamDk: '#241f28', coklat: '#b8783a', coklatDk: '#87521f',
  tail: '#1f5a4a', tail2: '#2b7a5e', tailHi: '#57b38a', comb: '#e8262f', combDk: '#b0161f', beak: '#f5b82e', beakDk: '#c98a12', leg: '#f2b632', legDk: '#c58a12',
  xray: 'rgba(130,200,255,.38)', xrayLn: '#5fb6ff', glow: '255,240,140', eyeGlow: '#ffe66a',
  clock: '#e8453c', clockFace: '#fffdf6', bell: '#f2c23a', crown: '#ffd23a', crownDk: '#d99a12', badge: '#ffffff',
  sun: '#ffd23a', sunDk: '#f39a1a',
};
// Tata letak (terkunci). Tanah y 1500. Tokoh s 600. Rumah Nenek di kiri (pintu, jendela, bale-bale), kandang di kanan, pohon pisang paling kanan.
// Kandang belakang kecil jauh di kiri (x -1350).
const AYL = { ground: 1500, door: [-620, 1500], win: [-170, 1010], bale: [-170, 1500], weker: [100, 1395], kandang: [640, 1500], kandangW: 470, kandangH: 330, leg: 70,
  kecil: [-1380, 1500], pisang: [1180, 1500], budi: 300, rani: -620, nenek: 160,
  // posisi ayam di tenggeran (relatif kandang, x dari tengah) dan skala
  perch: [-168, -56, 56, 168], ayamS: .74 };
const AYAM_COL = { jago: ['jago', 'jagoDk', 'jagoNeck'], putih: ['putih', 'putihDk', 'putih'], hitam: ['hitam', 'hitamDk', 'hitam'], coklat: ['coklat', 'coklatDk', 'jagoNeck'] };
const AYAM_ORDER = ['jago', 'putih', 'hitam', 'coklat']; // pangkat 1..4 (jago = paling berkuasa)

// ===== LATAR halaman belakang rumah Nenek. o: { siang 0..1, winOn 0..1, door 0..1 (pintu terbuka), noCage, cage: opsi drawKandang, kecil: opsi kandang belakang }
function halamanMalamBG(ctx, t, cam, o = {}) {
  const P = AYP, G = AYL.ground, d = clamp(o.siang || 0); applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, -600, 0, G); g.addColorStop(0, mixC(P.sky, P.skyDay, d)); g.addColorStop(1, mixC(P.sky2, P.skyDay2, d));
  ctx.fillStyle = g; ctx.fillRect(-3200, -3000, 7400, 3000 + G + 10);
  if (d < 1) { ctx.save(); ctx.globalAlpha = 1 - d; circle(ctx, 1020, 330, 70); ctx.fillStyle = P.moon; ctx.fill(); circle(ctx, 1048, 312, 62); ctx.fillStyle = mixC(P.sky, P.sky2, .4); ctx.fill();
    for (let i = 0; i < 26; i++) { const x = -2600 + (i * 397) % 4400, y = -200 + (i * 211) % 760, tw = .6 + .4 * Math.sin(t * 2 + i); ctx.globalAlpha = (1 - d) * tw; star5(ctx, x, y, 8 + (i % 3) * 3, 0, P.star); } ctx.restore(); }
  else { circle(ctx, 1000, 260, 90); fillStroke(ctx, P.sun, 7); }
  // pepohonan jauh (siluet)
  ctx.fillStyle = mixC('#1b2a3a', '#6fbf7a', d); ctx.beginPath(); ctx.moveTo(-3200, 1180);
  for (let x = -3200; x <= 4200; x += 120) ctx.lineTo(x, 1120 - 70 * Math.abs(Math.sin(x * .006)) - 40 * Math.sin(x * .017));
  ctx.lineTo(4200, G); ctx.lineTo(-3200, G); ctx.closePath(); ctx.fill();
  // rumah Nenek (dinding papan) di kiri
  const wl = -1000, wr = 260, wt = 640;
  ctx.fillStyle = mixC(P.wallDk, P.wall, .5 + d * .5); ctx.fillRect(wl, wt, wr - wl, G - wt);
  ctx.strokeStyle = P.wallLn; ctx.lineWidth = 5; for (let y = wt + 60; y < G; y += 62) { ctx.beginPath(); ctx.moveTo(wl, y); ctx.lineTo(wr, y); ctx.stroke(); }
  rrect(ctx, wl, wt, wr - wl, G - wt, 0); fillStroke(ctx, null, 7);
  // atap
  ctx.beginPath(); ctx.moveTo(wl - 80, wt + 20); ctx.lineTo(wr + 90, wt + 20); ctx.lineTo(wr - 120, wt - 230); ctx.lineTo(wl + 120, wt - 230); ctx.closePath(); fillStroke(ctx, P.roof, 8);
  ctx.strokeStyle = P.roofDk; ctx.lineWidth = 5; for (let k = 1; k < 5; k++) { const y = wt + 20 - k * 50; ctx.beginPath(); ctx.moveTo(wl - 80 + k * 40, y); ctx.lineTo(wr + 90 - k * 42, y); ctx.stroke(); }
  // pintu
  const [dx] = AYL.door, dop = clamp(o.door || 0); rrect(ctx, dx - 120, G - 420, 240, 420, 6); ctx.fillStyle = mixC('#2a1a10', P.winLight2, .55 * dop); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.translate(dx - 120, G - 420); ctx.scale(1 - dop * .75, 1); rrect(ctx, 0, 0, 240, 420, 6); fillStroke(ctx, P.wallDk, 7); for (const yy of [40, 230]) { rrect(ctx, 30, yy, 180, 150, 6); fillStroke(ctx, P.wall, 5); } circle(ctx, 210, 230, 12); fillStroke(ctx, '#ffd23a', 4); ctx.restore();
  // jendela (lampu dalam rumah)
  const [wx, wy] = AYL.win, on = o.winOn == null ? 1 - d : o.winOn;
  rrect(ctx, wx - 150, wy - 120, 300, 230, 8); const lg = ctx.createLinearGradient(0, wy - 120, 0, wy + 110); lg.addColorStop(0, mixC('#2a2440', P.winLight, on)); lg.addColorStop(1, mixC('#1a1830', P.winLight2, on)); ctx.fillStyle = lg; ctx.fill();
  line(ctx, wx, wy - 120, wx, wy + 110, 8, P.wallLn); line(ctx, wx - 150, wy - 5, wx + 150, wy - 5, 8, P.wallLn); rrect(ctx, wx - 150, wy - 120, 300, 230, 8); fillStroke(ctx, null, 9);
  if (on > 0 && d < 1) { const gg = ctx.createRadialGradient(wx, wy, 40, wx, wy, 420); gg.addColorStop(0, `rgba(255,214,120,${.28 * on})`); gg.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = gg; ctx.fillRect(wx - 420, wy - 420, 840, 840); }
  // tanah + rumput
  ctx.fillStyle = mixC(P.groundDk, P.ground, .6 + d * .4); ctx.fillRect(-3200, G, 7400, 2400); line(ctx, -3200, G, 4200, G, 6);
  ctx.fillStyle = 'rgba(40,25,10,.35)'; const R = rng(5); for (let i = 0; i < 50; i++) { ellipse(ctx, -2600 + R() * 5600, G + 40 + R() * 420, 16 + R() * 12, 6); ctx.fill(); }
  for (let i = 0; i < 34; i++) { const x = -2400 + (i * 173) % 5200, y = G + 6 + (i * 37) % 30; ctx.save(); ctx.translate(x, y); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 6, 0); ctx.quadraticCurveTo(k * 10, -20, k * 16 + Math.sin(t * 2 + i) * 3, -38); ctx.lineWidth = 6; ctx.strokeStyle = mixC(P.grassDk, P.grass, d); ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }
  // pohon pisang
  drawPohonPisang(ctx, AYL.pisang[0], G, 1, t);
  // kandang belakang (kecil) + kandang utama
  if (o.kecil !== false) drawKandang(ctx, AYL.kecil[0], G, .62, Object.assign({ t, small: true }, o.kecil || {}));
}
function drawPohonPisang(ctx, x, y, s, t) {
  const P = AYP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -28, -520, 56, 520, 22); fillStroke(ctx, P.trunk, 6);
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .5 + Math.sin(t * 1.3 + i) * .04; ctx.save(); ctx.translate(0, -500); ctx.rotate(a + Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(70, -150, 20, -330); ctx.quadraticCurveTo(-40, -150, 0, 0); ctx.closePath(); fillStroke(ctx, i % 2 ? P.banana : P.bananaDk, 6);
    line(ctx, 0, 0, 20, -320, 4, 'rgba(20,50,20,.5)'); ctx.restore(); }
  ctx.restore();
}

// ===== KANDANG bambu (panggung). (x,y) = tengah dasar kaki. Tenggeran di dalam; ayam digambar lewat o.inside(ctx, ox, oy) sebelum jeruji.
// o: { t, sarung 0..1 (sarung menutup dari atas), sarungShake 0..1, dark 0..1 (isi gelap), small (kandang belakang), inside(ctx) }
function drawKandang(ctx, x, y, s = 1, o = {}) {
  const P = AYP, t = o.t || 0, Wd = AYL.kandangW, Hh = AYL.kandangH, L = AYL.leg;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, Wd * .55, 18); ctx.fillStyle = 'rgba(20,10,5,.3)'; ctx.fill();
  for (const lx of [-Wd / 2 + 26, Wd / 2 - 26]) { rrect(ctx, lx - 12, -L - 4, 24, L + 6, 6); fillStroke(ctx, P.bambooDk, 5); }
  const top = -L - Hh;
  // ruang dalam
  rrect(ctx, -Wd / 2, top, Wd, Hh, 10); ctx.fillStyle = P.cageIn; ctx.fill();
  ctx.fillStyle = P.straw; ctx.fillRect(-Wd / 2 + 8, -L - 24, Wd - 16, 18);
  // tenggeran
  line(ctx, -Wd / 2 + 10, -L - 80, Wd / 2 - 10, -L - 80, 12, P.bambooDk);
  if (o.inside) { ctx.save(); rrect(ctx, -Wd / 2, top, Wd, Hh, 10); ctx.clip(); o.inside(ctx); ctx.restore(); }
  if (o.dark > 0) { ctx.save(); rrect(ctx, -Wd / 2, top, Wd, Hh, 10); ctx.fillStyle = `rgba(5,4,12,${.85 * o.dark})`; ctx.fill(); ctx.restore(); }
  // jeruji bambu
  for (let bx = -Wd / 2 + 40; bx < Wd / 2 - 10; bx += 78) { rrect(ctx, bx - 6, top + 4, 12, Hh - 8, 5); fillStroke(ctx, P.bamboo, 4, P.bambooLn); line(ctx, bx - 6, top + Hh * .45, bx + 6, top + Hh * .45, 4, P.bambooLn); }
  rrect(ctx, -Wd / 2, top, Wd, Hh, 10); fillStroke(ctx, null, 9, P.bambooLn); rrect(ctx, -Wd / 2, top, Wd, Hh, 10); fillStroke(ctx, null, 5);
  line(ctx, -Wd / 2, -L, Wd / 2, -L, 14, P.bambooDk);
  // atap
  ctx.beginPath(); ctx.moveTo(-Wd / 2 - 50, top + 10); ctx.lineTo(Wd / 2 + 50, top + 10); ctx.lineTo(Wd / 2 - 20, top - 90); ctx.lineTo(-Wd / 2 + 20, top - 90); ctx.closePath(); fillStroke(ctx, P.cageRoof, 7);
  ctx.strokeStyle = 'rgba(60,25,10,.45)'; ctx.lineWidth = 4; for (let k = -Wd / 2; k < Wd / 2 + 40; k += 34) { ctx.beginPath(); ctx.moveTo(k, top - 86); ctx.lineTo(k - 26, top + 8); ctx.stroke(); }
  // sarung menutup
  const sr = clamp(o.sarung || 0);
  if (sr > 0) { const sh = (o.sarungShake || 0) * Math.sin(t * 40) * 8, bot = top - 70 + (Hh + 70 + 20) * sr;
    const pts = [[-Wd / 2 - 60, top - 80], [Wd / 2 + 60, top - 80], [Wd / 2 + 40 + sh, bot], [-Wd / 2 - 40 - sh, bot]];
    sarungKain(ctx, pts, t, { wave: 14 + (o.sarungShake || 0) * 20, bulge: (o.sarungShake || 0) * 26 }); }
  ctx.restore();
}
// ===== SARUNG kotak-kotak (kain): polygon 4 titik [kiri-atas, kanan-atas, kanan-bawah, kiri-bawah], tepi bawah bergelombang.
function sarungKain(ctx, p, t, o = {}) {
  const P = AYP, wave = o.wave == null ? 10 : o.wave, bulge = o.bulge || 0;
  const shape = () => { ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.quadraticCurveTo((p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2 - 20 - bulge, p[1][0], p[1][1]);
    ctx.quadraticCurveTo(p[1][0] + bulge, (p[1][1] + p[2][1]) / 2, p[2][0], p[2][1]);
    const n = 8; for (let i = 1; i <= n; i++) { const k = i / n, xx = lerp(p[2][0], p[3][0], k), yy = lerp(p[2][1], p[3][1], k) + Math.sin(k * Math.PI * 4 + t * 3) * wave * (i % 2 ? 1 : -.4); ctx.lineTo(xx, yy); }
    ctx.quadraticCurveTo(p[3][0] - bulge, (p[3][1] + p[0][1]) / 2, p[0][0], p[0][1]); ctx.closePath(); };
  shape(); ctx.fillStyle = P.sarung; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  const x0 = Math.min(p[0][0], p[3][0]) - 40, x1 = Math.max(p[1][0], p[2][0]) + 40, y0 = Math.min(p[0][1], p[1][1]) - 60, y1 = Math.max(p[2][1], p[3][1]) + 40;
  ctx.globalAlpha = .9; for (let x = x0; x < x1; x += 90) { ctx.fillStyle = P.sarungDk; ctx.fillRect(x, y0, 34, y1 - y0); ctx.fillStyle = P.sarungR; ctx.fillRect(x + 44, y0, 10, y1 - y0); }
  for (let y = y0; y < y1; y += 90) { ctx.fillStyle = 'rgba(20,40,90,.45)'; ctx.fillRect(x0, y, x1 - x0, 34); ctx.fillStyle = 'rgba(216,52,58,.8)'; ctx.fillRect(x0, y + 44, x1 - x0, 10); ctx.fillStyle = 'rgba(243,239,226,.55)'; ctx.fillRect(x0, y + 60, x1 - x0, 5); }
  ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect((x0 + x1) / 2, y0, x1 - x0, y1 - y0);
  ctx.restore(); shape(); fillStroke(ctx, null, 7);
}

// ===== AYAM (samping, menghadap KANAN; flip -1 = kiri). (x,y) = titik kaki di tanah/tenggeran.
// o: { t, kind 'jago'|'putih'|'hitam'|'coklat', flip, crow 0..1 (leher naik, paruh terbuka), eye 'open'|'closed'|'half'|'wide'|'glow', look [x,y],
//      hold 0..1 (menahan kokok: paruh terkatup rapat, pipi kembung, gemetar), sleep 0..1 (kepala turun), flap 0..1, rank (angka lencana), crown 0..1, xray 0..1 (jam di badan), ring 0..1, alpha }
function drawAyam(ctx, x, y, s = 1, o = {}) {
  const P = AYP, t = o.t || 0, kind = o.kind || 'jago', cc = AYAM_COL[kind], jago = kind === 'jago', crow = clamp(o.crow || 0), hold = clamp(o.hold || 0), sl = clamp(o.sleep || 0), xr = clamp(o.xray || 0);
  const body = P[cc[0]], bodyDk = P[cc[1]], neckC = P[cc[2]];
  ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha; ctx.translate(x + (hold ? Math.sin(t * 50) * 3 * hold : 0), y); ctx.scale(s * (o.flip || 1), s);
  const lw = 6;
  // kaki
  for (const [lx, fx] of [[-18, -24], [14, 18]]) { line(ctx, lx, -62, fx, -4, 9, P.legDk); line(ctx, lx, -62, fx, -4, 5, P.leg); for (const a of [-.5, 0, .6]) line(ctx, fx, -4, fx + Math.cos(a) * 26, -4 + Math.sin(a) * 6, 5, P.legDk); }
  // ekor
  ctx.save(); ctx.translate(-70, -130);
  if (jago || kind === 'putih' || kind === 'hitam' || kind === 'coklat') { const n = jago ? 5 : 4, L = jago ? 1 : .78;
    for (let i = 0; i < n; i++) { const a = -2.1 - i * .2 + Math.sin(t * 2 + i) * .03, len = (150 - i * 12) * L; ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(Math.cos(a) * len * .5, Math.sin(a) * len * .9, Math.cos(a - .9) * len, Math.sin(a - .9) * len * .9 - 20, Math.cos(a - 1.3) * len * .95, Math.sin(a - 1.3) * len * .7 + 30);
      ctx.lineCap = 'round'; ctx.lineWidth = 34 - i * 2; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 24 - i * 2; ctx.strokeStyle = jago ? (i % 2 ? P.tail : P.tail2) : (kind === 'putih' ? (i % 2 ? '#e8e3d6' : '#3b3540') : bodyDk); ctx.stroke(); }
    if (jago) { ctx.beginPath(); ctx.moveTo(-10, -70); ctx.quadraticCurveTo(-60, -150, -110, -70); ctx.lineWidth = 5; ctx.strokeStyle = P.tailHi; ctx.stroke(); } }
  ctx.restore();
  // badan
  const bshape = () => { ctx.beginPath(); ctx.ellipse(-8, -112, 88, 62, -.18, 0, TAU); };
  bshape(); ctx.fillStyle = xr ? mixC(body, '#cfeaff', xr) : body; ctx.fill(); shadeShape(ctx, bshape, 1, .18, .4, [-96, -174, 176, 124]); bshape(); fillStroke(ctx, null, lw);
  // jam di badan (rontgen)
  if (xr > 0) { ctx.save(); ctx.globalAlpha *= xr; bshape(); ctx.fillStyle = 'rgba(40,90,160,.45)'; ctx.fill(); const rg = (o.ring || 0) * Math.sin(t * 60) * .12;
    ctx.translate(-10, -112); ctx.rotate(rg); drawWeker(ctx, 0, 0, .34, { h: o.jamH == null ? 4 : o.jamH, m: o.jamM || 0, t, noLegs: true, ring: o.ring || 0, glow: 1 }); ctx.restore(); }
  // sayap
  ctx.save(); ctx.translate(-10, -118); ctx.rotate(-(o.flap || 0) * 1.1);
  const wshape = () => { ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(10, -40, 52, -8); ctx.quadraticCurveTo(10, 40, -60, 26); ctx.closePath(); };
  wshape(); ctx.fillStyle = xr ? mixC(bodyDk, '#cfeaff', xr) : bodyDk; ctx.fill(); wshape(); fillStroke(ctx, null, 5);
  for (const k of [0, 1, 2]) { ctx.beginPath(); ctx.moveTo(-40 + k * 8, 8 + k * 6); ctx.quadraticCurveTo(0, 14 + k * 4, 30 - k * 10, 4 + k * 4); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke(); }
  ctx.restore();
  // leher + kepala
  const hx = lerp(lerp(62, 50, sl), 44, crow), hy = lerp(lerp(-205, -168, sl), -262, crow), tilt = -crow * .55 + sl * .25;
  ctx.beginPath(); ctx.moveTo(22, -160); ctx.quadraticCurveTo(lerp(70, 40, crow), lerp(-170, -200, crow), hx - 6, hy + 10); ctx.lineTo(hx + 26, hy + 18); ctx.quadraticCurveTo(lerp(84, 60, crow), -140, 52, -118); ctx.closePath();
  fillStroke(ctx, neckC, lw); if (jago) { ctx.strokeStyle = 'rgba(160,60,10,.5)'; ctx.lineWidth = 3; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(30 + k * 8, -150 + k * 6); ctx.lineTo(46 + k * 8, -128 + k * 6); ctx.stroke(); } }
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(tilt);
  const hr = 34;
  // jengger
  const cb = jago ? 1 : .55; ctx.beginPath(); ctx.moveTo(-22, -26);
  for (let i = 0; i < 4; i++) { const cx0 = -20 + i * 13; ctx.quadraticCurveTo(cx0 - 6, -26 - (26 + (i === 1 ? 10 : 0)) * cb, cx0 + 7, -28); }
  ctx.lineTo(26, -24); ctx.closePath(); fillStroke(ctx, P.comb, 5);
  if (o.crown > 0) { ctx.save(); ctx.translate(-2, -48 - 30 * cb); ctx.scale(o.crown, o.crown); drawMahkota(ctx, 0, 0, .5); ctx.restore(); }
  circle(ctx, 0, 0, hr); fillStroke(ctx, neckC === P.putih ? P.putih : mixC(neckC, body, .3), lw);
  // pial
  ellipse(ctx, 26, 30, 11, 18 * (jago ? 1 : .7)); fillStroke(ctx, P.comb, 4);
  // paruh
  const op = crow * .55, beakX = 30;
  ctx.save(); ctx.translate(beakX, 2); ctx.rotate(-op * .5); ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(30, 2); ctx.lineTo(0, 4); ctx.closePath(); fillStroke(ctx, P.beak, 4); ctx.restore();
  ctx.save(); ctx.translate(beakX, 6); ctx.rotate(op * .7); ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(24, 2); ctx.lineTo(0, 10); ctx.closePath(); fillStroke(ctx, P.beakDk, 4); ctx.restore();
  if (op > .05) { ctx.save(); ctx.translate(beakX, 4); ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(22 * Math.cos(-op * .5), 22 * Math.sin(-op * .5)); ctx.lineTo(18 * Math.cos(op * .7), 18 * Math.sin(op * .7)); ctx.closePath(); ctx.fillStyle = '#7a1a1a'; ctx.fill(); ctx.restore(); }
  // pipi kembung (menahan)
  if (hold > 0) { ellipse(ctx, 18, 14, 14 * hold, 11 * hold); fillStroke(ctx, '#ffb3a8', 3); sweat(ctx, -24, -20, 22, hold); }
  // mata
  const ey = o.eye || 'open', lk = o.look || [0, 0], ex = 8, eyY = -6;
  if (ey === 'closed' || sl > .6) { ctx.beginPath(); ctx.arc(ex, eyY, 9, .2, Math.PI - .2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  else if (ey === 'glow') { const g2 = ctx.createRadialGradient(ex, eyY, 2, ex, eyY, 34); g2.addColorStop(0, `rgba(${P.glow},.9)`); g2.addColorStop(1, `rgba(${P.glow},0)`); ctx.fillStyle = g2; ctx.fillRect(ex - 34, eyY - 34, 68, 68); circle(ctx, ex, eyY, 11); fillStroke(ctx, P.eyeGlow, 3); circle(ctx, ex + 3, eyY, 4.5); ctx.fillStyle = INK; ctx.fill(); }
  else { const r = ey === 'wide' ? 13 : 10; circle(ctx, ex, eyY, r); fillStroke(ctx, '#fff', 3.5); circle(ctx, ex + 2 + lk[0] * 4, eyY + lk[1] * 4, ey === 'wide' ? 4 : 5.5); ctx.fillStyle = INK; ctx.fill();
    if (ey === 'half') { ctx.save(); circle(ctx, ex, eyY, r); ctx.clip(); ctx.fillStyle = neckC === P.putih ? P.putihDk : mixC(neckC, '#000', .25); ctx.fillRect(ex - r - 2, eyY - r - 2, 2 * r + 4, r + 2); ctx.restore(); line(ctx, ex - r, eyY, ex + r, eyY, 3.5); } }
  ctx.restore();
  if (o.rank) { const bx = 34, by = -118; circle(ctx, bx, by, 24); fillStroke(ctx, o.rank === 1 ? P.crown : P.badge, 5); ctx.save(); ctx.scale(o.flip || 1, 1); text(ctx, String(o.rank), bx * (o.flip || 1), by + 2, 30, INK, INK, 0); ctx.restore(); }
  ctx.restore();
}
// mahkota kecil (pangkat). (x,y) = tengah dasar
function drawMahkota(ctx, x, y, s = 1) {
  const P = AYP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-66, -70); ctx.lineTo(-30, -30); ctx.lineTo(0, -84); ctx.lineTo(30, -30); ctx.lineTo(66, -70); ctx.lineTo(60, 0); ctx.closePath(); fillStroke(ctx, P.crown, 7);
  for (const cx of [-66, 0, 66]) { circle(ctx, cx, cx ? -72 : -86, 11); fillStroke(ctx, '#e5392f', 4); }
  ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-50, -20, 100, 8); ctx.restore();
}
// ===== WEKER (jam beker). (x,y) = tengah muka jam. o: { h, m (jam, menit), t, ring 0..1 (bergetar + garis bunyi), back (tampak belakang), noLegs, glow }
function drawWeker(ctx, x, y, s = 1, o = {}) {
  const P = AYP, t = o.t || 0, rg = clamp(o.ring || 0), sh = rg * Math.sin(t * 70) * .1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(sh);
  if (!o.noLegs) { for (const sd of [-1, 1]) line(ctx, sd * 70, 90, sd * 100, 140, 14); }
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 90, -110); ctx.rotate(sd * .5 + (rg ? Math.sin(t * 90 + sd) * .2 : 0)); ctx.beginPath(); ctx.arc(0, 0, 50, Math.PI, TAU); ctx.closePath(); fillStroke(ctx, P.bell, 7); ctx.restore(); }
  line(ctx, -20, -150, 20, -150, 12); line(ctx, 0, -150, 0, -128, 10);
  circle(ctx, 0, 0, 140); fillStroke(ctx, P.clock, 12);
  if (o.back) { circle(ctx, 0, 0, 100); fillStroke(ctx, mixC(P.clock, '#000', .2), 6); for (const a of [0, 1.6, 3.2, 4.8]) { circle(ctx, Math.cos(a) * 60, Math.sin(a) * 60, 10); fillStroke(ctx, '#ddd', 4); } text(ctx, '?', 0, 6, 90, '#fff', INK, 8); ctx.restore(); return; }
  circle(ctx, 0, 0, 118); fillStroke(ctx, P.clockFace, 5);
  if (o.glow) { circle(ctx, 0, 0, 118); ctx.fillStyle = 'rgba(255,240,150,.35)'; ctx.fill(); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * 92, Math.sin(a) * 92, Math.cos(a) * 108, Math.sin(a) * 108, i % 3 ? 5 : 10); }
  const hh = (o.h || 0) + (o.m || 0) / 60, ha = hh / 12 * TAU - Math.PI / 2, ma = (o.m || 0) / 60 * TAU - Math.PI / 2;
  line(ctx, 0, 0, Math.cos(ha) * 58, Math.sin(ha) * 58, 14); line(ctx, 0, 0, Math.cos(ma) * 88, Math.sin(ma) * 88, 8, '#3a4a78');
  circle(ctx, 0, 0, 12); fillStroke(ctx, P.clock, 4);
  ctx.restore();
  if (rg > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + sd * (.7 + k * .35); ctx.globalAlpha = rg; line(ctx, Math.cos(a) * 190, Math.sin(a) * 190 - 40, Math.cos(a) * 240, Math.sin(a) * 240 - 40, 10, '#fff'); } ctx.restore(); }
}
// ===== BALE-BALE bambu (tempat Budi tidur di teras). (x,y) = tengah dasar kaki. o: { mat, pillow }
function drawBale(ctx, x, y, s = 1, o = {}) {
  const P = AYP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 330, 20); ctx.fillStyle = 'rgba(20,10,5,.3)'; ctx.fill();
  for (const lx of [-280, 280]) { rrect(ctx, lx - 14, -150, 28, 152, 6); fillStroke(ctx, P.baleDk, 5); }
  rrect(ctx, -320, -170, 640, 34, 10); fillStroke(ctx, P.bale, 7);
  ctx.strokeStyle = P.baleDk; ctx.lineWidth = 4; for (let k = -300; k < 320; k += 40) { ctx.beginPath(); ctx.moveTo(k, -166); ctx.lineTo(k, -140); ctx.stroke(); }
  if (o.mat !== false) { rrect(ctx, -300, -184, 600, 18, 6); fillStroke(ctx, P.mat, 5); }
  if (o.pillow !== false) { ellipse(ctx, 230, -200, 70, 26); fillStroke(ctx, P.pillow, 5); }
  ctx.restore();
}
// gelap di dalam sarung (koordinat LAYAR): latar hitam + bintik mata yang menyala. eyes: [[x,y,r,a], ...]
function mataGelap(ctx, eyes, k = 1) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(4,3,10,${k})`; ctx.fillRect(0, 0, W, H);
  eyes.forEach(([x, y, r, a]) => { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 1, x, y, r * 3); g.addColorStop(0, `rgba(${AYP.glow},${.8 * a})`); g.addColorStop(1, `rgba(${AYP.glow},0)`); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    circle(ctx, x, y, r); ctx.fillStyle = `rgba(255,236,120,${a})`; ctx.fill(); circle(ctx, x + r * .25, y, r * .45); ctx.fillStyle = `rgba(20,15,20,${a})`; ctx.fill(); });
  ctx.restore();
}

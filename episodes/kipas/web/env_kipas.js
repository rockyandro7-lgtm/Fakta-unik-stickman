// ---------- Aset episode "Kipas angin di kamar kosong" (6-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet KPP terkunci, tata letak KL terkunci. Latar datar satu skala (depth 1).
// Set utama: kamar tamu (kamar Nenek) = kamarKipas(): jendela (langit ikut jam 15-21), jam dinding, kasur, kursi, pintu kanan.
// Set kedua: jalan kampung (kampungBG). Dunia mikro: kulitBG (env_nyamuk) + drawTitikAir/drawUap (env_esteh) + drawBolaPanas.
const KPP = {
  wall0: '#d8ecf4', wall1: '#b9d9e8', stripe: 'rgba(255,255,255,.25)', skirt: '#fff6e6', ceil: '#fff6e6',
  floor: '#c98f5b', floorLn: 'rgba(90,50,20,.25)', frame: '#fffaf0', curt: '#f2c14e', curtDk: '#c99a2a', rod: '#8a5a34',
  sky15a: '#5bc0f5', sky15b: '#c9efff', sky17a: '#ffb35a', sky17b: '#ffe08a', sky19a: '#5b4a9c', sky19b: '#f08a6a', sky21a: '#141a3c', sky21b: '#2c3466',
  sun: '#fff3a8', moon: '#fff6c8', glass: 'rgba(200,235,255,.35)', pane: '#e9f6ff',
  door: '#b87a4a', doorDk: '#8a5a34', doorFrame: '#fffaf0', hall: '#f6e7c8',
  chair: '#b5703c', chairDk: '#87502a', bedCol: '#e86a8a', lamp: '#fff3b0', lampGlow: '255,226,140',
  fanBody: '#f4f7fb', fanDk: '#c9d2df', fanBlade: '#5ab8f0', fanBladeDk: '#2f8fd0', grille: '#8a96aa', btn: '#e8453c', btnOn: '#39d98a', motorHot: '#ff7a2a',
  heat: '#ff7a3a', airHot: '#ff8a5a', airHotDk: '#d9532a',
  bamboo: '#e9c77a', bambooDk: '#b8934a', bambooLn: '#c9a45a', fanRim: '#b5432f',
  pig: '#ff9fc0', pigDk: '#e0709a', snow: '#e8f7ff', snowLn: '#7fb6d8',
  nenekBaju: '#8a4b2a', nenekBaju2: '#e2b04a', hairW: '#eeeae4', hairWSh: '#cfc9c0', glassesCol: '#3a2f2a', bag: '#c9a45a', bagDk: '#9a7a3a',
  kSky: '#8fd6ff', kSky2: '#e8f8ff', kHill: '#7fbf72', kHillDk: '#5a9e55', kRice: '#9bd35a', kRiceDk: '#6fae3a', kRoad: '#d9b98a', kRoadDk: '#b89566', kPalm: '#3f8f4a', kTrunk: '#9a6a3a',
};
// Tata letak kamar (terkunci). Lantai (garis dinding) y 1390, kaki tokoh y 1560 (s 600). Kamar x -100..1500.
const KL = { floor: 1390, feet: 1560, ceil: 110, x0: -100, x1: 1500, win: [250, 770], clock: [640, 320], clockR: 86, termo: [1010, 880], termoS: .82,
  bed: [1130, 1560], bedS: .62, chair: [70, 1560], chairS: .8, door: [1390, 1390], fan1: [470, 1560], fan2: [720, 1560], fanS: .78, plaque: [1130, 1180], lamp: [700, 110], s: 600 };

const jamSky = jam => { const k = (jam - 15) / 2; const A = [[KPP.sky15a, KPP.sky15b], [KPP.sky17a, KPP.sky17b], [KPP.sky19a, KPP.sky19b], [KPP.sky21a, KPP.sky21b]];
  const i = clamp(Math.floor(k), 0, 2), f = clamp(k - i, 0, 1); return [mixC(A[i][0], A[i + 1][0], f), mixC(A[i][1], A[i + 1][1], f)]; };
const malam = jam => clamp((jam - 18.2) / 1.8);

// ===== LATAR: kamar Nenek. o: { jam (15..21, pecahan boleh), shut 0..1 (jendela ditutup), heat 0..1, plaque 0..1 (papan KAMAR NENEK), door 0..1 (terbuka), noClock } =====
function kamarKipas(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1);
  const P = KPP, F = KL.floor, C = KL.ceil, jam = o.jam == null ? 15 : o.jam, night = malam(jam);
  ctx.fillStyle = '#3a2a2a'; ctx.fillRect(-3000, -3000, 8000, 8000);
  // dinding
  const g = ctx.createLinearGradient(0, C, 0, F); g.addColorStop(0, mixC(P.wall0, '#8a93b8', night * .45)); g.addColorStop(1, mixC(P.wall1, '#6f7aa0', night * .45));
  ctx.fillStyle = g; ctx.fillRect(KL.x0, C, KL.x1 - KL.x0, F - C);
  ctx.fillStyle = P.stripe; for (let x = KL.x0 + 40; x < KL.x1; x += 160) ctx.fillRect(x, C, 64, F - C);
  rrect(ctx, KL.x0, F - 42, KL.x1 - KL.x0, 42, 0); fillStroke(ctx, P.skirt, 6);
  // dinding atas (di atas plafon, terlihat saat kamera jauh) + plafon
  ctx.fillStyle = mixC('#efe3cc', '#8a8aa8', night * .4); ctx.fillRect(KL.x0 - 2000, -3000, KL.x1 - KL.x0 + 4000, 3000 + C - 70);
  rrect(ctx, KL.x0 - 40, C - 70, KL.x1 - KL.x0 + 80, 70, 0); fillStroke(ctx, P.ceil, 8);
  // jendela
  jendelaKipas(ctx, t, jam, o.shut || 0);
  // jam dinding
  if (!o.noClock) drawWallClock(ctx, KL.clock[0], KL.clock[1], KL.clockR, o.clockH == null ? (jam % 12) : o.clockH, o.clockFast || 0);
  // pintu (kanan) + lorong terang di baliknya
  pintuKipas(ctx, o.door == null ? 1 : o.door, night);
  // papan nama
  const pk = o.plaque || 0;
  if (pk > 0) { const [px, py] = KL.plaque; ctx.save(); ctx.translate(px, py - (1 - backOut(clamp(pk))) * 60); ctx.rotate(Math.sin(t * 2) * .02);
    line(ctx, -90, -60, 0, -110, 4); line(ctx, 90, -60, 0, -110, 4); circle(ctx, 0, -110, 8); fillStroke(ctx, '#8a8f99', 4);
    rrect(ctx, -150, -60, 300, 110, 18); fillStroke(ctx, '#fff3d6', 7); text(ctx, 'KAMAR', 0, -28, 34, '#b5432f', INK, 0); text(ctx, 'NENEK', 0, 16, 50, '#b5432f', INK, 0);
    for (const sx of [-118, 118]) { circle(ctx, sx, -5, 12); fillStroke(ctx, '#ff8fc2', 4); } ctx.restore(); }
  // lantai
  ctx.fillStyle = P.floor; ctx.fillRect(KL.x0 - 2000, F, KL.x1 - KL.x0 + 4000, 3000);
  ctx.strokeStyle = P.floorLn; ctx.lineWidth = 5;
  for (let y = F + 70; y < F + 1400; y += 90) { ctx.beginPath(); ctx.moveTo(KL.x0 - 2000, y); ctx.lineTo(KL.x1 + 2000, y); ctx.stroke(); }
  for (let r = 0; r < 15; r++) for (let x = KL.x0 - 2000 + (r % 2) * 210; x < KL.x1 + 2000; x += 420) { const y = F + r * 90; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 70 + (r ? 20 : 0)); ctx.stroke(); }
  line(ctx, KL.x0 - 2000, F, KL.x1 + 2000, F, 7);
  // lampu plafon
  const [lx, ly] = KL.lamp; line(ctx, lx, ly - 10, lx, ly + 60, 5);
  if (night > 0) { const rg = ctx.createRadialGradient(lx, ly + 100, 20, lx, ly + 100, 900); rg.addColorStop(0, `rgba(${P.lampGlow},${.35 * night})`); rg.addColorStop(1, `rgba(${P.lampGlow},0)`); ctx.fillStyle = rg; ctx.fillRect(lx - 1000, ly - 100, 2000, 1800); }
  ctx.beginPath(); ctx.moveTo(lx - 70, ly + 110); ctx.quadraticCurveTo(lx, ly + 30, lx + 70, ly + 110); ctx.closePath(); fillStroke(ctx, '#f4e2b0', 6);
  circle(ctx, lx, ly + 116, 22); fillStroke(ctx, night > .3 ? P.lamp : '#e6e2d6', 5);
  // kasur + kursi
  drawKasur(ctx, KL.bed[0], KL.bed[1], KL.bedS, P.bedCol);
  drawKursi(ctx, KL.chair[0], KL.chair[1], KL.chairS);
  // hawa panas (kamar tetap gerah)
  const heat = o.heat == null ? 1 : o.heat;
  if (heat > 0) {
    ctx.save(); ctx.globalAlpha = .13 * heat; ctx.fillStyle = '#ff7a2a'; ctx.fillRect(KL.x0, C, KL.x1 - KL.x0, F - C + 400); ctx.restore();
    ctx.save(); ctx.globalAlpha = .45 * heat; ctx.strokeStyle = 'rgba(255,140,60,.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const x0 = KL.x0 + 150 + i * 190, y0 = 1250 - ((t * 110 + i * 97) % 520); ctx.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y0 - k * 16, xx = x0 + Math.sin(k * .9 + t * 6 + i) * 12; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore();
  }
}
function jendelaKipas(ctx, t, jam, shut) {
  const P = KPP, [X, Y] = KL.win, ww = 290, wh = 350, [s0, s1] = jamSky(jam), night = malam(jam);
  ctx.save(); rrect(ctx, X - ww / 2, Y - wh / 2, ww, wh, 14); ctx.clip();
  const sg = ctx.createLinearGradient(0, Y - wh / 2, 0, Y + wh / 2); sg.addColorStop(0, s0); sg.addColorStop(1, s1); ctx.fillStyle = sg; ctx.fillRect(X - ww, Y - wh, ww * 2, wh * 2);
  // matahari turun (15 -> 19), bulan + bintang (malam)
  const sunK = clamp((jam - 15) / 4), sx = X + 50 - sunK * 40, sy = Y - 90 + sunK * 260;
  if (night < 1) { ctx.save(); ctx.globalAlpha = 1 - night; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .4; line(ctx, sx + Math.cos(a) * 62, sy + Math.sin(a) * 62, sx + Math.cos(a) * 86, sy + Math.sin(a) * 86, 8, 'rgba(255,240,150,.9)'); }
    circle(ctx, sx, sy, 50); fillStroke(ctx, mixC(P.sun, '#ff9a4a', sunK), 6); ctx.restore(); }
  if (night > 0) { ctx.save(); ctx.globalAlpha = night; circle(ctx, X - 60, Y - 90, 40); fillStroke(ctx, P.moon, 5); circle(ctx, X - 44, Y - 100, 34); ctx.fillStyle = s0; ctx.fill();
    for (const [a, b] of [[40, -120], [90, -40], [-90, 10], [60, 60], [-20, -150]]) { circle(ctx, X + a, Y + b, 4); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore(); }
  // atap tetangga
  ctx.fillStyle = mixC('#c9563f', '#3a2a40', night); path(ctx, [[X - ww, Y + 120], [X - 40, Y + 60], [X + 80, Y + 120], [X + ww, Y + 90], [X + ww, Y + wh], [X - ww, Y + wh]]); ctx.fill();
  // daun jendela kaca (menutup dari dua sisi)
  if (shut > 0) for (const sd of [-1, 1]) { const pw = ww / 2 * shut, x0 = sd < 0 ? X - ww / 2 : X + ww / 2 - pw;
    ctx.fillStyle = P.glass; ctx.fillRect(x0, Y - wh / 2, pw, wh); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + pw * .2, Y - wh / 2 + 20, pw * .12, wh - 40);
    rrect(ctx, x0, Y - wh / 2, pw, wh, 4); fillStroke(ctx, null, 8, P.frame); rrect(ctx, x0, Y - wh / 2, pw, wh, 4); fillStroke(ctx, null, 3); }
  ctx.restore();
  // daun jendela terbuka (di luar bingkai, mengecil saat ditutup)
  if (shut < 1) for (const sd of [-1, 1]) { const pw = 80 * (1 - shut), x0 = sd < 0 ? X - ww / 2 - pw : X + ww / 2;
    ctx.save(); ctx.fillStyle = P.pane; ctx.fillRect(x0, Y - wh / 2 + 6, pw, wh - 12); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(x0, Y - wh / 2 + 6, pw, wh - 12); ctx.restore(); }
  rrect(ctx, X - ww / 2, Y - wh / 2, ww, wh, 14); fillStroke(ctx, null, 12, P.frame); rrect(ctx, X - ww / 2, Y - wh / 2, ww, wh, 14); fillStroke(ctx, null, 5);
  if (shut > .98) { line(ctx, X, Y - wh / 2, X, Y + wh / 2, 9, P.frame); line(ctx, X, Y - wh / 2, X, Y + wh / 2, 3); rrect(ctx, X - 10, Y - 12, 20, 24, 5); fillStroke(ctx, '#e8c04a', 4); }
  rrect(ctx, X - ww / 2 - 22, Y + wh / 2 - 4, ww + 44, 24, 8); fillStroke(ctx, P.frame, 5);
  // gorden
  for (const sd of [-1, 1]) { const cx = X + sd * (ww / 2 + 70); ctx.beginPath(); ctx.moveTo(cx - 30, Y - wh / 2 - 30); ctx.lineTo(cx + 30, Y - wh / 2 - 30); ctx.quadraticCurveTo(cx + 20 + sd * 8, Y, cx + 36, Y + wh / 2 + 40); ctx.lineTo(cx - 36, Y + wh / 2 + 40); ctx.quadraticCurveTo(cx - 20 + sd * 8, Y, cx - 30, Y - wh / 2 - 30); fillStroke(ctx, P.curt, 6);
    line(ctx, cx, Y - wh / 2 - 20, cx + sd * 4, Y + wh / 2 + 30, 5, P.curtDk); }
  line(ctx, X - ww / 2 - 120, Y - wh / 2 - 34, X + ww / 2 + 120, Y - wh / 2 - 34, 9, P.rod);
}
function pintuKipas(ctx, open, night) {
  const P = KPP, [X, B] = KL.door, w = 200, h = 620, T = B - h;
  // lorong di balik pintu
  ctx.fillStyle = mixC(P.hall, '#c9a870', night * .4); ctx.fillRect(X - w / 2, T, w, h);
  ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(X - w / 2, T, 30, h);
  // daun pintu (terbuka ke dalam, ke kiri)
  const pw = w * (1 - .78 * open);
  ctx.save(); path(ctx, [[X - w / 2, T], [X - w / 2 + pw, T + 20 * open], [X - w / 2 + pw, B - 10 * open], [X - w / 2, B]]); fillStroke(ctx, P.door, 6);
  if (open < .7) { rrect(ctx, X - w / 2 + pw * .2, T + 60, pw * .6, 180, 8); fillStroke(ctx, null, 4, P.doorDk); rrect(ctx, X - w / 2 + pw * .2, T + 300, pw * .6, 220, 8); fillStroke(ctx, null, 4, P.doorDk); circle(ctx, X - w / 2 + pw - 24, T + 330, 10); fillStroke(ctx, '#e8c04a', 4); }
  ctx.restore();
  // kusen
  ctx.lineWidth = 16; ctx.strokeStyle = P.doorFrame; ctx.beginPath(); ctx.moveTo(X - w / 2 - 8, B); ctx.lineTo(X - w / 2 - 8, T - 8); ctx.lineTo(X + w / 2 + 8, T - 8); ctx.lineTo(X + w / 2 + 8, B); ctx.stroke();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(X - w / 2 - 16, T - 16, w + 32, h + 16); ctx.strokeRect(X - w / 2, T, w, h);
}
// Kursi kayu (sandaran kiri). (x,y) = tengah bawah.
function drawKursi(ctx, x, y, s = 1, o = {}) {
  const P = KPP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 150, 16); ctx.fillStyle = 'rgba(30,20,40,.2)'; ctx.fill();
  for (const lx of [-110, -70, 90, 120]) { rrect(ctx, lx - 11, -250, 22, 250, 6); fillStroke(ctx, lx < 0 ? P.chairDk : P.chair, 6); }
  rrect(ctx, -130, -300, 26, 330 - 30, 8); fillStroke(ctx, P.chairDk, 6);
  rrect(ctx, -136, -540, 34, 300, 10); fillStroke(ctx, P.chair, 6);
  for (const yy of [-500, -420, -340]) { rrect(ctx, -136, yy, 34, 18, 6); fillStroke(ctx, P.chairDk, 4); }
  rrect(ctx, -150, -280, 300, 44, 12); fillStroke(ctx, P.chair, 7);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-140, -272, 280, 8);
  if (o.wind > 0) { ctx.save(); ctx.globalAlpha = o.wind; for (let i = 0; i < 3; i++) line(ctx, 160 + i * 30, -380 + i * 50, 210 + i * 30, -380 + i * 50, 6, '#ffffff'); ctx.restore(); }
  ctx.restore();
}

// ===== KIPAS ANGIN BERDIRI (berwajah). (x,y) = tengah dasar.
// o: { t, spd 0..3 (0 mati; kecepatan putar), dir -1..1 (menghadap kiri/kanan; 0 = ke kamera), face, heat 0..1 (mesin panas), wind 0..1, btn (tombol menyala 0..3), press 0..1, rot (sudut baling-baling; default dari t) }
function kipasHead(x, y, s) { return [x, y - 640 * s]; }
function drawKipasB(ctx, x, y, s = 1, o = {}) {
  const P = KPP, t = o.t || 0, spd = o.spd || 0, dir = o.dir == null ? 1 : o.dir, sq = 1 - .42 * Math.abs(dir), hy = -640, R = 180;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // angin (di belakang kipas)
  const wind = o.wind == null ? clamp(spd / 2) : o.wind;
  if (wind > 0 && dir !== 0) { const n = 4, sp = .7 + .5 * spd;
    for (let i = 0; i < n; i++) { const p = ((t * sp + i / n) % 1) * 1.25; ctx.save(); ctx.globalAlpha = Math.min(1, .35 + wind * .6);
      drawWind(ctx, dir * 40, hy - 110 + i * 70, dir > 0 ? (i - 1.5) * .06 : Math.PI - (i - 1.5) * .06, 380 + 340 * wind, p, t + i, '#ffffff', 10 + 8 * wind); ctx.restore(); } }
  ellipse(ctx, 0, 6, 150, 18); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  // dasar + tiang
  ctx.beginPath(); ctx.ellipse(0, -14, 130, 32, 0, 0, TAU); fillStroke(ctx, P.fanDk, 7); ctx.beginPath(); ctx.ellipse(0, -24, 118, 26, 0, Math.PI, TAU); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill();
  rrect(ctx, -15, -470, 30, 450, 12); fillStroke(ctx, P.fanBody, 7);
  // kotak tombol di tiang
  rrect(ctx, -46, -380, 92, 120, 18); fillStroke(ctx, P.fanBody, 7);
  for (let i = 0; i < 3; i++) { const on = (o.btn || 0) === i + 1, pr = on ? (o.press || 0) : 0; rrect(ctx, -30, -366 + i * 36 + pr * 4, 60, 26 - pr * 4, 8); fillStroke(ctx, on ? P.btnOn : '#dfe5ee', 4); text(ctx, '' + (i + 1), 0, -352 + i * 36, 20, INK, INK, 0); }
  // leher + motor (di belakang kepala, berlawanan arah hadap)
  rrect(ctx, -26, -520, 52, 70, 18); fillStroke(ctx, P.fanBody, 7);
  const heat = o.heat || 0, mx = -dir * 70;
  ctx.save(); ctx.translate(mx, hy); rrect(ctx, -70 - 20 * Math.abs(dir), -62, 140 + 40 * Math.abs(dir), 124, 50); fillStroke(ctx, mixC(P.fanBody, P.motorHot, heat * .85), 7);
  if (heat > 0) { const rg = ctx.createRadialGradient(0, 0, 10, 0, 0, 160); rg.addColorStop(0, `rgba(255,120,40,${.55 * heat})`); rg.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = rg; ctx.fillRect(-200, -200, 400, 400); }
  for (let k = -2; k <= 2; k++) line(ctx, k * 18 - dir * 30, -40, k * 18 - dir * 30, 40, 4, 'rgba(34,28,34,.35)');
  ctx.restore();
  if (heat > 0) drawPanasK(ctx, mx, hy - 80, 170, t, heat);
  // kepala (kisi + baling-baling) dipipihkan sesuai arah hadap
  ctx.save(); ctx.translate(dir * 30, hy); ctx.scale(sq, 1);
  circle(ctx, 0, 0, R); ctx.fillStyle = 'rgba(210,235,255,.5)'; ctx.fill();
  const ang = o.rot == null ? t * (spd > 0 ? 9 + 7 * spd : 0) : o.rot;
  if (spd > 1.2) { circle(ctx, 0, 0, R * .92); ctx.fillStyle = 'rgba(90,184,240,.35)'; ctx.fill(); }
  ctx.save(); ctx.rotate(ang); ctx.globalAlpha = spd > 1.2 ? .55 : 1;
  for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); ctx.beginPath(); ctx.ellipse(0, -86, 50, 88, .35, 0, TAU); fillStroke(ctx, P.fanBlade, 6, P.fanBladeDk); }
  ctx.restore();
  ctx.strokeStyle = P.grille; ctx.lineWidth = 4; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 64, Math.sin(a) * 64); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); ctx.stroke(); }
  circle(ctx, 0, 0, R * .66); ctx.stroke();
  circle(ctx, 0, 0, R); fillStroke(ctx, null, 9);
  circle(ctx, 0, 0, 64); fillStroke(ctx, P.fanBody, 6);
  ctx.restore();
  if (o.face) propFace(ctx, dir * 30, hy + 4, 104 * (sq * .5 + .5), o.face, { t });
  // getar saat ngebut
  if (spd > 2.5) for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) line(ctx, sd * (R + 30 + k * 24), hy - 30 + k * 40, sd * (R + 50 + k * 24), hy - 42 + k * 40, 6);
  ctx.restore();
}
// gelombang panas naik (koordinat lokal)
function drawPanasK(ctx, x, y, h, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = KPP.heat; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let k = -1; k <= 1; k++) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const q = i / 12, yy = y - q * h, xx = x + k * 46 + Math.sin(q * 9 - t * 7 + k) * 14; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}

// ===== KIPAS TANGAN (anyaman bambu). (x,y) = ujung pegangan (tangan). rot = 0 tegak ke atas. o: { sw (kibasan, sudah dihitung di luar) }
function drawKipasTangan(ctx, x, y, s = 1, rot = 0) {
  const P = KPP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -9, -150, 18, 170, 8); fillStroke(ctx, P.bambooDk, 5);
  const leaf = () => { ctx.beginPath(); ctx.moveTo(-20, -130); ctx.quadraticCurveTo(-120, -150, -112, -260); ctx.quadraticCurveTo(-100, -340, 0, -340); ctx.quadraticCurveTo(100, -340, 112, -260); ctx.quadraticCurveTo(120, -150, 20, -130); ctx.closePath(); };
  leaf(); ctx.fillStyle = P.bamboo; ctx.fill();
  ctx.save(); leaf(); ctx.clip(); ctx.strokeStyle = P.bambooLn; ctx.lineWidth = 7;
  for (let k = -400; k < 400; k += 26) { ctx.beginPath(); ctx.moveTo(k, -360); ctx.lineTo(k + 260, -100); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k + 260, -360); ctx.lineTo(k, -100); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ellipse(ctx, -40, -290, 50, 22, -.4); ctx.fill(); ctx.restore();
  leaf(); ctx.lineWidth = 16; ctx.strokeStyle = P.fanRim; ctx.stroke(); leaf(); fillStroke(ctx, null, 5);
  ctx.restore();
}

// ===== tokoh baru: Nenek (rambut putih bersanggul + kacamata, kebaya cokelat) =====
function hatNenek(ctx, hx, hy, hr, lw) {
  circle(ctx, hx - hr * .6, hy - hr * .92, hr * .42); fillStroke(ctx, KPP.hairW, lw);
  ctx.beginPath(); ctx.arc(hx - hr * .6, hy - hr * .92, hr * .25, .5, 2.6); ctx.lineWidth = lw * .7; ctx.strokeStyle = KPP.hairWSh; ctx.stroke();
  ctx.beginPath(); ctx.arc(hx, hy, hr + .006, Math.PI + .2, -.2); ctx.quadraticCurveTo(hx + hr * .2, hy - hr * .55, hx - hr * .1, hy - hr * .5); ctx.quadraticCurveTo(hx - hr * .55, hy - hr * .45, hx - hr * .98, hy - hr * .2); ctx.closePath(); fillStroke(ctx, KPP.hairW, lw);
  ctx.beginPath(); ctx.moveTo(hx - hr * .6, hy - hr * .7); ctx.quadraticCurveTo(hx - hr * .2, hy - hr * .85, hx + hr * .4, hy - hr * .78); ctx.lineWidth = lw * .6; ctx.strokeStyle = KPP.hairWSh; ctx.stroke();
  // kacamata
  ctx.lineWidth = lw * .7; ctx.strokeStyle = KPP.glassesCol;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(hx + sd * .072, hy + .002, .056, 0, TAU); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(hx - .018, hy - .005); ctx.quadraticCurveTo(hx, hy - .02, hx + .018, hy - .005); ctx.stroke();
}
const NENEK = { cols: [KPP.nenekBaju, KPP.nenekBaju2], hat: hatNenek, belt: false, blush: true };
// Tas anyaman (dibawa Nenek). (x,y) = pegangan.
function drawTasNenek(ctx, x, y, s = 1) {
  const P = KPP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 40, 50, Math.PI, TAU); ctx.lineWidth = 10; ctx.strokeStyle = P.bagDk; ctx.stroke();
  rrect(ctx, -80, 40, 160, 120, 20); fillStroke(ctx, P.bag, 6);
  ctx.save(); rrect(ctx, -80, 40, 160, 120, 20); ctx.clip(); ctx.strokeStyle = P.bagDk; ctx.lineWidth = 4; for (let k = -200; k < 200; k += 22) { ctx.beginPath(); ctx.moveTo(k, 30); ctx.lineTo(k + 140, 170); ctx.stroke(); } ctx.restore();
  rrect(ctx, -80, 40, 160, 120, 20); fillStroke(ctx, null, 6);
  ctx.restore();
}

// ===== CELENGAN babi (gelembung pikiran Rani). (x,y) = tengah. o: { t, label, k (kepingan salju masuk 0..1) }
function drawCelengan(ctx, x, y, s = 1, o = {}) {
  const P = KPP, t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const lx of [-70, -30, 40, 80]) { rrect(ctx, lx - 16, 60, 32, 50, 10); fillStroke(ctx, P.pigDk, 5); }
  ellipse(ctx, 0, 0, 150, 105); fillStroke(ctx, P.pig, 7);
  ellipse(ctx, 150, 10, 34, 40); fillStroke(ctx, P.pigDk, 6); circle(ctx, 144, 2, 6); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 158, 18, 6); ctx.fill();
  path(ctx, [[60, -90], [90, -140], [110, -80]]); fillStroke(ctx, P.pigDk, 5);
  circle(ctx, 100, -25, 9); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.bezierCurveTo(-190, -20, -170, -60, -200, -50); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, -40, -108, 80, 14, 6); fillStroke(ctx, '#7a3a5a', 4);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, -50, -50, 60, 22, -.3); ctx.fill();
  if (o.label) text(ctx, o.label, -10, 30, 44, '#2f8de0', INK, 7);
  const k = o.k || 0; if (k > 0) for (let i = 0; i < 4; i++) { const q = (k * 2 + i / 4) % 1; drawSalju(ctx, Math.sin(i * 2.1) * 20, -300 + q * 200, 22, t + i, 1 - q); }
  ctx.restore();
}
function drawSalju(ctx, x, y, r, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t);
  for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); line(ctx, 0, 0, 0, -r, r * .32, KPP.snowLn); line(ctx, 0, -r * .55, r * .3, -r * .8, r * .2, KPP.snowLn); }
  for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); line(ctx, 0, 0, 0, -r, r * .16, KPP.snow); }
  ctx.restore();
}

// ===== bola panas berwajah (dunia mikro: panas badan yang dibawa uap). o: { t, face, a }
function drawBolaPanas(ctx, x, y, r, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const t = o.t || 0; ctx.translate(x, y);
  for (let i = 0; i < 8; i++) { const ang = i / 8 * TAU + t * 2; ctx.beginPath(); ctx.moveTo(Math.cos(ang) * r * .9, Math.sin(ang) * r * .9); ctx.lineTo(Math.cos(ang + .2) * r * 1.35, Math.sin(ang + .2) * r * 1.35); ctx.lineTo(Math.cos(ang + .4) * r * .9, Math.sin(ang + .4) * r * .9); ctx.closePath(); fillStroke(ctx, '#ffb02e', r * .06); }
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ff5a2a', r * .1); ellipse(ctx, -r * .3, -r * .35, r * .3, r * .15, -.5); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
  ctx.restore();
  if (o.face) propFace(ctx, x, y + r * .05, r * 1.05, o.face, { t, alpha: a });
}
// partikel udara panas (kamar kosong): bulat jingga yang terus ditiup angin ke kiri di dalam kotak [x0,x1]x[y0,y1]; warnanya TETAP (udara tidak jadi dingin)
const UDARA = (() => { const r = rng(9), a = []; for (let i = 0; i < 30; i++) a.push({ u: r(), v: r(), ph: r() * TAU, r: 14 + r() * 10 }); return a; })();
function udaraPanas(ctx, t, box, sp = 1, a = 1) {
  if (a <= 0) return; const [x0, y0, x1, y1] = box, w = x1 - x0; ctx.save(); ctx.globalAlpha *= a;
  UDARA.forEach(q => { const x = x1 - (((q.u * w + t * 240 * sp) % w) + w) % w, y = y0 + q.v * (y1 - y0) + Math.sin(t * 3 + q.ph) * 22;
    circle(ctx, x, y, q.r); fillStroke(ctx, KPP.airHot, 4, KPP.airHotDk); circle(ctx, x - q.r * .3, y - q.r * .3, q.r * .3); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); });
  ctx.restore();
}

// ===== LATAR: jalan kampung (datar). (dunia) jalan di y KG.road =====
const KG = { road: 1560 };
function kampungBG(ctx, t, cam) {
  applyCam(ctx, cam, 1); const P = KPP;
  const g = ctx.createLinearGradient(0, -600, 0, 1100); g.addColorStop(0, P.kSky); g.addColorStop(1, P.kSky2); ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 9000, 4200);
  // matahari terik
  const sx = 900, sy = 300; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .3; line(ctx, sx + Math.cos(a) * 110, sy + Math.sin(a) * 110, sx + Math.cos(a) * 160, sy + Math.sin(a) * 160, 12, 'rgba(255,220,90,.9)'); }
  circle(ctx, sx, sy, 90); fillStroke(ctx, '#ffe066', 7);
  // bukit
  ctx.fillStyle = P.kHill; ctx.beginPath(); ctx.moveTo(-3000, 1150); for (let x = -3000; x <= 6000; x += 100) ctx.lineTo(x, 1000 - 120 * Math.sin(x * .002) - 60 * Math.sin(x * .0053 + 1)); ctx.lineTo(6000, 1500); ctx.lineTo(-3000, 1500); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = P.kHillDk; ctx.stroke();
  // sawah berpetak
  ctx.fillStyle = P.kRice; ctx.fillRect(-3000, 1120, 9000, 400);
  ctx.strokeStyle = P.kRiceDk; ctx.lineWidth = 5; for (let y = 1150; y < 1480; y += 50) { ctx.beginPath(); ctx.moveTo(-3000, y); ctx.lineTo(6000, y); ctx.stroke(); }
  for (let x = -3000; x < 6000; x += 300) { ctx.beginPath(); ctx.moveTo(x, 1120); ctx.lineTo(x - 60, 1480); ctx.stroke(); }
  // pohon kelapa
  for (const px of [-700, 150, 1300, 2300, 3200]) { ctx.save(); ctx.translate(px, 1160);
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(20, -200, 10, -420); ctx.lineTo(30, -420); ctx.quadraticCurveTo(40, -200, 12, 0); ctx.closePath(); fillStroke(ctx, P.kTrunk, 5);
    for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .55 + Math.sin(t * 1.5 + i) * .04; ctx.beginPath(); ctx.moveTo(20, -420); ctx.quadraticCurveTo(20 + Math.cos(a) * 120, -420 + Math.sin(a) * 120 - 40, 20 + Math.cos(a) * 200, -420 + Math.sin(a) * 200 + 40); ctx.lineWidth = 22; ctx.strokeStyle = P.kPalm; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.restore(); }
  // jalan tanah
  ctx.fillStyle = P.kRoad; ctx.fillRect(-3000, 1480, 9000, 1200); line(ctx, -3000, 1480, 6000, 1480, 6, P.kRoadDk);
  ctx.fillStyle = P.kRoadDk; const R = rng(4); for (let i = 0; i < 60; i++) { ellipse(ctx, -2000 + R() * 6000, 1520 + R() * 300, 14 + R() * 10, 6); ctx.fill(); }
  // hawa panas
  ctx.save(); ctx.globalAlpha = .35; ctx.strokeStyle = 'rgba(255,140,60,.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const x0 = -900 + i * 230, y0 = 1460 - ((t * 120 + i * 97) % 400); ctx.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y0 - k * 16, xx = x0 + Math.sin(k * .9 + t * 6 + i) * 12; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}

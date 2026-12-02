// ---------- Aset episode "AC 16 derajat" (2-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet ACP terkunci, tata letak AL terkunci. Latar datar satu skala (depth 1).
// Set utama: rumah potongan (dua kamar bersebelahan, Budi kiri, Rani kanan) = rumahAC(). Set luar: tembok belakang + unit outdoor + meteran = luarAC().
// Split screen: AC_DX (geser layar) dipakai camAC/toScreenAC supaya satu fungsi latar bisa digambar di panel kiri/kanan.
const ACP = {
  wallB0: '#e2f4d8', wallB1: '#c4e5b4', wallR0: '#ffe8d4', wallR1: '#fbcfa8', stripe: 'rgba(255,255,255,.22)',
  ceil: '#fff6e6', roof: '#c9563f', roofDk: '#9c3b2a', part: '#efe6d8', partDk: '#cdbfa9',
  floor: '#c98f5b', floorLn: 'rgba(90,50,20,.25)', skirt: '#fff6e6', ground: '#9bc76a', groundDk: '#78a64e',
  skyHot0: '#ffd77a', skyHot1: '#ff9e5a', sun: '#fff3a8', frame: '#fffaf0', curtB: '#7fc8a0', curtBDk: '#5aa57c', curtR: '#ef8aa8', curtRDk: '#c9607f',
  acBody: '#f8fbff', acShade: '#d6e0ec', acLouver: '#c3cfde', lcd: '#14222f', lcdTxt: '#7ff3ff', ledOn: '#39d98a', ledHot: '#ff5a3a',
  wind: '#bfe9ff', frost: '#eef9ff', ice: '#bfe6ff',
  outBody: '#eef1f5', outDk: '#c4cbd6', grille: '#7c8698', blade: '#a9b3c3',
  meter: '#d9dde4', meterDk: '#aab1bd', meterLcd: '#b9e98a', meterLcdDk: '#86bf5f', led: '#ff3b30',
  tBack: '#f3f7fb', tRed: '#e8453c', tScale: '#3a4a66',
  blanket: '#4a8cff', blanketDk: '#2f63c9', blanketSt: '#ffd23a',
  remote: '#f2f4f8', remoteDk: '#c9cfdb', btn: '#e8453c', btnB: '#3a7bd5',
  bedB: '#3fa35b', bedR: '#f28c38', wood: '#a87444', woodDk: '#8a5a34', sheet: '#ffffff',
  road: '#5a5f6e', roadLn: '#fff3c4', grass: '#86c96f', sky0: '#7cc8f5', sky1: '#d9f2fb', city: '#a9c3dd', cityDk: '#8aa8c6',
  motor: '#e8453c', motorDk: '#b02e27', tire: '#2b2b33', jaket: '#3f8f4f', helm: '#2f9b5a',
  board: '#173d4a', boardLn: 'rgba(255,255,255,.07)',
  brick: '#f1e3cc', brickLn: 'rgba(150,110,70,.22)',
};
// Tata letak (terkunci). Kamar Budi x 0..1080, dinding sekat 1080..1160, kamar Rani 1160..2240. Lantai y 1390, kaki tokoh y 1560 (s 600).
// Benda di dalam kamar memakai x LOKAL kamar (tambah AL.B / AL.R).
const AL = { floor: 1390, feet: 1560, ceil: 150, B: 0, R: 1160, wall: [1080, 1160], ac: [540, 330], acS: .9, termo: [760, 900], win: [215, 720], poster: [520, 730],
  bed: [800, 1560], bedS: .62, person: 400, s: 600 };
// Set luar (tembok belakang rumah): unit outdoor Budi & Rani + meteran prabayar.
const LU = { ground: 1450, unitB: [300, 1300], unitR: [820, 1300], unitS: .9, meter: [560, 700], pipeY: 880 };

let AC_DX = 0;   // geser layar (split screen): -270 panel kiri, +270 panel kanan, 0 penuh
function camAC(ctx, cam) { ctx.setTransform(1, 0, 0, 1, AC_DX, 0); ctx.translate(W / 2, H / 2); ctx.rotate(cam.r || 0); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y); }
function toScreenAC(cam, wx, wy) { const p = toScreen(cam, wx, wy); return [p[0] + AC_DX, p[1]]; }

// ===== LATAR: rumah potongan dua kamar =====
// o: { heat 0..1 (hawa panas), coldB/coldR 0..1 (dingin kebiruan per kamar), dusk 0..1, ext (gambar sisi luar rumah) }
function rumahAC(ctx, t, cam, o = {}) {
  camAC(ctx, cam);
  const F = AL.floor, C = AL.ceil, P = ACP;
  // langit siang panas di luar rumah
  const g = ctx.createLinearGradient(0, -1600, 0, F); g.addColorStop(0, mixC(P.skyHot0, '#c98bb0', o.dusk || 0)); g.addColorStop(1, mixC(P.skyHot1, '#ff7a5a', o.dusk || 0));
  ctx.fillStyle = g; ctx.fillRect(-3000, -3000, 8300, 3000 + F + 60);
  // atap (potongan) di atas plafon
  path(ctx, [[-160, C - 20], [1120, -560], [2400, C - 20]]); fillStroke(ctx, P.roof, 10);
  ctx.save(); path(ctx, [[-160, C - 20], [1120, -560], [2400, C - 20]]); ctx.clip();
  ctx.strokeStyle = P.roofDk; ctx.lineWidth = 6; for (let y = -540; y < C; y += 60) { ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(2500, y); ctx.stroke(); }
  ctx.restore();
  // dua kamar
  kamarAC(ctx, t, AL.B, 'B', o); kamarAC(ctx, t, AL.R, 'R', o);
  // sekat + dinding luar + plafon
  const [w0, w1] = AL.wall;
  rrect(ctx, w0, C - 30, w1 - w0, F - C + 30, 0); fillStroke(ctx, P.part, 8);
  ctx.fillStyle = P.partDk; for (let y = C + 40; y < F; y += 70) ctx.fillRect(w0 + 8, y, w1 - w0 - 16, 6);
  for (const x0 of [-70, 2240]) { rrect(ctx, x0, C - 30, 70, F - C + 30, 0); fillStroke(ctx, P.part, 8); }
  rrect(ctx, -70, C - 34, 2380, 40, 0); fillStroke(ctx, P.ceil, 8);
  // lantai papan (satu lantai untuk dua kamar) + tanah di luar
  ctx.fillStyle = P.ground; ctx.fillRect(-3000, F, 8300, 3000); ctx.fillStyle = P.groundDk; ctx.fillRect(-3000, F, 8300, 14);
  ctx.fillStyle = P.floor; ctx.fillRect(-70, F, 2380, 3000);
  ctx.strokeStyle = P.floorLn; ctx.lineWidth = 5;
  for (let y = F + 70; y < F + 1400; y += 90) { ctx.beginPath(); ctx.moveTo(-70, y); ctx.lineTo(2310, y); ctx.stroke(); }
  for (let r = 0; r < 15; r++) for (let x = -70 + (r % 2) * 210; x < 2310; x += 420) { const y = F + r * 90; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 70 + (r ? 20 : 0)); ctx.stroke(); }
  line(ctx, -70, F, 2310, F, 7);
}
function kamarAC(ctx, t, ox, who, o) {
  const F = AL.floor, C = AL.ceil, P = ACP, isB = who === 'B';
  const g = ctx.createLinearGradient(0, C, 0, F); g.addColorStop(0, isB ? P.wallB0 : P.wallR0); g.addColorStop(1, isB ? P.wallB1 : P.wallR1);
  ctx.fillStyle = g; ctx.fillRect(ox, C, 1080, F - C);
  ctx.fillStyle = P.stripe; for (let x = ox + 40; x < ox + 1080; x += 150) ctx.fillRect(x, C, 60, F - C);
  rrect(ctx, ox, F - 42, 1080, 42, 0); fillStroke(ctx, P.skirt, 6);
  // jendela (siang terik)
  const [wx, wy] = AL.win, X = ox + wx, ww = 250, wh = 330;
  ctx.save(); rrect(ctx, X - ww / 2, wy - wh / 2, ww, wh, 14); ctx.clip();
  const sg = ctx.createLinearGradient(0, wy - wh / 2, 0, wy + wh / 2); sg.addColorStop(0, mixC(P.skyHot0, '#d79ac0', o.dusk || 0)); sg.addColorStop(1, mixC(P.skyHot1, '#ff8a60', o.dusk || 0)); ctx.fillStyle = sg; ctx.fillRect(X - ww, wy - wh, ww * 2, wh * 2);
  const sx = X + 40, sy = wy - 60 + (o.dusk || 0) * 120;
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .4; line(ctx, sx + Math.cos(a) * 70, sy + Math.sin(a) * 70, sx + Math.cos(a) * 95, sy + Math.sin(a) * 95, 9, 'rgba(255,240,150,.9)'); }
  circle(ctx, sx, sy, 56); fillStroke(ctx, P.sun, 6);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(X - ww / 2, wy + 60, ww, 8);
  ctx.restore();
  rrect(ctx, X - ww / 2, wy - wh / 2, ww, wh, 14); fillStroke(ctx, null, 12, P.frame); rrect(ctx, X - ww / 2, wy - wh / 2, ww, wh, 14); fillStroke(ctx, null, 5);
  line(ctx, X, wy - wh / 2, X, wy + wh / 2, 10, P.frame); line(ctx, X, wy - wh / 2, X, wy + wh / 2, 3);
  rrect(ctx, X - ww / 2 - 20, wy + wh / 2 - 4, ww + 40, 24, 8); fillStroke(ctx, P.frame, 5);
  // embun beku di sudut kaca (dingin)
  const cold = isB ? (o.coldB || 0) : (o.coldR || 0);
  if (cold > 0) { ctx.save(); ctx.globalAlpha = cold; for (const [cx, cy] of [[X - ww / 2, wy - wh / 2], [X + ww / 2, wy - wh / 2], [X - ww / 2, wy + wh / 2], [X + ww / 2, wy + wh / 2]]) { circle(ctx, cx, cy, 70); ctx.fillStyle = 'rgba(240,250,255,.85)'; ctx.fill(); } ctx.restore(); }
  // gorden
  const cc = isB ? P.curtB : P.curtR, cd = isB ? P.curtBDk : P.curtRDk;
  for (const sd of [-1, 1]) { const cx = X + sd * (ww / 2 + 22); ctx.beginPath(); ctx.moveTo(cx - 30, wy - wh / 2 - 30); ctx.lineTo(cx + 30, wy - wh / 2 - 30); ctx.quadraticCurveTo(cx + 20 + sd * 8, wy, cx + 36, wy + wh / 2 + 40); ctx.lineTo(cx - 36, wy + wh / 2 + 40); ctx.quadraticCurveTo(cx - 20 + sd * 8, wy, cx - 30, wy - wh / 2 - 30); fillStroke(ctx, cc, 6);
    line(ctx, cx, wy - wh / 2 - 20, cx + sd * 4, wy + wh / 2 + 30, 5, cd); }
  line(ctx, X - ww / 2 - 70, wy - wh / 2 - 34, X + ww / 2 + 70, wy - wh / 2 - 34, 9, P.woodDk);
  // poster (identitas kamar)
  const [px, py] = AL.poster, PX = ox + px;
  ctx.save(); ctx.translate(PX, py); ctx.rotate(isB ? -.04 : .03);
  rrect(ctx, -70, -95, 140, 190, 8); fillStroke(ctx, isB ? '#2f63c9' : '#fff3d6', 6);
  if (isB) { circle(ctx, 0, -10, 42); fillStroke(ctx, '#fff', 5); path(ctx, [[0, -26], [15, -15], [9, 3], [-9, 3], [-15, -15]]); fillStroke(ctx, INK, 0); text(ctx, 'GOL!', 0, 60, 30, '#ffd23a', INK, 6); }
  else { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ellipse(ctx, Math.cos(a) * 24, -20 + Math.sin(a) * 24, 20, 13, a); fillStroke(ctx, '#ff8fc2', 4); } circle(ctx, 0, -20, 14); fillStroke(ctx, '#ffd23a', 4); line(ctx, 0, 0, 0, 70, 6, '#3fa35b'); ellipse(ctx, 18, 40, 18, 8, -.5); fillStroke(ctx, '#3fa35b', 4); }
  ctx.restore();
  // kasur
  drawKasur(ctx, ox + AL.bed[0], AL.bed[1], AL.bedS, isB ? P.bedB : P.bedR);
  // hawa panas / dingin
  const heat = o.heat || 0;
  if (heat > 0) {
    ctx.save(); ctx.globalAlpha = .16 * heat; ctx.fillStyle = '#ff7a2a'; ctx.fillRect(ox, C, 1080, F - C); ctx.restore();
    ctx.save(); ctx.globalAlpha = .5 * heat; ctx.strokeStyle = 'rgba(255,140,60,.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const x0 = ox + 120 + i * 170, y0 = 1150 - ((t * 120 + i * 97) % 500); ctx.beginPath(); for (let k = 0; k <= 10; k++) { const yy = y0 - k * 16; const xx = x0 + Math.sin(k * .9 + t * 6 + i) * 12; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore();
  }
  if (cold > 0) { ctx.save(); ctx.globalAlpha = .2 * cold; ctx.fillStyle = '#6fb8ff'; ctx.fillRect(ox, C, 1080, F - C); ctx.restore(); }
}
// Kasur sederhana (kepala di kiri). (x,y) = tengah bawah.
function drawKasur(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 330, 22); ctx.fillStyle = 'rgba(20,20,50,.22)'; ctx.fill();
  rrect(ctx, -320, -260, 44, 260, 12); fillStroke(ctx, ACP.woodDk, 8); rrect(ctx, 276, -170, 44, 170, 12); fillStroke(ctx, ACP.woodDk, 8);
  rrect(ctx, -300, -140, 600, 110, 24); fillStroke(ctx, ACP.wood, 8);
  rrect(ctx, -290, -205, 590, 95, 30); fillStroke(ctx, ACP.sheet, 8);
  rrect(ctx, -270, -238, 170, 72, 30); fillStroke(ctx, '#eef2fc', 8);
  ctx.beginPath(); ctx.moveTo(-60, -205); ctx.quadraticCurveTo(100, -232, 296, -196); ctx.lineTo(296, -96); ctx.lineTo(-60, -96); ctx.closePath(); fillStroke(ctx, col, 8);
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 80, -200); ctx.lineTo(-20 + i * 80, -98); ctx.stroke(); }
  ctx.restore();
}

// ===== AC INDOOR (berwajah). (x,y) = tengah badan.
// o: { t, set (angka di layar, null = mati), mode 'off'|'kalem'|'ngebut', face, frost 0..1 (es), wind 0..1, shake 0..1 }
function drawACIndoor(ctx, x, y, s = 1, o = {}) {
  const P = ACP, t = o.t || 0, mode = o.mode || 'off', sh = o.shake || 0;
  ctx.save(); ctx.translate(x + Math.sin(t * 61) * 4 * sh, y + Math.cos(t * 53) * 3 * sh); ctx.scale(s, s);
  // angin keluar dari kisi bawah (di belakang badan)
  const wind = o.wind == null ? (mode === 'ngebut' ? 1 : mode === 'kalem' ? .35 : 0) : o.wind;
  if (wind > 0) {
    const n = wind > .6 ? 5 : 3, sp = .55 + 1.1 * wind;
    for (let i = 0; i < n; i++) { const p = ((t * sp + i / n) % 1) * 1.25, ang = Math.PI / 2 + (i - (n - 1) / 2) * .34;
      ctx.save(); ctx.globalAlpha = Math.min(1, .45 + wind * .55); drawWind(ctx, -150 + i * 300 / Math.max(1, n - 1), 96, ang, 260 + 300 * wind, p, t + i, P.wind, 10 + 8 * wind); ctx.restore(); }
  }
  // badan
  rrect(ctx, -280, -92, 560, 184, 44); fillStroke(ctx, P.acBody, 9);
  ctx.save(); rrect(ctx, -280, -92, 560, 184, 44); ctx.clip(); ctx.fillStyle = P.acShade; ctx.fillRect(-300, 40, 600, 80); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-250, -80, 500, 14); ctx.restore();
  line(ctx, -262, 40, 262, 40, 5, 'rgba(34,28,34,.45)');
  // kisi (flap) bawah: makin terbuka saat ngebut, mengepak
  const flap = mode === 'off' ? 0 : .35 + .35 * wind + (mode === 'ngebut' ? .08 * Math.sin(t * 30) : 0);
  ctx.save(); ctx.translate(0, 80); ctx.beginPath(); ctx.moveTo(-230, 0); ctx.lineTo(230, 0); ctx.lineTo(220, 22 + 40 * flap); ctx.lineTo(-220, 22 + 40 * flap); ctx.closePath(); fillStroke(ctx, P.acLouver, 7); ctx.restore();
  // layar angka
  rrect(ctx, 112, -60, 132, 70, 14); fillStroke(ctx, P.lcd, 6);
  if (o.set != null) text(ctx, o.set + '°', 178, -24, 50, o.lcdCol || P.lcdTxt, INK, 0);
  circle(ctx, 225, 22, 9); fillStroke(ctx, mode === 'off' ? '#55606e' : mode === 'ngebut' ? P.ledHot : P.ledOn, 4);
  // es menggantung + bunga es
  const fr = o.frost || 0;
  if (fr > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, fr * 1.5);
    rrect(ctx, -282, -100, 564, 34, 20); ctx.fillStyle = P.frost; ctx.fill();
    for (let i = 0; i < 9; i++) { const ix = -230 + i * 58, L = (22 + ((i * 37) % 30)) * fr; ctx.beginPath(); ctx.moveTo(ix - 12, 96); ctx.lineTo(ix + 12, 96); ctx.lineTo(ix, 96 + L); ctx.closePath(); fillStroke(ctx, P.ice, 4); }
    ctx.restore();
  }
  if (o.face) propFace(ctx, -70, -6, 150, o.face, { t });
  if (sh > .3) { for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) line(ctx, sd * (300 + k * 26), -40 + k * 40, sd * (322 + k * 26), -52 + k * 40, 6); }
  ctx.restore();
}

// ===== REMOTE AC. (x,y) = tengah. o: { set, press 0..1 (tombol turun ditekan), rot, beam 0..1 (sinar IR), lcdBlink }
function drawRemoteAC(ctx, x, y, s = 1, o = {}) {
  const P = ACP;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if ((o.beam || 0) > 0) { ctx.save(); ctx.globalAlpha = o.beam; for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.arc(0, -132, 26 * i, -Math.PI * .8, -Math.PI * .2); ctx.lineWidth = 7; ctx.strokeStyle = '#ff6a6a'; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }
  rrect(ctx, -50, -128, 100, 256, 32); fillStroke(ctx, P.remote, 8);
  ctx.save(); rrect(ctx, -50, -128, 100, 256, 32); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.1)'; ctx.fillRect(18, -130, 40, 260); ctx.restore();
  ellipse(ctx, 0, -126, 16, 8); fillStroke(ctx, '#3a2f3a', 4);
  rrect(ctx, -36, -104, 72, 58, 9); fillStroke(ctx, '#bfe7c9', 5);
  if (o.set != null) text(ctx, o.set + '°', 0, -74, 34, INK, INK, 0);
  circle(ctx, 0, -14, 16); fillStroke(ctx, P.btn, 5);
  const pr = o.press || 0;
  for (const [by, up] of [[34, 1], [82, 0]]) {
    const k = up ? 0 : pr; ctx.save(); ctx.translate(0, by); ctx.scale(1 - .12 * k, 1 - .12 * k);
    rrect(ctx, -26, -18, 52, 36, 14); fillStroke(ctx, k > .3 ? '#2a5ea8' : P.btnB, 5);
    path(ctx, up ? [[-10, 6], [10, 6], [0, -8]] : [[-10, -6], [10, -6], [0, 8]]); fillStroke(ctx, '#fff', 0); ctx.restore();
  }
  ctx.restore();
}

// ===== TERMOMETER RUANG (dinding). (x,y) = tengah. o: { v (°C), t, shake 0..1 (diketok), badge (true), knock }
const termoY = v => lerp(150, -170, (clamp(v, 14, 38) - 16) / 20);
function drawTermoRuang(ctx, x, y, s = 1, o = {}) {
  const P = ACP, v = o.v == null ? 33 : o.v, t = o.t || 0;
  ctx.save(); ctx.translate(x, y - 250 * s); ctx.rotate(Math.sin(t * 38) * .07 * (o.shake || 0)); ctx.translate(0, 250 * s); ctx.scale(s, s);
  circle(ctx, 0, -250, 9); fillStroke(ctx, '#8a8f99', 4); line(ctx, 0, -250, -40, -226, 4); line(ctx, 0, -250, 40, -226, 4);
  rrect(ctx, -62, -228, 124, 456, 40); fillStroke(ctx, P.tBack, 8);
  for (let d = 16; d <= 36; d += 1) { const yy = termoY(d), big = d % 5 === 0; line(ctx, 18, yy, big ? 40 : 30, yy, big ? 5 : 3, P.tScale); if (big) text(ctx, '' + d, -38, yy, 24, P.tScale, INK, 0); }
  rrect(ctx, -14, -194, 28, 350, 14); fillStroke(ctx, '#ffffff', 5);
  const top = termoY(v); rrect(ctx, -8, top, 16, 168 - top, 8); ctx.fillStyle = P.tRed; ctx.fill();
  circle(ctx, 0, 182, 30); fillStroke(ctx, P.tRed, 6);
  circle(ctx, -9, 172, 8); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
  if (o.badge !== false) {
    const col = v >= 30 ? '#e8453c' : v >= 26 ? '#f28c38' : v > 22 ? '#2cb35e' : '#2f8de0';
    rrect(ctx, -86, -330, 172, 86, 26); fillStroke(ctx, '#ffffff', 7);
    text(ctx, Math.round(v) + '°', 0, -286, 64, col, INK, 0);
  }
  ctx.restore();
}

// ===== UNIT OUTDOOR (kompresor, berwajah). (x,y) = tengah. o: { t, run 0..1 (laju kipas), face, label, zzz }
function drawUnitLuar(ctx, x, y, s = 1, o = {}) {
  const P = ACP, t = o.t || 0, run = o.run || 0;
  ctx.save(); ctx.translate(x + Math.sin(t * 70) * 5 * run * run, y + Math.cos(t * 63) * 3 * run * run); ctx.scale(s, s);
  // braket
  for (const sd of [-1, 1]) { rrect(ctx, sd * 150 - 14, 150, 28, 110, 6); fillStroke(ctx, '#8a8f99', 6); }
  // udara panas keluar dari kipas
  if (run > .1) { ctx.save(); ctx.globalAlpha = run * .8; ctx.strokeStyle = 'rgba(255,120,60,.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const p = (t * (1 + run) + i / 4) % 1; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const xx = -60 + (i - 1.5) * 50 + Math.sin(k * .9 + t * 8 + i) * 10, yy = -140 - p * 220 - k * 14; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.globalAlpha = run * .8 * Math.sin(p * Math.PI); ctx.stroke(); } ctx.restore(); }
  rrect(ctx, -240, -170, 480, 340, 26); fillStroke(ctx, P.outBody, 9);
  ctx.save(); rrect(ctx, -240, -170, 480, 340, 26); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.08)'; ctx.fillRect(110, -180, 140, 360); ctx.restore();
  line(ctx, 110, -160, 110, 160, 5, 'rgba(34,28,34,.4)');
  // kipas
  circle(ctx, -65, 0, 135); fillStroke(ctx, '#3a3f4c', 7);
  const ang = (o.ang != null ? o.ang : 0);
  for (let ghost = run > .5 ? 3 : 1; ghost >= 1; ghost--) {
    ctx.save(); ctx.translate(-65, 0); ctx.rotate(ang - (ghost - 1) * .25); ctx.globalAlpha = ghost === 1 ? 1 : .25;
    for (let b = 0; b < 3; b++) { ctx.rotate(TAU / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(60, -40, 110, -10); ctx.quadraticCurveTo(80, 30, 0, 0); fillStroke(ctx, P.blade, 4); }
    ctx.restore();
  }
  circle(ctx, -65, 0, 20); fillStroke(ctx, '#ccd2dc', 5);
  for (let r = 50; r <= 130; r += 40) { circle(ctx, -65, 0, r); fillStroke(ctx, null, 3, P.grille); }
  line(ctx, -200, 0, 70, 0, 3, P.grille); line(ctx, -65, -135, -65, 135, 3, P.grille);
  if (o.face) propFace(ctx, 176, -40, 110, o.face, { t });
  if (o.label) { rrect(ctx, 125, 70, 100, 50, 10); fillStroke(ctx, '#ffffff', 5); text(ctx, o.label, 175, 96, 26, INK, INK, 0); }
  if (o.zzz) drawZzz(ctx, 200, -150, 1, t);
  ctx.restore();
}

// ===== METERAN LISTRIK PRABAYAR. (x,y) = tengah. o: { kwh (teks), led 0..1, t, warn 0..1 (layar berkedip merah) }
function drawMeteran(ctx, x, y, s = 1, o = {}) {
  const P = ACP;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -150, -220, 300, 440, 28); fillStroke(ctx, P.meter, 9);
  ctx.save(); rrect(ctx, -150, -220, 300, 440, 28); ctx.clip(); ctx.fillStyle = 'rgba(30,10,40,.1)'; ctx.fillRect(100, -230, 60, 460); ctx.restore();
  text(ctx, 'LISTRIK PRABAYAR', 0, -186, 22, '#4a5568', INK, 0);
  const warn = o.warn || 0;
  rrect(ctx, -115, -160, 230, 104, 12); fillStroke(ctx, mixC(P.meterLcd, '#ff8a80', warn), 6);
  text(ctx, o.kwh || '12,4', -8, -110, 58, '#1d2a14', INK, 0); text(ctx, 'kWh', 78, -84, 22, '#1d2a14', INK, 0);
  circle(ctx, 104, -28, 14); fillStroke(ctx, (o.led || 0) > .5 ? P.led : '#7a3a3a', 5);
  if ((o.led || 0) > .5) { circle(ctx, 104, -28, 30); ctx.fillStyle = 'rgba(255,60,48,.35)'; ctx.fill(); }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rrect(ctx, -105 + c * 62, -8 + r * 50, 52, 38, 10); fillStroke(ctx, '#f6f7f9', 4); text(ctx, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '<', '0', 'OK'][r * 3 + c], -79 + c * 62, 11 + r * 50, 20, INK, INK, 0); }
  ctx.restore();
}

// ===== LATAR LUAR: tembok belakang rumah + tanah. Unit & meteran digambar di shot (bisa bergerak). =====
function luarAC(ctx, t, cam, o = {}) {
  camAC(ctx, cam); const P = ACP, G = LU.ground;
  const g = ctx.createLinearGradient(0, -900, 0, 200); g.addColorStop(0, mixC(P.skyHot0, '#c98bb0', o.dusk || 0)); g.addColorStop(1, mixC(P.skyHot1, '#ff7a5a', o.dusk || 0));
  ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5000, 2400);
  ctx.fillStyle = P.brick; ctx.fillRect(-2000, 200, 5000, G - 200);
  ctx.strokeStyle = P.brickLn; ctx.lineWidth = 4;
  for (let y = 240, r = 0; y < G; y += 60, r++) { ctx.beginPath(); ctx.moveTo(-2000, y); ctx.lineTo(3000, y); ctx.stroke(); for (let x = -2000 + (r % 2) * 70; x < 3000; x += 140) { ctx.beginPath(); ctx.moveTo(x, y - 60); ctx.lineTo(x, y); ctx.stroke(); } }
  // talang + atap
  rrect(ctx, -2000, 150, 5000, 60, 0); fillStroke(ctx, P.roof, 8); rrect(ctx, -2000, 200, 5000, 22, 0); fillStroke(ctx, '#e6e8ec', 6);
  // pipa AC dari tembok ke unit
  for (const [ux, uy] of [LU.unitB, LU.unitR]) { ctx.beginPath(); ctx.moveTo(ux + 170, uy - 150); ctx.lineTo(ux + 170, LU.pipeY); ctx.quadraticCurveTo(ux + 170, LU.pipeY - 60, ux + 230, LU.pipeY - 60); ctx.lineTo(ux + 230, 300); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#f2f2f2'; ctx.stroke(); }
  ctx.fillStyle = P.ground; ctx.fillRect(-2000, G, 5000, 2000); line(ctx, -2000, G, 3000, G, 7);
  ctx.fillStyle = P.groundDk; for (let i = 0; i < 40; i++) { const gx = -1000 + i * 97, gy = G + 30 + (i * 53) % 200; ellipse(ctx, gx, gy, 18, 6); ctx.fill(); }
}

// ===== SELIMUT BUNGKUS (tokoh menggigil). Panggil selimutBack -> drawStick -> selimutFront dengan (x,y,s) tokoh yang sama.
function selimutBack(ctx, x, y, s, t, shiver = 1) {
  const dx = Math.sin(t * 47) * .006 * s * shiver;
  ctx.save(); ctx.translate(x + dx, y); ellipse(ctx, 0, -.79 * s, .255 * s, .25 * s); fillStroke(ctx, ACP.blanket, .017 * s); ctx.restore();
}
function selimutFront(ctx, x, y, s, t, shiver = 1) {
  const dx = Math.sin(t * 47) * .006 * s * shiver, P = ACP;
  ctx.save(); ctx.translate(x + dx, y); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-.2, -.6); ctx.quadraticCurveTo(0, -.66, .2, -.6); ctx.quadraticCurveTo(.3, -.3, .27, -.04); ctx.quadraticCurveTo(0, .02, -.27, -.04); ctx.quadraticCurveTo(-.3, -.3, -.2, -.6); ctx.closePath(); };
  body(); fillStroke(ctx, P.blanket, .017);
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = P.blanketSt; for (const yy of [-.42, -.22]) ctx.fillRect(-.4, yy, .8, .04); ctx.fillStyle = 'rgba(20,30,80,.18)'; ctx.fillRect(.08, -.7, .3, .8); ctx.restore();
  ctx.beginPath(); ctx.moveTo(.02, -.6); ctx.quadraticCurveTo(-.04, -.3, .05, -.03); ctx.lineWidth = .012; ctx.strokeStyle = P.blanketDk; ctx.stroke();
  // tangan mengintip memegang tepi selimut
  circle(ctx, .03, -.47, .032); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
function drawNapasDingin(ctx, x, y, s, t, k = 1) {   // uap napas
  if (k <= 0) return; const p = (t * 1.2) % 1; ctx.save(); ctx.globalAlpha = k * Math.sin(p * Math.PI) * .9; puff(ctx, x + p * 60 * s, y - p * 30 * s, (22 + p * 30) * s, t * 3, '#ffffff', 4, 1); ctx.restore();
}

// ===== BENDERA TUJUAN (pin). (x,y) = ujung bawah tiang. o: { col, ok }
function drawBenderaTujuan(ctx, x, y, s, label, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const d = o.left ? -1 : 1; line(ctx, 0, 0, 0, -220, 10);
  path(ctx, [[0, -220], [d * 190, -185], [0, -150]]); fillStroke(ctx, o.col || '#e8453c', 8);
  text(ctx, label, d * 70, -186, 34, '#fff', INK, 7);
  circle(ctx, 0, 0, 14); fillStroke(ctx, '#ffd23a', 6);
  ctx.restore();
}
// ===== PEDAL GAS. (x,y) = tengah.
function drawPedalGas(ctx, x, y, s = 1, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, 0, -170, 0, -60, 18, '#5b6170');
  ctx.save(); ctx.rotate(.25 * press); rrect(ctx, -70, -80, 140, 220, 30); fillStroke(ctx, '#3a3f52', 9);
  for (let i = 0; i < 5; i++) line(ctx, -42, -40 + i * 40, 42, -40 + i * 40, 7, '#5f667a');
  ctx.restore(); text(ctx, 'GAS', 0, 175, 50, '#ffd23a', INK, 10);
  ctx.restore();
}

// ===== PAPAN PENJELASAN (layar penuh, ruang layar). =====
function papanBG(ctx, t) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1300); g.addColorStop(0, '#1f5061'); g.addColorStop(1, ACP.board);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = ACP.boardLn; ctx.lineWidth = 3; for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
}

// ===== MOTOR OJEK (skuter matic, tampak samping, menghadap kanan). (x,y) = tanah di tengah. o: { t, wheel (sudut roda), bounce }
function drawMotor(ctx, x, y, s = 1, o = {}) {
  const P = ACP, wa = o.wheel || 0;
  ctx.save(); ctx.translate(x, y + (o.bounce || 0)); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 260, 20); ctx.fillStyle = 'rgba(20,20,30,.25)'; ctx.fill();
  const wheel = (wx) => { circle(ctx, wx, -62, 62); fillStroke(ctx, P.tire, 8); circle(ctx, wx, -62, 34); fillStroke(ctx, '#cfd5df', 6);
    for (let k = 0; k < 5; k++) { const a = wa + k / 5 * TAU; line(ctx, wx, -62, wx + Math.cos(a) * 30, -62 + Math.sin(a) * 30, 5, '#8a909c'); } circle(ctx, wx, -62, 8); fillStroke(ctx, INK, 0); };
  wheel(-170); wheel(170);
  // badan: buritan, jok, dek, batang setang
  ctx.beginPath(); ctx.moveTo(-250, -110); ctx.quadraticCurveTo(-250, -175, -190, -185); ctx.lineTo(10, -185); ctx.quadraticCurveTo(40, -185, 40, -150); ctx.lineTo(40, -105); ctx.lineTo(95, -105);
  ctx.lineTo(120, -230); ctx.quadraticCurveTo(140, -250, 165, -235); ctx.lineTo(205, -110); ctx.quadraticCurveTo(170, -95, 130, -95); ctx.lineTo(-90, -95); ctx.quadraticCurveTo(-200, -80, -250, -110); ctx.closePath();
  fillStroke(ctx, P.motor, 9);
  ctx.save(); ctx.clip(); ctx.fillStyle = P.motorDk; ctx.fillRect(-260, -125, 480, 40); ctx.restore();
  rrect(ctx, -195, -212, 200, 38, 18); fillStroke(ctx, '#2b2b33', 7);   // jok
  line(ctx, 150, -240, 170, -330, 14, '#3a3f4c'); line(ctx, 120, -330, 215, -335, 14, INK);   // setang
  ellipse(ctx, 200, -250, 22, 30, -.3); fillStroke(ctx, '#fff7c4', 6);   // lampu
  line(ctx, -255, -150, -280, -150, 10, '#ff6a3a');
  ctx.restore();
}
// Topi helm ojek (hat kustom drawStick).
function hatHelmOjek(ctx, hx, hy, hr, lw) {
  ctx.beginPath(); ctx.arc(hx, hy - hr * .05, hr * 1.12, Math.PI * 1.02, -.02); ctx.lineTo(hx + hr * 1.1, hy + hr * .1); ctx.lineTo(hx - hr * 1.1, hy + hr * .1); ctx.closePath();
  fillStroke(ctx, ACP.helm, lw); ctx.beginPath(); ctx.moveTo(hx + hr * .2, hy - hr * .2); ctx.lineTo(hx + hr * 1.25, hy - hr * .15); ctx.lineWidth = lw * 1.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, hx - hr * .4, hy - hr * .7, hr * .3, hr * .1, -.4); ctx.fill();
}
// Latar jalan (datar). o: { dusk }. Papan & rumah digambar oleh shot.
function jalanBG(ctx, t, cam, o = {}) {
  camAC(ctx, cam); const P = ACP, R0 = 1380;
  const g = ctx.createLinearGradient(0, -400, 0, R0); g.addColorStop(0, P.sky0); g.addColorStop(1, P.sky1); ctx.fillStyle = g; ctx.fillRect(-4000, -3000, 16000, 3000 + R0);
  // kota jauh (siluet kotak) diulang
  for (let i = -20; i < 80; i++) { const bx = i * 170, bh = 180 + ((i * 73) % 5) * 70; rrect(ctx, bx, R0 - 120 - bh, 140, bh + 130, 6); fillStroke(ctx, i % 2 ? P.city : P.cityDk, 0);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let wy = R0 - 90 - bh; wy < R0 - 150; wy += 50) { ctx.fillRect(bx + 25, wy, 26, 22); ctx.fillRect(bx + 85, wy, 26, 22); } }
  ctx.fillStyle = P.grass; ctx.fillRect(-4000, R0 - 120, 16000, 140); line(ctx, -4000, R0 - 120, 12000, R0 - 120, 5, '#5aa04c');
  ctx.fillStyle = P.road; ctx.fillRect(-4000, R0, 16000, 420); line(ctx, -4000, R0, 12000, R0, 7);
  ctx.fillStyle = P.roadLn; for (let x = -4000; x < 12000; x += 260) ctx.fillRect(x, R0 + 200, 150, 18);
  ctx.fillStyle = P.grass; ctx.fillRect(-4000, R0 + 420, 16000, 1200); line(ctx, -4000, R0 + 420, 12000, R0 + 420, 7);
}
// Papan petunjuk jalan. (x,y) = kaki tiang di tanah.
function drawPapanJalan(ctx, x, y, s, label, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, 0, 0, 0, -360, 14, '#8a909c');
  rrect(ctx, -150, -470, 300, 120, 18); fillStroke(ctx, o.col || '#2c8a4e', 9); rrect(ctx, -136, -456, 272, 92, 12); fillStroke(ctx, null, 4, '#fff');
  text(ctx, label, 0, -410, o.size || 46, '#fff', INK, 0);
  ctx.restore();
}
// Rumah kecil pinggir jalan (rumah Budi di analogi). (x,y) = tengah bawah.
function drawRumahKecil(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -200, -260, 400, 260, 8); fillStroke(ctx, '#ffe8d4', 8);
  path(ctx, [[-240, -250], [0, -430], [240, -250]]); fillStroke(ctx, ACP.roof, 8);
  rrect(ctx, -50, -150, 100, 150, 8); fillStroke(ctx, ACP.wood, 7);
  rrect(ctx, -170, -200, 90, 80, 8); fillStroke(ctx, '#bfe6ff', 6); rrect(ctx, 80, -200, 90, 80, 8); fillStroke(ctx, '#bfe6ff', 6);
  rrect(ctx, 90, -245, 70, 30, 8); fillStroke(ctx, ACP.acBody, 5);   // AC di dinding
  ctx.restore();
}

// ===== SPEEDOMETER OJEK (tampilan layar). (x,y) = pusat busur. v = km/jam (0..80)
function drawSpeedoOjek(ctx, x, y, s, v, label = 'KM/JAM') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -230, -200, 460, 300, 40); fillStroke(ctx, '#2b2f3a', 9);
  ctx.beginPath(); ctx.arc(0, 40, 180, Math.PI, TAU); ctx.closePath(); fillStroke(ctx, '#f6f1e8', 6);
  for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; line(ctx, Math.cos(a) * 150, 40 + Math.sin(a) * 150, Math.cos(a) * 128, 40 + Math.sin(a) * 128, i % 2 ? 4 : 7); if (i % 2 === 0) text(ctx, '' + i * 10, Math.cos(a) * 104, 40 + Math.sin(a) * 104, 26, INK, INK, 0); }
  const a = Math.PI + clamp(v / 80, 0, 1) * Math.PI; line(ctx, 0, 40, Math.cos(a) * 150, 40 + Math.sin(a) * 150, 12, '#e5262a'); circle(ctx, 0, 40, 18); fillStroke(ctx, INK, 0);
  text(ctx, Math.round(v) + ' ' + label, 0, 75, 34, '#fff', INK, 0);
  ctx.restore();
}

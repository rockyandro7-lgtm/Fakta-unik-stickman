// ---------- Aset episode "Kumis dicukur biar cepat tebal" (8-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet KMP terkunci, tata letak KML terkunci. Latar datar satu skala (v7).
const KMP = {
  tile: '#bfe6ee', tile2: '#a9dbe6', grout: 'rgba(60,110,130,.28)', wallTop: '#e9f7fa', floor: '#7fb8c9', floorLn: 'rgba(30,70,90,.3)',
  counter: '#f4f1ea', counterDk: '#d8d2c4', sink: '#ffffff', sinkDk: '#cfd8de', tap: '#c9d1d8', tapDk: '#8c98a3',
  door: '#b07a48', doorDk: '#7a4f2c', frame: '#f3ead8', sky: '#9fdcff', sky2: '#e9f7ff', night: '#1d2550', night2: '#3a3f7a',
  towel: '#ff8a5a', towelDk: '#d9643a', cup: '#ffd23a', brush1: '#3fa35b', brush2: '#e8453c', soap: '#ff9fc2',
  razor: '#2f6fd1', razorDk: '#1d4a99', blade: '#e9eef3', bladeDk: '#9aa6b2', can: '#4fb3e0', canDk: '#2a7fbf', foam: '#ffffff', foamDk: '#dfe9f0',
  hairThin: '#7a6656', stub: '#2a2226', bapak: '#22191c', bapakBaju: '#3f6fb5', bapakBaju2: '#355f9c', hairB: '#2a2226',
  skin: '#f6c7a8', skin2: '#eab08f', epi: '#f0a988', derm: '#fbd9c2', dermLn: 'rgba(200,120,90,.25)', fol: '#e79a80', bulb: '#ff7a5a',
  shaft: '#3a2a26', shaftHi: '#6a5248', air: '#e9f7ff', macroBg: '#20324a', macroBg2: '#2d4766',
  cal: '#fffaf0', calTop: '#e8453c', sepia: '#e8d3a8', sepiaDk: '#a8865a', pack: '#ff5a8a', packDk: '#c8346a', price: '#ffd23a',
};
// Tata letak kamar mandi (terkunci). Tokoh s = 600, kaki y = KML.feet (1560); kepala Budi sekitar (KML.budi, 1101).
// Wastafel (latar depan) menutup kaki: atas meja y = KML.top.
const KML = { feet: 1560, top: 1330, budi: 600, door: 130, win: [930, 470], towel: [960, 830], cal: [330, 640],
  sink: [600, 1330], razorSpot: [800, 1318], can: [930, 1330], cup: [300, 1330], soap: [420, 1324] };
const KM_S = 600, KM_HEAD = [KML.budi, KML.feet - .765 * KM_S];

// ===== LATAR kamar mandi (datar). o: { night 0..1 (jendela), door 0..1 (terbuka), cal: angka hari, calTop } =====
function kamarMandiBG(ctx, t, cam, o = {}) {
  const P = KMP; applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, -400, 0, KML.top); g.addColorStop(0, P.wallTop); g.addColorStop(1, P.tile);
  ctx.fillStyle = g; ctx.fillRect(-2600, -2600, 6400, 2600 + KML.feet);
  // keramik dinding dari y 760 ke bawah
  ctx.fillStyle = P.tile; ctx.fillRect(-2600, 760, 6400, KML.feet - 760);
  for (let y = 760, r = 0; y < KML.feet; y += 110, r++) for (let x = -2600 + (r % 2) * 55; x < 3800; x += 110) { if ((x / 110 + r) % 3 < 1) { ctx.fillStyle = P.tile2; ctx.fillRect(x, y, 110, 110); } }
  ctx.strokeStyle = P.grout; ctx.lineWidth = 4;
  for (let y = 760; y < KML.feet; y += 110) { ctx.beginPath(); ctx.moveTo(-2600, y); ctx.lineTo(3800, y); ctx.stroke(); }
  for (let x = -2600; x < 3800; x += 110) { ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, KML.feet); ctx.stroke(); }
  rrect(ctx, -2600, 748, 6400, 22, 0); fillStroke(ctx, '#ffffff', 5);
  // lantai
  ctx.fillStyle = P.floor; ctx.fillRect(-2600, KML.feet - 40, 6400, 3000);
  ctx.strokeStyle = P.floorLn; for (let x = -2600; x < 3800; x += 160) { ctx.beginPath(); ctx.moveTo(x, KML.feet - 40); ctx.lineTo(x - 60, KML.feet + 400); ctx.stroke(); }
  line(ctx, -2600, KML.feet - 40, 3800, KML.feet - 40, 6);
  // jendela angin-angin
  const [wx, wy] = KML.win, n = clamp(o.night || 0); rrect(ctx, wx - 130, wy - 110, 260, 220, 14);
  const sg = ctx.createLinearGradient(0, wy - 110, 0, wy + 110); sg.addColorStop(0, mixC(P.sky, P.night, n)); sg.addColorStop(1, mixC(P.sky2, P.night2, n)); ctx.fillStyle = sg; ctx.fill();
  ctx.save(); rrect(ctx, wx - 130, wy - 110, 260, 220, 14); ctx.clip();
  if (n < .5) { circle(ctx, wx + 50, wy - 30, 38); ctx.fillStyle = `rgba(255,214,80,${1 - n * 2})`; ctx.fill(); }
  if (n > .5) { circle(ctx, wx + 50, wy - 30, 30); ctx.fillStyle = `rgba(255,246,200,${n * 2 - 1})`; ctx.fill(); for (let i = 0; i < 4; i++) star5(ctx, wx - 90 + i * 45, wy + 30 - (i % 2) * 50, 8, 0, `rgba(255,246,200,${n * 2 - 1})`); }
  for (let i = 0; i < 4; i++) { rrect(ctx, wx - 130, wy - 90 + i * 52, 260, 18, 4); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); }
  ctx.restore(); rrect(ctx, wx - 130, wy - 110, 260, 220, 14); fillStroke(ctx, null, 12, P.frame); rrect(ctx, wx - 130, wy - 110, 260, 220, 14); fillStroke(ctx, null, 5);
  // gantungan handuk
  const [tx, ty] = KML.towel; line(ctx, tx - 90, ty, tx + 90, ty, 12, P.tapDk);
  ctx.beginPath(); ctx.moveTo(tx - 80, ty); ctx.lineTo(tx + 80, ty); ctx.lineTo(tx + 70 + Math.sin(t * 1.3) * 4, ty + 300); ctx.lineTo(tx - 70 + Math.sin(t * 1.3) * 4, ty + 300); ctx.closePath(); fillStroke(ctx, P.towel, 6);
  for (const yy of [ty + 230, ty + 260]) line(ctx, tx - 72, yy, tx + 74, yy, 8, P.towelDk);
  // kalender kecil (hari)
  if (o.cal != null) { const [cx, cy] = KML.cal; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.04); rrect(ctx, -80, -95, 160, 190, 10); fillStroke(ctx, P.cal, 6);
    rrect(ctx, -80, -95, 160, 50, 10); fillStroke(ctx, P.calTop, 6); text(ctx, o.calTop || 'HARI', 0, -70, 30, '#fff', INK, 0); text(ctx, String(o.cal), 0, 22, 90, INK, null, 0); ctx.restore(); }
  // pintu (kiri)
  const dx = KML.door, op = clamp(o.door || 0); rrect(ctx, dx - 170, 520, 340, KML.feet - 560, 8); fillStroke(ctx, '#3a2a40', 8);
  ctx.beginPath(); ctx.moveTo(dx - 160, 530); ctx.lineTo(dx - 160 + 320 * (1 - op * .72), 530 + 30 * op); ctx.lineTo(dx - 160 + 320 * (1 - op * .72), KML.feet - 50 - 30 * op); ctx.lineTo(dx - 160, KML.feet - 50); ctx.closePath(); fillStroke(ctx, P.door, 7);
  circle(ctx, dx - 160 + 290 * (1 - op * .72), 1050, 13); fillStroke(ctx, '#ffd23a', 4);
  rrect(ctx, dx - 182, 508, 364, 24, 6); fillStroke(ctx, P.frame, 6);
}
// Tokoh di ambang pintu harus digambar SETELAH kamarMandiBG dan SEBELUM daun pintu? Pintu digambar di BG; tokoh pintu berdiri di depan bingkai.

// ===== WASTAFEL (latar depan, menutup kaki). o: { razor: true|false, cupTilt, t, can: true } =====
function wastafelFG(ctx, o = {}) {
  const P = KMP, F = KML.top, [sx] = KML.sink;
  rrect(ctx, -2600, F, 6400, 40, 8); fillStroke(ctx, P.counter, 8); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-2590, F + 7, 6380, 6);
  ctx.fillStyle = P.counterDk; ctx.fillRect(-2600, F + 40, 6400, 2400); line(ctx, -2600, F + 40, 3800, F + 40, 6);
  ctx.save(); ctx.beginPath(); ctx.rect(-2600, F + 40, 6400, 2400); ctx.clip();
  for (let x = -2600; x < 3800; x += 420) { rrect(ctx, x + 30, F + 90, 360, 420, 14); fillStroke(ctx, '#e8e2d4', 5); circle(ctx, x + 210, F + 140, 12); fillStroke(ctx, P.tapDk, 4); }
  ctx.restore();
  // keran
  rrect(ctx, sx + 120, F - 60, 36, 60, 8); fillStroke(ctx, P.tap, 6); rrect(ctx, sx + 30, F - 66, 126, 26, 12); fillStroke(ctx, P.tap, 6);
  circle(ctx, sx + 138, F - 76, 16); fillStroke(ctx, P.tapDk, 5);
  // gelas sikat gigi
  const [cx] = KML.cup; ctx.save(); ctx.translate(cx, F); ctx.rotate(o.cupTilt || 0);
  line(ctx, -14, -100, -34, -220, 14, P.brush1); line(ctx, 14, -100, 30, -230, 14, P.brush2);
  rrect(ctx, -46, -236, 30, 40, 6); fillStroke(ctx, '#fff', 4); rrect(ctx, 16, -246, 30, 40, 6); fillStroke(ctx, '#fff', 4);
  ctx.beginPath(); ctx.moveTo(-55, -130); ctx.lineTo(55, -130); ctx.lineTo(45, 0); ctx.lineTo(-45, 0); ctx.closePath(); fillStroke(ctx, P.cup, 6); ctx.restore();
  // sabun
  const [bx, by] = KML.soap; ellipse(ctx, bx, by + 2, 60, 12); fillStroke(ctx, '#e8e2d4', 4); rrect(ctx, bx - 45, by - 34, 90, 34, 14); fillStroke(ctx, P.soap, 5);
  // kaleng busa cukur
  if (o.can !== false) { const [kx] = KML.can; rrect(ctx, kx - 40, F - 210, 80, 210, 14); fillStroke(ctx, P.can, 6); rrect(ctx, kx - 26, F - 246, 52, 40, 8); fillStroke(ctx, '#fff', 5);
    rrect(ctx, kx - 40, F - 150, 80, 60, 0); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'BUSA', kx, F - 120, 26, P.canDk, null, 0); rrect(ctx, kx - 40, F - 210, 80, 210, 14); fillStroke(ctx, null, 6); }
  // silet di tempatnya (atau garis putus-putus bila disembunyikan)
  const [rx, ry] = KML.razorSpot;
  if (o.razor === false) { ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(34,28,34,.55)'; rrect(ctx, rx - 110, ry - 30, 220, 40, 12); ctx.stroke(); ctx.restore(); }
  else if (o.razor !== 'hand') drawSilet(ctx, rx + 60, ry, .55, -Math.PI / 2);
}
// ===== SILET cukur (pisau cukur pengaman). (x,y) = pangkal gagang; rot 0 = kepala di atas. o: { blunt 0..1, col, glint }
function drawSilet(ctx, x, y, s = 1, rot = 0, o = {}) {
  const P = KMP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -14, -150, 28, 150, 12); fillStroke(ctx, o.col || P.razor, 5);
  for (let i = 0; i < 5; i++) line(ctx, -10, -130 + i * 22, 10, -130 + i * 22, 3, o.colDk || P.razorDk);
  rrect(ctx, -70, -190, 140, 42, 10); fillStroke(ctx, o.col || P.razor, 5);
  rrect(ctx, -66, -204, 132, 16, 4); fillStroke(ctx, P.blade, 4);
  const b = o.blunt || 0; if (b > 0) { ctx.fillStyle = P.bladeDk; for (let i = 0; i < 5; i++) { path(ctx, [[-50 + i * 24, -204], [-40 + i * 24, -196 + b * 4], [-30 + i * 24, -204]]); ctx.fill(); } }
  ctx.restore();
}
// ===== kemasan silet baru (punya Budi sendiri). (x,y) = tengah bawah
function drawPaketSilet(ctx, x, y, s = 1, o = {}) {
  const P = KMP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  rrect(ctx, -110, -300, 220, 300, 18); fillStroke(ctx, P.pack, 7); rrect(ctx, -86, -270, 172, 190, 14); fillStroke(ctx, 'rgba(230,245,255,.75)', 5);
  ctx.save(); ctx.translate(0, -100); drawSilet(ctx, 0, 0, .75, 0, { col: '#2fb35e', colDk: '#1f7a40' }); ctx.restore();
  text(ctx, 'BARU!', 0, -40, 40, '#fff', INK, 8);
  ctx.save(); ctx.translate(90, -280); ctx.rotate(.25); rrect(ctx, -46, -24, 92, 48, 8); fillStroke(ctx, P.price, 5); text(ctx, '5RB', 0, 0, 28, INK, null, 0); ctx.restore();
  ctx.restore();
}
// ===== KUMIS di wajah (dipanggil dari fungsi topi; satuan kepala: hr = .19, mulut di hy + .085)
// k: { tipis 0..1 (rambut halus tipis asli), stub 0..1 (pangkal hasil cukur: titik hitam tumpul), foam 0..1 (busa), tebal 0..1 (kumis lebat Bapak), sepia }
function drawKumis(ctx, hx, hy, k = {}) {
  const P = KMP, my = hy + .052;
  if (k.tebal > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(k.tebal);
    ctx.beginPath(); ctx.moveTo(hx, my - .012); ctx.quadraticCurveTo(hx + .05, my - .03, hx + .085, my + .012); ctx.quadraticCurveTo(hx + .1, my + .03, hx + .105, my + .018);
    ctx.quadraticCurveTo(hx + .06, my + .03, hx, my + .012); ctx.quadraticCurveTo(hx - .06, my + .03, hx - .105, my + .018); ctx.quadraticCurveTo(hx - .1, my + .03, hx - .085, my + .012);
    ctx.quadraticCurveTo(hx - .05, my - .03, hx, my - .012); ctx.closePath(); ctx.fillStyle = k.sepia ? P.sepiaDk : P.bapak; ctx.fill(); ctx.restore();
  }
  if (k.tipis > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(k.tipis) * .85; ctx.strokeStyle = k.sepia ? P.sepiaDk : P.hairThin; ctx.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const u = (i + .5) / 16 - .5, x = hx + u * .12, y0 = my - .004 + Math.abs(u) * .02, sd = Math.sign(u) || 1;
      ctx.lineWidth = .0045 * (1 - Math.abs(u) * .6); ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + sd * .006, y0 + .012, x + sd * .012, y0 + .022); ctx.stroke(); }
    ctx.restore();
  }
  if (k.stub > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(k.stub); ctx.fillStyle = P.stub; const R = rng(41);
    for (let i = 0; i < 46; i++) { const u = R() - .5, x = hx + u * .13, y = my + (R() - .5) * .022 + Math.abs(u) * .02; circle(ctx, x, y, .0042 + R() * .0016); ctx.fill(); }
    ctx.restore();
  }
  if (k.foam > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(k.foam); const R = rng(7), cut = k.cut == null ? 1 : k.cut; // cut: bagian busa yang belum tersapu (dari kanan)
    for (let i = 0; i < 14; i++) { const u = (i / 13) - .5; if ((u + .5) > cut) continue; const r = .022 + R() * .012; circle(ctx, hx + u * .15, my + .004 + Math.sin(i * 1.7) * .008, r); ctx.fillStyle = P.foam; ctx.fill(); ctx.lineWidth = .006; ctx.strokeStyle = P.foamDk; ctx.stroke(); }
    ctx.restore();
  }
}
// Rambut Budi (jambul) + kumis. Data kumis lewat opsi drawStick: o.kumis
function hatBudiK(ctx, hx, hy, hr, lw, o) { drawTuft(ctx, hx, hy, hr, lw, INK); if (o.kumis) drawKumis(ctx, hx, hy, o.kumis); }
// Bapak: rambut belah samping + kumis lebat (o.kumis menimpa default)
function hatBapak(ctx, hx, hy, hr, lw, o) {
  const col = o.sepia ? KMP.sepiaDk : KMP.hairB;
  ctx.beginPath(); ctx.arc(hx, hy, hr + .004, Math.PI + .35, -.15); ctx.quadraticCurveTo(hx + hr * .4, hy - hr * .62, hx - hr * .2, hy - hr * .7); ctx.quadraticCurveTo(hx - hr * .7, hy - hr * .55, hx - hr * .95, hy - hr * .3); ctx.closePath(); fillStroke(ctx, col, lw);
  line(ctx, hx - hr * .15, hy - hr * .98, hx - hr * .05, hy - hr * .7, .008, 'rgba(255,255,255,.35)');
  drawKumis(ctx, hx, hy, Object.assign({ tebal: 1 }, o.kumis || {}, o.sepia ? { sepia: true } : {}));
}
const BAPAK = { cols: [KMP.bapakBaju, KMP.bapakBaju2], hat: hatBapak, belt: true };

// ===== PENAMPANG KULIT bibir atas (mekanisme). Koordinat layar. o: { t, rx (x kepala silet: rambut di kiri rx terpotong, potongan jatuh), root 0..1 (sorot akar), check 0..1 }
const PK = { surf: 860, bulb: 1380, hx: [300, 540, 780] };
function penampangKulit(ctx, o = {}) {
  const P = KMP, t = o.t || 0, S = PK.surf;
  const g = ctx.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#cfeefe'); g.addColorStop(1, P.air); ctx.fillStyle = g; ctx.fillRect(0, 0, W, S);
  ctx.fillStyle = P.derm; ctx.fillRect(0, S, W, H - S);
  ctx.strokeStyle = P.dermLn; ctx.lineWidth = 5; for (let i = 0; i < 10; i++) { ctx.beginPath(); const y = S + 160 + i * 90; ctx.moveTo(0, y); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, y + Math.sin(x * .02 + i) * 16); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, S); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, S + Math.sin(x * .03) * 6); ctx.lineTo(W, S + 90); ctx.lineTo(0, S + 90); ctx.closePath(); ctx.fillStyle = P.epi; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, S); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, S + Math.sin(x * .03) * 6); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, 'KULIT', 960, S + 50, 40, '#fff', INK, 8);
  PK.hx.forEach((x, i) => {
    // kantong akar
    ctx.beginPath(); ctx.moveTo(x - 34, S + 10); ctx.quadraticCurveTo(x - 40, PK.bulb - 120, x - 58, PK.bulb); ctx.quadraticCurveTo(x, PK.bulb + 90, x + 58, PK.bulb); ctx.quadraticCurveTo(x + 40, PK.bulb - 120, x + 34, S + 10); fillStroke(ctx, P.fol, 6);
    ellipse(ctx, x, PK.bulb + 6, 50, 46); fillStroke(ctx, P.bulb, 6);
    // batang rambut dari akar ke atas, meruncing
    const cutY = S - 14, tip = S - 520 + i * 30, rx = o.rx == null ? -1e9 : o.rx;
    const full = rx < x;
    ctx.beginPath(); ctx.moveTo(x - 16, PK.bulb - 20); ctx.lineTo(x - 15, cutY);
    if (full) { ctx.quadraticCurveTo(x - 12, tip + 120, x + 2, tip); ctx.quadraticCurveTo(x + 12, tip + 120, x + 15, cutY); }
    else { ctx.lineTo(x + 15, cutY); }
    ctx.lineTo(x + 16, PK.bulb - 20); ctx.closePath(); ctx.fillStyle = P.shaft; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    line(ctx, x - 6, PK.bulb - 40, x - 6, cutY - 20, 4, P.shaftHi);
    if (!full) { ellipse(ctx, x, cutY, 15, 6); fillStroke(ctx, '#5a4038', 3);
      // potongan yang jatuh
      const d = clamp((rx - x) / 700), fy = cutY - 10 + d * d * 900, fx = x + 40 + d * 160 * (i % 2 ? -1 : 1);
      if (d < 1) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(d * 2.4 * (i % 2 ? -1 : 1)); ctx.globalAlpha = 1 - d; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.quadraticCurveTo(-12, tip - cutY + 120, 2, tip - cutY); ctx.quadraticCurveTo(12, tip - cutY + 120, 15, 0); ctx.closePath(); fillStroke(ctx, P.shaft, 4); ctx.restore(); }
    }
    if (o.root > 0) { ctx.save(); ctx.globalAlpha = clamp(o.root); circle(ctx, x, PK.bulb + 6, 80 + Math.sin(t * 6) * 6); ctx.lineWidth = 9; ctx.strokeStyle = '#2cb35e'; ctx.stroke(); ctx.restore(); }
  });
  if (o.check > 0) PK.hx.forEach((x, i) => drawCheck(ctx, x + 90, PK.bulb - 60, 40 * backOut(clamp(o.check * 1.6 - i * .25)), 1));
}
// ===== satu helai rambut (makro). (x,y) = pangkal di bawah layar; o: { h, w, cut 0..1 (sudah dipotong), tip runcing, dark (ujung potongan) }
function drawHelai(ctx, x, y, o = {}) {
  const P = KMP, h = o.h || 900, w = o.w || 70, cut = o.cut || 0, cy = y - h * (1 - .42 * cut);
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0);
  if (cut < .5) { ctx.lineTo(-w / 2, -h * .35); ctx.quadraticCurveTo(-w * .4, -h * .8, 0, -h); ctx.quadraticCurveTo(w * .4, -h * .8, w / 2, -h * .35); }
  else { const top = cy - y, wt = w * .86; ctx.lineTo(-w / 2, -h * .35); ctx.lineTo(-wt / 2, top); ctx.lineTo(wt / 2, top); ctx.lineTo(w / 2, -h * .35); }
  ctx.lineTo(w / 2, 0); ctx.closePath();
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, P.shaft); g.addColorStop(.35, P.shaftHi); g.addColorStop(1, P.shaft); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 1; i < 9; i++) { const yy = -i * h * .1; if (cut >= .5 && yy < cy - y) break; const ww = cut < .5 && -yy > h * .35 ? w * (1 - (-yy - h * .35) / (h * .65)) * .5 : w / 2; line(ctx, -ww * .8, yy, ww * .8, yy - 14, 3, 'rgba(255,255,255,.18)'); }
  if (cut >= .5) { const top = cy - y; ellipse(ctx, 0, top, w * .43, 16); fillStroke(ctx, o.dark ? '#140e10' : '#4a3630', 5); }
  ctx.restore();
}
// ===== jari (ujung telunjuk raksasa dari samping kanan). (x,y) = ujung jari
function drawJariBesar(ctx, x, y, s = 1, rot = 0) {
  const P = KMP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.quadraticCurveTo(-30, -70, -30, 0); ctx.quadraticCurveTo(-30, 70, 0, 70); ctx.lineTo(700, 90); ctx.lineTo(700, -90); ctx.closePath(); fillStroke(ctx, P.skin, 8);
  ctx.beginPath(); ctx.moveTo(10, -46); ctx.quadraticCurveTo(70, -56, 90, -20); ctx.quadraticCurveTo(70, 10, 10, 4); ctx.closePath(); fillStroke(ctx, '#ffe4d6', 5);
  for (const xx of [240, 270]) { ctx.beginPath(); ctx.moveTo(xx, -60); ctx.quadraticCurveTo(xx - 14, 0, xx, 60); ctx.lineWidth = 5; ctx.strokeStyle = P.skin2; ctx.stroke(); }
  ctx.restore();
}
// ===== latar makro (gelap biru)
function makroBG(ctx, t) {
  const g = ctx.createRadialGradient(540, 900, 100, 540, 960, 1300); g.addColorStop(0, KMP.macroBg2); g.addColorStop(1, KMP.macroBg); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 30; i++) { circle(ctx, (i * 337) % W, (i * 613 + t * 20) % H, 6 + (i % 4) * 3); ctx.fill(); }
}
// ===== foto lama (sepia) dalam bingkai. draw(ctx) menggambar isi (koordinat lokal, tengah = 0,0)
function drawFotoLama(ctx, x, y, w, h, rot, draw, label) {
  const P = KMP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; rrect(ctx, -w / 2 - 30, -h / 2 - 30, w + 60, h + 110, 8); ctx.fillStyle = '#fffdf6'; ctx.fill(); ctx.shadowColor = 'transparent';
  rrect(ctx, -w / 2 - 30, -h / 2 - 30, w + 60, h + 110, 8); fillStroke(ctx, null, 6);
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 4); ctx.clip(); ctx.fillStyle = P.sepia; ctx.fillRect(-w / 2, -h / 2, w, h); draw(ctx);
  ctx.fillStyle = 'rgba(160,110,50,.22)'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
  rrect(ctx, -w / 2, -h / 2, w, h, 4); fillStroke(ctx, null, 5);
  if (label) text(ctx, label, 0, h / 2 + 42, 46, INK, null, 0, 'Poppins', 700);
  ctx.restore();
}

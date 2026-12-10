// ---------- Fakta Unik: magic com dicolok seharian (nasi kuning-keras, listrik mode hangat) ----------
// Aturan v6: satu fungsi per benda, palet MCP terkunci, tata letak MCL terkunci.
// Dapur = dapurBack/dapurMeja (env_listrik), magic com = drawRiceCooker (env_listrik), kulkas = drawFridge (env_home), dandang = drawDandang (env_kerupuk).
const MCP = {
  rice: '#fffdf2', riceSh: '#e9e3cf', yel: '#efcf6a', yelSh: '#c99a3a', crust: '#a8692c', pot: '#c9ccd6', potDk: '#8d93a6',
  paddle: '#f4f4ef', sack: '#efe3c4', sackSh: '#cdbb8f', cheap: '#3fa0e0', prem: '#d4a11e', lcd: '#0d1524', lcdTxt: '#7dffa8',
  barA: '#ff8a3a', barB: '#e5262a', heat: '#ff5a2a', vapor: '#bfe6ff', sayur: '#5fb04a', sayurOld: '#8a8a3a', kuah: '#f2c46b', kuahOld: '#c98f3a',
};
const MCL = { top: 1330, back: 1500, budi: 250, ibu: 1350, rani: 830, mcB: [600, 1330], mcI: [1100, 1330], mcS: .72, strip: [860, 1330], fridge: [1720, 1500] };

// warna nasi: yel 0 = putih pulen, 1 = kuning, >1 menuju kerak cokelat
function nasiCol(yel) { return yel <= 1 ? mixC(MCP.rice, MCP.yel, clamp(yel)) : mixC(MCP.yel, MCP.crust, clamp(yel - 1)); }

// Isi magic com dilihat dari atas-depan (tutup terbuka). (x,y) = pusat bibir panci. o: { t, yel, dry 0..1 (retak + kerak tepi), steam, dent [dx,dy] (bekas centong) }
function drawPanciNasi(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, yel = o.yel || 0, dry = clamp(o.dry || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // badan magic com (bibir putih) + panci dalam
  ellipse(ctx, 0, 20, 300, 120); fillStroke(ctx, LISTRIK.cook, 8);
  ellipse(ctx, 0, 10, 250, 92); fillStroke(ctx, MCP.pot, 7);
  ellipse(ctx, 0, 22, 226, 76); ctx.fillStyle = MCP.potDk; ctx.fill();
  // permukaan nasi
  ctx.save(); ellipse(ctx, 0, 26, 222, 72); ctx.clip();
  ctx.fillStyle = nasiCol(yel); ctx.fillRect(-240, -60, 480, 180);
  if (dry > 0) { // kerak tepi
    ctx.save(); ctx.globalAlpha = dry; ellipse(ctx, 0, 26, 222, 72); ctx.lineWidth = 34; ctx.strokeStyle = nasiCol(Math.max(yel, 1) + .6); ctx.stroke(); ctx.restore();
  }
  const R = rng(7); for (let i = 0; i < 90; i++) { const a = R() * TAU, r = Math.sqrt(R()), gx = Math.cos(a) * r * 205, gy = 26 + Math.sin(a) * r * 62;
    ellipse(ctx, gx, gy, 11, 6, R() * 3); ctx.fillStyle = yel > .3 ? `rgba(150,90,20,${.12 + .1 * yel})` : 'rgba(180,170,140,.28)'; ctx.fill(); }
  if (dry > 0) { ctx.save(); ctx.globalAlpha = dry * .9; ctx.strokeStyle = 'rgba(110,60,20,.7)'; ctx.lineWidth = 4;
    [[[-120, 10], [-60, 30], [-20, 18], [40, 44]], [[60, -6], [100, 26], [160, 20]], [[-160, 50], [-100, 60], [-60, 80]]].forEach(p => { path(ctx, p, false); ctx.stroke(); }); ctx.restore(); }
  if (o.dent) { ellipse(ctx, o.dent[0], 26 + o.dent[1], 44, 14); ctx.fillStyle = 'rgba(90,50,10,.25)'; ctx.fill(); }
  ctx.restore();
  ellipse(ctx, 0, 26, 222, 72); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  if (o.steam > 0) for (let i = 0; i < 4; i++) { const p = (t * .4 + i * .25) % 1; puff(ctx, -120 + i * 80 + Math.sin(t * 2 + i) * 14, -20 - p * 260, 26 + p * 30, t, '#ffffff', i + 2, (1 - p) * .8 * o.steam); }
  ctx.restore();
}
// Centong nasi. (x,y) = ujung daun centong, rot = sudut (0 = gagang ke atas). o: { rice 0..1 (nasi menempel), yel }
function drawCentong(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -16, -330, 32, 210, 14); fillStroke(ctx, MCP.paddle, 6);
  ctx.beginPath(); ctx.moveTo(-60, -130); ctx.quadraticCurveTo(-70, 0, 0, 8); ctx.quadraticCurveTo(70, 0, 60, -130); ctx.quadraticCurveTo(0, -150, -60, -130); ctx.closePath(); fillStroke(ctx, MCP.paddle, 6);
  ctx.fillStyle = 'rgba(0,0,0,.06)'; ellipse(ctx, 0, -60, 34, 44); ctx.fill();
  if (o.rice > 0) { ctx.save(); ctx.globalAlpha = o.rice; ellipse(ctx, 0, -40, 46, 30); fillStroke(ctx, nasiCol(o.yel || 0), 4); ctx.restore(); }
  ctx.restore();
}
// Karung beras 5 kg. (x,y) = tengah dasar. o: { label, col, shine 0..1, t }
function drawKarung(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 170, 16); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  const b = () => { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-176, -200, -128, -360); ctx.lineTo(-90, -392); ctx.lineTo(-30, -366); ctx.lineTo(30, -392); ctx.lineTo(90, -366); ctx.lineTo(128, -360); ctx.quadraticCurveTo(176, -200, 150, 0); ctx.closePath(); };
  b(); ctx.fillStyle = MCP.sack; ctx.fill(); shadeShape(ctx, b, 1, .16, .3, [-176, -392, 352, 392]); b(); fillStroke(ctx, null, 7);
  rrect(ctx, -120, -270, 240, 150, 18); fillStroke(ctx, o.col || MCP.cheap, 6);
  text(ctx, 'BERAS', 0, -222, 40, '#fff', INK, 6); text(ctx, o.label || 'MURAH', 0, -160, o.label && o.label.length > 6 ? 40 : 48, '#fff', INK, 7);
  text(ctx, '5 kg', 0, -70, 34, INK, INK, 0);
  if (o.shine > 0) { ctx.save(); ctx.globalAlpha = o.shine; for (let i = 0; i < 3; i++) { const p = ((o.t || 0) * .8 + i / 3) % 1; drawStar4(ctx, -150 + i * 150, -380 + Math.sin(p * TAU) * 30, 26 * Math.sin(p * Math.PI)); } ctx.restore(); }
  ctx.restore();
}
function drawStar4(ctx, x, y, r) { if (r <= 0) return; ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr = i % 2 ? r * .32 : r; i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(rr, 0); } ctx.closePath(); fillStroke(ctx, '#fff3a8', 4); ctx.restore(); }
// Piring nasi (gundukan). (x,y) = tengah dasar. o: { yel, dry, steam, t, face }
function drawPiringNasi(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 200, 34); fillStroke(ctx, '#f7f7f2', 7); ellipse(ctx, 0, -4, 150, 22); ctx.fillStyle = 'rgba(0,0,0,.05)'; ctx.fill();
  const hp = () => { ctx.beginPath(); ctx.moveTo(-140, -6); ctx.quadraticCurveTo(-120, -150, 0, -156); ctx.quadraticCurveTo(120, -150, 140, -6); ctx.closePath(); };
  hp(); ctx.fillStyle = nasiCol(o.yel || 0); ctx.fill(); shadeShape(ctx, hp, 1, .12, .3, [-140, -156, 280, 150]);
  const R = rng(3); ctx.save(); hp(); ctx.clip(); for (let i = 0; i < 40; i++) { ellipse(ctx, -130 + R() * 260, -150 + R() * 140, 10, 6, R() * 3); ctx.fillStyle = (o.yel || 0) > .3 ? 'rgba(150,90,20,.18)' : 'rgba(180,170,140,.3)'; ctx.fill(); }
  if (o.dry > 0) { ctx.globalAlpha = o.dry; ctx.strokeStyle = 'rgba(110,60,20,.7)'; ctx.lineWidth = 4; path(ctx, [[-80, -60], [-30, -90], [20, -70], [70, -110]], false); ctx.stroke(); }
  ctx.restore(); hp(); fillStroke(ctx, null, 6);
  if (o.face) propFace(ctx, 0, -76, 140, o.face, { t });
  if (o.steam > 0) for (let i = 0; i < 3; i++) { const p = (t * .45 + i * .33) % 1; puff(ctx, -50 + i * 50 + Math.sin(t * 3 + i) * 12, -180 - p * 200, 18 + p * 22, t, '#ffffff', i + 4, (1 - p) * .8 * o.steam); }
  ctx.restore();
}
// Alat ukur listrik colok (watt meter). (x,y) = tengah dasar. o: { kwh '0,00', w '350 W', t, hot 0..1 (angka berkedip merah) }
function drawMeterColok(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const b = () => rrect(ctx, -110, -300, 220, 300, 30); b(); ctx.fillStyle = '#f4f2ec'; ctx.fill(); shadeShape(ctx, b, 1, .16, .3, [-110, -300, 220, 300]); b(); fillStroke(ctx, null, 7);
  rrect(ctx, -88, -272, 176, 128, 14); fillStroke(ctx, MCP.lcd, 5);
  const hot = clamp(o.hot || 0), col = hot > 0 && Math.sin((o.t || 0) * 14) > 0 ? lerpC(MCP.lcdTxt, '#ff5a4a', hot) : MCP.lcdTxt;
  text(ctx, o.kwh || '0,00', 0, -214, 62, col, INK, 0); text(ctx, 'kWh', 0, -166, 26, col, INK, 0);
  text(ctx, o.w || '0 W', 0, -112, 30, INK, INK, 0);
  for (const sx of [-30, 30]) { rrect(ctx, sx - 10, -70, 20, 40, 6); fillStroke(ctx, '#2a2f3e', 4); }
  ctx.restore();
}
// Dua batang listrik (MASAK vs NGANGETIN). Koordinat layar biasanya. (x,y) = dasar tengah. o: { a 0..1, b 0..1, win 0..1 (B menang, mahkota) }
function drawBarListrik(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -330, -620, 660, 700, 36); ctx.fillStyle = 'rgba(255,253,246,.94)'; ctx.fill(); fillStroke(ctx, null, 7);
  line(ctx, -270, -40, 270, -40, 6);
  const H = 480;
  [[-130, o.a || 0, MCP.barA, 'MASAK'], [130, o.b || 0, MCP.barB, 'NGANGETIN']].forEach(([bx, v, c, lb]) => {
    const h = H * clamp(v, 0, 1.2); if (h > 2) { rrect(ctx, bx - 70, -40 - h, 140, h, 14); fillStroke(ctx, c, 6); ctx.fillStyle = 'rgba(255,255,255,.3)'; rrect(ctx, bx - 56, -30 - h, 22, Math.max(0, h - 20), 10); ctx.fill(); }
    text(ctx, lb, bx, 30, lb.length > 6 ? 40 : 46, INK, INK, 0);
  });
  if (o.line > 0) { ctx.save(); ctx.globalAlpha = o.line; ctx.setLineDash([18, 14]); line(ctx, -230, -40 - H * (o.a || 0), 230, -40 - H * (o.a || 0), 6, '#3a4a78'); ctx.restore(); }
  if (o.win > 0) { ctx.save(); ctx.globalAlpha = o.win; burst(ctx, 130, -40 - H * clamp(o.b || 0, 0, 1.2) - 70, 70 * o.win, 9, '#ffd23a', 4); text(ctx, 'MENANG', 130, -40 - H * clamp(o.b || 0, 0, 1.2) - 60, 34, INK, INK, 0); ctx.restore(); }
  ctx.restore();
}
// Potongan magic com: panci dalam di atas pemanas yang menyala. (x,y) = tengah dasar. o: { t, heat 0..1, yel, vapor 0..1 }
function drawPotongMagic(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, heat = clamp(o.heat || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // badan luar (potongan)
  rrect(ctx, -300, -520, 600, 520, 60); fillStroke(ctx, LISTRIK.cook, 9);
  rrect(ctx, -262, -470, 524, 430, 40); ctx.fillStyle = '#5a5f73'; ctx.fill(); fillStroke(ctx, null, 6);
  // pemanas
  rrect(ctx, -200, -120, 400, 44, 18); fillStroke(ctx, lerpC('#6a4a3a', MCP.heat, heat), 6);
  if (heat > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -100, 10, 0, -100, 260); g.addColorStop(0, `rgba(255,120,40,${.65 * heat * (.85 + .15 * Math.sin(t * 5))})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -380, 600, 380); ctx.restore();
    for (let i = 0; i < 4; i++) { const p = (t * .7 + i / 4) % 1; ctx.save(); ctx.globalAlpha = heat * Math.sin(p * Math.PI); ctx.beginPath(); for (let j = 0; j <= 8; j++) { const yy = -130 - j * 12 - p * 40, xx = -150 + i * 100 + Math.sin(j * 1.2 + t * 6) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 8; ctx.strokeStyle = '#ff8a3a'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); } }
  // panci dalam + nasi
  ctx.beginPath(); ctx.moveTo(-220, -420); ctx.lineTo(-200, -150); ctx.quadraticCurveTo(-196, -128, -170, -128); ctx.lineTo(170, -128); ctx.quadraticCurveTo(196, -128, 200, -150); ctx.lineTo(220, -420); ctx.closePath(); fillStroke(ctx, MCP.pot, 7);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-212, -330); ctx.lineTo(-200, -150); ctx.quadraticCurveTo(-196, -136, -170, -136); ctx.lineTo(170, -136); ctx.quadraticCurveTo(196, -136, 200, -150); ctx.lineTo(212, -330); ctx.closePath(); ctx.fillStyle = nasiCol(o.yel || 0); ctx.fill();
  const R = rng(9); for (let i = 0; i < 60; i++) { ellipse(ctx, -190 + R() * 380, -320 + R() * 180, 10, 6, R() * 3); ctx.fillStyle = 'rgba(150,110,40,.2)'; ctx.fill(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-212, -330); ctx.lineTo(212, -330); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  if (o.vapor > 0) for (let i = 0; i < 6; i++) { const p = (t * .5 + i / 6) % 1; ctx.save(); ctx.globalAlpha = o.vapor * Math.sin(p * Math.PI); circle(ctx, -160 + i * 64 + Math.sin(t * 3 + i) * 10, -340 - p * 120, 12); fillStroke(ctx, MCP.vapor, 4); ctx.restore(); }
  // tutup
  rrect(ctx, -280, -560, 560, 70, 34); fillStroke(ctx, LISTRIK.lid, 8);
  ctx.restore();
}
// Dunia mikro: latar butiran nasi.
function butirBG(ctx, t, yel = 0) {
  const g = ctx.createLinearGradient(0, -400, 0, 2300); g.addColorStop(0, mixC('#2a2440', '#3a2618', clamp(yel))); g.addColorStop(1, mixC('#4a3a6a', '#6a4220', clamp(yel)));
  ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5000, 6000);
  const R = rng(4); for (let i = 0; i < 40; i++) { const x = -400 + R() * 1900, y = -200 + R() * 2300; ellipse(ctx, x, y, 60 + R() * 40, 34 + R() * 20, R() * 3); ctx.fillStyle = 'rgba(255,240,200,.07)'; ctx.fill(); }
}
// Butir nasi raksasa. (x,y) = pusat. o: { yel, dry 0..1 (keriput + menyusut), face, t, drops [titik air di dalam] }
function drawButir(ctx, x, y, s = 1, o = {}) {
  const dry = clamp(o.dry || 0), t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || -.35); ctx.scale(s * (1 - .12 * dry), s * (1 - .2 * dry));
  const b = () => { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, wob = dry * 10 * Math.sin(a * 9); const xx = Math.cos(a) * (300 + wob), yy = Math.sin(a) * (150 + wob * .6); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.closePath(); };
  b(); ctx.fillStyle = nasiCol(o.yel || 0); ctx.fill(); shadeShape(ctx, b, 1, .16, .3, [-300, -150, 600, 300]);
  if (o.drops > 0) { ctx.save(); b(); ctx.clip(); const R = rng(2); for (let i = 0; i < 14; i++) { const k = i / 14; if (k > o.drops) continue; circle(ctx, -220 + R() * 440, -90 + R() * 180, 16); fillStroke(ctx, MCP.vapor, 3); } ctx.restore(); }
  if (dry > 0) { ctx.save(); ctx.globalAlpha = dry; ctx.strokeStyle = 'rgba(110,60,20,.6)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 90, -110); ctx.quadraticCurveTo(-180 + i * 90, 0, -210 + i * 90, 110); ctx.stroke(); } ctx.restore(); }
  b(); fillStroke(ctx, null, 8);
  ctx.restore();
  if (o.face) propFace(ctx, x, y + 6, 230 * s, o.face, { t });
}
// Titik uap air terbang. (x,y) = pusat.
function drawUapAir(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x, y - r * 1.5); ctx.quadraticCurveTo(x + r, y - r * .2, x, y + r); ctx.quadraticCurveTo(x - r, y - r * .2, x, y - r * 1.5); ctx.closePath(); fillStroke(ctx, MCP.vapor, Math.max(3, r * .18)); ctx.restore(); }
// Panci sayur (lodeh) tanpa tutup, isi segar -> layu. (x,y) = tengah dasar. o: { old 0..1, steam, t }
function drawPanciSayur(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, old = clamp(o.old || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawPot(ctx, 0, 0, 1, { lid: false, t, shadow: true });
  ctx.save(); ellipse(ctx, 0, -196, 140, 18); ctx.clip(); ctx.fillStyle = mixC(MCP.kuah, MCP.kuahOld, old); ctx.fillRect(-150, -220, 300, 50);
  for (let i = 0; i < 7; i++) { ellipse(ctx, -110 + i * 36, -198 + (i % 2) * 4, 22 * (1 - .3 * old), 9, i); fillStroke(ctx, mixC(MCP.sayur, MCP.sayurOld, old), 3); } ctx.restore();
  if (o.steam > 0) for (let i = 0; i < 3; i++) { const p = (t * .45 + i * .33) % 1; puff(ctx, -60 + i * 60, -240 - p * 220, 22 + p * 26, t, '#ffffff', i + 2, (1 - p) * .8 * o.steam); }
  ctx.restore();
}

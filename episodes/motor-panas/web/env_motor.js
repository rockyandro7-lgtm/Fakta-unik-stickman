// ---------- Aset episode "Motor dipanasin 15 menit" (10-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet MTP terkunci, tata letak MTL terkunci. Latar datar satu skala.
// Set: garasi rumah + halaman (garasiBG), jalan (jalanBG dari env_ac), papan tulis (papanBG dari env_ac).
const MTP = {
  sky0: '#a9dcff', sky1: '#fff1d2', wall: '#f3e6cf', wallDk: '#dccbb0', gIn0: '#8f8a82', gIn1: '#b9b2a6', door: '#8a8f99', doorDk: '#6d727d',
  floor: '#c9c4bb', floorLn: 'rgba(90,80,70,.18)', pave: '#d8cfbf', fence: '#3a7f6a', fenceDk: '#2a5f4f', roof: '#c9563f', roofDk: '#9c3b2a',
  motB: '#2f9b5a', motBDk: '#1f6f3e', motR: '#f28c38', motRDk: '#c06a20', helmB: '#2f9b5a', helmR: '#ef8aa8', smoke: '#d9dde4',
  bensin: '#b7d84a', bensinDk: '#86a82c', glass: 'rgba(220,240,255,.55)', rack: '#a87444', rackDk: '#8a5a34',
  gauge: '#2b2f3a', gaugeFace: '#f6f1e8', cold: '#3a8bff', hot: '#ff5a3a', chip: '#2c3a4f', chipLn: '#7ff3ff',
};
const MTL = { ground: 1560, gWall: [-300, 880], gTop: 700, motB: [700, 1560], motR: [1200, 1560], ms: .9, rs: 430, road: 1530 };

// ===== Garasi + halaman (dunia, datar). o: { light 0..1 }
function garasiBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const P = MTP, G = MTL.ground, [g0, g1] = MTL.gWall;
  const sk = ctx.createLinearGradient(0, -400, 0, G); sk.addColorStop(0, P.sky0); sk.addColorStop(1, P.sky1); ctx.fillStyle = sk; ctx.fillRect(-3000, -3000, 9000, G + 3000);
  // rumah tetangga jauh + pagar halaman
  for (let i = 0; i < 8; i++) { const bx = 1000 + i * 330, bh = 260 + (i % 3) * 70; rrect(ctx, bx, G - 300 - bh, 280, bh + 100, 8); fillStroke(ctx, i % 2 ? '#f6d7b8' : '#e9e0f3', 6);
    path(ctx, [[bx - 20, G - 300 - bh + 4], [bx + 140, G - 400 - bh], [bx + 300, G - 300 - bh + 4]]); fillStroke(ctx, P.roof, 6); }
  ctx.fillStyle = '#8ccf74'; ctx.fillRect(900, G - 220, 5000, 220);
  rrect(ctx, 900, G - 330, 5000, 22, 6); fillStroke(ctx, P.fence, 6);
  for (let x = 940; x < 5800; x += 56) { rrect(ctx, x, G - 360, 18, 360, 6); fillStroke(ctx, P.fence, 5); }
  // tembok rumah + atap
  ctx.fillStyle = P.wall; ctx.fillRect(-3000, -3000, 3000 + g1 + 60, G + 3000);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let y = -300; y < G; y += 120) ctx.fillRect(-3000, y, 3000 + g1 + 60, 5);
  line(ctx, g1 + 60, -3000, g1 + 60, G, 8);
  rrect(ctx, -3000, g0 * 0 + 330, 3000 + g1 + 160, 70, 0); fillStroke(ctx, P.roof, 8); ctx.fillStyle = P.roofDk; ctx.fillRect(-3000, 384, 3000 + g1 + 156, 12);
  // ruang garasi
  const gi = ctx.createLinearGradient(0, MTL.gTop, 0, G); gi.addColorStop(0, P.gIn0); gi.addColorStop(1, P.gIn1);
  rrect(ctx, g0, MTL.gTop, g1 - g0, G - MTL.gTop, 0); ctx.fillStyle = gi; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 4; for (let y = MTL.gTop + 60; y < G; y += 70) { ctx.beginPath(); ctx.moveTo(g0, y); ctx.lineTo(g1, y); ctx.stroke(); }
  // rak + helm cadangan + kalender
  rrect(ctx, g0 + 60, 1020, 300, 18, 6); fillStroke(ctx, P.rack, 5);
  [[g0 + 100, '#e8453c'], [g0 + 180, '#3a7bd5'], [g0 + 260, '#ffd23a']].forEach(([x, c]) => { rrect(ctx, x, 960, 50, 60, 10); fillStroke(ctx, c, 5); });
  rrect(ctx, g0 + 420, 880, 160, 190, 10); fillStroke(ctx, '#fffdf6', 6); ctx.fillStyle = '#e8453c'; ctx.fillRect(g0 + 426, 886, 148, 40); text(ctx, o.hari || 'SENIN', g0 + 500, 990, 30, INK, INK, 0);
  // pintu gulung terangkat
  rrect(ctx, g0 - 20, MTL.gTop - 60, g1 - g0 + 40, 80, 10); fillStroke(ctx, P.door, 7);
  for (let x = g0; x < g1; x += 60) line(ctx, x, MTL.gTop - 50, x, MTL.gTop + 10, 3, P.doorDk);
  // kusen
  line(ctx, g0, MTL.gTop, g0, G, 10); line(ctx, g1, MTL.gTop, g1, G, 10);
  // lantai garasi + paving halaman
  ctx.fillStyle = P.floor; ctx.fillRect(-3000, G, 3000 + g1, 1600); ctx.fillStyle = P.pave; ctx.fillRect(g1, G, 6000, 1600);
  ctx.strokeStyle = P.floorLn; ctx.lineWidth = 4; for (let x = g1; x < 6000; x += 120) { ctx.beginPath(); ctx.moveTo(x, G); ctx.lineTo(x - 80, G + 900); ctx.stroke(); }
  line(ctx, -3000, G, 6000, G, 7);
  if (o.light !== 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,245,200,.14)'; path(ctx, [[g1, MTL.gTop], [g1 + 300, MTL.gTop], [g1 - 200, G + 300], [g1 - 700, G + 300]]); ctx.fill(); ctx.restore(); }
}

// ===== Motor matic (tampak samping, menghadap kanan). (x,y) = tanah di tengah.
// o: { col, colDk, wheel (sudut), bounce, idle 0..1 (getar mesin nyala), t, smoke 0..1, sputter 0..1 (batuk), face }
// Knalpot di (x - 280*s, y - 150*s). Tangki/mesin di (x - 40*s, y - 120*s).
function drawMotorM(ctx, x, y, s = 1, o = {}) {
  const P = MTP, wa = o.wheel || 0, t = o.t || 0, idle = o.idle || 0, sh = idle ? Math.sin(t * 55) * 2.2 * idle : 0;
  ctx.save(); ctx.translate(x, y + (o.bounce || 0)); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 260, 20); ctx.fillStyle = 'rgba(20,20,30,.25)'; ctx.fill();
  const wheel = (wx) => { circle(ctx, wx, -62, 62); fillStroke(ctx, ACP.tire, 8); circle(ctx, wx, -62, 34); fillStroke(ctx, '#cfd5df', 6);
    for (let k = 0; k < 5; k++) { const a = wa + k / 5 * TAU; line(ctx, wx, -62, wx + Math.cos(a) * 30, -62 + Math.sin(a) * 30, 5, '#8a909c'); } circle(ctx, wx, -62, 8); fillStroke(ctx, INK, 0); };
  wheel(-170); wheel(170);
  ctx.translate(0, sh);
  // mesin di bawah jok
  rrect(ctx, -120, -110, 130, 60, 18); fillStroke(ctx, '#6d727d', 7);
  ctx.beginPath(); ctx.moveTo(-250, -110); ctx.quadraticCurveTo(-250, -175, -190, -185); ctx.lineTo(10, -185); ctx.quadraticCurveTo(40, -185, 40, -150); ctx.lineTo(40, -105); ctx.lineTo(95, -105);
  ctx.lineTo(120, -230); ctx.quadraticCurveTo(140, -250, 165, -235); ctx.lineTo(205, -110); ctx.quadraticCurveTo(170, -95, 130, -95); ctx.lineTo(-90, -95); ctx.quadraticCurveTo(-200, -80, -250, -110); ctx.closePath();
  fillStroke(ctx, o.col || P.motB, 9);
  ctx.save(); ctx.clip(); ctx.fillStyle = o.colDk || P.motBDk; ctx.fillRect(-260, -125, 480, 40); ctx.restore();
  rrect(ctx, -195, -212, 200, 38, 18); fillStroke(ctx, '#2b2b33', 7);
  line(ctx, 150, -240, 170, -330, 14, '#3a3f4c'); line(ctx, 120, -330, 215, -335, 14, INK);
  ellipse(ctx, 200, -250, 22, 30, -.3); fillStroke(ctx, '#fff7c4', 6);
  // knalpot
  rrect(ctx, -300, -168, 120, 34, 14); fillStroke(ctx, '#9aa1ad', 6); circle(ctx, -300, -151, 12); fillStroke(ctx, '#2b2b33', 4);
  if (o.face) propFace(ctx, 120, -165, 90, o.face, { t });
  ctx.restore();
  // asap knalpot (dunia)
  const sm = o.smoke || 0, sp = o.sputter || 0;
  if (sm > 0) for (let i = 0; i < 6; i++) { const p = (t * .8 + i / 6) % 1; puff(ctx, x - 300 * s - p * 200 * s, y - 150 * s - p * 330 * s + Math.sin(t * 3 + i) * 14, (18 + p * 64) * s, t, P.smoke, i + 3, (1 - p) * .8 * sm); }
  if (sp > 0) for (let i = 0; i < 3; i++) { const p = ((t * 1.6 + i / 3) % 1); puff(ctx, x - 300 * s - p * 140 * s, y - 150 * s - p * 60 * s, (26 + p * 40) * s, t, '#6d727d', i + 9, (1 - p) * sp); }
}
// Topi helm (hat kustom drawStick) dengan warna sendiri.
const hatHelmM = col => (ctx, hx, hy, hr, lw) => {
  ctx.beginPath(); ctx.arc(hx, hy - hr * .05, hr * 1.12, Math.PI * 1.02, -.02); ctx.lineTo(hx + hr * 1.1, hy + hr * .1); ctx.lineTo(hx - hr * 1.1, hy + hr * .1); ctx.closePath();
  fillStroke(ctx, col, lw); ctx.beginPath(); ctx.moveTo(hx + hr * .2, hy - hr * .2); ctx.lineTo(hx + hr * 1.25, hy - hr * .15); ctx.lineWidth = lw * 1.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, hx - hr * .4, hy - hr * .7, hr * .3, hr * .1, -.4); ctx.fill();
};
// Botol bensin eceran 1 liter. (x,y) = dasar tengah. o: { level 0..1, rot }
function drawBotolBensin(ctx, x, y, s = 1, o = {}) {
  const P = MTP, lv = o.level == null ? 1 : clamp(o.level); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const b = () => { ctx.beginPath(); ctx.moveTo(-38, 0); ctx.lineTo(-40, -150); ctx.quadraticCurveTo(-40, -190, -16, -205); ctx.lineTo(-14, -240); ctx.lineTo(14, -240); ctx.lineTo(16, -205); ctx.quadraticCurveTo(40, -190, 40, -150); ctx.lineTo(38, 0); ctx.closePath(); };
  b(); ctx.fillStyle = P.glass; ctx.fill();
  if (lv > 0) { ctx.save(); b(); ctx.clip(); ctx.fillStyle = P.bensin; ctx.fillRect(-50, -200 * lv, 100, 210); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-28, -200 * lv, 10, 200 * lv); ctx.restore(); }
  b(); fillStroke(ctx, null, 6); rrect(ctx, -17, -262, 34, 24, 6); fillStroke(ctx, '#e8453c', 5);
  ctx.restore();
}
// Rak bensin eceran + papan "BENSIN". (x,y) = dasar tengah.
function drawRakBensin(ctx, x, y, s = 1, o = {}) {
  const P = MTP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-190, 190]) line(ctx, sx, 0, sx, -560, 14, P.rackDk);
  for (const yy of [-180, -380]) { rrect(ctx, -210, yy, 420, 22, 6); fillStroke(ctx, P.rack, 6); for (let i = 0; i < 5; i++) if (!(o.taken && yy === -180 && i === 2)) drawBotolBensin(ctx, -150 + i * 75, yy, .62, {}); }
  rrect(ctx, -170, -660, 340, 100, 14); fillStroke(ctx, '#fffdf6', 7); text(ctx, 'BENSIN', 0, -600, 52, '#e8453c', INK, 0);
  ctx.restore();
}
// Indikator bensin E-F. (x,y) = pusat. o: { v 0..1, label, blink 0..1, t }
function drawFuelGauge(ctx, x, y, s = 1, o = {}) {
  const P = MTP, v = clamp(o.v == null ? 1 : o.v); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -150, 340, 230, 34); fillStroke(ctx, P.gauge, 8);
  ctx.beginPath(); ctx.arc(0, 30, 130, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 22; ctx.strokeStyle = P.gaugeFace; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 30, 130, Math.PI * 1.15, Math.PI * 1.27); ctx.strokeStyle = '#e8453c'; ctx.stroke();
  text(ctx, 'E', -118, -30, 34, '#fff', INK, 0); text(ctx, 'F', 118, -30, 34, '#fff', INK, 0);
  const a = Math.PI * (1.17 + .66 * v); line(ctx, 0, 30, Math.cos(a) * 122, 30 + Math.sin(a) * 122, 10, v < .12 ? '#ff5a3a' : '#ffd23a'); circle(ctx, 0, 30, 14); fillStroke(ctx, '#fff', 4);
  const bl = (o.blink || 0) * (Math.sin((o.t || 0) * 12) > 0 ? 1 : .2); if (bl > 0) { circle(ctx, 0, -40, 18); fillStroke(ctx, `rgba(255,90,58,${bl})`, 4); }
  if (o.label) text(ctx, o.label, 0, 56, 34, '#fff', INK, 0);
  ctx.restore();
}
// Stopwatch. (x,y) = pusat. o: { sec (detik berjalan), label, col }
function drawStopwatch(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -22, -150, 44, 36, 8); fillStroke(ctx, '#c9ccd6', 6);
  circle(ctx, 0, 0, 120); fillStroke(ctx, o.col || '#e8453c', 9); circle(ctx, 0, 0, 96); fillStroke(ctx, '#fffdf6', 5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, Math.cos(a) * 78, Math.sin(a) * 78, Math.cos(a) * 90, Math.sin(a) * 90, i % 3 ? 3 : 6); }
  const a = ((o.sec || 0) / 60) * TAU - Math.PI / 2; line(ctx, 0, 0, Math.cos(a) * 80, Math.sin(a) * 80, 7, '#e8453c'); circle(ctx, 0, 0, 10); fillStroke(ctx, INK, 0);
  if (o.label) { rrect(ctx, -96, 120, 192, 66, 16); fillStroke(ctx, '#fff', 6); text(ctx, o.label, 0, 154, 44, INK, INK, 0); }
  ctx.restore();
}
// Termometer mesin (vertikal). (x,y) = bola bawah. o: { v 0..1, label }
function drawTermoMesin(ctx, x, y, s = 1, o = {}) {
  const P = MTP, v = clamp(o.v || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -34, -420, 68, 420, 34); fillStroke(ctx, '#fffdf6', 7);
  const col = lerpC(P.cold, P.hot, v); rrect(ctx, -16, -60 - 330 * v, 32, 60 + 330 * v, 16); ctx.fillStyle = col; ctx.fill();
  circle(ctx, 0, 0, 58); fillStroke(ctx, col, 7);
  for (let i = 0; i < 6; i++) line(ctx, 22, -80 - i * 60, 44, -80 - i * 60, 4);
  if (o.label) text(ctx, o.label, 0, 110, 40, '#fff', INK, 7);
  ctx.restore();
}
// Diagram mesin injeksi (papan). (x,y) = tengah dasar silinder. o: { t, temp 0..1 (sensor), spray 0..1, think 0..1 (ECU bekerja), cold }
function drawMesinDiagram(ctx, x, y, s = 1, o = {}) {
  const P = MTP, t = o.t || 0, temp = clamp(o.temp || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // silinder + piston
  rrect(ctx, -170, -520, 340, 520, 24); fillStroke(ctx, '#cfd5df', 9); rrect(ctx, -130, -480, 260, 460, 14); ctx.fillStyle = '#3a3f4c'; ctx.fill();
  const py = -150 + Math.sin(t * 6) * 60; rrect(ctx, -124, py, 248, 120, 12); fillStroke(ctx, '#9aa1ad', 6); line(ctx, 0, py + 120, 0, 0, 16, '#6d727d');
  // ruang bakar + semprotan bensin
  const sp = clamp(o.spray || 0); if (sp > 0) for (let i = 0; i < 14; i++) { const r = rng(i + 1), p = (t * 2 + r()) % 1; ctx.save(); ctx.globalAlpha = sp * (1 - p); circle(ctx, 40 - p * (40 + r() * 120), -470 + p * (150 + r() * 140), 9 + r() * 6); ctx.fillStyle = P.bensin; ctx.fill(); ctx.restore(); }
  // injektor (kanan atas)
  ctx.save(); ctx.translate(90, -540); ctx.rotate(.5); rrect(ctx, -26, -150, 52, 160, 14); fillStroke(ctx, '#e8e2d6', 7); rrect(ctx, -12, 6, 24, 30, 6); fillStroke(ctx, '#6d727d', 5); ctx.restore();
  text(ctx, 'INJEKTOR', 260, -700, 34, '#fff', INK, 0);
  // sensor suhu (kiri) + kabel ke ECU
  ctx.save(); ctx.translate(-170, -260); rrect(ctx, -90, -30, 90, 60, 14); fillStroke(ctx, lerpC(P.cold, P.hot, temp), 6); ctx.restore();
  text(ctx, 'SENSOR', -260, -330, 34, '#fff', INK, 0);
  const ex = -320, ey = -820, think = clamp(o.think || 0);
  ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = P.chipLn; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 60 * think;
  ctx.beginPath(); ctx.moveTo(-260, -260); ctx.lineTo(-330, -260); ctx.lineTo(-330, ey + 70); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ex + 110, ey); ctx.lineTo(150, ey); ctx.lineTo(150, -700); ctx.stroke(); ctx.restore();
  // ECU (otak kecil)
  rrect(ctx, ex - 110, ey - 70, 220, 140, 20); fillStroke(ctx, P.chip, 8);
  for (let i = 0; i < 5; i++) { line(ctx, ex - 80 + i * 40, ey - 70, ex - 80 + i * 40, ey - 92, 6, '#c9ccd6'); line(ctx, ex - 80 + i * 40, ey + 70, ex - 80 + i * 40, ey + 92, 6, '#c9ccd6'); }
  propFace(ctx, ex, ey + 4, 130, o.face || { eyes: 'normal', mouth: 'smile' }, { t });
  ctx.restore();
}
// Hari di kalender sobek (layar). (x,y) = pusat.
function drawKalenderHari(ctx, x, y, s, label, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * (.7 + .3 * easeOut(k)), s * (.7 + .3 * easeOut(k))); ctx.globalAlpha *= clamp(k * 2);
  rrect(ctx, -170, -130, 340, 260, 22); fillStroke(ctx, '#fffdf6', 8); ctx.fillStyle = '#e8453c'; rrect(ctx, -164, -124, 328, 70, [16, 16, 0, 0]); ctx.fill();
  for (const sx of [-90, 90]) { circle(ctx, sx, -128, 14); fillStroke(ctx, '#c9ccd6', 5); }
  text(ctx, label, 0, 34, label.length > 6 ? 58 : 70, INK, INK, 0); ctx.restore();
}
// Garis suara (halus/kasar). (x,y) = kiri tengah, w lebar. o: { rough 0..1, t, col }
function drawGelombangSuara(ctx, x, y, w, o = {}) {
  const t = o.t || 0, r = o.rough || 0; ctx.save(); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = o.col || '#7ff3ff'; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const u = i / 80, xx = x + u * w, yy = y + Math.sin(u * 18 - t * 8) * 26 + r * Math.sin(u * 97 + t * 30) * 40 * Math.sin(u * 7); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
  ctx.stroke(); ctx.restore();
}
// Bangku plastik (analogi duduk diam). (x,y) = dasar tengah.
function drawBangku(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-80, 80]) line(ctx, sx, 0, sx * .8, -200, 14, '#e8453c');
  rrect(ctx, -110, -230, 220, 40, 14); fillStroke(ctx, '#ff6a5a', 7); ctx.restore();
}

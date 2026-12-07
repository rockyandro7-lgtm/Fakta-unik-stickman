// ---------- Aset episode "Garam biar air cepat mendidih" (7-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet GMP terkunci, tata letak GML terkunci. Dapur = dapurBack/dapurMeja (env_listrik) + drawStove (env_kerupuk).
const GMP = {
  water: '#aee0ff', waterDk: '#6fbbe8', boil: '#e4f5ff', foam: '#ffffff', pot: '#d7dde9', potDk: '#9aa5bd', potB: '#e85a4f', potBDk: '#b23b33',
  salt: '#ffffff', saltSh: '#d9e2ee', jar: 'rgba(220,240,255,.55)', jarLid: '#e5392f', label: '#fffaf0',
  tv: '#2b2f3e', pitch: '#3fae5a', pitchDk: '#2f8a46', mi: '#f6d36b', miDk: '#d9a93a', bowl: '#ffffff', bowlRim: '#e5392f',
  hot: '#ff6a3a', hotDk: '#d13d1a', mikro: '#1d5d9c', mikroDk: '#123f72', mol: 'rgba(200,235,255,.5)', bub: '#e8f7ff',
};
// Tata letak dapur (terkunci). Tokoh y = 1500 (s 600), meja 1330.
const GML = { top: 1330, back: 1500, budi: 300, rani: 1400, stoveB: [680, 1330], stoveR: [1180, 1330], potB: [680, 1215], potR: [1180, 1215], potS: .72,
  jar: [445, 1330], tv: [-150, 880] };

// Panci air. (x,y) = dasar tengah. o: { t, boil 0..1 (mendidih penuh), burst 0..1 (letupan buih sesaat), lid (0/1), rattle 0..1 (tutup bergetar), steam, salt 0..1 (garam mengendap), red (panci Budi merah) }
function drawPanciAir(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, b = clamp(o.boil || 0), bu = clamp(o.burst || 0), red = !!o.red;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx, 1); rrect(ctx, 150, -150, 60, 24, 12); fillStroke(ctx, '#38405a', 6); ctx.restore(); }
  const body = () => rrect(ctx, -160, -180, 320, 180, [6, 6, 30, 30]);
  body(); const gg = ctx.createLinearGradient(-160, 0, 160, 0); gg.addColorStop(0, red ? '#ff8a7a' : '#eef2fa'); gg.addColorStop(1, red ? GMP.potBDk : GMP.potDk); ctx.fillStyle = gg; ctx.fill(); body(); fillStroke(ctx, null, 7);
  rrect(ctx, -126, -160, 26, 120, 12); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
  ellipse(ctx, 0, -180, 160, 30); fillStroke(ctx, red ? '#ffb3a8' : '#eef2fa', 7);
  if (!o.lid) {
    ctx.save(); ellipse(ctx, 0, -178, 148, 24); ctx.clip(); ctx.fillStyle = lerpC(GMP.water, GMP.boil, Math.max(b, bu)); ctx.fillRect(-160, -210, 320, 60);
    const n = Math.round(24 * b + 40 * bu), r = rng(3);
    for (let i = 0; i < n; i++) { const bx = (r() - .5) * 280, by = -178 + (r() - .5) * 38, ph = (t * (2.4 + r() * 1.6) + r()) % 1; circle(ctx, bx, by, 4 + (9 + 6 * bu) * ph); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${(1 - ph) * .95})`; ctx.stroke(); }
    if (o.salt > 0) { ctx.globalAlpha = .5 * clamp(o.salt); for (let i = 0; i < 26; i++) { const q = rng(40 + i); circle(ctx, (q() - .5) * 240, -172 + q() * 12, 4); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.globalAlpha = 1; }
    ctx.restore();
    // buih meluap (kubah gelembung di atas permukaan)
    if (bu > 0) { const r2 = rng(9); for (let i = 0; i < 26; i++) { const ax = (r2() - .5) * 270, h = (20 + r2() * 90) * bu, rr = (12 + r2() * 20) * (.5 + .5 * bu), wob = Math.sin(t * 14 + i) * 4;
      circle(ctx, ax + wob, -186 - h * (1 - Math.abs(ax) / 200), rr); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(111,187,232,.9)'; ctx.stroke(); } }
  } else {
    const rt = clamp(o.rattle || 0), jig = rt ? Math.sin(t * 38) * 7 * rt : 0, tilt = rt ? Math.sin(t * 29) * .05 * rt : 0;
    ctx.save(); ctx.translate(0, -186 - Math.abs(jig)); ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(-158, 0); ctx.quadraticCurveTo(-150, -70, 0, -74); ctx.quadraticCurveTo(150, -70, 158, 0); ctx.closePath(); fillStroke(ctx, red ? '#ff8a7a' : '#dfe5f1', 7);
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(40,50,90,.14)'; ctx.fillRect(40, -90, 130, 100); ctx.restore();
    circle(ctx, 0, -84, 16); fillStroke(ctx, '#38405a', 6);
    ctx.restore();
    if (rt > 0) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const p = (t * 1.6 + i * .33) % 1; puff(ctx, sx * (150 + p * 60), -190 - p * 80, 12 + p * 20, t, '#ffffff', i + 5, (1 - p) * .85 * rt); }
  }
  if (o.steam > 0) for (let i = 0; i < 5; i++) { const p = (t * .5 + i * .21) % 1; puff(ctx, (i - 2) * 50 + Math.sin(t * 3 + i * 2) * 14, (o.lid ? -280 : -230) - p * 260, 24 + p * 36, t, '#ffffff', i + 3, (1 - p) * .85 * Math.min(1, o.steam)); }
  ctx.restore();
  if (o.face) propFace(ctx, x, y - 80 * s, 130 * s, o.face, { t });
}
// Toples garam kaca. (x,y) = dasar. o: { level 0..1, open (tutup dilepas) }
function drawGaramToples(ctx, x, y, s = 1, o = {}) {
  const lv = o.level == null ? .8 : clamp(o.level);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 78, 10); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const body = () => rrect(ctx, -70, -190, 140, 190, 26);
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = '#eef6ff'; ctx.fillRect(-70, -190, 140, 190);
  const top = -14 - 160 * lv; ctx.fillStyle = GMP.salt; ctx.fillRect(-70, top, 140, 200); const q = rng(4); for (let i = 0; i < 40; i++) { circle(ctx, (q() - .5) * 130, top + 6 + q() * (-top - 10), 3); ctx.fillStyle = GMP.saltSh; ctx.fill(); }
  ctx.restore(); body(); fillStroke(ctx, null, 7);
  rrect(ctx, -50, -120, 100, 52, 8); fillStroke(ctx, GMP.label, 5); text(ctx, 'GARAM', 0, -94, 22, INK, INK, 0);
  rrect(ctx, -46, -172, 18, 90, 9); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
  if (!o.open) { rrect(ctx, -60, -222, 120, 36, 10); fillStroke(ctx, GMP.jarLid, 7); }
  ctx.restore();
}
// Butiran garam yang ditabur dari tangan (h) ke titik jatuh (to). k 0..1 = progres hujan garam.
function garamJatuh(ctx, h, to, k, t, n = 30) {
  if (k <= 0) return; const q = rng(11);
  for (let i = 0; i < n; i++) { const d = q() * .5, p = clamp((k - d) / .5); if (p <= 0 || p >= 1) continue;
    const px = lerp(h[0], to[0] + (q() - .5) * 180, p), py = lerp(h[1], to[1], p * p); ctx.save(); ctx.translate(px, py); ctx.rotate(q() * 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(-6, -6, 12, 12); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(-6, -6, 12, 12); ctx.restore(); }
}
// Segenggam garam di tangan (gundukan putih kecil)
function garamGenggam(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-34, 6); ctx.quadraticCurveTo(-26, -30, 0, -32); ctx.quadraticCurveTo(26, -30, 34, 6); ctx.closePath(); fillStroke(ctx, '#fff', 5);
  const q = rng(7); for (let i = 0; i < 6; i++) { circle(ctx, (q() - .5) * 40, -6 - q() * 18, 3); ctx.fillStyle = GMP.saltSh; ctx.fill(); } ctx.restore();
}
// TV dinding: siaran bola dengan hitung mundur. o: { t, sec (detik tersisa), live }
function drawTVBola(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, sec = Math.max(0, Math.ceil(o.sec == null ? 300 : o.sec));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -250, -160, 500, 320, 22); fillStroke(ctx, GMP.tv, 8);
  ctx.save(); rrect(ctx, -226, -138, 452, 252, 10); ctx.clip();
  ctx.fillStyle = GMP.pitch; ctx.fillRect(-226, -138, 452, 252); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? GMP.pitchDk : GMP.pitch; ctx.fillRect(-226 + i * 76, -138, 76, 252); }
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.moveTo(0, -138); ctx.lineTo(0, 114); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -12, 50, 0, TAU); ctx.stroke();
  const bb = Math.abs(Math.sin(t * 5)) * 10; circle(ctx, 0, -14 - bb, 20); fillStroke(ctx, '#fff', 4); star5(ctx, 0, -14 - bb, 8, 0, INK);
  rrect(ctx, -210, -126, 190, 46, 8); ctx.fillStyle = 'rgba(20,20,40,.85)'; ctx.fill(); text(ctx, 'KICK OFF', -115, -103, 26, '#fff', INK, 0);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0');
  rrect(ctx, 30, -126, 180, 46, 8); ctx.fillStyle = '#e5392f'; ctx.fill(); text(ctx, mm + ':' + ss, 120, -103, 32, '#fff', INK, 0);
  ctx.restore();
  rrect(ctx, -40, 160, 80, 26, 6); fillStroke(ctx, GMP.tv, 6);
  ctx.restore();
}
// Mangkok mi. o: { mi 0..1, steam, salt (taburan garam berlebih), face }
function drawMangkokMi(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 120, 12); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  if (o.mi > 0) { ctx.save(); ellipse(ctx, 0, -120, 128, 26); ctx.clip(); ctx.fillStyle = '#f3c873'; ctx.fillRect(-130, -150, 260, 60);
    ctx.lineWidth = 6; ctx.strokeStyle = GMP.miDk; for (let i = 0; i < 9; i++) { ctx.beginPath(); for (let k = 0; k <= 12; k++) { const xx = -120 + k * 20, yy = -132 + i * 4 + Math.sin(k * 1.3 + i * 2) * 6; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    if (o.salt) { const q = rng(2); for (let i = 0; i < 30; i++) { ctx.fillStyle = '#fff'; ctx.fillRect((q() - .5) * 200, -135 + q() * 20, 7, 7); } }
    ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-130, -120); ctx.lineTo(130, -120); ctx.quadraticCurveTo(120, -10, 50, -6); ctx.lineTo(-50, -6); ctx.quadraticCurveTo(-120, -10, -130, -120); ctx.closePath(); fillStroke(ctx, GMP.bowl, 7);
  ctx.lineWidth = 8; ctx.strokeStyle = GMP.bowlRim; ctx.beginPath(); ctx.moveTo(-122, -92); ctx.quadraticCurveTo(0, -80, 122, -92); ctx.stroke();
  rrect(ctx, -44, -10, 88, 14, 6); fillStroke(ctx, '#eee', 5);
  if (o.steam > 0) for (let i = 0; i < 3; i++) { const p = (t * .5 + i * .33) % 1; puff(ctx, (i - 1) * 50, -150 - p * 200, 18 + p * 26, t, '#ffffff', i + 3, (1 - p) * .8 * o.steam); }
  ctx.restore();
  if (o.face) propFace(ctx, x, y - 60 * s, 120 * s, o.face, { t });
}
// Termometer didih. (x,y) = dasar bola. o: { level 0..1 (tinggi cairan), mark 0..1 (posisi garis didih), label, markLabel, col }
function drawTermoDidih(ctx, x, y, s = 1, o = {}) {
  const lv = clamp(o.level || 0), mk = o.mark == null ? .7 : o.mark, H0 = 760;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -46, -H0 - 40, 92, H0, 46); fillStroke(ctx, '#f4f8ff', 8);
  circle(ctx, 0, -10, 70); fillStroke(ctx, o.col || '#e43b3b', 8);
  ctx.save(); rrect(ctx, -46, -H0 - 40, 92, H0, 46); ctx.clip(); const hh = (H0 - 60) * lv; ctx.fillStyle = o.col || '#e43b3b'; ctx.fillRect(-46, -60 - hh, 92, hh + 30); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-30, -H0 - 20, 14, H0 - 40); ctx.restore();
  rrect(ctx, -46, -H0 - 40, 92, H0, 46); fillStroke(ctx, null, 8);
  for (let i = 1; i < 10; i++) line(ctx, 46, -60 - (H0 - 60) * i / 10, 68, -60 - (H0 - 60) * i / 10, 5);
  const my = -60 - (H0 - 60) * mk; line(ctx, -80, my, 110, my, 9, '#2f6fe0'); if (o.markLabel) text(ctx, o.markLabel, 120, my, 40, '#2f6fe0', INK, 0, 'Poppins', 700, 'left');
  if (o.label) text(ctx, o.label, 0, 120, 64, '#fff', INK, 12);
  ctx.restore();
}
// ---- dunia mikro: air di sekitar butir garam
function airMikroBG(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, GMP.mikro); g.addColorStop(1, GMP.mikroDk); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const q = rng(21); for (let i = 0; i < 70; i++) { const x = q() * W, y = ((q() * H) + t * (10 + q() * 20)) % H; ctx.save(); ctx.translate(x, y); ctx.rotate(q() * 6 + t * .3);
    circle(ctx, 0, 0, 10); ctx.fillStyle = GMP.mol; ctx.fill(); circle(ctx, -9, -7, 5); ctx.fill(); circle(ctx, 9, -7, 5); ctx.fill(); ctx.restore(); }
}
// Kristal garam kasar (kubus bergerigi). o: { dissolve 0..1 (mengecil + membulat), face, t }
function drawKristalGaram(ctx, x, y, r, o = {}) {
  const d = clamp(o.dissolve || 0), rr = r * (1 - .85 * d), t = o.t || 0; if (rr < 2) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(.12 + Math.sin(t * .8) * .04);
  const q = rng(17), pts = []; for (let i = 0; i < 24; i++) { const side = Math.floor(i / 6), u = (i % 6) / 6, jag = (1 - d) * (q() - .5) * .22;
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], A = c[side], B = c[(side + 1) % 4]; const px = lerp(A[0], B[0], u), py = lerp(A[1], B[1], u);
    pts.push([(px * (1 + jag) * (1 - .25 * d)) * rr, (py * (1 + jag) * (1 - .25 * d)) * rr]); }
  path(ctx, pts); fillStroke(ctx, '#ffffff', Math.max(4, r * .05));
  path(ctx, [[-rr * .9, -rr * .9], [-rr * .55, -rr * 1.25], [rr * 1.25, -rr * 1.25], [rr * .9, -rr * .9]]); fillStroke(ctx, '#eef4fb', Math.max(4, r * .05));
  path(ctx, [[rr * .9, -rr * .9], [rr * 1.25, -rr * 1.25], [rr * 1.25, rr * .6], [rr * .9, rr * .95]]); fillStroke(ctx, GMP.saltSh, Math.max(4, r * .05));
  ctx.restore();
  if (o.face) propFace(ctx, x, y, r * 1.5, o.face, { t });
}
// Gelembung kecil (mikro). a = alpha
function gelembungMikro(ctx, x, y, r, a = 1) {
  if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha = a; circle(ctx, x, y, r); ctx.fillStyle = 'rgba(232,247,255,.35)'; ctx.fill(); ctx.lineWidth = Math.max(3, r * .12); ctx.strokeStyle = GMP.bub; ctx.stroke();
  circle(ctx, x - r * .35, y - r * .35, r * .22); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
}
// Panah panas bergelombang. (x,y) awal, panjang len, sudut ang (0 = kanan, -PI/2 = atas)
function panahPanas(ctx, x, y, len, ang, a = 1, t = 0, col = GMP.hot) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20 * len, w = Math.sin(i * .9 - t * 8) * 12; i ? ctx.lineTo(u, w) : ctx.moveTo(u, w); }
  ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke();
  path(ctx, [[len + 34, 0], [len - 8, -28], [len - 8, 28]]); fillStroke(ctx, col, 6); ctx.restore();
}

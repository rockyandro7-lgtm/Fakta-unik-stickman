// ---------- Aset episode "HP dicabut jam dua malam biar nggak kepenuhan" (12-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet HCP terkunci, tata letak HCL terkunci. Weker = env_ayam, selimut = env_ac.
const HCP = {
  caseB: '#3fb56c', caseR: '#f59a3c', layar: '#c9efff', layarMati: '#2a2a38', bodi: '#39415f', hijau: '#4fd07a', kuning: '#ffd23a', merah: '#ff4a3a', kabel: '#f7f7fb', adaptor: '#ffffff',
  dindB: ['#8fc7d9', '#6ba9c4'], dindR: ['#ffd9c2', '#f7b89a'], lantai: '#b9824f', lantaiDk: '#8f5f36', kayu: '#c68a55', kayuDk: '#8a5a34', kasur: '#fffaf0', selB: '#4f86d9', selR: '#ef7fa4', bantal: '#ffffff', bantalDk: '#d6deea',
};
const HCL = { ft: 1590, s: 600, hy: 1590 - 459, lantai: 1440, kasurY: 1290, bantal: [205, 1262], nakas: [925, 1245], stop: [1010, 1050], win: [560, 640], sit: 400 };
// ===== HP berwajah. (x,y) = pusat. o: { col, pct 0..100, face, buncit 0..1, hot 0..1, mati, rot, t, tipis }
function drawHPb(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, b = o.buncit || 0, w = 100, h = 195, bl = b * 92, hot = o.hot || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const body = (p = 0) => { const W2 = w - p, H2 = h - p, r = 30; ctx.beginPath(); ctx.moveTo(-W2 + r, -H2); ctx.quadraticCurveTo(0, -H2 - b * 16, W2 - r, -H2); ctx.quadraticCurveTo(W2, -H2, W2, -H2 + r); ctx.bezierCurveTo(W2 + bl * 1.3, -H2 * .4, W2 + bl * 1.3, H2 * .5, W2, H2 - r); ctx.quadraticCurveTo(W2, H2, W2 - r, H2); ctx.quadraticCurveTo(0, H2 + b * 22, -W2 + r, H2); ctx.quadraticCurveTo(-W2, H2, -W2, H2 - r); ctx.bezierCurveTo(-W2 - bl * 1.3, H2 * .5, -W2 - bl * 1.3, -H2 * .4, -W2, -H2 + r); ctx.quadraticCurveTo(-W2, -H2, -W2 + r, -H2); ctx.closePath(); };
  if (hot > 0) { const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 340); g.addColorStop(0, `rgba(255,90,40,${.6 * hot})`); g.addColorStop(1, 'rgba(255,90,40,0)'); ctx.fillStyle = g; ctx.fillRect(-360, -360, 720, 720); }
  body(); fillStroke(ctx, mixC(o.col || HCP.caseB, '#ff3a20', hot * .55), 11); body(20); fillStroke(ctx, o.mati ? HCP.layarMati : mixC(HCP.layar, '#ff8a5a', hot * .75), 7);
  rrect(ctx, -22, -h + 30, 44, 12, 6); ctx.fillStyle = INK; ctx.fill();
  if (o.mati) { for (const sd of [-1, 1]) { const ex = sd * 34; line(ctx, ex - 15, -50, ex + 15, -20, 8, '#8a8fa6'); line(ctx, ex + 15, -50, ex - 15, -20, 8, '#8a8fa6'); } ctx.beginPath(); ctx.arc(0, 40, 24, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 8; ctx.strokeStyle = '#8a8fa6'; ctx.stroke(); }
  else {
    if (o.face) propFace(ctx, 0, -34, 132 + bl * .5, o.face, { t });
    if (o.pct != null) { const p = clamp(o.pct / 100), c = p > .5 ? HCP.hijau : p > .31 ? HCP.kuning : HCP.merah; rrect(ctx, -62, 74, 118, 62, 13); fillStroke(ctx, '#fff', 7); rrect(ctx, 57, 92, 12, 26, 4); ctx.fillStyle = INK; ctx.fill(); ctx.save(); rrect(ctx, -56, 80, 106, 50, 8); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-56, 80, 106 * p, 50); ctx.restore(); text(ctx, Math.round(o.pct) + '%', -3, 107, 40, INK, '#fff', 5); }
  }
  ctx.save(); body(20); ctx.clip(); path(ctx, [[-110, -220], [-30, -220], [-120, 60], [-220, 60]]); ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fill(); ctx.restore();
  if (hot > 0) for (let i = 0; i < 5; i++) { const p = (t * .8 + i * .21) % 1, xx = -90 + i * 45; ctx.beginPath(); ctx.moveTo(xx, -h - 14 - p * 90); ctx.bezierCurveTo(xx - 22, -h - 44 - p * 90, xx + 22, -h - 64 - p * 90, xx, -h - 94 - p * 90); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,90,40,${(1 - p) * hot})`; ctx.stroke(); }
  ctx.restore();
}
const hpPort = (x, y, s, rot = 0) => [x - Math.sin(rot) * 200 * s, y + Math.cos(rot) * 200 * s];
// kabel lengkung a -> b (titik kendali opsional c)
function kabel(ctx, a, b, c, w = 11) { const f = lw => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); c ? ctx.bezierCurveTo(c[0], c[1], c[2], c[3], b[0], b[1]) : ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 110, b[0], b[1]); ctx.lineWidth = lw; ctx.lineCap = 'round'; }; f(w + 10); ctx.strokeStyle = INK; ctx.stroke(); f(w); ctx.strokeStyle = HCP.kabel; ctx.stroke(); }
function colokan(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -17, -8, 34, 46, 9); fillStroke(ctx, HCP.kabel, 6); rrect(ctx, -10, -30, 20, 24, 4); fillStroke(ctx, STEEL, 5); ctx.restore(); }
function adaptor(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -66, -66, 132, 132, 18); fillStroke(ctx, '#f2f0ea', 7); rrect(ctx, -34, -40, 68, 84, 14); fillStroke(ctx, HCP.adaptor, 7); drawBolt(ctx, 0, 0, .5, 0, 1); ctx.restore(); }
// ===== KAMAR (satu set untuk Budi 'B' dan Rani 'R'; warna dinding dan selimut beda). o: { who, night 0..1, t }
function kamarBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const R = o.who === 'R', n = clamp(o.night == null ? 1 : o.night), d = R ? HCP.dindR : HCP.dindB, F = HCL.lantai, nt = c => mixC(c, '#2c3672', n * .58);
  const g = ctx.createLinearGradient(0, -200, 0, F); g.addColorStop(0, nt(d[0])); g.addColorStop(1, nt(d[1])); ctx.fillStyle = g; ctx.fillRect(-2600, -2600, 6400, 2600 + F);
  ctx.fillStyle = `rgba(255,255,255,${.13 - .07 * n})`; if (R) { for (let y = -400; y < F; y += 150) for (let x = -2500 + (y / 150 % 2) * 75; x < 3600; x += 150) { circle(ctx, x, y, 13); ctx.fill(); } } else for (let x = -2550; x < 3700; x += 150) ctx.fillRect(x, -2600, 60, 2600 + F);
  rrect(ctx, -2600, F - 40, 6400, 40, 0); fillStroke(ctx, nt('#fff6e6'), 6); ctx.fillStyle = nt(HCP.lantai); ctx.fillRect(-2600, F, 6400, 3000); ctx.strokeStyle = 'rgba(70,40,20,.28)'; ctx.lineWidth = 5; for (let y = F + 80; y < F + 1400; y += 100) { ctx.beginPath(); ctx.moveTo(-2600, y); ctx.lineTo(3800, y); ctx.stroke(); } line(ctx, -2600, F, 3800, F, 7);
  // jendela
  const [wx, wy] = HCL.win; rrect(ctx, wx - 150, wy - 170, 300, 340, 14); fillStroke(ctx, nt('#fffaf0'), 9); ctx.save(); rrect(ctx, wx - 128, wy - 148, 256, 296, 6); ctx.clip(); const s = ctx.createLinearGradient(0, wy - 150, 0, wy + 150); s.addColorStop(0, mixC('#7fd0ff', '#131a45', n)); s.addColorStop(1, mixC('#ffe9b0', '#39468f', n)); ctx.fillStyle = s; ctx.fillRect(wx - 150, wy - 170, 300, 340);
  if (n > .4) { circle(ctx, wx + 50, wy - 60, 40); ctx.fillStyle = `rgba(255,246,207,${n})`; ctx.fill(); circle(ctx, wx + 34, wy - 70, 36); ctx.fillStyle = mixC('#7fd0ff', '#1a2250', n); ctx.fill(); const r = rng(6); for (let i = 0; i < 14; i++) { circle(ctx, wx - 120 + r() * 240, wy - 140 + r() * 240, 2.5 + r() * 2.5); ctx.fillStyle = `rgba(255,255,255,${n * (.5 + .5 * Math.sin(t * 2 + i))})`; ctx.fill(); } }
  if (n < .6) { const a = 1 - n / .6; innerGlow(ctx, wx - 20, wy + 60, 70, .7 * a, t, '255,220,110'); circle(ctx, wx - 20, wy + 60 + 80 * (1 - a), 44); ctx.fillStyle = `rgba(255,205,70,${a})`; ctx.fill(); } ctx.restore();
  line(ctx, wx, wy - 148, wx, wy + 148, 9); line(ctx, wx - 128, wy, wx + 128, wy, 9); rrect(ctx, wx - 180, wy + 166, 360, 26, 8); fillStroke(ctx, nt(HCP.kayu), 7);
  // stopkontak + nakas
  adaptor(ctx, HCL.stop[0], HCL.stop[1], .8); const [nx, ny] = HCL.nakas; rrect(ctx, nx - 130, ny, 260, 26, 8); fillStroke(ctx, nt(HCP.kayu), 8); rrect(ctx, nx - 112, ny + 26, 224, 200, 8); fillStroke(ctx, nt(HCP.kayu), 8); for (const yy of [50, 138]) { rrect(ctx, nx - 94, ny + yy, 188, 72, 8); fillStroke(ctx, nt('#d99f68'), 6); circle(ctx, nx, ny + yy + 36, 9); fillStroke(ctx, '#ffd23a', 4); }
}
function ranjangBack(ctx, o = {}) {  // sandaran, kasur, bantal. o: { who, night, bantal: [x,y,rot] | false }
  const n = clamp(o.night == null ? 1 : o.night), nt = c => mixC(c, '#2c3672', n * .42); rrect(ctx, 24, 1000, 62, 480, 16); fillStroke(ctx, nt(HCP.kayu), 9); rrect(ctx, 60, HCL.kasurY, 730, 120, 26); fillStroke(ctx, nt(HCP.kasur), 9); rrect(ctx, 50, HCL.kasurY + 92, 750, 66, 12); fillStroke(ctx, nt(HCP.kayu), 9); for (const x of [90, 740]) { rrect(ctx, x, HCL.kasurY + 150, 36, 60, 8); fillStroke(ctx, nt(HCP.kayuDk), 7); }
  if (o.bantal !== false) { const b = o.bantal || [HCL.bantal[0], HCL.bantal[1], 0]; drawBantal(ctx, b[0], b[1], 1, b[2] || 0, n); }
}
function drawBantal(ctx, x, y, s = 1, rot = 0, n = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-140, -42); ctx.quadraticCurveTo(0, -84, 140, -42); ctx.quadraticCurveTo(166, 0, 140, 40); ctx.quadraticCurveTo(0, 66, -140, 40); ctx.quadraticCurveTo(-166, 0, -140, -42); ctx.closePath(); fillStroke(ctx, mixC(HCP.bantal, '#8d9ad0', n * .5), 9); ctx.beginPath(); ctx.moveTo(-96, 18); ctx.quadraticCurveTo(0, 34, 96, 16); ctx.lineWidth = 5; ctx.strokeStyle = mixC(HCP.bantalDk, '#6f7cb5', n * .5); ctx.stroke(); ctx.restore(); }
// selimut: mode 'duduk' (tokoh muncul dari atas) atau 'tidur' (badan rebah)
function selimutHC(ctx, mode, who, n = 1, t = 0) {
  const c = mixC(who === 'R' ? HCP.selR : HCP.selB, '#2c3672', n * .36), K = HCL.kasurY; ctx.beginPath(); if (mode === 'tidur') { const b = Math.sin(t * 1.6) * 7; ctx.moveTo(330, K + 76); ctx.bezierCurveTo(296, K - 60, 300, K - 178 + b, 372, K - 188 + b); ctx.bezierCurveTo(470, K - 204 + b, 600, K - 150 + b, 700, K - 70); ctx.quadraticCurveTo(790, K - 46, 806, K + 20); ctx.lineTo(806, K + 96); ctx.lineTo(330, K + 96); } else { ctx.moveTo(250, K + 96); ctx.lineTo(250, K + 10); ctx.quadraticCurveTo(400, K - 34, 540, K - 6); ctx.quadraticCurveTo(660, K - 76, 740, K - 18); ctx.quadraticCurveTo(806, K, 806, K + 40); ctx.lineTo(806, K + 96); }
  ctx.closePath(); fillStroke(ctx, c, 9); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 9; i++) { path(ctx, [[260 + i * 80, K + 110], [300 + i * 80, K + 110], [340 + i * 80, K - 180], [300 + i * 80, K - 180]]); ctx.fill(); } ctx.restore();
}
// tokoh tidur telentang, kepala di bantal
function tidur(ctx, t, P, face, o = {}) { const b = Math.sin(t * 1.6) * 4; tokoh(ctx, t, P, 215 + 459, face, { L: [.1, 0], R: [.1, 0] }, 1, Object.assign({ y: 1182 + b * .4, lean: -Math.PI / 2, headTilt: Math.PI / 2, shadow: false }, o)); }
// Budi bermata panda: lingkaran hitam di sekitar mata (sebelum wajah digambar)
function hatPanda(ctx, hx, hy, hr, lw, o) { const k = o.panda == null ? 1 : o.panda; ctx.save(); ctx.globalAlpha *= k; for (const sd of [-1, 1]) { ellipse(ctx, hx + sd * hr * .42, hy + hr * .06, hr * .37, hr * .45, sd * -.25); ctx.fillStyle = '#4b4452'; ctx.fill(); } ctx.restore(); drawTuft(ctx, hx, hy, hr, lw, INK); }
// ===== BATERAI berwajah. (x,y) = pusat. o: { fill 0..1, face, tua 0..1, hot, t }
function drawBaterai(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, f = clamp(o.fill == null ? 1 : o.fill), tu = clamp(o.tua || 0), hot = o.hot || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 - .06 * tu)); ctx.rotate(tu * .05);
  rrect(ctx, -46, -226, 92, 40, 10); fillStroke(ctx, STEEL, 9); const b = () => rrect(ctx, -124, -192, 248, 384, 36); b(); ctx.fillStyle = '#f4f6fb'; ctx.fill(); ctx.save(); b(); ctx.clip(); const y0 = 192 - 384 * f; ctx.fillStyle = mixC(mixC(HCP.hijau, '#a9b39a', tu), '#ff6a3a', hot * .55); ctx.fillRect(-130, y0, 260, 400); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-104, -192, 26, 384); ctx.fillStyle = 'rgba(40,20,30,.14)'; ctx.fillRect(70, -192, 60, 384); ctx.restore(); b(); fillStroke(ctx, null, 11);
  if (o.face) propFace(ctx, 0, -30, 170, o.face, { t });
  if (tu > 0) { ctx.save(); ctx.globalAlpha = tu; ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(60,40,30,.65)'; for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(sd * 84, 4 + i * 16, 18, sd > 0 ? -.4 : Math.PI - .9, sd > 0 ? .9 : Math.PI + .4); ctx.stroke(); } for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(-46, -126 + i * 18); ctx.quadraticCurveTo(0, -138 + i * 18, 46, -126 + i * 18); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-62, 44); ctx.quadraticCurveTo(-70, 150 * tu + 30, 0, 170 * tu + 50); ctx.quadraticCurveTo(70, 150 * tu + 30, 62, 44); ctx.quadraticCurveTo(0, 78, -62, 44); ctx.closePath(); fillStroke(ctx, '#ffffff', 7); line(ctx, 170, 190, 170, 20, 22); line(ctx, 170, 190, 170, 20, 12, HCP.kayu); ctx.beginPath(); ctx.arc(148, 20, 22, Math.PI, TAU); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = HCP.kayu; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// ===== wajan (tampak samping). (x,y) = dasar tengah
function drawWajanH(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 250, -96, 470, -150, 40); line(ctx, 250, -96, 470, -150, 26, '#8a5a34'); ctx.beginPath(); ctx.moveTo(-290, -120); ctx.quadraticCurveTo(-230, 0, 0, 0); ctx.quadraticCurveTo(230, 0, 290, -120); ctx.closePath(); fillStroke(ctx, '#3a4054', 11); ellipse(ctx, 0, -120, 290, 46); fillStroke(ctx, '#565e78', 10); ellipse(ctx, 0, -112, 240, 30); ctx.fillStyle = '#ffce4a'; ctx.fill(); ctx.restore(); }
// ===== lapangan lari
function lapanganBG(ctx, t, cam, sc) {
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#59b8f0'); g.addColorStop(1, '#d8f3ff'); ctx.fillStyle = g; ctx.fillRect(-1500, -1200, 4200, 3000); innerGlow(ctx, 860, 480, 130, .9, t, '255,230,120'); circle(ctx, 860, 480, 84); fillStroke(ctx, '#ffd23a', 8);
  ctx.fillStyle = '#58b860'; for (let i = -2; i < 16; i++) { const x = ((i * 240 - sc * .25) % 3600 + 3600) % 3600 - 700; circle(ctx, x, 1180, 150); ctx.fill(); } ctx.fillStyle = '#6ccb6a'; ctx.fillRect(-1500, 1180, 4200, 240); line(ctx, -1500, 1180, 2700, 1180, 6);
  ctx.fillStyle = '#e0694a'; ctx.fillRect(-1500, 1400, 4200, 420); line(ctx, -1500, 1400, 2700, 1400, 9); for (const y of [1520, 1660]) { ctx.save(); ctx.setLineDash([150, 60]); ctx.lineDashOffset = sc; ctx.beginPath(); ctx.moveTo(-1500, y); ctx.lineTo(2700, y); ctx.lineWidth = 12; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); } ctx.fillStyle = '#6ccb6a'; ctx.fillRect(-1500, 1820, 4200, 1500); line(ctx, -1500, 1820, 2700, 1820, 9);
}
function panelBG(ctx, a = '#ffe9a8', b = '#ffc45a', t = 0) { const g = ctx.createRadialGradient(540, 900, 80, 540, 900, 1250); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4200, 5000); ctx.save(); ctx.translate(540, 900); ctx.rotate(t * .06); ctx.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); path(ctx, [[0, 0], [-130, -1700], [130, -1700]]); ctx.fill(); } ctx.restore(); }

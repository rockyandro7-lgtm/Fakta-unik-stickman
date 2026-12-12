// ---------- Aset episode "Tikus lewat di depan keju, nengok pun nggak" (12-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet TKP terkunci, tata letak TKL terkunci.
const TKP = {
  bulu: '#8f96ab', buluDk: '#6d738a', perut: '#e2e4ee', telinga: '#f7a8b8', ekor: '#f08fa4',
  keju: '#ffcf3f', kejuDk: '#f0a91f', kejuLt: '#ffe58a', ikan: '#d99a4e', ikanDk: '#a8692c', ikanLt: '#f0c27c', tulang: '#f7f2e4',
  kawat: '#aab2c8', kawatDk: '#6f7892', papan: '#c08a52', papanDk: '#8f6136', batok: '#6b4226', daging: '#fff6e0',
  dind: ['#ffe3a0', '#ffcf7c'], ubin: '#f4fbff', kab: '#2fb3ac', kabLt: '#45c8c1', counter: '#f0d9b5', lantai: '#e9c79a', lantai2: '#d9b181', kulkas: '#f4f6fb',
};
const TKL = { ft: 1520, s: 600, hy: 1520 - 459, F: 1400, jebak: [500, 1560], umpan: [595, 1440], tikusY: 1665, intip: 960, kulkas: [860, 620], meja: [-900, 1190], lubang: [40, 1400], win: [330, 690] };
// ===== TIKUS. (x,y) = lantai di bawah badan. o: { flip, walk (fase), face, t, belly 0..1, sit, tilt, hold(c) }
function drawTikus(ctx, x, y, s = 1, o = {}) {
  const P = TKP, t = o.t || 0, ph = o.walk || 0, b = clamp(o.belly || 0), f = o.flip || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s * f, s); if (o.tilt) ctx.rotate(o.tilt);
  const ekor = (x0, y0) => { const w = Math.sin(t * 4) * 16, d = () => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 - 80, y0 + 30, x0 - 110, y0 - 70 + w, x0 - 190, y0 - 34 - w); }; ctx.lineCap = 'round'; d(); ctx.lineWidth = 25; ctx.strokeStyle = INK; ctx.stroke(); d(); ctx.lineWidth = 12; ctx.strokeStyle = P.ekor; ctx.stroke(); };
  const kepala = (hx, hy) => {
    for (const sd of [-1, 1]) { circle(ctx, hx + sd * 66, hy - 74, 46); fillStroke(ctx, P.bulu, 10); circle(ctx, hx + sd * 66, hy - 72, 27); ctx.fillStyle = P.telinga; ctx.fill(); }
    circle(ctx, hx, hy, 88); fillStroke(ctx, P.bulu, 10); ctx.save(); circle(ctx, hx, hy, 83); ctx.clip(); ellipse(ctx, hx, hy + 52, 64, 46); ctx.fillStyle = P.perut; ctx.fill(); ctx.restore();
    ctx.lineCap = 'round'; for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(hx + sd * 44, hy + 24 + k * 7); ctx.lineTo(hx + sd * 112, hy + 22 + k * 20 + Math.sin(t * 9 + k) * 3); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
    if (o.face) propFace(ctx, hx, hy - 6, 148, o.face, { t }); ellipse(ctx, hx, hy + 13, 15, 11); fillStroke(ctx, '#ff7f9a', 5);
  };
  if (o.sit) {
    ekor(-60, -22); for (const sd of [-1, 1]) { ellipse(ctx, sd * 52, -14, 34, 17); fillStroke(ctx, P.ekor, 8); }
    ellipse(ctx, 0, -98, 78 + b * 42, 98 + b * 4); fillStroke(ctx, P.bulu, 10); ellipse(ctx, 0, -84, 50 + b * 42, 70 + b * 6); ctx.fillStyle = P.perut; ctx.fill(); kepala(0, -240);
    if (o.hold) o.hold(ctx); else for (const sd of [-1, 1]) { line(ctx, sd * 66, -150, sd * (30 + b * 30), -112, 25); line(ctx, sd * 66, -150, sd * (30 + b * 30), -112, 12, P.buluDk); }
  } else {
    const bob = Math.abs(Math.sin(ph)) * 8; ekor(-130, -70 - bob); for (const [lx, p] of [[-84, 0], [-46, Math.PI], [26, Math.PI], [60, 0]]) { const a = Math.sin(ph + p) * 30, u = Math.max(0, Math.cos(ph + p)) * 12; line(ctx, lx, -50 - bob, lx + a, -10 - u, 27); line(ctx, lx, -50 - bob, lx + a, -10 - u, 13, P.buluDk); ellipse(ctx, lx + a + 8, -9 - u, 18, 9); fillStroke(ctx, P.ekor, 6); }
    ctx.translate(0, -bob); ellipse(ctx, -28, -92, 126, 72 + b * 20); fillStroke(ctx, P.bulu, 10); ctx.save(); ellipse(ctx, -28, -92, 121, 67 + b * 20); ctx.clip(); ellipse(ctx, -24, -30, 120, 44 + b * 24); ctx.fillStyle = P.perut; ctx.fill(); ctx.restore(); kepala(96, -150);
  }
  ctx.restore();
}
// ===== KEJU potong. o: { bolong, face, t, glow }
function drawKeju(ctx, x, y, s = 1, o = {}) {
  const P = TKP, t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); if (o.glow) innerGlow(ctx, 0, 0, 120, .5 * o.glow, t, '255,225,110');
  path(ctx, [[-98, -18], [64, -82], [98, -22], [98, 64], [-98, 64]], true); fillStroke(ctx, P.kejuLt, 10); path(ctx, [[-98, -18], [98, -22], [98, 64], [-98, 64]], true); fillStroke(ctx, P.keju, 10);
  if (o.bolong) { for (const [a, b, r] of [[-70, 8, 14], [-74, 46, 11], [76, 4, 14], [72, 44, 17], [10, -50, 11], [52, -46, 13]]) { ellipse(ctx, a, b, r, r * .9); fillStroke(ctx, P.kejuDk, 5); } line(ctx, 52, -74, 52, -150, 7); path(ctx, [[52, -152], [140, -134], [52, -112]], true); fillStroke(ctx, '#e8453c', 6); }
  if (o.face) propFace(ctx, 0, 18, 108, o.face, { t }); ctx.restore();
}
// ===== IKAN ASIN. gigit 0 utuh, .3 digigit, 1 tinggal tulang
function drawIkanAsin(ctx, x, y, s = 1, o = {}) {
  const P = TKP, g = clamp(o.gigit || 0); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const ekor = c => { path(ctx, [[80, 0], [134, -40], [122, 0], [134, 40]], true); fillStroke(ctx, c, 8); };
  const kepala = c => { ctx.beginPath(); ctx.moveTo(-74, -38); ctx.quadraticCurveTo(-124, -24, -130, 4); ctx.quadraticCurveTo(-118, 30, -74, 38); ctx.closePath(); fillStroke(ctx, c, 8); line(ctx, -104, -14, -90, 0, 6); line(ctx, -90, -14, -104, 0, 6); };
  if (g >= .95) { line(ctx, -74, 0, 90, 0, 17); line(ctx, -74, 0, 90, 0, 7, P.tulang); for (let i = 0; i < 5; i++) { const xx = -46 + i * 28, h = 34 - Math.abs(i - 1.5) * 5; line(ctx, xx, -h, xx, h, 14); line(ctx, xx, -h, xx, h, 5, P.tulang); } ekor(P.tulang); kepala(P.tulang); }
  else { ekor(P.ikanDk); ctx.save(); const bd = () => { ctx.beginPath(); ctx.moveTo(-76, -38); ctx.bezierCurveTo(-30, -62, 50, -46, 88, -10); ctx.lineTo(88, 10); ctx.bezierCurveTo(50, 46, -30, 62, -76, 38); ctx.closePath(); }; bd(); fillStroke(ctx, P.ikan, 8); bd(); ctx.clip(); ctx.fillStyle = P.ikanLt; ctx.fillRect(-90, -14, 200, 22); ctx.strokeStyle = P.ikanDk; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 28, -44); ctx.lineTo(-34 + i * 28, 44); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.75)'; const r = rng(4); for (let i = 0; i < 12; i++) { circle(ctx, -70 + r() * 150, -36 + r() * 72, 3.4); ctx.fill(); } ctx.restore(); kepala(P.ikan);
    if (g > 0) { for (const [a, b, r] of [[34, -44, 24], [66, -34, 22], [8, -54, 18]]) { circle(ctx, a, b, r * clamp(g * 3)); ctx.fillStyle = o.bg || '#7f6a56'; ctx.fill(); } ctx.beginPath(); ctx.arc(8, -50, 18, .5, 2.2); ctx.moveTo(56, -38); ctx.arc(34, -44, 24, .2, 2.3); ctx.moveTo(84, -22); ctx.arc(66, -34, 22, .5, 1.9); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } }
  ctx.restore();
}
function drawKelapaBakar(ctx, x, y, s = 1, o = {}) { const P = TKP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, -10, 104, 0, Math.PI); ctx.closePath(); fillStroke(ctx, P.batok, 10); ellipse(ctx, 0, -10, 104, 38); fillStroke(ctx, P.daging, 10); ellipse(ctx, 0, -2, 66, 20); fillStroke(ctx, '#e9d7b0', 5); ctx.strokeStyle = 'rgba(90,50,20,.75)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (const a of [-84, -58, 62, 84]) { ctx.beginPath(); ctx.moveTo(a, -16); ctx.lineTo(a * .86, 0); ctx.stroke(); } ctx.strokeStyle = 'rgba(0,0,0,.25)'; for (let i = -2; i < 3; i++) { ctx.beginPath(); ctx.moveTo(i * 34, 40); ctx.lineTo(i * 28, 76); ctx.stroke(); } ctx.restore(); }
// ===== JEBAKAN KANDANG (tikus ketangkap hidup). (x,y) = tengah bawah. lapisan belakang -> isi -> lapisan depan. o: { door 0 terbuka..1 tertutup, set (besi pemicu kencang), gratis 0..1 }
function jebakBack(ctx, x, y, s = 1, o = {}) {
  const P = TKP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 6, 230, 22); ctx.fillStyle = 'rgba(40,20,20,.22)'; ctx.fill();
  rrect(ctx, -166, -262, 332, 240, 6); ctx.fillStyle = 'rgba(40,46,80,.3)'; ctx.fill(); for (let i = 0; i < 8; i++) line(ctx, -146 + i * 42, -256, -146 + i * 42, -26, 6, P.kawatDk); line(ctx, -166, -150, 166, -150, 6, P.kawatDk);
  rrect(ctx, -196, -28, 392, 34, 9); fillStroke(ctx, P.papan, 9); line(ctx, 95, -262, 95, -168, 11); line(ctx, 95, -262, 95, -168, 5, P.kawat); ctx.restore();
}
function jebakFront(ctx, x, y, s = 1, o = {}) {
  const P = TKP, d = clamp(o.door || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 1; i < 8; i++) { line(ctx, -180 + i * 45, -262, -180 + i * 45, -26, 10); line(ctx, -180 + i * 45, -262, -180 + i * 45, -26, 4, P.kawat); }
  for (const yy of [-262, -26]) { line(ctx, -180, yy, 180, yy, 20); line(ctx, -180, yy, 180, yy, 9, P.kawat); } line(ctx, 180, -262, 180, -26, 20); line(ctx, 180, -262, 180, -26, 9, P.kawat);
  // rel + pintu geser di kiri
  for (const xx of [-196, -164]) { line(ctx, xx, -474, xx, -26, 13); line(ctx, xx, -474, xx, -26, 5, P.kawat); } const py = lerp(-470, -248, d); rrect(ctx, -192, py, 24, 222, 5); fillStroke(ctx, '#ff7a4a', 8); circle(ctx, -180, py + 12, 14); fillStroke(ctx, '#ffd23a', 6);
  // besi pemicu di atas: kencang (merah) bila disetel, terkulai bila belum
  if (o.set) { line(ctx, -172, -286, 95, -286, 16); line(ctx, -172, -286, 95, -286, 7, '#ff4a3a'); line(ctx, 95, -286, 95, -262, 14); } else if (d < .5) { line(ctx, 95, -272, 20, -270, 16); line(ctx, 95, -272, 20, -270, 7, P.kawat); ctx.save(); ctx.translate(-180, -262); ctx.rotate(.5); rrect(ctx, -30, -9, 60, 18, 5); fillStroke(ctx, '#6aa8f0', 6); ctx.restore(); }
  const g = o.gratis || 0; if (g > 0) { ctx.save(); ctx.translate(40, -300); ctx.rotate(-.06); const k = backOut(clamp(g)); ctx.scale(k, k); line(ctx, 0, 0, 0, 34, 10); rrect(ctx, -124, -84, 248, 92, 14); fillStroke(ctx, '#fff', 9); text(ctx, 'GRATIS', 0, -36, 62, '#e8453c', INK, 0); ctx.restore(); }
  ctx.restore();
}
// ===== DAPUR dilihat rendah (lantai kelihatan). o: { night 0..1 }
function dapurT(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const P = TKP, n = clamp(o.night == null ? 1 : o.night), nt = c => mixC(c, '#252c66', n * .56), F = TKL.F;
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, nt(P.dind[0])); g.addColorStop(1, nt(P.dind[1])); ctx.fillStyle = g; ctx.fillRect(-4200, -2600, 8400, 3600);
  ctx.fillStyle = nt(P.ubin); ctx.fillRect(-4200, 880, 8400, 260); ctx.strokeStyle = nt('#bfe0ea'); ctx.lineWidth = 5; for (let y = 880; y < 1140; y += 65) { ctx.beginPath(); ctx.moveTo(-4200, y); ctx.lineTo(4200, y); ctx.stroke(); for (let x = -4200 + (y / 65 % 2) * 60; x < 4200; x += 120) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 65); ctx.stroke(); } } line(ctx, -4200, 880, 4200, 880, 7);
  for (const wx of [TKL.win[0], -900]) { const wy = TKL.win[1]; rrect(ctx, wx - 150, wy - 170, 300, 320, 14); fillStroke(ctx, nt(P.papan), 8); ctx.save(); rrect(ctx, wx - 130, wy - 150, 260, 280, 6); ctx.clip(); const s = ctx.createLinearGradient(0, wy - 150, 0, wy + 150); s.addColorStop(0, mixC('#7fd0ff', '#131a45', n)); s.addColorStop(1, mixC('#dff5ff', '#39468f', n)); ctx.fillStyle = s; ctx.fillRect(wx - 150, wy - 170, 300, 340); if (n > .3) { const k = o.bulan == null ? .3 : o.bulan; circle(ctx, wx + 40, wy - 50, 46); ctx.fillStyle = `rgba(255,246,207,${n})`; ctx.fill(); circle(ctx, wx + 40 - 80 * k, wy - 56, 44); ctx.fillStyle = '#1b2354'; ctx.fill(); } else { circle(ctx, wx + 40, wy - 50, 44); ctx.fillStyle = '#ffd23a'; ctx.fill(); } ctx.restore(); line(ctx, wx, wy - 150, wx, wy + 130, 8); line(ctx, wx - 130, wy - 10, wx + 130, wy - 10, 8); }
  // rak bumbu
  rrect(ctx, 560, 800, 240, 20, 6); fillStroke(ctx, nt(P.papan), 7); [['#ff8a5b', 590], ['#6bc46d', 665], ['#6aa8f0', 740]].forEach(([c, x]) => { rrect(ctx, x - 26, 728, 52, 70, 10); fillStroke(ctx, nt(c), 6); rrect(ctx, x - 22, 712, 44, 18, 5); fillStroke(ctx, nt('#fff'), 5); });
  // kabinet + lantai
  rrect(ctx, -4200, 1130, 8400, 36, 6); fillStroke(ctx, nt(P.counter), 8); ctx.fillStyle = nt(P.kab); ctx.fillRect(-4200, 1166, 8400, 206); for (let x = -4100; x < 4200; x += 300) { rrect(ctx, x, 1184, 268, 168, 14); fillStroke(ctx, nt(P.kabLt), 6); rrect(ctx, x + 104, 1204, 60, 14, 7); fillStroke(ctx, nt('#f3f0e6'), 4); } ctx.fillStyle = nt('#1f5f66'); ctx.fillRect(-4200, 1372, 8400, 30); line(ctx, -4200, 1372, 4200, 1372, 6);
  ctx.fillStyle = nt(P.lantai); ctx.fillRect(-4200, F, 8400, 3000); ctx.fillStyle = nt(P.lantai2); let y0 = F, h = 70, r = 0; while (y0 < F + 1500) { for (let x = -4200 + (r % 2) * 190; x < 4200; x += 380) ctx.fillRect(x, y0, 190, h); y0 += h; h += 18; r++; } line(ctx, -4200, F, 4200, F, 7);
  // lubang tikus
  const [lx, ly] = TKL.lubang; ctx.beginPath(); ctx.moveTo(lx - 66, ly); ctx.lineTo(lx - 66, ly - 70); ctx.arc(lx, ly - 70, 66, Math.PI, TAU); ctx.lineTo(lx + 66, ly); ctx.closePath(); fillStroke(ctx, '#1c1830', 9);
}
function kulkasT(ctx, n = 1) { const [x, y] = TKL.kulkas, nt = c => mixC(c, '#252c66', n * .5); rrect(ctx, x, y, 380, 900, 34); fillStroke(ctx, nt(TKP.kulkas), 11); line(ctx, x, y + 300, x + 380, y + 300, 9); for (const [yy, h] of [[190, 80], [350, 130]]) { rrect(ctx, x + 34, y + yy, 24, h, 12); fillStroke(ctx, nt('#b9c2d6'), 7); } rrect(ctx, x + 120, y + 90, 110, 120, 8); fillStroke(ctx, nt('#ffe07a'), 6); circle(ctx, x + 175, y + 94, 13); fillStroke(ctx, nt('#e8453c'), 5); }
// meja makan (kaki + taplak). papan atas di y
function mejaT(ctx, n = 0) { const [x, y] = TKL.meja, nt = c => mixC(c, '#252c66', n * .5); for (const a of [-290, 290]) { rrect(ctx, x + a - 22, y + 20, 44, 380, 8); fillStroke(ctx, nt(TKP.papanDk), 9); } ctx.beginPath(); ctx.moveTo(x - 330, y + 24); for (let i = 0; i <= 12; i++) ctx.quadraticCurveTo(x - 330 + (i - .5) * 55, y + 150, x - 330 + i * 55, y + 116); ctx.lineTo(x + 330, y + 24); ctx.closePath(); fillStroke(ctx, nt('#ff7f8f'), 8); ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(x - 302 + i * 110, y + 28, 46, 84); rrect(ctx, x - 350, y, 700, 36, 12); fillStroke(ctx, nt('#fff3e2'), 9); }
function piringT(ctx, x, y, s = 1, n = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-190, -34); ctx.quadraticCurveTo(-120, 0, -70, 0); ctx.lineTo(70, 0); ctx.quadraticCurveTo(120, 0, 190, -34); ctx.closePath(); fillStroke(ctx, '#fff', 9); ellipse(ctx, 0, -34, 190, 24); fillStroke(ctx, '#eef4fb', 8); for (let i = 0; i < n; i++) drawIkanAsin(ctx, -62 + i * 62, -66 - (i % 2) * 34, .92, { rot: -.12 + i * .13 }); ctx.restore(); }
function drawLupT(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); line(ctx, 0, 60, 0, 150, 34); line(ctx, 0, 64, 0, 148, 20, TKP.papan); circle(ctx, 0, 0, 62); ctx.fillStyle = 'rgba(200,235,255,.55)'; ctx.fill(); ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore(); }
function drawLampuIde(ctx, x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); innerGlow(ctx, 0, 0, 90, .9, t, '255,230,120'); circle(ctx, 0, 0, 62); fillStroke(ctx, '#ffe36b', 10); rrect(ctx, -28, 54, 56, 44, 10); fillStroke(ctx, '#b9c2d6', 8); ctx.restore(); }
// ===== peta lantai tampak atas (jalur tikus)
function petaBG(ctx, t) { ctx.fillStyle = '#f3d9ab'; ctx.fillRect(-1500, -1500, 4200, 5000); ctx.fillStyle = '#e7c48c'; for (let y = -5; y < 14; y++) for (let x = -5; x < 12; x++) if ((x + y) % 2) ctx.fillRect(x * 180, y * 180 + 60, 180, 180); rrect(ctx, -1500, 420, 4200, 170, 0); fillStroke(ctx, TKP.kab, 11); rrect(ctx, -1500, 556, 4200, 40, 0); fillStroke(ctx, TKP.counter, 9); }
function kotakBaru(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -200, 220, 200, 12); fillStroke(ctx, '#ff9a4a', 11); ctx.fillStyle = '#ffd23a'; ctx.fillRect(-22, -194, 44, 188); text(ctx, '?', 0, -96, 130, '#fff', INK, 18); ctx.restore(); }
// ===== warung baru
function warungT(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#6cc4f2'); g.addColorStop(1, '#dff5ff'); ctx.fillStyle = g; ctx.fillRect(-1800, -1500, 4800, 3000); drawCloud(ctx, 160, 420, 80, 2); drawCloud(ctx, 900, 330, 60, 3); ctx.fillStyle = '#e9cfa3'; ctx.fillRect(-1800, 1420, 4800, 2200); line(ctx, -1800, 1420, 3000, 1420, 8); ctx.fillStyle = '#7ccf70'; ctx.fillRect(-1800, 1330, 4800, 90); line(ctx, -1800, 1330, 3000, 1330, 6);
  rrect(ctx, 470, 790, 640, 640, 12); fillStroke(ctx, '#ffd9a6', 11); rrect(ctx, 520, 920, 540, 290, 10); fillStroke(ctx, '#7a4a2e', 9); for (let i = 0; i < 5; i++) { rrect(ctx, 552 + i * 100, 1046, 70, 92, 12); fillStroke(ctx, ['#ff8a5b', '#ffd34e', '#6bc46d', '#f08fb0', '#6aa8f0'][i], 7); rrect(ctx, 558 + i * 100, 1030, 58, 20, 6); fillStroke(ctx, '#fff', 5); } rrect(ctx, 490, 1180, 600, 46, 10); fillStroke(ctx, TKP.papan, 9); rrect(ctx, 510, 1226, 560, 200, 6); fillStroke(ctx, '#e88a5a', 9);
  for (let i = 0; i < 8; i++) { const x = 436 + i * 88; ctx.beginPath(); ctx.moveTo(x + 12, 790); ctx.lineTo(x + 88, 790); ctx.lineTo(x + 88, 886); ctx.arc(x + 44, 886, 44, 0, Math.PI); ctx.closePath(); fillStroke(ctx, i % 2 ? '#fff' : '#e8453c', 8); }
  rrect(ctx, 520, 640, 540, 120, 18); fillStroke(ctx, '#2f9b5a', 11); text(ctx, 'WARUNG BARU', 790, 702, 68, '#fff', INK, 12);
  const k = o.gratis || 0; if (k > 0) { ctx.save(); ctx.translate(790, 1318); const q = backOut(clamp(k)); ctx.rotate(-.05); ctx.scale(q, q); rrect(ctx, -230, -70, 460, 140, 16); fillStroke(ctx, '#ffd23a', 12); text(ctx, 'GRATIS!', 0, 4, 112, '#e8453c', '#fff', 14); ctx.restore(); }
}
// ===== TV berisi kartun tikus mengejar keju (tanpa meniru tokoh mana pun)
function kartunT(ctx, t) { ctx.fillStyle = '#ffe9f2'; ctx.fillRect(-400, -300, 800, 600); ctx.fillStyle = '#9fe0a0'; ctx.fillRect(-400, 90, 800, 300); line(ctx, -400, 90, 400, 90, 6); const b = Math.abs(Math.sin(t * 7)) * 24; drawKeju(ctx, 130, 66 - b, .72, { bolong: 0, t }); drawTikus(ctx, -110, 148, .72, { walk: t * 16, t, face: EM(0, [[0, 'takjub', { look: [.8, 0] }]], 71) }); for (let i = 0; i < 3; i++) { const p = (t * 1.4 + i / 3) % 1; text(ctx, '♥', -60 + i * 26, -60 - p * 90, 44 * (1 - p * .4), '#ff4a6a', INK, 5); } }
function tvT(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, -60, -240, -150, -350, 13); line(ctx, 60, -240, 150, -350, 13); for (const sd of [-1, 1]) { line(ctx, sd * 190, 240, sd * 230, 320, 26); } rrect(ctx, -360, -250, 720, 500, 48); fillStroke(ctx, '#b8733f', 13); ctx.save(); rrect(ctx, -312, -204, 520, 408, 46); ctx.clip(); ctx.save(); ctx.translate(-52, 20); kartunT(ctx, t); ctx.restore(); ctx.restore(); rrect(ctx, -312, -204, 520, 408, 46); fillStroke(ctx, null, 11); for (const yy of [-130, -40]) { circle(ctx, 284, yy, 32); fillStroke(ctx, '#ffd23a', 8); line(ctx, 284, yy, 284 + 18, yy - 18, 7); } for (let i = 0; i < 4; i++) line(ctx, 252, 70 + i * 28, 316, 70 + i * 28, 8); ctx.restore(); }

// ---------- Aset episode "Nutup semua aplikasi biar baterai HP awet" (21-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet APP terkunci. Kamar, ranjang, selimut, baterai berwajah: env_hpcas.js.
const APP = {
  caseB: '#3fb56c', caseR: '#f59a3c', layar: '#eef3fb', biruAbu: '#c9d3e6', tinta: '#2b3150',
  hijau: '#4fd07a', kuning: '#ffd23a', merah: '#ff4a3a', sinar: '255,244,190',
  ikon: [['#ff5a5f', 'chat'], ['#3f8cff', 'play'], ['#ffb02e', 'foto'], ['#8a5cf6', 'musik'], ['#20b486', 'peta'], ['#ff7ac2', 'game'], ['#00a8d6', 'belanja'], ['#ff8a3a', 'kamera']],
};
const LW = 134, LH = 284;   // setengah lebar/tinggi layar HP (koordinat lokal HP)
const ikonOf = i => APP.ikon[((i % 8) + 8) % 8];
// ===== ikon aplikasi. (x,y) = pusat, r = setengah sisi. o: { face, t, rot }
function drawIkon(ctx, x, y, r, i, o = {}) {
  const [c, g] = ikonOf(i); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); const s = r / 60; ctx.scale(s, s);
  rrect(ctx, -60, -60, 120, 120, 30); fillStroke(ctx, c, 7);
  if (o.face) { propFace(ctx, 0, 4, 104, o.face, { t: o.t || 0 }); ctx.restore(); return; }
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (g === 'chat') { ellipse(ctx, 0, -6, 36, 28); ctx.fill(); path(ctx, [[-20, 12], [-30, 34], [0, 18]]); ctx.fill(); }
  else if (g === 'play') { path(ctx, [[-18, -28], [30, 0], [-18, 28]]); ctx.fill(); }
  else if (g === 'foto') { path(ctx, [[-36, 28], [-10, -14], [8, 10], [20, -4], [38, 28]]); ctx.fill(); circle(ctx, 22, -24, 9); ctx.fill(); }
  else if (g === 'musik') { line(ctx, -8, 24, -8, -30, 10, '#fff'); line(ctx, -8, -30, 24, -38, 10, '#fff'); line(ctx, 24, -38, 24, 16, 10, '#fff'); circle(ctx, -18, 26, 13); ctx.fill(); circle(ctx, 14, 18, 13); ctx.fill(); }
  else if (g === 'peta') { ctx.beginPath(); ctx.arc(0, -12, 24, Math.PI * .85, Math.PI * 2.15); ctx.lineTo(0, 36); ctx.closePath(); ctx.fill(); circle(ctx, 0, -12, 9); ctx.fillStyle = c; ctx.fill(); }
  else if (g === 'game') { rrect(ctx, -38, -20, 76, 42, 20); ctx.fill(); ctx.fillStyle = c; ctx.fillRect(-26, -3, 22, 7); ctx.fillRect(-18.5, -10.5, 7, 22); circle(ctx, 18, -4, 6); ctx.fill(); circle(ctx, 26, 8, 6); ctx.fill(); }
  else if (g === 'belanja') { rrect(ctx, -30, -14, 60, 46, 8); ctx.fill(); ctx.beginPath(); ctx.arc(0, -14, 16, Math.PI, 0); ctx.stroke(); }
  else { rrect(ctx, -38, -22, 76, 52, 12); ctx.fill(); circle(ctx, 0, 4, 16); ctx.fillStyle = c; ctx.fill(); ctx.fillStyle = '#fff'; rrect(ctx, -14, -32, 28, 12, 4); ctx.fill(); }
  ctx.restore();
}
// ikon "Layar" (matahari) untuk daftar baterai
function drawIkonLayar(ctx, x, y, r, o = {}) {
  ctx.save(); ctx.translate(x, y); const s = r / 60; ctx.scale(s, s); rrect(ctx, -60, -60, 120, 120, 30); fillStroke(ctx, '#ffb800', 7);
  if (o.face) propFace(ctx, 0, 4, 104, o.face, { t: o.t || 0 });
  else { circle(ctx, 0, 0, 22); ctx.fillStyle = '#fff'; ctx.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(ctx, Math.cos(a) * 32, Math.sin(a) * 32, Math.cos(a) * 46, Math.sin(a) * 46, 9, '#fff'); } }
  ctx.restore();
}
// ===== HP tampak depan. (x,y) = pusat. o: { col, pct, jam, terang 0..1 (silau), glowR, redup 0..1, isi(c) di koordinat layar lokal (pusat 0,0; ±LW x ±LH), t, rot, mati }
function drawHPL(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, tr = clamp(o.terang || 0); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (tr > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const R = o.glowR || 700;
    const g = ctx.createRadialGradient(0, 0, 60, 0, 0, R); g.addColorStop(0, `rgba(${APP.sinar},${.7 * tr})`); g.addColorStop(1, `rgba(${APP.sinar},0)`); ctx.fillStyle = g; ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.rotate(t * .25); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); path(ctx, [[0, 0], [-46, -R], [46, -R]]); ctx.fillStyle = `rgba(${APP.sinar},${.13 * tr})`; ctx.fill(); }
    ctx.restore();
  }
  rrect(ctx, -150, -300, 300, 600, 46); fillStroke(ctx, o.col || APP.caseB, 11);
  const scrP = () => rrect(ctx, -LW, -LH, LW * 2, LH * 2, 32);
  scrP(); ctx.fillStyle = o.mati ? '#1e2338' : APP.layar; ctx.fill();
  ctx.save(); scrP(); ctx.clip();
  if (!o.mati) {
    if (o.isi) o.isi(ctx);
    // bilah status: jam + baterai kecil
    if (o.pct != null || o.jam) {
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-LW, -LH, LW * 2, 56);
      if (o.jam) text(ctx, o.jam, -LW + 58, -LH + 30, 24, APP.tinta, INK, 0);
      if (o.pct != null) { const p = clamp(o.pct / 100), c = p > .5 ? APP.hijau : p > .2 ? APP.kuning : APP.merah; rrect(ctx, LW - 66, -LH + 19, 44, 22, 6); fillStroke(ctx, '#fff', 4, APP.tinta); ctx.fillStyle = c; ctx.fillRect(LW - 63, -LH + 22, 38 * p, 16); ctx.fillStyle = APP.tinta; ctx.fillRect(LW - 21, -LH + 25, 5, 10); }
    }
    if (o.redup > 0) { ctx.fillStyle = `rgba(8,10,30,${.5 * o.redup})`; ctx.fillRect(-LW, -LH, LW * 2, LH * 2); }
    if (tr > 0) { ctx.fillStyle = `rgba(255,255,236,${.32 * tr})`; ctx.fillRect(-LW, -LH, LW * 2, LH * 2); }
  }
  path(ctx, [[-200, -300], [-90, -300], [-220, 40], [-330, 40]]); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fill();
  ctx.restore();
  scrP(); fillStroke(ctx, null, 7); rrect(ctx, -34, -LH + 8, 68, 20, 10); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
// titik HP lokal -> dunia
const hpPt = (hx, hy, s, lx, ly) => [hx + lx * s, hy + ly * s];
// ===== kartu aplikasi (layar "terbaru"). (x,y) = pusat kartu, koordinat layar lokal. o: { rot, a }
function kartuApp(ctx, x, y, w, h, i, o = {}) {
  const [c] = ikonOf(i); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.globalAlpha *= o.a == null ? 1 : clamp(o.a);
  const b = () => rrect(ctx, -w / 2, -h / 2, w, h, 22); b(); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.save(); b(); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-w / 2, -h / 2, w, h * .2); ctx.fillStyle = mixC(c, '#ffffff', .72);
  for (let k = 0; k < 4; k++) { rrect(ctx, -w / 2 + 18, -h / 2 + h * .28 + k * h * .17, w - 36 - (k % 2) * 44, h * .1, 8); ctx.fill(); }
  ctx.restore(); b(); fillStroke(ctx, null, 6); drawIkon(ctx, 0, -h / 2 - 30, 26, i);
  ctx.restore();
}
// isi layar: daftar aplikasi terbaru. ph = jumlah kartu yang sudah disapu (pecahan = kartu depan sedang terbang ke atas)
function isiSwitcher(ctx, ph, o = {}) {
  const n = o.n == null ? 7 : o.n, i0 = o.i0 || 0; ctx.fillStyle = APP.biruAbu; ctx.fillRect(-LW, -LH, LW * 2, LH * 2);
  if (ph >= n - .001) { text(ctx, 'KOSONG', 0, 10, 38, '#7b86a6', INK, 0); return; }
  const k = Math.floor(ph), f = ph - k, g = easeInOut(inv(.35, 1, f));
  for (let j = Math.min(n - 1, k + 2); j > k; j--) kartuApp(ctx, (j - k - g) * 212, 30, 190, 330, i0 + j);
  const fy = 30 - easeIn(f) * 760; kartuApp(ctx, 0, fy, 190, 330, i0 + k, { rot: -f * .3 });
  if (f > .05 && f < .9) for (let q = 0; q < 3; q++) line(ctx, -50 + q * 50, fy + 200 + q * 14, -50 + q * 50, fy + 300 + q * 14, 8, 'rgba(255,255,255,.85)');
}
const swPh = (lt, times, d = .3) => times.reduce((a, s) => a + easeInOut(inv(s, s + d, lt)), 0);
// isi layar: tumpukan kartu banyak (HP Rani). m 0..1 = kartu yang sudah muncul
function isiTumpuk(ctx, m, o = {}) {
  ctx.fillStyle = APP.biruAbu; ctx.fillRect(-LW, -LH, LW * 2, LH * 2); const N = 9;
  for (let j = 0; j < N; j++) { const q = inv(j / N * .85, j / N * .85 + .2, m); if (q <= 0) continue; kartuApp(ctx, -96 + j * 24, -168 + j * 42 + (1 - easeOut(q)) * 320, 180, 290, j + 2, { a: q * 3 }); }
}
// isi layar: layar utama (grid ikon) + bilah kecerahan opsional
function isiHome(ctx, o = {}) {
  const g = ctx.createLinearGradient(0, -LH, 0, LH); g.addColorStop(0, '#7fb8ff'); g.addColorStop(1, '#b59cff'); ctx.fillStyle = g; ctx.fillRect(-LW, -LH, LW * 2, LH * 2);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) drawIkon(ctx, -82 + c * 82, -150 + r * 92, 28, r * 3 + c);
  if (o.cerah != null) { const b = () => rrect(ctx, -110, 128, 220, 44, 22); b(); fillStroke(ctx, 'rgba(255,255,255,.4)', 5, APP.tinta); ctx.save(); b(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-110, 128, 220 * clamp(o.cerah), 44); ctx.restore(); circle(ctx, -86, 150, 12); ctx.fillStyle = '#ffb800'; ctx.fill(); }
}
// isi layar: angka baterai besar. o: { face, t }
function isiPersen(ctx, pct, o = {}) {
  const p = clamp(pct / 100), c = p > .5 ? APP.hijau : p > .2 ? APP.kuning : APP.merah; ctx.fillStyle = o.bg || APP.layar; ctx.fillRect(-LW, -LH, LW * 2, LH * 2);
  rrect(ctx, -30, -214, 60, 26, 8); fillStroke(ctx, APP.tinta, 6); rrect(ctx, -84, -192, 168, 300, 28); fillStroke(ctx, '#fff', 9);
  ctx.save(); rrect(ctx, -74, -182, 148, 280, 20); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(-74, 98 - 280 * p, 148, 280 * p); ctx.restore();
  if (o.face) propFace(ctx, 0, -50, 128, o.face, { t: o.t || 0 });
  text(ctx, Math.round(pct) + '%', 0, 190, 84, c, INK, 10);
}
// isi layar: daftar pemakaian baterai. rows: [{ i | 'layar', pct, bar 0..1, k 0..1, face, col }]
function isiBaterai(ctx, rows, o = {}) {
  ctx.fillStyle = '#f4f6fb'; ctx.fillRect(-LW, -LH, LW * 2, LH * 2);
  text(ctx, 'BATERAI', 0, -LH + 92, 36, APP.tinta, INK, 0); line(ctx, -LW + 20, -LH + 122, LW - 20, -LH + 122, 4, '#c9d3e6');
  rows.forEach((r, j) => {
    const y = -LH + 172 + j * 80, k = clamp(r.k == null ? 1 : r.k); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 3); ctx.translate((1 - easeOut(k)) * 140, 0);
    if (r.hl) { rrect(ctx, -LW + 8, y - 36, LW * 2 - 16, 72, 16); ctx.fillStyle = `rgba(255,210,58,${.45 * r.hl})`; ctx.fill(); }
    if (r.i === 'layar') drawIkonLayar(ctx, -LW + 46, y, 28, { face: r.face, t: o.t }); else drawIkon(ctx, -LW + 46, y, 28, r.i, { face: r.face, t: o.t });
    rrect(ctx, -LW + 88, y - 13, 104, 26, 13); ctx.fillStyle = '#dde3ef'; ctx.fill(); const bw = 104 * clamp(r.bar);
    if (bw > 2) { rrect(ctx, -LW + 88, y - 13, Math.max(26, bw), 26, 13); ctx.fillStyle = r.col || '#4f86d9'; ctx.fill(); }
    text(ctx, Math.round(r.pct) + '%', LW - 36, y, 26, APP.tinta, INK, 0);
    ctx.restore();
  });
}
// isi layar: pusat kontrol kecerahan (bilah tegak)
function isiCerah(ctx, v, o = {}) {
  ctx.fillStyle = '#3a3f5c'; ctx.fillRect(-LW, -LH, LW * 2, LH * 2); const b = () => rrect(ctx, -62, -180, 124, 360, 42);
  b(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill(); ctx.save(); b(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-62, 180 - 360 * clamp(v), 124, 360 * clamp(v)); ctx.restore(); b(); fillStroke(ctx, null, 6, '#fff');
  circle(ctx, 0, 128, 18); ctx.fillStyle = '#ffb800'; ctx.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(ctx, Math.cos(a) * 26, 128 + Math.sin(a) * 26, Math.cos(a) * 36, 128 + Math.sin(a) * 36, 6, '#ffb800'); }
}
// ===== jempol kecil (garis tinta) dari tangan ke ujung
function jempolGaris(ctx, a, b) { line(ctx, a[0], a[1], b[0], b[1], 24); circle(ctx, b[0], b[1], 15); ctx.fillStyle = INK; ctx.fill(); }
// ===== jempol besar (close-up). (x,y) = pangkal kepalan, jempol mengarah ke atas. o: { merah 0..1, t, plester }
function drawJempol(ctx, x, y, s = 1, rot = 0, o = {}) {
  const m = clamp(o.merah || 0), t = o.t || 0, sw = 1 + .045 * m * Math.max(0, Math.sin(t * 13)); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sw, s * sw);
  const kulit = mixC('#ffffff', '#ffb3a8', m * .6), jp = mixC('#ffffff', '#ff6a5a', m * .85);
  rrect(ctx, -130, -10, 280, 250, 90); fillStroke(ctx, kulit, 11); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(40, 50 + k * 58); ctx.quadraticCurveTo(110, 44 + k * 58, 146, 60 + k * 58); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-112, 70); ctx.lineTo(-112, -200); ctx.arc(-44, -200, 68, Math.PI, 0); ctx.lineTo(24, 30); ctx.closePath(); fillStroke(ctx, jp, 11);
  rrect(ctx, -82, -258, 76, 70, 26); fillStroke(ctx, mixC('#fff3ee', '#ffc2b8', m), 7);
  if (o.plester) { ctx.save(); ctx.rotate(-.12); rrect(ctx, -126, -140, 160, 56, 14); fillStroke(ctx, '#f2c48e', 7); for (let i = 0; i < 6; i++) { circle(ctx, -100 + i * 22, -112, 4); ctx.fillStyle = 'rgba(120,70,30,.5)'; ctx.fill(); } ctx.restore(); }
  if (m > .2) for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 - .9 + i * .9, r0 = 120 + 14 * Math.sin(t * 13); ctx.save(); ctx.translate(-44, -200); line(ctx, Math.cos(a) * r0, Math.sin(a) * r0, Math.cos(a) * (r0 + 50), Math.sin(a) * (r0 + 50), 11, '#ff4a3a'); ctx.restore(); }
  ctx.restore();
}
// ===== jam digital (koordinat layar)
function jamDigital(ctx, str, x, y, k, col = '#7cf0a0') {
  if (k <= 0) return; scr(ctx, c => { c.save(); c.translate(x, y); const s = backOut(clamp(k)); c.scale(s, s); c.rotate(-.03); rrect(c, -190, -78, 380, 156, 30); fillStroke(c, '#1e2338', 12); text(c, str, 0, 6, 104, col, INK, 0); c.restore(); });
}
// ===== kasur kecil tempat aplikasi tidur. (x,y) = tengah dasar. o: { i, face, t, kosong, selimut 0..1 }
function kasurApp(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 6, 150, 18); ctx.fillStyle = 'rgba(20,20,60,.2)'; ctx.fill();
  rrect(ctx, -150, -150, 28, 150, 10); fillStroke(ctx, '#c68a55', 7); rrect(ctx, -140, -70, 290, 50, 16); fillStroke(ctx, '#fffaf0', 7); rrect(ctx, -144, -32, 298, 32, 10); fillStroke(ctx, '#c68a55', 7);
  ellipse(ctx, -84, -86, 52, 20); fillStroke(ctx, '#ffffff', 6);
  if (!o.kosong) drawIkon(ctx, -76, -120, 34, o.i || 0, { face: o.face, t: o.t, rot: -.12 });
  if (!o.kosong && (o.selimut == null ? 1 : o.selimut) > 0) { ctx.beginPath(); ctx.moveTo(-40, -20); ctx.quadraticCurveTo(-46, -92, -6, -96); ctx.quadraticCurveTo(80, -104, 146, -80); ctx.lineTo(150, -20); ctx.closePath(); fillStroke(ctx, ikonOf(o.i || 0)[0], 7); }
  ctx.restore();
}
// ===== tong sampah dapur. (x,y) = tengah dasar
function drawTongA(ctx, x, y, s = 1, buka = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 120, 16); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  path(ctx, [[-100, -250], [100, -250], [80, 0], [-80, 0]]); fillStroke(ctx, '#3f8f6a', 9); for (const xx of [-44, 0, 44]) line(ctx, xx, -220, xx * .85, -30, 6, 'rgba(0,40,20,.35)');
  ctx.save(); ctx.translate(-104, -258); ctx.rotate(-buka * 1.2); rrect(ctx, 0, -12, 208, 24, 10); fillStroke(ctx, '#2f7656', 8); ctx.restore();
  ctx.restore();
}

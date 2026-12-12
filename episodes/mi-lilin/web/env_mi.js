// ---------- Aset episode "Air rebusan mi instan ada lilinnya?" (12-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet MIP terkunci, tata letak MIL terkunci. Dapur = dapurBack/dapurMeja (env_listrik) + drawStove (env_kerupuk).
const MIP = {
  mi: '#f7d25f', miDk: '#d79f2e', miPucat: '#f3e3b4', miGor: '#eeb03c', air: '#bfe6ff', keruh: '#f2d98a', keruhDk: '#d9b458', minyak: '#ffcf33', minyakDk: '#e09a12',
  pot: '#4f86d9', potDk: '#2f5ca6', potHi: '#86b1f2', kaca: 'rgba(226,244,255,.42)', kacaGaris: '#5b7aa0', lilin: '#ff9ac4', lilinDk: '#e0629a', lilinCair: '#ffb9d6',
  api: '#ffb327', apiHi: '#fff3a8', kayu: '#e0b277', gosong: '#3a2c28', kuah: '#e7b878', bakso: '#b98a6a', baksoDk: '#8f6448', mangkok: '#ffffff', strip: '#2f6fe0', sumbu: '#fffaf0',
};
const MIL = { top: 1330, ft: 1460, pot: [[250, 1256], [540, 1256], [830, 1256]], stoveS: .58, potS: .6, budi: 270, rani: 870, ibu: 570, gB: [455, 1330], gR: [690, 1330] };

// jendela malam (menimpa jendela siang kitchenBG flat) + rembulan
function jendelaMalam(ctx, t) {
  for (const wx of [70, -800]) {
    ctx.save(); rrect(ctx, wx + 4, 154, 322, 392, 16); ctx.clip(); const g = ctx.createLinearGradient(0, 150, 0, 550); g.addColorStop(0, '#18204f'); g.addColorStop(1, '#3d4a94'); ctx.fillStyle = g; ctx.fillRect(wx, 150, 330, 400);
    circle(ctx, wx + 250, 240, 40); ctx.fillStyle = '#fff6cf'; ctx.fill(); circle(ctx, wx + 234, 230, 36); ctx.fillStyle = '#1d2659'; ctx.fill();
    const r = rng(6); for (let i = 0; i < 16; i++) { const a = .5 + .5 * Math.sin(t * 2 + i * 2); circle(ctx, wx + 20 + r() * 290, 170 + r() * 340, 2.5 + r() * 2.5); ctx.fillStyle = `rgba(255,255,255,${.4 + .5 * a})`; ctx.fill(); } ctx.restore();
    line(ctx, wx + 165, 150, wx + 165, 550, 8, '#8a5a34'); line(ctx, wx, 350, wx + 330, 350, 8, '#8a5a34');
  }
}
// untaian mi. (x,y) = titik jepit. o: { t, len, n, w, curl 0..1 (keriting kenyal) , col, sway, gloss 0..1, drip 0..1 }
function drawUntai(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, len = o.len || 200, n = o.n || 11, w = o.w || 90, cu = o.curl == null ? .6 : o.curl, sw = o.sway == null ? 8 : o.sway, q = rng(o.seed || 12);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const strands = []; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - .5 : 0, L = len * (.78 + q() * .3), ph = q() * 6; const pts = [];
    for (let k = 0; k <= 16; k++) { const p = k / 16, spread = easeOut(Math.min(1, p * 2.6)); pts.push([u * w * spread + Math.sin(p * (9 + cu * 9) + ph) * (3 + 11 * cu) * Math.min(1, p * 4) + Math.sin(t * 2.2 + p * 2) * sw * p, p * L]); } strands.push(pts); }
  const tr = p => { ctx.beginPath(); p.forEach((a, i) => i ? ctx.lineTo(a[0], a[1]) : ctx.moveTo(a[0], a[1])); };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strands.forEach(p => { tr(p); ctx.lineWidth = 17; ctx.strokeStyle = INK; ctx.stroke(); });
  strands.forEach((p, i) => { tr(p); ctx.lineWidth = 10; ctx.strokeStyle = i % 2 ? (o.col || MIP.mi) : mixC(o.col || MIP.mi, MIP.miDk, .28); ctx.stroke(); });
  if (o.gloss) { ctx.globalAlpha = .8 * o.gloss; strands.forEach((p, i) => { if (i % 2) return; const k = 4 + i % 5; ctx.beginPath(); ctx.moveTo(p[k][0] - 2, p[k][1]); ctx.lineTo(p[k + 2][0] - 2, p[k + 2][1]); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke(); }); ctx.globalAlpha = 1; }
  if (o.drip) strands.forEach((p, i) => { if (i % 3) return; const f = (t * 1.5 + i * .37) % 1; sweat(ctx, p[16][0], p[16][1] + 14 + f * 120, 11, (1 - f) * o.drip); });
  ctx.restore();
}
// sumpit dari tangan (hx,hy) ke titik jepit (px,py)
function drawSumpit(ctx, hx, hy, px, py) {
  const a = Math.atan2(py - hy, px - hx), bx = hx - Math.cos(a) * 60, by = hy - Math.sin(a) * 60;
  for (const d of [-9, 9]) { const ox = -Math.sin(a) * d, oy = Math.cos(a) * d; line(ctx, bx + ox, by + oy, px + Math.cos(a) * 22, py + Math.sin(a) * 22, 15); line(ctx, bx + ox, by + oy, px + Math.cos(a) * 22, py + Math.sin(a) * 22, 8, MIP.kayu); }
}
// minyak mengambang (elips permukaan rx, ry di pusat cx,cy)
function minyakApung(ctx, cx, cy, rx, ry, k, t, seed = 5, n = 14) {
  if (k <= 0) return; const q = rng(seed); ctx.save(); ellipse(ctx, cx, cy, rx, ry); ctx.clip();
  for (let i = 0; i < n; i++) { const a = q() * TAU + t * .12, d = Math.sqrt(q()) * .88, r = rx * (.05 + q() * .09) * Math.min(1, k * 1.6); const x = cx + Math.cos(a) * d * rx, y = cy + Math.sin(a) * d * ry;
    ellipse(ctx, x, y, r, r * ry / rx * 1.5); ctx.fillStyle = MIP.minyak; ctx.globalAlpha = .9 * k; ctx.fill(); ctx.lineWidth = Math.max(2, rx * .014); ctx.strokeStyle = MIP.minyakDk; ctx.stroke(); ellipse(ctx, x - r * .3, y - r * .18 * ry / rx * 2, r * .3, r * .16 * ry / rx * 2); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
// Panci mi. (x,y) = dasar tengah. o: { t, keruh 0..1, oil 0..1, boil 0..1, steam 0..1, num, mi 0..1 (mi di dalam) }
function drawPanciMi(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, b = clamp(o.boil || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx, 1); rrect(ctx, 168, -160, 56, 26, 13); fillStroke(ctx, '#38405a', 7); ctx.restore(); }
  const body = () => rrect(ctx, -180, -190, 360, 190, [6, 6, 36, 36]);
  body(); const gg = ctx.createLinearGradient(-180, 0, 180, 0); gg.addColorStop(0, MIP.potHi); gg.addColorStop(.35, MIP.pot); gg.addColorStop(1, MIP.potDk); ctx.fillStyle = gg; ctx.fill(); body(); fillStroke(ctx, null, 8);
  if (o.num) { circle(ctx, 0, -92, 62); fillStroke(ctx, '#fff', 8); text(ctx, String(o.num), 0, -86, 92, INK, INK, 0); }
  ellipse(ctx, 0, -190, 180, 40); fillStroke(ctx, MIP.potHi, 8);
  ctx.save(); ellipse(ctx, 0, -186, 164, 32); ctx.clip(); ctx.fillStyle = mixC(MIP.air, MIP.keruh, o.keruh || 0); ctx.fillRect(-180, -230, 360, 90);
  if (o.mi > 0) { ctx.globalAlpha = o.mi; ctx.lineWidth = 8; for (let i = 0; i < 10; i++) { ctx.strokeStyle = i % 2 ? MIP.mi : MIP.miDk; ctx.beginPath(); for (let k = 0; k <= 14; k++) { const xx = -130 + k * 19, yy = -206 + i * 4.6 + Math.sin(k * 1.4 + i * 2.1 + t * 3 * b) * 7; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.globalAlpha = 1; }
  const q = rng(3); for (let i = 0; i < Math.round(22 * b); i++) { const bx = (q() - .5) * 300, by = -186 + (q() - .5) * 50, ph = (t * (2 + q() * 1.6) + q()) % 1; circle(ctx, bx, by, 5 + 10 * ph); ctx.lineWidth = 3.5; ctx.strokeStyle = `rgba(255,255,255,${1 - ph})`; ctx.stroke(); }
  ctx.restore(); minyakApung(ctx, 0, -186, 162, 31, clamp(o.oil || 0), t, 5, 15);
  if (o.steam > 0) for (let i = 0; i < 4; i++) { const p = (t * .45 + i * .26) % 1; uap(ctx, (i - 1.5) * 74 + Math.sin(t * 2 + i * 2) * 14, -240 - p * 240, 37 + p * 58, (1 - p) * .7 * Math.min(1, o.steam)); }
  ctx.restore();
}
function drawApi(ctx, x, y, s = 1, t = 0, k = 1) {
  if (k <= 0) return; const f = 1 + .08 * Math.sin(t * 21) + .05 * Math.sin(t * 33); ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k * f);
  const g = ctx.createRadialGradient(0, -34, 4, 0, -34, 150); g.addColorStop(0, 'rgba(255,200,80,.55)'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.fillRect(-150, -190, 300, 300);
  ctx.beginPath(); ctx.moveTo(0, -84); ctx.quadraticCurveTo(34, -34, 22, -10); ctx.quadraticCurveTo(0, 12, -22, -10); ctx.quadraticCurveTo(-34, -34, 0, -84); ctx.closePath(); fillStroke(ctx, MIP.api, 6);
  ctx.beginPath(); ctx.moveTo(0, -50); ctx.quadraticCurveTo(15, -22, 9, -8); ctx.quadraticCurveTo(0, 2, -9, -8); ctx.quadraticCurveTo(-15, -22, 0, -50); ctx.closePath(); ctx.fillStyle = MIP.apiHi; ctx.fill(); ctx.restore();
}
// Gelas percobaan. (x,y) = dasar tengah (rot memutar di tengah gelas). o: { t, fill 0..1, isi 'mi'|'lilin', beku 0..1, oil, wick 0..1, flame 0..1, smoke 0..1, rot, slosh }
function drawGelasL(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, f = clamp(o.fill || 0), lil = o.isi === 'lilin', col = lil ? mixC(MIP.lilinCair, MIP.lilin, o.beku || 0) : MIP.keruh, sl = o.slosh || 0;
  ctx.save(); ctx.translate(x, y - 115 * s); ctx.scale(s, s); ctx.rotate(o.rot || 0); ctx.translate(0, 115);
  if (!o.rot) { ellipse(ctx, 0, 2, 84, 12); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill(); }
  const body = () => { ctx.beginPath(); ctx.moveTo(-86, -230); ctx.lineTo(86, -230); ctx.lineTo(70, -10); ctx.quadraticCurveTo(68, 0, 56, 0); ctx.lineTo(-56, 0); ctx.quadraticCurveTo(-68, 0, -70, -10); ctx.closePath(); };
  body(); ctx.fillStyle = MIP.kaca; ctx.fill();
  if (f > 0) { const yt = -14 - 170 * f, hw = 70 + 16 * (-yt / 230), dy = Math.sin(t * 7) * 14 * sl; ctx.save(); body(); ctx.clip(); path(ctx, [[-120, yt + dy], [120, yt - dy], [120, 10], [-120, 10]]); ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = 'rgba(60,30,20,.1)'; ctx.fillRect(20, yt - 20, 100, 260);
    if (lil) { if (o.beku > .5) { const q = rng(8); for (let i = 0; i < 7; i++) { circle(ctx, (q() - .5) * 110, yt + 30 + q() * 110, 5); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); } } }
    else { const q = rng(4); for (let i = 0; i < 16; i++) { const p = (q() + t * .06 * (1 + 4 * sl)) % 1; circle(ctx, (q() - .5) * 120, yt + 20 + p * 150, 5 + q() * 7); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); } }
    ctx.restore(); ctx.save(); ctx.translate(0, yt); ctx.rotate(-Math.atan2(dy, 90)); ellipse(ctx, 0, 0, hw - 5, 13); fillStroke(ctx, lil ? mixC('#ffd7e8', '#ffb3d2', o.beku || 0) : '#ffe9a8', 5, lil ? MIP.lilinDk : MIP.keruhDk); if (o.oil) minyakApung(ctx, 0, 0, hw - 8, 11, o.oil, t, 9, 11); ctx.restore();
    if (o.wick > 0) { const top = yt - 62 * o.wick; line(ctx, 0, yt + 60, 0, top, 10); line(ctx, 0, yt + 60, 0, top, 5, MIP.sumbu); if (o.flame > 0) drawApi(ctx, 0, top, .9, t, o.flame);
      if (o.smoke > 0) for (let i = 0; i < 4; i++) { const p = (t * 1.1 + i * .25) % 1; puff(ctx, Math.sin(t * 4 + i) * 12, top - 14 - p * 130, 12 + p * 24, t, '#cfd3dd', i + 3, (1 - p) * .9 * o.smoke); } }
  }
  rrect(ctx, -66, -200, 14, 150, 7); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); body(); fillStroke(ctx, null, 7, MIP.kacaGaris); ctx.beginPath(); ctx.moveTo(-86, -230); ctx.lineTo(86, -230); ctx.lineWidth = 10; ctx.strokeStyle = '#f2fbff'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = MIP.kacaGaris; ctx.stroke();
  ctx.restore();
}
const gelasMulut = (g, s = 1) => [g[0], g[1] - 230 * s];
// lilin ulang tahun (x,y) = dasar. o: { h, flame, t, melt 0..1 }
function drawLilinUltah(ctx, x, y, s = 1, o = {}) {
  const h = (o.h || 150) * (1 - .6 * (o.melt || 0)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
  rrect(ctx, -15, -h, 30, h, 8); fillStroke(ctx, MIP.lilin, 6); ctx.save(); rrect(ctx, -15, -h, 30, h, 8); ctx.clip(); for (let i = -1; i < 8; i++) { path(ctx, [[-20, -i * 34], [20, -i * 34 - 22], [20, -i * 34 - 36], [-20, -i * 34 - 14]]); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore(); rrect(ctx, -15, -h, 30, h, 8); fillStroke(ctx, null, 6);
  line(ctx, 0, -h, 0, -h - 16, 5); if (o.flame) drawApi(ctx, 0, -h - 12, .5, o.t || 0, o.flame); ctx.restore();
}
// panci kecil bergagang (melelehkan lilin). tip = sudut tuang; mulut tuang di kiri
function drawPanciKecil(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.tip || 0); line(ctx, 70, -50, 190, -70, 24); line(ctx, 70, -50, 190, -70, 14, '#8a5a34');
  if (o.isi) { const q = o.isi; for (let i = 0; i < 4; i++) drawLilinUltah(ctx, -50 + i * 32, -30, .8, { rot: (i - 1.5) * .16, melt: q, h: 150 }); }
  const b = () => rrect(ctx, -90, -80, 180, 80, [4, 4, 26, 26]); b(); fillStroke(ctx, STEEL, 7); ctx.fillStyle = 'rgba(40,50,90,.15)'; ctx.fillRect(20, -76, 66, 70); rrect(ctx, -96, -90, 192, 18, 8); fillStroke(ctx, '#eef2fa', 6); ctx.restore();
}
// aliran cairan melengkung dari p0 ke p1
function aliranL(ctx, p0, p1, w, col, t, k = 1) {
  if (k <= 0) return; const y1 = lerp(p0[1], p1[1], k), x1 = p1[0], mk = lw => { ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(x1, p0[1] + 6, x1 + Math.sin(t * 20) * 2, y1); ctx.lineWidth = lw; ctx.lineCap = 'round'; };
  mk(w + 10); ctx.strokeStyle = INK; ctx.stroke(); mk(w); ctx.strokeStyle = col; ctx.stroke();
}
// korek api. (x,y) = pangkal; kepala di ujung atas. o: { rot, flame, burnt }
function drawKorek(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); line(ctx, 0, 0, 0, -110, 14); line(ctx, 0, 0, 0, -110, 8, o.burnt ? '#8d6b4b' : MIP.kayu); if (o.burnt) line(ctx, 0, -70, 0, -110, 8, MIP.gosong);
  circle(ctx, 0, -114, 10); fillStroke(ctx, o.burnt ? MIP.gosong : '#e5392f', 4); if (o.flame) drawApi(ctx, 0, -112, .6, o.t || 0, o.flame); ctx.restore();
}
// blok mi. gor 0..1 = pucat -> emas. (x,y) = pusat
function drawBlokMi(ctx, x, y, s = 1, gor = 1, o = {}) {
  const col = mixC(MIP.miPucat, MIP.miGor, gor), dk = mixC('#cdb67c', '#a8701a', gor); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
  const b = () => rrect(ctx, -120, -70, 240, 140, 30); b(); fillStroke(ctx, dk, 9); ctx.save(); b(); ctx.clip(); ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let r = 0; r < 8; r++) { ctx.beginPath(); for (let k = 0; k <= 26; k++) { const xx = -130 + k * 10, yy = -62 + r * 18 + Math.sin(k * 1.25 + r * 1.9) * 8; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.strokeStyle = r % 2 ? col : mixC(col, '#ffffff', .25); ctx.stroke(); } ctx.restore(); b(); fillStroke(ctx, null, 9); ctx.restore();
}
// bungkus mi polos (tanpa merek)
function drawBungkus(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const zig = (yy, d) => { const p = []; for (let i = 0; i <= 12; i++) p.push([-140 + i * 280 / 12, yy + (i % 2 ? d : 0)]); return p; };
  path(ctx, [...zig(-110, -12), ...zig(110, 12).reverse()]); fillStroke(ctx, '#e8453c', 9); rrect(ctx, -140, -20, 280, 62, 0); ctx.fillStyle = '#ffd23a'; ctx.fill(); text(ctx, 'MI INSTAN', 0, 12, 44, INK, INK, 0);
  rrect(ctx, -110, -84, 60, 40, 12); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); line(ctx, -138, -88, 138, -88, 4); line(ctx, -138, 88, 138, 88, 4); ctx.restore();
}
// pabrik: dinding + bak minyak potongan. Koordinat dunia 1080x1920 (pusat 540, 960). lv = y permukaan minyak
const PBK = { lv: 1010, x0: 150, x1: 930, dasar: 1330 };
function pabrikBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 0, 0, 1900); g.addColorStop(0, '#cfe3f5'); g.addColorStop(1, '#9dbbd8'); ctx.fillStyle = g; ctx.fillRect(-1500, -1200, 4200, 4400);
  ctx.strokeStyle = 'rgba(60,90,130,.16)'; ctx.lineWidth = 6; for (let x = -1500; x < 2700; x += 180) { ctx.beginPath(); ctx.moveTo(x, -1200); ctx.lineTo(x, 1500); ctx.stroke(); }
  rrect(ctx, -1500, 470, 4200, 44, 10); fillStroke(ctx, '#f2b52a', 8); for (let x = -1500; x < 2700; x += 120) { path(ctx, [[x, 474], [x + 50, 474], [x + 20, 510], [x - 30, 510]]); ctx.fillStyle = INK; ctx.fill(); }
  ctx.fillStyle = '#7f93ab'; ctx.fillRect(-1500, 1500, 4200, 1500); line(ctx, -1500, 1500, 2700, 1500, 9);
  const { lv, x0, x1, dasar } = PBK; rrect(ctx, x0 - 40, lv - 90, x1 - x0 + 80, dasar - lv + 150, 40); fillStroke(ctx, STEEL2, 10); rrect(ctx, x0, lv - 70, x1 - x0, dasar - lv + 90, 26); ctx.fillStyle = '#e9eef6'; ctx.fill();
  ctx.save(); rrect(ctx, x0, lv - 70, x1 - x0, dasar - lv + 90, 26); ctx.clip(); const h = ctx.createLinearGradient(0, lv, 0, dasar); h.addColorStop(0, '#ffd65a'); h.addColorStop(1, '#e59a1c'); ctx.fillStyle = h; ctx.beginPath(); ctx.moveTo(x0, lv); for (let x = x0; x <= x1; x += 20) ctx.lineTo(x, lv + Math.sin(x * .03 + t * 6) * 5 * (o.panas || .3)); ctx.lineTo(x1, dasar + 40); ctx.lineTo(x0, dasar + 40); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = MIP.minyakDk; ctx.stroke();
  const q = rng(15); for (let i = 0; i < 60 * (o.panas || 0); i++) { const p = (q() + t * (.7 + q() * .6)) % 1; circle(ctx, x0 + 40 + q() * (x1 - x0 - 80), lerp(dasar, lv, p), 5 + q() * 11); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); } ctx.restore(); rrect(ctx, x0, lv - 70, x1 - x0, dasar - lv + 90, 26); fillStroke(ctx, null, 8);
  for (let i = 0; i < 5; i++) { const fx = x0 + 110 + i * 140; drawApi(ctx, fx, dasar + 130, .8, t + i, 1); }
  text(ctx, 'MINYAK PANAS', 540, dasar + 250, 58, '#fff', INK, 12);
}
function drawKeranjang(ctx, x, y, s = 1) {   // keranjang kawat + tali
  line(ctx, x, y - 2000, x, y - 170 * s, 14); line(ctx, x, y - 2000, x, y - 170 * s, 7, STEEL); path(ctx, [[x, y - 170 * s], [x - 180 * s, y - 60 * s]], false); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); path(ctx, [[x, y - 170 * s], [x + 180 * s, y - 60 * s]], false); ctx.stroke();
  path(ctx, [[x - 190 * s, y - 60 * s], [x + 190 * s, y - 60 * s], [x + 160 * s, y + 90 * s], [x - 160 * s, y + 90 * s]]); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = STEEL2; for (let i = 1; i < 7; i++) { const u = i / 7; ctx.beginPath(); ctx.moveTo(lerp(x - 190 * s, x + 190 * s, u), y - 60 * s); ctx.lineTo(lerp(x - 160 * s, x + 160 * s, u), y + 90 * s); ctx.stroke(); }
}
// panci potongan (dunia 1080x1920). o: { urai 0..1 (mi terurai), oil 0..1 (minyak naik), pati 0..1 (tepung menyebar), keruh 0..1 }
const PTG = { x0: 130, x1: 950, lv: 720, dasar: 1290 };
function potongPanciMi(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const { x0, x1, lv, dasar } = PTG, ur = clamp(o.urai || 0), oil = clamp(o.oil || 0), pa = clamp(o.pati || 0);
  const g = ctx.createLinearGradient(0, 200, 0, 1700); g.addColorStop(0, '#ffe9ad'); g.addColorStop(1, '#ffc766'); ctx.fillStyle = g; ctx.fillRect(-1500, -1200, 4200, 4400);
  for (let i = 0; i < 6; i++) drawApi(ctx, x0 + 80 + i * 132, dasar + 170, 1.1, t + i, 1);
  rrect(ctx, x0 - 44, lv - 150, x1 - x0 + 88, dasar - lv + 200, [10, 10, 70, 70]); fillStroke(ctx, MIP.pot, 11); ctx.save(); rrect(ctx, x0, lv - 150, x1 - x0, dasar - lv + 156, [0, 0, 44, 44]); ctx.clip(); ctx.fillStyle = '#fdf6e6'; ctx.fillRect(x0, lv - 160, x1 - x0, 900);
  const wy = x => lv + Math.sin(x * .02 + t * 3) * 7; ctx.beginPath(); ctx.moveTo(x0, wy(x0)); for (let x = x0; x <= x1; x += 20) ctx.lineTo(x, wy(x)); ctx.lineTo(x1, dasar + 20); ctx.lineTo(x0, dasar + 20); ctx.closePath(); ctx.fillStyle = mixC(MIP.air, MIP.keruh, o.keruh || 0); ctx.fill();
  // awan tepung
  const q = rng(31); for (let i = 0; i < 34; i++) { const a = -Math.PI * q(), d = 60 + q() * 520 * easeOut(clamp(pa * 1.3 - q() * .3)), px = 540 + Math.cos(a) * d * .85, py = 1180 + Math.sin(a) * d * .75; if (pa > .02) { circle(ctx, px + Math.sin(t + i) * 8, py, 18 + q() * 46 * pa); ctx.fillStyle = `rgba(255,252,236,${.5 * Math.min(1, pa * 2)})`; ctx.fill(); } }
  // mi
  if (ur < 1) { ctx.save(); ctx.globalAlpha = 1 - ur; drawBlokMi(ctx, 540, 1180, 1.5 * (1 + ur * .25), 1); ctx.restore(); }
  if (ur > 0) { ctx.save(); ctx.globalAlpha = ur; ctx.lineCap = 'round'; for (const [lw, c] of [[20, INK], [12, null]]) for (let i = 0; i < 10; i++) { ctx.beginPath(); for (let k = 0; k <= 24; k++) { const xx = 540 + (k / 24 - .5) * (420 + 260 * ur), yy = 1110 + i * 17 + Math.sin(k * 1.1 + i * 2 + t * 2) * (14 + 14 * ur); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = lw; ctx.strokeStyle = c || (i % 2 ? MIP.mi : MIP.miDk); ctx.stroke(); } ctx.restore(); }
  // butir minyak naik lalu berkumpul di permukaan
  const r = rng(77); for (let i = 0; i < 26; i++) { const d = r() * .6, p = easeInOutL(clamp((oil * 1.6 - d) / 1)), sx = 340 + r() * 400, ex = x0 + 40 + r() * (x1 - x0 - 80), rr = 13 + r() * 17; if (p <= 0) continue; const px = lerp(sx, ex, p) + Math.sin(t * 2 + i) * 6, py = lerp(1130, wy(ex) + 10, p); ellipse(ctx, px, py, rr * (1 + .5 * inv(.9, 1, p)), rr * (1 - .45 * inv(.9, 1, p))); fillStroke(ctx, MIP.minyak, 5, MIP.minyakDk); circle(ctx, px - rr * .3, py - rr * .3, rr * .22); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); rrect(ctx, x0, lv - 150, x1 - x0, dasar - lv + 156, [0, 0, 44, 44]); fillStroke(ctx, null, 9); rrect(ctx, x0 - 64, lv - 168, x1 - x0 + 128, 34, 14); fillStroke(ctx, MIP.potHi, 9);
}
const easeInOutL = x => x * x * (3 - 2 * x);
// mangkok bakso tampak 3/4. (x,y) = dasar. o: { t, oil, faces: [face,...], steam }
function drawMangkokBakso(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 6, 190, 18); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ellipse(ctx, 0, -190, 250, 78); fillStroke(ctx, '#fff', 9); ellipse(ctx, 0, -184, 226, 64); ctx.fillStyle = MIP.kuah; ctx.fill(); minyakApung(ctx, 0, -184, 222, 62, o.oil == null ? 1 : o.oil, t, 21, 20);
  const pos = [[-110, -214, 70], [20, -236, 78], [128, -206, 62]]; pos.forEach(([bx, by, r], i) => { const bb = Math.sin(t * 2 + i * 2) * 4; circle(ctx, bx, by + bb, r); fillStroke(ctx, MIP.bakso, 8); ctx.save(); circle(ctx, bx, by + bb, r - 4); ctx.clip(); circle(ctx, bx + r * .35, by + bb + r * .3, r); ctx.globalCompositeOperation = 'destination-over'; ctx.restore(); ellipse(ctx, bx - r * .35, by + bb - r * .45, r * .22, r * .12, -.5); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); if (o.faces && o.faces[i]) propFace(ctx, bx, by + bb + 4, r * 1.5, o.faces[i], { t }); });
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -184, 226, 64, 0, 0, Math.PI); ctx.lineTo(-226, -184); ctx.closePath(); ctx.clip(); ctx.beginPath(); ctx.ellipse(0, -168, 226, 64, 0, 0, TAU); ctx.fillStyle = MIP.kuah; ctx.globalAlpha = .92; ctx.fill(); ctx.globalAlpha = 1; minyakApung(ctx, 0, -158, 205, 44, o.oil == null ? 1 : o.oil, t, 33, 14); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-250, -190); ctx.bezierCurveTo(-240, -40, -130, -10, -80, 0); ctx.lineTo(80, 0); ctx.bezierCurveTo(130, -10, 240, -40, 250, -190); ctx.ellipse(0, -190, 250, 78, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#fff', 9);
  ctx.beginPath(); ctx.moveTo(-228, -104); ctx.quadraticCurveTo(0, -14, 228, -104); ctx.lineWidth = 16; ctx.strokeStyle = MIP.strip; ctx.stroke();
  if (o.steam) for (let i = 0; i < 4; i++) { const p = (t * .45 + i * .26) % 1; uap(ctx, (i - 1.5) * 90, -310 - p * 220, 37 + p * 58, (1 - p) * .7); }
  ctx.restore();
}
// mangkok mi (garis merah). o: { steam, t, mi 0..1 }
function drawMangkokM(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 4, 120, 12); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill(); ellipse(ctx, 0, -120, 138, 34); fillStroke(ctx, '#fff', 7);
  ctx.save(); ellipse(ctx, 0, -118, 124, 26); ctx.clip(); ctx.fillStyle = '#f3c873'; ctx.fillRect(-140, -160, 280, 80); ctx.lineWidth = 8; for (let i = 0; i < 9; i++) { ctx.strokeStyle = i % 2 ? MIP.mi : MIP.miDk; ctx.beginPath(); for (let k = 0; k <= 14; k++) { const xx = -126 + k * 18, yy = -138 + i * 5 + Math.sin(k * 1.3 + i * 2) * 6; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-138, -120); ctx.bezierCurveTo(-130, -20, -70, -6, -46, 0); ctx.lineTo(46, 0); ctx.bezierCurveTo(70, -6, 130, -20, 138, -120); ctx.ellipse(0, -120, 138, 34, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#fff', 7); ctx.beginPath(); ctx.moveTo(-124, -66); ctx.quadraticCurveTo(0, -16, 124, -66); ctx.lineWidth = 10; ctx.strokeStyle = '#e5392f'; ctx.stroke();
  if (o.steam) for (let i = 0; i < 3; i++) { const p = (t * .5 + i * .33) % 1; uap(ctx, (i - 1) * 50, -170 - p * 180, 31 + p * 44, (1 - p) * .75 * o.steam); } ctx.restore();
}
function drawBenang(ctx, x, y, s = 1, rot = 0) {  // gulungan benang jahit
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const yy of [-100, 74]) { rrect(ctx, -84, yy, 168, 28, 10); fillStroke(ctx, MIP.kayu, 7); } rrect(ctx, -64, -74, 128, 150, 10); fillStroke(ctx, MIP.mi, 7); for (let i = 0; i < 9; i++) line(ctx, -60, -60 + i * 16, 60, -66 + i * 16, 4, MIP.miDk); ctx.beginPath(); ctx.moveTo(62, 50); ctx.bezierCurveTo(130, 60, 120, 130, 190, 120); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = MIP.mi; ctx.stroke(); ctx.restore();
}
function drawTepung(ctx, x, y, s = 1) {  // kantong tepung
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-100, -100, -70, -180); ctx.lineTo(-84, -214); ctx.lineTo(84, -214); ctx.lineTo(70, -180); ctx.quadraticCurveTo(100, -100, 80, 0); ctx.closePath(); fillStroke(ctx, '#fffaf0', 8); line(ctx, -70, -180, 70, -180, 7, '#c48a4a'); rrect(ctx, -62, -130, 124, 56, 10); fillStroke(ctx, '#8fd0f5', 5); text(ctx, 'TEPUNG', 0, -101, 28, INK, INK, 0); ctx.restore();
}
function drawBotolMny(ctx, x, y, s = 1) {  // botol minyak bening
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(-62, -130); ctx.quadraticCurveTo(-60, -170, -24, -184); ctx.lineTo(-24, -214); ctx.lineTo(24, -214); ctx.lineTo(24, -184); ctx.quadraticCurveTo(60, -170, 62, -130); ctx.lineTo(62, 0); ctx.closePath(); fillStroke(ctx, MIP.minyak, 8); rrect(ctx, -28, -240, 56, 32, 8); fillStroke(ctx, '#e5392f', 7); rrect(ctx, -50, -110, 100, 56, 10); fillStroke(ctx, '#fffaf0', 5); text(ctx, 'MINYAK', 0, -81, 25, INK, INK, 0); rrect(ctx, -48, -160, 14, 40, 7); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); ctx.restore();
}

// ---------- Aset episode "Kutu rambut padahal keramas tiga kali sehari" (12-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet KTP terkunci, tata letak KTL terkunci. Kamar mandi = env_kumis, ruang tengah = rumahBG (env_jemur).
const KTP = {
  badan: '#d9a86c', badanDk: '#a8743f', perut: '#c98f55', kaki: '#7a4f2c', capit: '#e8734a', busa: '#ffffff', busaDk: '#bfe0f2', air: '#a9dcff', airDk: '#5fb0e6',
  rambut: '#3a2a2e', rambutHi: '#6b5158', rambutBasah: '#2a1e24', kulit: '#f3c9a5', kulitDk: '#dfa67c', darah: '#e0332f', telur: '#fff3d6', serit: '#f2b52a', seritDk: '#b97a10',
  sofa: '#e8707f', sofaDk: '#b9485a', sofaHi: '#f58e9b', kolam: '#58c7ee', kolamDk: '#2b97c9', sampo: '#7bd3a0', emas: '#ffcf3a', emasDk: '#d99a1c', sepupu: '#8a5fd6', rambutSp: '#9a5a2c',
};
const KTL = { feet: 1560, s: 600, hy: 1560 - 459, hr: 114, rani: 620, budi: 250, sofaY: 1385, sr: 430, sb: 652 };
// ===== KUTU (tampak atas berwajah). (x,y) = tengah badan. o: { t, face, rot, walk 0..1, grab (jarak capit ke kiri/kanan, px), full 0..1 (perut merah), swim, koper, ganda }
function drawKutu(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, w = o.walk || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s * (o.squash || 1));
  // kaki bercapit
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const ph = Math.sin(t * 13 + i * 2.1 + (sd > 0 ? Math.PI : 0)) * 16 * w, y0 = -14 + i * 26, gx = o.grab ? o.grab : 96 - i * 5, ex = sd * gx, ey = y0 - 34 + i * 34 + ph;
    ctx.beginPath(); ctx.moveTo(sd * 38, y0); ctx.quadraticCurveTo(sd * (gx * .72), y0 - 22 + i * 12 + ph * .5, ex, ey); ctx.lineCap = 'round'; ctx.lineWidth = 19; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = KTP.kaki; ctx.stroke();
    // capit: huruf C menghadap luar
    ctx.beginPath(); ctx.arc(ex + sd * 13, ey, 15, sd > 0 ? Math.PI * .35 : -Math.PI * .65, sd > 0 ? Math.PI * 1.65 : Math.PI * .65); ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = KTP.capit; ctx.stroke(); }
  // perut
  ellipse(ctx, 0, 52, 56, 72); fillStroke(ctx, o.full ? mixC(KTP.perut, KTP.darah, o.full * .75) : KTP.perut, 8); ctx.save(); ellipse(ctx, 0, 52, 52, 68); ctx.clip(); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(0, 18 + i * 28, 58, 16, 0, .2, Math.PI - .2); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(90,50,25,.5)'; ctx.stroke(); } ctx.restore();
  // antena + kepala
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 26, -78); ctx.quadraticCurveTo(sd * 46, -108, sd * 62, -100 + Math.sin(t * 5 + sd) * 6); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, sd * 62, -100 + Math.sin(t * 5 + sd) * 6, 8); ctx.fillStyle = INK; ctx.fill(); }
  ellipse(ctx, 0, -42, 60, 54); fillStroke(ctx, KTP.badan, 8); ellipse(ctx, -20, -70, 16, 9, -.5); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  if (o.face) propFace(ctx, 0, -38, 92, o.face, { t });
  if (o.swim) { for (const sd of [-1, 1]) { circle(ctx, sd * 23, -46, 22); ctx.lineWidth = 8; ctx.strokeStyle = '#2f6fd1'; ctx.stroke(); } line(ctx, -60, -50, -44, -48, 9, '#2f6fd1'); line(ctx, 44, -48, 60, -50, 9, '#2f6fd1'); }
  if (o.koper) { rrect(ctx, 92, 40, 84, 60, 10); fillStroke(ctx, '#e8453c', 7); rrect(ctx, 116, 24, 36, 20, 8); fillStroke(ctx, null, 7); line(ctx, 92, 66, 176, 66, 5); }
  ctx.restore();
}
// barisan kutu di ubun-ubun tokoh. (hx,hy) = pusat kepala dunia. faces = [face,...]
function kutuKepala(ctx, hx, hy, faces, t, o = {}) {
  const n = faces.length; faces.forEach((f, i) => { const a = -Math.PI / 2 + (n > 1 ? (i / (n - 1) - .5) * (o.span || 1.7) : 0), r = KTL.hr + 4, b = Math.sin(t * 3 + i * 1.7) * 3; drawKutu(ctx, hx + Math.cos(a) * r, hy + Math.sin(a) * r + b, o.s || .42, Object.assign({ t: t + i, face: f, rot: a + Math.PI / 2 }, o.k || {}, (o.each || [])[i] || {})); });
}
// ===== busa: gumpalan bola. n bola di elips (rx, ry)
function drawBusa(ctx, x, y, rx, ry, t, seed = 3, n = 22) {
  if (rx <= 4) return; const r = rng(seed), P = []; for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()); P.push([x + Math.cos(a) * d * rx, y + Math.sin(a) * d * ry + Math.sin(t * 2 + i) * 2, (.26 + r() * .2) * Math.min(rx, ry * 1.3)]); }
  P.forEach(p => { circle(ctx, p[0], p[1], p[2] + 5); ctx.fillStyle = KTP.busaDk; ctx.fill(); }); ellipse(ctx, x, y, rx * .78, ry * .72); ctx.fillStyle = KTP.busa; ctx.fill(); P.forEach(p => { circle(ctx, p[0], p[1], p[2]); ctx.fillStyle = KTP.busa; ctx.fill(); });
  P.forEach((p, i) => { if (i % 3) return; circle(ctx, p[0] - p[2] * .3, p[1] - p[2] * .3, p[2] * .22); ctx.fillStyle = 'rgba(150,210,245,.55)'; ctx.fill(); });
}
function gelembungSabun(ctx, x, y, w, h, t, n = 12, seed = 8) { const r = rng(seed); for (let i = 0; i < n; i++) { const p = (r() + t * (.15 + r() * .2)) % 1, rr = 7 + r() * 15, xx = x + (r() - .5) * w + Math.sin(t * 2 + i) * 14, yy = y - p * h; circle(ctx, xx, yy, rr); ctx.fillStyle = `rgba(215,242,255,${.45 * (1 - p)})`; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(95,176,230,${.9 * (1 - p)})`; ctx.stroke(); } }
// ===== botol sampo. (x,y) = dasar. o: { mewah, rot }
function drawSampo(ctx, x, y, s = 1, o = {}) {
  const m = o.mewah; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); rrect(ctx, -58, -210, 116, 210, 26); fillStroke(ctx, m ? KTP.emas : KTP.sampo, 8); rrect(ctx, -22, -246, 44, 40, 8); fillStroke(ctx, m ? KTP.emasDk : '#fff', 7); rrect(ctx, -22, -268, 80, 26, 10); fillStroke(ctx, m ? KTP.emasDk : '#fff', 7);
  rrect(ctx, -46, -150, 92, 96, 12); fillStroke(ctx, '#fffaf0', 5); text(ctx, 'SAMPO', 0, -118, 26, INK, INK, 0); if (m) { for (let i = -1; i < 2; i++) star5(ctx, i * 27, -80, 12, 0, KTP.emasDk); path(ctx, [[-44, -272], [-52, -330], [-22, -300], [0, -344], [22, -300], [52, -330], [44, -272]]); fillStroke(ctx, KTP.emas, 7); } else circle(ctx, 0, -80, 14), ctx.fillStyle = KTP.sampo, ctx.fill();
  rrect(ctx, -46, -196, 16, 34, 8); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.restore();
}
// guyuran air dari atas (dunia). w lebar, k 0..1 panjang
function drawGuyur(ctx, x, y0, y1, w, t, k = 1) {
  if (k <= 0) return; const ye = lerp(y0, y1, k); ctx.save(); ctx.globalAlpha = .82; ctx.beginPath(); ctx.moveTo(x - w * .4, y0); ctx.quadraticCurveTo(x - w * .5 + Math.sin(t * 20) * 6, (y0 + ye) / 2, x - w * .55, ye); ctx.lineTo(x + w * .55, ye); ctx.quadraticCurveTo(x + w * .5 + Math.sin(t * 17) * 6, (y0 + ye) / 2, x + w * .4, y0); ctx.closePath(); ctx.fillStyle = KTP.air; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = KTP.airDk; ctx.stroke();
  for (let i = 0; i < 6; i++) { const xx = x + (i / 5 - .5) * w * .8, p = (t * 2.6 + i * .3) % 1; line(ctx, xx, lerp(y0, ye, p * .7), xx + 2, lerp(y0, ye, Math.min(1, p * .7 + .25)), 6, 'rgba(255,255,255,.8)'); } ctx.restore();
}
function drawEmberK(ctx, x, y, s = 1, rot = 0) {  // ember (mulut kanan saat dituang)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, -80); ctx.lineTo(90, -80); ctx.lineTo(68, 80); ctx.lineTo(-68, 80); ctx.closePath(); fillStroke(ctx, '#4ab3f0', 9); ellipse(ctx, 0, -80, 90, 20); fillStroke(ctx, '#2a7fbf', 8); ctx.beginPath(); ctx.arc(0, -80, 88, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 8; ctx.strokeStyle = '#5a6478'; ctx.stroke(); ctx.restore();
}
// ===== SISIR SERIT. (x,y) = pusat gagang; gigi rapat di atas dan bawah
function drawSerit(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const sd of [-1, 1]) for (let i = 0; i < 27; i++) { const xx = -143 + i * 11; rrect(ctx, xx - 4, sd > 0 ? 18 : -98, 8, 80, 3); ctx.fillStyle = INK; ctx.fill(); rrect(ctx, xx - 2, sd > 0 ? 18 : -96, 4.6, 76, 2); ctx.fillStyle = KTP.serit; ctx.fill(); }
  for (const sd of [-1, 1]) { rrect(ctx, sd > 0 ? 140 : -164, -98, 24, 196, 8); fillStroke(ctx, KTP.serit, 7); } rrect(ctx, -164, -26, 328, 52, 12); fillStroke(ctx, KTP.serit, 8); rrect(ctx, -140, -14, 280, 10, 5); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); ctx.restore();
}
// ===== dunia rambut (koordinat dunia 1080x1920). helai vertikal; kulit di y = o.kulit (default 1500). o: { wet, sway, n, tone(x) , kotor:[x0,x1] }
function hutanBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1); const g = ctx.createLinearGradient(0, 0, 0, 1900); g.addColorStop(0, o.bg0 || '#ffe3bd'); g.addColorStop(1, o.bg1 || '#f6bd8e'); ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4200, 5000);
  const r = rng(19); for (let i = 0; i < 26; i++) { const x = -400 + i * 76 + r() * 30; helai(ctx, x, o.kulit || 1500, t, 26, .35, i, o); }
}
function helai(ctx, x, yk, t, w, a = 1, i = 0, o = {}) {  // satu helai rambut dari kulit ke atas
  const sw = (o.sway == null ? 10 : o.sway) * Math.sin(t * 1.4 + i * .9), f = lw => { ctx.beginPath(); ctx.moveTo(x, yk + 20); ctx.bezierCurveTo(x + 4, yk - 400, x + sw - 10, yk - 900, x + sw * 2, yk - 2600); ctx.lineWidth = lw; ctx.lineCap = 'round'; }; ctx.save(); ctx.globalAlpha = a;
  f(w + 10); ctx.strokeStyle = INK; ctx.stroke(); f(w); ctx.strokeStyle = o.wet ? KTP.rambutBasah : KTP.rambut; ctx.stroke(); ctx.translate(-w * .22, 0); f(w * .18); ctx.strokeStyle = o.wet ? '#7fa8c8' : KTP.rambutHi; ctx.stroke(); ctx.restore();
}
function kulitKepala(ctx, y = 1500) {
  ctx.beginPath(); ctx.moveTo(-1500, y + 10); for (let x = -1500; x <= 2700; x += 60) ctx.lineTo(x, y + Math.sin(x * .011) * 14); ctx.lineTo(2700, 4000); ctx.lineTo(-1500, 4000); ctx.closePath(); fillStroke(ctx, KTP.kulit, 10); ctx.fillStyle = KTP.kulitDk; const r = rng(4); for (let i = 0; i < 60; i++) { ellipse(ctx, -900 + r() * 3000, y + 60 + r() * 700, 16 + r() * 16, 8); ctx.globalAlpha = .35; ctx.fill(); ctx.globalAlpha = 1; }
}
function drawTelurK(ctx, x, y, s = 1, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(.5); ctx.scale(s, s); ellipse(ctx, 0, 0, 19, 31); fillStroke(ctx, KTP.telur, 6); ellipse(ctx, 0, -27, 11, 7); fillStroke(ctx, '#e8c98a', 5); ellipse(ctx, -6, -6, 5, 9); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
// ===== sofa. belakang lalu depan (menutup kaki)
function sofaBack(ctx, x = 540, y = KTL.feet) { rrect(ctx, x - 400, y - 420, 800, 400, 60); fillStroke(ctx, KTP.sofa, 10); line(ctx, x, y - 400, x, y - 200, 7, KTP.sofaDk); }
function sofaFront(ctx, x = 540, y = KTL.feet) { rrect(ctx, x - 340, y - 180, 680, 130, 34); fillStroke(ctx, KTP.sofaHi, 9); rrect(ctx, x - 340, y - 90, 680, 100, 20); fillStroke(ctx, KTP.sofa, 9); for (const sd of [-1, 1]) { rrect(ctx, x + sd * 390 - 70, y - 290, 140, 300, 50); fillStroke(ctx, KTP.sofa, 10); } for (const sd of [-1, 1]) { rrect(ctx, x + sd * 340 - 16, y + 8, 32, 34, 8); fillStroke(ctx, '#7a4f2c', 7); } }
// HP tampak belakang (dipegang), cahaya ke atas
function drawHPBlk(ctx, x, y, s = 1, rot = 0, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); if (glow > 0) { const g = ctx.createRadialGradient(0, -40, 10, 0, -60, 330); g.addColorStop(0, `rgba(150,215,255,${.55 * glow})`); g.addColorStop(1, 'rgba(150,215,255,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -400, 680, 640); } rrect(ctx, -52, -96, 104, 192, 20); fillStroke(ctx, '#2c3350', 8); rrect(ctx, -40, -84, 46, 46, 12); fillStroke(ctx, '#515b86', 5); circle(ctx, -24, -68, 8); ctx.fillStyle = '#9fd3ff'; ctx.fill(); circle(ctx, -8, -54, 6); ctx.fill(); ctx.restore(); }
// ===== kolam renang (dunia). air mulai y = lv
const KLM = { lv: 1180 };
function kolamBG(ctx, t, cam, hari = .5) {
  applyCam(ctx, cam, 1); const sore = inv(.6, 1, hari); const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, mixC('#7fd0ff', '#ff9a6a', sore)); g.addColorStop(1, mixC('#e6f8ff', '#ffe0a8', sore)); ctx.fillStyle = g; ctx.fillRect(-1500, -1200, 4200, 4400);
  const sx = lerp(100, 980, hari), sy = 620 - Math.sin(hari * Math.PI) * 260; innerGlow(ctx, sx, sy, 110, .7, t, '255,240,150'); circle(ctx, sx, sy, 62); fillStroke(ctx, '#ffd23a', 7);
  ctx.fillStyle = '#6cc46a'; for (let i = 0; i < 12; i++) { circle(ctx, -300 + i * 170, 1010, 110); ctx.fill(); } rrect(ctx, -1500, 1030, 4200, 190, 0); fillStroke(ctx, '#f3ead8', 8); for (let x = -1500; x < 2700; x += 130) line(ctx, x, 1034, x - 16, 1216, 5, 'rgba(60,40,30,.25)');
}
function kolamAir(ctx, t) {
  const L = KLM.lv; ctx.beginPath(); ctx.moveTo(-1500, L); for (let x = -1500; x <= 2700; x += 30) ctx.lineTo(x, L + Math.sin(x * .018 + t * 3.2) * 13); ctx.lineTo(2700, 3600); ctx.lineTo(-1500, 3600); ctx.closePath(); const g = ctx.createLinearGradient(0, L, 0, L + 700); g.addColorStop(0, 'rgba(88,199,238,.86)'); g.addColorStop(1, 'rgba(43,151,201,.97)'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineCap = 'round'; const r = rng(6); for (let i = 0; i < 22; i++) { const x = -300 + r() * 1700, y = L + 60 + r() * 560; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30, y - 16 + Math.sin(t * 2 + i) * 6, x + 62, y); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
}
// ===== kalender sobek. (x,y) = pusat
function drawKalK2(ctx, x, y, s, top, num, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); rrect(ctx, -120, -140, 240, 280, 18); fillStroke(ctx, '#fffaf0', 9); rrect(ctx, -120, -140, 240, 74, [18, 18, 0, 0]); fillStroke(ctx, '#e8453c', 9); text(ctx, top, 0, -100, 42, '#fff', INK, 0); text(ctx, String(num), 0, 42, 150, INK, INK, 0); for (const xx of [-60, 60]) { rrect(ctx, xx - 9, -164, 18, 44, 9); fillStroke(ctx, STEEL, 5); } ctx.restore();
}
// sepupu Rani: rambut pendek cokelat berponi + bandana bunga
function hairSepupu(ctx, hx, hy, hr, lw) {
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + sd * hr * 1.02, hy + hr * .12, hr * .26, hr * .62, sd * -.1, 0, TAU); fillStroke(ctx, KTP.rambutSp, lw); }
  ctx.beginPath(); ctx.arc(hx, hy, hr + .006, Math.PI + .1, -.1); ctx.quadraticCurveTo(hx + hr * .6, hy - hr * .42, hx, hy - hr * .42); ctx.quadraticCurveTo(hx - hr * .6, hy - hr * .42, hx - hr * .98, hy - hr * .1); ctx.closePath(); fillStroke(ctx, KTP.rambutSp, lw);
  ctx.beginPath(); ctx.arc(hx, hy, hr * .99, Math.PI + .55, -.55); ctx.lineWidth = .036; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = .022; ctx.strokeStyle = '#ffd23a'; ctx.stroke();
}
const SEPUPU = { cols: [KTP.sepupu, KTP.sepupu], hat: hairSepupu, belt: false, blush: true };
function drawBungaK(ctx, x, y, r, rot = 0, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); for (let i = 0; i < 5; i++) { const q = i / 5 * TAU; circle(ctx, Math.cos(q) * r * .62, Math.sin(q) * r * .62, r * .46); fillStroke(ctx, '#ff7fb6', Math.max(2, r * .12)); } circle(ctx, 0, 0, r * .36); fillStroke(ctx, '#ffd23a', Math.max(2, r * .1)); ctx.restore(); }

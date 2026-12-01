// ---------- Aset episode "Noda kunyit jadi merah" (1-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet KNP terkunci, tata letak KNL terkunci.
// Set 1 = halaman cuci: halamanBG (env_kerupuk, kaki meja di x 180/870) + mejaCuci + papan gilesan + ember (env_jemur); tali jemuran di kanan (x 1350-2250).
// Set 2 = ruang tengah: rumahBG (env_jemur) dengan langit jendela dibuat siang + cermin berdiri.
const KNP = {
  kuning: '#f2b400', kuningDk: '#c88a00', merah: '#c8162a', merahDk: '#8a0d18',
  shirt: '#fbfaf4', shirtDk: '#c9d1dc', emb: '#2a4f9e',
  board: '#dcaa66', boardDk: '#a8723a', boardHi: '#f0c98c',
  slab: '#d9d6cc', slabDk: '#a9a59a', slabTop: '#ebe8df',
  sabun: '#8fd8f2', sabunDk: '#3f9fc8', sikat: '#c68a55', sikatDk: '#8a5a34', bulu: '#f3e6c8',
  gayung: '#3fb56c', gayungDk: '#23874a', water: '#aee0ff', waterDk: '#5fb0e6',
  bambu: '#d9b45c', bambuDk: '#a7822f', tali: '#7a5a3a',
  mirror: '#d6eef9', mirrorFrame: '#b07a48', mirrorDk: '#7d5230',
  twig: '#8a5a34', leaf: '#58b94c',
  kain: '#f6f1e4', kainDk: '#ddd3bc', kainLn: 'rgba(150,130,90,.35)',
  rimpang: '#c9822e', rimpangDk: '#93581a', rimpangIn: '#ffae12',
};
// Tata letak (terkunci). Tokoh di belakang meja cuci: kaki y 1500, s 600 (kepala y ~930-1155).
// Kemeja di papan: titik kait (400, 850), noda di koordinat lokal kemeja KNL.noda -> dunia (444, 1070). Papan berdiri di baskom cuci rendah.
const KNL = { top: 1312, back: 1500, s: 600, basin: [400, 1316], board: [400, 1290], shirt: [400, 850], noda: [44, 220, 44],
  ember: [880, 1316], emberS: .6, budi: 680, ibu: 60, sabun: [715, 1314], sikat: [125, 1316],
  pole: [1350, 2250], rope: 700, sag: 60, jemur: 1800, sunY: 300,
  mirror: [760, 1560], rani: 330, door: -700 };
// langit jendela rumahBG dibuat siang (episode ini tidak memakai versi hujan)
JMP.sky = '#8fd3f7'; JMP.skyDk = '#4fb0ea'; JMP.cloud = '#ffffff';

// ===== LATAR halaman: halamanBG tanpa mataharinya sendiri (matahari digambar di posisi episode ini) =====
// o: { sun [x,y] | null, sunFace, sunR }
function halamanKN(ctx, t, cam, o = {}) {
  halamanBG(ctx, t, cam, { sunP: -20 });   // matahari bawaan dibuang jauh ke luar layar
  if (o.sun) { const [sx, sy] = o.sun, r = o.sunR || 110; drawMatahari(ctx, sx, sy, r, t); if (o.sunFace) propFace(ctx, sx, sy + r * .08, r * 1.15, o.sunFace, { t }); }
}
// meja cuci beton (di atas dua kaki kayu halamanBG)
function mejaCuci(ctx) {
  const P = KNP, y = KNL.top; rrect(ctx, 50, y, 920, 50, 12); fillStroke(ctx, P.slab, 8);
  ctx.fillStyle = P.slabTop; ctx.fillRect(62, y + 8, 896, 10);
  ctx.fillStyle = 'rgba(90,80,60,.12)'; for (let i = 0; i < 9; i++) { circle(ctx, 120 + i * 95, y + 34, 5 + (i % 3) * 2); ctx.fill(); }
}

// ===== NODA KUNYIT: gumpalan bercak. (cx,cy) = pusat (koordinat lokal kemeja), r = jari-jari dasar =====
// o: { red 0..1, rinse (y lokal: bercak di ATAS garis ini sudah dibilas = kuning lagi) , spread 0..1 (melebar), fade 0..1 (pudar), glow 0..1 (merah menyala), t }
const NODA_BLOBS = (() => { const R = rng(77), out = [[0, 0, 1]]; for (let i = 0; i < 9; i++) { const a = R() * TAU, d = .55 + R() * .55; out.push([Math.cos(a) * d, Math.sin(a) * d * .85, .25 + R() * .3]); } return out; })();
const NODA_SPREAD = (() => { const R = rng(91), out = []; for (let i = 0; i < 9; i++) { const a = R() * TAU, d = 1.1 + R() * .7; out.push([Math.cos(a) * d, Math.sin(a) * d * .8 + .15, .22 + R() * .28]); } return out; })();
function drawNoda(ctx, cx, cy, r, o = {}) {
  const fade = clamp(o.fade || 0); if (fade >= 1) return; const sp = clamp(o.spread || 0), rr = r * (1 + .55 * sp), red = clamp(o.red || 0);
  ctx.save(); ctx.globalAlpha *= (1 - fade) * .88;
  // satu path gabungan (union) supaya bercak yang bertumpuk tidak menggelap
  ctx.beginPath();
  const blob = (bx, by, br, seed) => { const R = rng(seed); for (let j = 0; j <= 16; j++) { const a = j / 16 * TAU, w = 1 + .16 * Math.sin(j * 2.3 + seed) + .08 * (R() - .5); const px = bx + Math.cos(a) * br * w, py = by + Math.sin(a) * br * w * .9; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); };
  NODA_BLOBS.forEach(([dx, dy, k], i) => blob(cx + dx * rr, cy + dy * rr, k * rr, 11 + i));
  if (sp > 0) NODA_SPREAD.forEach(([dx, dy, k], i) => { const q = clamp(sp * 1.6 - i * .07); if (q > .02) blob(cx + dx * rr, cy + dy * rr, k * rr * q, 31 + i); });
  const full = mixC(KNP.kuning, KNP.merah, red);
  if (o.rinse != null && red > 0) { const g = ctx.createLinearGradient(0, o.rinse - 20, 0, o.rinse + 20); g.addColorStop(0, KNP.kuning); g.addColorStop(1, full); ctx.fillStyle = g; }
  else ctx.fillStyle = full;
  ctx.fill('nonzero');
  ctx.restore();
  if (o.glow > 0) { innerGlow(ctx, cx, cy, rr * .9, o.glow * (1 - fade), o.t || 0, '255,40,60'); }
}

// ===== KEMEJA PUTIH (punya Rani) dengan noda. (x,y) = titik kait seperti drawKemeja (env_jemur) =====
// o: { t, rot, sway, hanger, wet, noda {red, rinse, spread, fade, glow}, foam 0..1, emb (bordir RANI), fresh, splash (lembar air) {top, front} }
function drawKemejaN(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, sw = o.sway == null ? 0 : o.sway, rot = (o.rot || 0) + Math.sin(t * 1.6 + x * .01) * .03 * sw;
  drawKemeja(ctx, x, y, s, { t, col: KNP.shirt, colDk: KNP.shirtDk, wet: o.wet || 0, hanger: o.hanger, rot: o.rot || 0, sway: sw, fresh: o.fresh || 0 });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.save(); kemejaPath(ctx); ctx.clip();
  if (o.splash) { const { top, front } = o.splash, nx0 = KNL.noda[0]; ctx.fillStyle = 'rgba(120,190,240,.22)'; ctx.beginPath(); ctx.moveTo(nx0 - 75, top);
    for (let yy = top; yy <= front; yy += 10) ctx.lineTo(nx0 - 75 + 12 * Math.sin(yy * .05 + t * 8), yy); for (let yy = front; yy >= top; yy -= 10) ctx.lineTo(nx0 + 85 + 12 * Math.sin(yy * .05 + t * 8 + 1), yy); ctx.closePath(); ctx.fill(); }
  const [nx, ny, nr] = KNL.noda; if (o.noda) drawNoda(ctx, nx, ny, nr, Object.assign({ t }, o.noda));
  if (o.emb !== false) text(ctx, 'RANI', 53, 132, 24, KNP.emb, KNP.emb, 0);
  ctx.restore();
  if (o.foam > 0) drawBusa(ctx, nx + (o.foamDx || 0), ny - 8 + (o.foamDy || 0), 46 * (.6 + .6 * o.foam), t, 6 + Math.round(o.foam * 6), 5, clamp(o.foam * 2));
  ctx.restore();
}
// posisi dunia dari titik lokal kemeja (untuk kamera/efek): sama dengan transformasi drawKemejaN
function kemejaPt(x, y, s, lx, ly, rot = 0) { const c = Math.cos(rot), sn = Math.sin(rot); return [x + (c * lx - sn * ly) * s, y + (sn * lx + c * ly) * s]; }

// ===== PAPAN GILESAN (papan cuci kayu bergerigi). (x,y) = tengah bawah =====
function drawGilesan(ctx, x, y, s = 1, rot = 0) {
  const P = KNP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -140, -560, 280, 560, 18); fillStroke(ctx, P.board, 8);
  ctx.save(); rrect(ctx, -110, -470, 220, 400, 8); ctx.clip(); ctx.fillStyle = P.boardDk; ctx.fillRect(-120, -480, 240, 420);
  for (let yy = -462; yy < -70; yy += 26) { rrect(ctx, -112, yy, 224, 14, 7); ctx.fillStyle = P.boardHi; ctx.fill(); }
  ctx.restore(); rrect(ctx, -110, -470, 220, 400, 8); fillStroke(ctx, null, 5);
  rrect(ctx, -60, -540, 120, 40, 10); fillStroke(ctx, P.boardDk, 5);
  ctx.restore();
}

// ===== SABUN CUCI batangan. (x,y) = tengah bawah. o: { rot, foam 0..1, t, used (makin tipis) } =====
function drawSabunBatang(ctx, x, y, s = 1, o = {}) {
  const P = KNP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const h = 70 * (1 - .3 * (o.used || 0)); rrect(ctx, -75, -h, 150, h, 20); fillStroke(ctx, P.sabun, 6);
  ctx.fillStyle = 'rgba(255,255,255,.45)'; rrect(ctx, -60, -h + 10, 70, 12, 6); ctx.fill();
  text(ctx, 'SABUN', 0, -h / 2 + 4, 30, P.sabunDk, P.sabunDk, 0);
  ctx.restore();
  if (o.foam > 0) drawBusa(ctx, x, y - 60 * s, 50 * s, o.t || 0, 6, 9, clamp(o.foam));
}
// ===== SIKAT CUCI kayu. (x,y) = pusat. =====
function drawSikatCuci(ctx, x, y, s = 1, rot = 0) {
  const P = KNP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = P.bulu; ctx.strokeStyle = INK; ctx.lineWidth = 4; for (let i = 0; i < 11; i++) { rrect(ctx, -100 + i * 18, 20, 12, 34, 4); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-112, 22); ctx.quadraticCurveTo(-118, -40, -40, -46); ctx.lineTo(60, -46); ctx.quadraticCurveTo(118, -40, 112, 22); ctx.closePath(); fillStroke(ctx, P.sikat, 7);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; rrect(ctx, -70, -34, 120, 10, 5); ctx.fill();
  ctx.restore();
}
// ===== GAYUNG. (x,y) = genggaman (ujung gagang). rot positif = miring menuang ke kiri. Mengembalikan posisi mulut (dunia). =====
function gayungMouth(x, y, s, rot) { const lx = -205, ly = -66, c = Math.cos(-rot), sn = Math.sin(-rot); return [x + (c * lx - sn * ly) * s, y + (sn * lx + c * ly) * s]; }
function drawGayung(ctx, x, y, s = 1, rot = 0, o = {}) {
  const P = KNP; ctx.save(); ctx.translate(x, y); ctx.rotate(-rot); ctx.scale(s, s);
  rrect(ctx, -60, -16, 64, 32, 14); fillStroke(ctx, P.gayung, 6);
  const cup = () => { ctx.beginPath(); ctx.moveTo(-205, -66); ctx.lineTo(-195, 60); ctx.quadraticCurveTo(-130, 82, -65, 60); ctx.lineTo(-55, -66); ctx.closePath(); };
  if (o.water > 0) { ellipse(ctx, -130, -60, 74, 14); ctx.fillStyle = P.water; ctx.fill(); }
  cup(); ctx.fillStyle = P.gayung; ctx.fill(); shadeShape(ctx, cup, 1, .2, .35, [-205, -66, 150, 148]); cup(); fillStroke(ctx, null, 7);
  ellipse(ctx, -130, -66, 75, 14); fillStroke(ctx, P.gayungDk, 6);
  ctx.restore();
}
// aliran air dari (x0,y0) jatuh ke (x1,y1). k 0..1 (tebal), t untuk riak
function aliranAir(ctx, x0, y0, x1, y1, w, t, k = 1) {
  if (k <= 0) return; const ww = w * k; ctx.save(); ctx.lineCap = 'round';
  const pth = () => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 - 30, y0 + (y1 - y0) * .3, x1 + Math.sin(t * 18) * 4, y1 - (y1 - y0) * .4, x1, y1); };
  pth(); ctx.lineWidth = ww + 8; ctx.strokeStyle = 'rgba(40,90,140,.55)'; ctx.stroke(); pth(); ctx.lineWidth = ww; ctx.strokeStyle = 'rgba(174,224,255,.62)'; ctx.stroke();
  pth(); ctx.lineWidth = ww * .25; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.setLineDash([30, 26]); ctx.lineDashOffset = -t * 600; ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 5; i++) { const a = Math.PI + .3 + i * .6 + Math.sin(t * 9 + i) * .2, d = 30 + 20 * ((t * 3 + i * .3) % 1); circle(ctx, x1 + Math.cos(a) * d, y1 - Math.abs(Math.sin(a)) * d * .6, 7 * k); fillStroke(ctx, KNP.water, 3); }
  ctx.restore();
}

// ===== CERMIN berdiri (ruang tengah). (x,y) = tengah dasar kaki. inner(ctx) = isi pantulan (dunia), di-clip ke kaca. =====
const CERMIN = { cy: -500, rx: 170, ry: 300 };
function drawCermin(ctx, x, y, s = 1, inner) {
  const P = KNP, cy = y + CERMIN.cy * s, rx = CERMIN.rx * s, ry = CERMIN.ry * s;
  line(ctx, x - 120 * s, y, x - 40 * s, cy + ry * .6, 16 * s); line(ctx, x - 120 * s, y, x - 40 * s, cy + ry * .6, 8 * s, P.mirrorDk);
  line(ctx, x + 120 * s, y, x + 40 * s, cy + ry * .6, 16 * s); line(ctx, x + 120 * s, y, x + 40 * s, cy + ry * .6, 8 * s, P.mirrorDk);
  ellipse(ctx, x, cy, rx + 26 * s, ry + 26 * s); fillStroke(ctx, P.mirrorFrame, 8);
  ctx.save(); ellipse(ctx, x, cy, rx, ry); ctx.clip();
  const g = ctx.createLinearGradient(x - rx, cy - ry, x + rx, cy + ry); g.addColorStop(0, '#eef9ff'); g.addColorStop(1, P.mirror); ctx.fillStyle = g; ctx.fillRect(x - rx, cy - ry, rx * 2, ry * 2);
  // dinding yang terpantul
  ctx.fillStyle = 'rgba(247,207,158,.55)'; ctx.fillRect(x - rx, cy - ry, rx * 2, ry * 2);
  if (inner) inner(ctx);
  ctx.fillStyle = 'rgba(220,240,255,.28)'; ctx.fillRect(x - rx, cy - ry, rx * 2, ry * 2);
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 16 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - rx * .55, cy - ry * .25); ctx.lineTo(x - rx * .1, cy - ry * .7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - rx * .45, cy + ry * .05); ctx.lineTo(x + rx * .05, cy - ry * .45); ctx.stroke();
  ctx.restore();
  ellipse(ctx, x, cy, rx, ry); fillStroke(ctx, null, 6);
}

// ===== BUNGLON (analogi). (x,y) = titik ranting di bawah kaki. o: { col hex, face, t, tail 0..1 (gulung) } =====
function drawBunglon(ctx, x, y, s = 1, o = {}) {
  const col = o.col || KNP.kuning, dk = mixC(col, '#000000', .28), t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // ekor melingkar
  ctx.beginPath(); ctx.moveTo(110, -70); ctx.quadraticCurveTo(200, -60, 200, 10); ctx.arc(160, 10, 40, 0, Math.PI * 1.6, false); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 22; ctx.strokeStyle = col; ctx.stroke();
  // kaki menggenggam ranting
  for (const [lx, ph] of [[-70, 0], [-30, 1], [55, 2], [95, 3]]) { const sw = Math.sin(t * 2 + ph) * 3; ctx.beginPath(); ctx.moveTo(lx, -50); ctx.lineTo(lx + 12 + sw, -4); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = dk; ctx.stroke(); }
  // badan
  const body = () => { ctx.beginPath(); ctx.moveTo(-150, -70); ctx.quadraticCurveTo(-140, -150, -60, -152); ctx.quadraticCurveTo(40, -170, 120, -110); ctx.quadraticCurveTo(150, -70, 110, -40); ctx.quadraticCurveTo(0, -20, -110, -34); ctx.quadraticCurveTo(-158, -40, -150, -70); ctx.closePath(); };
  body(); ctx.fillStyle = col; ctx.fill(); shadeShape(ctx, body, 1, .2, .35, [-160, -170, 310, 140]);
  ctx.save(); body(); ctx.clip(); ctx.strokeStyle = dk; ctx.lineWidth = 9; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-10 + i * 34, -160); ctx.quadraticCurveTo(0 + i * 34, -100, -16 + i * 34, -30); ctx.stroke(); } ctx.restore();
  body(); fillStroke(ctx, null, 7);
  // jambul kepala (casque)
  ctx.beginPath(); ctx.moveTo(-140, -110); ctx.quadraticCurveTo(-120, -200, -50, -150); ctx.closePath(); fillStroke(ctx, col, 6);
  ctx.restore();
  if (o.face) propFace(ctx, x - 92 * s, y - 92 * s, 95 * s, o.face, { t });
}
// ranting tempat bunglon. (x,y) = tengah
function drawRanting(ctx, x, y, w, t) {
  const P = KNP; ctx.save(); ctx.lineCap = 'round'; line(ctx, x - w / 2, y + 8, x + w / 2, y - 8, 30); line(ctx, x - w / 2, y + 8, x + w / 2, y - 8, 20, P.twig);
  for (const [lx, sd] of [[-w * .32, -1], [w * .3, 1]]) { ctx.save(); ctx.translate(x + lx, y - sd * 2); ctx.rotate(sd * .5 + Math.sin(t * 1.5 + lx) * .05); ellipse(ctx, 0, sd * 40, 26, 50); fillStroke(ctx, P.leaf, 6); line(ctx, 0, 0, 0, sd * 80, 4, '#2f7a2a'); ctx.restore(); }
  ctx.restore();
}
// rimpang kunyit (dipegang Ibu). (x,y) = pusat. o: { rot, face, t, cut (irisan oranye terlihat) }
function drawRimpang(ctx, x, y, s = 1, o = {}) {
  const P = KNP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const b = () => { ctx.beginPath(); ctx.moveTo(-120, 10); ctx.quadraticCurveTo(-130, -40, -80, -44); ctx.quadraticCurveTo(-60, -90, -20, -60); ctx.quadraticCurveTo(10, -50, 40, -48); ctx.quadraticCurveTo(70, -96, 104, -64); ctx.quadraticCurveTo(140, -30, 120, 20); ctx.quadraticCurveTo(0, 50, -120, 10); ctx.closePath(); };
  b(); ctx.fillStyle = P.rimpang; ctx.fill(); shadeShape(ctx, b, 1, .2, .35, [-130, -96, 270, 140]);
  ctx.save(); b(); ctx.clip(); ctx.strokeStyle = 'rgba(90,50,10,.4)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 40, -60); ctx.quadraticCurveTo(-90 + i * 40, -10, -104 + i * 40, 30); ctx.stroke(); } ctx.restore();
  b(); fillStroke(ctx, null, 6);
  if (o.cut !== false) { ellipse(ctx, 118, -6, 18, 28, .2); fillStroke(ctx, P.rimpangIn, 5); }
  ctx.restore();
  if (o.face) propFace(ctx, x - 10 * s, y - 14 * s, 80 * s, o.face, { t: o.t || 0 });
}
// gelembung sabun berlabel. a = alpha
function gelembungSabun(ctx, x, y, r, label, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a);
  circle(ctx, x, y, r); ctx.fillStyle = 'rgba(200,235,255,.35)'; ctx.fill(); ctx.lineWidth = Math.max(3, r * .05); ctx.strokeStyle = 'rgba(90,150,210,.95)'; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,150,220,.6)'; ctx.lineWidth = r * .04; ctx.beginPath(); ctx.arc(x, y, r * .86, .3, 1.4); ctx.stroke();
  ellipse(ctx, x - r * .38, y - r * .4, r * .2, r * .11, -.7); ctx.fillStyle = '#fff'; ctx.fill();
  if (label) text(ctx, label, x, y + r * .1, r * .36, '#fff', INK, r * .07);
  ctx.restore();
}

// ===== TALI JEMURAN (dua tiang bambu + tali melendut). Titik gantung kemeja = jemurPt(x) =====
const jemurY = x => KNL.rope + KNL.sag * (1 - Math.pow((x - (KNL.pole[0] + KNL.pole[1]) / 2) / ((KNL.pole[1] - KNL.pole[0]) / 2), 2));
function drawTaliJemur(ctx) {
  const P = KNP, [a, b] = KNL.pole, g = 1600;
  for (const px of [a, b]) { rrect(ctx, px - 18, KNL.rope - 60, 36, g - KNL.rope + 60, 10); fillStroke(ctx, P.bambu, 7); for (let yy = KNL.rope + 60; yy < g; yy += 170) line(ctx, px - 18, yy, px + 18, yy, 5, P.bambuDk); }
  ctx.beginPath(); ctx.moveTo(a, KNL.rope); for (let x = a; x <= b; x += 30) ctx.lineTo(x, jemurY(x)); ctx.lineWidth = 7; ctx.strokeStyle = P.tali; ctx.stroke();
}

// ===== DUNIA MIKRO: serat kain putih (anyaman) =====
// o: { sun 0..1 (hangat), wet 0..1 }
const KAIN = { step: 180, w: 120 };
function kainMikroBG(ctx, t, cam, o = {}) {
  const P = KNP; applyCam(ctx, cam, 1); ctx.fillStyle = '#e9e1cd'; ctx.fillRect(-2000, -2000, 5000, 6000);
  const st = KAIN.step, w = KAIN.w;
  for (let pass = 0; pass < 2; pass++) for (let i = -8; i < 16; i++) for (let j = -8; j < 18; j++) {
    const over = (i + j) % 2 === 0; if ((pass === 0) === over) continue;
    // benang mendatar (pass 0) atau tegak (pass 1) di sel (i,j)
    const x = i * st, y = j * st;
    if ((i + j + pass) % 2 === 0) { rrect(ctx, x - 6, y + (st - w) / 2, st + 12, w, w / 2); fillStroke(ctx, P.kain, 5, P.kainDk); ctx.strokeStyle = P.kainLn; ctx.lineWidth = 4; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 8, y + (st - w) / 2 + k * w / 4); ctx.lineTo(x + st - 8, y + (st - w) / 2 + k * w / 4 + 6); ctx.stroke(); } }
    else { rrect(ctx, x + (st - w) / 2, y - 6, w, st + 12, w / 2); fillStroke(ctx, mixC(P.kain, '#ffffff', .3), 5, P.kainDk); ctx.strokeStyle = P.kainLn; ctx.lineWidth = 4; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + (st - w) / 2 + k * w / 4, y + 8); ctx.lineTo(x + (st - w) / 2 + k * w / 4 + 6, y + st - 8); ctx.stroke(); } }
  }
  if (o.sun > 0) { ctx.fillStyle = `rgba(255,226,140,${.22 * o.sun})`; ctx.fillRect(-2000, -2000, 5000, 6000); }
}
// butir kurkumin (pigmen kunyit) di serat. o: { red 0..1, crack 0..1 (pecah), clear 0..1 (pecahan jadi bening), face, t, seed, drift }
function drawKurkumin(ctx, x, y, r, o = {}) {
  const col = mixC(KNP.kuning, KNP.merah, clamp(o.red || 0)), cr = clamp(o.crack || 0), cl = clamp(o.clear || 0), t = o.t || 0, seed = o.seed || 1;
  const shape = (cx, cy, rr, sd) => { const R = rng(sd); ctx.beginPath(); for (let j = 0; j <= 12; j++) { const a = j / 12 * TAU, w = 1 + .14 * Math.sin(j * 2.1 + sd) + .06 * (R() - .5); const px = cx + Math.cos(a) * rr * w, py = cy + Math.sin(a) * rr * w; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); };
  if (cr <= 0) {
    shape(x, y, r, seed); ctx.fillStyle = col; ctx.fill(); shadeShape(ctx, () => shape(x, y, r, seed), 1, .18, .35, [x - r, y - r, 2 * r, 2 * r]); shape(x, y, r, seed); fillStroke(ctx, null, Math.max(3, r * .07));
    ellipse(ctx, x - r * .35, y - r * .4, r * .2, r * .12, -.6); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
    if (o.face) propFace(ctx, x, y + r * .05, r * 1.25, o.face, { t });
    return;
  }
  // pecah: 6 kepingan terbang menjauh, lalu menjadi gelembung bening kecil
  const R = rng(seed + 50), dr = (o.drift || 0);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + R() * .5, d = r * (.25 + 1.1 * easeOut(cr)) + dr * (20 + R() * 40), rr = r * (.42 - .12 * cl), px = x + Math.cos(a) * d + Math.sin(t * 2 + i) * 6 * cl, py = y + Math.sin(a) * d - dr * (30 + R() * 50);
    ctx.save(); ctx.globalAlpha *= 1 - .15 * cl;
    shape(px, py, rr, seed * 7 + i); ctx.fillStyle = cl > 0 ? mixC(col, '#ffffff', cl) : col; ctx.globalAlpha *= 1 - .75 * cl; ctx.fill(); ctx.globalAlpha /= Math.max(.01, 1 - .75 * cl);
    ctx.lineWidth = Math.max(2, rr * .1); ctx.strokeStyle = cl > .5 ? 'rgba(120,180,230,.9)' : INK; ctx.stroke();
    if (cl > .3) { ellipse(ctx, px - rr * .3, py - rr * .35, rr * .22, rr * .12, -.6); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); }
    ctx.restore();
  }
  if (cr < .35) { ctx.save(); ctx.globalAlpha *= 1 - cr / .35; burst(ctx, x, y, r * 1.2, 9, '#fff6c0', seed); ctx.restore(); }
}
// sinar matahari miring (dunia mikro / jemuran). (x,y) = ujung bawah, ang = arah datang (rad), k 0..1
function drawSinar(ctx, x, y, ang, len, w, k, t = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, 0, 0, -len); g.addColorStop(0, `rgba(255,236,150,${.55 * k})`); g.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * .5, 0); ctx.lineTo(w * .5, 0); ctx.lineTo(w * .8, -len); ctx.lineTo(-w * .8, -len); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(255,250,210,${.5 * k})`; for (let i = 0; i < 5; i++) { const q = (t * .9 + i / 5) % 1; circle(ctx, Math.sin(i * 2.3) * w * .3, -q * len * .8, 6 + 4 * Math.sin(i)); ctx.fill(); }
  ctx.restore();
}

// ===== BASKOM CUCI rendah (papan gilesan berdiri di dalamnya). Gambar baskomBack -> papan/kemeja -> baskomFront. (x,y) = tengah dasar =====
const BSK = { rx: 220, h: 96, ry: 30 };
function baskomBack(ctx, x, y, s = 1, o = {}) {
  const P = KNP, rx = BSK.rx * s, top = y - BSK.h * s, ry = BSK.ry * s;
  ellipse(ctx, x, y, rx * .9, 16 * s); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ellipse(ctx, x, top, rx, ry); fillStroke(ctx, '#e9f6ff', 6);
  if (o.water !== 0) { ellipse(ctx, x, top + 8 * s, rx * .9, ry * .7); ctx.fillStyle = P.water; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P.waterDk; ctx.stroke(); }
}
function baskomFront(ctx, x, y, s = 1, o = {}) {
  const rx = BSK.rx * s, top = y - BSK.h * s, ry = BSK.ry * s, t = o.t || 0;
  const b = () => { ctx.beginPath(); ctx.moveTo(x - rx, top); ctx.lineTo(x - rx * .82, y); ctx.lineTo(x + rx * .82, y); ctx.lineTo(x + rx, top); ctx.ellipse(x, top, rx, ry, 0, 0, Math.PI, false); ctx.closePath(); };
  b(); ctx.fillStyle = '#ef7aa6'; ctx.fill(); shadeShape(ctx, b, 1, .18, .3, [x - rx, top, rx * 2, y - top + ry]); b(); fillStroke(ctx, null, 7);
  ctx.beginPath(); ctx.ellipse(x, top, rx, ry, 0, 0, Math.PI, false); ctx.lineWidth = 10; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  if (o.foam > 0) { const R = rng(4); ctx.fillStyle = '#fff'; for (let i = 0; i < 11; i++) { circle(ctx, x - rx * .8 + i * rx * .16 + Math.sin(t * 3 + i) * 4, top + 6 - R() * 16, (12 + R() * 14) * o.foam * s); fillStroke(ctx, '#ffffff', 3, 'rgba(90,150,210,.9)'); } }
}

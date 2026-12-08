// ---------- Aset episode "Kucing dikasih susu malah mencret" (8-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet KCP terkunci, tata letak KCL terkunci. Latar datar satu skala (v7).
const KCP = {
  skySore: '#ffb36b', skySore2: '#ffe2a8', skyPagi: '#9fdcff', skyPagi2: '#e9f7ff', sun: '#ffd24a',
  wall: '#f6e3b8', wallDk: '#e4c98f', trim: '#8a5a32', roof: '#c2503a', roofDk: '#8f3424', floor: '#c9583e', floorDk: '#a8432d', floorLn: 'rgba(80,20,10,.28)',
  door: '#a8693a', doorDk: '#7a4a26', glass: '#bfe6f5', curtain: '#5fb0a8', plant: '#3f9b4a', plantDk: '#2a6e35', pot: '#c2643a',
  mat: '#7a8f3a', matDk: '#5a6b26', matTx: '#e9e2b0', poo: '#8a5a2b', pooDk: '#6a3f1a', fly: '#2b2733', flyWing: 'rgba(210,235,255,.7)',
  cat: '#f0a24a', catDk: '#c67a26', catLt: '#fff1dc', catPink: '#ff9fb0',
  bowl: '#e8453c', bowlDk: '#b8302a', milk: '#fffdf6', milkDk: '#ece6d8', water: '#bfe8ff', waterDk: '#7cc6ef',
  carton: '#3f8fe0', cartonDk: '#2a65a8', cartonNew: '#ff7a3a', cartonNewDk: '#cf5520',
  gutBg: '#5a1d3a', gutWall: '#ff8fa8', gutWallDk: '#d9607f', gutVil: '#ffb4c4', sugarA: '#ffffff', sugarB: '#ffe9a8', enz: '#4fd17a', enzDk: '#2a9a50', drop: '#8fd8ff', dropDk: '#3a9ad8',
};
// Tata letak teras (terkunci). Tokoh s = 600, kaki y = KCL.feet. Dinding sampai KCL.floor, lantai keramik di bawahnya.
const KCL = { feet: 1560, floor: 1380, door: 830, win: [250, 930], mat: [830, 1440], rani: 330, ibu: 780, cat: 660, bowl: [520, 1556], bowl2: [400, 1556], pot: [-130, 1500], pot2: [1180, 1500], roof: 470 };

// ===== LATAR teras. o: { pagi 0..1 (0 = sore), door 0..1 }
function terasKC(ctx, t, cam, o = {}) {
  const P = KCP, F = KCL.floor, d = clamp(o.pagi || 0); applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, -900, 0, KCL.roof + 60); g.addColorStop(0, mixC(P.skySore, P.skyPagi, d)); g.addColorStop(1, mixC(P.skySore2, P.skyPagi2, d)); ctx.fillStyle = g; ctx.fillRect(-2600, -2600, 6400, 2600 + KCL.roof + 80);
  circle(ctx, 300 + d * 500, -200 - d * 150, 110); ctx.fillStyle = mixC('#ff8a4a', P.sun, d); ctx.fill();
  // dinding
  ctx.fillStyle = P.wall; ctx.fillRect(-2600, KCL.roof, 6400, F - KCL.roof);
  ctx.fillStyle = 'rgba(0,0,0,.05)'; for (let x = -2600; x < 3800; x += 140) ctx.fillRect(x, KCL.roof, 6, F - KCL.roof);
  ctx.fillStyle = P.wallDk; ctx.fillRect(-2600, F - 120, 6400, 120); line(ctx, -2600, F - 120, 3800, F - 120, 5);
  // atap (lisplang + genteng)
  ctx.fillStyle = P.roof; ctx.fillRect(-2600, KCL.roof - 120, 6400, 120); for (let x = -2600; x < 3800; x += 90) { ctx.beginPath(); ctx.arc(x + 45, KCL.roof, 45, 0, Math.PI); ctx.fillStyle = P.roofDk; ctx.fill(); }
  rrect(ctx, -2600, KCL.roof - 10, 6400, 34, 0); fillStroke(ctx, '#fffaf0', 6);
  // jendela
  const [wx, wy] = KCL.win; rrect(ctx, wx - 190, wy - 230, 380, 400, 12); ctx.fillStyle = mixC('#ffd08a', P.glass, d); ctx.fill();
  ctx.save(); rrect(ctx, wx - 190, wy - 230, 380, 400, 12); ctx.clip(); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(wx + sd * 190, wy - 230); ctx.lineTo(wx + sd * 70, wy - 230); ctx.quadraticCurveTo(wx + sd * 110, wy, wx + sd * 150, wy + 170); ctx.lineTo(wx + sd * 190, wy + 170); ctx.closePath(); fillStroke(ctx, P.curtain, 5); } ctx.restore();
  rrect(ctx, wx - 190, wy - 230, 380, 400, 12); fillStroke(ctx, null, 14, P.trim); rrect(ctx, wx - 190, wy - 230, 380, 400, 12); fillStroke(ctx, null, 5); line(ctx, wx, wy - 230, wx, wy + 170, 10, P.trim);
  // pintu
  const dx = KCL.door, op = clamp(o.door || 0); rrect(ctx, dx - 165, F - 640, 330, 640, 8); fillStroke(ctx, '#3a2a40', 8);
  ctx.beginPath(); ctx.moveTo(dx - 155, F - 630); ctx.lineTo(dx - 155 + 310 * (1 - op * .75), F - 630 + 34 * op); ctx.lineTo(dx - 155 + 310 * (1 - op * .75), F - 34 * op); ctx.lineTo(dx - 155, F); ctx.closePath(); fillStroke(ctx, P.door, 7);
  if (op < .5) for (const yy of [F - 580, F - 290]) { rrect(ctx, dx - 115, yy, 230, 240, 8); fillStroke(ctx, null, 5, P.doorDk); }
  circle(ctx, dx - 155 + 280 * (1 - op * .75), F - 320, 13); fillStroke(ctx, '#ffd23a', 4);
  rrect(ctx, dx - 185, F - 664, 370, 28, 6); fillStroke(ctx, P.trim, 6);
  // lantai keramik teras
  ctx.fillStyle = P.floor; ctx.fillRect(-2600, F, 6400, 3000);
  ctx.strokeStyle = P.floorLn; ctx.lineWidth = 5; for (let y = F + 70; y < F + 1500; y += 110) { ctx.beginPath(); ctx.moveTo(-2600, y); ctx.lineTo(3800, y); ctx.stroke(); }
  for (let x = -2600; x < 3800; x += 160) { ctx.beginPath(); ctx.moveTo(x, F); ctx.lineTo(x - 50, F + 1500); ctx.stroke(); }
  line(ctx, -2600, F, 3800, F, 7);
  for (const [px, py] of [KCL.pot, KCL.pot2]) drawPotK(ctx, px, py, t);
  if (d < 1) { ctx.fillStyle = `rgba(255,140,60,${.1 * (1 - d)})`; ctx.fillRect(-2600, -2600, 6400, 6400); }
}
function drawPotK(ctx, x, y, t) {
  const P = KCP; for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(x, y - 150); ctx.rotate(-1.2 + i * .48 + Math.sin(t * 1.2 + i) * .03); ctx.beginPath(); ctx.ellipse(0, -90, 34, 100, 0, 0, TAU); fillStroke(ctx, i % 2 ? P.plant : P.plantDk, 5); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(x - 85, y - 160); ctx.lineTo(x + 85, y - 160); ctx.lineTo(x + 62, y); ctx.lineTo(x - 62, y); ctx.closePath(); fillStroke(ctx, P.pot, 6);
}
// ===== KESET di depan pintu (lantai). o: { mess 0..1 (noda), mess2 0..1 (noda tambahan lantai), clean 0..1 (kilau), t, flies n }
function drawKeset(ctx, x, y, s = 1, o = {}) {
  const P = KCP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-190, -50); ctx.lineTo(190, -50); ctx.lineTo(215, 50); ctx.lineTo(-215, 50); ctx.closePath(); fillStroke(ctx, P.mat, 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = P.matDk; ctx.lineWidth = 5; for (let i = -12; i < 13; i++) { ctx.beginPath(); ctx.moveTo(i * 18, -50); ctx.lineTo(i * 19, 50); ctx.stroke(); } ctx.restore();
  text(ctx, 'SELAMAT DATANG', 0, 2, 34, P.matTx, null, 0);
  ctx.restore();
  if (o.mess > 0) drawNodaK(ctx, x + 40 * s, y + 4 * s, 70 * s * o.mess, o.t || 0, 1);
  if (o.mess2 > 0) drawNodaK(ctx, x - 300 * s, y + 70 * s, 60 * s * o.mess2, (o.t || 0) + 1, 2);
  const fl = o.flies == null ? Math.round((o.mess || 0) * 3) : o.flies; for (let i = 0; i < fl; i++) drawLalat(ctx, x + Math.sin((o.t || 0) * 3 + i * 2) * 90 * s, y - 80 * s + Math.cos((o.t || 0) * 4 + i) * 40 * s, s, (o.t || 0) + i);
  if (o.clean > 0) { ctx.save(); ctx.globalAlpha = o.clean; sparkle(ctx, x - 120 * s, y - 50 * s, 40 * s); sparkle(ctx, x + 140 * s, y - 30 * s, 30 * s); ctx.restore(); }
}
function drawNodaK(ctx, x, y, r, t, seed) {
  if (r <= 1) return; const P = KCP, R = rng(seed * 13 + 5); ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, rr = r * (.75 + R() * .45); const px = Math.cos(a) * rr * 1.5, py = Math.sin(a) * rr * .55; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); fillStroke(ctx, P.poo, Math.max(3, r * .07), P.pooDk);
  ellipse(ctx, -r * .4, -r * .12, r * .35, r * .1); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill();
  ctx.restore(); stink(ctx, x, y - r * .3, r / 90, t, .8);
}
function drawLalat(ctx, x, y, s, t) {
  const P = KCP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const w = Math.sin(t * 60) * .5;
  for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * (.6 + w)); ellipse(ctx, sd * 10, -12, 9, 16); fillStroke(ctx, P.flyWing, 2); ctx.restore(); }
  ellipse(ctx, 0, 0, 11, 9); ctx.fillStyle = P.fly; ctx.fill(); ctx.restore();
}
// ===== MANGKOK di lantai. o: { fill 0..1, liq 'susu' | 'air', t, ripple }
function drawMangkokK(ctx, x, y, s = 1, o = {}) {
  const P = KCP, f = clamp(o.fill == null ? 1 : o.fill), air = o.liq === 'air'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 120, 18); ctx.fillStyle = 'rgba(40,10,0,.25)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-110, -70); ctx.quadraticCurveTo(-100, 0, -60, 0); ctx.lineTo(60, 0); ctx.quadraticCurveTo(100, 0, 110, -70); ctx.closePath(); fillStroke(ctx, P.bowl, 6);
  ellipse(ctx, 0, -70, 110, 26); fillStroke(ctx, P.bowlDk, 6);
  if (f > .02) { ellipse(ctx, 0, -70 + (1 - f) * 18, 96 * (.75 + .25 * f), 20 * (.75 + .25 * f)); ctx.fillStyle = air ? P.water : P.milk; ctx.fill();
    if (o.ripple) { ctx.save(); ctx.globalAlpha = .6; ellipse(ctx, -20 + Math.sin((o.t || 0) * 9) * 10, -70 + (1 - f) * 18, 30, 7); ctx.lineWidth = 3; ctx.strokeStyle = air ? P.waterDk : P.milkDk; ctx.stroke(); ctx.restore(); }
    if (air) { ctx.save(); ctx.globalAlpha = .7; line(ctx, -50, -74, -20, -78, 5, '#fff'); ctx.restore(); } }
  ctx.restore();
}
// ===== KOTAK SUSU. (x,y) = tengah; rot miring (tuang = ~1.9). o: { baru (warna oranye + label), stream 0..1 + streamTo [x,y] }
function drawKotakSusu(ctx, x, y, s = 1, rot = 0, o = {}) {
  const P = KCP, nw = o.baru; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -60, -110, 120, 200, 8); fillStroke(ctx, nw ? P.cartonNew : P.carton, 6);
  ctx.beginPath(); ctx.moveTo(-60, -110); ctx.lineTo(0, -160); ctx.lineTo(60, -110); ctx.closePath(); fillStroke(ctx, nw ? P.cartonNewDk : P.cartonDk, 6);
  rrect(ctx, -12, -178, 24, 26, 4); fillStroke(ctx, '#fff', 4);
  rrect(ctx, -48, -60, 96, 70, 8); fillStroke(ctx, '#fff', 4); text(ctx, 'SUSU', 0, -25, 30, nw ? P.cartonNewDk : P.cartonDk, null, 0);
  ellipse(ctx, 0, 50, 28, 18); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
// aliran susu dari mulut kotak ke titik tujuan (koordinat dunia)
function aliranSusu(ctx, x0, y0, x1, y1, k, t, col = KCP.milk) {
  if (k <= 0) return; const yb = lerp(y0, y1, clamp(k)); ctx.save();
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + (x1 - x0) * .2, y0 + (yb - y0) * .3, x1, yb); ctx.lineWidth = 16 + Math.sin(t * 30) * 2; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke();
  if (k >= 1) { for (let i = 0; i < 4; i++) { circle(ctx, x1 + Math.sin(t * 20 + i * 2) * 26, y1 - 10 - Math.abs(Math.sin(t * 13 + i)) * 26, 6); fillStroke(ctx, col, 3); } }
  ctx.restore();
}
// ===== KUCING kampung (tampak samping, menghadap KIRI). (x,y) = tengah bawah kaki.
// o: { t, face, drink 0..1 (kepala turun ke mangkok), lap (jilat), walk (jarak px; kaki melangkah), lie 0..1 (rebah lemas), sit 0..1, kit (anak kucing: kepala besar), ears 0..1 (turun), tail, rub 0..1 (menggesek kaki) }
function drawKucingK(ctx, x, y, s = 1, o = {}) {
  const P = KCP, t = o.t || 0, dr = clamp(o.drink || 0), li = clamp(o.lie || 0), si = clamp(o.sit || 0), fl = o.flip || 1, kit = o.kit ? 1.35 : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s);
  const by = -95 + li * 45 + si * -20, bl = 120 - si * 40, bh = 58 * (1 + si * .4) * (1 - li * .2);
  // ekor
  const tw = Math.sin(t * (o.happy ? 7 : 3)) * (o.happy ? 40 : 20), tu = li ? .2 : 1;
  ctx.beginPath(); ctx.moveTo(bl - 20, by + 10); ctx.bezierCurveTo(bl + 70, by, bl + 50 + tw, by - 140 * tu, bl + 90 + tw, by - 170 * tu); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 22; ctx.strokeStyle = P.cat; ctx.stroke();
  // kaki
  const wp = o.walk != null ? o.walk / 55 : null;
  for (const [lx, k] of [[-70, 0], [-30, 1], [55, 1], [90, 0]]) { if (li > .5) continue; const a = wp != null ? Math.sin(wp + (k ? Math.PI : 0) + (lx > 0 ? Math.PI / 2 : 0)) * .45 : 0;
    ctx.save(); ctx.translate(lx * (1 - si * .3), by + 45); ctx.rotate(a); rrect(ctx, -16, 0, 32, -by - 45 + 4, 14); fillStroke(ctx, k ? P.cat : P.catLt, 6); ctx.restore(); }
  // badan
  ellipse(ctx, 10, by, bl, bh); fillStroke(ctx, P.cat, 7);
  ctx.save(); ellipse(ctx, 10, by, bl, bh); ctx.clip(); ellipse(ctx, -30, by + bh * .7, bl * .7, bh * .5); ctx.fillStyle = P.catLt; ctx.fill();
  ctx.strokeStyle = P.catDk; ctx.lineWidth = 12; for (const sx of [-10, 30, 70]) { ctx.beginPath(); ctx.moveTo(sx, by - bh - 10); ctx.quadraticCurveTo(sx + 12, by - bh * .4, sx, by - bh * .1); ctx.stroke(); } ctx.restore();
  // kepala
  const hx = -120 + si * 40 - dr * 30 + li * -20, hy = -150 - si * 50 + dr * 85 + li * 95, hr = 66 * kit;
  const ed = clamp(o.ears || 0);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx + sd * 50 * kit, hy - 30 * kit); ctx.lineTo(hx + sd * (46 + ed * 30) * kit, hy - (98 - ed * 50) * kit); ctx.lineTo(hx + sd * 8 * kit, hy - 58 * kit); ctx.closePath(); fillStroke(ctx, P.cat, 6);
    ctx.beginPath(); ctx.moveTo(hx + sd * 40 * kit, hy - 40 * kit); ctx.lineTo(hx + sd * (42 + ed * 25) * kit, hy - (82 - ed * 42) * kit); ctx.lineTo(hx + sd * 18 * kit, hy - 55 * kit); ctx.closePath(); ctx.fillStyle = P.catPink; ctx.fill(); }
  circle(ctx, hx, hy, hr); fillStroke(ctx, P.cat, 7); ellipse(ctx, hx - 4, hy + 26 * kit, 34 * kit, 22 * kit); ctx.fillStyle = P.catLt; ctx.fill();
  ellipse(ctx, hx - 4, hy + 14 * kit, 9, 6); ctx.fillStyle = P.catPink; ctx.fill();
  for (const sd of [-1, 1]) for (const dy of [-6, 8]) line(ctx, hx + sd * 40 * kit, hy + 22 * kit + dy, hx + sd * 96 * kit, hy + 14 * kit + dy * 1.6, 3);
  // lidah menjilat
  const lp = o.lap ? Math.max(0, Math.sin(t * 14)) : 0; if (lp > .05) { ellipse(ctx, hx - 4, hy + 52 * kit + lp * 18, 12, 10 + lp * 14); fillStroke(ctx, P.catPink, 4); }
  ctx.restore();
  if (o.face) propFace(ctx, x + fl * hx * s, y + (hy - 6) * s, 86 * s * kit, o.face, { t });
}
// ===== hati kecil (kucing senang)
function hatiK(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, r * .9); ctx.bezierCurveTo(-r * 1.6, -r * .2, -r * .6, -r * 1.3, 0, -r * .45); ctx.bezierCurveTo(r * .6, -r * 1.3, r * 1.6, -r * .2, 0, r * .9); fillStroke(ctx, '#ff5a8a', r * .15); ctx.restore(); }
// ===== jam pasir / stopwatch (1 MENIT). (x,y) tengah
function drawStopwatch(ctx, x, y, r, p, label) {
  ctx.save(); ctx.translate(x, y); rrect(ctx, -18, -r - 34, 36, 26, 6); fillStroke(ctx, '#c9d1d8', 5); circle(ctx, 0, 0, r); fillStroke(ctx, '#fffdf6', r * .1);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(p)); ctx.closePath(); ctx.fillStyle = 'rgba(255,90,90,.45)'; ctx.fill();
  line(ctx, 0, 0, Math.cos(-Math.PI / 2 + TAU * p) * r * .7, Math.sin(-Math.PI / 2 + TAU * p) * r * .7, r * .08); if (label) text(ctx, label, 0, r + 50, r * .42, '#fff', INK, r * .08); ctx.restore();
}
// ===== DUNIA USUS (dalam). o: { t, swell 0..1, flow 0..1 }
function ususBG(ctx, t, o = {}) {
  const P = KCP, sw = o.swell || 0; ctx.fillStyle = P.gutBg; ctx.fillRect(0, 0, W, H);
  const top = 520 - sw * 140, bot = 1500 + sw * 140;
  ctx.fillStyle = '#ffd9e2'; ctx.fillRect(0, top, W, bot - top);
  const g = ctx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgba(255,180,200,.0)'); g.addColorStop(.5, 'rgba(255,240,245,.5)'); g.addColorStop(1, 'rgba(255,180,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, top, W, bot - top);
  for (const [yy, dir] of [[top, -1], [bot, 1]]) { ctx.beginPath(); ctx.moveTo(-20, yy + dir * 200); for (let x = -20; x <= W + 40; x += 60) { const v = Math.sin(x * .05 + t * 2) * 8; ctx.lineTo(x, yy + v); ctx.quadraticCurveTo(x + 15, yy - dir * 40 + v, x + 30, yy + v); } ctx.lineTo(W + 40, yy + dir * 200); ctx.closePath(); fillStroke(ctx, P.gutWall, 7); }
  if (o.flow > 0) { ctx.save(); ctx.globalAlpha = clamp(o.flow); for (let i = 0; i < 8; i++) { const yy = lerp(top + 120, bot - 120, i / 7), xx = ((t * 1400 + i * 300) % (W + 400)) - 200; line(ctx, xx, yy, xx + 160, yy, 14, '#ffffff'); path(ctx, [[xx + 190, yy], [xx + 150, yy - 22], [xx + 150, yy + 22]]); fillStroke(ctx, '#ffffff', 4); } ctx.restore(); }
  return [top, bot];
}
// gula susu (laktosa) = dua butir bergandeng; o: { split 0..1 (terpisah), face, t, rot }
function drawLaktosa(ctx, x, y, r, o = {}) {
  const P = KCP, sp = clamp(o.split || 0) * r * 1.4; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  if (sp < r * .3) line(ctx, -r * .7, 0, r * .7, 0, r * .3);
  ctx.save(); ctx.translate(-r * .75 - sp, 0); hexK(ctx, r * .62, P.sugarA); ctx.restore(); ctx.save(); ctx.translate(r * .75 + sp, 0); hexK(ctx, r * .62, P.sugarB); ctx.restore();
  ctx.restore();
  if (o.face) propFace(ctx, x, y - r * .05, r * .9, o.face, { t: o.t || 0 });
}
function hexK(ctx, r, col) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); fillStroke(ctx, col, r * .12); }
// zat pencerna (enzim) = makhluk hijau bermulut gunting. o: { chomp 0..1, sleep, face, t }
function drawEnzim(ctx, x, y, r, o = {}) {
  const P = KCP, c = o.chomp == null ? Math.abs(Math.sin((o.t || 0) * 8)) : o.chomp; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -Math.PI + .1 + c * .6, Math.PI - .1 - c * .6, true); ctx.closePath(); ctx.rotate(0);
  ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) + Math.PI);
  const a = .15 + c * .55; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a, TAU - a); ctx.closePath(); fillStroke(ctx, P.enz, r * .1);
  circle(ctx, r * .25, -r * .45, r * .13); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = r * .05; ctx.strokeStyle = INK; ctx.stroke(); circle(ctx, r * .22, -r * .45, r * .06); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
  if (o.sleep) text(ctx, 'z', x + r * .8, y - r * 1.1, r * .6, '#fff', INK, r * .1);
}
// tetes air (ditarik masuk)
function drawTetesK(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y - r * 1.6); ctx.quadraticCurveTo(x + r * 1.1, y - r * .1, x, y + r); ctx.quadraticCurveTo(x - r * 1.1, y - r * .1, x, y - r * 1.6); ctx.closePath(); fillStroke(ctx, KCP.drop, Math.max(2, r * .2), KCP.dropDk); ctx.restore(); }
// batang meter (jumlah zat pencerna)
function drawMeterK(ctx, x, y, w, h, v, label) {
  rrect(ctx, x, y, w, h, h / 2); fillStroke(ctx, 'rgba(255,255,255,.25)', 6); rrect(ctx, x + 8, y + 8, Math.max(h - 16, (w - 16) * clamp(v)), h - 16, (h - 16) / 2); ctx.fillStyle = mixC('#e5392f', KCP.enz, v); ctx.fill();
  if (label) text(ctx, label, x + w / 2, y - 40, 40, '#fff', INK, 8);
}

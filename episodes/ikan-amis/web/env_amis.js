// ---------- Aset episode "Ikan amis dicuci berkali-kali tetap amis" (4-12-2026) ----------
// Aturan v6: SATU fungsi per benda, palet AMP terkunci, tata letak AML terkunci.
// Dapur = dapurBack/dapurMeja (env_listrik), ikan/baskom/piring = env_ikan.js, kucing = env_cicak.js.
const AMP = {
  bau: '#6fbf3a', bauDk: '#3f8a1e', bauLt: '#b8ec7a', melati: '#ff9ad0', melatiDk: '#d8649e', bunga: '#fffdf7',
  jeruk: '#7cc63c', jerukDk: '#3f8a1e', jerukIn: '#e8f7a8', jerukSeg: '#c9ea6a', es: 'rgba(225,246,255,.92)', esDk: '#7fb6e6',
  can: '#9b6bd6', canDk: '#6a3fa8', canCap: '#f3f0e6', label: '#fff7fb',
  zat: '#7ad04a', zatDk: '#3f8a1e', wing: 'rgba(255,255,255,.85)', asam: '#ffe14d', asamDk: '#c9a21a',
  daging: '#ffd9cf', dagingDk: '#f2a99a', dagingLn: '#e48f80', udara: '#d8f1ff', udaraTop: '#a9dcf7', air: 'rgba(110,190,255,.78)',
  hidung: '#f6c9a8', hidungDk: '#d99a74', balon: '#7ad04a', tali: '#5a4a3a', berat: '#c9ea6a', mangkuk: '#ffb347', mangkukDk: '#d9822b',
};
// Tata letak dapur (terkunci). Tokoh di belakang meja (y 1500, s 600), meja 1330.
// Jendela kitchenBG: x 70..400, y 150..550, ambang (sill) atas y 540. Kucing duduk di ambang.
const AML = { top: 1330, back: 1500, basin: [800, 1330], basinS: .9, plate: [590, 1330], bowl: [200, 1330], can: [1150, 1330], budi: 1000, ibu: 420, rani: -260,
  sill: 540, win: [70, 400], cats: [[118, 540], [196, 540], [274, 540], [350, 540], [236, 452]], catS: .42 };

// ===== BAU AMIS: garis bergelombang naik + gumpal awan. (x,y) = pangkal (di atas benda). k 0..1 kekuatan; o: { mix 0..1 (campur melati), seed }
function drawBau(ctx, x, y, s, t, k, o = {}) {
  if (k <= 0) return; const mix = o.mix || 0, n = 3;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const len = 10 * (.35 + .65 * k), col = i === 1 ? mixC(AMP.bau, AMP.melati, Math.min(1, mix * 1.7)) : AMP.bau; ctx.beginPath();
    for (let j = 0; j <= len; j++) { const yy = y - j * 20 * s, xx = x + (i - 1) * 52 * s + Math.sin(t * 5 + j * .9 + i * 2) * 16 * s * (j / len + .3); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.lineWidth = 14 * s * (.5 + .5 * k); ctx.strokeStyle = INK; ctx.globalAlpha = .9 * clamp(k * 2); ctx.stroke(); ctx.lineWidth = 8 * s * (.5 + .5 * k); ctx.strokeStyle = col; ctx.stroke(); }
  if (mix > .2) { const R = rng(o.seed || 7); for (let i = 0; i < 4; i++) { const q = (t * .6 + R()) % 1; drawBunga(ctx, x + (R() - .5) * 140 * s, y - q * 220 * s, 14 * s, t + i, (1 - q) * mix); } }
  ctx.restore();
}
// gumpal bau (awan kecil) yang melayang; c = warna dasar
function gumpalBau(ctx, x, y, r, t, a = 1, mix = 0, seed = 3) {
  if (a <= 0 || r <= 1) return; ctx.save(); ctx.globalAlpha = a * .9;
  const col = mixC(AMP.bauLt, AMP.melati, mix); cloudShape(ctx, x, y, r, seed); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = Math.max(3, r * .06); ctx.strokeStyle = mixC(AMP.bauDk, AMP.melatiDk, mix); ctx.stroke();
  ctx.restore();
}
function drawBunga(ctx, x, y, r, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(t * .8);
  for (let i = 0; i < 5; i++) { const an = i / 5 * TAU; ellipse(ctx, Math.cos(an) * r * .7, Math.sin(an) * r * .7, r * .55, r * .4, an); fillStroke(ctx, AMP.bunga, Math.max(2, r * .12)); }
  circle(ctx, 0, 0, r * .35); fillStroke(ctx, '#ffd23a', Math.max(2, r * .12)); ctx.restore();
}

// ===== KUCING DI AMBANG JENDELA. n = jumlah kucing terlihat (boleh pecahan untuk kucing yang sedang naik).
// o: { t, pops: [t0..] waktu muncul tiap kucing, gone 0..1 (bubar), face: fungsi(i) -> ekspresi }
function catsJendela(ctx, t, o = {}) {
  const pops = o.pops || [], gone = clamp(o.gone || 0);
  AML.cats.forEach(([cx, cy], i) => { const t0 = pops[i]; if (t0 == null || t < t0) return;
    const k = easeOut(inv(t0, t0 + .3, t)), top = i === 4;
    let x = cx, y = top ? lerp(cy - 300, cy, backOut(inv(t0, t0 + .35, t))) : lerp(cy + 130, cy, k), sc = AML.catS, a = 1;
    if (gone > 0) { const g = clamp(gone * 1.6 - i * .14); y -= Math.sin(g * Math.PI * .8) * 200 + g * 60; x += (i % 2 ? 1 : -1) * g * 90 - g * 60; sc *= 1 - g * .55; a = 1 - inv(.55, 1, g); }
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; if (!top && k < 1) { ctx.beginPath(); ctx.rect(-3000, -3000, 6000, 3000 + AML.sill + 4); ctx.clip(); }
    drawKucing(ctx, x, y, sc, { t: t + i * .7, flip: -1, crouch: .35, face: o.face ? o.face(i) : null }); ctx.restore(); });
}

// ===== ES BATU (kubus). (x,y) = pusat
function drawEs(ctx, x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -30, -30, 60, 60, 12); fillStroke(ctx, AMP.es, 5, '#4a7fa8');
  line(ctx, -16, -18, 4, -18, 6, '#fff'); ctx.restore();
}

// ===== PENGHARUM RUANGAN (kaleng semprot ungu, label MELATI). (x,y) = dasar tengah; rot miring; o: { press 0..1, face, t }
function drawPengharum(ctx, x, y, s = 1, rot = 0, o = {}) {
  const P = AMP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -52, -250, 104, 250, 18); fillStroke(ctx, P.can, 7); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-36, -236, 14, 220);
  rrect(ctx, -44, -190, 88, 110, 10); fillStroke(ctx, P.label, 5); drawBunga(ctx, 0, -152, 22, 0); text(ctx, 'MELATI', 0, -98, 22, P.canDk, INK, 0);
  rrect(ctx, -34, -290, 68, 44, 10); fillStroke(ctx, P.canCap, 6);
  rrect(ctx, -12, -312 + (o.press || 0) * 10, 24, 26, 6); fillStroke(ctx, P.canCap, 5); rrect(ctx, -34, -306 + (o.press || 0) * 10, 24, 12, 5); fillStroke(ctx, P.canCap, 4);
  ctx.restore();
  if (o.face) propFace(ctx, x + Math.sin(rot) * 40 * s, y - Math.cos(rot) * 40 * s, 70 * s, o.face, { t: o.t || 0, rot });
}
const pengharumMulut = (x, y, s, rot) => [x + Math.cos(rot) * -44 * s + Math.sin(rot) * 300 * s, y - Math.cos(rot) * 300 * s + Math.sin(rot) * -44 * s];
// semburan pengharum dari (x,y) ke arah ang; k 0..1 kekuatan
function kabutMelati(ctx, x, y, ang, t, k) {
  if (k <= 0) return; for (let i = 0; i < 9; i++) { const q = (t * 2.4 + i / 9) % 1, d = q * 330, sp = (i % 3 - 1) * .22 * q;
    const px = x + Math.cos(ang + sp) * d, py = y + Math.sin(ang + sp) * d; gumpalBau(ctx, px, py, (20 + q * 50) * k, t, (1 - q) * k * .9, 1, i);
    if (i % 2) drawBunga(ctx, px, py - 10, 14 + q * 8, t + i, (1 - q) * k); }
}

// ===== JERUK NIPIS. (x,y) = pusat; r jari-jari. o: { half (tampak irisan), squeeze 0..1 (diperas = gepeng), rot, face, t }
function drawJeruk(ctx, x, y, r, o = {}) {
  const P = AMP, sq = clamp(o.squeeze || 0); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(1 + sq * .25, 1 - sq * .35);
  if (o.half) { circle(ctx, 0, 0, r); fillStroke(ctx, P.jeruk, Math.max(3, r * .1)); circle(ctx, 0, 0, r * .82); ctx.fillStyle = P.jerukIn; ctx.fill();
    for (let i = 0; i < 8; i++) { const a0 = i / 8 * TAU + .06, a1 = (i + 1) / 8 * TAU - .06; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * .72, a0, a1); ctx.closePath(); ctx.fillStyle = P.jerukSeg; ctx.fill(); }
    circle(ctx, 0, 0, r * .1); ctx.fillStyle = '#fff'; ctx.fill(); }
  else { circle(ctx, 0, 0, r); fillStroke(ctx, P.jeruk, Math.max(3, r * .1)); ellipse(ctx, -r * .35, -r * .38, r * .22, r * .12, -.6); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
    ellipse(ctx, r * .95, -r * .05, r * .14, r * .1); fillStroke(ctx, P.jerukDk, Math.max(2, r * .06)); }
  ctx.restore();
  if (o.face) propFace(ctx, x, y + r * .05, r * 1.1, o.face, { t: o.t || 0 });
}
// tetes perasan jeruk jatuh dari (x,y) sampai yEnd. k 0..1 (aliran)
function perasan(ctx, x, y, yEnd, t, k) {
  if (k <= 0) return; for (let i = 0; i < 6; i++) { const q = (t * 2.6 + i / 6) % 1, yy = lerp(y, yEnd, q * q);
    ctx.save(); ctx.globalAlpha = k * (1 - q * .3); ellipse(ctx, x + Math.sin(i * 2.1) * 8, yy, 8, 12); fillStroke(ctx, '#e9f78f', 3, AMP.jerukDk); ctx.restore(); }
}
// mangkuk jeruk nipis di meja. (x,y) = dasar; n jumlah jeruk (0 = kosong)
function drawMangkukJeruk(ctx, x, y, s = 1, n = 4, o = {}) {
  const P = AMP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 120, 12); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const pos = [[-48, -78], [0, -84], [48, -78], [-24, -112], [24, -112]];
  for (let i = 0; i < Math.min(n, 5); i++) drawJeruk(ctx, pos[i][0], pos[i][1], 34, { rot: i });
  ctx.beginPath(); ctx.moveTo(-110, -76); ctx.quadraticCurveTo(-100, 0, -40, 0); ctx.lineTo(40, 0); ctx.quadraticCurveTo(100, 0, 110, -76); ctx.closePath(); fillStroke(ctx, P.mangkuk, 6);
  ellipse(ctx, 0, -76, 110, 18); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(-100, -60, 200, 10);
  ctx.restore();
  if (o.face) propFace(ctx, x, y - 40 * s, 80 * s, o.face, { t: o.t || 0 });
}

// ===== DUNIA MIKRO: permukaan daging ikan (ruang LAYAR). Udara di atas, daging berlapis di bawah. o: { surf (y permukaan), wave 0..1 (air membilas lewat), waveX }
function dagingBG(ctx, t, o = {}) {
  const P = AMP, sy = o.surf || 1250;
  let g = ctx.createLinearGradient(0, 0, 0, sy); g.addColorStop(0, P.udaraTop); g.addColorStop(1, P.udara); ctx.fillStyle = g; ctx.fillRect(0, 0, W, sy);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 14; i++) { const x = (i * 173 + t * 20) % (W + 100) - 50, y = 120 + (i * 97) % (sy - 300); circle(ctx, x, y, 4 + (i % 3) * 2); ctx.fill(); }
  g = ctx.createLinearGradient(0, sy, 0, H); g.addColorStop(0, P.daging); g.addColorStop(1, P.dagingDk); ctx.fillStyle = g; ctx.fillRect(0, sy, W, H - sy);
  // serat otot berlapis (busur khas daging ikan)
  ctx.strokeStyle = P.dagingLn; ctx.lineWidth = 7;
  for (let row = 0; row < 6; row++) for (let i = -1; i < 7; i++) { const yy = sy + 90 + row * 110, xx = i * 180 + (row % 2) * 90; ctx.beginPath(); ctx.arc(xx, yy - 60, 110, .6, Math.PI - .6); ctx.stroke(); }
  ctx.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = sy + Math.sin(x * .015 + 1) * 10; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  // lapisan kulit luar (tipis, mengilap)
  ctx.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = sy + 26 + Math.sin(x * .015 + 1) * 10; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(160,90,80,.5)'; ctx.setLineDash([18, 14]); ctx.stroke(); ctx.setLineDash([]);
  if (o.wave > 0) { const wx = o.waveX == null ? W / 2 : o.waveX; ctx.save(); ctx.globalAlpha = clamp(o.wave);
    ctx.beginPath(); ctx.moveTo(-50, sy + 10); for (let x = -50; x <= W + 50; x += 20) { const near = Math.exp(-Math.pow((x - wx) / 260, 2)); ctx.lineTo(x, sy - 30 - near * 170 + Math.sin(x * .05 + t * 9) * 8); } ctx.lineTo(W + 50, sy + 10); ctx.closePath();
    ctx.fillStyle = P.air; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#3d9be0'; ctx.stroke(); ctx.restore(); }
}
// ZAT AMIS (molekul trimetilamina versi kartun): gumpal hijau 3 tonjolan + sayap kecil. o: { wing 0..1 (kepak), bound 0..1 (diikat asam: sayap terlipat, lebih kusam), face, t, label }
function drawZat(ctx, x, y, r, o = {}) {
  const P = AMP, t = o.t || 0, bd = clamp(o.bound || 0), wg = clamp(o.wing == null ? 1 : o.wing) * (1 - bd);
  ctx.save(); ctx.translate(x, y);
  if (wg > 0) for (const sd of [-1, 1]) { ctx.save(); ctx.scale(sd, 1); ctx.rotate(-.5 + Math.sin(t * 22 + sd) * .45 * wg); ellipse(ctx, r * 1.05, -r * .45, r * .7 * wg, r * .38 * wg, -.3); fillStroke(ctx, P.wing, Math.max(2, r * .07)); ctx.restore(); }
  const col = mixC(P.zat, '#a7b49c', bd * .5);
  for (const [dx, dy] of [[-.62, -.5], [.62, -.5], [0, .7]]) { circle(ctx, dx * r, dy * r, r * .48); fillStroke(ctx, col, Math.max(3, r * .08)); }
  circle(ctx, 0, 0, r * .8); fillStroke(ctx, col, Math.max(3, r * .09));
  for (const [dx, dy] of [[-.62, -.5], [.62, -.5], [0, .7]]) { circle(ctx, dx * r, dy * r, r * .4); ctx.fillStyle = col; ctx.fill(); }
  ellipse(ctx, -r * .3, -r * .32, r * .18, r * .1, -.5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  if (o.label) { ctx.save(); ctx.translate(0, r * 1.35); ctx.rotate(-.08); rrect(ctx, -r * .95, -r * .26, r * 1.9, r * .52, r * .12); fillStroke(ctx, '#2a5f8f', Math.max(2, r * .06)); text(ctx, o.label, 0, 0, r * .36, '#fff', INK, 0); ctx.restore(); }
  ctx.restore();
  if (o.face) propFace(ctx, x, y, r * 1.15, o.face, { t });
}
// ASAM jeruk nipis (tetes kuning-hijau). o: { face, t, label }
function drawAsam(ctx, x, y, r, o = {}) {
  const P = AMP; ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, -r * 1.5); ctx.quadraticCurveTo(r * 1.05, -r * .3, r, r * .15); ctx.arc(0, r * .1, r, 0, Math.PI); ctx.quadraticCurveTo(-r * 1.05, -r * .3, 0, -r * 1.5); ctx.closePath(); fillStroke(ctx, P.asam, Math.max(3, r * .09), P.asamDk);
  ellipse(ctx, -r * .4, -r * .25, r * .15, r * .28, .4); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  if (o.label) text(ctx, o.label, 0, r * 1.55, r * .5, '#fff', INK, r * .12);
  ctx.restore();
  if (o.face) propFace(ctx, x, y + r * .15, r * 1.1, o.face, { t: o.t || 0 });
}
// HIDUNG raksasa (menghadap bawah, ruang layar). (x,y) = ujung hidung; o: { sniff 0..1 (lubang membesar), t }
function drawHidung(ctx, x, y, s = 1, o = {}) {
  const P = AMP, sn = clamp(o.sniff || 0); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-120, -420); ctx.quadraticCurveTo(-110, -150, -170, -40); ctx.quadraticCurveTo(-190, 40, -90, 40); ctx.quadraticCurveTo(-40, 70, 0, 50); ctx.quadraticCurveTo(40, 70, 90, 40); ctx.quadraticCurveTo(190, 40, 170, -40); ctx.quadraticCurveTo(110, -150, 120, -420); ctx.closePath();
  fillStroke(ctx, P.hidung, 9); ctx.fillStyle = 'rgba(160,80,50,.15)'; ctx.fillRect(40, -420, 80, 380);
  for (const sd of [-1, 1]) { ellipse(ctx, sd * 66, 22, 30 + sn * 14, 16 + sn * 10, sd * .3); ctx.fillStyle = '#5a2e22'; ctx.fill(); }
  ellipse(ctx, -70, -200, 22, 60, .1); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  ctx.restore();
}
// BALON gas (hijau) + tali ke pemberat. (x,y) = pusat balon; tali ke (ax, ay). o: { face, t, pull 0..1 }
function drawBalon(ctx, x, y, r, ax, ay, o = {}) {
  const P = AMP, t = o.t || 0;
  ctx.beginPath(); ctx.moveTo(x, y + r * 1.15); ctx.bezierCurveTo(x + 30 * Math.sin(t * 3), (y + ay) / 2, ax - 20, (y + ay) / 2 + 40, ax, ay); ctx.lineWidth = 6; ctx.strokeStyle = P.tali; ctx.stroke();
  ctx.save(); ctx.translate(x, y); ellipse(ctx, 0, 0, r * .9, r * 1.08); fillStroke(ctx, P.balon, Math.max(4, r * .05)); ctx.beginPath(); ctx.moveTo(-r * .14, r * 1.2); ctx.lineTo(0, r * 1.06); ctx.lineTo(r * .14, r * 1.2); ctx.closePath(); fillStroke(ctx, P.balon, 4);
  ellipse(ctx, -r * .35, -r * .45, r * .16, r * .3, .5); ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill(); ctx.restore();
  if (o.face) propFace(ctx, x, y, r * 1.1, o.face, { t });
}
// PEMBERAT (bentuk kettlebell hijau jeruk, label ASAM). (x,y) = dasar tengah
function drawPemberat(ctx, x, y, s = 1, o = {}) {
  const P = AMP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 120, 14); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -150, 52, Math.PI, 0); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = P.jerukDk; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(-130, -120, -60, -150); ctx.lineTo(60, -150); ctx.quadraticCurveTo(130, -120, 100, 0); ctx.closePath(); fillStroke(ctx, P.berat, 8);
  text(ctx, o.label || 'ASAM', 0, -66, 46, '#fff', INK, 9);
  ctx.restore();
}

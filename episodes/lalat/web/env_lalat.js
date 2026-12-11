// ---------- Aset episode "Lalat hinggap sebentar, terus gosok-gosok tangan" (11-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet LLP terkunci, tata letak LL terkunci. Latar = rumahBG (env_jemur.js) siang.
const LLP = {
  body: '#3d4250', bodyLt: '#6c7385', bodyDk: '#23262f', stripe: '#9aa1b3', eye: '#c8322a', eyeDk: '#8e1d18', eyeHi: '#ffb3a8',
  wing: 'rgba(225,240,255,.55)', wingLn: 'rgba(60,80,110,.7)', leg: '#2a2d36', hair: '#1a1c22', pad: '#e9d48a',
  prob: '#5a4a52', probPad: '#c99aa6', tea: '#c8741e', teaHi: '#f2b25a', sugar: '#fff6d8',
  germ: '#7cc94a', germDk: '#3f8a2a', dirt: '#7a5a2e', dirtDk: '#4e3818',
  cloth: '#f4f1e8', clothCheck: 'rgba(214,72,72,.28)', table: '#c68a55', tableDk: '#8a5a34',
  tudung: '#e8b04a', tudungDk: '#b9772a', tudungRim: '#d8453c', tudungHi: '#ffe08a',
  cobek: '#6b6360', cobekDk: '#45403d', sambal: '#d8301e', sambalDk: '#9e1c10', seed: '#ffd23a',
  micro1: '#2b1d3a', micro2: '#4a2d55', glow: '#ffe45a', sense: '255,228,90',
};
JMP.sky = '#8fd3f7'; JMP.skyDk = '#4fb0ea'; JMP.cloud = '#ffffff';   // jendela siang (sama dengan Kunyit)
// Tata letak ruang tengah (terkunci). Tokoh s = 600, kaki y = JL.feet (1560). Meja: atas y = LL.top.
const LL = { top: 1300, tx0: 180, tx1: 900, budi: 790, rani: 300, ibu: -60, plate: [660, 1302], tea: [420, 1302], drop: [235, 1300], bin: [-260, 1560], sambal: [-120, 1302] };

// ===== MEJA MAKAN + taplak kotak-kotak. top = y permukaan, x0..x1 = tepi. Kaki sampai JL.feet. =====
function drawMejaL(ctx, x0 = LL.tx0, x1 = LL.tx1, top = LL.top) {
  const P = LLP, F = JL.feet;
  for (const lx of [x0 + 50, x1 - 50]) { rrect(ctx, lx - 18, top + 20, 36, F - top - 20, 8); fillStroke(ctx, P.tableDk, 7); }
  rrect(ctx, x0, top, x1 - x0, 40, 10); fillStroke(ctx, P.table, 7);
  // taplak menjuntai
  ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - 14, top - 6); ctx.lineTo(x1 + 14, top - 6); ctx.lineTo(x1 + 14, top + 96); ctx.quadraticCurveTo((x0 + x1) / 2, top + 116, x0 - 14, top + 96); ctx.closePath();
  ctx.fillStyle = P.cloth; ctx.fill(); ctx.clip(); ctx.fillStyle = P.clothCheck;
  for (let x = x0 - 14; x < x1 + 14; x += 60) ctx.fillRect(x, top - 10, 30, 140);
  for (let y = top + 14; y < top + 130; y += 60) ctx.fillRect(x0 - 20, y, x1 - x0 + 40, 30);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(x0 - 14, top - 6); ctx.lineTo(x1 + 14, top - 6); ctx.lineTo(x1 + 14, top + 96); ctx.quadraticCurveTo((x0 + x1) / 2, top + 116, x0 - 14, top + 96); ctx.closePath();
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
}

// ===== LALAT (tampak samping, menghadap kanan). (x,y) = titik kaki menapak (tengah badan di atasnya). s = 1 -> badan ±130 px.
// o: { t, rub 0..1 (kaki depan diangkat + digosok), prob 0..1 (belalai keluar), fly 0..1 (terbang), walk 0..1, flip,
//      rot, hair 0..1 (bulu kaki terlihat), dirt 0..1 (kotoran di ujung kaki), shed 0..1 (kotoran rontok), glowFeet 0..1, a (alpha), look }
function drawLalatB(ctx, x, y, s = 1, o = {}) {
  const P = LLP, t = o.t || 0, rub = clamp(o.rub || 0), prob = clamp(o.prob || 0), fly = clamp(o.fly || 0), walk = o.walk || 0;
  if (o.a != null && o.a <= 0) return;
  ctx.save(); if (o.a != null) ctx.globalAlpha *= clamp(o.a); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip || 1), s);
  ctx.translate(0, -44 + fly * 6); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const wp = t * 11, hair = o.hair == null ? .5 : o.hair;
  // ---- kaki: [pangkal x, kaki menapak x] untuk belakang, tengah, depan
  const LEGS = [[-12, -40], [0, 2], [12, 40]];
  const foot = (i, far) => {
    const [ax, fx] = LEGS[i], ph = wp + i * 2.1 + (far ? Math.PI : 0), lift = walk ? Math.max(0, Math.sin(ph)) * 10 * walk : 0, sl = walk ? Math.cos(ph) * 8 * walk : 0;
    let p = [fx + sl + (far ? 6 : 0), 44 - lift];
    if (fly > 0) p = [lerp(p[0], ax - 22 - i * 6 + (far ? 5 : 0), fly), lerp(p[1], 40 + Math.sin(t * 9 + i) * 3, fly)];
    if (i === 2 && rub > 0) { const w = t * 19 + (far ? Math.PI : 0); p = [lerp(p[0], 56 + Math.sin(w) * 9, rub), lerp(p[1], 4 + Math.cos(w) * 6 + (far ? 3 : 0), rub)]; }
    return p;
  };
  const leg = (i, far) => {
    const ax = LEGS[i][0], f = foot(i, far), a = [ax + (far ? 4 : 0), 8];
    const raised = i === 2 ? rub : 0, mx = (a[0] + f[0]) / 2, my = (a[1] + f[1]) / 2;
    const kn = [mx + (i === 0 ? -14 : i === 2 ? 8 : 0) + raised * 6, Math.min(a[1], f[1]) - 8 - raised * 18 + (1 - raised) * 4 + fly * 10];
    const col = far ? P.bodyDk : P.leg;
    ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(kn[0], kn[1] - 10, f[0], f[1]); ctx.lineWidth = far ? 6 : 7.5; ctx.strokeStyle = col; ctx.stroke();
    // bulu kaki
    if (hair > 0) { ctx.lineWidth = 1.8; ctx.strokeStyle = P.hair; ctx.globalAlpha *= hair;
      for (let k = 1; k < 7; k++) { const q = k / 7, bx = (1 - q) * (1 - q) * a[0] + 2 * (1 - q) * q * kn[0] + q * q * f[0], by = (1 - q) * (1 - q) * a[1] + 2 * (1 - q) * q * (kn[1] - 10) + q * q * f[1];
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 5, by - 7); ctx.moveTo(bx, by); ctx.lineTo(bx - 5, by - 6); ctx.stroke(); }
      ctx.globalAlpha /= hair; }
    // telapak (bantalan)
    ellipse(ctx, f[0] + 3, f[1], 6.5, 3.5); fillStroke(ctx, far ? '#a99a63' : P.pad, 1.8);
    if (o.glowFeet > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(f[0], f[1], 0, f[0], f[1], 22); g.addColorStop(0, `rgba(${P.sense},${.9 * o.glowFeet})`); g.addColorStop(1, `rgba(${P.sense},0)`); ctx.fillStyle = g; ctx.fillRect(f[0] - 24, f[1] - 24, 48, 48); ctx.restore(); }
    const d = clamp(o.dirt || 0) * (1 - clamp(o.shed || 0));
    if (d > 0) { const r = rng(i * 7 + (far ? 3 : 0)); for (let k = 0; k < 3; k++) { circle(ctx, f[0] + (r() - .5) * 12, f[1] - r() * 6, 2.6 * d + 1); ctx.fillStyle = k % 2 ? P.germ : P.dirt; ctx.fill(); } }
  };
  for (let i = 0; i < 3; i++) leg(i, true);
  // ---- sayap (belakang badan, di atas perut)
  const flap = fly > 0 ? Math.sin(t * 95) : 0;
  const wing = (dx, ang, a) => { ctx.save(); ctx.translate(0, -16); ctx.rotate(ang); ctx.globalAlpha *= a; ellipse(ctx, -46 + dx, -4, 50, 15, .08); ctx.fillStyle = P.wing; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = P.wingLn; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(-80 + dx, -8); ctx.moveTo(-20, 2); ctx.lineTo(-70 + dx, 6); ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); };
  if (fly > 0) { for (const k of [-1, 0, 1]) wing(0, -.25 - .9 * fly * (.5 + .5 * Math.sin(t * 95 + k * .5)), k ? .25 : .7); }
  else wing(0, -.08, 1);
  // ---- perut (belang)
  const abd = () => { ellipse(ctx, -36, -4, 34, 24, -.08); };
  abd(); ctx.fillStyle = P.body; ctx.fill();
  ctx.save(); abd(); ctx.clip(); ctx.fillStyle = P.stripe; for (const bx of [-58, -42, -26]) { ctx.fillRect(bx, -40, 7, 80); } ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-80, 6, 90, 30); ctx.restore();
  abd(); fillStroke(ctx, null, 4.5);
  // ---- dada
  const tho = () => { ellipse(ctx, 6, -12, 26, 24); };
  tho(); ctx.fillStyle = P.bodyLt; ctx.fill();
  ctx.save(); tho(); ctx.clip(); ctx.fillStyle = P.bodyDk; for (const by of [-30, -20]) ctx.fillRect(-24, by, 60, 5); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(-24, -2, 60, 30); ctx.restore();
  tho(); fillStroke(ctx, null, 4.5);
  // bulu badan
  ctx.lineWidth = 2; ctx.strokeStyle = P.hair; for (const [bx, by, a] of [[-6, -34, -.4], [6, -36, 0], [18, -32, .4], [-54, -26, -.6], [-40, -28, -.2], [-24, -28, .1]]) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.sin(a) * 9, by - 9); ctx.stroke(); }
  // ---- belalai
  if (prob > 0) {
    const L = 34 * prob, bx = 40, by = 2;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 4 * prob, by + L); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = P.prob; ctx.stroke();
    ellipse(ctx, bx + 4 * prob, by + L + 3, 9 + 3 * prob, 5); fillStroke(ctx, P.probPad, 3);
  }
  // ---- kepala + mata majemuk
  circle(ctx, 36, -14, 20); fillStroke(ctx, P.bodyLt, 4.5);
  const eyeP = () => ellipse(ctx, 40, -18, 15, 17, .2);
  eyeP(); ctx.fillStyle = P.eye; ctx.fill();
  ctx.save(); eyeP(); ctx.clip(); ctx.strokeStyle = P.eyeDk; ctx.lineWidth = 1.2; for (let k = -30; k < 0; k += 5) { ctx.beginPath(); ctx.moveTo(20, k); ctx.lineTo(60, k + 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, k + 22); ctx.lineTo(60, k + 8); ctx.stroke(); } ctx.restore();
  eyeP(); fillStroke(ctx, null, 4);
  const lk = o.look || [0, 0]; ellipse(ctx, 44 + lk[0] * 4, -24 + lk[1] * 4, 5, 4, -.4); ctx.fillStyle = P.eyeHi; ctx.fill();
  // antena
  line(ctx, 48, -28, 56, -34, 3.5); circle(ctx, 57, -35, 3); ctx.fillStyle = INK; ctx.fill();
  for (let i = 0; i < 3; i++) leg(i, false);
  ctx.restore();
}

// ===== TETESAN TEH MANIS di meja. (x,y) = tengah genangan. k 0..1 (muncul). =====
function drawTetesTeh(ctx, x, y, s = 1, k = 1) {
  if (k <= 0) return; const P = LLP; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s);
  ellipse(ctx, 0, 0, 34, 9); fillStroke(ctx, P.tea, 4); ellipse(ctx, -8, -2, 12, 3); ctx.fillStyle = P.teaHi; ctx.fill(); ctx.restore();
}
// tetes jatuh (bola) dari (x,y0) ke (x,y1). q 0..1
function tetesJatuh(ctx, x, y0, y1, q, r = 12) { if (q <= 0 || q >= 1) return; const y = lerp(y0, y1, q * q); ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.quadraticCurveTo(x + r * 1.1, y - r * .2, x, y + r); ctx.quadraticCurveTo(x - r * 1.1, y - r * .2, x, y - r * 1.8); ctx.closePath(); fillStroke(ctx, LLP.tea, 4); }

// ===== TUDUNG SAJI (anyaman, kubah). (x,y) = tengah bawah. o: { lift 0..1 (diangkat), drop 0..1 (turun) } =====
function drawTudung(ctx, x, y, s = 1, o = {}) {
  const P = LLP; ctx.save(); ctx.translate(x, y - (o.lift || 0) * 260 * s); ctx.scale(s, s);
  const dome = () => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.bezierCurveTo(-170, -150, 170, -150, 170, 0); ctx.closePath(); };
  dome(); ctx.fillStyle = P.tudung; ctx.fill();
  ctx.save(); dome(); ctx.clip(); ctx.strokeStyle = P.tudungDk; ctx.lineWidth = 4;
  for (let k = -9; k <= 9; k++) { ctx.beginPath(); ctx.moveTo(k * 22, 0); ctx.quadraticCurveTo(k * 12, -80, 0, -120); ctx.stroke(); }
  for (let r = 1; r <= 4; r++) { ctx.beginPath(); ctx.ellipse(0, 0, 170 - r * 30, 112 - r * 24, 0, Math.PI, 0); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ellipse(ctx, -60, -70, 50, 18, -.5); ctx.fill(); ctx.restore();
  dome(); fillStroke(ctx, null, 7);
  rrect(ctx, -176, -12, 352, 18, 8); fillStroke(ctx, P.tudungRim, 6);
  circle(ctx, 0, -118, 16); fillStroke(ctx, P.tudungRim, 6);
  ctx.restore();
}

// ===== COBEK SAMBAL. (x,y) = tengah bawah. o: { dip 0..1 (bekas colekan) } =====
function drawCobek(ctx, x, y, s = 1, o = {}) {
  const P = LLP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 110, 14); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-110, -40); ctx.quadraticCurveTo(-100, 0, -60, 2); ctx.lineTo(60, 2); ctx.quadraticCurveTo(100, 0, 110, -40); ctx.closePath(); fillStroke(ctx, P.cobek, 6);
  ellipse(ctx, 0, -40, 110, 24); fillStroke(ctx, P.cobekDk, 6); ellipse(ctx, 0, -38, 88, 16); fillStroke(ctx, P.sambal, 4);
  const r = rng(4); ctx.fillStyle = P.seed; for (let i = 0; i < 12; i++) { circle(ctx, (r() - .5) * 140, -38 + (r() - .5) * 18, 2.5); ctx.fill(); }
  if (o.dip > 0) { ellipse(ctx, 30, -38, 16 * o.dip, 6 * o.dip); ctx.fillStyle = P.sambalDk; ctx.fill(); }
  ctx.restore();
}

// ===== KUMAN kartun (bulat berduri + wajah kecil). =====
function drawKuman(ctx, x, y, r, t = 0, o = {}) {
  const P = LLP, col = o.col || P.germ, dk = o.dk || P.germDk; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + x) * .2);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(ctx, Math.cos(a) * r * .8, Math.sin(a) * r * .8, Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35, Math.max(2, r * .16), dk); circle(ctx, Math.cos(a) * r * 1.4, Math.sin(a) * r * 1.4, r * .14); ctx.fillStyle = dk; ctx.fill(); }
  ctx.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, rr = r * (1 + .08 * Math.sin(a * 5 + t * 4)); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(rr, 0); } ctx.closePath(); fillStroke(ctx, col, Math.max(2, r * .12));
  if (r > 14) { for (const sd of [-1, 1]) { circle(ctx, sd * r * .3, -r * .15, r * .16); ctx.fillStyle = '#fff'; ctx.fill(); circle(ctx, sd * r * .3, -r * .12, r * .08); ctx.fillStyle = INK; ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, r * .2, r * .25, .2, Math.PI - .2); ctx.lineWidth = Math.max(2, r * .08); ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}

// ===== DUNIA MIKRO: latar ungu gelap berbintik. =====
function mikroLalatBG(ctx, t) {
  const P = LLP; ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 900, 100, 540, 960, 1300); g.addColorStop(0, P.micro2); g.addColorStop(1, P.micro1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rng(31); ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 70; i++) { const x = r() * W, y = (r() * H + t * 20 * (r() + .3)) % H; circle(ctx, x, y, 2 + r() * 5); ctx.fill(); }
}
// ===== KAKI LALAT RAKSASA (dunia mikro). Ruas kaki dari (x0,y0) ke ujung (x1,y1), lebar w.
// o: { t, sense 0..1 (bulu perasa menyala + sinyal naik), dirt 0..1 (kuman/kotoran menempel di bulu), gone(i) -> true bila kuman bulu i sudah rontok (digambar shot di dunia) }
function drawKakiMikro(ctx, x0, y0, x1, y1, w = 110, o = {}) {
  const P = LLP, t = o.t || 0, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a); ctx.lineCap = 'round';
  // ruas-ruas
  const seg = 5; for (let i = 0; i < seg; i++) { const sx = i * L / seg, ww = w * (1 - i * .09);
    rrect(ctx, sx, -ww / 2, L / seg + 8, ww, ww * .45); fillStroke(ctx, i % 2 ? P.body : P.bodyLt, 7); }
  // bulu: dua sisi
  const r = rng(12), hairs = [];
  for (let i = 0; i < 26; i++) { const q = .04 + i / 26 * .92, side = i % 2 ? 1 : -1, ww = w * (1 - q * .45) / 2; hairs.push({ x: q * L, y: side * ww, side, len: w * (.62 + r() * .35), ang: side * (.9 + r() * .4) - .5, ph: r() * TAU }); }
  hairs.forEach((h, i) => {
    const ex = h.x + Math.cos(h.ang) * h.len, ey = h.y + Math.sin(h.ang) * h.len;
    line(ctx, h.x, h.y, ex, ey, w * .085); line(ctx, h.x, h.y, ex, ey, w * .04, P.bodyLt);
    const sn = clamp(o.sense || 0);
    if (sn > 0 && i % 3 === 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(ex, ey, 0, ex, ey, 30); g.addColorStop(0, `rgba(${P.sense},${sn})`); g.addColorStop(1, `rgba(${P.sense},0)`); ctx.fillStyle = g; ctx.fillRect(ex - 32, ey - 32, 64, 64); ctx.restore(); circle(ctx, ex, ey, w * .06); fillStroke(ctx, P.glow, 4); }
    const d = clamp(o.dirt || 0);
    if (d > 0 && i % 2 === 0 && !(o.gone && o.gone(i))) drawKuman(ctx, ex, ey, w * .14 * d, t + i, i % 4 === 0 ? { col: P.dirt, dk: P.dirtDk } : {});
  });
  // sinyal naik ke badan
  if (o.sense > 0) { for (let k = 0; k < 4; k++) { const q = ((t * .9 + k / 4) % 1), px = L * (1 - q); circle(ctx, px, 0, 14); fillStroke(ctx, P.glow, 4); } }
  // bantalan ujung (pulvili) + cakar
  ellipse(ctx, L + 20, 18, 44, 22, .3); fillStroke(ctx, P.pad, 6);
  line(ctx, L + 6, -18, L + 60, -40, 9); line(ctx, L + 50, -38, L + 66, -18, 8);
  ctx.restore();
}
// posisi dunia ujung-ujung bulu kaki mikro (untuk kuman yang rontok, dihitung ulang dengan rng yang sama)
function hairEnds(x0, y0, x1, y1, w = 110) {
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), r = rng(12), out = [], c = Math.cos(a), s = Math.sin(a);
  for (let i = 0; i < 26; i++) { const q = .04 + i / 26 * .92, side = i % 2 ? 1 : -1, ww = w * (1 - q * .45) / 2, len = w * (.62 + r() * .35), ang = side * (.9 + r() * .4) - .5; r();
    const lx = q * L + Math.cos(ang) * len, ly = side * ww + Math.sin(ang) * len; out.push([x0 + lx * c - ly * s, y0 + lx * s + ly * c]); }
  return out;
}
// ===== JALUR TERBANG putus-putus. pts = [[x,y],...], k 0..1 panjang tergambar =====
function jalurTerbang(ctx, pts, k, col = '#ffd23a') {
  if (k <= 0) return; ctx.save(); ctx.setLineDash([18, 16]); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.lineCap = 'round';
  const n = 60; ctx.beginPath();
  for (let i = 0; i <= n * k; i++) { const q = i / n, p = bez(pts, q); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
  ctx.stroke(); ctx.restore();
}
function bez(pts, q) { let p = pts.map(v => v.slice()); while (p.length > 1) { const n = []; for (let i = 0; i < p.length - 1; i++) n.push([lerp(p[i][0], p[i + 1][0], q), lerp(p[i][1], p[i + 1][1], q)]); p = n; } return p[0]; }
// ===== SENDOK MAKAN. (x,y) = ujung gagang (dipegang), rot = arah ke cekungan. o: { rice 0..1 (ada nasi di cekungan) } =====
function drawSendokL(ctx, x, y, rot = 0, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 0, 0, 92, 0, 14); line(ctx, 0, 0, 92, 0, 7, '#c9ccd6');
  ellipse(ctx, 116, 0, 30, 18); fillStroke(ctx, '#dfe3ea', 5);
  if (o.rice > 0) { ellipse(ctx, 116, -6, 24 * o.rice, 13 * o.rice); fillStroke(ctx, NGP.fried, 3); }
  ctx.restore();
}
// ===== tanda centang / silang (ikon). k 0..1 muncul =====
function ikonCek(ctx, x, y, r, k, ok = true) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  circle(ctx, 0, 0, r); fillStroke(ctx, ok ? '#3fbf5a' : '#e8453c', 8);
  if (ok) { ctx.beginPath(); ctx.moveTo(-r * .45, 0); ctx.lineTo(-r * .1, r * .35); ctx.lineTo(r * .5, -r * .35); ctx.lineWidth = r * .22; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
  else { line(ctx, -r * .38, -r * .38, r * .38, r * .38, r * .22, '#fff'); line(ctx, r * .38, -r * .38, -r * .38, r * .38, r * .22, '#fff'); }
  ctx.restore();
}

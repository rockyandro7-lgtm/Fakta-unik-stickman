// ---------- Aset episode "Roti tawar di kulkas malah cepat keras" (3-12-2026) ----------
// Aturan v6: SATU fungsi per benda, palet RTP terkunci, tata letak RTL terkunci.
// Roti empuk -> keras -> basah/lepek -> dipanaskan empuk lagi = SATU fungsi drawRoti (opsi hard, wet, droop, toast, press), supaya roti yang sama nyambung antar shot.
const RTP = {
  crust: '#c98236', crustDk: '#8f5220', crustHi: '#eaa95e', crumb: '#fff4d8', crumbSh: '#f0dcae', crumbHard: '#e2cfa5', crumbHardSh: '#c8b183',
  toast: '#f0b358', toastDk: '#c27a2c', wet: 'rgba(110,175,235,.5)', wetHi: 'rgba(200,235,255,.85)', drop: '#8fd3ff', dropDk: '#3d9be0',
  bag: 'rgba(228,242,255,.38)', bagEdge: 'rgba(110,140,185,.95)', label: '#e8453c', labelDk: '#b52f28', clip: '#2fa3e6',
  pan: '#2c303c', panIn: '#3d4355', panHi: '#5d6680', handle: '#1d1f27',
  spray: 'rgba(120,205,250,.85)', sprayDk: '#2b8fc4', head: '#f4f4f2', trig: '#ff7a3c',
  lap: '#ff9ac2', lapDk: '#d86a98', lapStripe: '#fff6fb', lapWet: 'rgba(60,100,190,.32)',
  plate: '#f7f9fc', plateRim: '#7fb6e6', choco: '#6b3a1e', chocoHi: '#9a5a30',
  // dunia mikro (di dalam remah roti)
  mikro: '#fbe7bd', mikroDk: '#f0cf93', pore: '#e8c184', poreDk: '#bf9352', pati: '#ffffff', patiSh: '#e3d6bb', patiCold: '#d6ecff',
  lock: '#ffcf3a', lockDk: '#c9921a',
  // luar rumah (warung tutup)
  sky1: '#ffd9a8', sky2: '#a9dcff', road: '#5c6070', walk: '#d8cfc0', facade: '#ffd27a', facadeDk: '#e2a94e', shutter: '#a3abbb', shutterDk: '#737c90', sign: '#2f9b5a',
  // ponsel grup kerja kelompok
  phone: '#2b2f3a', chatBg: '#efe6db', chatHead: '#1f8f7a', bubble: '#ffffff', bubbleMe: '#d9fdd3',
  // termometer kecepatan
  panel: '#fffaf0', cold: '#5fb8ff', fast: '#ff4a3a', slow: '#5fcf6e',
};
// Tata letak dapur (terkunci). Tokoh di belakang meja (y = 1500, s 600), meja 1330. Kulkas di kiri Budi, piring roti di kanan Budi, kompor + teflon (gagang ke kiri) di depan Ibu, bungkus roti di ujung kanan meja.
const RTL = { top: 1330, back: 1500, fridge: 30, fridgeY: 1160, budi: 340, rani: -330, ibu: 1220, ibuIn: 1800,
  plate: [600, 1330], plateS: .8, bag: [1250, 1330], spray: [-200, 1330], stove: [940, 1330], pan: [940, 1125], panS: .9 };

// ===== ROTI TAWAR (selembar). (x,y) = pusat irisan, ukuran dasar 200 x 240 px pada s = 1.
// o: { rot, t, hard 0..1 (remah kusam + retak), wet 0..1 (pinggir basah mengkilap + menetes), core 0..1 (inti keras ditandai),
//      droop 0..1 (bagian atas melorot/lepek), droopDir, toast 0..1 (dipanaskan: keemasan), press 0..1 (lekuk ditekan jari), pressAt [x,y],
//      bite (jumlah gigitan 0..2), face, frost 0..1, steam 0..1, sy (skala tegak, untuk tampak datar di teflon), glow 0..1, alpha }
function rotiPath(ctx) {
  ctx.beginPath(); ctx.moveTo(-90, 100); ctx.lineTo(-92, -38);
  ctx.bezierCurveTo(-132, -44, -130, -120, -72, -124); ctx.bezierCurveTo(-40, -152, 40, -152, 72, -124);
  ctx.bezierCurveTo(130, -120, 132, -44, 92, -38); ctx.lineTo(90, 100);
  ctx.quadraticCurveTo(90, 114, 76, 114); ctx.lineTo(-76, 114); ctx.quadraticCurveTo(-90, 114, -90, 100); ctx.closePath();
}
function rotiInner(ctx, k = .86) { ctx.save(); ctx.translate(0, -6); ctx.scale(k, k * 1.01); ctx.translate(0, 6); rotiPath(ctx); ctx.restore(); }
const ROTI_PORES = (() => { const r = rng(31), o = []; for (let i = 0; i < 22; i++) o.push([(r() - .5) * 140, -95 + r() * 185, 5 + r() * 9, 3 + r() * 5, r() * 3]); return o; })();
function drawRoti(ctx, x, y, s = 1, o = {}) {
  const t = o.t || 0, hard = clamp(o.hard || 0), wet = clamp(o.wet || 0), toast = clamp(o.toast || 0), press = clamp(o.press || 0), droop = clamp(o.droop || 0);
  ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s * (o.sy || 1));
  if (o.bite) { ctx.beginPath(); ctx.rect(-400, -400, 800, 800); const bx = [[86, -112, 44], [40, -146, 40]]; for (let i = 0; i < Math.min(2, o.bite); i++) { ctx.moveTo(bx[i][0] + bx[i][2], bx[i][1]); ctx.arc(bx[i][0], bx[i][1], bx[i][2], 0, TAU); } ctx.clip('evenodd'); }
  const crumbCol = mixC(mixC(RTP.crumb, RTP.crumbHard, hard), '#ffe7b0', toast * .7);
  const draw = () => {
    rotiPath(ctx); fillStroke(ctx, mixC(mixC(RTP.crust, RTP.crustDk, hard * .35), RTP.toastDk, toast * .4), 7);
    ctx.save(); rotiPath(ctx); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-140, -150, 280, 16); ctx.restore();
    rotiInner(ctx); ctx.fillStyle = crumbCol; ctx.fill();
    ctx.save(); rotiInner(ctx); ctx.clip();
    if (toast > 0) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 140); g.addColorStop(0, `rgba(255,255,255,${.25 * toast})`); g.addColorStop(1, `rgba(236,160,70,${.5 * toast})`); ctx.fillStyle = g; ctx.fillRect(-140, -160, 280, 300); }
    ctx.fillStyle = mixC(mixC(RTP.crumbSh, RTP.crumbHardSh, hard), '#efc27a', toast * .5);
    ROTI_PORES.forEach(([px, py, rx, ry, a]) => { ellipse(ctx, px, py, rx, ry, a); ctx.fill(); });
    ctx.fillStyle = 'rgba(60,30,10,.08)'; ctx.fillRect(40, -160, 120, 300);
    if (wet > 0) {
      ctx.save(); ctx.globalAlpha = wet; ctx.lineWidth = 34; ctx.strokeStyle = RTP.wet; rotiInner(ctx); ctx.stroke();
      ctx.fillStyle = RTP.wetHi; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .4; ellipse(ctx, Math.cos(a) * 66, Math.sin(a) * 86 - 6, 9, 5, a); ctx.fill(); } ctx.restore();
    }
    ctx.restore();
    if (o.core > 0) { ctx.save(); ctx.globalAlpha *= clamp(o.core); rotiInner(ctx, .5); ctx.fillStyle = RTP.crumbHard; ctx.fill(); ctx.setLineDash([12, 9]); ctx.lineWidth = 6; ctx.strokeStyle = '#b5532c'; ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(-26, -30); ctx.lineTo(-6, -8); ctx.lineTo(-18, 10); ctx.lineTo(6, 30); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
    if (hard > .05) { ctx.save(); ctx.globalAlpha *= hard; ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(70,45,25,.8)'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(-46, -44); ctx.lineTo(-52, -22); ctx.lineTo(-30, -8); ctx.moveTo(58, 40); ctx.lineTo(40, 56); ctx.lineTo(48, 76); ctx.moveTo(30, -96); ctx.lineTo(20, -76); ctx.lineTo(32, -60); ctx.stroke(); ctx.restore(); }
    if (press > 0) { const [qx, qy] = o.pressAt || [0, 20]; ctx.save(); rotiInner(ctx); ctx.clip(); ellipse(ctx, qx, qy, 46 * press, 30 * press); ctx.fillStyle = `rgba(150,100,40,${.28 * press})`; ctx.fill();
      ellipse(ctx, qx, qy, 70 * press, 48 * press); ctx.lineWidth = 4; ctx.strokeStyle = `rgba(150,100,40,${.35 * press})`; ctx.stroke(); ctx.restore(); }
    rotiInner(ctx); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(140,80,30,.45)'; ctx.stroke();
    rotiPath(ctx); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  };
  if (droop > 0) {
    // lepek: bagian bawah melengkung lemas (irisan dipotong pita tipis, tiap pita berputar sedikit lebih jauh)
    const hy = -40, dy = 4, dir = o.droopDir || 1; let px = 0, py = hy;
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -400, 600, 400 + hy + .5); ctx.clip(); draw(); ctx.restore();
    for (let yb = hy; yb < 120; yb += dy) {
      const u = (yb + dy / 2 - hy) / (120 - hy), a = droop * 1.35 * u * u * dir;
      ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.translate(0, -yb); ctx.beginPath(); ctx.rect(-300, yb - .6, 600, dy + 7); ctx.clip(); draw(); ctx.restore();
      px += -Math.sin(a) * dy; py += Math.cos(a) * dy;
    }
  } else draw();
  if (wet > 0 && (o.drip == null || o.drip)) { ctx.save(); ctx.globalAlpha *= wet; for (let i = 0; i < 3; i++) { const p = ((t * 1.4 + i * .37) % 1), dx = -50 + i * 50; ctx.save(); ctx.translate(dx, 116 + p * 90); ctx.scale(.9, .9); ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(10, 0, 0, 10); ctx.quadraticCurveTo(-10, 0, 0, -14); fillStroke(ctx, RTP.drop, 3); ctx.restore(); } ctx.restore(); }
  if (o.frost > 0) { ctx.save(); ctx.globalAlpha *= clamp(o.frost); rotiPath(ctx); ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(200,235,255,.55)'; ctx.stroke();
    [[-70, -100], [76, -96], [-60, 80], [64, 70], [0, -136]].forEach(([fx, fy], i) => { ctx.save(); ctx.translate(fx, fy); ctx.rotate(i); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k < 3; k++) { ctx.moveTo(-11, 0); ctx.lineTo(11, 0); ctx.rotate(Math.PI / 3); } ctx.stroke(); ctx.restore(); }); ctx.restore(); }
  if (o.glow > 0) { ctx.save(); ctx.globalAlpha *= clamp(o.glow); ctx.globalCompositeOperation = 'lighter'; rotiInner(ctx); ctx.fillStyle = 'rgba(255,220,150,.35)'; ctx.fill(); ctx.restore(); }
  ctx.restore();
  if (o.steam > 0) for (let i = 0; i < 3; i++) { const p = (t * .7 + i * .33) % 1; puff(ctx, x + (i - 1) * 50 * s + Math.sin(t * 3 + i) * 10 * s, y - (150 + p * 160) * s, (18 + p * 26) * s, t, '#ffffff', i + 5, (1 - p) * .85 * clamp(o.steam)); }
  if (o.face) propFace(ctx, x + Math.sin(o.rot || 0) * 10 * s, y + 4 * s, 110 * s, o.face, { t, rot: o.rot || 0 });
}

// ===== ROTI ISI (dua lembar + selai cokelat meses). (x,y) = pusat. o: { rot, bite 0..2, t }
function drawRotiIsi(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  drawRoti(ctx, -10 * s, -12 * s, s, { bite: o.bite, toast: .5 });
  ctx.save(); ctx.scale(s, s); ctx.beginPath(); ctx.rect(-400, -400, 800, 800); if (o.bite) { ctx.moveTo(130, -112); ctx.arc(86, -112, 44, 0, TAU); } ctx.clip('evenodd');
  rrect(ctx, -104, -60, 208, 26, 12); fillStroke(ctx, RTP.choco, 5); const r = rng(8); for (let i = 0; i < 12; i++) { rrect(ctx, -96 + r() * 186, -58 + r() * 18, 12, 5, 2); ctx.fillStyle = ['#ff5a7a', '#ffd23a', '#5fd0ff', '#7ee06a'][i % 4]; ctx.fill(); } ctx.restore();
  drawRoti(ctx, 0, 0, s, { bite: o.bite, toast: .5 });
  ctx.restore();
}

// ===== BUNGKUS ROTI TAWAR (tampak samping, roti utuh rebah dalam plastik). (x,y) = tengah dasar.
// o: { n jumlah lembar tersisa (panjang roti mengikuti, default 12), frost 0..1, face, t, rot, label }
function drawBungkusRoti(ctx, x, y, s = 1, o = {}) {
  const n = o.n == null ? 12 : o.n, L = 160 + 26 * n, H = 190, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ellipse(ctx, 0, 4, L * .62, 14); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const loaf = () => { ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(-L / 2, -H * .62); ctx.quadraticCurveTo(-L / 2, -H, -L / 2 + 70, -H); ctx.lineTo(L / 2 - 70, -H); ctx.quadraticCurveTo(L / 2, -H, L / 2, -H * .62); ctx.lineTo(L / 2, 0); ctx.closePath(); };
  loaf(); fillStroke(ctx, RTP.crust, 7);
  ctx.save(); loaf(); ctx.clip(); ctx.fillStyle = RTP.crustHi; ctx.fillRect(-L / 2, -H, L, 26); ctx.fillStyle = 'rgba(80,30,0,.15)'; ctx.fillRect(-L / 2, -40, L, 40);
  for (let i = 1; i < n; i++) line(ctx, -L / 2 + i * L / n, -H, -L / 2 + i * L / n, 0, 3, 'rgba(100,50,15,.45)'); ctx.restore();
  loaf(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  // plastik + kerut + ikatan
  const bag = () => { ctx.beginPath(); ctx.moveTo(-L / 2 - 16, 4); ctx.lineTo(-L / 2 - 18, -H * .66); ctx.quadraticCurveTo(-L / 2 - 16, -H - 18, -L / 2 + 66, -H - 16); ctx.lineTo(L / 2 - 40, -H - 14); ctx.quadraticCurveTo(L / 2 + 30, -H - 10, L / 2 + 40, -H * .55); ctx.lineTo(L / 2 + 34, 4); ctx.closePath(); };
  bag(); ctx.fillStyle = RTP.bag; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = RTP.bagEdge; ctx.stroke();
  ctx.save(); bag(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { const xx = -L / 2 + 30 + i * L / 4; ctx.beginPath(); ctx.moveTo(xx, -H - 10); ctx.quadraticCurveTo(xx + 18, -H * .5, xx - 6, -10); ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(L / 2 + 36, -H * .5); ctx.lineTo(L / 2 + 86, -H * .72); ctx.lineTo(L / 2 + 92, -H * .3); ctx.closePath(); ctx.fillStyle = RTP.bag; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = RTP.bagEdge; ctx.stroke();
  rrect(ctx, L / 2 + 28, -H * .64, 22, 66, 6); fillStroke(ctx, RTP.clip, 5);
  // label
  if (o.label !== false) { const lw = Math.min(224, L * .56), lk = lw / 224, lx = o.face ? L * .2 : 0; ctx.save(); ctx.translate(lx, -H * .78); ctx.scale(lk, lk);
    rrect(ctx, -112, 0, 224, 92, 18); fillStroke(ctx, '#fffaf0', 5); text(ctx, 'ROTI', 0, 30, 34, RTP.label, null, 0); text(ctx, 'TAWAR', 0, 66, 30, RTP.crustDk, null, 0); ctx.restore(); }
  if (o.frost > 0) { ctx.save(); ctx.globalAlpha = clamp(o.frost); bag(); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(210,240,255,.7)'; ctx.stroke();
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-L / 2 + 30 + i * (L - 40) / 4, -H - 8 + (i % 2) * 20); ctx.rotate(i); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k < 3; k++) { ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.rotate(Math.PI / 3); } ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
  if (o.face) propFace(ctx, x - (L * .27) * s, y - H * .45 * s, Math.min(100, L * .34) * s, o.face, { t });
}

// ===== PIRING ROTI. (x,y) = tengah dasar. o: { n lembar bertumpuk (rebah), hard 0..1, crumbs 0..1 (remah bekas makan) }
function drawPiringRoti(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 180, 22); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ellipse(ctx, 0, -14, 170, 34); fillStroke(ctx, RTP.plate, 7); ellipse(ctx, 0, -16, 118, 20); ctx.lineWidth = 4; ctx.strokeStyle = RTP.plateRim; ctx.stroke();
  const n = o.n || 0; for (let i = 0; i < n; i++) { const yy = -30 - i * 22; rrect(ctx, -104 + (i % 2) * 6, yy - 18, 208, 24, 10); fillStroke(ctx, mixC(RTP.crust, RTP.crustDk, (o.hard || 0) * .3), 5); rrect(ctx, -94 + (i % 2) * 6, yy - 14, 188, 10, 5); ctx.fillStyle = mixC(RTP.crumb, RTP.crumbHard, o.hard || 0); ctx.fill(); }
  if (o.crumbs > 0) { ctx.save(); ctx.globalAlpha = clamp(o.crumbs); const r = rng(14); for (let i = 0; i < 16; i++) { ellipse(ctx, -110 + r() * 220, -22 + r() * 14, 5 + r() * 6, 3 + r() * 3, r() * 3); fillStroke(ctx, i % 3 ? RTP.crustHi : RTP.choco, 2.5); } ctx.restore(); }
  ctx.restore();
}

// ===== BOTOL SEMPROT AIR. (x,y) = tengah dasar. o: { rot, press 0..1 (pelatuk ditarik), dir 1 = moncong ke kanan, label, x }
function drawBotolSemprot(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.dir || 1), s);
  ellipse(ctx, 0, 4, 66, 10); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill();
  const b = () => rrect(ctx, -54, -190, 108, 190, [26, 26, 20, 20]); b(); ctx.fillStyle = RTP.spray; ctx.fill();
  ctx.save(); b(); ctx.clip(); ctx.fillStyle = 'rgba(40,140,220,.45)'; ctx.fillRect(-60, -120, 120, 130); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-40, -180, 14, 160); ctx.restore(); b(); fillStroke(ctx, null, 6);
  if (o.label !== false) { rrect(ctx, -40, -110, 80, 46, 10); fillStroke(ctx, '#fff', 4); text(ctx, o.label || 'AIR', 0, -87, 28, RTP.sprayDk, null, 0); }
  rrect(ctx, -26, -222, 52, 36, 8); fillStroke(ctx, RTP.head, 5);
  ctx.beginPath(); ctx.moveTo(-30, -222); ctx.lineTo(-30, -262); ctx.quadraticCurveTo(-28, -280, -6, -280); ctx.lineTo(70, -276); ctx.lineTo(74, -250); ctx.lineTo(20, -246); ctx.lineTo(18, -222); ctx.closePath(); fillStroke(ctx, RTP.head, 5);
  rrect(ctx, 66, -272, 22, 20, 5); fillStroke(ctx, '#d9dbe2', 4);
  const pr = clamp(o.press || 0); ctx.save(); ctx.translate(24, -246); ctx.rotate(-pr * .35); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(26, 18, 12, 58); ctx.lineTo(0, 54); ctx.quadraticCurveTo(8, 22, -6, 6); ctx.closePath(); fillStroke(ctx, RTP.trig, 5); ctx.restore();
  ctx.restore();
}
// mulut semprotan (koordinat dunia) untuk botol di (x,y) skala s, dir
const semprotMulut = (x, y, s = 1, dir = 1) => [x + 90 * s * dir, y - 262 * s];
// kabut semprotan: kerucut titik air dari (x,y) ke arah ang. k 0..1 = kekuatan, t waktu
function kabutSemprot(ctx, x, y, ang, k, t, seed = 3, len = 260) {
  if (k <= 0) return; const r = rng(seed); ctx.save(); ctx.globalAlpha = clamp(k);
  for (let i = 0; i < 26; i++) { const ph = r(), sp = (r() - .5) * .55, p = (t * 2.2 + ph) % 1, d = p * len * (.6 + .4 * r()), rr = 4 + r() * 6 + p * 5;
    const px = x + Math.cos(ang + sp) * d, py = y + Math.sin(ang + sp) * d + p * p * 40; circle(ctx, px, py, rr); ctx.fillStyle = `rgba(150,215,255,${.85 * (1 - p * .6)})`; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(40,120,190,.6)'; ctx.stroke(); }
  ctx.restore();
}

// ===== LAP BASAH. (x,y) = tengah dasar. o: { wrap 0..1 (0 = terbentang, 1 = membungkus roti jadi buntelan), t, drip 0..1 }
function drawLapBasah(ctx, x, y, s = 1, o = {}) {
  const w = clamp(o.wrap || 0), t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const stripes = (clipF) => { ctx.save(); clipF(); ctx.clip(); ctx.fillStyle = RTP.lapStripe; for (let i = -4; i < 6; i++) ctx.fillRect(-300, -260 + i * 44, 600, 12); ctx.fillStyle = RTP.lapWet; ctx.fillRect(-300, -300, 600, 400); ctx.restore(); };
  if (w < 1) { ctx.save(); ctx.globalAlpha *= 1 - w; const f = () => { ctx.beginPath(); ctx.moveTo(-170, -2); ctx.quadraticCurveTo(-180, -30, -150, -46); ctx.quadraticCurveTo(0, -60, 160, -44); ctx.quadraticCurveTo(186, -24, 170, -2); ctx.quadraticCurveTo(0, 10, -170, -2); ctx.closePath(); };
    f(); ctx.fillStyle = RTP.lap; ctx.fill(); stripes(f); f(); fillStroke(ctx, null, 6); ctx.restore(); }
  if (w > 0) { ctx.save(); ctx.globalAlpha *= w; const b = () => { ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-150, -110, -90, -190); ctx.quadraticCurveTo(-30, -236, 10, -206); ctx.quadraticCurveTo(70, -240, 110, -186); ctx.quadraticCurveTo(160, -100, 124, 0); ctx.closePath(); };
    b(); ctx.fillStyle = RTP.lap; ctx.fill(); stripes(b); b(); fillStroke(ctx, null, 6);
    ctx.beginPath(); ctx.moveTo(-40, -150); ctx.quadraticCurveTo(0, -120, 50, -160); ctx.moveTo(-90, -70); ctx.quadraticCurveTo(-20, -50, 60, -90); ctx.lineWidth = 5; ctx.strokeStyle = RTP.lapDk; ctx.stroke();
    ellipse(ctx, -2, -214, 30, 22); fillStroke(ctx, RTP.lap, 5); ctx.restore(); }
  const dr = o.drip == null ? 1 : o.drip; if (dr > 0) for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i * .33) % 1; ctx.save(); ctx.globalAlpha *= dr * (1 - p); ctx.translate(-60 + i * 60, 8 + p * 60); ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(9, 0, 0, 9); ctx.quadraticCurveTo(-9, 0, 0, -12); fillStroke(ctx, RTP.drop, 3); ctx.restore(); }
  ctx.restore();
}

// ===== TEFLON (wajan datar) tampak 3/4. (x,y) = pusat bibir. inside(ctx) digambar di dasar teflon (sebelum bibir depan). o: { t, heat 0..1, dir (-1 = gagang ke kiri) }
function drawTeflon(ctx, x, y, s = 1, o = {}, inside) {
  const t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir || 1), s);
  rrect(ctx, 190, -14, 150, 34, 16); fillStroke(ctx, RTP.handle, 6); rrect(ctx, 300, -8, 26, 22, 8); ctx.fillStyle = '#4a4e5c'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-212, 0); ctx.lineTo(-196, 46); ctx.ellipse(0, 46, 196, 58, 0, Math.PI, 0, true); ctx.lineTo(212, 0); ctx.closePath(); fillStroke(ctx, RTP.pan, 7);
  ellipse(ctx, 0, 0, 212, 72); fillStroke(ctx, RTP.panHi, 7); ellipse(ctx, 0, 6, 192, 60); ctx.fillStyle = RTP.panIn; ctx.fill();
  ctx.save(); ellipse(ctx, 0, 6, 192, 60); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.08)'; ellipse(ctx, -60, -10, 90, 22, -.1); ctx.fill();
  const h = clamp(o.heat || 0); if (h > 0) { ctx.fillStyle = `rgba(255,110,40,${.18 * h})`; ctx.fillRect(-200, -60, 400, 140); }
  if (inside) inside(ctx); ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, 0, 212, 72, 0, 0, Math.PI); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  const h2 = clamp(o.heat || 0); if (h2 > 0) { ctx.save(); ctx.globalAlpha = h2 * .7; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { const xx = -120 + i * 80, p = (t * .8 + i * .27) % 1; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const yy = -40 - k * 14 - p * 40; const px = xx + Math.sin(k * .9 + t * 5 + i) * 10; k ? ctx.lineTo(px, yy) : ctx.moveTo(px, yy); } ctx.globalAlpha = h2 * .7 * (1 - p); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}

// ===== LUAR RUMAH: warung tutup (pagi). Satu skala (depth 1). o: { t }
function warungTutupBG(ctx, t, cam) {
  applyCam(ctx, cam, 1); const P = RTP;
  const g = ctx.createLinearGradient(0, -400, 0, 1300); g.addColorStop(0, P.sky2); g.addColorStop(1, P.sky1); ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5000, 3600);
  circle(ctx, 880, 380, 90); ctx.fillStyle = '#fff3c4'; ctx.fill(); drawCloud(ctx, 220 + Math.sin(t * .2) * 20, 300, 80, 4);
  ctx.fillStyle = P.walk; ctx.fillRect(-2000, 1500, 5000, 120); line(ctx, -2000, 1500, 3000, 1500, 7);
  ctx.fillStyle = P.road; ctx.fillRect(-2000, 1620, 5000, 2000); line(ctx, -2000, 1620, 3000, 1620, 7);
  for (let x = -1800; x < 3000; x += 260) { rrect(ctx, x, 1760, 140, 22, 8); ctx.fillStyle = '#f4f1e8'; ctx.fill(); }
  // bangunan warung
  rrect(ctx, 100, 560, 880, 940, 10); fillStroke(ctx, P.facade, 8); ctx.fillStyle = 'rgba(160,90,20,.12)'; ctx.fillRect(110, 570, 120, 920);
  rrect(ctx, 60, 520, 960, 70, 16); fillStroke(ctx, P.facadeDk, 7);
  rrect(ctx, 210, 610, 660, 140, 22); fillStroke(ctx, P.sign, 7); text(ctx, 'WARUNG', 540, 682, 96, '#fff', INK, 0);
  // rolling door
  const sx0 = 170, sx1 = 910, sy0 = 800, sy1 = 1500; rrect(ctx, sx0 - 14, sy0 - 26, sx1 - sx0 + 28, 40, 12); fillStroke(ctx, P.shutterDk, 6);
  ctx.fillStyle = P.shutter; ctx.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
  for (let y = sy0 + 30; y < sy1; y += 36) { line(ctx, sx0, y, sx1, y, 5, P.shutterDk); line(ctx, sx0, y + 6, sx1, y + 6, 3, 'rgba(255,255,255,.35)'); }
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.strokeRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
  rrect(ctx, 500, 1440, 80, 26, 8); fillStroke(ctx, '#55607a', 5);
}
// papan TUTUP yang tergantung (koordinat dunia). k 0..1 muncul (ayun)
function drawPapanTutup(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 3) * .06 * (1 - k * .5) + (1 - backOut(k)) * .6); ctx.scale(s, s);
  line(ctx, -60, -110, 0, -170, 5); line(ctx, 60, -110, 0, -170, 5); circle(ctx, 0, -172, 10); fillStroke(ctx, '#8a8f9c', 4);
  rrect(ctx, -170, -110, 340, 150, 20); fillStroke(ctx, '#e8453c', 8); text(ctx, 'TUTUP', 0, -40, 82, '#fff', INK, 0);
  ctx.restore();
}

// ===== PONSEL GRUP "KERJA KELOMPOK". (x,y) = pusat. o: { chats: [[nama, teks, me], ...], k jumlah pesan tampil (pecahan = muncul), members 0..1 }
function drawHPKelompok(ctx, x, y, s = 1, o = {}) {
  const P = RTP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  rrect(ctx, -210, -400, 420, 800, 48); fillStroke(ctx, P.phone, 9);
  ctx.save(); rrect(ctx, -190, -370, 380, 740, 30); ctx.clip(); ctx.fillStyle = P.chatBg; ctx.fillRect(-210, -400, 420, 800);
  ctx.fillStyle = 'rgba(0,0,0,.045)'; for (let i = 0; i < 30; i++) { circle(ctx, -170 + (i * 67) % 340, -240 + (i * 113) % 600, 8); ctx.fill(); }
  ctx.fillStyle = P.chatHead; ctx.fillRect(-210, -370, 420, 128);
  const cols = ['#3d7be0', '#f2b52a', '#8e4bb5', '#e5392f', '#2f9b5a'];
  for (let i = 0; i < 5; i++) { const ax = -150 + (i % 3) * 22, ay = -330 + Math.floor(i / 3) * 30; circle(ctx, ax + (i > 2 ? 11 : 0), ay, 16); fillStroke(ctx, cols[i], 3, '#fff'); }
  text(ctx, 'KERJA KELOMPOK', 40, -326, 30, '#fff', null, 0, 'Poppins', 700, 'center');
  const mk = clamp(o.members == null ? 1 : o.members); text(ctx, '5 anggota', 40, -288, 24, `rgba(255,255,255,${.6 + .4 * mk})`, null, 0, 'Poppins', 700, 'center');
  const ch = o.chats || [], n = o.k == null ? ch.length : o.k;
  ch.forEach(([nm, tx, me], i) => { const k = clamp(n - i); if (k <= 0) return; const yy = -205 + i * 128; ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - easeOut(k)) * 30); const w = 330, bx = me ? 175 - w : -175;
    rrect(ctx, bx, yy, w, 104, 20); fillStroke(ctx, me ? P.bubbleMe : P.bubble, 4);
    text(ctx, nm, bx + 20, yy + 28, 24, me ? '#2f7d33' : cols[i % 5], null, 0, 'Poppins', 700, 'left'); text(ctx, tx, bx + 20, yy + 70, 29, INK, null, 0, 'Poppins', 700, 'left'); ctx.restore(); });
  ctx.restore();
  rrect(ctx, -50, -388, 100, 12, 6); ctx.fillStyle = '#111'; ctx.fill();
  ctx.restore();
}

// ===== TOKOH TAMBAHAN: teman-teman Budi (topi/kerudung sebagai o.hat fungsi drawStick)
function hatTopi(col) {
  return (ctx, hx, hy, hr, lw) => {
    ctx.beginPath(); ctx.arc(hx, hy, hr * 1.03, Math.PI + .2, -.2); ctx.closePath(); fillStroke(ctx, col, lw);
    ellipse(ctx, hx + hr * .45, hy - hr * .5, hr * .62, hr * .13, -.08); fillStroke(ctx, mixC(col, '#000000', .25), lw);
    circle(ctx, hx, hy - hr * 1.02, hr * .1); fillStroke(ctx, mixC(col, '#ffffff', .3), lw * .8);
  };
}
function hatKerudungW(col) {
  return (ctx, hx, hy, hr, lw) => {
    ctx.beginPath(); ctx.arc(hx, hy, hr * 1.12, Math.PI * .92, Math.PI * 2.08); ctx.quadraticCurveTo(hx + hr * 1.25, hy + hr * .9, hx + hr * .7, hy + hr * 1.35);
    ctx.lineTo(hx - hr * .7, hy + hr * 1.35); ctx.quadraticCurveTo(hx - hr * 1.25, hy + hr * .9, hx - hr * 1.12, hy + hr * .1); ctx.closePath(); fillStroke(ctx, col, lw);
    ellipse(ctx, hx, hy + hr * .08, hr * .82, hr * .9); ctx.fillStyle = HEAD; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  };
}
const TEMAN = [
  { cols: ['#3d7be0', '#3d7be0'], hat: hatTopi('#e5392f'), belt: false },
  { cols: ['#f2b52a', '#f2b52a'], hat: hatKerudungW('#8e4bb5'), belt: false, blush: true },
  { cols: ['#e5392f', '#e5392f'], hat: 'tuft', hatCol: '#5a3a28', belt: false },
  { cols: ['#8e4bb5', '#8e4bb5'], hat: hatTopi('#2f9b5a'), belt: false },
  { cols: ['#2fae9f', '#2fae9f'], hat: hatKerudungW('#ff8a5b'), belt: false, blush: true },
];

// ===== FREEZER TERBUKA (di atas drawFridge yang sama). (fx,fy,s) = argumen drawFridge. k 0..1 pintu freezer terbuka. inside(ctx) = isi (koordinat lokal kulkas).
function drawFreezerBuka(ctx, fx, fy, s, k, inside, t = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(fx, fy); ctx.scale(s, s);
  const x0 = -136, y0 = -686, w = 272, h = 240;
  rrect(ctx, x0, y0, w, h, 20); const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#f4fbff'); g.addColorStop(1, '#cfe9f7'); ctx.fillStyle = g; ctx.fill(); fillStroke(ctx, null, 6);
  ctx.save(); rrect(ctx, x0, y0, w, h, 20); ctx.clip(); rrect(ctx, x0 + 6, y0 + 150, w - 12, 10, 4); fillStroke(ctx, '#a6d8cf', 3);
  if (inside) inside(ctx);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) { ellipse(ctx, x0 + 20 + i * 30, y0 + 8 + (i % 2) * 6, 20, 9); ctx.fill(); }
  for (let i = 0; i < 4; i++) { const p = (t * .25 + i * .25) % 1; ctx.save(); ctx.translate(x0 + 40 + i * 64, y0 + 30 + p * 180); ctx.rotate(t + i); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); for (let q = 0; q < 3; q++) { ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.rotate(Math.PI / 3); } ctx.stroke(); ctx.restore(); }
  ctx.restore();
  const dw = w * (1 - k * .88), e = 24 * k; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + dw, y0 - e); ctx.lineTo(x0 + dw, y0 + h + e); ctx.lineTo(x0, y0 + h); ctx.closePath(); fillStroke(ctx, '#d6f1ec', 7);
  ctx.restore();
}

// ===== DUNIA MIKRO: di dalam remah roti. Digambar di koordinat LAYAR (1080 x 1920). o: { cold 0..1 (biru + kristal es), heat 0..1 (jingga) }
function remahBG(ctx, t, o = {}) {
  const P = RTP; ctx.fillStyle = P.mikro; ctx.fillRect(-200, -200, W + 400, H + 400);
  const r = rng(52); ctx.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 60; i++) { ellipse(ctx, r() * 1300 - 100, r() * 2100 - 100, 20 + r() * 50, 8 + r() * 14, r() * 3); ctx.fill(); }
  const pores = [[120, 260, 170, 120], [930, 420, 150, 190], [80, 1180, 130, 170], [1000, 1500, 170, 130], [560, 1780, 220, 110], [470, 140, 140, 80]];
  pores.forEach(([x, y, rx, ry]) => { ellipse(ctx, x, y, rx + 18, ry + 18); ctx.fillStyle = P.mikroDk; ctx.fill(); ellipse(ctx, x, y, rx, ry); fillStroke(ctx, P.pore, 6, P.poreDk); ellipse(ctx, x - rx * .2, y - ry * .3, rx * .5, ry * .3); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill(); });
  const c = clamp(o.cold || 0); if (c > 0) { ctx.fillStyle = `rgba(120,185,255,${.32 * c})`; ctx.fillRect(-200, -200, W + 400, H + 400);
    ctx.save(); ctx.globalAlpha = c; for (let i = 0; i < 14; i++) { const ex = i % 2 ? 40 + r() * 80 : W - 40 - r() * 80, ey = 140 + i * 125; ctx.save(); ctx.translate(ex, ey); ctx.rotate(i); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); for (let k = 0; k < 3; k++) { ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.rotate(Math.PI / 3); } ctx.stroke(); ctx.restore(); } ctx.restore(); }
  const h = clamp(o.heat || 0); if (h > 0) { const g = ctx.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1150); g.addColorStop(0, 'rgba(255,140,40,0)'); g.addColorStop(1, `rgba(255,110,30,${.55 * h * (.85 + .15 * Math.sin(t * 9))})`); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); }
}
// Gembok. (x,y) = pusat badan. open 0..1
function drawGembok(ctx, x, y, s = 1, open = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.save(); ctx.translate(16, -26 - open * 22); ctx.rotate(-open * .5); ctx.translate(-16, 0); ctx.beginPath(); ctx.arc(0, 0, 22, Math.PI, 0); ctx.lineTo(22, 12); ctx.moveTo(-22, 0); ctx.lineTo(-22, 12); ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#c9ced8'; ctx.stroke(); ctx.restore();
  rrect(ctx, -34, -24, 68, 56, 12); fillStroke(ctx, RTP.lock, 6); rrect(ctx, -26, -18, 16, 44, 6); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  circle(ctx, 0, 0, 7); ctx.fillStyle = INK; ctx.fill(); ctx.fillRect(-3, 0, 6, 14);
  ctx.restore();
}
// Rantai pati (manik-manik putih bergelombang). (x,y) = pusat, len panjang, ang sudut, amp gelombang (px), o: { t, ph, cold 0..1, face, shiver 0..1, wig 0..1 }
function drawPati(ctx, x, y, len, ang, amp, o = {}) {
  const t = o.t || 0, n = Math.max(5, Math.round(len / 34)), pts = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1) - .5, w = Math.sin(u * 7 + (o.ph || 0) + t * 2.4 * (o.wig == null ? 1 : o.wig)) * amp + (o.shiver ? Math.sin(t * 60 + i * 2) * 3 * o.shiver : 0); pts.push([x + Math.cos(ang) * u * len - Math.sin(ang) * w, y + Math.sin(ang) * u * len + Math.cos(ang) * w]); }
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  const col = mixC(RTP.pati, RTP.patiCold, o.cold || 0);
  pts.forEach(p => { circle(ctx, p[0], p[1], 19); fillStroke(ctx, col, 5); circle(ctx, p[0] - 6, p[1] - 6, 5); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); });
  if (o.face) { const m = pts[Math.floor(n / 2)]; circle(ctx, m[0], m[1], 34); fillStroke(ctx, col, 5); propFace(ctx, m[0], m[1] + 2, 56, o.face, { t }); }
  return pts;
}
// Medan pati + air. k 0..1: 0 = longgar (rantai bergelombang tersebar, air bebas), 1 = merapat (rantai lurus sejajar, air terjepit).
// o: { t, lock 0..1 (gembok tertutup muncul di air yang terjepit), open 0..1 (gembok terbuka + air menari), cold, shiver, faces: fungsi(i) -> face, dropFaces: fungsi(i) -> face,
//      cx, cy (pusat bundel di layar), drops (default true) }
const PATI_LOOSE = (() => { const r = rng(61), o = []; for (let i = 0; i < 6; i++) o.push([140 + r() * 800, 420 + i * 190 + (r() - .5) * 80, (r() - .5) * 1.4, r() * 6]); return o; })();
const AIR_LOOSE = [[250, 520], [800, 640], [430, 880], [880, 1080], [200, 1220], [640, 1360]];
function mikroPati(ctx, t, o = {}) {
  const k = easeInOut3(clamp(o.k || 0)), cx = o.cx || 540, cy = o.cy || 900, gap = 92, open = clamp(o.open || 0);
  const rows = PATI_LOOSE.map(([lx, ly, la, ph], i) => { const ty = cy + (i - 2.5) * gap; return { x: lerp(lx, cx, k), y: lerp(ly, ty, k), a: lerp(la, 0, k), amp: lerp(26, 3, k) * (1 + open * .6), ph }; });
  rows.forEach((r, i) => drawPati(ctx, r.x, r.y, lerp(460, 640, k), r.a, r.amp, { t, ph: r.ph, cold: o.cold, shiver: o.shiver, face: o.faces ? o.faces(i) : null, wig: 1 - k * .8 + open }));
  if (o.drops === false) return rows;
  AIR_LOOSE.forEach(([ax, ay], i) => {
    const row = Math.min(4, i), tx = cx - 230 + (i % 3) * 230 + (row % 2) * 60, ty = cy + (row - 2) * gap + gap / 2 - 46 + (i >= 3 ? 0 : 0);
    const free = open, dance = Math.sin(t * 5 + i * 1.7) * 30 * free;
    const px = lerp(lerp(ax + Math.sin(t * 1.6 + i) * 20, tx, k), ax + dance, free * .65), py = lerp(lerp(ay + Math.cos(t * 1.3 + i) * 16, ty, k), ay - 40 + Math.cos(t * 4 + i) * 24 * free, free * .65);
    drawDrop(ctx, px, py, 30, { t, face: o.dropFaces ? o.dropFaces(i) : null, wob: free });
    const lk = clamp(o.lock || 0); if (lk > 0) { const q = clamp(lk * 6 - i * .9); if (q > 0) { ctx.save(); ctx.globalAlpha *= q; drawGembok(ctx, px + 34, py + 26, .62 * backOut(q), open, .2); ctx.restore(); } }
  });
  return rows;
}
const easeInOut3 = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

// ===== PAPAN KECEPATAN MENGERAS: freezer / kulkas / meja. (x,y) = pusat atas panel (koordinat layar). o: { k 0..1 (baris muncul), ks [f,k,m] (muncul per baris, menggantikan k), hi 0..1 (sorot kulkas), t }
function drawTermoRoti(ctx, x, y, s = 1, o = {}) {
  const P = RTP, t = o.t || 0, k = o.k == null ? 1 : o.k, hi = clamp(o.hi || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -440, 0, 880, 900, 40); fillStroke(ctx, P.panel, 9);
  text(ctx, 'CEPAT MENGERAS', 0, 76, 58, INK, null, 0);
  const rows = [['FREEZER', '-18°', 0, P.cold, 'BEKU'], ['KULKAS', '4°', 1, P.fast, 'PALING CEPAT'], ['MEJA', '28°', .3, P.slow, 'PELAN']];
  rows.forEach(([nm, tc, v, col, tag], i) => { const q = o.ks ? clamp(o.ks[i]) : clamp(k * 3 - i); if (q <= 0) return; const yy = 190 + i * 230; ctx.save(); ctx.globalAlpha *= q; ctx.translate((1 - easeOut(q)) * 60, 0);
    if (i === 1 && hi > 0) { rrect(ctx, -420, yy - 50, 840, 210, 30); ctx.fillStyle = `rgba(255,74,58,${.16 * hi})`; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = `rgba(255,74,58,${hi})`; ctx.stroke(); }
    text(ctx, nm, -390, yy + 6, 54, INK, null, 0, 'Poppins', 700, 'left'); text(ctx, tc, 380, yy + 6, 50, col === P.fast ? P.fast : '#55607a', null, 0, 'Poppins', 700, 'right');
    rrect(ctx, -390, yy + 60, 780, 56, 28); fillStroke(ctx, '#eef1f6', 5);
    const bw = 780 * v * easeOut(clamp(q * 1.2)); if (bw > 4) { rrect(ctx, -390, yy + 60, Math.max(56, bw), 56, 28); fillStroke(ctx, col, 5); }
    if (v === 0) { ctx.save(); ctx.translate(-340, yy + 88); ctx.rotate(t * .5); ctx.strokeStyle = P.cold; ctx.lineWidth = 7; ctx.beginPath(); for (let q2 = 0; q2 < 3; q2++) { ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.rotate(Math.PI / 3); } ctx.stroke(); ctx.restore(); }
    if (v >= .9) text(ctx, tag, -360, yy + 90, 36, '#fff', INK, 7, 'Poppins', 700, 'left'); else text(ctx, tag, v === 0 ? -290 : -390 + Math.max(56, bw) + 20, yy + 90, 34, '#55607a', null, 0, 'Poppins', 700, 'left');
    ctx.restore(); });
  ctx.restore();
}

// ===== MANGKUK NASI (analogi). (x,y) = tengah dasar. o: { hard 0..1 (dingin: bongkah kusam, bunga es, retak), steam 0..1, face, t }
function drawMangkukNasi(ctx, x, y, s = 1, o = {}) {
  const hard = clamp(o.hard || 0), t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 120, 14); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ellipse(ctx, 0, -120, 170, 34); fillStroke(ctx, '#e9eef6', 6);
  const mound = () => { ctx.beginPath(); if (hard > .5) { ctx.moveTo(-150, -118); ctx.lineTo(-138, -196); ctx.quadraticCurveTo(-134, -212, -112, -212); ctx.lineTo(112, -212); ctx.quadraticCurveTo(134, -212, 138, -196); ctx.lineTo(150, -118); }
    else { ctx.moveTo(-156, -118); ctx.bezierCurveTo(-150, -205, -80, -246, 0, -246); ctx.bezierCurveTo(80, -246, 150, -205, 156, -118); } ctx.closePath(); };
  mound(); ctx.fillStyle = mixC('#fffdf6', '#dcd6c4', hard); ctx.fill();
  ctx.save(); mound(); ctx.clip(); const r = rng(77); for (let i = 0; i < 90; i++) { const gx = -150 + r() * 300, gy = -250 + r() * 140; ctx.save(); ctx.translate(gx, gy); ctx.rotate(r() * TAU); ellipse(ctx, 0, 0, 13, 6); ctx.fillStyle = mixC('#ffffff', '#e8e2d0', hard); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = mixC('#d9d2bf', '#a99f86', hard); ctx.stroke(); ctx.restore(); }
  if (hard > .5) { ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(70,55,35,.7)'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-90, -200); ctx.lineTo(-70, -175); ctx.lineTo(-84, -150); ctx.moveTo(70, -205); ctx.lineTo(56, -180); ctx.lineTo(74, -160); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; [[-110, -190], [100, -150], [-20, -205]].forEach(([fx, fy], i) => { ctx.save(); ctx.translate(fx, fy); ctx.rotate(i); ctx.beginPath(); for (let k = 0; k < 3; k++) { ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.rotate(Math.PI / 3); } ctx.stroke(); ctx.restore(); }); }
  ctx.restore(); mound(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  const bowl = () => { ctx.beginPath(); ctx.moveTo(-172, -122); ctx.quadraticCurveTo(-164, -10, -64, 0); ctx.lineTo(64, 0); ctx.quadraticCurveTo(164, -10, 172, -122); ctx.ellipse(0, -122, 172, 34, 0, 0, Math.PI); ctx.closePath(); };
  bowl(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.save(); bowl(); ctx.clip(); ctx.fillStyle = '#5fa8e8'; ctx.fillRect(-200, -70, 400, 16); ctx.fillStyle = 'rgba(40,70,120,.12)'; ctx.fillRect(60, -130, 140, 140); ctx.restore(); bowl(); fillStroke(ctx, null, 6);
  ctx.restore();
  if (o.steam > 0) for (let i = 0; i < 3; i++) { const p = (t * .6 + i * .33) % 1; puff(ctx, x + (i - 1) * 60 * s + Math.sin(t * 3 + i) * 12 * s, y - (280 + p * 200) * s, (22 + p * 30) * s, t, '#ffffff', i + 7, (1 - p) * .85 * clamp(o.steam)); }
  if (o.face) propFace(ctx, x, y - 168 * s, 110 * s, o.face, { t });
}
// ===== SEDOTAN (teori salah Rani: kulkas "nyedot" air roti). pts = [[x,y],...] koordinat dunia; flow 0..1 = tetes air bergerak di sedotan
function drawSedotan(ctx, pts, t = 0, flow = 0) {
  const pl = () => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; pl(); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); pl(); ctx.lineWidth = 20; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  pl(); ctx.setLineDash([18, 18]); ctx.lineDashOffset = -t * 60; ctx.lineWidth = 20; ctx.strokeStyle = '#ff5a6a'; ctx.lineCap = 'butt'; ctx.stroke(); ctx.setLineDash([]);
  if (flow > 0) { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let j = 0; j < 4; j++) { let u = ((t * .9 + j * .25) % 1) * L, i = 0; while (i < seg.length - 1 && u > seg[i]) { u -= seg[i]; i++; } const q = Math.min(1, u / seg[i]);
      circle(ctx, lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q), 8); ctx.globalAlpha = flow; ctx.fillStyle = RTP.drop; ctx.fill(); ctx.globalAlpha = 1; } }
  ctx.restore();
}
// ===== AWAN PIKIRAN (gelembung khayalan). (x,y) = pusat, w,h ukuran, k 0..1 muncul, tail [x,y] = ujung (kepala tokoh). inside(ctx) digambar terpotong di dalam awan.
function drawAwanPikir(ctx, x, y, w, h, k, tail, inside, t = 0) {
  if (k <= 0) return; const q = backOut(clamp(k)); ctx.save();
  if (tail) for (let i = 0; i < 3; i++) { const u = (i + 1) / 4, a = clamp(k * 3 - i * .4); if (a <= 0) continue; circle(ctx, lerp(tail[0], x, u * .55), lerp(tail[1], y + h * .4, u * .55), (10 + i * 9) * a); fillStroke(ctx, '#ffffff', 6); }
  ctx.translate(x, y); ctx.scale(q, q);
  const sh = () => { ctx.beginPath(); const n = 11; for (let i = 0; i < n; i++) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU, am = (a0 + a1) / 2;
    const p0 = [Math.cos(a0) * w / 2, Math.sin(a0) * h / 2], p1 = [Math.cos(a1) * w / 2, Math.sin(a1) * h / 2], c = [Math.cos(am) * w / 2 * 1.22, Math.sin(am) * h / 2 * 1.22];
    if (!i) ctx.moveTo(...p0); ctx.quadraticCurveTo(c[0], c[1], p1[0], p1[1]); } ctx.closePath(); };
  sh(); fillStroke(ctx, '#ffffff', 8);
  if (inside) { ctx.save(); sh(); ctx.clip(); inside(ctx); ctx.restore(); sh(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}

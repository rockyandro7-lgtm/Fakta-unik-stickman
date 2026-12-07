// ---------- Aset episode "Tutup toples macet" (7-12-2026) ----------
// Aturan v6: SATU fungsi per benda, palet TSP terkunci, tata letak TSL terkunci.
// Toples selai yang sama dipakai di semua shot (dipegang, ditarik, dicungkil, dibuka, panas di masa lalu) = SATU fungsi drawToplesSelai.
// Jebakan nama: drawToples (env_nyamuk), drawSendok + drawPenampang (env_telur) sudah dipakai.
const TSP = {
  glass: 'rgba(214,238,255,.42)', glassLn: '#5f8fb5', glassHi: 'rgba(255,255,255,.75)',
  selai: '#f4a91f', selaiDk: '#c97a0c', selaiHi: '#ffd25a', chunk: '#ffe08a',
  lid: '#e9b947', lidDk: '#b5862a', lidHi: '#fff0b0', lidTop: '#f3cd62',
  label: '#fff3d6', labelLn: '#d9452f', labelTx: '#b5321f',
  spoon: '#d6dde8', spoonDk: '#8d98ab', spoonHi: '#ffffff',
  air: '#bfe6ff', airDk: '#4f9fd8', airHot: '#ffb070', airHotDk: '#d9682a', push: '#2f7fd0',
  tile: '#dff1fb', tileLn: '#a9d2e8', tile2: '#c9e6f6', floorT: '#9fc7dc', cup: 'rgba(230,246,255,.72)', cupLn: '#6f9cc0', hook: '#f4f7fb',
  towel: '#ff8a5b', towelSt: '#ffe3cf', sepia: 'rgba(170,110,40,.30)',
  muscle: '#2f9b5a', skin: '#f6f2ea',
};
// Tata letak dapur (terkunci). Tokoh di belakang meja (y 1500, s 600), meja 1330. Rani kiri, Budi tengah, Nenek kanan dengan piring roti panggang.
const TSL = { top: 1330, back: 1500, rani: -170, budi: 380, nenek: 1010, jarRest: [610, 1330], jarHeld: [575, 1268], jarS: .92,
  plate: [835, 1330], plateS: .7, cup: [1215, 1330], fridge: -760, fridgeY: 1160 };

// ===== TOPLES SELAI NANAS (kaca + tutup kaleng). (x,y) = tengah dasar. Tinggi badan 200 + tutup 42 pada s = 1.
// o: { t, rot, fill 0..1, shrink 0..1 (isi turun, tutup cekung), hot 0..1 (uap), lidUp px (tutup terangkat), lidSpin (rad, garis gerigi bergeser),
//      lidTilt (rad, sisi kiri naik = dicungkil), noLid, face (wajah toples), label (default true), wrap 0..1 (lap menutup tutup), alpha }
function tutupSelai(ctx, o = {}) {
  const P = TSP, sp = o.lidSpin || 0, dent = clamp(o.dent || 0);
  // sisi tutup + gerigi
  const side = () => { ctx.beginPath(); ctx.moveTo(-84, -40); ctx.lineTo(84, -40); ctx.lineTo(84, -4); ctx.quadraticCurveTo(0, 12, -84, -4); ctx.closePath(); };
  side(); ctx.fillStyle = P.lid; ctx.fill();
  ctx.save(); side(); ctx.clip(); ctx.strokeStyle = P.lidDk; ctx.lineWidth = 4;
  const off = ((sp * 60) % 14 + 14) % 14; for (let k = -98 + off; k < 98; k += 14) { const xx = 84 * Math.sin(Math.asin(clamp(k / 84, -1, 1))); ctx.beginPath(); ctx.moveTo(xx, -38); ctx.lineTo(xx, 4); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-84, -36, 168, 7); ctx.fillStyle = 'rgba(90,50,10,.18)'; ctx.fillRect(40, -40, 50, 60); ctx.restore();
  side(); fillStroke(ctx, null, 6);
  // permukaan atas (elips) + cekung bila vakum
  ellipse(ctx, 0, -40, 84, 15); fillStroke(ctx, P.lidTop, 6);
  ellipse(ctx, 0, -40 + dent * 3, 62, 10); ctx.lineWidth = 3.5; ctx.strokeStyle = P.lidDk; ctx.stroke();
  if (dent > 0) { ctx.save(); ellipse(ctx, 0, -40 + dent * 3, 58, 9); ctx.fillStyle = `rgba(120,70,10,${.25 * dent})`; ctx.fill(); ctx.restore(); }
  ctx.save(); ellipse(ctx, -30, -44, 26, 4, -.1); ctx.fillStyle = P.lidHi; ctx.globalAlpha *= .8; ctx.fill(); ctx.restore();
}
function drawToplesSelai(ctx, x, y, s = 1, o = {}) {
  const P = TSP, t = o.t || 0, fill = o.fill == null ? .78 : o.fill, sh = clamp(o.shrink || 0), hot = clamp(o.hot || 0);
  ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (!o.noShadow) { ellipse(ctx, 0, 4, 96, 13); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill(); }
  const body = () => { ctx.beginPath(); ctx.moveTo(-70, -214); ctx.lineTo(70, -214); ctx.quadraticCurveTo(70, -200, 86, -190); ctx.lineTo(86, -18); ctx.quadraticCurveTo(86, 0, 66, 0); ctx.lineTo(-66, 0); ctx.quadraticCurveTo(-86, 0, -86, -18); ctx.lineTo(-86, -190); ctx.quadraticCurveTo(-70, -200, -70, -214); ctx.closePath(); };
  // isi selai
  const top = -12 - 172 * fill + sh * 16;
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = mixC(P.selai, '#ffc23a', hot * .4); ctx.fillRect(-100, top, 200, 240);
  ctx.beginPath(); ctx.moveTo(-100, top); for (let xx = -100; xx <= 100; xx += 20) ctx.lineTo(xx, top + Math.sin(xx * .07 + 1) * 4); ctx.lineTo(100, top + 14); ctx.lineTo(-100, top + 14); ctx.fillStyle = P.selaiHi; ctx.fill();
  const r = rng(17); ctx.fillStyle = P.chunk; for (let i = 0; i < 14; i++) { const cy = top + 22 + r() * (-12 - top - 26); if (cy > -10) continue; ellipse(ctx, -66 + r() * 132, cy, 6 + r() * 6, 4 + r() * 3, r() * 3); ctx.fill(); }
  ctx.fillStyle = 'rgba(150,80,0,.18)'; ctx.fillRect(40, top, 60, 240);
  if (hot > 0) { ctx.fillStyle = `rgba(255,255,255,${.35 * hot})`; ctx.fillRect(-100, -230, 200, top + 230); }
  ctx.restore();
  // kaca
  body(); ctx.fillStyle = P.glass; ctx.fill();
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = P.glassHi; rrect(ctx, -70, -178, 14, 150, 7); ctx.fill(); rrect(ctx, -48, -178, 6, 90, 3); ctx.fill(); ctx.restore();
  body(); fillStroke(ctx, null, 6, P.glassLn); body(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(34,28,34,.5)'; ctx.stroke();
  // ulir leher
  ctx.lineWidth = 4; ctx.strokeStyle = P.glassLn; for (const yy of [-206, -198]) { ctx.beginPath(); ctx.moveTo(-68, yy); ctx.quadraticCurveTo(0, yy + 6, 68, yy); ctx.stroke(); }
  // label
  if (o.label !== false) {
    rrect(ctx, -70, -96, 140, 72, 10); fillStroke(ctx, P.label, 5, P.labelLn);
    text(ctx, 'SELAI', 0, -76, 26, P.labelTx, null, 0); text(ctx, 'NANAS', 0, -50, 26, P.labelTx, null, 0);
    ctx.lineWidth = 3; ctx.strokeStyle = P.labelLn; ctx.beginPath(); ctx.moveTo(-50, -34); ctx.lineTo(50, -34); ctx.stroke();
  }
  if (o.face) propFace(ctx, 0, -146, 74, o.face, { t });
  // tutup
  if (!o.noLid) {
    ctx.save(); const lift = o.lidUp || 0, tilt = o.lidTilt || 0;
    ctx.translate(84, -206 - lift); ctx.rotate(-tilt); ctx.translate(-84, 0);
    tutupSelai(ctx, { lidSpin: o.lidSpin, dent: sh * (1 - clamp(tilt * 10)) * (lift > 4 ? 0 : 1) });
    if (o.wrap > 0) lapTutup(ctx, o.wrap, t);
    ctx.restore();
  }
  // uap panas
  if (hot > 0) uapGaris(ctx, 0, -250 - (o.lidUp || 0), 1, hot, t);
  ctx.restore();
}
// tutup lepas (dipegang dua jari): (x,y) = tengah bawah tutup
function drawTutupLepas(ctx, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); tutupSelai(ctx, o); ctx.restore(); }
// lap kotak-kotak yang dibungkuskan ke tutup (koordinat tutup)
function lapTutup(ctx, k, t) {
  ctx.save(); ctx.globalAlpha *= clamp(k * 2);
  const f = () => { ctx.beginPath(); ctx.moveTo(-104, 8); ctx.quadraticCurveTo(-118, -40, -80, -66); ctx.quadraticCurveTo(0, -84, 82, -66); ctx.quadraticCurveTo(120, -40, 104, 8); ctx.quadraticCurveTo(60, 40 + 10 * Math.sin(t * 3), 0, 30); ctx.quadraticCurveTo(-60, 44, -104, 8); ctx.closePath(); };
  f(); ctx.fillStyle = RTP.lap; ctx.fill(); ctx.save(); f(); ctx.clip(); ctx.fillStyle = RTP.lapStripe; for (let i = -6; i < 6; i++) { ctx.fillRect(-140, -90 + i * 30, 280, 9); ctx.fillRect(-140 + i * 30 + 150, -90, 9, 160); } ctx.restore();
  f(); fillStroke(ctx, null, 6);
  ctx.beginPath(); ctx.moveTo(-60, -40); ctx.quadraticCurveTo(-10, -20, 40, -48); ctx.lineWidth = 4; ctx.strokeStyle = RTP.lapDk; ctx.stroke();
  ctx.restore();
}
// garis uap mengalun ke atas dari (x,y)
function uapGaris(ctx, x, y, s, k, t) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const p = (t * .7 + i / 3) % 1; ctx.globalAlpha = k * Math.sin(p * Math.PI) * .9; ctx.beginPath();
    for (let j = 0; j <= 10; j++) { const u = j / 10, yy = -p * 70 - u * 110, xx = (i - 1) * 42 + Math.sin(u * 5 + t * 3 + i) * 14; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,140,170,.5)'; ctx.stroke(); }
  ctx.restore();
}

// ===== SENDOK MAKAN. (x,y) = ujung cekungan sendok, rot = arah gagang (0 = gagang ke kanan). o: { glint }
function drawSendokMakan(ctx, x, y, s = 1, rot = 0) {
  const P = TSP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(70, -9); ctx.quadraticCurveTo(170, -6, 290, -16); ctx.quadraticCurveTo(316, -2, 290, 14); ctx.quadraticCurveTo(170, 6, 70, 9); ctx.closePath(); fillStroke(ctx, P.spoon, 5);
  ctx.fillStyle = P.spoonHi; rrect(ctx, 110, -5, 150, 4, 2); ctx.fill();
  ellipse(ctx, 40, 0, 44, 27); fillStroke(ctx, P.spoon, 5); ellipse(ctx, 44, 2, 30, 16); ctx.fillStyle = 'rgba(120,135,160,.35)'; ctx.fill();
  ctx.save(); ellipse(ctx, 30, -10, 14, 5, -.2); ctx.fillStyle = P.spoonHi; ctx.fill(); ctx.restore();
  ctx.restore();
}

// ===== bola udara berwajah (dunia penampang). col: 'dingin' | 'panas'
function udaraBola(ctx, x, y, r, o = {}) {
  const P = TSP, hot = clamp(o.hot || 0); ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  circle(ctx, x, y, r); fillStroke(ctx, mixC(P.air, P.airHot, hot), r * .14, mixC(P.airDk, P.airHotDk, hot));
  circle(ctx, x - r * .35, y - r * .38, r * .22); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  if (r > 14) { const lk = o.look || [0, 0];
    for (const sd of [-1, 1]) { circle(ctx, x + sd * r * .3 + lk[0] * r * .1, y - r * .05 + lk[1] * r * .1, r * .1); ctx.fillStyle = INK; ctx.fill(); }
    ctx.beginPath(); if (o.strain) { ctx.moveTo(x - r * .25, y + r * .32); ctx.lineTo(x + r * .25, y + r * .32); } else ctx.arc(x, y + r * .2, r * .22, .2, Math.PI - .2);
    ctx.lineWidth = r * .09; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
// partikel udara: posisi tetap per indeks (deterministik)
const UDR_IN = (() => { const r = rng(23), a = []; for (let i = 0; i < 10; i++) a.push({ u: r(), v: r(), ph: r() * TAU, sp: .6 + r() * .8 }); return a; })();
const UDR_OUT = (() => { const r = rng(41), a = []; for (let i = 0; i < 16; i++) a.push({ u: r(), v: r(), ph: r() * TAU, sp: .5 + r() * .6 }); return a; })();

// ===== PENAMPANG TOPLES (diagram dunia "udara"). (cx, cy) = tengah dasar, ukuran badan 520 x 640 pada s = 1.
// o: { t, hot 0..1 (udara di dalam panas, bergerak cepat), shrink 0..1 (isi menyusut + udara dalam menipis), out 0..1 (udara luar muncul),
//      push 0..1 (udara luar menekan tutup + panah), gap 0..1 (sisi kiri tutup terangkat), inflow 0..1 (udara mengalir masuk lewat celah), open 0..1 (tutup terangkat) }
function drawPenampangToples(ctx, cx, cy, s = 1, o = {}) {
  const P = TSP, t = o.t || 0, hot = clamp(o.hot || 0), sh = clamp(o.shrink || 0), out = clamp(o.out || 0), push = clamp(o.push || 0), gap = clamp(o.gap || 0), inflow = clamp(o.inflow || 0);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  const relief = inflow, dent = push * (1 - relief) * (1 - gap * .6);
  const BW = 260, TOP = -640, selaiTop = -300 + sh * 40;
  const body = () => { ctx.beginPath(); ctx.moveTo(-210, TOP); ctx.lineTo(210, TOP); ctx.quadraticCurveTo(210, TOP + 40, BW, TOP + 70); ctx.lineTo(BW, -40); ctx.quadraticCurveTo(BW, 0, BW - 40, 0); ctx.lineTo(-BW + 40, 0); ctx.quadraticCurveTo(-BW, 0, -BW, -40); ctx.lineTo(-BW, TOP + 70); ctx.quadraticCurveTo(-210, TOP + 40, -210, TOP); ctx.closePath(); };
  ellipse(ctx, 0, 10, 300, 30); ctx.fillStyle = 'rgba(20,40,70,.25)'; ctx.fill();
  // ruang udara dalam (kepala toples)
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = mixC('#eaf6ff', '#fff0dc', hot); ctx.fillRect(-300, TOP - 20, 600, 700);
  ctx.fillStyle = mixC(P.selai, '#ffc23a', hot * .4); ctx.fillRect(-300, selaiTop, 600, 400);
  ctx.beginPath(); ctx.moveTo(-300, selaiTop); for (let xx = -300; xx <= 300; xx += 30) ctx.lineTo(xx, selaiTop + Math.sin(xx * .03 + t) * 6); ctx.lineTo(300, selaiTop + 26); ctx.lineTo(-300, selaiTop + 26); ctx.fillStyle = P.selaiHi; ctx.fill();
  const r = rng(5); ctx.fillStyle = P.chunk; for (let i = 0; i < 18; i++) { ellipse(ctx, -220 + r() * 440, selaiTop + 50 + r() * 220, 14 + r() * 10, 9 + r() * 5, r() * 3); ctx.fill(); }
  // udara di dalam: panas = banyak, cepat; dingin = menyusut, pelan
  const nIn = Math.round(lerp(10, 4, sh)) + Math.round(inflow * 6);
  for (let i = 0; i < Math.min(10, nIn); i++) { const p = UDR_IN[i], spd = lerp(.5, 2.6, hot), jit = lerp(8, 26, hot);
    const bx = -190 + p.u * 380 + Math.sin(t * spd * p.sp + p.ph) * jit, by = TOP + 110 + p.v * (selaiTop - TOP - 170) + Math.cos(t * spd * 1.3 * p.sp + p.ph) * jit;
    udaraBola(ctx, bx, by, lerp(34, 30, sh), { hot, look: [Math.sin(t + p.ph), 0] }); }
  ctx.restore();
  body(); ctx.fillStyle = 'rgba(214,238,255,.25)'; ctx.fill(); body(); fillStroke(ctx, null, 9, P.glassLn); ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.6)'; rrect(ctx, -235, TOP + 100, 24, 420, 12); ctx.fill(); ctx.restore();
  // tutup (sisi kiri bisa naik)
  ctx.save(); ctx.translate(232, TOP + 8 - (o.open || 0) * 260); ctx.rotate(-gap * .12); ctx.translate(-232, 0);
  const lid = () => { ctx.beginPath(); ctx.moveTo(-232, -64); ctx.quadraticCurveTo(0, -64 + dent * 40, 232, -64); ctx.lineTo(232, 0); ctx.lineTo(-232, 0); ctx.closePath(); };
  lid(); fillStroke(ctx, P.lid, 9); ctx.save(); lid(); ctx.clip(); ctx.strokeStyle = P.lidDk; ctx.lineWidth = 6; for (let xx = -220; xx < 232; xx += 30) { ctx.beginPath(); ctx.moveTo(xx, -40); ctx.lineTo(xx, 0); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-232, -60 + dent * 20, 464, 10); ctx.restore(); lid(); fillStroke(ctx, null, 9);
  ctx.restore();
  // udara luar: berkumpul di atas tutup dan menekan
  if (out > 0) {
    for (let i = 0; i < UDR_OUT.length; i++) { const p = UDR_OUT[i]; const a = clamp(out * 2 - i / UDR_OUT.length);
      if (a <= 0) continue; let bx = -260 + p.u * 520, by = TOP - 140 - p.v * 330;
      const near = push * (1 - relief); by = lerp(by, TOP - 110 - p.v * 160, near); bx += Math.sin(t * 1.5 * p.sp + p.ph) * 10; by += Math.cos(t * 1.7 * p.sp + p.ph) * 8 + near * Math.sin(t * 14 + i) * 3;
      // sebagian masuk lewat celah kiri saat inflow
      const goIn = i < 6 ? clamp(inflow * 1.6 - i * .12) : 0;
      if (goIn > 0) { const path = [[bx, by], [-250, TOP - 80], [-215, TOP + 10], [-150 + i * 40, TOP + 150 + (i % 3) * 60]];
        const u = easeInOut3(goIn), seg = Math.min(2, Math.floor(u * 3)), lu = u * 3 - seg; bx = lerp(path[seg][0], path[seg + 1][0], lu); by = lerp(path[seg][1], path[seg + 1][1], lu); }
      udaraBola(ctx, bx, by, 36, { alpha: a, strain: near > .4 && goIn <= 0, look: [0, near] }); }
    // panah tekanan dari atas
    const pa = push * (1 - relief); if (pa > 0) for (let i = 0; i < 5; i++) { const xx = -180 + i * 90, len = 90 + 26 * Math.sin(t * 9 + i); pushArrow(ctx, xx, TOP - 70 - len - 20, Math.PI / 2, len, pa); }
  }
  ctx.restore();
}

// ===== OTOT (ikon "tenaga"). (x,y) = siku. k = kembang otot
function drawOtot(ctx, x, y, s = 1, k = 1) {
  const P = TSP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-170, 30); ctx.lineTo(0, 30); ctx.lineWidth = 70; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 56; ctx.strokeStyle = P.muscle; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(10, -120); ctx.lineWidth = 62; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 48; ctx.strokeStyle = P.skin; ctx.stroke();
  ellipse(ctx, -70, -12 - 18 * k, 70, 40 + 22 * k, 0); fillStroke(ctx, P.skin, 7);
  circle(ctx, 12, -150, 42); fillStroke(ctx, P.skin, 7);
  ctx.beginPath(); ctx.moveTo(-6, -170); ctx.lineTo(-6, -140); ctx.moveTo(14, -176); ctx.lineTo(14, -142); ctx.moveTo(34, -170); ctx.lineTo(34, -142); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// muka merah karena ngeden (dipanggil setelah tokoh digambar). (hx,hy) = pusat kepala dunia, hr = jari-jari
function mukaMerah(ctx, hx, hy, hr, k, t) {
  if (k <= 0) return; ctx.save(); circle(ctx, hx, hy, hr * .97); ctx.clip();
  const g = ctx.createRadialGradient(hx, hy + hr * .25, hr * .2, hx, hy, hr); g.addColorStop(0, `rgba(240,60,50,${.55 * k})`); g.addColorStop(1, `rgba(220,40,40,${.3 * k})`);
  ctx.fillStyle = g; ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2); ctx.restore();
  // garis tegang di samping kepala
  ctx.save(); ctx.globalAlpha = k; ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const a = -.9 + i * .45, j = Math.sin(t * 40 + i) * 3; ctx.beginPath(); ctx.moveTo(hx + sd * (hr * 1.15 + j) * Math.cos(a), hy + (hr * 1.15) * Math.sin(a)); ctx.lineTo(hx + sd * (hr * 1.4 + j) * Math.cos(a), hy + (hr * 1.4) * Math.sin(a)); ctx.stroke(); }
  ctx.restore();
}

// ===== KAMAR MANDI (dinding keramik datar). Satu skala.
function kamarMandiBG(ctx, t, cam) {
  const P = TSP; applyCam(ctx, cam, 1);
  ctx.fillStyle = P.tile; ctx.fillRect(-2000, -2000, 5000, 3460);
  ctx.strokeStyle = P.tileLn; ctx.lineWidth = 5;
  for (let y = -2000; y < 1460; y += 150) { ctx.beginPath(); ctx.moveTo(-2000, y); ctx.lineTo(3000, y); ctx.stroke(); }
  for (let x = -2000; x < 3000; x += 150) { ctx.beginPath(); ctx.moveTo(x, -2000); ctx.lineTo(x, 1460); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let y = -2000; y < 1460; y += 150) for (let x = -2000; x < 3000; x += 150) { ctx.fillRect(x + 14, y + 14, 40, 8); }
  ctx.fillStyle = P.tile2; ctx.fillRect(-2000, 1100, 5000, 30);
  ctx.fillStyle = P.floorT; ctx.fillRect(-2000, 1460, 5000, 1500); ctx.strokeStyle = 'rgba(40,90,120,.25)'; for (let x = -2000; x < 3000; x += 180) { ctx.beginPath(); ctx.moveTo(x, 1460); ctx.lineTo(x - 300, 2900); ctx.stroke(); }
  line(ctx, -2000, 1460, 3000, 1460, 8, P.cupLn);
  // shower di kanan atas
  ctx.save(); ctx.lineCap = 'round'; line(ctx, 960, -200, 960, 360, 22, '#b9c4d4'); line(ctx, 960, 360, 880, 420, 22, '#b9c4d4');
  ellipse(ctx, 850, 440, 70, 30, -.5); fillStroke(ctx, '#dfe6ee', 7); ctx.restore();
  // ember + gayung kecil di lantai kiri
  rrect(ctx, 40, 1290, 250, 230, [10, 10, 40, 40]); fillStroke(ctx, '#4fb0e8', 7); ellipse(ctx, 165, 1290, 125, 24); fillStroke(ctx, '#7fd0ff', 6);
}
// GANTUNGAN TEMPEL (cangkir karet + kait) tampak depan + handuk. (x,y) = pusat cangkir.
// o: { t, pull 0..1 (ditarik: kubah memanjang, kait turun), pry 0..1 (pinggir dicungkil), off 0..1 (copot, jatuh), towel (default true), face }
function drawGantunganTempel(ctx, x, y, s = 1, o = {}) {
  const P = TSP, t = o.t || 0, pull = clamp(o.pull || 0), pry = clamp(o.pry || 0), off = clamp(o.off || 0);
  ctx.save(); ctx.translate(x, y + off * off * 900); ctx.rotate(off * .9); ctx.scale(s, s);
  // bayangan cangkir di dinding
  if (off < .05) { ellipse(ctx, 8, 10, 112, 112); ctx.fillStyle = 'rgba(30,60,90,.16)'; ctx.fill(); }
  // cangkir karet: lingkaran bening, pinggir kiri terangkat saat dicungkil
  ctx.save(); ctx.translate(-104, 0); ctx.rotate(-pry * .08); ctx.translate(104, 0);
  circle(ctx, 0, 0, 104); ctx.fillStyle = P.cup; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = P.cupLn; ctx.stroke();
  circle(ctx, 0, 0, 104 - 18 - pull * 10); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(111,156,192,.6)'; ctx.stroke();
  ctx.save(); ellipse(ctx, -36, -40, 30, 12, -.6); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); ctx.restore();
  if (pry > 0) { ctx.beginPath(); ctx.arc(0, 0, 106, Math.PI * .75, Math.PI * 1.25); ctx.lineWidth = 10 * pry; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke(); }
  // batang + kait (memanjang saat ditarik)
  const st = 30 + pull * 40; rrect(ctx, -22, -22, 44, 44, 12); fillStroke(ctx, P.hook, 6);
  rrect(ctx, -12, 10, 24, st, 8); fillStroke(ctx, P.hook, 5);
  ctx.beginPath(); ctx.moveTo(0, 10 + st); ctx.lineTo(0, 30 + st); ctx.arc(-26, 30 + st, 26, 0, Math.PI, false); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = P.hook; ctx.stroke();
  if (o.face) propFace(ctx, 0, -48, 78, o.face, { t });
  // handuk tergantung di kait
  if (o.towel !== false) { const hy = 30 + st + 20, sw = Math.sin(t * 2) * .03 + pull * .02;
    ctx.save(); ctx.translate(-26, hy); ctx.rotate(sw);
    const tw = () => { ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-150, 30, -170, 420); ctx.lineTo(170, 420); ctx.quadraticCurveTo(150, 30, 14, 0); ctx.closePath(); };
    tw(); ctx.fillStyle = P.towel; ctx.fill(); ctx.save(); tw(); ctx.clip(); ctx.fillStyle = P.towelSt; ctx.fillRect(-200, 330, 400, 22); ctx.fillRect(-200, 366, 400, 12); ctx.fillStyle = 'rgba(120,40,10,.15)'; ctx.fillRect(40, 0, 200, 440); ctx.restore(); tw(); fillStroke(ctx, null, 6);
    ctx.restore(); }
  ctx.restore();
  ctx.restore();
}
// sepia + vinyet untuk kilas balik (koordinat layar)
function kilasBalik(ctx, k) {
  if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k;
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#f3d8a8'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createRadialGradient(W / 2, H * .45, H * .3, W / 2, H * .45, H * .75); g.addColorStop(0, 'rgba(90,50,10,0)'); g.addColorStop(1, 'rgba(70,40,10,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
// ===== GELAS TEMPAT SENDOK di meja. (x,y) = tengah dasar. o: { n sendok (default 3), take 0..1 (sendok pertama sudah diambil) }
function drawGelasSendok(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const n = o.n == null ? 3 : o.n; for (let i = 0; i < n; i++) { if (i === 0 && o.take) continue; const a = -1.75 + i * .22; drawSendokMakan(ctx, Math.cos(a) * 250, -40 + Math.sin(a) * 250, .8, a + Math.PI); }
  ellipse(ctx, 0, 4, 66, 9); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill();
  const b = () => { ctx.beginPath(); ctx.moveTo(-58, -150); ctx.lineTo(58, -150); ctx.lineTo(48, -8); ctx.quadraticCurveTo(46, 0, 36, 0); ctx.lineTo(-36, 0); ctx.quadraticCurveTo(-46, 0, -48, -8); ctx.closePath(); };
  b(); ctx.fillStyle = '#7fc8a9'; ctx.fill(); ctx.save(); b(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-44, -140, 12, 130); ctx.fillStyle = '#fff6e0'; ctx.fillRect(-60, -100, 120, 16); ctx.restore(); b(); fillStroke(ctx, null, 6);
  ctx.restore();
}

// ---------- Aset episode "Goreng ikan meletup" (30-11-2026) ----------
// Aturan v6: SATU fungsi per benda, palet IKP terkunci, tata letak IKL terkunci.
// Ikan mentah basah -> dilap kering -> digoreng = SATU fungsi drawIkan (opsi wet, fry), supaya ikan yang sama nyambung antar shot.
const IKP = {
  helm: '#e5392f', helmDk: '#a8231c', helmHi: '#ff7a66', stripe: '#fffaf0', visor: 'rgba(130,205,255,.38)',
  fish: '#9db4cb', fishBack: '#5d7792', fishBelly: '#eef3f8', fishFin: '#7d97b2', fried: '#cf8434', friedDk: '#8f4d1a', friedHi: '#f2bb62',
  drop: '#8fd3ff', dropDk: '#3d9be0', oil: '#f4b83c', oilHi: '#ffe08a', oilDeep: '#d98a1e',
  bottle: 'rgba(255,214,70,.92)', bottleDk: '#d9a21a', cap: '#2fa35b', labelBg: '#fff7e0',
  tisu: '#fffdf7', tisuDk: '#e7e1d2', tisuWet: 'rgba(110,170,225,.45)', box: '#ff9ad0', boxDk: '#d8649e',
  phone: '#2b2f3a', screen: '#dff1ff', rec: '#ff3b3b',
  hall: '#2c2540', hallLt: '#4a3f68', jamb: '#c98f55', jambDk: '#93613a', wall: '#ffd98f',
  wood: '#c68a55', woodDk: '#8a5a34', metal: '#cfd6e3', tape: '#b9bfcc',
  basin: '#4fb3e8', basinDk: '#2b7fb8', water: 'rgba(120,200,255,.75)', plate: '#f7f9fc', plateRim: '#7fb6e6',
};
// Tata letak dapur (terkunci). Tokoh di belakang meja (y = 1500, s 600), meja 1330. Wajan di tengah, piring ikan di kiri, botol minyak di kanan.
const IKL = { top: 1330, back: 1500, stove: [600, 1330], wok: [600, 1127], wokS: .82, plate: [180, 1330], bottle: [-10, 1330], tisu: [-130, 1330],
  basin: [-520, 1330], fridge: -880, budi: 1010, budiFar: 1060, ibu: 930, rani: -300 };

// ===== HELM MOTOR (topi kustom drawStick: o.hat = hatHelm). Full face, kaca transparan; wajah tetap terlihat di balik kaca.
// o.visor (opsi drawStick): 1 = kaca turun (default), 0 = kaca dinaikkan.
function hatHelm(ctx, hx, hy, hr, lw, o) {
  const R = hr * 1.17, cy = hy - hr * .05, vz = o.visor == null ? 1 : o.visor;
  const open = () => { ctx.roundRect(hx - hr * .8, hy - hr * .5, hr * 1.6, hr * 1.3, hr * .32); };
  const shell = () => { ctx.beginPath(); ctx.arc(hx, cy, R, 0, TAU); open(); };
  shell(); ctx.fillStyle = IKP.helm; ctx.fill('evenodd');
  ctx.save(); shell(); ctx.clip('evenodd');
  ctx.fillStyle = IKP.stripe; ctx.fillRect(hx - hr * .16, cy - R - .01, hr * .32, R * .62);
  ctx.fillStyle = 'rgba(60,10,20,.22)'; ctx.beginPath(); ctx.arc(hx + hr * .45, cy + hr * .1, R, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, hx - hr * .55, cy - hr * .7, hr * .3, hr * .12, -.6); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(hx, cy, R, 0, TAU); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); open(); ctx.lineWidth = lw; ctx.stroke();
  // ventilasi dagu
  for (const dx of [-.22, 0, .22]) line(ctx, hx + dx * hr, hy + hr * .92, hx + dx * hr, hy + hr * 1.02, lw * .8);
  if (vz > .02) { // kaca: transparan biru, kilau putih
    ctx.save(); ctx.globalAlpha = vz; ctx.beginPath(); ctx.roundRect(hx - hr * .9, hy - hr * .58, hr * 1.8, hr * 1.22, hr * .34); ctx.fillStyle = IKP.visor; ctx.fill();
    ctx.lineWidth = lw * .9; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx - hr * .62, hy - hr * .38); ctx.lineTo(hx - hr * .3, hy - hr * .38); ctx.lineWidth = lw * 1.2; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  } else { ctx.beginPath(); ctx.roundRect(hx - hr * .9, hy - hr * 1.02, hr * 1.8, hr * .3, hr * .14); ctx.fillStyle = IKP.visor; ctx.fill(); ctx.lineWidth = lw * .9; ctx.strokeStyle = INK; ctx.stroke(); }
  circle(ctx, hx - hr * .98, hy - hr * .2, hr * .1); fillStroke(ctx, '#3a3d4a', lw * .7); circle(ctx, hx + hr * .98, hy - hr * .2, hr * .1); fillStroke(ctx, '#3a3d4a', lw * .7);
}

// ===== IKAN (tampak samping, kepala di KIRI). (x,y) = pusat badan, panjang ~260 px x s.
// o: { wet 0..1 (tetes + kilap), drip 0..1 (tetes jatuh), fry 0..1 (mentah -> kuning kecokelatan), face, t, rot, flip, dryShine 0..1 (kilap matte bersih) }
function drawIkan(ctx, x, y, s = 1, o = {}) {
  const P = IKP, t = o.t || 0, fr = clamp(o.fry || 0), wet = clamp(o.wet || 0), fl = o.flip || 1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * fl, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-128, 2); ctx.quadraticCurveTo(-96, -54, -4, -52); ctx.quadraticCurveTo(76, -48, 102, -8); ctx.lineTo(102, 8); ctx.quadraticCurveTo(76, 48, -4, 50); ctx.quadraticCurveTo(-96, 52, -128, 2); ctx.closePath(); };
  const cB = mixC(P.fish, P.fried, fr), cK = mixC(P.fishBack, P.friedDk, fr), cP = mixC(P.fishBelly, P.friedHi, fr), cF = mixC(P.fishFin, P.friedDk, fr);
  // ekor + sirip
  ctx.beginPath(); ctx.moveTo(96, 0); ctx.lineTo(152, -46); ctx.quadraticCurveTo(136, 0, 152, 46); ctx.closePath(); fillStroke(ctx, cF, 6);
  ctx.beginPath(); ctx.moveTo(-24, -48); ctx.quadraticCurveTo(10, -86, 52, -46); ctx.closePath(); fillStroke(ctx, cF, 5);
  ctx.beginPath(); ctx.moveTo(-10, 46); ctx.quadraticCurveTo(14, 70, 36, 44); ctx.closePath(); fillStroke(ctx, cF, 5);
  body(); ctx.fillStyle = cB; ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = cK; ctx.beginPath(); ctx.moveTo(-130, -2); ctx.quadraticCurveTo(-40, -30, 110, -6); ctx.lineTo(110, -60); ctx.lineTo(-130, -60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = cP; ctx.beginPath(); ctx.moveTo(-130, 14); ctx.quadraticCurveTo(-30, 26, 110, 8); ctx.lineTo(110, 60); ctx.lineTo(-130, 60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = fr > .5 ? 'rgba(90,40,10,.35)' : 'rgba(40,60,90,.25)'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(-50 + i * 26 + (j % 2) * 13, -24 + j * 22, 11, -1.2, 1.2); ctx.stroke(); }
  if (fr > .45) { const r = rng(5); ctx.fillStyle = `rgba(110,50,10,${(fr - .45) * .9})`; for (let i = 0; i < 16; i++) { ellipse(ctx, -110 + r() * 210, -40 + r() * 80, 6 + r() * 10, 3 + r() * 5, r() * 3); ctx.fill(); } }
  ctx.restore();
  body(); fillStroke(ctx, null, 7);
  ctx.beginPath(); ctx.arc(-66, 2, 40, -1.1, 1.1); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();   // insang
  if (!o.face) { circle(ctx, -98, -12, 12); fillStroke(ctx, fr > .5 ? '#f4efe4' : '#ffffff', 4); circle(ctx, -100, -12, 5); ctx.fillStyle = INK; ctx.fill(); }
  // kilap basah + tetes yang menempel
  if (wet > 0) {
    ctx.save(); ctx.globalAlpha = wet;
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-70, -36); ctx.quadraticCurveTo(-20, -46, 40, -38); ctx.stroke();
    for (const [dx, dy, r] of [[-40, -18, 9], [6, -30, 7], [40, 4, 10], [-6, 14, 8], [70, -20, 6], [-74, 22, 7]]) { ellipse(ctx, dx, dy, r * .8, r); fillStroke(ctx, P.drop, 3, P.dropDk); circle(ctx, dx - r * .25, dy - r * .35, r * .25); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.restore();
  }
  if (o.dryShine > 0) { ctx.save(); ctx.globalAlpha = o.dryShine * .55; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -34); ctx.quadraticCurveTo(-10, -42, 30, -36); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  // tetes jatuh (koordinat dunia, selalu ke bawah)
  if (o.drip > 0) for (let i = 0; i < 4; i++) { const q = (t * 1.8 + i * .27) % 1, dx = x + (-70 + i * 46) * s; ctx.save(); ctx.globalAlpha = (1 - q) * clamp(o.drip); ellipse(ctx, dx, y + (48 + q * 150) * s, 7 * s, 10 * s); fillStroke(ctx, P.drop, 3, P.dropDk); ctx.restore(); }
  if (o.face) propFace(ctx, x - 78 * s * fl * Math.cos(o.rot || 0), y - 6 * s - 78 * s * fl * Math.sin(o.rot || 0), 70 * s, o.face, { t, rot: o.rot || 0 });
}

// ===== SUTIL bergagang panjang (gagang disambung gagang sapu + lakban). (x,y) = pusat daun sutil; rot = arah gagang; len = panjang gagang (px, sebelum skala)
function drawSutilPanjang(ctx, x, y, s = 1, rot = 0, len = 380) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 40, 0, len, 0, 20, INK); line(ctx, 40, 0, len * .45, 0, 11, IKP.woodDk); line(ctx, len * .45, 0, len, 0, 11, '#e9d8a6');
  if (len > 300) { rrect(ctx, len * .4, -14, 46, 28, 6); fillStroke(ctx, IKP.tape, 5); line(ctx, len * .4 + 14, -12, len * .4 + 14, 12, 3, 'rgba(255,255,255,.7)'); }
  ctx.beginPath(); ctx.moveTo(48, -10); ctx.lineTo(-30, -44); ctx.quadraticCurveTo(-62, -42, -62, 0); ctx.quadraticCurveTo(-62, 42, -30, 44); ctx.lineTo(48, 10); ctx.closePath(); fillStroke(ctx, IKP.metal, 6);
  for (const dy of [-18, 0, 18]) line(ctx, -40, dy, 0, dy * .7, 5, 'rgba(34,28,34,.55)');
  ctx.restore();
}
const sutilEnd = (x, y, s, rot, len) => [x + Math.cos(rot) * len * s, y + Math.sin(rot) * len * s];

// ===== BOTOL MINYAK GORENG. (x,y) = tengah dasar. o: { rot, label ('BARU'), face, t, shine (kilau label) }
function drawBotolGoreng(ctx, x, y, s = 1, o = {}) {
  const P = IKP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 80, 12); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const b = () => { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-84, 0, -84, -26); ctx.lineTo(-84, -200); ctx.quadraticCurveTo(-84, -240, -40, -262); ctx.lineTo(-28, -300); ctx.lineTo(28, -300); ctx.lineTo(40, -262); ctx.quadraticCurveTo(84, -240, 84, -200); ctx.lineTo(84, -26); ctx.quadraticCurveTo(84, 0, 70, 0); ctx.closePath(); };
  b(); ctx.fillStyle = P.bottle; ctx.fill(); shadeShape(ctx, b, 1, .14, .3, [-84, -300, 168, 300]);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; rrect(ctx, -66, -220, 16, 180, 8); ctx.fill();
  b(); fillStroke(ctx, null, 7);
  rrect(ctx, -32, -336, 64, 40, 8); fillStroke(ctx, P.cap, 6);
  rrect(ctx, -70, -186, 140, 112, 14); fillStroke(ctx, P.labelBg, 5);
  text(ctx, 'MINYAK', 0, -152, 30, '#e5392f', INK, 0); text(ctx, o.label || 'GORENG', 0, -108, o.label ? 34 : 26, o.label ? '#2fa35b' : INK, INK, 0);
  ctx.restore();
  if (o.face) propFace(ctx, x, y - 40 * s, 90 * s, o.face, { t: o.t || 0 });
}
// mulut botol di koordinat dunia (untuk aliran minyak saat menuang)
const botolMulut = (x, y, s, rot) => [x + Math.sin(rot) * 336 * s, y - Math.cos(rot) * 336 * s];

// ===== TISU. Lembar tisu kusut. (x,y) = pusat. o: { rot, wet 0..1 (bercak basah), fold }
function drawTisu(ctx, x, y, s = 1, o = {}) {
  const P = IKP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  const b = () => path(ctx, [[-92, -70], [-40, -84], [10, -72], [70, -86], [94, -30], [86, 30], [96, 78], [30, 86], [-30, 74], [-90, 86], [-98, 20], [-86, -24]]);
  b(); ctx.fillStyle = P.tisu; ctx.fill();
  ctx.strokeStyle = P.tisuDk; ctx.lineWidth = 3; for (const [a, b2, c, d] of [[-60, -40, 20, -10], [-30, 30, 40, 50], [10, -50, 60, 0]]) { ctx.beginPath(); ctx.moveTo(a, b2); ctx.lineTo(c, d); ctx.stroke(); }
  if (o.wet > 0) { ctx.save(); b(); ctx.clip(); ctx.fillStyle = P.tisuWet; ctx.globalAlpha = clamp(o.wet); for (const [dx, dy, r] of [[-30, -10, 46], [30, 24, 40], [40, -40, 26], [-50, 46, 24]]) { ellipse(ctx, dx, dy, r, r * .8, .4); ctx.fill(); } ctx.restore(); }
  b(); fillStroke(ctx, null, 5);
  ctx.restore();
}
// Kotak tisu dengan lembar menyembul. (x,y) = tengah dasar.
function drawKotakTisu(ctx, x, y, s = 1, o = {}) {
  const P = IKP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 110, 12); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const b = () => rrect(ctx, -100, -110, 200, 110, 14); b(); ctx.fillStyle = P.box; ctx.fill(); shadeShape(ctx, b, 1, .16, .3, [-100, -110, 200, 110]); b(); fillStroke(ctx, null, 6);
  for (const cx of [-50, 0, 50]) { circle(ctx, cx, -55, 14); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-40, -110); ctx.quadraticCurveTo(-30, -190, 6, -176); ctx.quadraticCurveTo(30, -210, 44, -110); ctx.closePath(); fillStroke(ctx, P.tisu, 5);
  ctx.restore();
}

// ===== LETUPAN MINYAK (kartun): bintang ledak + tetes minyak terlempar melengkung. k 0..1 = umur letupan.
// o: { seed, s (skala), n (jumlah tetes), up (arah condong ke atas), col }
function letupan(ctx, x, y, k, o = {}) {
  if (k <= 0 || k >= 1) return; const s = o.s || 1, R = rng(o.seed || 3), n = o.n || 7;
  const pk = k < .18 ? backOut(k / .18) : 1 - easeIn((k - .18) / .82);
  if (pk > .02) { ctx.save(); ctx.globalAlpha = clamp(pk); burst(ctx, x, y, 70 * s * pk, 10, k < .1 ? '#fffbe0' : IKP.oilHi, (o.seed || 3) + 1, .5); ctx.restore(); }
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (R() - .5) * 2.4 * (o.up == null ? 1 : o.up), v = (380 + R() * 420) * s, tt = k * .9;
    const px = x + Math.cos(a) * v * tt, py = y + Math.sin(a) * v * tt + 900 * s * tt * tt, r = (9 + R() * 9) * s;
    ctx.save(); ctx.globalAlpha = clamp(1.4 - k * 1.3); ctx.translate(px, py); ctx.rotate(Math.atan2(Math.sin(a) * v + 1800 * s * tt, Math.cos(a) * v) + Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(0, -r * 1.6); ctx.quadraticCurveTo(r, -r * .2, 0, r); ctx.quadraticCurveTo(-r, -r * .2, 0, -r * 1.6); ctx.closePath(); fillStroke(ctx, o.col || IKP.oil, Math.max(2, 3 * s));
    ctx.restore();
  }
}
// Daftar letupan di wajan. list = [[waktu, dx, dy, seed, skala], ...]; (x,y) = pusat bibir wajan.
function letupWajan(ctx, t, list, x, y, s = 1, dur = .75) {
  for (const [te, dx, dy, seed, sc] of list) { const k = (t - te) / dur; if (k > 0 && k < 1) letupan(ctx, x + dx * s, y + (dy || 0) * s, k, { seed, s: s * (sc || 1) }); }
}

// ===== PONSEL MEREKAM (status). (x,y) = pusat. o: { t, screen (fn(ctx) di ruang layar 0..200 x 0..380), status 0..1 (bar status + label), rec }
function drawHPRekam(ctx, x, y, s = 1, rot = 0, o = {}) {
  const P = IKP, t = o.t || 0; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -116, -210, 232, 420, 30); fillStroke(ctx, P.phone, 7);
  ctx.save(); rrect(ctx, -100, -190, 200, 380, 16); ctx.clip(); ctx.fillStyle = P.screen; ctx.fillRect(-100, -190, 200, 380);
  if (o.screen) { ctx.save(); ctx.translate(-100, -190); o.screen(ctx); ctx.restore(); }
  if (o.rec !== false && (t * 1.6) % 1 < .65) { circle(ctx, -70, -160, 10); ctx.fillStyle = P.rec; ctx.fill(); }
  if (o.rec !== false) text(ctx, 'REC', -30, -158, 22, '#fff', INK, 5);
  const st = clamp(o.status || 0);
  if (st > 0) { for (let i = 0; i < 3; i++) { rrect(ctx, -90 + i * 62, -182, 56, 7, 3); ctx.fillStyle = i === 0 ? '#fff' : 'rgba(255,255,255,.45)'; ctx.fill(); }
    ctx.save(); ctx.translate(0, 150); const sc = backOut(st); ctx.scale(sc, sc); rrect(ctx, -84, -26, 168, 52, 26); fillStroke(ctx, '#25c15a', 5); text(ctx, 'STATUS', 0, 1, 28, '#fff', INK, 0); ctx.restore(); }
  ctx.restore();
  circle(ctx, 0, -200, 5); ctx.fillStyle = '#555'; ctx.fill();
  ctx.restore();
}

// ===== PINTU DAPUR untuk adegan mengintip. Ruang dunia: kusen kiri x 450..540, lubang pintu 540..1000, lantai 1700.
function pintuIntipBG(ctx, t, cam) {
  const P = IKP; applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, -400, 0, 1700); g.addColorStop(0, '#ffe9ad'); g.addColorStop(1, '#ffd27a'); ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 5000, 5000);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let y = -300; y < 1700; y += 120) for (let x = -1200 + ((y / 120) % 2) * 60; x < 2400; x += 120) { circle(ctx, x, y, 7); ctx.fill(); }
  // lorong gelap di balik pintu
  const hg = ctx.createLinearGradient(540, 0, 1000, 0); hg.addColorStop(0, P.hall); hg.addColorStop(1, P.hallLt); ctx.fillStyle = hg; ctx.fillRect(540, 200, 460, 1500);
  ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(640, 260, 300, 900);
  ctx.fillStyle = '#3a3150'; ctx.fillRect(540, 1600, 460, 100);
  // kusen kanan + atas
  rrect(ctx, 1000, 160, 90, 1560, 8); fillStroke(ctx, P.jamb, 7); rrect(ctx, 450, 140, 640, 80, 8); fillStroke(ctx, P.jamb, 7);
  ctx.fillStyle = '#e9c27a'; ctx.fillRect(-2000, 1700, 5000, 1000); line(ctx, -2000, 1700, 3000, 1700, 8);
}
// Penutup depan: dinding kiri + kusen kiri (digambar SETELAH tokoh yang mengintip).
function pintuIntipFG(ctx) {
  const P = IKP, g = ctx.createLinearGradient(0, -400, 0, 1700); g.addColorStop(0, '#ffe9ad'); g.addColorStop(1, '#ffd27a');
  ctx.fillStyle = g; ctx.fillRect(-2000, -2000, 2450, 3700);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let y = -300; y < 1700; y += 120) for (let x = -1200 + ((y / 120) % 2) * 60; x < 450; x += 120) { circle(ctx, x, y, 7); ctx.fill(); }
  rrect(ctx, 450, 160, 90, 1560, 8); fillStroke(ctx, P.jamb, 7); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(518, 170, 18, 1540);
  ctx.fillStyle = '#e9c27a'; ctx.fillRect(-2000, 1700, 2540, 1000); line(ctx, -2000, 1700, 540, 1700, 8);
}

// ===== DUNIA MIKRO: penampang minyak panas di wajan (ruang LAYAR). o: { heat 0..1, t, surf (y permukaan) }
function mikroMinyakBG(ctx, t, o = {}) {
  const P = IKP, sy = o.surf || 520, h = clamp(o.heat == null ? 1 : o.heat);
  let g = ctx.createLinearGradient(0, 0, 0, sy); g.addColorStop(0, '#3b2a3a'); g.addColorStop(1, '#6a4a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, sy);
  g = ctx.createLinearGradient(0, sy, 0, H); g.addColorStop(0, P.oilHi); g.addColorStop(.35, P.oil); g.addColorStop(1, P.oilDeep); ctx.fillStyle = g; ctx.fillRect(0, sy, W, H - sy);
  ctx.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = sy + Math.sin(x * .02 + t * 3) * 8; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  const r = rng(13); for (let i = 0; i < 22; i++) { const bx = r() * W, sp = .3 + r() * .5, q = (t * sp + r()) % 1, by = H - 120 - q * (H - 140 - sy); circle(ctx, bx + Math.sin(t * 2 + i) * 10, by, (4 + r() * 10) * (.5 + h * .5)); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${.6 * (1 - q * .7)})`; ctx.stroke(); }
  // dasar wajan panas
  ctx.beginPath(); ctx.moveTo(-40, H - 60); ctx.quadraticCurveTo(W / 2, H - 230, W + 40, H - 60); ctx.lineTo(W + 40, H + 40); ctx.lineTo(-40, H + 40); ctx.closePath(); fillStroke(ctx, '#33343f', 10);
  if (h > 0) { ctx.save(); ctx.globalAlpha = h * (.75 + .25 * Math.sin(t * 8)); ctx.beginPath(); ctx.moveTo(-40, H - 60); ctx.quadraticCurveTo(W / 2, H - 230, W + 40, H - 60); ctx.lineWidth = 22; ctx.strokeStyle = '#ff6a2a'; ctx.stroke(); ctx.restore(); }
}
// Termometer minyak: tanda 100° (air mendidih) dan 160°+ (minyak goreng). (x,y) = bola bawah. o: { level 0..1, mark100 0..1, markOil 0..1 }
function drawTermoMinyak(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const Ht = 620, lv = clamp(o.level || 0);
  rrect(ctx, -34, -Ht - 30, 68, Ht + 40, 34); fillStroke(ctx, '#ffffff', 7);
  rrect(ctx, -16, -Ht * lv - 4, 32, Ht * lv + 20, 16); ctx.fillStyle = '#ff4a3a'; ctx.fill();
  circle(ctx, 0, 30, 58); fillStroke(ctx, '#ff4a3a', 7);
  const mk = (f, lbl, sub, k, col) => { if (k <= 0) return; const yy = -Ht * f; ctx.save(); ctx.globalAlpha = clamp(k); line(ctx, 34, yy, 74, yy, 7); ctx.translate(86, yy); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
    text(ctx, lbl, 0, -10, 76, col, INK, 13, 'Poppins', 700, 'left'); text(ctx, sub, 0, 50, 38, '#fff', INK, 8, 'Poppins', 700, 'left'); ctx.restore(); };
  mk(.5, '100°', 'AIR MENDIDIH', o.mark100 || 0, '#8fd3ff'); mk(.86, '160°+', 'MINYAK GORENG', o.markOil || 0, '#ffd23a');
  ctx.restore();
}
// Sendok makan berisi air. (x,y) = pusat cekung sendok; rot = arah gagang.
function drawSendokAir(ctx, x, y, s = 1, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line(ctx, 60, 0, 330, 0, 28, INK); line(ctx, 60, 0, 330, 0, 16, IKP.metal);
  ellipse(ctx, 0, 0, 92, 58); fillStroke(ctx, IKP.metal, 7);
  if ((o.water == null ? 1 : o.water) > 0) { ellipse(ctx, -4, 2, 74 * (o.water == null ? 1 : o.water), 42 * (o.water == null ? 1 : o.water)); fillStroke(ctx, IKP.drop, 4, IKP.dropDk); ellipse(ctx, -26, -12, 20, 8, -.3); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
}
// Baskom cuci ikan berisi air. (x,y) = tengah dasar. o: { t, slosh 0..1 }
function drawBaskomAir(ctx, x, y, s = 1, o = {}) {
  const P = IKP, t = o.t || 0, sl = o.slosh || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 170, 16); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  ellipse(ctx, 0, -120, 170, 36); fillStroke(ctx, P.basinDk, 7);
  ctx.save(); ellipse(ctx, 0, -120, 160, 30); ctx.clip(); ctx.fillStyle = P.water; ctx.fillRect(-200, -132 + Math.sin(t * 9) * 6 * sl, 400, 80);
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(Math.sin(t * 3 + i) * 40, -116, 30 + i * 30 + sl * 20 * Math.sin(t * 7 + i), 6 + i * 3, 0, 0, TAU); ctx.stroke(); } ctx.restore();
  const b = () => { ctx.beginPath(); ctx.moveTo(-170, -120); ctx.quadraticCurveTo(-158, 0, -80, 0); ctx.lineTo(80, 0); ctx.quadraticCurveTo(158, 0, 170, -120); ctx.ellipse(0, -120, 170, 36, 0, 0, Math.PI, false); ctx.closePath(); };
  b(); ctx.fillStyle = P.basin; ctx.fill(); shadeShape(ctx, b, 1, .18, .3, [-170, -156, 340, 156]); b(); fillStroke(ctx, null, 7);
  ctx.restore();
}
// Piring ikan (datar, lonjong). (x,y) = tengah dasar.
function drawPiringIkan(ctx, x, y, s = 1, o = {}) {
  const P = IKP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 190, 20); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-186, -24); ctx.quadraticCurveTo(-160, 6, 0, 6); ctx.quadraticCurveTo(160, 6, 186, -24); ctx.closePath(); fillStroke(ctx, P.plate, 6);
  ellipse(ctx, 0, -24, 186, 34); fillStroke(ctx, P.plate, 6); ellipse(ctx, 0, -24, 150, 24); ctx.strokeStyle = P.plateRim; ctx.lineWidth = 6; ctx.stroke();
  if (o.puddle > 0) { ctx.save(); ctx.globalAlpha = clamp(o.puddle); ellipse(ctx, 10, -20, 120, 16); ctx.fillStyle = 'rgba(120,200,255,.6)'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}

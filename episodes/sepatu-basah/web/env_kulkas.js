// ---------- Aset episode "Kulkas diputar ke angka paling dingin biar awet" (11-12-2026) ----------
// Aturan v6: SATU fungsi per benda (kulkas, sawi, kaleng soda, telur, sel sayur), palet KKP terkunci, tata letak KKL terkunci.
// Latar: kitchenBG (env_home, flat) + kulkas besar berdiri di lantai, tokoh berdiri di depan meja dapur.
const KKP = {
  body: '#eaf7fb', bodySh: '#c3e2ec', door: '#f4fbfd', doorSh: '#cfe9f1', strip: '#27324d', handle: '#56627f',
  inside: '#fbfdff', insideSh: '#dcecf3', shelf: '#a6d8cf', drawer: 'rgba(190,230,240,.45)', drawerLn: '#7fb7c8',
  frost: '#e9f7ff', frostDk: '#9fd2ef', ice: '#bfe6ff', iceDk: '#5aa9e0',
  dial: '#f7f4ee', dialArc0: '#bfe6ff', dialArc1: '#1f6fd0', dialPtr: '#e8453c', ok: '#5fcf6e', bad: '#ff5a3c',
  leaf: '#4fb848', leafDk: '#2f8a3a', leafHi: '#8fe07a', stalk: '#e9f5d6', stalkDk: '#b9d69c',
  leafFrz: '#9fd8d0', leafLimp: '#6f8f3e', leafRot: '#7a6a2e', water: 'rgba(120,200,255,.75)', waterDk: '#3d9be0',
  can: '#e5392f', canDk: '#a8231d', canTop: '#d7dde6', canTopDk: '#9aa3b2', foam: '#c98a4a', foamHi: '#f3d7a8',
  egg: '#fbefdc', eggSh: '#e3cba7', tray: '#9fd1e6',
  cellWall: '#5fbf4f', cellWallDk: '#2f8a3a', cellIn: 'rgba(170,225,255,.9)', chloro: '#3aa24a', tissue: '#dff5d6', tissueDk: '#bfe6b2',
  tag: '#fff6d8', tagDk: '#c9921a', gold: '#ffd23a',
};
// Tata letak (terkunci). Kulkas berdiri di lantai, pusat bawah (fx, fy). Tokoh berdiri: kaki y = feet.
const KKL = { floor: 1400, feet: 1560, fx: 320, fy: 1500, fs: .82, budi: 640, rani: 930, ibu: 640, clock: [700, 760] };
// Geometri kulkas lokal (skala 1): lebar 400, tinggi 700. Pintu freezer -700..-500, panel tombol -500..-420, ruang kulkas -420..-20.
const KG = { w: 400, h: 700, fz0: -700, fz1: -505, st0: -500, st1: -420, in0: -415, in1: -22, dial: [95, -460], dialR: 34,
  shelf1: -300, shelf2: -200, drawer0: -180, drawer1: -30, eggs: [-150, -300], can: [110, -300], sawi: [-140, -105] };
// Titik dunia dari koordinat lokal kulkas.
const kW = (lx, ly) => [KKL.fx + lx * KKL.fs, KKL.fy + ly * KKL.fs];
const DIAL_A = v => -2.35 + (clamp(v, 1, 7) - 1) / 6 * 4.7;   // angka 1..7 -> sudut jarum

// ===== KULKAS (satu fungsi). o: { t, door 0..1 (pintu bawah terbuka, engsel kiri), dial 1..7, frost 0..1 (bunga es di dalam), frostOut 0..1 (es di luar),
//   mood 'happy'|'shiver'|'tired'|'calm'|'kaget', look, run 0..1 (mesin menderu), shake, sawi {...opsi drawSawi} | null, sawiPos [lx,ly], sawiS,
//   eggs {crack 0..1} | null, can {...opsi drawKaleng} | null, inside (callback lokal setelah isi), dialGlow 0..1 }
function drawKulkasK(ctx, o = {}) {
  const P = KKP, G = KG, t = o.t || 0, door = clamp(o.door || 0), fr = clamp(o.frost || 0), fo = clamp(o.frostOut || 0), x0 = -G.w / 2;
  ctx.save(); ctx.translate(KKL.fx, KKL.fy); ctx.scale(KKL.fs, KKL.fs);
  if (o.shake) ctx.translate(Math.sin(t * 61) * o.shake, Math.cos(t * 47) * o.shake * .5);
  if (o.run) { const k = o.run; ctx.translate(Math.sin(t * 90) * 1.6 * k, 0); }
  ellipse(ctx, 0, 8, 240, 22); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  // badan
  const body = () => rrect(ctx, x0, -G.h, G.w, G.h, 36);
  body(); const bg = ctx.createLinearGradient(x0, 0, -x0, 0); bg.addColorStop(0, P.body); bg.addColorStop(1, P.bodySh); ctx.fillStyle = bg; ctx.fill(); body(); fillStroke(ctx, null, 9);
  // kaki
  for (const sx of [-150, 150]) { rrect(ctx, sx - 20, -8, 40, 16, 5); fillStroke(ctx, P.handle, 5); }
  // pintu freezer + wajah
  rrect(ctx, x0 + 14, G.fz0 + 14, G.w - 28, G.fz1 - G.fz0 - 14, 24); const dg = ctx.createLinearGradient(x0, 0, -x0, 0); dg.addColorStop(0, P.door); dg.addColorStop(1, P.doorSh); ctx.fillStyle = dg; ctx.fill(); fillStroke(ctx, null, 7);
  rrect(ctx, x0 + 34, G.fz0 + 60, 16, 100, 8); fillStroke(ctx, P.handle, 5);
  kulkasFace(ctx, 20, G.fz0 + 108, o.mood || 'happy', t, o.look || 0, clamp(fo + fr * .5));
  // panel tombol
  rrect(ctx, x0 + 14, G.st0, G.w - 28, G.st1 - G.st0, 14); fillStroke(ctx, P.strip, 6);
  if (o.run) { circle(ctx, -120, (G.st0 + G.st1) / 2, 11); ctx.fillStyle = `rgba(120,255,140,${.55 + .45 * Math.abs(Math.sin(t * 6))})`; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  drawDialK(ctx, G.dial[0], G.dial[1], G.dialR, o.dial == null ? 4 : o.dial, o.dialGlow || 0);
  // ruang kulkas
  const lx0 = x0 + 14, lw = G.w - 28, ly0 = G.in0, ly1 = G.in1;
  if (door > .01) {
    rrect(ctx, lx0, ly0, lw, ly1 - ly0, 18); const ig = ctx.createLinearGradient(0, ly0, 0, ly1); ig.addColorStop(0, P.inside); ig.addColorStop(1, P.insideSh); ctx.fillStyle = ig; ctx.fill(); fillStroke(ctx, null, 6);
    ctx.save(); rrect(ctx, lx0, ly0, lw, ly1 - ly0, 18); ctx.clip();
    ctx.fillStyle = 'rgba(160,215,240,.25)'; ctx.fillRect(lx0, ly0, lw, 50);
    // lampu dalam
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const lg = ctx.createRadialGradient(0, ly0 + 10, 10, 0, ly0 + 10, 300); lg.addColorStop(0, 'rgba(255,250,220,.55)'); lg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = lg; ctx.fillRect(lx0, ly0, lw, 400); ctx.restore();
    for (const sy of [G.shelf1, G.shelf2]) { rrect(ctx, lx0 + 4, sy, lw - 8, 12, 5); fillStroke(ctx, P.shelf, 4); }
    // isi rak tengah: wadah lauk + botol air
    rrect(ctx, -150, G.shelf2 - 62, 120, 62, 12); fillStroke(ctx, '#ffb36b', 5); rrect(ctx, -156, G.shelf2 - 74, 132, 18, 8); fillStroke(ctx, '#e8453c', 5);
    rrect(ctx, 40, G.shelf2 - 88, 46, 88, 12); fillStroke(ctx, 'rgba(160,215,250,.8)', 5); rrect(ctx, 52, G.shelf2 - 102, 22, 16, 4); fillStroke(ctx, '#2fa3e6', 4);
    rrect(ctx, 104, G.shelf2 - 60, 60, 60, 10); fillStroke(ctx, '#ffd34e', 5);
    // rak atas: telur + kaleng soda
    if (o.eggs !== null) drawTelurK(ctx, G.eggs[0], G.eggs[1], 1, Object.assign({ frost: fr }, o.eggs || {}));
    if (o.can !== null) drawKaleng(ctx, G.can[0], G.can[1], .95, Object.assign({ frost: fr, t }, o.can || {}));
    // laci sayur (belakang) + sawi + depan bening
    rrect(ctx, lx0 + 8, G.drawer0, lw - 16, G.drawer1 - G.drawer0, 12); ctx.fillStyle = 'rgba(200,235,245,.35)'; ctx.fill();
    if (o.sawi !== null) { const sp = o.sawiPos || G.sawi; drawSawi(ctx, sp[0], sp[1], o.sawiS || .58, Object.assign({ rot: Math.PI / 2, frozen: fr, t }, o.sawi || {})); }
    rrect(ctx, lx0 + 8, G.drawer0 + 40, lw - 16, G.drawer1 - G.drawer0 - 40, 12); ctx.fillStyle = P.drawer; ctx.fill(); fillStroke(ctx, null, 5, P.drawerLn);
    rrect(ctx, -40, G.drawer0 + 54, 80, 14, 7); fillStroke(ctx, '#fff', 4, P.drawerLn);
    if (o.inside) o.inside(ctx);
    // bunga es di dalam
    if (fr > 0) frostLayer(ctx, lx0, ly0, lw, ly1 - ly0, fr, t, [G.shelf1, G.shelf2, G.drawer0]);
    ctx.restore();
    // uap dingin keluar
    if (fr > .05 || o.cold) { const k = Math.max(fr, o.cold || 0); ctx.save(); for (let i = 0; i < 5; i++) { const p = (t * .3 + i * .2) % 1; ctx.globalAlpha = .28 * k * Math.sin(Math.PI * p); ellipse(ctx, -60 + i * 40 + p * 90, ly1 - 40 + p * 50, 50 + p * 60, 16 + p * 12, .1); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.restore(); }
    // pintu terbuka (engsel kiri)
    const dw = lw * (1 - door * .86), e = 30 * door;
    ctx.beginPath(); ctx.moveTo(lx0, ly0); ctx.lineTo(lx0 + dw, ly0 - e); ctx.lineTo(lx0 + dw, ly1 + e); ctx.lineTo(lx0, ly1); ctx.closePath(); fillStroke(ctx, door > .6 ? '#dcf1f6' : P.door, 7);
    if (door > .6) { const xm = lx0 + dw * .5; for (const yy of [-330, -200, -90]) line(ctx, lx0 + 6, yy, lx0 + dw - 6, yy - 6, 6, P.shelf); circle(ctx, xm, -360, 10); ctx.fillStyle = '#ff8a5b'; ctx.fill(); }
    else rrect(ctx, lx0 + dw - 40, ly0 + 40, 14, 130, 7), fillStroke(ctx, P.handle, 4);
  } else {
    rrect(ctx, lx0, ly0, lw, ly1 - ly0, 24); const dg2 = ctx.createLinearGradient(lx0, 0, lx0 + lw, 0); dg2.addColorStop(0, P.door); dg2.addColorStop(1, P.doorSh); ctx.fillStyle = dg2; ctx.fill(); fillStroke(ctx, null, 7);
    rrect(ctx, x0 + 34, ly0 + 30, 16, 150, 8); fillStroke(ctx, P.handle, 5);
  }
  // es di luar kulkas (pinggir + tetesan es menggantung)
  if (fo > 0) {
    ctx.save(); ctx.globalAlpha = fo;
    body(); ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(233,247,255,.9)'; ctx.stroke();
    for (let i = 0; i < 9; i++) { const xx = x0 + 40 + i * 40, L = (22 + (i * 37) % 40) * fo; ctx.beginPath(); ctx.moveTo(xx - 10, -G.h + 6); ctx.lineTo(xx + 10, -G.h + 6); ctx.lineTo(xx, -G.h + 6 + L); ctx.closePath(); fillStroke(ctx, P.ice, 3, P.iceDk); }
    for (let i = 0; i < 6; i++) { const xx = x0 + 50 + i * 60, L = (16 + (i * 23) % 26) * fo; ctx.beginPath(); ctx.moveTo(xx - 8, G.st1); ctx.lineTo(xx + 8, G.st1); ctx.lineTo(xx, G.st1 + L); ctx.closePath(); fillStroke(ctx, P.ice, 3, P.iceDk); }
    const r = rng(9); for (let i = 0; i < 14; i++) snowK(ctx, x0 + 20 + r() * (G.w - 40), -G.h + 30 + r() * (G.h - 60), 8 + r() * 8, t * .5 + i);
    ctx.restore();
  }
  // deru mesin
  if (o.run) { ctx.save(); ctx.globalAlpha = o.run; for (let i = 0; i < 3; i++) { const a = .5 + .5 * Math.sin(t * 9 + i); ctx.beginPath(); ctx.arc(G.w / 2 + 10, -60, 30 + i * 26, -.9, .9); ctx.lineWidth = 7; ctx.strokeStyle = `rgba(34,28,34,${.6 * a})`; ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
function snowK(ctx, x, y, r, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); for (let k = 0; k < 3; k++) { line(ctx, -r, 0, r, 0, Math.max(2, r * .26), '#ffffff'); ctx.rotate(Math.PI / 3); } ctx.restore(); }
function frostLayer(ctx, x, y, w, h, k, t, edges) {
  const P = KKP; ctx.save(); ctx.globalAlpha = clamp(k * 1.2);
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(225,245,255,.55)'); g.addColorStop(1, 'rgba(190,230,255,.35)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // dinding berlapis es
  ctx.lineWidth = 22 * k; ctx.strokeStyle = 'rgba(240,250,255,.95)'; rrect(ctx, x, y, w, h, 18); ctx.stroke();
  // es menggantung di tiap tepi rak
  edges.forEach((ey, j) => { for (let i = 0; i < 8; i++) { const xx = x + 24 + i * (w - 48) / 7, L = (14 + ((i + j) * 29) % 30) * k; ctx.beginPath(); ctx.moveTo(xx - 7, ey + 10); ctx.lineTo(xx + 7, ey + 10); ctx.lineTo(xx, ey + 10 + L); ctx.closePath(); fillStroke(ctx, P.ice, 2.5, P.iceDk); } });
  const r = rng(21); for (let i = 0; i < 16; i++) snowK(ctx, x + 14 + r() * (w - 28), y + 14 + r() * (h - 28), (5 + r() * 7) * k, t * .4 + i);
  ctx.restore();
}
// Wajah kulkas di pintu freezer. mood: happy | shiver (biru, gigi gemeletuk) | tired (mesin capek, keringat) | calm (lega) | kaget
function kulkasFace(ctx, x, y, mood, t, look, cold) {
  if (mood === 'kosong') return;   // tanpa wajah (dipasang sendiri lewat kartu)
  ctx.save(); ctx.translate(x, y);
  if (mood === 'shiver') ctx.translate(Math.sin(t * 70) * 3, 0);
  if (cold > 0) { rrect(ctx, -150, -80, 300, 160, 30); ctx.fillStyle = `rgba(120,190,255,${.25 * cold})`; ctx.fill(); }
  const ex = [-56, 56], lx = look * 8;
  for (const sx of ex) {
    if (mood === 'calm' || mood === 'happy' && Math.sin(t * 1.3) > .985) { ctx.beginPath(); ctx.arc(sx, -6, 18, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); continue; }
    if (mood === 'tired') { ellipse(ctx, sx, -6, 22, 20); fillStroke(ctx, '#fff', 6); ctx.save(); ellipse(ctx, sx, -6, 22, 20); ctx.clip(); ctx.fillStyle = P_lid(); ctx.fillRect(sx - 30, -40, 60, 30); ctx.restore(); ellipse(ctx, sx, -6, 22, 20); fillStroke(ctx, null, 6); circle(ctx, sx + lx, 2, 7); ctx.fillStyle = INK; ctx.fill(); line(ctx, sx - 18, 24, sx + 14, 26, 4, 'rgba(90,60,120,.6)'); continue; }
    const big = mood === 'kaget' ? 1.25 : 1; ellipse(ctx, sx, -6, 20 * big, 24 * big); fillStroke(ctx, '#fff', 6);
    circle(ctx, sx + lx, -4, mood === 'kaget' ? 6 : 9); ctx.fillStyle = INK; ctx.fill();
  }
  if (mood === 'shiver') { rrect(ctx, -40, 34, 80, 30, 8); fillStroke(ctx, '#fff', 6); for (let i = 1; i < 4; i++) line(ctx, -40 + i * 20, 34, -40 + i * 20, 64, 4); line(ctx, -40, 49 + Math.sin(t * 70) * 3, 40, 49 + Math.sin(t * 70) * 3, 4); }
  else if (mood === 'tired') { ctx.beginPath(); ctx.moveTo(-34, 52); ctx.quadraticCurveTo(0, 36, 34, 52); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); sweat(ctx, 96, -40, 1.1, 1); sweat(ctx, -100, -30, .9, 1); }
  else if (mood === 'kaget') { ellipse(ctx, 0, 48, 16, 20); fillStroke(ctx, '#7a2a3a', 6); }
  else { ctx.beginPath(); ctx.arc(0, 30, 30, .2, Math.PI - .2); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
const P_lid = () => '#cfe9f1';
// Tombol angka kulkas 1..7 (7 = paling dingin). v boleh pecahan (sedang diputar). glow 0..1 menyorot.
function drawDialK(ctx, x, y, r, v, glow = 0) {
  const P = KKP; ctx.save(); ctx.translate(x, y);
  if (glow > 0) { circle(ctx, 0, 0, r * 1.7); ctx.fillStyle = `rgba(255,240,120,${.45 * glow})`; ctx.fill(); }
  circle(ctx, 0, 0, r * 1.25); fillStroke(ctx, '#3a4566', 4);
  for (let i = 1; i <= 7; i++) { const a = DIAL_A(i) - Math.PI / 2; const c = lerpC(P.dialArc0, P.dialArc1, (i - 1) / 6); circle(ctx, Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05, r * (.1 + i * .018)); ctx.fillStyle = c; ctx.fill(); }
  circle(ctx, 0, 0, r * .82); fillStroke(ctx, P.dial, 5);
  const a = DIAL_A(v) - Math.PI / 2; ctx.save(); ctx.rotate(a + Math.PI / 2); rrect(ctx, -r * .14, -r * .8, r * .28, r * 1.1, r * .1); fillStroke(ctx, '#e9e4d8', 3); ctx.restore();
  line(ctx, 0, 0, Math.cos(a) * r * .68, Math.sin(a) * r * .68, r * .14, P.dialPtr);
  circle(ctx, 0, 0, r * .12); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
// Tombol besar (sisipan layar): angka 1..7 tertulis. (x,y) pusat, r jari-jari.
function drawDialBesar(ctx, x, y, r, v, o = {}) {
  const P = KKP; ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r * 1.32); fillStroke(ctx, P.strip, 10);
  for (let i = 1; i <= 7; i++) { const a = DIAL_A(i) - Math.PI / 2, on = Math.round(v) === i;
    text(ctx, String(i), Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.08 + r * .07, r * (on ? .3 : .22), on ? '#fff' : lerpC('#9fd2ef', '#4a8fe0', (i - 1) / 6), INK, on ? 6 : 0); }
  circle(ctx, 0, 0, r * .8); fillStroke(ctx, P.dial, 8);
  const a = DIAL_A(v) - Math.PI / 2; ctx.save(); ctx.rotate(a + Math.PI / 2); rrect(ctx, -r * .16, -r * .78, r * .32, r * 1.2, r * .12); fillStroke(ctx, '#e9e4d8', 6); ctx.restore();
  line(ctx, 0, 0, Math.cos(a) * r * .66, Math.sin(a) * r * .66, r * .12, P.dialPtr); circle(ctx, 0, 0, r * .1); ctx.fillStyle = INK; ctx.fill();
  if (o.mark) { const k = o.mark; ctx.globalAlpha = k; const am = DIAL_A(o.markV || 4) - Math.PI / 2; ctx.beginPath(); ctx.arc(0, 0, r * 1.5, am - .35, am + .35); ctx.lineWidth = r * .14; ctx.strokeStyle = P.ok; ctx.stroke(); }
  ctx.restore();
}

// ===== SAWI (satu fungsi): segar -> beku kaku -> lembek bening berair -> hancur; renyah (segar berkilau).
// (x,y) = pangkal batang, daun mengarah ke atas (rot 0). Panjang ±300 pada s = 1.
// o: { rot, frozen 0..1, limp 0..1, clear 0..1 (bening), drip 0..1, broken 0..1, crisp 0..1, rot2 0..1 (busuk cokelat), t, tag 0..1 (label harga mahal) }
const SAWI_L = [[-.42, 250, -14], [-.2, 290, -6], [0, 310, 0], [.2, 285, 6], [.44, 245, 14]];
function sawiLeaf(ctx, a0, len, bend, wMax, seg = 14) {
  const pts = []; let x = 0, y = 0, a = a0; const dl = len / seg;
  for (let k = 0; k <= seg; k++) { pts.push([x, y, a]); a += bend * 2 * k / (seg * (seg + 1)); x += Math.sin(a) * dl; y -= Math.cos(a) * dl; }
  const wAt = u => u < .32 ? 9 + u * 10 : wMax * Math.pow(Math.sin(Math.PI * clamp((u - .25) / .78)), .7) + 4 * (1 - u);
  const L = [], R = [];
  pts.forEach(([px, py, pa], k) => { const u = k / seg, w = wAt(u) + (u > .32 ? Math.sin(k * 2.3) * 2.5 : 0); L.push([px - Math.cos(pa) * w, py - Math.sin(pa) * w]); R.push([px + Math.cos(pa) * w, py + Math.sin(pa) * w]); });
  return { pts, poly: L.concat(R.reverse()) };
}
function drawSawi(ctx, x, y, s = 1, o = {}) {
  const P = KKP, t = o.t || 0, fz = clamp(o.frozen || 0), lp = clamp(o.limp || 0), cl = clamp(o.clear || 0), br = clamp(o.broken || 0), cr = clamp(o.crisp || 0), rt = clamp(o.rot2 || 0);
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s, s);
  let leafC = mixC(P.leaf, P.leafFrz, fz * .85); leafC = mixC(leafC, P.leafLimp, lp * .8); leafC = mixC(leafC, P.leafRot, rt * .7);
  const alpha = 1 - cl * .35;
  SAWI_L.forEach(([a, L, wob], i) => {
    const side = i < 2 ? -1 : i > 2 ? 1 : (i % 2 ? 1 : -1);
    const bend = side * lp * (2.3 + .3 * (i % 2)) + (fz > .5 ? 0 : Math.sin(t * 2 + i) * .06 * (1 - lp));
    ctx.save();
    if (br > 0 && i % 2 === 0 && i !== 2) { const q = br; ctx.translate(side * q * 70, q * (90 + i * 20)); ctx.rotate(side * q * 1.1); }
    if (br > 0 && i === 2) { ctx.translate(0, br * 40); }
    const lf = sawiLeaf(ctx, a + wob * .002, L * (1 - lp * .06), bend, 44 * (1 + lp * .15));
    ctx.globalAlpha = alpha;
    path(ctx, lf.poly); ctx.fillStyle = leafC; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    // batang pucat
    ctx.beginPath(); lf.pts.slice(0, 6).forEach(([px, py], k) => k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.lineWidth = 17; ctx.strokeStyle = mixC(P.stalk, '#cfeee8', fz * .7); ctx.stroke();
    // tulang daun
    ctx.beginPath(); lf.pts.forEach(([px, py], k) => k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.lineWidth = 4; ctx.strokeStyle = mixC(P.stalkDk, P.leafHi, .2); ctx.stroke();
    ctx.globalAlpha = 1;
    // bercak busuk
    if (rt > 0) { const p = lf.pts[10]; ctx.globalAlpha = rt; ellipse(ctx, p[0] + 8, p[1], 14, 9, .4); ctx.fillStyle = '#5a4a1e'; ctx.fill(); ctx.globalAlpha = 1; }
    // tetes air dari ujung daun
    if (o.drip && lp > .2) { const tip = lf.pts[lf.pts.length - 1]; const ph = (t * 1.6 + i * .37) % 1; ctx.save(); ctx.rotate(0); drawTetesK(ctx, tip[0], tip[1] + ph * 70, 9 * o.drip, 1 - ph); ctx.restore(); }
    // bunga es di pinggir daun
    if (fz > 0) { ctx.save(); ctx.globalAlpha = fz; path(ctx, lf.poly); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(240,252,255,.9)'; ctx.stroke(); for (let k = 5; k < 14; k += 3) snowK(ctx, lf.pts[k][0] + 10, lf.pts[k][1], 7, k); ctx.restore(); }
    if (cr > 0 && i === 2) { glintK(ctx, lf.pts[11][0] + 14, lf.pts[11][1], 26 * cr); }
    ctx.restore();
  });
  // pangkal
  rrect(ctx, -24, -14, 48, 26, 10); fillStroke(ctx, mixC(P.stalk, '#d8efe8', fz), 6);
  if (br > .3) { ctx.save(); ctx.globalAlpha = br; line(ctx, -18, -10, 6, 4, 4); line(ctx, 6, 4, 16, -8, 4); ctx.restore(); }
  if (o.tag) drawLabelHarga(ctx, 40, -60, 1, o.tag);
  ctx.restore();
}
function glintK(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr = i % 2 ? r * .25 : r; i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); fillStroke(ctx, '#fffbd0', Math.max(2, r * .12)); ctx.restore(); }
function drawTetesK(ctx, x, y, r, a = 1) { if (r <= .5 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.quadraticCurveTo(x + r, y - r * .3, x + r, y + r * .2); ctx.arc(x, y + r * .2, r, 0, Math.PI); ctx.quadraticCurveTo(x - r, y - r * .3, x, y - r * 1.8); fillStroke(ctx, '#9fd8ff', Math.max(2, r * .3)); ctx.restore(); }
// Label harga sawi mahal. k = muncul 0..1
function drawLabelHarga(ctx, x, y, s, k) {
  const P = KKP; ctx.save(); ctx.translate(x, y); ctx.rotate(.18); ctx.scale(s * backOut(clamp(k)), s * backOut(clamp(k)));
  line(ctx, -30, 10, -60, 40, 4); rrect(ctx, -10, -40, 170, 92, 14); fillStroke(ctx, P.tag, 6); circle(ctx, 4, -26, 7); fillStroke(ctx, '#fff', 3);
  text(ctx, 'PREMIUM', 75, -10, 26, P.tagDk, INK, 0); text(ctx, 'Rp25.000', 75, 30, 30, '#e8453c', INK, 0);
  star5(ctx, 150, -40, 16, .2, P.gold);
  ctx.restore();
}
// ===== TELUR di rak (baki 4 butir). o: { crack 0..1, frost 0..1 }
function drawTelurK(ctx, x, y, s = 1, o = {}) {
  const P = KKP, cr = clamp(o.crack || 0), fz = clamp(o.frost || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -6, -18, 132, 20, 8); fillStroke(ctx, P.tray, 5);
  for (let i = 0; i < 4; i++) { const ex = 12 + i * 32, ey = -40; ellipse(ctx, ex, ey, 15, 20); fillStroke(ctx, mixC(P.egg, '#dff1ff', fz * .6), 5);
    if (cr > 0 && i % 2 === 0) { ctx.save(); ctx.globalAlpha = clamp(cr * 2); ctx.beginPath(); ctx.moveTo(ex - 12, ey - 4); ctx.lineTo(ex - 5, ey + 2); ctx.lineTo(ex + 1, ey - 6); ctx.lineTo(ex + 7, ey + 3); ctx.lineTo(ex + 13, ey - 2); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
      if (cr > .5) { drawTetesK(ctx, ex + 4, ey + 26, 5 * (cr - .5) * 2, 1); } } }
  ctx.restore();
}
// ===== KALENG SODA (satu fungsi). (x,y) = tengah bawah. o: { frost, bulge 0..1 (atas-bawah menggembung), burst 0..1 (sobek + semprotan), t, cut 0..1 (penampang: isi beku terlihat) }
function drawKaleng(ctx, x, y, s = 1, o = {}) {
  const P = KKP, t = o.t || 0, bg = clamp(o.bulge || 0), bu = clamp(o.burst || 0), fz = clamp(o.frost || 0), cut = clamp(o.cut || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = 54, h = 104, d = 10 + bg * 16;
  ctx.beginPath(); ctx.moveTo(-w / 2, -8); ctx.lineTo(-w / 2, -h + 10); ctx.quadraticCurveTo(0, -h - d, w / 2, -h + 10); ctx.lineTo(w / 2, -8); ctx.quadraticCurveTo(0, d * .6, -w / 2, -8); ctx.closePath();
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, P.can); g.addColorStop(.35, '#ff6a5a'); g.addColorStop(1, P.canDk); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  // gelombang putih
  ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-w, -60); for (let xx = -w; xx <= w; xx += 6) ctx.lineTo(xx, -58 + Math.sin(xx * .12) * 8); ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.stroke();
  if (cut > 0) { ctx.globalAlpha = cut; ctx.fillStyle = '#5a2e1a'; ctx.fillRect(-w / 2 + 6, -h + 6, w - 12, h - 14); ctx.fillStyle = 'rgba(190,230,255,.95)'; const ih = (h - 20) * (.6 + bg * .4); ctx.fillRect(-w / 2 + 6, -12 - ih, w - 12, ih); for (let i = 0; i < 5; i++) snowK(ctx, -14 + (i % 3) * 14, -30 - i * 14, 6, i); }
  ctx.restore();
  // tutup
  ellipse(ctx, 0, -h + 10 - d * .55, w / 2 - 4, 6 + bg * 4); fillStroke(ctx, P.canTop, 4);
  rrect(ctx, -8, -h + 4 - d * .55, 16, 7, 3); fillStroke(ctx, P.canTopDk, 3);
  if (fz > 0) { ctx.save(); ctx.globalAlpha = fz * .8; for (let i = 0; i < 6; i++) snowK(ctx, -18 + (i % 3) * 18, -24 - Math.floor(i / 3) * 40, 6, i); ctx.restore(); }
  if (bu > 0) {
    // sobek di samping + semprotan busa
    ctx.beginPath(); ctx.moveTo(w / 2 - 2, -70); ctx.lineTo(w / 2 - 14, -62); ctx.lineTo(w / 2 - 4, -54); ctx.lineTo(w / 2 - 16, -46); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    const k = bu; for (let i = 0; i < 14; i++) { const a = -.7 + i * .1 + Math.sin(i * 7.1) * .1, rr = (30 + i * 9) * k, px = w / 2 + Math.cos(a) * rr, py = -60 + Math.sin(a) * rr - (i % 3) * 6;
      circle(ctx, px, py, (6 + (i % 4) * 3) * (1 - k * .3)); ctx.fillStyle = i % 2 ? P.foam : P.foamHi; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  }
  ctx.restore();
}

// ===== DUNIA MIKRO: jaringan daun sawi = kantong-kantong kecil berisi air =====
// Satu sel. (x,y) pusat, ukuran w x h. o: { ice 0..1 (kristal es tumbuh), spike 0..1 (es mengembang tajam), tear 0..1 (dinding robek), leak 0..1 (air keluar), sag 0..1 (kempis), rot2 0..1, t, seed, glow }
function drawSelK(ctx, x, y, w, h, o = {}) {
  const P = KKP, t = o.t || 0, ice = clamp(o.ice || 0), sp = clamp(o.spike || 0), tr = clamp(o.tear || 0), lk = clamp(o.leak || 0), sg = clamp(o.sag || 0), sd = o.seed || 1;
  ctx.save(); ctx.translate(x, y);
  const bulge = 1 + sp * .08 - sg * .18, wob = Math.sin(t * 3 + sd) * 2 * (1 - ice);
  const W2 = w / 2 * bulge, H2 = h / 2 * (1 - sg * .25) + wob;
  const wallPts = (out) => { const n = 40; for (let i = 0; i <= n; i++) { const a = i / n * TAU, rx = W2, ry = H2, sq = 3.5; const c = Math.cos(a), s2 = Math.sin(a);
      const px = Math.sign(c) * Math.pow(Math.abs(c), 2 / sq) * rx, py = Math.sign(s2) * Math.pow(Math.abs(s2), 2 / sq) * ry + (sg > 0 ? Math.sin(a * 5 + sd) * 8 * sg : 0);
      out.push([px, py]); } };
  const wall = () => { const pts = []; wallPts(pts); ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); };
  // isi air
  wall(); ctx.fillStyle = `rgba(170,225,255,${.9 * (1 - lk * .85)})`; ctx.fill();
  if (o.glow) { ctx.save(); wall(); ctx.clip(); ctx.fillStyle = `rgba(255,255,255,${.35 * o.glow})`; ctx.fillRect(-W2, -H2, W2 * 2, H2 * 2); ctx.restore(); }
  // kloroplas
  const r = rng(sd * 13 + 1); for (let i = 0; i < 7; i++) { const px = (r() - .5) * W2 * 1.5, py = (r() - .5) * H2 * 1.5; ellipse(ctx, px, py + sg * 10, 12, 8, r() * 3); ctx.fillStyle = mixC(P.chloro, '#7a6a2e', o.rot2 || 0); ctx.fill(); }
  // kristal es
  if (ice > 0) { const R = Math.min(W2, H2) * (.25 + ice * .6 + sp * .55); ctx.save(); ctx.globalAlpha = clamp(ice * 1.4) * (1 - lk);
    ctx.beginPath(); const n = 12; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU + sd, rr = i % 2 ? R * (.38 - sp * .1) : R * (1 + sp * .5 * ((i / 2) % 3 === 0 ? 1 : .4)); i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath();
    ctx.fillStyle = 'rgba(235,250,255,.95)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = P.iceDk; ctx.stroke(); ctx.restore(); }
  // dinding (robek = celah bergerigi di kanan atas dan kiri bawah)
  ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = mixC(P.cellWall, '#8a7a3a', o.rot2 || 0); ctx.lineJoin = 'round';
  if (tr > 0) {
    // dinding robek: dua celah bergerigi
    const pts = []; ctx.beginPath(); wallPts(pts); const n = pts.length - 1, g1 = Math.floor((sd * .37 % 1) * n), hw = Math.round(tr * 4);
    const inGap = i => [g1, (g1 + Math.floor(n / 2)) % n].some(g => { const d = Math.min(Math.abs(i - g), n - Math.abs(i - g)); return d <= hw; });
    for (const lw of [12, 4]) { ctx.lineWidth = lw; ctx.strokeStyle = lw === 12 ? ctx.strokeStyle : P.cellWallDk; ctx.beginPath(); let on = false;
      for (let i = 0; i <= n; i++) { if (inGap(i)) { on = false; continue; } const [px, py] = pts[i]; if (!on) { ctx.moveTo(px, py); on = true; } else ctx.lineTo(px, py); } ctx.stroke(); }
    // ujung sobek bergerigi
    for (const g of [g1, (g1 + Math.floor(n / 2)) % n]) for (const sgn of [-1, 1]) { const i = (g + sgn * (hw + 1) + n) % n, [px, py] = pts[i]; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px * 1.1 + sgn * 6, py * 1.1 - 8); ctx.lineTo(px * .96, py * .96 + 6); ctx.lineWidth = 5; ctx.strokeStyle = P.cellWallDk; ctx.stroke(); }
  } else { wall(); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = P.cellWallDk; wall(); ctx.stroke(); }
  ctx.restore();
  // air bocor keluar
  if (lk > 0 && tr > 0) { for (let i = 0; i < 4; i++) { const ph = (t * .9 + i * .25 + sd * .1) % 1, a = sd + i * 1.7; drawTetesK(ctx, Math.cos(a) * (W2 + ph * 70 * lk), Math.sin(a) * (H2 + ph * 70 * lk) + ph * 40, 10 * lk, 1 - ph); } }
  ctx.restore();
}
// Latar jaringan: sel tersusun bata. o: sama dengan drawSelK (dipakai semua sel) + { hi (indeks sel yang disorot), t }
const SEL_W = 230, SEL_H = 170;
function mikroSawiBG(ctx, t, o = {}) {
  const P = KKP; ctx.fillStyle = P.tissue; ctx.fillRect(-1400, -1400, 4000, 5000);
  for (let row = -6; row < 18; row++) for (let col = -5; col < 9; col++) {
    const x = col * (SEL_W + 18) + (row % 2 ? (SEL_W + 18) / 2 : 0), y = row * (SEL_H + 16);
    const sd = (row * 13 + col * 7 + 200) % 97 + 1;
    drawSelK(ctx, x, y, SEL_W, SEL_H, Object.assign({}, o, { seed: sd, t, glow: o.hi && o.hi(row, col) ? o.glowK || 0 : 0 }));
  }
}
// Termometer (sisipan). v dalam derajat C (-10..12). Garis 0 biru.
function drawTermoK(ctx, x, y, s, v, o = {}) {
  const P = KKP; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -70, -300, 140, 560, 30); fillStroke(ctx, '#fffaf0', 8);
  const yv = d => 140 - (d + 10) / 22 * 380;
  rrect(ctx, -16, -260, 32, 420, 16); fillStroke(ctx, '#e9eef4', 5);
  const col = v <= 0 ? '#3d9be0' : '#e5262a';
  rrect(ctx, -10, yv(v), 20, 150 - yv(v), 10); ctx.fillStyle = col; ctx.fill(); circle(ctx, 0, 190, 38); fillStroke(ctx, col, 6);
  for (const d of [10, 4, 0, -5]) { line(ctx, 20, yv(d), 40, yv(d), 4); text(ctx, (d > 0 ? '' : '') + d + '°', 58, yv(d) + 9, 26, d === 0 ? '#1f6fd0' : INK, INK, 0, 'Poppins', 700, 'left'); }
  line(ctx, -40, yv(0), 40, yv(0), 5, '#1f6fd0');
  ctx.restore();
}
// Kalender sobek kecil: HARI n. k = muncul.
function drawKalK(ctx, x, y, s, label, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = s * (.7 + .3 * backOut(clamp(k))); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 2); ctx.rotate(-.05);
  rrect(ctx, -150, -120, 300, 240, 22); fillStroke(ctx, '#fffdf6', 8); rrect(ctx, -150, -120, 300, 70, [22, 22, 0, 0]); fillStroke(ctx, '#e8453c', 8);
  for (const sx of [-80, 80]) { circle(ctx, sx, -122, 13); fillStroke(ctx, '#c9ccd6', 5); }
  text(ctx, label[0], 0, -70, 40, '#fff', INK, 0); text(ctx, label[1], 0, 70, 110, INK, INK, 0);
  ctx.restore();
}
// Meteran listrik kWh (angka berputar naik). v = angka, spin = putaran piringan
function drawKwhMeter(ctx, x, y, s, v, spin, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -130, -150, 260, 300, 26); fillStroke(ctx, '#e9eef4', 8); text(ctx, 'kWh', 0, -100, 34, '#3a4566', INK, 0);
  rrect(ctx, -100, -70, 200, 60, 10); fillStroke(ctx, '#27324d', 6);
  const str = String(Math.floor(v)).padStart(5, '0'); for (let i = 0; i < 5; i++) text(ctx, str[i], -80 + i * 40, -28, 40, i === 4 ? '#ff8a5b' : '#fff', INK, 0);
  ellipse(ctx, 0, 60, 90, 22); fillStroke(ctx, '#c9ccd6', 5); const m = (spin % 1) * 180 - 90; ctx.save(); ellipse(ctx, 0, 60, 90, 22); ctx.clip(); ctx.fillStyle = '#e8453c'; ctx.fillRect(m - 10, 30, 20, 60); ctx.restore();
  ctx.restore();
}

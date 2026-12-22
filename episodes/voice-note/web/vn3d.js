// ---------- vn3d.js: aset episode "Suara sendiri aneh di voice note" (22-12-2026, 3D) ----------
// Layar HP (isiVN: obrolan + pesan suara / mode rekam), gelombang suara 2D (cempreng vs berat), penampang kepala 2D (jalan udara + tulang),
// kerupuk 3D, tokoh berdiri memegang HP, lengan menutup kuping. Palet: APP (env_apps), INK.
const VN = { bg: '#e9efe6', top: '#2f8f6a', bubR: '#d7f7c4', bubL: '#ffffff', wave: '#3a7d5c', waveOff: '#9fb8aa', rec: '#ff4a3a', kulit: '#f6d2b8', tulang: '#f3e3c0', tulangLn: '#c9a66b', udara: '#5fb8ff', getar: '#ff9a3c' };
const VN_BAR = [.35, .6, .9, .5, .75, 1, .55, .8, .4, .95, .65, .3, .7, .9, .45, .6, .85, .5, .35, .7, .55, .9, .4, .25];
// isi layar HP. o: { p (progres putar 0..1), main (sedang diputar), dur ('0:07'), nama, rekam (mode rekam), rekamT (detik), kirim (tombol kirim menyala 0..1), t, lain (gelembung lawan bicara) }
function isiVN(c, o = {}) {
  const t = o.t || 0; c.fillStyle = VN.bg; c.fillRect(-LW, -LH, LW * 2, LH * 2);
  c.fillStyle = 'rgba(47,143,106,.06)'; for (let y = -LH + 120; y < LH; y += 46) for (let x = -LW + ((y / 46) % 2) * 23; x < LW; x += 46) { c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fill(); }
  c.fillStyle = VN.top; c.fillRect(-LW, -LH, LW * 2, 108);
  circle(c, -LW + 44, -LH + 78, 20); c.fillStyle = '#cfe9dc'; c.fill(); text(c, o.nama || 'Grup Kelas', -LW + 76, -LH + 78, 24, '#fff', INK, 0, 'Poppins', 700, 'left');
  // gelembung lawan (teks abu-abu) di kiri atas
  if (o.lain !== false) { rrect(c, -LW + 14, -LH + 128, 170, 46, 14); fillStroke(c, VN.bubL, 3, '#cfd8d2'); for (let i = 0; i < 3; i++) { rrect(c, -LW + 28, -LH + 141 + i * 0, 130 - i * 40, 9, 4); } c.fillStyle = '#c3ccc6'; rrect(c, -LW + 28, -LH + 146, 120, 9, 4); c.fill(); }
  if (o.rekam) {
    // mode rekam: tombol mik merah besar berdenyut + timer
    const pul = 1 + .08 * Math.sin(t * 9);
    rrect(c, -LW + 12, LH - 96, LW * 2 - 120, 66, 33); fillStroke(c, '#fff', 3, '#cfd8d2');
    circle(c, -LW + 44, LH - 63, 9); c.fillStyle = VN.rec; c.globalAlpha = .5 + .5 * Math.abs(Math.sin(t * 5)); c.fill(); c.globalAlpha = 1;
    const s = Math.floor(o.rekamT || 0); text(c, '0:' + String(s).padStart(2, '0'), -LW + 92, LH - 63, 26, APP.tinta, INK, 0);
    c.save(); c.translate(LW - 52, LH - 63); c.scale(pul * 1.25, pul * 1.25); circle(c, 0, 0, 36); fillStroke(c, VN.rec, 4); drawMik(c, 0, 0, .8, '#fff'); c.restore();
    for (let i = 0; i < 9; i++) { const h = 10 + 22 * Math.abs(Math.sin(t * 7 + i * 1.7)); rrect(c, -LW + 140 + i * 9, LH - 63 - h / 2, 5, h, 2); c.fillStyle = VN.wave; c.fill(); }
    return;
  }
  // gelembung pesan suara (kanan)
  const by = o.by == null ? -20 : o.by, bx0 = -LW + 40, bx1 = LW - 14;
  rrect(c, bx0, by - 46, bx1 - bx0, 92, 18); fillStroke(c, VN.bubR, 3, '#a9d99a');
  circle(c, bx0 + 38, by, 24); c.fillStyle = VN.top; c.fill();
  if (o.main) { c.fillStyle = '#fff'; c.fillRect(bx0 + 29, by - 11, 6, 22); c.fillRect(bx0 + 41, by - 11, 6, 22); }
  else { path(c, [[bx0 + 31, by - 13], [bx0 + 31, by + 13], [bx0 + 50, by]]); c.fillStyle = '#fff'; c.fill(); }
  const p = clamp(o.p || 0), w0 = bx0 + 74, ww = bx1 - 22 - w0;
  VN_BAR.forEach((v, i) => { const x = w0 + i * ww / VN_BAR.length, h = 8 + 42 * v * (o.main ? .75 + .25 * Math.sin(t * 14 + i) : 1); rrect(c, x, by - h / 2, 5, h, 2.5); c.fillStyle = i / VN_BAR.length < p ? VN.wave : VN.waveOff; c.fill(); });
  circle(c, w0 + p * ww, by, 8); c.fillStyle = VN.wave; c.fill();
  text(c, o.dur || '0:07', bx0 + 38, by + 36, 16, '#4c6b5c', INK, 0);
  text(c, '✓✓', bx1 - 24, by + 34, 16, '#3f8cff', INK, 0);
  // bilah ketik + tombol kirim / mik
  rrect(c, -LW + 12, LH - 96, LW * 2 - 120, 66, 33); fillStroke(c, '#fff', 3, '#cfd8d2');
  const kr = clamp(o.kirim || 0); circle(c, LW - 52, LH - 63, 34); fillStroke(c, kr > 0 ? mixC('#2f8f6a', '#ffd23a', kr) : VN.top, 4);
  if (kr > 0) { path(c, [[LW - 66, LH - 78], [LW - 34, LH - 63], [LW - 66, LH - 48], [LW - 60, LH - 63]]); c.fillStyle = '#fff'; c.fill(); } else drawMik(c, LW - 52, LH - 63, .7, '#fff');
}
// ikon mikrofon kecil
function drawMik(c, x, y, s = 1, col = '#fff') {
  c.save(); c.translate(x, y); c.scale(s, s); rrect(c, -9, -22, 18, 30, 9); c.fillStyle = col; c.fill();
  c.beginPath(); c.arc(0, -2, 15, .15 * Math.PI, .85 * Math.PI); c.lineWidth = 4; c.strokeStyle = col; c.stroke(); c.fillStyle = col; c.fillRect(-2, 12, 4, 9); c.fillRect(-9, 20, 18, 4); c.restore();
}
// gelombang suara dari titik (x, y) ke arah ang. o: { jenis 'cempreng'|'berat'|'udara', n, len, col, w, spread }
function gelSuara(c, x, y, ang, k, t, o = {}) {
  if (k <= 0) return; const jenis = o.jenis || 'udara', n = o.n || 4, len = o.len || 260, sp = o.spread == null ? .55 : o.spread;
  const col = o.col || (jenis === 'cempreng' ? '#ffd23a' : jenis === 'berat' ? '#4f7dff' : '#ffffff'), w = o.w || (jenis === 'berat' ? 16 : 9);
  c.save(); c.translate(x, y); c.rotate(ang); c.globalAlpha *= clamp(k);
  for (let i = 0; i < n; i++) {
    const q = ((t * (o.speed || .9) + i / n) % 1), r = 40 + q * len, a = (1 - q) * (q < .1 ? q / .1 : 1);
    c.beginPath();
    for (let j = 0; j <= 28; j++) {
      const th = -sp + 2 * sp * j / 28, wob = jenis === 'cempreng' ? (j % 2 ? 9 : -9) : jenis === 'berat' ? 7 * Math.sin(j / 28 * Math.PI * 2 + t * 3) : 0, rr = r + wob;
      const px = Math.cos(th) * rr, py = Math.sin(th) * rr; j ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.lineWidth = w * (jenis === 'berat' ? 1 : .8); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.globalAlpha = clamp(k) * a; c.stroke();
  }
  c.restore();
}
// penampang kepala tampak samping (menghadap kanan). o: { udara 0..1, tulang 0..1, hp 0..1 (HP di depan mulut menangkap udara), dengar (kuping lain di kanan), t, bicara }
function drawKepalaP(c, x, y, s = 1, o = {}) {
  const t = o.t || 0; c.save(); c.translate(x, y); c.scale(s, s);
  // kepala (kulit) + tengkorak (cincin tulang)
  circle(c, 0, 0, 300); fillStroke(c, VN.kulit, 14);
  c.beginPath(); c.arc(0, -10, 250, -Math.PI * .95, Math.PI * .1); c.lineWidth = 44; c.strokeStyle = VN.tulang; c.stroke(); c.lineWidth = 6; c.strokeStyle = VN.tulangLn; c.stroke();
  c.beginPath(); c.arc(0, -10, 228, -Math.PI * .95, Math.PI * .1); c.lineWidth = 5; c.stroke(); c.beginPath(); c.arc(0, -10, 272, -Math.PI * .95, Math.PI * .1); c.stroke();
  // rahang + mulut (kanan bawah)
  c.beginPath(); c.moveTo(120, 170); c.quadraticCurveTo(230, 175, 262, 120); c.lineWidth = 30; c.strokeStyle = VN.tulang; c.stroke(); c.lineWidth = 5; c.strokeStyle = VN.tulangLn; c.stroke();
  const mo = o.bicara ? .5 + .5 * Math.abs(Math.sin(t * 11)) : .2; c.beginPath(); c.ellipse(270, 110, 26, 10 + 14 * mo, 0, 0, TAU); c.fillStyle = '#7a2a2a'; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
  // mata (titik) supaya terbaca sebagai kepala menghadap kanan
  circle(c, 205, -40, 18); c.fillStyle = INK; c.fill();
  // kuping luar + liang + koklea (spiral) di tengah kiri
  c.beginPath(); c.ellipse(-292, 10, 44, 78, 0, 0, TAU); fillStroke(c, VN.kulit, 12);
  rrect(c, -300, -4, 150, 26, 12); c.fillStyle = '#d99a7c'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke();
  const kx = -120, ky = 8; c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 4, r = 34 - i * .45; const px = kx + Math.cos(a) * r, py = ky + Math.sin(a) * r; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.lineWidth = 10; c.strokeStyle = '#ff7ab0'; c.stroke();
  const hit = Math.max(o.udaraIn || 0, (o.tulang || 0) * .8); if (hit > 0) { circle(c, kx, ky, 56 + 6 * Math.sin(t * 9)); c.lineWidth = 8; c.strokeStyle = `rgba(255,210,58,${hit})`; c.stroke(); }
  // jalan tulang: getaran oranye dari mulut lewat rahang dan tengkorak ke koklea
  const tl = clamp(o.tulang || 0);
  if (tl > 0) {
    const pts = [[262, 120], [200, 170], [100, 168], [20, 120], [-60, 70], [kx + 20, ky + 20]];
    c.save(); c.globalAlpha = tl; c.beginPath();
    for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; for (let j = 0; j <= 10; j++) { const u = j / 10, px = lerp(ax, bx, u), py = lerp(ay, by, u), nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny) || 1, wv = Math.sin((i * 10 + j) * 1.3 - t * 16) * 14; const qx = px + nx / nl * wv, qy = py + ny / nl * wv; (i || j) ? c.lineTo(qx, qy) : c.moveTo(qx, qy); } }
    c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = VN.getar; c.stroke(); c.restore();
  }
  c.restore();
  // jalan udara: gelombang dari mulut ke kanan, lalu lengkung di luar kepala kembali ke kuping (koordinat dunia)
  const ud = clamp(o.udara || 0);
  if (ud > 0) {
    gelSuara(c, x + 300 * s, y + 110 * s, 0, ud, t, { jenis: 'udara', col: VN.udara, len: 230 * s, n: 3, w: 10 });
    c.save(); c.globalAlpha = ud; c.setLineDash([26, 20]); c.lineDashOffset = -t * 120; c.beginPath(); c.moveTo(x + 330 * s, y + 140 * s);
    c.bezierCurveTo(x + 420 * s, y + 420 * s, x - 420 * s, y + 430 * s, x - 330 * s, y + 60 * s); c.lineWidth = 12; c.strokeStyle = VN.udara; c.stroke(); c.restore();
  }
}
// kerupuk 3D: lempeng bergelombang bertekstur kerupuk 2D; M = pusat, gigit 0..1 (potongan gigitan tidak dimodelkan, cukup ukuran mengecil)
function kerupuk3d(M, o = {}) {
  const tx = G3.tex('kerupuk3d', 384, 384, (c) => { drawKerupuk(c, 192, 192, 1.0, { seed: 3, p: 1 }); });
  const k = 1 - .35 * clamp(o.gigit || 0);
  G3.add({ mesh: G3.mesh.plane(), M: M4.mul(M, M4.S(.27 * k, .27 * k, 1)), mode: 3, tex: tx, recv: false, flat: .4, s0: -1, s1: -.9 });
}
// lengan menutup kuping (spesifikasi loc: titik lokal badan, x dicerminkan per sisi)
const KUPING_ARM = { loc: [.215, .775, .015], poleL: [1, -.35, .25], max: 2 };

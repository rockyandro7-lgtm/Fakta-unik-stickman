// ---------- Aset episode "Cicak jalan terbalik di langit-langit, kok nggak jatuh" (11-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet CNP terkunci, tata letak CN terkunci. Latar = rumahBG (env_jemur.js) malam + plafon.
// Warna cicak memakai CKP (env_cicak.js) supaya sama dengan episode Ekor cicak.
JL.win[1] = 820;   // jendela sedikit lebih rendah supaya kaca terjangkau Budi (dipakai semua shot episode ini)
const CNP = {
  ceil: '#efe6d6', ceilDk: '#d6c9b2', ceilLn: 'rgba(120,95,60,.28)', cornice: '#c68a55', corniceDk: '#8a5a34',
  neon: '#fbfdff', neonGlow: '255,250,225', toeLam: '#c9b07a', toeLamHi: '#f6e7c0',
  cup: 'rgba(150,210,255,.55)', cupLn: '#3f86c8', hook: '#e9eef5', hookDk: '#9aa6b8',
  tube: '#f4f4f0', tubeCap: '#e8453c', glue: '#fffdf0', glueLn: '#cfc8a8',
  micro1: '#0f2a3a', micro2: '#1d4a5e', seta: '#e9d6a6', setaDk: '#a88c55', glass: 'rgba(170,225,255,.35)', glassLn: '#8fd0ff', spark: '#ffe45a',
  hair: '#6b4426', hairDk: '#3e2614', hairHi: '#a8754a',
  tape: 'rgba(250,235,170,.85)', tapeLn: '#c9a84a', box: '#d9a066', boxDk: '#a8723c',
  sole: '#3a7bd5', soleDk: '#24508f', strap: '#e8453c', bar1: '#7cc94a', bar2: '#ff8a3c',
};
// Tata letak (terkunci): plafon di y CN.ceil, tokoh s 600 kaki di JL.feet (1560).
const CN = { ceil: 330, budi: 560, rani: 240, ibu: -120, lamp: 540, hookW: [430, 1110], glassSpot: [985, 905], wallX: 440 };

// ===== PLAFON (langit-langit) di atas garis y CN.ceil, perspektif ke atas + list kayu + lampu neon. o: { lamp 0..1 } =====
function drawPlafon(ctx, t, o = {}) {
  const P = CNP, y = CN.ceil, vx = 540;
  ctx.fillStyle = P.ceil; ctx.fillRect(-3000, -3000, 7000, 3000 + y);
  ctx.fillStyle = P.ceilDk; ctx.fillRect(-3000, -3000, 7000, 3000 + y - 520);
  ctx.strokeStyle = P.ceilLn; ctx.lineWidth = 5;
  for (let x = -2600; x < 3800; x += 170) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(vx + (x - vx) * 2.4, y - 1100); ctx.stroke(); }
  for (const d of [70, 160, 280, 440, 650]) { ctx.beginPath(); ctx.moveTo(-3000, y - d); ctx.lineTo(4000, y - d); ctx.stroke(); }
  // list kayu (garis plafon)
  rrect(ctx, -3000, y - 4, 7000, 30, 0); fillStroke(ctx, P.cornice, 6); line(ctx, -3000, y + 26, 4000, y + 26, 4, P.corniceDk);
  // lampu neon
  const k = o.lamp == null ? 1 : o.lamp, lx = CN.lamp, ly = y - 150;
  if (k > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(lx, ly + 20, 10, lx, ly + 200, 620); g.addColorStop(0, `rgba(${P.neonGlow},${.5 * k})`); g.addColorStop(1, `rgba(${P.neonGlow},0)`); ctx.fillStyle = g; ctx.fillRect(lx - 700, ly - 400, 1400, 1300); ctx.restore(); }
  rrect(ctx, lx - 150, ly - 14, 300, 30, 14); fillStroke(ctx, '#d9dde6', 6); rrect(ctx, lx - 130, ly + 6, 260, 22, 11); fillStroke(ctx, P.neon, 5);
}

// ===== CICAK TAMPAK SAMPING (menghadap kanan). (x,y) = garis tapak (kaki menempel), badan di atasnya.
// o: { t, ph (fase langkah), walk 0..1, hang (true = terbalik di plafon), flip, face (exprTrack), look, tail 0..1, a } =====
function drawCicakS(ctx, x, y, s = 1, o = {}) {
  const P = CKP, t = o.t || 0, ph = o.ph || 0, walk = o.walk || 0;
  if (o.a != null && o.a <= 0) return;
  ctx.save(); if (o.a != null) ctx.globalAlpha *= clamp(o.a); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s * (o.hang ? -1 : 1)); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // fase kaki: depan-dekat & belakang-jauh sefase (jalan diagonal)
  const LEGS = [[48, 0, false], [-48, Math.PI, false], [36, Math.PI, true], [-60, 0, true]];
  const legGeo = ([bx, off, far]) => {
    const q = (ph + off / TAU) % 1, sw = walk ? Math.sin(q * TAU) : 0, lift = walk ? Math.max(0, Math.sin(q * TAU)) : 0;
    const fx = bx + (far ? -8 : 0) + 30 + sw * 34 * walk, fy = -lift * 26 * walk;
    return { sh: [bx + (far ? -8 : 0), -30], el: [bx + 18 + sw * 12 * walk, -64 - lift * 10], f: [fx, fy], curl: lift * walk };
  };
  const drawLeg = (L, far) => {
    const g = legGeo(L), col = far ? P.bodyDk : P.body;
    ctx.beginPath(); ctx.moveTo(...g.sh); ctx.lineTo(...g.el); ctx.lineTo(g.f[0], g.f[1] - 8); ctx.lineWidth = far ? 20 : 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = far ? 11 : 13; ctx.strokeStyle = col; ctx.stroke();
    // jari: 3 terlihat, menggulung dari ujung saat kaki diangkat
    for (const [da, len] of [[-1, 30], [0, 34], [1, 28]]) {
      const a0 = da * .55, cu = g.curl * 2.2;
      let px = g.f[0], py = g.f[1] - 6, a = a0;
      ctx.beginPath(); ctx.moveTo(px, py);
      for (let k = 1; k <= 4; k++) { a = a0 - cu * k / 4 * (da === 0 ? 1 : 1); px += Math.cos(a) * len / 4 * (da < 0 ? -1 : 1) * (da === 0 ? 1 : 1); py += -Math.sin(a) * len / 4 * .4 - (k / 4) * cu * 6; ctx.lineTo(px, py); }
      ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
      ellipse(ctx, px, py + 1, 8, 5, a); fillStroke(ctx, far ? '#d8c08e' : P.pad, 3);
    }
  };
  for (const L of LEGS) if (L[2]) drawLeg(L, true);
  // ekor (ke kiri)
  drawEkor(ctx, -86, -36, 1, { t, len: 250 * (o.tail == null ? 1 : o.tail), rot: Math.PI - .05, sway: 1 + walk, w0: 30 });
  // badan
  const bodyP = () => { ctx.beginPath(); ctx.moveTo(-96, -36); ctx.bezierCurveTo(-80, -86, 60, -88, 92, -58); ctx.bezierCurveTo(98, -30, 60, -14, 0, -14); ctx.bezierCurveTo(-60, -14, -96, -20, -96, -36); ctx.closePath(); };
  bodyP(); ctx.fillStyle = P.body; ctx.fill(); shadeShape(ctx, bodyP, 1, .14, .4, [-96, -88, 192, 74]);
  ctx.fillStyle = P.spot; for (const [sx, sy, r] of [[-50, -58, 8], [-14, -66, 7], [24, -62, 8], [56, -56, 6]]) { circle(ctx, sx, sy, r); ctx.fill(); }
  ctx.fillStyle = P.belly; ellipse(ctx, 0, -22, 70, 8); ctx.fill();
  bodyP(); fillStroke(ctx, null, 7);
  // kepala
  const headP = () => { ctx.beginPath(); ctx.moveTo(80, -70); ctx.bezierCurveTo(120, -96, 176, -80, 184, -52); ctx.bezierCurveTo(186, -36, 150, -26, 110, -28); ctx.bezierCurveTo(88, -30, 76, -46, 80, -70); ctx.closePath(); };
  headP(); ctx.fillStyle = P.body; ctx.fill(); shadeShape(ctx, headP, 1, .12, .35, [76, -96, 110, 70]); headP(); fillStroke(ctx, null, 7);
  line(ctx, 150, -40, 182, -46, 4);
  // mata besar
  const lk = o.look || [.4, 0], happy = o.happy;
  circle(ctx, 132, -66, 17); fillStroke(ctx, '#fffdf6', 5);
  if (happy) { ctx.beginPath(); ctx.arc(132, -62, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
  else { ellipse(ctx, 132 + lk[0] * 6, -66 + lk[1] * 6, 5, 10); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 130 + lk[0] * 6, -71 + lk[1] * 6, 3); ctx.fillStyle = '#fff'; ctx.fill(); }
  for (const L of LEGS) if (!L[2]) drawLeg(L, false);
  ctx.restore();
}

// ===== GANTUNGAN SEDOT (tampak depan di tembok). (x,y) = tengah mangkuk. o: { press 0..1 (ditekan, mangkuk gepeng), rot } =====
function drawGantungan(ctx, x, y, s = 1, o = {}) {
  const P = CNP, pr = clamp(o.press || 0); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  circle(ctx, 0, 0, 62 + 10 * pr); ctx.fillStyle = P.cup; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = P.cupLn; ctx.stroke();
  circle(ctx, 0, 0, 40 - 10 * pr); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(63,134,200,.6)'; ctx.stroke();
  circle(ctx, 0, 0, 16); fillStroke(ctx, P.hook, 5);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.arc(-22, 70, 22, 0, Math.PI, false); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = P.hook; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ellipse(ctx, -22, -26, 14, 7, -.6); ctx.fill();
  ctx.restore();
}
// ===== TUBE LEM. (x,y) = tengah. rot. squeeze 0..1 (lem keluar dari tutup) =====
function drawLem(ctx, x, y, s = 1, rot = 0, squeeze = 0) {
  const P = CNP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-90, -38); ctx.lineTo(60, -30); ctx.lineTo(60, 30); ctx.lineTo(-90, 38); ctx.lineTo(-100, 28); ctx.lineTo(-100, -28); ctx.closePath(); fillStroke(ctx, P.tube, 6);
  rrect(ctx, -60, -22, 90, 44, 8); fillStroke(ctx, '#ffd23a', 4); text(ctx, 'LEM', -15, 13, 34, INK, null, 0);
  rrect(ctx, 60, -16, 20, 32, 4); fillStroke(ctx, '#d9dde6', 5); rrect(ctx, 80, -12, 34, 24, 8); fillStroke(ctx, P.tubeCap, 5);
  if (squeeze > 0) { ctx.beginPath(); ctx.ellipse(124 + 20 * squeeze, 4, 16 * squeeze + 4, 12 * squeeze + 3, 0, 0, TAU); fillStroke(ctx, P.glue, 4); }
  ctx.restore();
}
// tetes lem putih kental (untuk kaki cicak di gelembung, sendal Budi)
function tetesLem(ctx, x, y, w, k = 1, t = 0) { if (k <= 0) return; const P = CNP; ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, y);
  for (let i = 0; i <= 4; i++) { const xx = x - w / 2 + i * w / 4, dd = (10 + 18 * ((i * 37) % 3)) * k * (1 + .1 * Math.sin(t * 3 + i)); ctx.quadraticCurveTo(xx - w / 16, y + dd, xx, y + dd * .6); }
  ctx.lineTo(x + w / 2, y); ctx.closePath(); fillStroke(ctx, P.glue, 4, P.glueLn); ctx.restore(); }

// ===== TELAPAK CICAK (tampak dari bawah / dari balik kaca). (x,y) = tengah telapak, rot. o: { lam 0..1 (garis lamela menyala), spread } =====
function drawTelapak(ctx, x, y, s = 1, o = {}) {
  const P = CKP, Q = CNP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * .42; ctx.save(); ctx.rotate(a + Math.PI / 2);
    rrect(ctx, -18, -150, 36, 120, 16); fillStroke(ctx, P.body, 6);
    // bantalan ujung jari yang lebar + lamela
    ctx.beginPath(); ctx.ellipse(0, -160, 34, 46, 0, 0, TAU); fillStroke(ctx, Q.toeLam, 6);
    for (let k = 0; k < 7; k++) { const yy = -196 + k * 11; ctx.beginPath(); ctx.moveTo(-30 + Math.abs(k - 3) * 3, yy); ctx.quadraticCurveTo(0, yy + 7, 30 - Math.abs(k - 3) * 3, yy); ctx.lineWidth = 4; ctx.strokeStyle = o.lam > 0 ? mixC(Q.toeLamHi, '#fff7a0', o.lam) : Q.toeLamHi; ctx.stroke(); }
    line(ctx, 0, -206, 0, -220, 5);
    ctx.restore();
  }
  ellipse(ctx, 0, 0, 70, 60); fillStroke(ctx, P.body, 7); ctx.fillStyle = P.belly; ellipse(ctx, 0, 8, 44, 34); ctx.fill();
  ctx.restore();
}

// ===== DUNIA MIKRO: latar biru tua + permukaan kaca di bawah (y gl). =====
function mikroCicakBG(ctx, t, gl = 1480) {
  const P = CNP; ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, P.micro2); g.addColorStop(1, P.micro1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rng(41); ctx.fillStyle = 'rgba(255,255,255,.07)'; for (let i = 0; i < 60; i++) { circle(ctx, r() * W, (r() * H + t * 15 * (r() + .3)) % H, 2 + r() * 5); ctx.fill(); }
}
function kacaMikro(ctx, gl) { const P = CNP; ctx.fillStyle = P.glass; ctx.fillRect(-2000, gl, 5000, 2000); line(ctx, -2000, gl, 3000, gl, 8, P.glassLn); ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let x = -1800; x < 3000; x += 260) { ctx.beginPath(); ctx.moveTo(x, gl + 40); ctx.lineTo(x + 120, gl + 40); ctx.lineTo(x + 60, gl + 160); ctx.lineTo(x - 60, gl + 160); ctx.closePath(); ctx.fill(); } }
// ===== SETA (bulu halus) menggantung dari atas (x,y0) sepanjang h, ujung bercabang menyentuh y0+h. o: { t, br 0..1 (cabang tumbuh), glow 0..1 (ujung menempel menyala), w, sway } =====
function drawSeta(ctx, x, y0, h, o = {}) {
  const P = CNP, w = o.w || 10, sw = (o.sway || 0) * Math.sin((o.t || 0) * 2 + x * .05) * 8, br = clamp(o.br == null ? 1 : o.br), ex = x + sw, ey = y0 + h * .72;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + sw * .5 + w, (y0 + ey) / 2, ex, ey); ctx.lineWidth = w + 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = P.seta; ctx.stroke();
  if (br <= 0) return;
  const tips = [];
  const branch = (bx, by, ang, len, lvl) => {
    const nx = bx + Math.sin(ang) * len * br, ny = by + Math.cos(ang) * len * br;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(nx, ny); ctx.lineWidth = Math.max(2, w * (.6 - lvl * .2)) + 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = Math.max(1.5, w * (.6 - lvl * .2)); ctx.strokeStyle = P.seta; ctx.stroke();
    if (lvl < 1) for (const d of [-.45, 0, .45]) branch(nx, ny, ang + d, len * .7, lvl + 1); else tips.push([nx, ny]);
  };
  for (const d of [-.6, -.2, .2, .6]) branch(ex, ey, d, h * .16, 0);
  tips.forEach(([tx, ty]) => { ctx.beginPath(); ctx.moveTo(tx - 7, ty + 3); ctx.lineTo(tx + 7, ty + 3); ctx.lineTo(tx, ty - 4); ctx.closePath(); fillStroke(ctx, P.setaDk, 2.5);
    if (o.glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(tx, ty + 3, 0, tx, ty + 3, 16); g.addColorStop(0, `rgba(255,228,90,${o.glow})`); g.addColorStop(1, 'rgba(255,228,90,0)'); ctx.fillStyle = g; ctx.fillRect(tx - 18, ty - 15, 36, 36); ctx.restore(); } });
  return tips;
}
// ===== RAMBUT MANUSIA (batang tebal bersisik) dari (x0,y0) ke (x1,y1), lebar w =====
function drawRambut(ctx, x0, y0, x1, y1, w = 120) {
  const P = CNP, a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
  rrect(ctx, 0, -w / 2, L, w, w * .2); ctx.fillStyle = P.hair; ctx.fill();
  ctx.save(); rrect(ctx, 0, -w / 2, L, w, w * .2); ctx.clip(); ctx.strokeStyle = P.hairDk; ctx.lineWidth = 4;
  for (let x = 20; x < L; x += w * .45) { ctx.beginPath(); ctx.moveTo(x, -w / 2); ctx.quadraticCurveTo(x + w * .25, 0, x, w / 2); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, -w * .38, L, w * .14); ctx.restore();
  rrect(ctx, 0, -w / 2, L, w, w * .2); fillStroke(ctx, null, 7);
  ctx.restore();
}
// ===== JARI CICAK tampak samping di permukaan (demo lepas). (x,y) = pangkal jari di permukaan, panjang L ke kanan.
// o: { mode: 'pull' | 'peel', k 0..1, t } pull = ditarik lurus (tegang, nggak lepas); peel = digulung dari ujung
function drawJariS(ctx, x, y, L = 420, o = {}) {
  const P = CKP, Q = CNP, k = clamp(o.k || 0), t = o.t || 0, th = 54; ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const n = 24, pts = [];
  if (o.mode === 'peel') {   // ujung terangkat menggulung, bagian yang menempel memendek dari ujung
    const stuck = L * (1 - k * .95);
    for (let i = 0; i <= n; i++) { const u = i / n * L; if (u <= stuck) pts.push([u, 0]); else { const d = u - stuck, R = 60 + 40 * (1 - k), ang = d / R; pts.push([stuck + Math.sin(ang) * R, -(1 - Math.cos(ang)) * R]); } }
  } else {                    // pull: seluruh jari terangkat sedikit, bergetar, bulu-bulu tegang
    const lift = 16 * k + Math.sin(t * 40) * 3 * k;
    for (let i = 0; i <= n; i++) { const u = i / n * L; pts.push([u, -lift * Math.sin(Math.PI * Math.min(1, u / L * 1.1))]); }
  }
  // bulu-bulu di bawah jari ke permukaan
  for (let i = 1; i < n; i++) { const [px, py] = pts[i]; if (py > -2) { line(ctx, px, py + th / 2, px, 0 + th / 2 + 10, 3, Q.setaDk); } else if (o.mode !== 'peel') { line(ctx, px, py + th / 2, px, th / 2 + 10, 3, k > .3 ? '#ff5a3c' : Q.setaDk); } }
  // badan jari (tebal) mengikuti titik
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = th + 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = th; ctx.strokeStyle = P.body; ctx.stroke();
  // lamela (garis bawah)
  ctx.lineWidth = 6; ctx.strokeStyle = Q.toeLam; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1] + th * .35) : ctx.moveTo(p[0], p[1] + th * .35)); ctx.stroke();
  ctx.restore();
}
// ===== SELOTIP di atas kardus. (x,y) = ujung kiri selotip di permukaan, panjang L. o: { mode 'pull' | 'peel', k, lift (kardus ikut terangkat px) } =====
function drawKardus(ctx, x, y, w, h, lift = 0) { const P = CNP; ctx.save(); ctx.translate(0, -lift); rrect(ctx, x, y, w, h, 8); fillStroke(ctx, P.box, 7); line(ctx, x + 20, y + 30, x + w - 20, y + 30, 4, P.boxDk); ctx.restore(); }
function drawSelotip(ctx, x, y, L = 420, o = {}) {
  const P = CNP, k = clamp(o.k || 0), th = 18, n = 24, pts = [];
  if (o.mode === 'peel') { const stuck = L * (1 - k * .95); for (let i = 0; i <= n; i++) { const u = i / n * L; if (u <= stuck) pts.push([u, 0]); else { const d = u - stuck, R = 50, ang = Math.min(Math.PI * .9, d / R); pts.push([stuck + Math.sin(ang) * R - (d - ang * R) * Math.cos(Math.PI * .9) * (ang >= Math.PI * .9 ? 1 : 0), -(1 - Math.cos(ang)) * R - (ang >= Math.PI * .9 ? (d - ang * R) * .3 : 0)]); } } }
  else { const lift = (o.lift || 0); for (let i = 0; i <= n; i++) { const u = i / n * L; pts.push([u, -Math.sin(Math.PI * u / L) * 30 * k - lift]); } }
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1] - th / 2) : ctx.moveTo(p[0], p[1] - th / 2)); ctx.lineWidth = th + 8; ctx.strokeStyle = P.tapeLn; ctx.stroke(); ctx.lineWidth = th; ctx.strokeStyle = P.tape; ctx.stroke();
  ctx.restore(); return pts.map(p => [x + p[0], y + p[1]]);
}
// ===== SENDAL JEPIT (tampak samping) + lem. (x,y) = tengah bawah sol. o: { lem 0..1, rot, flip } =====
function drawSendal(ctx, x, y, s = 1, o = {}) {
  const P = CNP; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.flip || 1), s);
  rrect(ctx, -70, -18, 140, 20, 9); fillStroke(ctx, P.sole, 5); line(ctx, -64, -6, 64, -6, 4, P.soleDk);
  ctx.beginPath(); ctx.moveTo(-40, -18); ctx.quadraticCurveTo(0, -60, 40, -18); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = P.strap; ctx.stroke();
  if (o.lem > 0) tetesLem(ctx, 0, 2, 120, o.lem, o.t || 0);
  ctx.restore();
}
// ===== BATANG PERBANDINGAN. (x,y) = dasar kiri, w lebar, hMax tinggi penuh, k 0..1. label di bawah =====
function drawBatang(ctx, x, y, w, h, col, label) { rrect(ctx, x, y - h, w, Math.max(h, 4), 14); fillStroke(ctx, col, 7); text(ctx, label, x + w / 2, y + 64, 44, '#fff', INK, 9); }
// ===== ikon centang / silang. k 0..1 muncul =====
function tandaCN(ctx, x, y, r, k, ok = true) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = backOut(clamp(k)); ctx.scale(sc, sc);
  circle(ctx, 0, 0, r); fillStroke(ctx, ok ? '#3fbf5a' : '#e8453c', 8);
  if (ok) { ctx.beginPath(); ctx.moveTo(-r * .45, 0); ctx.lineTo(-r * .1, r * .35); ctx.lineTo(r * .5, -r * .35); ctx.lineWidth = r * .22; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
  else { line(ctx, -r * .38, -r * .38, r * .38, r * .38, r * .22, '#fff'); line(ctx, r * .38, -r * .38, -r * .38, r * .38, r * .22, '#fff'); }
  ctx.restore();
}
// silang merah besar di atas benda. k 0..1
function silangCN(ctx, x, y, r, k) { if (k <= 0) return; const q = easeOut(clamp(k)); ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round';
  for (const [a, b] of [[-1, 1], [1, 1]]) { ctx.beginPath(); ctx.moveTo(-r * a, -r); ctx.lineTo(lerp(-r * a, r * a, q), lerp(-r, r, q)); ctx.lineWidth = r * .32; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = r * .2; ctx.strokeStyle = '#e8453c'; ctx.stroke(); } ctx.restore(); }

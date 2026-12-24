// ---------- mimisan3d.js: aset episode "Mimisan, kepalanya harus ndongak?" (25-12-2026) ----------
// Kelas (bangku, papan mading, jendela, jam), teman sekelas, tetes mimisan di muka, sendok raksasa, talang + ember, irisan kepala tampak samping.
const DRH = '#e5262a', IJO = '#b9dc8a';
const DODO3 = { key: 'dodo', cols: ['#4f86d9'], hat: 'tuft', tuftCol: '#8a4a24' }, SARI3 = { key: 'sari', cols: ['#a76be0'], hat: 'rani', hair: '#1f1a2b', blush: true }, TONO3 = { key: 'tono', cols: ['#f2c53d'], hat: null }, BANI3 = { key: 'bani', cols: ['#e8654a'], hat: 'tuft' };
function bangkuKls(x, z, w = 1.24) {
  kt3(M4.T(x, .62, z), w, .05, .44, .02, '#e2a55f', { line: .011 }); kt3(M4.T(x, .5, z + .17), w - .1, .2, .03, .01, '#c07f45');
  for (const s of [-1, 1]) for (const q of [-1, 1]) tb3([x + s * (w / 2 - .07), .6, z + q * .17], [x + s * (w / 2 - .07), 0, z + q * .17], .02, '#8a8fa6'); bayang3(x, 0, z, w * .55, .3, .22);
}
function kelas3d(t, o = {}) {
  ruangPolos('#a9dcc8', '#e6c08f', { motif: 'polos' }); const z = -1.27;
  kt3(M4.T(-1.25, 1.75, z), 1.0, .92, .05, .02, '#fffaf0'); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(-1.25, 1.75, z + .03), M4.S(.9, .82, 1)), col: '#9fdcff', flat: 1, recv: false, cast: false }); kt3(M4.T(-1.25, 1.75, z + .04), .04, .86, .02, .005, '#fffaf0', { line: .005 }); kt3(M4.T(-1.25, 1.75, z + .04), .94, .04, .02, .005, '#fffaf0', { line: .005 });
  kartu3('mm:mading', M4.T(.42, 1.86, z + .01), 1.5, .86, 1050, 600, (c, w, h) => { rrect(c, 10, 10, w - 20, h - 20, 26); fillStroke(c, '#d9a066', 18); text(c, 'KELAS 5B', w / 2, 86, 84, '#fff7dc', INK, 14); const K = [['#fff6a8', 80, 170, -.05], ['#ffc9d6', 320, 160, .04], ['#bfe8ff', 560, 175, -.03], ['#d5f5b8', 790, 160, .05]]; K.forEach(([q, x, y, r], i) => { c.save(); c.translate(x + 85, y + 170); c.rotate(r); rrect(c, -90, -150, 180, 330, 8); fillStroke(c, q, 8); if (i === 0) { circle(c, 0, -40, 48); fillStroke(c, '#ffb52e', 8); } else if (i === 1) { path(c, [[0, -100], [60, 0], [-60, 0]]); fillStroke(c, '#e5574a', 8); rrect(c, -44, 0, 88, 70, 4); fillStroke(c, '#fff', 8); } else if (i === 2) { ellipse(c, 0, -30, 60, 34); fillStroke(c, '#ff9a3c', 8); } else for (let k = 0; k < 5; k++) line(c, -60, -90 + k * 44, 60 - k * 9, -90 + k * 44, 10); c.restore(); }); }, { dyn: false });
  jamDinding3(1.62, 2.1, z + .03, o.jam == null ? 9 : o.jam, { s: 1.05, col: '#e5574a' });
}
const HR3 = .19 * SK, diMuka = (HM, x, y, d = 0) => M4.pt(HM, [x, y, Math.sqrt(Math.max(0, HR3 * HR3 - x * x - y * y)) + .012 + d]);
const hidung3 = HM => bl3(M4.T(diMuka(HM, 0, -.075, -.004)), .034, .03, .034, TK3.head, { line: .006 });
// darah dari hidung. k 0..1 panjang aliran
function mimisan3(HM, k, o = {}) { if (k <= 0) return; const x = .024, n = 5; let a = diMuka(HM, x, -.1); for (let i = 1; i <= n; i++) { const b = diMuka(HM, x + .005 * i, lerp(-.1, -.185, k * i / n)); tb3(a, b, .011, DRH, { recv: false, line: .003 }); a = b; } bl3(M4.T(a), .017, .021, .017, DRH, { recv: false, line: .004 }); return a; }
function sendokBesar(M) { const A = kerangka(M); A(M4.chain(M4.T(0, 0, 0), M4.S(.1, .035, .14)), { mesh: SPH(), col: '#d7dfec', line: .009, rim: .6 }); batang3(M, [0, .005, .12], [0, .05, .52], .018, '#c2ccdc', .008, { rim: .6 }); A(M4.chain(M4.T(0, .055, .55), M4.S(.036, .016, .07)), { mesh: SPH(), col: '#c2ccdc', line: .008, rim: .6 }); }
// kaca pembesar di tangan
function kacaP3(p, r = .1) { cincin3(M4.T(p), 'mm:kaca', r, .016, '#3a4566'); bl3(M4.T(p), r * .96, r * .96, .006, '#cfeaff', { alpha: .3, cast: false, recv: false, line: 0 }); tb3([p[0] + r * .72, p[1] - r * .72, p[2]], [p[0] + r * 1.75, p[1] - r * 1.75, p[2]], .02, '#8a5a34'); }
// ===== irisan kepala tampak samping (kartu 1000 x 1500). a = mendongak (rad), alir = ke tenggorokan, keluar = lewat hidung, isi perut 0..1
function irisanKepala(c, o) {
  const t = o.t || 0, a = o.a || 0, PV = [430, 700]; c.clearRect(0, 0, 1000, 1500); c.lineJoin = c.lineCap = 'round';
  const aliran = (P, k, w0, off) => { if (k <= 0) return; c.save(); c.globalAlpha *= clamp(k); c.beginPath(); P.forEach((p, i) => i ? c.quadraticCurveTo(p[0], p[1], p[2], p[3]) : c.moveTo(p[0], p[1])); c.lineWidth = w0; c.strokeStyle = DRH; c.setLineDash([54, 40]); c.lineDashOffset = -(t * 190 + (off || 0)); c.stroke(); c.restore(); };
  // badan + kerongkongan + perut
  rrect(c, 210, 830, 470, 640, 200); fillStroke(c, '#2f9b5a', 20); c.save(); rrect(c, 210, 830, 470, 640, 200); c.clip(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 800, 1000, 700); c.restore();
  c.beginPath(); c.moveTo(430, 690); c.lineTo(430, 1010); c.lineWidth = 104; c.strokeStyle = INK; c.stroke(); c.lineWidth = 76; c.strokeStyle = '#ffb3ba'; c.stroke();
  c.beginPath(); c.moveTo(395, 1000); c.bezierCurveTo(250, 1080, 260, 1330, 430, 1350); c.bezierCurveTo(600, 1370, 640, 1230, 560, 1160); c.bezierCurveTo(520, 1110, 468, 1080, 466, 1000); c.closePath(); c.lineWidth = 34; c.strokeStyle = INK; c.stroke(); c.fillStyle = '#ffa0ab'; c.fill();
  if (o.isi > 0) { c.save(); c.clip(); c.fillStyle = DRH; const y = lerp(1370, 1130, o.isi); c.beginPath(); c.moveTo(200, y); for (let x = 200; x <= 700; x += 20) c.lineTo(x, y + Math.sin(x * .03 + t * 5) * 10); c.lineTo(700, 1400); c.lineTo(200, 1400); c.closePath(); c.fill(); c.restore(); }
  if (o.mual) propFace(c, 430, 1235, 190, { eyes: o.isi > .5 ? 'flinch' : 'normal', mouth: 'wobble', browAng: .3 }, { t });
  aliran([[430, 700], [430, 850, 430, 1060]], o.alir || 0, 30);
  // kepala berputar di pangkal leher
  c.save(); c.translate(PV[0], PV[1]); c.rotate(-a); c.translate(-PV[0], -PV[1]);
  circle(c, 500, 420, 318); fillStroke(c, '#f6f2ea', 20); c.beginPath(); c.arc(818, 470, 46, -1.7, 1.7); fillStroke(c, '#f6f2ea', 18); c.fillStyle = '#f6f2ea'; c.fillRect(770, 432, 40, 78);
  c.save(); c.translate(430, 110); c.beginPath(); c.moveTo(20, 10); c.quadraticCurveTo(-30, -90, 40, -110); c.moveTo(60, 0); c.quadraticCurveTo(80, -90, 140, -70); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.restore();
  const RG = () => { c.beginPath(); c.moveTo(846, 482); c.quadraticCurveTo(640, 400, 520, 470); c.quadraticCurveTo(420, 530, 430, 720); }; RG(); c.lineWidth = 104; c.strokeStyle = INK; c.stroke(); RG(); c.lineWidth = 76; c.strokeStyle = '#ffb3ba'; c.stroke();
  circle(c, 712, 432, 26 + 4 * Math.sin(t * 8)); c.fillStyle = DRH; c.fill(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke();
  aliran([[712, 432], [610, 420, 520, 470], [430, 530, 430, 710]], o.alir || 0, 30); aliran([[712, 432], [780, 440, 850, 480]], o.keluar || 0, 30);
  ellipse(c, 690, 320, 48, 48 * (o.merem ? .1 : 1)); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); if (!o.merem) { circle(c, 706, 322, 20); c.fillStyle = INK; c.fill(); }
  c.beginPath(); c.arc(716, 616, 40, .2, 2.4); c.lineWidth = 15; c.strokeStyle = INK; c.stroke(); if (o.napas) for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; uap(c, 780 + q * 160, 640 + q * 30, 22 + q * 40, .8 * (1 - q), '150,215,255'); }
  const ujung = [868, 500]; c.restore();
  if (o.keluar > 0) { const dx = ujung[0] - PV[0], dy = ujung[1] - PV[1], x = PV[0] + dx * Math.cos(-a) - dy * Math.sin(-a), y = PV[1] + dx * Math.sin(-a) + dy * Math.cos(-a); for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; ellipse(c, x + 6, y + 20 + q * q * 700, 20, 29); c.globalAlpha = o.keluar * (1 - q * .4); fillStroke(c, DRH, 7); c.globalAlpha = 1; } }
}
// ===== talang miring: air dari keran di tengah mengalir ke ujung yang rendah. m > 0 = kanan rendah
function talangKeran(m, t) {
  tb3([0, 2.5, -.1], [0, 1.72, -.1], .05, '#c2ccdc'); pt3(M4.T(0, 1.62, -.1), 'mm:keran', [[.05, 0], [.075, .02], [.075, .1], [.05, .13], [0, .13]], '#aab6cc'); kt3(M4.T(0, 1.82, -.1), .24, .045, .05, .02, '#e5574a');
  const M = M4.chain(M4.T(0, 1.24, -.1), M4.RZ(-m)); kt3(M, 1.5, .05, .22, .02, '#5cb3e8'); for (const s of [-1, 1]) kt3(M4.mul(M, M4.T(0, .05, s * .1)), 1.5, .09, .03, .012, '#5cb3e8'); tb3([0, 0, -.18], [0, 1.2, -.18], .04, '#8a5a34'); bl3(M4.T(0, 1.24, .02), .05, .05, .03, '#ffd23a');
  const u = M4.pt(M, [Math.sign(m || 1) * .76, .02, 0]); tetes3([0, 1.6, -.1], 1.3, t, { col: DRH, r: .03, v: 2.2 }); tb3(M4.pt(M, [0, .035, 0]), M4.pt(M, [Math.sign(m || 1) * .74, .035, 0]), .03, DRH, { recv: false }); return u;
}

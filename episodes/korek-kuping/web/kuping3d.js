// ---------- kuping3d.js: aset episode "Kuping Dikorek Tiap Hari, Kok Makin Budek?" (23-12-2026) ----------
// 3D: kuping tokoh, cotton bud, wadah + bekas, senter, eskalator + kotoran berwajah, lengan dokter. 2D: penampang liang kuping, kuping besar dari luar.
const KPG = { kapas: '#ffffff', batang: '#7fc6f0', kotor: '#d9962e', kotorDk: '#a9691c', kulit: '#f8cdb4', kulitDk: '#eba98c', liang: '#ffe7d8', gendang: '#ffd98a', nakas: '#c98b4e' };
const HRK = .19 * SK;
// titik lokal kepala (sisi: -1 kiri layar, +1 kanan). keluar = jarak dari lubang kuping ke arah luar
const arahK = s => V3.norm([s, -.3, .5]);
const titikK = (s, keluar) => V3.add([s * HRK * 1.12, -.07 * HRK, .02], V3.mul(arahK(s), keluar));
// lengan yang tangannya di sepanjang garis cotton bud (ikut gerak kepala). hd = { yaw, pitch, tilt }
function lenganK(s, keluar, hd = {}, o = {}) {
  const M = M4.chain(M4.T(0, .765 * SK, 0), M4.RY(hd.yaw || 0), M4.RX(hd.pitch || 0), M4.RZ(-(hd.tilt || 0))), p = M4.pt(M, V3.add(titikK(s, keluar), o.geser || [0, 0, 0]));
  return { loc: [p[0] * s / SK, p[1] / SK, p[2] / SK], poleL: o.pole || [.9, -.8, -.1], max: 1.9 };
}
function kuping3(B, o = {}) {
  for (const [s, k] of [[-1, 'L'], [1, 'R']]) { const m = (o.merah || {})[k] || 0, c = m > 0 ? lerpHex3(TK3.head, '#ff8a7a', m) : TK3.head, g = (o.gerak || {})[k] || 0, M = M4.chain(B.HM, M4.T(s * HRK * 1.04, -.07 * HRK, .01), M4.RY(-s * .35), M4.RZ(s * g));
    G3.add({ mesh: G3.mesh.sphere(), M: M4.mul(M, M4.S(HRK * .21, HRK * .29, HRK * .12)), col: c, line: .011, rim: .2 });
    G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M, M4.T(s * HRK * .03, 0, HRK * .075), M4.S(HRK * .115, HRK * .175, HRK * .06)), col: m > 0 ? '#e0584a' : '#c9b7c4', recv: false }); }
}
const lerpHex3 = (a, b, t) => { const A = G3.hex(a), B = G3.hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(t)) * 255).toString(16).padStart(2, '0')).join(''); };
const orangK = o => { const B = orang(o); kuping3(B, o.kup || {}); return B; };
// cotton bud dari ujung luar a ke ujung dalam b (dunia). kotor 0..1 = kotoran di ujung b
function korek3(a, b, o = {}) {
  const d = V3.norm(V3.sub(b, a)), S = G3.mesh.sphere(), kt = clamp(o.kotor || 0), r = o.r || 1;
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, .0085 * r), col: KPG.batang, line: .006, recv: false });
  for (const [p, sg] of [[a, 1], [b, -1]]) for (const [u, q] of [[0, .021], [.022, .026], [.046, .022]]) G3.add({ mesh: S, M: M4.chain(M4.T(V3.add(p, V3.mul(d, sg * u * r))), M4.S(q * r)), col: sg < 0 && kt > 0 && u < .03 ? lerpHex3('#ffffff', KPG.kotor, kt * .85) : KPG.kapas, line: .006, recv: false });
  if (kt > 0) for (const [x, y, z, q] of [[.014, .012, .012, .016], [-.012, .01, .016, .013], [.004, -.014, .014, .014], [0, .016, -.006, .012]]) G3.add({ mesh: S, M: M4.chain(M4.T(V3.add(b, [x * r, y * r, z * r])), M4.S(q * r * kt)), col: KPG.kotor, line: .005, recv: false });
}
// cotton bud yang sedang masuk kuping tokoh B. dalam = berapa yang masuk, pj = panjang total
function korekDiKuping(B, s, dalam, o = {}) { const pj = o.pj || .3, w = p => M4.pt(B.HM, p); const a = w(titikK(s, pj - dalam)), b = w(titikK(s, -dalam)); korek3(a, b, o); return { a, b, pegang: w(titikK(s, (pj - dalam) * .62)) }; }
// meja kecil bundar + wadah cotton bud. bekas = jumlah bekas pakai di meja
function nakas3(x, z, o = {}) {
  const y = .62; G3.add({ mesh: G3.mesh.lathe('kp:meja', [[0, 0], [.27, 0], [.28, .02], [.28, .04], [0, .045]]), M: M4.T(x, y - .045, z), col: KPG.nakas, line: .011, rim: .2 });
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x, y - .04, z], [x, .03, z], .03), col: '#8a5a36', line: .009 }); G3.add({ mesh: G3.mesh.lathe('kp:kaki', [[0, 0], [.17, 0], [.15, .03], [0, .035]]), M: M4.T(x, 0, z), col: '#8a5a36', line: .009 }); bayang3(x, 0, z, .32, .26, .3);
  const J = [x - .1, y, z - .05]; G3.add({ mesh: G3.mesh.lathe('kp:wadah', [[0, 0], [.075, 0], [.085, .02], [.085, .13], [.078, .135], [.078, .02], [0, .018]]), M: M4.T(J), col: '#ff9fb8', line: .01, rim: .25 });
  const n = o.n == null ? 7 : o.n; for (let i = 0; i < n; i++) { const a = i * 2.4, r = .045 * (i % 3 ? 1 : .3); korek3([J[0] + Math.cos(a) * r, y + .24 + (i % 2) * .02, J[2] + Math.sin(a) * r], [J[0] + Math.cos(a) * r * .5, y + .03, J[2] + Math.sin(a) * r * .5]); }
  for (let i = 0; i < (o.bekas || 0); i++) { const u = [[.05, .13, .3], [.1, .06, -.5], [.02, .17, 1.2], [.15, .1, .9], [.1, .17, -.1]][i % 5], c = [x + u[0], y + .022 + i * .004, z + u[1] - .02], q = .085; korek3([c[0] - Math.cos(u[2]) * q, c[1], c[2] + Math.sin(u[2]) * q], [c[0] + Math.cos(u[2]) * q, c[1], c[2] - Math.sin(u[2]) * q], { kotor: .9, r: .85 }); }
  return { y, wadah: [J[0], y + .24, J[2]] };
}
// senter dari titik p ke arah q; kerucut cahaya sampai q
function senter3(p, q, nyala = 1) {
  const d = V3.norm(V3.sub(q, p)), a = V3.add(p, V3.mul(d, -.09)), b = V3.add(p, V3.mul(d, .09)), c = V3.add(p, V3.mul(d, .14));
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, .026), col: '#3f6fd1', line: .009, rim: .2 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(b, c, .042), col: '#2c3350', line: .009 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(c), M4.S(.036)), col: '#fff3a0', flat: 1, recv: false });
  return { ujung: c };
}
// gumpalan kotoran berwajah 3D: M pusat, r jari-jari
function kotoran3(M, r, face, o = {}) {
  const tx = G3.tex('kp:muka' + (o.id || 0), 512, 512, (c, w, h) => { c.fillStyle = KPG.kotor; c.fillRect(0, 0, w, h); if (face) propFace(c, w / 2, h / 2 - 10, 440, face, { t: o.t || 0 }); }, true);
  G3.add({ mesh: G3.mesh.rbox(1.7, 1.5, 1.5, .5), M: M4.mul(M, M4.S(r)), col: KPG.kotor, line: .011, rim: .3 });
  if (face) G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M, M4.T(0, 0, r * .765), M4.S(r * 1.25, r * 1.0, 1)), mode: 1, tex: tx, col: KPG.kotor, recv: false, cast: false, flat: .5 });
}
// eskalator naik: titik di jalur p 0..1 (0 bawah kiri, 1 atas kanan)
const ESK = { x0: -1.02, y0: .1, x1: .2, y1: .92, z: -.05 };
const eskPt = p => [lerp(ESK.x0, ESK.x1, p), lerp(ESK.y0, ESK.y1, p), ESK.z];
function eskalator3(t, jalan) {
  const n = 9, L = Math.hypot(ESK.x1 - ESK.x0, ESK.y1 - ESK.y0), a = Math.atan2(ESK.y1 - ESK.y0, ESK.x1 - ESK.x0), m = eskPt(.5);
  G3.add({ mesh: G3.mesh.rbox(L + .25, .3, .62, .04), M: M4.chain(M4.T(m[0] + .06, m[1] - .24, m[2]), M4.RZ(a)), col: '#7d87a8', line: .012 });
  for (let i = 0; i < n; i++) { const p = ((i + jalan) / n) % 1, q = eskPt(p); G3.add({ mesh: G3.mesh.rbox(.155, .1, .52, .01), M: M4.T(q[0], q[1] - .06, q[2]), col: '#aab3cc', line: .008, alpha: 1 }); G3.add({ mesh: G3.mesh.rbox(.02, .012, .52, .004), M: M4.T(q[0] - .068, q[1] - .008, q[2]), col: '#ffd23a', recv: false }); }
  { const z = -.36, e = eskPt(-.1), f = eskPt(1.08); G3.add({ mesh: G3.mesh.rbox(L + .1, .3, .02, .008), M: M4.chain(M4.T(m[0], m[1] + .1, m[2] + z), M4.RZ(a)), col: '#bfe6f5', line: .008 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([e[0], e[1] + .3, e[2] + z], [f[0], f[1] + .3, f[2] + z], .03), col: '#2c3350', line: .008 }); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([e[0], e[1] - .06, e[2] - z], [f[0], f[1] - .06, f[2] - z], .035), col: '#2c3350', line: .008 }); }
  G3.add({ mesh: G3.mesh.rbox(1.5, .16, .9, .03), M: M4.T(ESK.x1 + .82, ESK.y1 - .08, ESK.z), col: '#e9e2f2', line: .012 }); G3.add({ mesh: G3.mesh.rbox(1.3, ESK.y1 - .16, .7, .03), M: M4.T(ESK.x1 + .82, (ESK.y1 - .16) / 2, ESK.z), col: '#c7bcd9', line: .011 });
  G3.add({ mesh: G3.mesh.rbox(1.0, .06, .9, .02), M: M4.T(ESK.x0 - .55, .03, ESK.z), col: '#e9e2f2', line: .011 });
}
function mal3() {
  const f = G3.tex('kp:mal', 1024, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe3ee'); g.addColorStop(1, '#e6f4ea'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { rrect(c, 40 + i * 250, 330, 200, 300, 14); c.fillStyle = ['#ffd9a8', '#ffc4d2', '#cfe0ff', '#d9f2c4'][i]; c.fill(); c.lineWidth = 7; c.strokeStyle = 'rgba(29,24,32,.5)'; c.stroke(); c.fillStyle = ['#ef7f5a', '#d9577f', '#4f7fd1', '#4fae5a'][i]; c.fillRect(40 + i * 250, 300, 200, 60); c.strokeRect(40 + i * 250, 300, 200, 60); } });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 1.6, -1.6), M4.S(9, 6.4, 1)), mode: 1, tex: f, col: '#d6eef0', cast: false, s0: -1, s1: -.9 }); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .8), M4.RX(-Math.PI / 2), M4.S(9, 5, 1)), col: '#d9d2c4', cast: false, s0: -1, s1: -.9 });
}
// lengan jas dokter dari kanan layar menuju p, memegang pinset kecil
function dokter3(p, dr) {
  const e = V3.add(p, dr || [.75, .06, .25]), g = V3.lerp(p, e, .26), m = V3.lerp(p, e, .34);
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg(m, e, .075), col: '#ffffff', line: .012, rim: .2 }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(g), M4.S(.068)), col: '#8fd6e8', line: .01, rim: .2 });
  for (const s of [-1, 1]) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(V3.add(g, [0, s * .02, .02]), V3.add(p, [0, s * .006, 0]), .007), col: '#c9ced8', line: .005 });
}
// ================= 2D =================
// gelombang suara satu arah: dir = sudut, k = kekuatan
function gelArah(c, x, y, dir, k, t, col = '255,255,255', n = 4, L = 260, r0 = 30) { if (k <= 0) return; for (let i = 0; i < n; i++) { const p = (t * 1.6 + i / n) % 1, r = r0 + p * L; c.beginPath(); c.arc(x, y, r, dir - .55, dir + .55); c.lineWidth = 15 * (1 - p) + 5; c.lineCap = 'round'; c.strokeStyle = `rgba(29,24,32,${.55 * k * Math.sin(p * Math.PI)})`; c.stroke(); c.lineWidth = 9 * (1 - p) + 2; c.strokeStyle = `rgba(${col},${k * Math.sin(p * Math.PI)})`; c.stroke(); } }
// gumpalan kotoran 2D (elips bergelombang + muka)
function blobK(c, x, y, rx, ry, f, t, seed = 1) {
  c.save(); c.translate(x, y); c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, q = 1 + .06 * Math.sin(a * 5 + seed) + .035 * Math.sin(a * 9 + seed * 2 + t * 2); const X = Math.cos(a) * rx * q, Y = Math.sin(a) * ry * q; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.closePath(); fillStroke(c, KPG.kotor, 11);
  ellipse(c, -rx * .3, -ry * .5, rx * .32, ry * .14); c.fillStyle = 'rgba(255,240,190,.55)'; c.fill(); if (f) propFace(c, 0, ry * .06, Math.min(rx, ry) * 1.55, f, { t }); c.restore();
}
// cotton bud 2D mendatar, ujung kanan di (x, y)
function korek2(c, x, y, o = {}) { const L = 640, k = o.kotor || 0; line(c, x - L, y, x - 60, y, 34, INK); line(c, x - L, y, x - 60, y, 18, KPG.batang); rrect(c, x - 118, y - 40, 122, 80, 40); fillStroke(c, KPG.kapas, 10); c.fillStyle = 'rgba(120,130,160,.18)'; ellipse(c, x - 60, y + 18, 44, 12); c.fill(); if (k > 0) { for (const [dx, dy, r] of [[-6, -14, 17], [-12, 14, 14], [4, 2, 13]]) { circle(c, x + dx, y + dy, r * k); fillStroke(c, KPG.kotor, 6); } } }
const LK = { x0: 170, x1: 850, y: 900, h: 122 };   // liang kuping
const lkY = x => LK.y + 34 * Math.sin(clamp((x - LK.x0) / (LK.x1 - LK.x0)) * Math.PI);
const lkH = x => x < LK.x0 + 110 ? LK.h + 120 * Math.pow(1 - clamp((x - LK.x0 + 60) / 170), 1.7) : LK.h;
// penampang: luar di kiri, gendang di kanan. o: { fg (muka gendang), getar 0..1, jalan (fase kulit bergerak ke luar) }
function liangKuping(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#fbd9c5'); g.addColorStop(1, '#eea98d'); c.fillStyle = g; c.fillRect(-700, -700, 2700, 3400);
  const r = rng(12); c.fillStyle = 'rgba(214,120,96,.2)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(-300 + r() * 1800, -200 + r() * 2400, 14 + r() * 26, 0, TAU); c.fill(); }
  // dunia luar di kiri: daun kuping
  c.beginPath(); c.moveTo(-800, -800); c.lineTo(70, -800); c.bezierCurveTo(170, 200, 240, 520, LK.x0 - 40, LK.y - 250); c.lineTo(LK.x0 - 40, LK.y + 250); c.bezierCurveTo(200, 1250, 150, 1500, 20, 2800); c.lineTo(-800, 2800); c.closePath(); c.fillStyle = '#a9dcf5'; c.fill(); c.lineWidth = 13; c.strokeStyle = INK; c.stroke();
  // rongga di balik gendang
  rrect(c, LK.x1 - 10, LK.y - 190, 420, 380, 120); fillStroke(c, '#d98d78', 12);
  // liang
  const top = [], bot = []; for (let x = LK.x0 - 46; x <= LK.x1; x += 12) { top.push([x, lkY(x) - lkH(x)]); bot.push([x, lkY(x) + lkH(x)]); }
  c.beginPath(); [...top, ...bot.slice().reverse()].forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = KPG.liang; c.fill();
  const gx = c.createLinearGradient(LK.x0 - 50, 0, LK.x0 + 90, 0); gx.addColorStop(0, '#a9dcf5'); gx.addColorStop(1, 'rgba(255,231,216,0)'); c.fillStyle = gx; c.fill();
  for (const P of [top, bot]) { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = 13; c.lineCap = 'round'; c.strokeStyle = INK; c.stroke(); }
  // bulu halus / kulit yang bergeser ke luar
  for (let i = 0; i < 9; i++) { const u = ((i - (o.jalan || 0)) % 9 + 9) % 9 / 9, x = LK.x0 + 80 + u * (LK.x1 - LK.x0 - 130); for (const s of [-1, 1]) { const y = lkY(x) + s * lkH(x); line(c, x, y, x - 22, y - s * 34, 8, KPG.kulitDk); } }
  // gendang
  const gt = (o.getar || 0) * Math.sin(t * 46) * 9; ellipse(c, LK.x1 + gt, lkY(LK.x1), 46, LK.h + 12); fillStroke(c, KPG.gendang, 12); if (o.fg) { c.save(); c.translate(LK.x1 + 6 + gt, lkY(LK.x1)); c.scale(.62, 1); propFace(c, 0, 0, 175, o.fg, { t }); c.restore(); }
}
// kuping besar dari luar + lubang. o: { sumbat 0..1, f (muka sumbat), sinar 0..1 }
function kupingBesar(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const P = [[-70, -420], [110, -480], [270, -370], [310, -170], [240, 40], [190, 200], [110, 380], [-20, 440], [-130, 340], [-140, 130], [-185, -80], [-190, -290]], md = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length;
  c.beginPath(); let m0 = md(P[n - 1], P[0]); c.moveTo(m0[0], m0[1]); P.forEach((q, k) => { const e = md(q, P[(k + 1) % n]); c.quadraticCurveTo(q[0], q[1], e[0], e[1]); }); c.closePath(); fillStroke(c, '#f3f4fb', 20);
  c.beginPath(); c.moveTo(-90, -270); c.bezierCurveTo(0, -390, 220, -360, 215, -140); c.bezierCurveTo(210, 20, 120, 60, 110, 190); c.lineWidth = 30; c.lineCap = 'round'; c.strokeStyle = '#cfd2e6'; c.stroke();
  ellipse(c, -10, 10, 150, 165); c.fillStyle = '#d5d8ea'; c.fill(); ellipse(c, -10, 14, 122, 136); fillStroke(c, '#5a3a3a', 16);
  const g = c.createRadialGradient(-10, 14, 10, -10, 14, 130); g.addColorStop(0, 'rgba(20,8,14,.95)'); g.addColorStop(1, 'rgba(90,50,46,.1)'); ellipse(c, -10, 14, 116, 130); c.fillStyle = g; c.fill();
  c.save(); ellipse(c, -10, 14, 114, 128); c.clip(); if (o.sinar) { const q = c.createRadialGradient(-10, 14, 10, -10, 14, 170); q.addColorStop(0, `rgba(255,240,170,${.75 * o.sinar})`); q.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = q; c.fillRect(-200, -200, 400, 400); }
  if (o.sumbat > 0) { const k = o.sumbat; for (const [dx, dy, r, q] of [[-60, 60, 52, .2], [55, 66, 50, .35], [-70, -30, 50, .5], [62, -20, 52, .6], [0, -66, 56, .72], [0, 86, 50, .1]]) { const e = clamp((k - q) / .25); if (e > 0) { circle(c, -10 + dx, 14 + dy, r * backOut(e)); fillStroke(c, i2(dx), 9); } } const e = clamp((k - .55) / .4); if (e > 0) blobK(c, -10, 18, 88 * backOut(e), 84 * backOut(e), o.f, t, 3); } c.restore();
  c.restore();
}
const i2 = d => d > 0 ? '#c9851f' : '#e0a540';
// kantong garam
function garam2(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); rrect(c, -78, -100, 156, 200, 20); fillStroke(c, '#ffffff', 10); c.fillStyle = '#3f8cff'; c.fillRect(-73, -40, 146, 66); text(c, 'GARAM', 0, -5, 40, '#fff', INK, 0); for (const [a, b] of [[-30, 58], [0, 70], [28, 54]]) { rrect(c, a - 9, b - 9, 18, 18, 4); fillStroke(c, '#eaf4ff', 4); } rrect(c, -60, -118, 120, 26, 8); fillStroke(c, '#3f8cff', 8); c.restore(); }
// siaran TV: ayam jago menyanyi di panggung
function isiTV(c, w, h, t) { c.fillStyle = '#6a3fa8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { const a = -1.2 + i * .6 + Math.sin(t * 2 + i) * .14; path(c, [[w / 2 + (i - 2) * 160, 0], [w / 2 + Math.sin(a) * 700 - 80, h], [w / 2 + Math.sin(a) * 700 + 80, h]]); c.fillStyle = ['rgba(255,220,90,.3)', 'rgba(110,230,255,.3)'][i % 2]; c.fill(); } const y = h * .46 + Math.abs(Math.sin(t * 9)) * -18; circle(c, w / 2, y, 150); fillStroke(c, '#ffd23a', 14); propFace(c, w / 2, y, 270, Object.assign({}, EXPR.lega, { mouth: 'o', talk: .4 + .6 * Math.abs(Math.sin(t * 13)) }), { t }); for (let i = 0; i < 4; i++) { const p = (t * .9 + i / 4) % 1; c.globalAlpha = 1 - p; text(c, i % 2 ? '♪' : '♫', w * (.2 + .2 * i + (i > 1 ? .12 : 0)), h * .7 - p * 260, 96, '#fff', INK, 9); c.globalAlpha = 1; } }

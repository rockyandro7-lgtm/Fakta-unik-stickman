// ---------- nyamuk3d.js: aset 3D episode "Nyamuk ngiung di kuping" (22-12-2026) ----------
// Dipakai bersama kamar3d.js (KM3, kamarTex), props3d.js (bayang3), env_nyamuk.js (drawNyamuk 2D), tokoh3d.js (ROT_TELENTANG).
// Tokoh rebahan telentang di ranjang: kaki di NG.kakiX, kepala di bantal (NG.kepala), wajah menghadap ke atas.
const NG = { kakiX: -.15, lieY: .75, z: KM3.sitZ, kasur: KM3.seat };
NG.kepala = [NG.kakiX - 1.19, NG.lieY, NG.z];                     // pusat kepala tokoh rebahan (dunia)
NG.kuping = [NG.kepala[0], NG.lieY + .02, NG.z + .29];            // kuping sisi kamera
NG.mulut = [NG.kepala[0] + .12, NG.lieY + .27, NG.z];             // mulut/hidung (napas keluar ke atas)

// ===== tokoh rebahan + selimut tebal. o: { P (BUDI3/RANI3), who 'B'|'R', t, face, tutup 0..1 (selimut menutup kepala),
//   armL / armR (spesifikasi lengan stick3d, dunia), selimut false, kosong (ranjang tanpa tokoh, selimut rata) }
function rebah3d(o = {}) {
  const P = o.P || BUDI3, who = o.who || 'B', tex = kamarTex(who).selimut, col = who === 'R' ? HCP.selR : HCP.selB;
  const B = o.kosong ? null : stick3d(Object.assign({}, P, { x: NG.kakiX, y: NG.lieY, z: NG.z, rot: ROT_TELENTANG, t: o.t, face: o.face, headYaw: o.headYaw || 0, headTilt: o.headTilt || 0, headPitch: o.headPitch || 0,
    arms: { L: o.armL || [.15, -.05], R: o.armR || [.15, -.05] } }));
  if (o.selimut !== false) {
    const tp = clamp(o.tutup || 0), x0 = o.kosong ? KM3.sitX - .3 : lerp(NG.kepala[0] + .36, KM3.bedX0 + .08, easeInOut(tp)), x1 = KM3.bedX1 + .02, bd = KM3.bedZ1 - KM3.bedZ0;
    G3.add({ mesh: G3.mesh.rbox(x1 - x0, o.kosong ? .14 : .46, bd + .04, o.kosong ? .06 : .2), M: M4.T((x0 + x1) / 2, KM3.seat + (o.kosong ? .04 : .22), (KM3.bedZ0 + KM3.bedZ1) / 2), col, mode: 1, tex, line: .011, rim: .15 });
    // lipatan atas selimut (lebih terang) di dekat dada
    if (tp < .95 && !o.kosong) G3.add({ mesh: G3.mesh.rbox(.14, .07, bd + .05, .035), M: M4.T(x0 + .07, KM3.seat + .44, (KM3.bedZ0 + KM3.bedZ1) / 2), col: mixC(col, '#ffffff', .45), line: .008, rim: .15 });
    if (tp > .3) { const k = easeOut(inv(.3, 1, tp)); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(NG.kepala[0] - .02, NG.lieY + .02, NG.z), M4.S(.36 * k + .01, .34 * k + .01, .44 * k + .01)), col, mode: 1, tex, line: .011, rim: .15 }); }
  }
  return B;
}

// ===== kipas angin berdiri. (x, z) = titik dasar. o: { yaw (0 = menghadap +Z), tilt (menunduk), t, nyala 0..1, face, key, tinggi }
// hasil: { pusat (titik tengah baling-baling), arah (vektor hembusan) }
function kipas3d(x, z, o = {}) {
  const t = o.t || 0, on = o.nyala == null ? 1 : o.nyala, hy = o.tinggi || .86, BL = '#4f86d9', WH = '#f4f4f0';
  const F0 = M4.T(x, 0, z), A0 = (m, it) => G3.add(Object.assign({ M: M4.mul(F0, m) }, it));
  A0(M4.I(), { mesh: G3.mesh.lathe('kipas:alas', [[0, 0], [.17, 0], [.175, .025], [.12, .05], [.03, .06], [0, .06]]), col: WH, line: .009, rim: .2 });
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x, .05, z], [x, hy - .06, z], .022), col: WH, line: .008 });
  // tombol di alas
  for (let i = 0; i < 3; i++) A0(M4.chain(M4.RY(-.35 + i * .35), M4.T(0, .045, .135)), { mesh: G3.mesh.rbox(.035, .022, .03, .008), col: i === 1 && on > .5 ? '#ff5a3c' : '#cfd6e6', line: .005 });
  const F = M4.chain(M4.T(x, hy, z), M4.RY(o.yaw || 0), M4.RX(o.tilt || 0)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it));
  A(M4.chain(M4.T(0, 0, -.1), M4.S(.075, .075, .1)), { mesh: G3.mesh.sphere(), col: WH, line: .009, rim: .25 });
  A(M4.chain(M4.T(0, -.04, -.05), M4.S(.03, .06, .03)), { mesh: G3.mesh.sphere(), col: WH, line: .006 });
  // baling-baling: berputar; kalau kencang jadi cakram tembus pandang
  const a = t * 31 * on, blur = on > .5;
  for (let k = 0; k < 3; k++) A(M4.chain(M4.T(0, 0, .015), M4.RZ(a + k * TAU / 3), M4.T(.1, 0, 0), M4.RY(.35), M4.S(.105, .055, .008)), { mesh: G3.mesh.sphere(), col: BL, alpha: blur ? .35 : 0, line: blur ? 0 : .006, rim: .3 });
  if (blur) A(M4.chain(M4.T(0, 0, .016), M4.RX(Math.PI / 2), M4.S(.2, .004, .2)), { mesh: G3.mesh.lathe('kipas:cakram', [[0, -1], [1, -1], [1, 1], [0, 1]]), col: '#9cc3f5', alpha: .32, recv: false, cast: false });
  // kurungan: dua cincin + jari-jari depan
  const ring = (r, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const q = i / n * TAU; p.push([Math.cos(q) * r, Math.sin(q) * r, 0]); } return p; };
  A(M4.T(0, 0, .055), { mesh: G3.mesh.path('kipas:ring1', ring(.215), .008, 8), col: WH, line: .005 });
  A(M4.T(0, 0, -.035), { mesh: G3.mesh.path('kipas:ring2', ring(.205), .007, 8), col: WH });
  for (let k = 0; k < 12; k++) { const q = k / 12 * TAU, c = Math.cos(q), s = Math.sin(q); G3.add({ mesh: G3.mesh.tube(), M: M4.mul(F, M4.seg([c * .05, s * .05, .07], [c * .215, s * .215, .055], .0035)), col: WH }); }
  A(M4.chain(M4.T(0, 0, .065), M4.S(.055, .055, .022)), { mesh: G3.mesh.sphere(), col: BL, line: .006, rim: .3 });
  if (o.face) {
    const tx = G3.tex('kipas:muka:' + (o.key || 'a'), 256, 256, c => { c.translate(128, 132); drawFace(c, 0, 0, 92, o.face, { t }, null); }, true);
    A(M4.chain(M4.T(0, .002, .089), M4.S(.1, .1, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: tx, flat: .6, cast: false, recv: false });
  }
  bayang3(x, 0, z, .22, .22, .25);
  return { pusat: M4.pt(F, [0, 0, .07]), arah: V3.norm(M4.dir(F, [0, 0, 1])), F };
}

// ===== saklar lampu di dinding belakang. nyala 0/1
function saklar3d(x, y, nyala) {
  const z = KM3.wall;
  G3.add({ mesh: G3.mesh.rbox(.12, .18, .03, .02), M: M4.T(x, y, z + .015), col: '#ffffff', line: .007 });
  G3.add({ mesh: G3.mesh.rbox(.05, .08, .025, .01), M: M4.chain(M4.T(x, y, z + .035), M4.RX(nyala ? -.25 : .25)), col: '#dfe4ee', line: .005 });
}
// ===== lampu tidur di nakas (kap + bohlam)
function lampuTidur3d(x, z, nyala = 1) {
  const y = .605;
  G3.add({ mesh: G3.mesh.lathe('lampu:kaki', [[0, 0], [.06, 0], [.05, .02], [.015, .04], [.015, .17], [0, .17]]), M: M4.T(x, y, z), col: '#8a5a34', line: .007 });
  G3.add({ mesh: G3.mesh.lathe('lampu:kap', [[.11, 0], [.12, .002], [.07, .12], [.065, .122], [.1, 0]]), M: M4.T(x, y + .14, z), col: nyala ? '#ffe7a8' : '#e9d6b0', line: .008, flat: nyala ? .8 : 0 });
}

// ===== nyamuk 2D di titik 3D (dipanggil SESUDAH draw3d supaya proyeksi = kamera adegan). o: opsi drawNyamuk + s (skala dasar)
function nyamuk3(ctx, p, o = {}) {
  const a = G3.project(p); if (a[2] <= .05) return null;
  scr(ctx, c => drawNyamuk(c, a[0], a[1], (o.s || .5) * 2.2 / a[2], Object.assign({ t: o.t || 0 }, o)));
  return a;
}
// posisi nyamuk mengitari titik c (orbit lonjong + goyang), fase ph
function orbit3(c, t, r = .22, sp = 2.4, ph = 0) {
  const a = t * sp + ph;
  return [c[0] + Math.cos(a) * r, c[1] + .06 + Math.sin(a * 1.7) * .05 + Math.sin(t * 7.3 + ph) * .012, c[2] + Math.sin(a) * r * .8];
}
// gelombang bunyi "ngiung" (busur kecil di sekitar nyamuk, layar). k = kekuatan, rMax = sejauh mana suaranya sampai
function ngiungGel(c, x, y, k, t, rMax = 140, col = '255,255,255') {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const p = (t * 2.2 + i / 3) % 1, r = 30 + p * rMax; c.beginPath(); c.arc(x, y, r, -1.1, 1.1); c.lineWidth = 7 * (1 - p) + 1; c.strokeStyle = `rgba(${col},${k * (1 - p)})`; c.stroke(); c.beginPath(); c.arc(x, y, r, Math.PI - 1.1, Math.PI + 1.1); c.stroke(); }
}
// ===== malam: layar digelapkan biru (multiply) + cahaya hangat. o.glow: [[x, y, r, a, 'r,g,b']] koordinat layar
function malam(ctx, k, o = {}) {
  if (k <= 0) return;
  scr(ctx, c => {
    c.globalCompositeOperation = 'multiply'; c.fillStyle = mixC('#ffffff', o.col || '#5560b4', clamp(k)); c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    for (const [x, y, r, a, col] of o.glow || []) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col || '255,190,110'},${a * k})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  });
}
// ===== jejak napas (layar): pita uap biru muda dari titik a melengkung ke b. k = panjang yang sudah terbentuk, buyar 0..1 = tercerai-berai
function jejakNapas(ctx, a, b, k, t, o = {}) {
  if (k <= 0) return; const by = clamp(o.buyar || 0), R = rng(o.seed || 3), n = 26, bend = o.bend == null ? 160 : o.bend;
  scr(ctx, c => {
    for (let i = 0; i < n; i++) {
      const q = i / (n - 1); if (q > k) break;
      const nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny) || 1, w = Math.sin(q * Math.PI) * bend + Math.sin(q * 9 - t * 2.5) * 22;
      let x = lerp(a[0], b[0], q) + nx / L * w, y = lerp(a[1], b[1], q) + ny / L * w;
      const sx = (R() - .5) * 900, sy = (R() - .5) * 700; x += sx * by + (o.angin || [0, 0])[0] * by * q; y += sy * by + (o.angin || [0, 0])[1] * by * q;
      const r = (26 + q * 34) * (1 + by * .6), al = (o.a || .5) * (1 - by * .85) * (1 - Math.max(0, q - k + .15) / .15 * (k < 1 ? 1 : 0));
      uap(c, x, y, r, al, o.col || '170,225,255');
    }
  });
}
// ===== bentol merah (layar), k 0..1 muncul
function bentol(c, x, y, r, k) { if (k <= 0) return; const s = backOut(clamp(k)); c.beginPath(); c.arc(x, y, r * s * 1.6, 0, TAU); c.fillStyle = 'rgba(255,80,80,.35)'; c.fill(); c.beginPath(); c.arc(x, y, r * s, 0, TAU); c.fillStyle = '#ff5a4e'; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(x - r * .3 * s, y - r * .3 * s, r * .28 * s, 0, TAU); c.fillStyle = 'rgba(255,255,255,.6)'; c.fill(); }

// ===== latar polos bersinar (dinding jauh) untuk panel tokoh berdiri
function latar3d(a, b) { const tx = G3.tex('latar:' + a + b, 1080, 1920, c => bgSinar(c, a, b, 0)); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 1.0, -3.2), M4.S(8, 14.2, 1)), mode: 1, tex: tx, col: a, flat: 1, recv: false, cast: false, s0: -1, s1: -.9 }); }

// ===== jalan kampung malam + gerobak sate (analogi kalimat 12)
function jalanTex() {
  return {
    aspal: G3.tex('jalan:aspal', 1024, 1024, (c, w, h) => { c.fillStyle = '#6b6f80'; c.fillRect(0, 0, w, h); const r = rng(11); for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.06)'; c.fillRect(r() * w, r() * h, 6, 6); } c.fillStyle = '#e8e2c8'; for (let x = 40; x < w; x += 220) c.fillRect(x, h * .62, 120, 16); }, false, true),
    tembok: G3.tex('jalan:tembok', 2048, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2260'); g.addColorStop(.55, '#454a9a'); g.addColorStop(1, '#454a9a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      const r = rng(4); c.fillStyle = '#fff8d8'; for (let i = 0; i < 50; i++) { c.globalAlpha = .4 + r() * .6; c.beginPath(); c.arc(r() * w, r() * h * .35, 2 + r() * 2.5, 0, TAU); c.fill(); } c.globalAlpha = 1;
      // deretan rumah kampung
      const cols = ['#e9b872', '#a7d39a', '#f2a07b', '#9cc3e6', '#e9d27a'];
      for (let i = 0; i < 7; i++) { const x = i * 300 - 40, y = h * .42 + (i % 2) * 40; c.fillStyle = cols[i % 5]; c.fillRect(x, y, 270, h - y); c.strokeStyle = '#2a2140'; c.lineWidth = 10; c.strokeRect(x, y, 270, h - y);
        c.beginPath(); c.moveTo(x - 25, y); c.lineTo(x + 135, y - 120); c.lineTo(x + 295, y); c.closePath(); c.fillStyle = '#b2493c'; c.fill(); c.stroke();
        c.fillStyle = '#ffe29a'; c.fillRect(x + 50, y + 90, 70, 80); c.strokeRect(x + 50, y + 90, 70, 80); c.fillStyle = '#5a3a2a'; c.fillRect(x + 160, y + 110, 70, h - y - 110); c.strokeRect(x + 160, y + 110, 70, h - y - 110); }
    }, false, true),
  };
}
function jalan3d() {
  const X = jalanTex();
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 0), M4.RX(-Math.PI / 2), M4.S(12, 8, 1)), mode: 1, tex: X.aspal, col: '#6b6f80', cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.1, -2.6), M4.S(12, 4.2, 1)), mode: 1, tex: X.tembok, col: '#454a9a', cast: false, flat: 1, s0: -1, s1: -.9 });
}
// gerobak sate: (x, z) dasar, menghadap +Z. hasil: { asap: titik pemanggang (dunia), lampu }
function gerobak3d(x, z, o = {}) {
  const t = o.t || 0, F = M4.chain(M4.T(x, 0, z), M4.RY(o.yaw || 0)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)), KY = '#c68a55';
  A(M4.T(0, .62, 0), { mesh: G3.mesh.rbox(1.2, .5, .5, .05), col: '#f4c542', line: .011, rim: .2 });
  A(M4.T(0, .88, 0), { mesh: G3.mesh.rbox(1.28, .05, .56, .02), col: KY, line: .009 });
  A(M4.T(0, .38, 0), { mesh: G3.mesh.rbox(1.24, .04, .54, .02), col: KY, line: .008 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) A(M4.T(sx * .55, .2, sz * .2), { mesh: G3.mesh.rbox(.05, .4, .05, .015), col: KY, line: .007 });
  for (const sz of [-1, 1]) A(M4.chain(M4.T(.25, .25, sz * .3), M4.RX(Math.PI / 2), M4.S(.25, .03, .25)), { mesh: G3.mesh.lathe('roda', [[0, -1], [.85, -1], [1, -.6], [1, .6], [.85, 1], [0, 1]]), col: '#39415f', line: .009 });
  // kaca etalase + atap
  A(M4.T(-.25, 1.1, 0), { mesh: G3.mesh.rbox(.6, .4, .45, .03), col: '#cfeaff', alpha: .45, recv: false });
  for (const sx of [-1, 1]) G3.add({ mesh: G3.mesh.tube(), M: M4.mul(F, M4.seg([sx * .58, .9, .25], [sx * .58, 1.55, .25], .018)), col: KY, line: .006 });
  A(M4.T(0, 1.58, .05), { mesh: G3.mesh.rbox(1.4, .05, .7, .02), col: '#d23a2a', line: .009 });
  // pemanggang + arang + tusuk sate
  A(M4.T(.38, .95, .05), { mesh: G3.mesh.rbox(.42, .1, .3, .02), col: '#3a3440', line: .008 });
  A(M4.T(.38, 1.005, .05), { mesh: G3.mesh.rbox(.38, .01, .26, .004), col: '#ff7a2a', flat: 1, recv: false });
  for (let i = 0; i < 6; i++) { const zz = -.08 + i * .045; G3.add({ mesh: G3.mesh.tube(), M: M4.mul(F, M4.seg([.2, 1.03, zz], [.6, 1.03, zz], .005)), col: '#e8d2a0' }); for (let j = 0; j < 3; j++) A(M4.chain(M4.T(.3 + j * .07, 1.035, zz), M4.S(.026, .022, .022)), { mesh: G3.mesh.sphere(), col: '#8a3a1e', line: .004 }); }
  // papan tulisan
  const tx = G3.tex('gerobak:papan', 512, 160, c => { rrect(c, 10, 10, 492, 140, 24); fillStroke(c, '#fff7e0', 8); text(c, 'SATE AYAM', 256, 84, 74, '#d23a2a', INK, 0); });
  A(M4.chain(M4.T(0, .64, .252), M4.S(.9, .28, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: tx, cast: false });
  // lampu petromaks
  G3.add({ mesh: G3.mesh.sphere(), M: M4.mul(F, M4.chain(M4.T(-.5, 1.35, .15), M4.S(.07, .09, .07))), col: '#fff3c0', flat: 1, line: .006 });
  bayang3(x, 0, z, .8, .4, .3);
  return { asap: M4.pt(F, [.38, 1.1, .05]), lampu: M4.pt(F, [-.5, 1.35, .15]) };
}

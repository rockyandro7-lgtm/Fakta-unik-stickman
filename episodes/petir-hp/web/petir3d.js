// ---------- petir3d.js: aset episode "Ada Petir, HP Harus Dimatiin?" (23-12-2026) ----------
// 3D: kaleng biskuit, handuk pembungkus, genangan banjir + got. 2D: awan petir berwajah, rumah potongan + tiang listrik + kabel menyala.
const PTR = { kaleng: '#d8443c', kalengDk: '#a92f2c', handuk: '#6fc1e8', awan: '#6d79a8', awanHi: '#97a3cf', kabel: '#2c3350', nyala: '#ffe45a', air: '#8a7a55', rumah: '#fbe3bd', atap: '#c9483a' };
// layar HP Rani: gim sederhana (pesawat + bintang jatuh). layar HP Budi: obrolan
function isiGim(c, t) {
  const g = c.createLinearGradient(0, -LH, 0, LH); g.addColorStop(0, '#5a4fd6'); g.addColorStop(1, '#ff9bd0'); c.fillStyle = g; c.fillRect(-LW, -LH, LW * 2, LH * 2);
  for (let i = 0; i < 7; i++) { const y = ((t * 170 + i * 97) % 640) - 320, x = Math.sin(i * 2.7) * 95; star5(c, x, y, 22, t * 2 + i, i % 3 ? '#ffe14d' : '#7cf0ff'); }
  const px = Math.sin(t * 2.1) * 80; path(c, [[px, 130], [px + 34, 200], [px, 180], [px - 34, 200]]); fillStroke(c, '#ffffff', 7);
  text(c, String(120 + Math.floor(t * 3) * 10), 0, -215, 54, '#fff', INK, 8);
}
function isiObrol(c, t) {
  c.fillStyle = '#e9f2ff'; c.fillRect(-LW, -LH, LW * 2, LH * 2); c.fillStyle = '#3f8cff'; c.fillRect(-LW, -LH, LW * 2, 84); circle(c, -90, -LH + 46, 24); c.fillStyle = '#ffd23a'; c.fill();
  [[-30, -150, 170, 0], [30, -70, 180, 1], [-40, 10, 150, 0], [24, 90, 190, 1], [-22, 170, 184, 0]].forEach(([x, y, w, me]) => { rrect(c, x - w / 2, y - 30, w, 60, 22); c.fillStyle = me ? '#b9f2c6' : '#ffffff'; c.fill(); c.fillStyle = 'rgba(40,50,90,.35)'; c.fillRect(x - w / 2 + 18, y - 10, w - 60, 8); c.fillRect(x - w / 2 + 18, y + 8, w - 90, 8); });
}
// kaleng biskuit: M = pusat alas. tutup 0..1 (0 tertutup, 1 terangkat), tutupM = matriks tutup lepas
function kaleng3(M, o = {}) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it));
  const tx = G3.tex('ptr:kaleng', 1536, 384, (c, w, h) => { c.fillStyle = PTR.kaleng; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd23a'; c.fillRect(0, 18, w, 16); c.fillRect(0, h - 34, w, 16); for (const x of [0, w / 2, w]) { ellipse(c, x, h / 2, 250, 118); c.fillStyle = '#fff3d6'; c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); text(c, 'BISKUIT', x, h / 2 + 36, 82, '#b8302a', INK, 0); for (const dx of [-90, 0, 90]) { circle(c, x + dx, h / 2 - 44, 34); fillStroke(c, '#d99a4e', 6); for (const [a, b] of [[-9, -8], [9, -6], [0, 10]]) { circle(c, x + dx + a, h / 2 - 44 + b, 4); c.fillStyle = '#8a5a2a'; c.fill(); } } } });
  A(M4.I(), { mesh: G3.mesh.lathe('ptr:badan', [[.165, 0], [.17, .01], [.17, .235], [.165, .245]]), col: PTR.kaleng, mode: 1, tex: tx, line: .011, rim: .3 });
  A(M4.T(0, .004, 0), { mesh: G3.mesh.lathe('ptr:alas', [[.165, 0], [.165, .004], [0, .004]]), col: PTR.kalengDk });
  A(M4.T(0, .238, 0), { mesh: G3.mesh.lathe('ptr:isi', [[.16, 0], [.16, .003], [0, .003]]), col: '#5a2430', recv: false });
  const Mt = o.tutupM || M4.mul(M, M4.T(0, .24, 0));
  if (o.tutup !== false) G3.add({ mesh: G3.mesh.lathe('ptr:tutup', [[0, 0], [.178, 0], [.18, .008], [.18, .05], [.172, .058], [0, .06]]), M: Mt, col: '#c23a34', line: .011, rim: .3 });
  return { mulut: M4.pt(M, [0, .25, 0]), kiri: M4.pt(M, [-.18, .12, .02]), kanan: M4.pt(M, [.18, .12, .02]) };
}
const handukTex = () => G3.tex('ptr:handuk', 512, 512, (c, w, h) => { c.fillStyle = PTR.handuk; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; for (const x of [60, 120, 392, 452]) c.fillRect(x - 13, 0, 26, h); c.fillStyle = 'rgba(255,255,255,.16)'; const r = rng(3); for (let i = 0; i < 500; i++) c.fillRect(r() * w, r() * h, 5, 5); });
// HP dibungkus handuk: k 0 = lembaran di bawah HP, 1 = buntalan
function buntalan3(M, k, o = {}) {
  const w = lerp(.46, .26, k), h = lerp(.02, .15, k), d = lerp(.4, .34, k);
  const q = Math.round(k * 12) / 12, W1 = +lerp(.46, .26, q).toFixed(3), H1 = +lerp(.024, .15, q).toFixed(3), D1 = +lerp(.4, .34, q).toFixed(3);
  G3.add({ mesh: G3.mesh.rbox(W1, H1, D1, Math.min(.07, H1 / 2)), M: M4.chain(M, M4.T(0, h / 2, 0), M4.S(w / W1, h / H1, d / D1)), col: PTR.handuk, mode: 1, tex: handukTex(), line: .01, rim: .15 });
}
// air banjir: bidang datar setinggi y + riak di titik (gx, gz)
function banjir3(t, y, gx, gz) {
  if (y <= .003) return; const tx = G3.tex('ptr:air', 1024, 1024, (c, w, h) => { c.fillStyle = '#9a8a62'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,250,225,.5)'; c.lineWidth = 9; const u = (gx + 4.2) / 10 * w, v = h - (1.4 - gz + 2.7) / 5.4 * h; for (let i = 0; i < 5; i++) { const p = (t * .55 + i / 5) % 1; c.globalAlpha = 1 - p; ellipse(c, u, h - (h - v), 20 + p * 230, (20 + p * 230) * 1.85 * .5); c.stroke(); } c.globalAlpha = 1; c.strokeStyle = 'rgba(255,250,225,.35)'; c.lineWidth = 6; const r = rng(4); for (let i = 0; i < 34; i++) { const x = r() * w, yy = r() * h, L = 30 + r() * 50, ph = Math.sin(t * 2 + i) * 10; c.beginPath(); c.moveTo(x, yy + ph); c.quadraticCurveTo(x + L / 2, yy - 10 + ph, x + L, yy + ph); c.stroke(); } }, true);
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(.8, y, 1.4), M4.RX(-Math.PI / 2), M4.S(10, 5.4, 1)), mode: 1, tex: tx, col: '#9a8a62', alpha: .82, cast: false, recv: false, flat: .8 });
}
// lubang got di lantai
function got3(x, z) { G3.add({ mesh: G3.mesh.lathe('ptr:got', [[.24, 0], [.24, .012], [.19, .014], [0, .014]]), M: M4.T(x, .002, z), col: '#8a90a4', line: .01 }); G3.add({ mesh: G3.mesh.lathe('ptr:gotl', [[.185, 0], [.185, .003], [0, .003]]), M: M4.T(x, .015, z), col: '#2a2f45', recv: false }); }

// semburan air keruh dari lubang got: gundukan air + semburan lancip + tetesan kecil
function semburGot(t, x, y, z, k = 1) {
  const g = 1 + Math.sin(t * 13) * .06, h = (.42 + Math.sin(t * 9) * .035) * k;
  G3.add({ mesh: G3.mesh.lathe('ptr:gunduk', [[.2, 0], [.13, .03], [.08, .09], [.04, .14], [0, .15]]), M: M4.chain(M4.T(x, y - .005, z), M4.S(g, .9 * k, g)), col: '#857852', line: .004, recv: false });
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .4, q = .75 + .25 * Math.sin(t * 11 + i * 2.1), e = [x + Math.cos(a) * .17 * q, y + h * (i % 2 ? .82 : 1) * q, z + Math.sin(a) * .17 * q]; let P = null; for (let j = 0; j <= 6; j++) { const u = j / 6, w = [lerp(x, e[0], u * u), lerp(y, e[1], Math.sin(u * Math.PI / 2)), lerp(z, e[2], u * u)]; if (P) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(P, w, lerp(.05, .018, u)), col: '#b5a474', line: .007, recv: false }); P = w; } G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(.026)), col: '#d9cfa8', line: .007, recv: false }); }
  const R = rng(8); for (let i = 0; i < 26; i++) { const a = R() * TAU, v = .6 + R() * .6, p = (t * (.9 + R() * .5) + R()) % 1, hh = h * (.6 + 3.2 * p - 3.8 * p * p) * v, r = .06 + p * .34 * v; if (hh > 0) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x + Math.cos(a) * r, y + hh, z + Math.sin(a) * r), M4.S(.011 + .012 * R())), col: '#d9cfa8', line: .005, recv: false }); }
}

// ================= 2D: dunia penjelasan =================
function awanPetir(c, x, y, s, f, t) {
  c.save(); c.translate(x, y); c.scale(s, s * (1 + Math.sin(t * 2.2) * .012));
  const B = [[-230, 20, 105], [-130, -60, 135], [20, -95, 165], [170, -45, 130], [250, 30, 95], [0, 40, 150], [-120, 50, 110], [130, 55, 115]];
  c.beginPath(); for (const [a, b, r] of B) { c.moveTo(a + r, b); c.arc(a, b, r, 0, TAU); } c.lineWidth = 26; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); c.fillStyle = PTR.awan; c.fill();
  c.beginPath(); for (const [a, b, r] of B.slice(0, 5)) { c.moveTo(a + r * .75 - 14, b - r * .2); c.arc(a - 14, b - r * .2, r * .72, 0, TAU); } c.fillStyle = PTR.awanHi; c.fill();
  if (f) drawFace(c, 0, 10, 1, f, { t }, null); c.restore();
}
const mukaAwan = (c, x, y, w, f, t) => propFace(c, x, y, w, f, { t });
// pulsa energi mengikuti polyline pts (dunia 2D). q 0..1 = posisi kepala pulsa
function polyPt(P, q) { let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(l); L += l; } let d = clamp(q) * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const u = seg[i] ? clamp(d / seg[i]) : 0; return [lerp(P[i][0], P[i + 1][0], u), lerp(P[i][1], P[i + 1][1], u), i]; } d -= seg[i]; } return P[P.length - 1]; }
function garisNyala(c, P, q, t, o = {}) {
  if (q <= 0) return; const e = polyPt(P, q), pts = P.slice(0, e[2] + 1).concat([[e[0], e[1]]]), st = (lw, col) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = lw; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  st(46 + Math.sin(t * 30) * 5, 'rgba(255,228,90,.3)'); st(28, 'rgba(255,228,90,.55)'); st(13, '#fff9d0');
  if (q < 1 || o.ujung) { circle(c, e[0], e[1], 44 + Math.sin(t * 26) * 6); c.fillStyle = 'rgba(255,240,140,.6)'; c.fill(); burst(c, e[0], e[1], 40 + Math.sin(t * 22) * 4, 9, '#fff3a0', 4); }
  return e;
}
// rumah potongan + tiang listrik. KB2 = jalur kabel dari tiang ke stopkontak
const KB2 = [[-330, 560], [-120, 640], [120, 660], [330, 700], [330, 830], [560, 830], [560, 1090], [700, 1090]];
function rumahPotong(c, t, o = {}) {
  // langit badai + tanah
  const g = c.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#39456f'); g.addColorStop(1, '#8b98c4'); c.fillStyle = g; c.fillRect(-1600, -900, 4600, 3000); if (o.kilat) { c.fillStyle = `rgba(235,238,255,${.5 * o.kilat})`; c.fillRect(-1600, -900, 4600, 3000); }
  const r = rng(17); c.lineCap = 'round'; for (let i = 0; i < 130; i++) { const sp = 1300 + r() * 600, x = -1200 + r() * 3300, y = (r() * 2400 + t * sp) % 2400 - 700; c.lineWidth = 5; c.strokeStyle = 'rgba(225,238,255,.35)'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 12, y + 56); c.stroke(); }
  c.fillStyle = '#5e9a63'; c.fillRect(-1600, 1420, 4600, 900); line(c, -1600, 1420, 3000, 1420, 13);
  // tiang listrik
  rrect(c, -362, 420, 64, 1010, 12); fillStroke(c, '#9a6a42', 12); rrect(c, -520, 520, 380, 40, 10); fillStroke(c, '#9a6a42', 11); for (const x of [-480, -330, -180]) { rrect(c, x - 20, 478, 40, 46, 10); fillStroke(c, '#dfe8f2', 9); }
  c.beginPath(); c.moveTo(-480, 478); c.quadraticCurveTo(-900, 640, -1500, 520); c.moveTo(-180, 478); c.quadraticCurveTo(-900, 700, -1500, 580); c.lineWidth = 12; c.strokeStyle = PTR.kabel; c.stroke();
  // rumah
  rrect(c, 280, 720, 900, 700, 10); fillStroke(c, PTR.rumah, 15); c.fillStyle = '#f3cf9c'; c.fillRect(290, 1330, 880, 84); line(c, 288, 1330, 1172, 1330, 10);
  path(c, [[190, 740], [730, 380], [1270, 740]]); fillStroke(c, PTR.atap, 16); path(c, [[190, 740], [1270, 740], [1270, 700], [190, 700]]); fillStroke(c, '#a83a30', 12);
  // jendela kecil
  rrect(c, 900, 830, 190, 190, 12); fillStroke(c, '#5c6aa0', 12, INK); line(c, 995, 830, 995, 1020, 9, '#fffaf0'); line(c, 900, 925, 1090, 925, 9, '#fffaf0');
  // kabel tiang -> rumah -> dinding -> stopkontak
  const st = (lw, col) => { c.beginPath(); KB2.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = lw; c.strokeStyle = col; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  st(24, INK); st(12, o.sorot ? mixC('#55608c', '#ffe45a', o.sorot) : '#55608c');
  rrect(c, 290, 770, 80, 110, 10); fillStroke(c, '#dfe8f2', 9); circle(c, 330, 812, 22); fillStroke(c, '#ffffff', 6); line(c, 330, 812, 342, 798, 5, '#e5262a');
}

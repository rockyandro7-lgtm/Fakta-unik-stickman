// ---------- adegan3d.js (25-12-2026, batch 4-9 Januari): cara singkat menulis shot 3D v9. Muat sesudah props3db.js, sebelum aset episode. ----------
// BR(a, b, o, segs, tags, post): satu SH dari detik a sampai b. segs = [[t0, camA, camB, opsiPotong, adegan(t, u), layar(ctx, t, u, hasil)], ...]
//   adegan() menggambar 3D dan boleh mengembalikan nilai (mis. titik) yang dipakai layar(). u = detik sejak potongan itu mulai.
// tags = [[tulisan, mulai, selesai, warna, y, ukuran, miring], ...]; ukuran kosong = pas lebar layar.
function adegan(ctx, t, segs, tEnd) {
  const cam = potong(t, segs.map(s => [s[0], s[1], s[2], s[3]]), tEnd); let i = 0, R; while (i + 1 < segs.length && t >= segs[i + 1][0]) i++;
  const u = t - segs[i][0]; draw3d(ctx, cam, () => { R = segs[i][4](t, u); }); if (segs[i][5]) segs[i][5](ctx, t, u, R); return i;
}
const pasTag = s => Math.min(140, Math.round(1500 / Math.max(6, s.length)));
const TG = (ctx, t, L) => (L || []).forEach(([s, a, b, col, y, size, rot, x]) => tag(ctx, s, win(t, a, b), col || '#ffffff', x || W / 2, y || (window.REEL || {}).TAG_Y || 290, size || pasTag(s), rot == null ? .025 : rot));
const BR = (a, b, o, segs, tags, post) => SH(a, b, o || {}, (ctx, lt, t) => { adegan(ctx, t, segs, b); if (post) post(ctx, t); TG(ctx, t, tags); });
// lengan siap pakai (satuan meter dari kaki tokoh)
const LG = { turun: [.3, -.12], siap: lok(.2, .6, .2, [.9, -.4, 0]), dada: lok(.18, .96, .24, [.9, -.5, 0]), pinggang: lok(.17, .55, .2, [.9, -.4, 0]), tunjuk: lok(.24, 1.02, .3, [.9, -.6, 0]), atas: lok(.36, 1.24, .1, [1, -.2, 0]), lebar: lok(.42, .9, .14, [.9, -.4, 0]), pipi: lok(.24, 1.04, .22, [1, -.6, 0]), kepala: lok(.2, 1.42, .06, [1.2, .2, 0]), dagu: lok(.07, .93, .27, [.9, -.7, 0]), hidung: lok(.02, 1.1, .33, [1, -.8, 0]) };
const dua = a => ({ L: a, R: a });
// bentuk dasar singkat
const kt3 = (M, w, h, d, r, col, o) => G3.add(Object.assign({ mesh: G3.mesh.rbox(w, h, d, r), M, col, line: .009, rim: .15 }, o));
const bl3 = (M, sx, sy, sz, col, o) => G3.add(Object.assign({ mesh: SPH(), M: M4.mul(M, M4.S(sx, sy, sz)), col, line: .007, rim: .25 }, o));
const pt3 = (M, key, prof, col, o) => G3.add(Object.assign({ mesh: G3.mesh.lathe(key, prof), M, col, line: .009, rim: .25 }, o));
const tb3 = (a, b, r, col, o) => batang3(M4.I(), a, b, r, col, .007, o);
const cincin3 = (M, key, r, tebal, col, o) => { const P = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU; P.push([Math.cos(a) * r, Math.sin(a) * r, 0]); } G3.add(Object.assign({ mesh: G3.mesh.path(key, P, tebal, 8), M, col, line: .005 }, o)); };
// dinding + lantai polos lebar (set kosong berwarna). o: { bintik }
function ruangPolos(dind, lantai, o = {}) {
  const tx = G3.tex('rp:' + dind + (o.motif || ''), 2048, 1280, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, mixC(dind, '#ffffff', .28)); g.addColorStop(1, dind); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.2)'; if (o.motif === 'garis') for (let x = 0; x < w; x += 110) c.fillRect(x, 0, 44, h); else if (o.motif !== 'polos') for (let y = 50, j = 0; y < h; y += 110, j++) for (let x = (j % 2) * 55; x < w; x += 110) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); } }, false, true);
  const lx = G3.tex('rpl:' + lantai, 2048, 2048, (c, w, h) => { c.fillStyle = lantai; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(90,60,40,.16)'; for (let i = 0; i <= 16; i++) { c.fillRect(i * w / 16 - 3, 0, 6, h); c.fillRect(0, i * h / 16 - 3, w, 6); } }, false, true);
  const z0 = o.z || -1.3; G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, z0 + 2.7), M4.RX(-Math.PI / 2), M4.S(11, 5.4, 1)), mode: 1, tex: lx, col: lantai, cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.6, z0), M4.S(11, 5.2, 1)), mode: 1, tex: tx, col: dind, cast: false, s0: -1, s1: -.9 }); kt3(M4.T(0, .055, z0 + .02), 11, .11, .04, .01, '#fff6e6', { line: .008 });
}
// latar penjelasan: warna bersinar + lantai
const latarJB = (a, b, lantai) => { latar3d(a, b); if (lantai) G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, .8), M4.RX(-Math.PI / 2), M4.S(9, 8, 1)), col: lantai, cast: false }); };
const TUKANG3 = { key: 'tukang', cols: ['#3f6fd8'], hat: null };
// plafon datar setinggi y (dipakai kamera yang mendongak)
function plafon3(y, o = {}) {
  const tx = G3.tex('ad:plafon', 1024, 1024, (c, w, h) => { c.fillStyle = '#f7f2e6'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,130,100,.45)'; c.lineWidth = 6; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * w / 8, 0); c.lineTo(i * w / 8, h); c.moveTo(0, i * h / 8); c.lineTo(w, i * h / 8); c.stroke(); } }, false, true);
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, y, .9), M4.RX(Math.PI / 2), M4.S(10, 4.5, 1)), mode: 1, tex: tx, col: o.col || '#f7f2e6', cast: false, recv: false, flat: .55, s0: -1, s1: -.9 });
}
// genangan mengkilap di lantai
function basah3(x, z, rx, rz = rx * .6, k = 1, col = '120,205,250', y = .006) { if (k <= 0) return; const tx = G3.tex('ad:basah' + col, 512, 512, c => { c.translate(256, 256); c.beginPath(); for (let i = 0; i <= 50; i++) { const a = i / 50 * TAU, R = 205 + 24 * Math.sin(a * 3) + 13 * Math.sin(a * 7 + 1); i ? c.lineTo(Math.cos(a) * R, Math.sin(a) * R) : c.moveTo(Math.cos(a) * R, Math.sin(a) * R); } c.closePath(); c.fillStyle = `rgba(${col},.7)`; c.fill(); c.lineWidth = 9; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; for (const [a, b, w, h] of [[-90, -90, 60, 15], [-20, -115, 24, 10], [80, 60, 74, 14]]) { c.beginPath(); c.ellipse(a, b, w, h, -.15, 0, TAU); c.fill(); } }); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(x, y, z), M4.RX(-Math.PI / 2), M4.S(rx * 2 * k, rz * 2 * k, 1)), mode: 3, tex: tx, recv: false, cast: false, flat: .8 }); }
// percikan bergerigi di sekitar titik p
function percik3(p, k, t, o = {}) {
  if (k <= 0) return; const n = o.n || 7, R = o.r || .16, sd = Math.floor(t * 11);
  for (let i = 0; i < n; i++) { const r = rng(sd * 7 + i * 13 + 3), a = r() * TAU, b = (r() - .4) * 1.6, L = R * (.6 + .7 * r()) * k; let q = V3.add(p, [Math.cos(a) * .02, Math.sin(b) * .02, Math.sin(a) * .02]); const d = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]; for (let j = 0; j < 3; j++) { const q2 = V3.add(q, V3.add(V3.mul(d, L / 3), V3.mul([r() - .5, r() - .5, r() - .5], L * .42))); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(q, q2, .008), col: i % 2 ? '#ffe45a' : '#ffffff', flat: 1, recv: false, cast: false, line: .004 }); q = q2; } }
}
// tetes jatuh berulang dari p ke tinggi y1. o: { n, v, col, r }
function tetes3(p, y1, t, o = {}) { const n = o.n || 2, r = o.r || .02; for (let i = 0; i < n; i++) { const q = (t * (o.v || 1.3) + i / n) % 1; bl3(M4.T(p[0], lerp(p[1], y1, q * q), p[2]), r, r * 1.5, r, o.col || '#8fdcff', { line: .004, recv: false }); } }
// tetes tunggal: k 0..1 umur jatuh
const tetesSatu = (p, y1, k, col, r = .02) => { if (k > 0 && k < 1) bl3(M4.T(p[0], lerp(p[1], y1, k * k), p[2]), r, r * 1.5, r, col, { line: .004, recv: false }); };
// tokoh dengan warna muka lain (hijau mual, merah, pucat)
const mukaWarna = (col, f) => { const h = TK3.head; TK3.head = col; const r = f(); TK3.head = h; return r; };
// HP sederhana. M = tengah, layar +Z. isi(c, w, h)
function hpKecil(M, isi, o = {}) { const s = o.s || 1, A = M4.mul(M, M4.S(s)); kt3(A, .13, .25, .018, .009, o.col || '#2c3350', { line: .008, rim: .3 }); if (isi) kartu3('ad:hp' + (o.key || ''), M4.mul(A, M4.T(0, 0, .0105)), .116, .232, 290, 580, (c, w, h) => { rrect(c, 0, 0, w, h, 22); c.fillStyle = o.bg || '#eaf4ff'; c.fill(); c.save(); isi(c, w, h); c.restore(); }, { flat: 1 }); }
// panel bundar "rontgen"/kaca pembesar menghadap kamera di titik p
function lensa3(key, p, r, k, draw, o = {}) { if (k <= 0) return; const q = r * backOut(clamp(k)); kartu3('ad:lensa' + key, M4.chain(M4.T(p), M4.RY(o.yaw || 0)), q * 2, q * 2, 860, 860, (c, w) => { c.clearRect(0, 0, w, w); circle(c, w / 2, w / 2, 412); fillStroke(c, o.bg || '#1c2350', 24, '#ffffff'); c.save(); circle(c, w / 2, w / 2, 400); c.clip(); draw(c, w); c.restore(); circle(c, w / 2, w / 2, 412); fillStroke(c, null, 24); circle(c, w / 2, w / 2, 412); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); }, { flat: 1 }); }
// angka hitung mundur / jam digital di layar
const digital = (ctx, x, y, str, k, col = '#7cf0a0', s = 1) => { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const z = backOut(clamp(k)) * s; c.scale(z, z); rrect(c, -230, -95, 460, 190, 40); fillStroke(c, '#1c2340', 14, '#fff'); text(c, str, 0, 10, 150, col, null, 0); }); };

// ---------- nyetrum3d.js: aset episode "Kulkas nyetrum dikit, wajar?" (23-12-2026) ----------
// 3D: rambut berdiri, percikan, sandal jepit, es krim cone, plafon (+ lubang), irisan rumah + tanah, tokoh kecil si Listrik, kabel ke tanah, colokan, tukang.
const NYT = { api: '#ffe45a', apiTua: '#ffb52e', biru: '#8fe6ff', sandal: '#ff6fa3', sandalDk: '#d94b84', tali: '#ffffff', tanah: '#9a6238', tanahDk: '#7d4c2a', cone: '#e0a052', es: '#ff8fb5', arde: ['#36b14a', '#ffd93a'] };
const TUKANG3 = { key: 'tukang', cols: ['#3f6fd8'], hat: null };
const kerucut = () => G3.mesh.lathe('ny:duri', [[1, 0], [.62, .5], [0, 1]], 12);
// rambut Budi berdiri. HM = matriks kepala, k 0..1 (0 = jambul biasa, digambar stick3d dengan hat 'tuft')
function rambutSetrum(HM, k, t, o = {}) {
  if (k <= 0) return; const hr = .19 * SK, r = rng(5), e = backOut(clamp(k));
  for (let i = 0; i < 19; i++) {
    const ring = i < 1 ? 0 : i < 8 ? 1 : 2, a = ring === 0 ? 0 : (i - (ring === 1 ? 1 : 8)) / (ring === 1 ? 7 : 11) * TAU + ring * .3, th = ring === 0 ? 0 : ring === 1 ? .42 : .86, j = (o.getar == null ? 1 : o.getar) * Math.sin(t * 47 + i * 2.3) * .05;
    const d = [Math.sin(th + j) * Math.cos(a), Math.cos(th + j), Math.sin(th + j) * Math.sin(a)], L = hr * (.55 + .55 * r()) * e; if (ring === 2 && d[2] > .55) continue;
    G3.add({ mesh: kerucut(), M: M4.mul(HM, M4.seg(V3.mul(d, hr * .93), V3.mul(d, hr * .93 + L), hr * .13)), col: INK, recv: false });
  }
}
// percikan bergerigi 3D di sekitar titik p. k 0..1
function percik3(p, k, t, o = {}) {
  if (k <= 0) return; const n = o.n || 7, R = o.r || .16, sd = Math.floor(t * 11);
  for (let i = 0; i < n; i++) { const r = rng(sd * 7 + i * 13 + 3), a = r() * TAU, b = (r() - .4) * 1.6, L = R * (.6 + .7 * r()) * k; let q = V3.add(p, [Math.cos(a) * .02, Math.sin(b) * .02, Math.sin(a) * .02]); const d = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]; for (let j = 0; j < 3; j++) { const q2 = V3.add(q, V3.add(V3.mul(d, L / 3), V3.mul([r() - .5, r() - .5, r() - .5], L * .42))); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(q, q2, .008), col: i % 2 ? NYT.api : '#ffffff', flat: 1, recv: false, cast: false, line: .004 }); q = q2; } }
}
// ledakan listrik di layar: bintang + busur. p titik dunia
function jederS(ctx, p, k, r, t) {
  if (k <= 0) return; const a = G3.project(p); scr(ctx, c => { c.translate(a[0], a[1]); const s = r * backOut(clamp(k)); c.beginPath(); for (let i = 0; i < 28; i++) { const q = i / 28 * TAU, R = s * (i % 2 ? .62 : 1 + .12 * Math.sin(i * 5)); i ? c.lineTo(Math.cos(q) * R, Math.sin(q) * R) : c.moveTo(Math.cos(q) * R, Math.sin(q) * R); } c.closePath(); c.fillStyle = 'rgba(255,240,130,.92)'; c.fill(); c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = '#ffb52e'; c.stroke(); });
}
// busur petir kecil di layar dari titik dunia a ke b
function busurS(ctx, a, b, t, k = 1, w = 9, sd = 0) { if (k <= 0) return; const A = G3.project(a), B = G3.project(b); scr(ctx, c => petir2(c, A[0], A[1], B[0], B[1], { k, w, seed: Math.floor(t * 10) * 3 + sd + 1, cabang: 1 })); }
// sandal jepit satu sisi. M = tengah telapak (sumbu Z = arah jari)
function sandal3(M, o = {}) {
  const A = kerangka(M), col = o.col || NYT.sandal; A(M4.T(0, .018, 0), { mesh: G3.mesh.rbox(.12, .036, .29, .018), col, line: .009, rim: .3 }); A(M4.T(0, .038, 0), { mesh: G3.mesh.rbox(.1, .006, .265, .003), col: mixC(col, '#ffffff', .35), recv: false });
  const P = s => [[0, .04, .085], [s * .03, .075, .045], [s * .055, .06, -.01], [s * .056, .03, -.05]]; for (const s of [-1, 1]) A(M4.I(), { mesh: G3.mesh.path('ny:tali' + s, P(s), .011, 8), col: NYT.tali, line: .005 });
  if (o.basah > 0) for (let i = 0; i < 7; i++) { const r = rng(i + 21), x = (r() - .5) * .1, z = (r() - .5) * .24; A(M4.chain(M4.T(x, .044, z), M4.S(.011 * o.basah, .007, .013 * o.basah)), { mesh: SPH(), col: '#a9e4ff', line: .003, rim: 1, recv: false }); }
}
const sepasang3 = (x, y, z, yaw = 0, o = {}) => { for (const s of [-1, 1]) sandal3(M4.chain(M4.T(x, y, z), M4.RY(yaw), M4.T(s * (o.jarak || .078), 0, 0), M4.RY(s * .08)), o); };
// es krim cone. M = ujung bawah cone, sumbu +Y ke atas. leleh 0..1
function esKrim3(M, o = {}) {
  const A = kerangka(M), l = clamp(o.leleh || 0), col = o.col || NYT.es; A(M4.I(), { mesh: G3.mesh.lathe('ny:cone', [[0, 0], [.055, .15], [.06, .165], [0, .165]], 20), col: NYT.cone, line: .008, rim: .2 }); for (const [y, r] of [[.05, .02], [.1, .038], [.14, .052]]) A(M4.T(0, y, 0), { mesh: G3.mesh.lathe('ny:garis' + y, [[r, 0], [r + .002, .004], [r, .008]], 20), col: '#b9783a', recv: false });
  A(M4.chain(M4.T(0, lerp(.205, .18, l), 0), M4.S(lerp(.072, .085, l), lerp(.066, .035, l), lerp(.072, .085, l))), { mesh: SPH(), col, line: .009, rim: .4 }); if (l < .7) A(M4.chain(M4.T(.005, lerp(.285, .21, l), 0), M4.S(.055 * (1 - l * .6), .052 * (1 - l * .7), .055 * (1 - l * .6))), { mesh: SPH(), col: '#fff3dc', line: .009, rim: .4 });
  A(M4.chain(M4.T(.01, lerp(.345, .225, l), 0), M4.S(.02)), { mesh: SPH(), col: '#e5262a', line: .005 }); if (o.tetes) for (let i = 0; i < 3; i++) { const q = (o.t * .7 + i / 3) % 1; A(M4.chain(M4.T(-.05 + i * .05, .15 - q * .3, .05), M4.S(.012, .018, .012)), { mesh: SPH(), col, line: .003, recv: false }); }
  if (o.f) kartu3('ny:mukaEs', M4.chain(M, M4.T(0, .215, .074)), .13, .1, 320, 250, (c, w, h) => propFace(c, w / 2, h / 2, 250, o.f, { t: o.t || 0 }));
}
// plafon datar setinggi y. lubang: [x, z, r] (gelap, bergerigi) + rembesan
function plafon3(y, o = {}) {
  const tx = G3.tex('ny:plafon', 1024, 1024, (c, w, h) => { c.fillStyle = '#f7f2e6'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,130,100,.45)'; c.lineWidth = 6; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * w / 8, 0); c.lineTo(i * w / 8, h); c.moveTo(0, i * h / 8); c.lineTo(w, i * h / 8); c.stroke(); } }, false, true);
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, y, .9), M4.RX(Math.PI / 2), M4.S(8, 4.5, 1)), mode: 1, tex: tx, col: '#f7f2e6', cast: false, recv: false, flat: .55, s0: -1, s1: -.9 });
  if (o.lubang) { const [x, z, r] = o.lubang; kartu3('ny:bolong', M4.chain(M4.T(x, y - .006, z), M4.RX(Math.PI / 2)), r * 2.9, r * 2.9, 512, 512, (c, w) => { c.clearRect(0, 0, w, w); const g = c.createRadialGradient(w / 2, w / 2, w * .2, w / 2, w / 2, w * .5); g.addColorStop(0, 'rgba(150,110,60,.75)'); g.addColorStop(1, 'rgba(150,110,60,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.beginPath(); for (let i = 0; i < 18; i++) { const q = i / 18 * TAU, R = w * (i % 2 ? .27 : .34); i ? c.lineTo(w / 2 + Math.cos(q) * R, w / 2 + Math.sin(q) * R) : c.moveTo(w / 2 + Math.cos(q) * R, w / 2 + Math.sin(q) * R); } c.closePath(); c.fillStyle = '#2b3558'; c.fill(); c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); }, { dyn: false, flat: .9 }); }
}
// si Listrik: kilat kuning berwajah (stiker menghadap kamera). p titik, s tinggi meter, yaw arah kartu
function listrik3(p, s, f, t, o = {}) {
  const lompat = o.jalan ? Math.abs(Math.sin(t * 9 + (o.id || 0))) * .02 : 0, M = M4.chain(M4.T(p[0], p[1] + lompat, p[2]), M4.RY(o.yaw || 0), M4.RZ((o.jalan ? Math.sin(t * 9 + (o.id || 0)) * .12 : 0) + (o.rot || 0)));
  kartu3('ny:listrik' + (o.id || 0), M, s * .92, s, 368, 400, (c, w, h) => { c.clearRect(0, 0, w, h); c.translate(w / 2, h / 2); const g = c.createRadialGradient(0, 0, 40, 0, 0, 190); g.addColorStop(0, 'rgba(255,236,120,.65)'); g.addColorStop(1, 'rgba(255,236,120,0)'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h); const k = Math.sin(t * 10 + (o.id || 0)) * 8; for (const q of [-1, 1]) { line(c, q * 30, 110, q * 42 + k * q, 168, 13); ellipse(c, q * 48 + k * q, 172, 22, 12); c.fillStyle = INK; c.fill(); line(c, q * 74, 0, q * 122, -30 - k * 2, 12); } path(c, [[36, -172], [-96, 22], [-20, 22], [-46, 142], [100, -44], [20, -44], [62, -172]]); fillStroke(c, NYT.api, 15); propFace(c, -2, -26, 128, f || EXPR.netral, { t }); c.setTransform(1, 0, 0, 1, 0, 0); }, { flat: 1 });
}
const titikDi = (P, q) => { let L = 0; const D = []; for (let i = 1; i < P.length; i++) { const d = V3.len(V3.sub(P[i], P[i - 1])); D.push(d); L += d; } let s = clamp(q) * L; for (let i = 0; i < D.length; i++) { if (s <= D[i]) return V3.lerp(P[i], P[i + 1], s / (D[i] || 1)); s -= D[i]; } return P[P.length - 1]; };
// aliran menyala di jalur P (dunia) dari awal sampai q 0..1, dengan butir berjalan
function aliran3(P, q, t, o = {}) {
  if (q <= 0) return; const n = o.n || 34, r = o.r || .016; let a = P[0]; const N = Math.max(1, Math.ceil(n * q)); for (let i = 1; i <= N; i++) { const b = titikDi(P, Math.min(q, i / n)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, r), col: NYT.apiTua, flat: 1, recv: false, cast: false, alpha: .8 }); a = b; }
  const m = o.butir || 6; for (let i = 0; i < m; i++) { const u = (t * (o.v || .9) + i / m) % 1; if (u > q) continue; G3.add({ mesh: SPH(), M: M4.chain(M4.T(titikDi(P, u)), M4.S(r * 2.1)), col: '#fff6b0', flat: 1, recv: false, cast: false, line: .004 }); }
}
// kabel hijau-kuning lewat titik-titik P
function kabelArde(P, r = .017) { let n = 0; for (let i = 1; i < P.length; i++) { const d = V3.len(V3.sub(P[i], P[i - 1])), k = Math.max(1, Math.round(d / .07)); for (let j = 0; j < k; j++) { G3.add({ mesh: G3.mesh.tube(), M: M4.seg(V3.lerp(P[i - 1], P[i], j / k), V3.lerp(P[i - 1], P[i], (j + 1) / k), r), col: NYT.arde[n++ % 2], line: .006, recv: false }); } G3.add({ mesh: SPH(), M: M4.chain(M4.T(P[i]), M4.S(r)), col: NYT.arde[n % 2], recv: false }); } }
// irisan rumah: dinding dapur, lantai tipis, tanah di bawah lantai (kelihatan dari depan). o: { basah [x, z, r], batang (x, z), }
const IR = { zf: .38, dalam: 1.5 };
function irisan3N(t, o = {}) {
  const X = dapurTex(), z0 = DP.wall, d = IR.zf - z0, zc = (IR.zf + z0) / 2; G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.5, z0), M4.S(8, 5, 1)), mode: 1, tex: X.wall, col: DP.wallCol, cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.rbox(8, .07, d, .01), M: M4.T(0, -.035, zc), col: DP.floor, line: .012 });
  const tn = G3.tex('ny:tanah', 2048, 768, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, NYT.tanah); g.addColorStop(1, NYT.tanahDk); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 90; i++) { const x = r() * w, y = 30 + r() * (h - 50), s = 7 + r() * 20; c.beginPath(); c.ellipse(x, y, s * 1.4, s, r() * 3, 0, TAU); c.fillStyle = r() < .5 ? 'rgba(70,38,18,.45)' : 'rgba(235,190,140,.35)'; c.fill(); } c.lineWidth = 7; for (const [x, y] of [[480, 330], [1500, 470], [980, 610]]) { c.beginPath(); c.ellipse(x, y, 62, 42, .2, 0, TAU); c.fillStyle = '#b9b3a6'; c.fill(); c.strokeStyle = INK; c.stroke(); } }, false, true);
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, -.07 - IR.dalam / 2, IR.zf - .004), M4.S(6, IR.dalam, 1)), mode: 1, tex: tn, col: NYT.tanah, cast: false, recv: false, flat: .8 });
  // cacing penghuni tanah
  const cx = -.55, cy = -.95, P = []; for (let i = 0; i <= 9; i++) P.push([cx + i * .024, cy + Math.sin(i * .9 + t * 3) * .02, IR.zf + .02]); for (let i = 1; i < P.length; i++) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(P[i - 1], P[i], .02), col: '#ff9aa8', recv: false }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(P[9]), M4.S(.026)), col: '#ff9aa8', recv: false }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(V3.add(P[9], [.008, .008, .024])), M4.S(.008)), col: INK, recv: false });
  if (o.basah) basah3(...o.basah);
}
// lantai basah mengkilap
function basah3(x, z, rx, rz = rx * .6, k = 1) { if (k <= 0) return; const tx = G3.tex('ny:basah', 512, 512, c => { c.translate(256, 256); c.beginPath(); for (let i = 0; i <= 50; i++) { const a = i / 50 * TAU, R = 205 + 24 * Math.sin(a * 3) + 13 * Math.sin(a * 7 + 1); i ? c.lineTo(Math.cos(a) * R, Math.sin(a) * R) : c.moveTo(Math.cos(a) * R, Math.sin(a) * R); } c.closePath(); c.fillStyle = 'rgba(120,205,250,.62)'; c.fill(); c.lineWidth = 9; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); c.fillStyle = 'rgba(255,255,255,.75)'; for (const [a, b, w, h] of [[-90, -90, 60, 15], [-20, -115, 24, 10], [80, 60, 74, 14], [-40, 105, 44, 11]]) { c.beginPath(); c.ellipse(a, b, w, h, -.15, 0, TAU); c.fill(); } }); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(x, .006, z), M4.RX(-Math.PI / 2), M4.S(rx * 2 * k, rz * 2 * k, 1)), mode: 3, tex: tx, recv: false, cast: false, flat: .8 }); }
// isi kulkas tembus pandang (kartu bundar di pintu bawah): mesin + kabel terkelupas + loncatan ke badan
function rontgenK(k, t, o = {}) {
  if (k <= 0) return; const r = .4 * backOut(clamp(k)), p = [KL3.x + .02, .52, KL3.z + KL3.d / 2 + .1]; kartu3('ny:rontgen', M4.T(p), r * 2, r * 2, 860, 860, (c, w) => {
    c.clearRect(0, 0, w, w); circle(c, w / 2, w / 2, 412); fillStroke(c, '#1c2350', 24, '#ffffff'); c.save(); circle(c, w / 2, w / 2, 400); c.clip(); c.fillStyle = 'rgba(120,150,255,.14)'; for (let i = 0; i < 12; i++) { c.fillRect(i * 80, 0, 4, w); c.fillRect(0, i * 80, w, 4); }
    const nyala = clamp(o.bocor || 0); c.fillStyle = mixC('#7f8ad0', '#ffd84a', nyala * (.75 + .25 * Math.sin(t * 16))); c.fillRect(650, 0, 60, w); c.lineWidth = 9; c.strokeStyle = INK; c.strokeRect(650, 0, 60, w); c.save(); c.translate(682, 470); c.rotate(-Math.PI / 2); text(c, 'BADAN KULKAS', 0, 4, 50, '#1c2350', null, 0); c.restore();
    c.save(); c.translate(270, 610); c.beginPath(); c.roundRect(-150, -90, 300, 190, 80); fillStroke(c, '#aab4d8', 13); propFace(c, 0, 0, 180, o.f || EXPR.netral, { t }); c.restore();
    const K = [[60, 160], [230, 150], [360, 250], [440, 360], [420, 470], [330, 530]]; c.lineCap = 'round'; c.lineJoin = 'round'; const garis = (a, b, lw, col) => { c.beginPath(); K.slice(a, b).forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.lineWidth = lw; c.strokeStyle = col; c.stroke(); }; garis(0, 6, 62, INK); garis(0, 6, 42, '#e5392f'); garis(2, 4, 62, INK); garis(2, 4, 24, '#ffb24a'); garis(2, 4, 9, '#fff0b0');
    for (const [x, y, a] of [[352, 236, .5], [446, 372, 1.2]]) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-30, -26); c.lineTo(8, -40); c.lineTo(-6, -8); c.lineTo(14, 10); c.lineTo(-12, 28); c.closePath(); fillStroke(c, '#e5392f', 7); c.restore(); }
    if (nyala > 0) { for (let i = 0; i < 3; i++) petir2(c, 400 + i * 10, 290 + i * 34, 652, 210 + i * 150 + Math.sin(t * 3 + i) * 20, { k: nyala, w: 13, seed: Math.floor(t * 9) * 5 + i * 3 + 1, cabang: 1 }); } c.restore();
  }, { flat: 1 }); return p;
}
// colokan dinding + steker yang bisa dicabut. cabut 0..1 (jarak). hasil: titik genggam
function colok3(x, y, z, cabut = 0) { G3.add({ mesh: G3.mesh.rbox(.19, .19, .03, .028), M: M4.T(x, y, z + .015), col: '#ffffff', line: .009 }); G3.add({ mesh: G3.mesh.lathe('ny:lubang', [[.062, 0], [.062, .004], [0, .004]]), M: M4.chain(M4.T(x, y, z + .03), M4.RX(Math.PI / 2)), col: '#dfe4ee', line: .005, recv: false }); for (const s of [-1, 1]) G3.add({ mesh: SPH(), M: M4.chain(M4.T(x + s * .025, y, z + .036), M4.S(.011, .011, .005)), col: '#39415f' }); const zz = z + .05 + cabut; for (const s of [-1, 1]) batang3(M4.I(), [x + s * .025, y, zz - .02], [x + s * .025, y, zz + .04], .009, '#d9b84a', .004); batang3(M4.I(), [x, y, zz + .03], [x, y, zz + .14], .046, '#39415f', .009, { rim: .3 }); return [x, y, zz + .13]; }
// rambu bahaya segitiga di layar
function rambuS(ctx, x, y, s, k, t) { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const z = s * backOut(clamp(k)); c.scale(z, z); c.rotate(Math.sin(t * 5) * .03); c.beginPath(); c.moveTo(0, -210); c.lineTo(236, 190); c.lineTo(-236, 190); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 62; c.strokeStyle = INK; c.stroke(); c.lineWidth = 40; c.strokeStyle = '#ffd23a'; c.stroke(); c.fillStyle = '#ffd23a'; c.fill(); path(c, [[28, -120], [-66, 46], [-8, 46], [-34, 158], [74, 0], [14, 0], [50, -120]]); fillStroke(c, '#e5262a', 11); }); }
// kabut dingin/asap tipis dari kepala gosong
function asapKepala(ctx, head, t, k = 1) { if (k <= 0) return; const a = kepalaScr(head); scr(ctx, c => { for (let i = 0; i < 5; i++) { const q = (t * .6 + i / 5) % 1; uap(c, a[0] - a[2] * .5 + i * a[2] * .25 + Math.sin(q * 5 + i) * a[2] * .2, a[1] - a[2] * (1.1 + q * 1.7), a[2] * (.24 + q * .3), .55 * k * Math.sin(q * Math.PI), '120,120,130'); } }); }

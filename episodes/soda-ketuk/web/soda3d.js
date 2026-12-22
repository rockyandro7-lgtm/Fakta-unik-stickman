// ---------- soda3d.js: aset episode "Kaleng soda diketuk biar nggak muncrat?" (22-12-2026, 3D) ----------
// Kaleng soda 3D (merek karangan "SODA"), kantong kresek, genangan lengket, semburan 2D, penampang kaleng 2D (gelembung), kopi tubruk 2D.
const SD = { merah: '#e8453c', merahDk: '#b8302a', perak: '#d9dde6', perakDk: '#9aa1b2', soda: '#c9772e', sodaDk: '#8a4a1c', busa: '#fff3df', kresek: '#f4f4f2', kresekLn: '#e8453c', gas: '#ffffff', kopi: '#5a3418', ampas: '#2b170a' };
const KS3 = 1.5, KAL = { h: .2 * KS3, r: .055 * KS3 };   // kaleng dibesarkan (kepala tokoh besar) supaya terbaca di layar; geometri dasar 20 x 5,5 cm lalu diskala KS3
function kalengTex() {
  return G3.tex('kaleng:soda', 512, 512, (c, W, H) => {
    c.fillStyle = SD.merah; c.fillRect(0, 0, W, H);
    c.lineWidth = 46; c.strokeStyle = '#ffffff'; c.beginPath(); for (let x = 0; x <= W; x += 4) { const y = H * .62 + Math.sin(x / W * TAU * 2) * 40; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
    for (const x0 of [W * .25, W * .75]) { c.save(); c.translate(x0, H * .36); c.rotate(-.12); text(c, 'SODA', 0, 0, 86, '#fff', SD.merahDk, 10); c.restore(); }
    c.fillStyle = SD.perak; c.fillRect(0, 0, W, 34); c.fillRect(0, H - 26, W, 26);
  });
}
// kaleng: M = pusat bawah kaleng (sumbu +Y lokal). o: { buka 0..1 (lidah tutup terangkat), penyok 0..1, key }
function kaleng3d(M, o = {}) {
  M = M4.mul(M, M4.S(KS3)); const tx = kalengTex(), r = .055, h = .2, Mb = M4.mul(M, M4.RY(o.labelRot == null ? Math.PI / 2 : o.labelRot));
  G3.add({ mesh: G3.mesh.lathe('kaleng:badan', [[0, 0], [.78, 0], [.95, .04], [1, .1], [1, .9], [.9, .965], [.82, 1], [0, 1]]), M: M4.mul(Mb, M4.S(r, h, r)), col: SD.merah, mode: 1, tex: tx, line: .007, rim: .35 });
  G3.add({ mesh: G3.mesh.lathe('kaleng:tutup', [[0, 0], [.8, 0], [.8, .02], [0, .02]]), M: M4.mul(M, M4.chain(M4.T(0, h * .985, 0), M4.S(r, h, r))), col: SD.perak, line: .005 });
  const b = clamp(o.buka || 0);
  // lidah tutup (berengsel di tengah), lubang minum gelap muncul saat dibuka
  G3.add({ mesh: G3.mesh.rbox(.034, .006, .05, .006), M: M4.mul(M, M4.chain(M4.T(0, h + .006, .004), M4.RX(-b * .9), M4.T(0, 0, -.015))), col: SD.perakDk, line: .004 });
  if (b > .3) G3.add({ mesh: G3.mesh.rbox(.026, .003, .02, .006), M: M4.mul(M, M4.T(0, h + .003, .026)), col: '#2a1a12', recv: false });
  return { atas: M4.pt(M, [0, h + .01, .022]), tengah: M4.pt(M, [0, h * .5, 0]), sisi: s => M4.pt(M, [s * r, h * .45, 0]), bawah: M4.pt(M, [0, 0, 0]) };
}
// kantong kresek putih bergaris merah berisi kaleng (n = jumlah kaleng terlihat). M = titik pegangan (tangan), ayun = sudut ayunan
function kresek3d(M, o = {}) {
  const ay = o.ayun || 0, F = M4.mul(M, M4.RZ(ay));
  const tx = G3.tex('kresek', 256, 256, (c, W, H) => { c.fillStyle = SD.kresek; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(232,69,60,.85)'; for (let i = 0; i < 3; i++) c.fillRect(0, 40 + i * 70, W, 14); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(30, 0, 18, H); });
  G3.add({ mesh: G3.mesh.lathe('kresek', [[0, 0], [.7, .02], [1, .25], [1.02, .7], [.85, .95], [0, .97]], 20), M: M4.mul(F, M4.chain(M4.T(0, -.42, 0), M4.S(.17, .34, .12))), col: SD.kresek, mode: 1, tex: tx, line: .008, rim: .3 });
  for (const s of [-1, 1]) G3.add({ mesh: G3.mesh.path('kresek:tali' + s, [[0, 0, 0], [s * .05, -.03, 0], [s * .1, -.09, 0]], .009), M: F, col: SD.kresek, line: .004 });
  const n = o.n == null ? 4 : o.n;
  for (let i = 0; i < Math.min(n, 4); i++) { const x = (i - (Math.min(n, 4) - 1) / 2) * .075; G3.add({ mesh: G3.mesh.lathe('kaleng:tutup2', [[0, 0], [1, 0], [1, .3], [0, .3]]), M: M4.mul(F, M4.chain(M4.T(x, -.12, 0), M4.S(.034, .03, .034))), col: SD.perak, line: .004 }); }
  return { F };
}
// genangan soda lengket di lantai (bertambah besar per kaleng)
function genangan3d(x, z, r, k = 1) {
  if (k <= 0) return;
  const tx = G3.tex('genangan', 256, 256, (c) => { c.translate(128, 128); c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, rr = 100 + 18 * Math.sin(a * 3) + 10 * Math.sin(a * 7 + 1); i ? c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.fillStyle = 'rgba(160,90,35,.75)'; c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-30, -30, 30, 12, -.5, 0, TAU); c.fill(); });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(x, .004, z), M4.RX(-Math.PI / 2), M4.S(r * 2 * k, r * 1.6 * k, 1)), mode: 3, tex: tx, recv: false, cast: false, flat: .6 });
}
// semburan soda 2D dari titik (x, y) ke arah ang (layar). k 0..1 = kekuatan, q 0..1 = fase (0 mulai, 1 habis)
function semburan(c, x, y, ang, k, q, t, o = {}) {
  if (k <= 0 || q >= 1) return; const L = (o.len || 520) * easeOut(clamp(q * 3)) * k, fade = 1 - inv(.55, 1, q), w = (o.w || 70) * k;
  c.save(); c.translate(x, y); c.rotate(ang); c.globalAlpha *= fade;
  const g = c.createLinearGradient(0, 0, L, 0); g.addColorStop(0, 'rgba(255,243,223,.95)'); g.addColorStop(.5, 'rgba(201,119,46,.85)'); g.addColorStop(1, 'rgba(201,119,46,.2)');
  c.beginPath(); c.moveTo(0, -w * .2); c.quadraticCurveTo(L * .5, -w * .9, L, -w * .6); c.lineTo(L, w * .6); c.quadraticCurveTo(L * .5, w * .9, 0, w * .2); c.closePath(); c.fillStyle = g; c.fill();
  const r = rng(o.seed || 3);
  for (let i = 0; i < 34; i++) { const u = r(), d = u * L * 1.15, sp = (r() - .5) * w * 2.2 * (.4 + u), rr = 6 + r() * 16; circle(c, d + Math.sin(t * 9 + i) * 6, sp, rr * (1 - u * .4)); c.fillStyle = r() < .5 ? 'rgba(255,243,223,.95)' : 'rgba(201,119,46,.9)'; c.fill(); }
  c.restore();
}
// busa meluap di mulut kaleng (layar)
function busaKaleng(c, x, y, s, k, t) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .32, r = 26 + 10 * Math.sin(t * 6 + i); circle(c, Math.cos(a) * 30 * k, Math.sin(a) * 30 * k - 10 * k, r * k); c.fillStyle = SD.busa; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(160,110,60,.6)'; c.stroke(); }
  c.restore();
}
// tetes soda di wajah/baju (layar), k 0..1
function tetesSoda(c, x, y, r, k, seed = 1) {
  if (k <= 0) return; const R = rng(seed); c.save(); c.globalAlpha *= clamp(k);
  for (let i = 0; i < 9; i++) { const px = x + (R() - .5) * r * 2, py = y + (R() - .5) * r * 1.6; c.beginPath(); c.ellipse(px, py, 9 + R() * 10, 12 + R() * 16, 0, 0, TAU); c.fillStyle = 'rgba(201,119,46,.75)'; c.fill(); }
  c.restore();
}
// penampang kaleng 2D. o: { sebar 0..1 (gelembung kecil tersebar), naik 0..1 (gelembung sudah naik ke kantong gas atas), buka 0..1, ketuk 0..1, t }
function drawKalengP(c, x, y, s = 1, o = {}) {
  const t = o.t || 0, W = 230, H = 420, sb = clamp(o.sebar || 0), nk = clamp(o.naik || 0), bk = clamp(o.buka || 0), ket = o.ketuk || 0;
  c.save(); c.translate(x + (ket ? Math.sin(t * 60) * 4 * ket : 0), y); c.scale(s, s);
  // badan kaleng
  rrect(c, -W / 2, -H / 2, W, H, 30); fillStroke(c, SD.perak, 12);
  c.save(); rrect(c, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, 20); c.clip();
  const lvl = -H / 2 + 70 - bk * 40;                                   // permukaan cairan
  c.fillStyle = '#fff6ea'; c.fillRect(-W, -H, W * 2, H);                 // kantong gas atas
  c.fillStyle = SD.soda; c.fillRect(-W, lvl, W * 2, H * 2);
  const R = rng(11);
  for (let i = 0; i < 70; i++) {
    const bx = (R() - .5) * (W - 50), by0 = lvl + 20 + R() * (H - 110), rr = 5 + R() * 7;
    const up = nk > 0 ? lerp(by0, lvl - 8 - R() * 30, easeInOut(clamp(nk * 1.3 - R() * .3))) : by0, ex = 1 + bk * 1.8 * (1 - nk);
    const a = sb * (nk > .95 ? 0 : 1) + (nk > 0 ? (1 - inv(.7, 1, nk)) : 0);
    if (a <= 0) continue; circle(c, bx + Math.sin(t * 3 + i) * 3, up, rr * ex); c.fillStyle = `rgba(255,255,255,${.85 * Math.min(1, a)})`; c.fill(); c.lineWidth = 3; c.strokeStyle = `rgba(120,60,20,${.5 * Math.min(1, a)})`; c.stroke();
  }
  c.restore();
  // lidah tutup
  rrect(c, -40, -H / 2 - 18, 80, 18, 8); fillStroke(c, SD.perakDk, 8);
  if (ket > 0) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(W / 2 + 10, -60, 30 + i * 22, -.5, .5); c.lineWidth = 7; c.strokeStyle = `rgba(255,255,255,${.7 * ket})`; c.stroke(); }
  c.restore();
}
// gelas kopi tubruk 2D. o: { aduk 0..1 (ampas melayang), tenang 0..1 (ampas sudah turun), ketuk 0..1, t }
function drawKopi(c, x, y, s = 1, o = {}) {
  const t = o.t || 0, tn = clamp(o.tenang || 0), ket = o.ketuk || 0;
  c.save(); c.translate(x + (ket ? Math.sin(t * 60) * 4 * ket : 0), y); c.scale(s, s);
  path(c, [[-120, -170], [120, -170], [95, 170], [-95, 170]]); c.fillStyle = 'rgba(230,245,255,.55)'; c.fill();
  c.save(); path(c, [[-114, -130], [114, -130], [92, 162], [-92, 162]]); c.clip();
  c.fillStyle = mixC('#a8703e', SD.kopi, tn); c.fillRect(-130, -130, 260, 300);
  const R = rng(5);
  for (let i = 0; i < 90; i++) { const px = (R() - .5) * 200, py0 = -110 + R() * 260, py = lerp(py0, 140 + R() * 22, easeInOut(clamp(tn * 1.2 - R() * .2))); circle(c, px + Math.sin(t * 2 + i) * 4 * (1 - tn), py, 4 + R() * 4); c.fillStyle = SD.ampas; c.fill(); }
  c.restore();
  path(c, [[-120, -170], [120, -170], [95, 170], [-95, 170]]); c.lineWidth = 12; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
  if (tn > .6) for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; c.beginPath(); c.moveTo(-40 + i * 40, -190 - q * 90); c.bezierCurveTo(-60 + i * 40, -220 - q * 90, -20 + i * 40, -240 - q * 90, -40 + i * 40, -270 - q * 90); c.lineWidth = 9; c.strokeStyle = `rgba(255,255,255,${.6 * Math.sin(q * Math.PI)})`; c.stroke(); }
  c.restore();
}

// kantong kresek 2D (diagram). ayun = sudut, n = jumlah kaleng mengintip
function kresek2d(c, x, y, s, ayun = 0, n = 4) {
  c.save(); c.translate(x, y); c.rotate(ayun); c.scale(s, s);
  for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 40, 0); c.quadraticCurveTo(sx * 70, -70, sx * 10, -90); c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = 8; c.strokeStyle = SD.kresek; c.stroke(); }
  for (let i = 0; i < n; i++) { const cx0 = (i - (n - 1) / 2) * 62; rrect(c, cx0 - 26, 10, 52, 60, 10); fillStroke(c, SD.perak, 6); }
  c.beginPath(); c.moveTo(-120, 40); c.quadraticCurveTo(-150, 300, -60, 330); c.lineTo(60, 330); c.quadraticCurveTo(150, 300, 120, 40); c.closePath(); fillStroke(c, SD.kresek, 10);
  c.save(); c.clip(); c.fillStyle = 'rgba(232,69,60,.85)'; for (let i = 0; i < 3; i++) c.fillRect(-200, 110 + i * 70, 400, 16); c.restore();
  c.restore();
}

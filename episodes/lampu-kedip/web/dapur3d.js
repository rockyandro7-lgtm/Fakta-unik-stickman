// ---------- dapur3d.js: set dapur + kulkas berwajah versi 3D (palet sama dengan kitchenBG dan env_kulkas). ----------
// Satuan dunia: lantai y = 0, dinding belakang z = DP.wall, tokoh tinggi ±1,43 (s = 1,5).
const DP = { wall: -1.3, counterTop: .9, counterFront: -.72, floor: '#c8844e', wallCol: '#f7cf78', teal: '#2fb5ad', tealDk: '#23968f', top: '#e9a862', wood: '#8a5a36' };
const KL3 = { x: -.8, z: -.93, w: .84, h: 1.45, d: .7 };   // kulkas: pusat bawah
const kf3 = y700 => y700 / 700 * KL3.h;                      // tinggi lokal dari angka 2D (0..700)
const kx3 = x400 => x400 / 400 * KL3.w;

function dapurTex() {
  const floor = G3.tex('lantai', 2048, 2048, (c, w, h) => {
    c.fillStyle = DP.floor; c.fillRect(0, 0, w, h); const r = rng(5), pw = 2048 / 40;
    for (let i = 0; i < 40; i++) {
      c.fillStyle = i % 2 ? 'rgba(150,80,30,.10)' : 'rgba(255,220,170,.06)'; c.fillRect(i * pw, 0, pw, h);
      c.fillStyle = '#9a5f36'; c.fillRect(i * pw - 2, 0, 4, h);
      for (let k = 0; k < 3; k++) { const y = (r() * h) | 0; c.fillRect(i * pw, y, pw, 4); }
      c.fillStyle = 'rgba(120,60,20,.18)'; for (let k = 0; k < 4; k++) c.fillRect(i * pw + 10 + r() * (pw - 20), r() * h, 2, 60 + r() * 120);
    }
  }, false, true);
  const wall = G3.tex('dinding', 2048, 1280, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#fde29c'); g.addColorStop(1, '#f5c86c'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.28)'; for (let y = 60, j = 0; y < h; y += 150, j++) for (let x = (j % 2) * 75; x < w; x += 150) { c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); }
  }, false, true);
  const tile = G3.tex('ubin', 2048, 512, (c, w, h) => {
    c.fillStyle = '#bcd7e4'; c.fillRect(0, 0, w, h); const tw = 2048 / 20, th = 512 / 4;
    for (let j = 0; j < 4; j++) for (let i = -1; i < 21; i++) { const x = i * tw + (j % 2) * tw / 2; c.fillStyle = '#f6fafc'; c.fillRect(x + 4, j * th + 4, tw - 8, th - 8); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x + 10, j * th + 10, tw * .35, 6); }
  }, false, true);
  const sky = G3.tex('langit', 512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fc7ea'); g.addColorStop(1, '#d4ecf8'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y, r] of [[150, 300, 60], [210, 280, 75], [280, 305, 55], [380, 150, 40], [430, 140, 50]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  });
  return { floor, wall, tile, sky };
}
function dapur3d(t) {
  const X = dapurTex(), z0 = DP.wall;
  // lantai + dinding + ubin
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 1.2), M4.RX(-Math.PI / 2), M4.S(8, 5, 1)), mode: 1, tex: X.floor, col: DP.floor, cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.5, z0), M4.S(8, 5, 1)), mode: 1, tex: X.wall, col: DP.wallCol, cast: false, s0: -1, s1: -.9 });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, DP.counterTop + .42, z0 + .004), M4.S(8, .84, 1)), mode: 1, tex: X.tile, col: '#f6fafc', cast: false, s0: -1, s1: -.9 });
  // meja dapur: lemari tosca + daun meja
  const cx0 = -.33, cx1 = 4, cw = cx1 - cx0, cd = -DP.counterFront + z0, cz = (z0 + DP.counterFront) / 2;
  G3.add({ mesh: G3.mesh.rbox(cw, DP.counterTop - .05, -cd, .02), M: M4.T(cx0 + cw / 2, (DP.counterTop - .05) / 2, cz), col: DP.teal, line: .009 });
  G3.add({ mesh: G3.mesh.rbox(cw + .04, .06, -cd + .06, .02), M: M4.T(cx0 + cw / 2, DP.counterTop - .03, cz + .03), col: DP.top, line: .009, rim: .2 });
  for (let i = 0; i < 6; i++) {
    const x = cx0 + .05 + i * .58 + .27;
    G3.add({ mesh: G3.mesh.rbox(.52, DP.counterTop - .2, .03, .03), M: M4.T(x, (DP.counterTop - .05) / 2 + .02, DP.counterFront + .012), col: '#38c3ba', line: .008 });
    G3.add({ mesh: G3.mesh.rbox(.16, .028, .03, .012), M: M4.T(x + (i % 2 ? -.15 : .15), DP.counterTop - .2, DP.counterFront + .035), col: '#f4f1e8', line: .006 });
  }
  // jendela kiri atas
  const wx = -1.15, wy = 2.45, ww = 1.25, wh = 1.0;
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(wx, wy, z0 + .01), M4.S(ww, wh, 1)), mode: 1, tex: X.sky, col: '#bfe2f5', cast: false, flat: 1, recv: false });
  for (const [x, y, w, h] of [[wx, wy + wh / 2, ww + .1, .07], [wx, wy - wh / 2, ww + .1, .07], [wx - ww / 2, wy, .07, wh + .1], [wx + ww / 2, wy, .07, wh + .1], [wx, wy, .04, wh], [wx, wy, ww, .04]])
    G3.add({ mesh: G3.mesh.rbox(w, h, .06, .015), M: M4.T(x, y, z0 + .03), col: DP.wood, line: .008 });
  G3.add({ mesh: G3.mesh.rbox(ww + .3, .06, .16, .02), M: M4.T(wx, wy - wh / 2 - .06, z0 + .08), col: '#a8744a', line: .008 });
  // rak toples kanan atas
  G3.add({ mesh: G3.mesh.rbox(1.3, .05, .22, .015), M: M4.T(1.15, 2.55, z0 + .11), col: '#a8744a', line: .008 });
  [['#e8743c', .7], ['#4fae5a', 1.05], ['#e8b83a', 1.4]].forEach(([c, x]) => {
    G3.add({ mesh: G3.mesh.rbox(.22, .24, .18, .06), M: M4.T(x, 2.695, z0 + .12), col: c, line: .008, rim: .2 });
    G3.add({ mesh: G3.mesh.rbox(.24, .05, .2, .02), M: M4.T(x, 2.83, z0 + .12), col: '#f4f1e8', line: .007 });
  });
}

// ===== KULKAS 3D (satu fungsi, opsi sama dengan drawKulkasK) =====
// o: { t, door 0..1, dial 1..7, frost 0..1, frostOut 0..1, mood, look, shake, cold, sawi {...drawSawi} }
function kulkas3d(o = {}) {
  const t = o.t || 0, P = KKP, { w, h, d } = KL3, door = clamp(o.door || 0), fr = clamp(o.frost || 0), fo = clamp(o.frostOut || 0);
  const sx = o.shake ? Math.sin(t * 61) * .0035 * o.shake : 0;
  const F = M4.T(KL3.x + sx, 0, KL3.z), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it));
  const ice = c => fo > 0 ? lerpHex(c, '#d9f1ff', fo * .55) : c;
  const yS = kf3(418), yI = kf3(24), fz1 = kf3(505), zf = d / 2;
  // badan
  A(M4.T(0, (h + yS) / 2, 0), { mesh: G3.mesh.rbox(w, h - yS, d, .07), col: ice(P.body), line: .011, rim: .2 });
  A(M4.T(0, (yI + .03) / 2, 0), { mesh: G3.mesh.rbox(w, yI + .03, d, .03), col: ice(P.body), line: .011 });
  for (const s of [-1, 1]) A(M4.T(s * (w / 2 - .028), (yS + yI) / 2, 0), { mesh: G3.mesh.rbox(.056, yS - yI + .04, d, .022), col: ice(P.bodySh), line: .011 });
  const inC = fr > 0 ? lerpHex(P.inside, '#dff3ff', fr * .8) : P.inside;
  A(M4.T(0, (yS + yI) / 2, -d / 2 + .03), { mesh: G3.mesh.rbox(w - .04, yS - yI, .05, .01), col: inC, recv: false, flat: .6 });
  for (const s of [-1, 1]) A(M4.T(s * (w / 2 - .14), .012, zf - .08), { mesh: G3.mesh.rbox(.09, .03, .05, .01), col: P.handle, line: .006 });
  // rak + isi
  const shelf = y => A(M4.T(0, y, -.04), { mesh: G3.mesh.rbox(w - .11, .018, d - .14, .008), col: P.shelf, line: .006, recv: false });
  const y1 = kf3(300), y2 = kf3(200), dr0 = kf3(180), dr1 = kf3(30);
  shelf(y1); shelf(y2);
  // telur di nampan
  A(M4.T(-.2, y1 + .02, .02), { mesh: G3.mesh.rbox(.3, .025, .12, .01), col: P.tray, line: .006, recv: false });
  for (let i = 0; i < 4; i++) A(M4.chain(M4.T(-.32 + i * .075, y1 + .033, .02), M4.S(.034, .042, .034)), { mesh: G3.mesh.lathe('telur', [[0, 0], [.62, .06], [.95, .38], [.9, .72], [.55, .98], [0, 1.08]]), col: fr > .3 ? lerpHex(P.egg, '#e9f7ff', fr * .6) : P.egg, line: .006, recv: false });
  // kaleng soda (tekstur gelombang putih)
  const canT = G3.tex('kaleng', 256, 256, (c, W2, H2) => { c.fillStyle = P.can; c.fillRect(0, 0, W2, H2); c.lineWidth = 26; c.strokeStyle = '#ffffff'; c.beginPath(); for (let x = 0; x <= W2; x += 4) { const y = H2 * .5 + Math.sin(x / W2 * TAU * 2) * 34; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.fillStyle = P.canTop; c.fillRect(0, 0, W2, 30); c.fillRect(0, H2 - 20, W2, 20); });
  A(M4.chain(M4.T(.22, y1 + .01, .0), M4.S(.05, .14, .05)), { mesh: G3.mesh.lathe('kaleng', [[0, 0], [.85, 0], [1, .06], [1, .5], [1, .94], [.85, 1], [0, 1]]), col: P.can, mode: 1, tex: canT, line: .006, recv: false, rim: .3 });
  // rak tengah: wadah lauk, botol, kotak kuning
  A(M4.T(-.2, y2 + .075, .0), { mesh: G3.mesh.rbox(.24, .13, .19, .03), col: '#ffb36b', line: .007, recv: false });
  A(M4.T(-.2, y2 + .15, .0), { mesh: G3.mesh.rbox(.26, .035, .21, .012), col: '#e8453c', line: .007, recv: false });
  A(M4.chain(M4.T(.08, y2 + .01, .03), M4.S(.045, .2, .045)), { mesh: G3.mesh.lathe('botol', [[0, 0], [.9, 0], [1, .08], [1, .62], [.55, .8], [.4, .86], [.4, .96], [0, .96]]), col: '#a6daf7', line: .006, recv: false, rim: .4 });
  A(M4.T(.25, y2 + .07, .0), { mesh: G3.mesh.rbox(.12, .12, .12, .02), col: '#ffd34e', line: .007, recv: false });
  // laci sayur: sawi = kartu 2D lama (drawSawi) berdiri di dalam laci
  const sawiT = G3.tex('sawi', 512, 384, (c) => { c.translate(256, 192); c.scale(1.7, 1.7); drawSawi(c, -140, 0, .58, Object.assign({ rot: Math.PI / 2, frozen: fr, t }, o.sawi || {})); }, true);
  A(M4.chain(M4.T(.0, (dr0 + dr1) / 2 + .01, -.02), M4.S(.62, .465, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: sawiT, recv: false, flat: .5 });
  const drT = G3.tex('laci', 512, 256, (c, W2, H2) => { rrect(c, 8, 8, W2 - 16, H2 - 16, 26); c.fillStyle = 'rgba(200,236,246,.5)'; c.fill(); c.lineWidth = 10; c.strokeStyle = P.drawerLn; c.stroke(); rrect(c, W2 / 2 - 60, 30, 120, 24, 12); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 6; c.stroke(); });
  A(M4.chain(M4.T(0, (dr0 + dr1) / 2 - .02, zf - .07), M4.S(w - .12, dr0 - dr1 - .04, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: drT, recv: false, flat: .5 });
  // es di dalam: tetesan es menggantung di tepi rak
  if (fr > .02) for (const [j, y] of [[0, y1], [1, y2], [2, kf3(415)]]) for (let i = 0; i < 7; i++) {
    const L = (.02 + (((i + j) * 29) % 30) / 700 * 1.6) * fr; A(M4.chain(M4.T(-w / 2 + .1 + i * (w - .2) / 6, y - .01, zf - .1), M4.S(.012, L * 1.3, .012)), { mesh: icicle(), col: P.ice, line: .004, recv: false });
  }
  // pintu freezer + wajah (kulkasFace 2D sebagai stiker)
  A(M4.T(0, (h + fz1) / 2 - .004, zf + .012), { mesh: G3.mesh.rbox(w - .032, h - fz1 - .03, .05, .03), col: ice(P.door), line: .01, rim: .2 });
  A(M4.T(-w / 2 + .085, kf3(590), zf + .05), { mesh: G3.mesh.rbox(.034, .2, .03, .015), col: P.handle, line: .007 });
  const faceT = G3.tex('wajahKulkas', 640, 400, (c) => { c.translate(320, 200); c.scale(2, 2); kulkasFace(c, 0, 0, o.mood || 'happy', t, o.look || 0, clamp(fo + fr * .5)); }, true);
  A(M4.chain(M4.T(kx3(20), kf3(592), zf + .04), M4.S(.66, .41, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: faceT, s0: -1, s1: -.9 });
  // panel tombol + tombol angka
  A(M4.T(0, kf3(460), zf + .006), { mesh: G3.mesh.rbox(w - .032, kf3(78), .036, .016), col: P.strip, line: .009 });
  const dp = [kx3(95), kf3(460), zf + .03];
  A(M4.chain(M4.T(dp), M4.RX(Math.PI / 2), M4.S(.06, .018, .06)), { mesh: G3.mesh.lathe('cakram', [[0, -1], [1, -1], [1, 1], [0, 1]], 40), col: '#3a4566', line: .006 });
  const dialT = G3.tex('tombol', 256, 256, (c) => { c.translate(128, 128); c.scale(2.0, 2.0); drawDialK(c, 0, 0, 34, o.dial == null ? 4 : o.dial, o.dialGlow || 0); }, true);
  A(M4.chain(M4.T(dp[0], dp[1], dp[2] + .02), M4.S(.2, .2, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: dialT, s0: -1, s1: -.9 });
  // pintu bawah (engsel kiri) + rak pintu
  const dh = yS - yI - .012, dw = w - .032, ang = -door * 1.95;
  const D0 = M4.chain(M4.T(-w / 2 + .016, (yS + yI) / 2, zf + .012), M4.RY(ang));
  const AD = (m, it) => G3.add(Object.assign({ M: M4.chain(F, D0, m) }, it));
  AD(M4.T(dw / 2, 0, .013), { mesh: G3.mesh.rbox(dw, dh, .05, .03), col: ice(P.door), line: .01, rim: .2 });
  AD(M4.T(dw - .07, .12, .05), { mesh: G3.mesh.rbox(.034, .3, .03, .015), col: P.handle, line: .007 });
  if (door > .05) for (const y of [.2, -.06, -.3]) AD(M4.T(dw / 2, y, -.045), { mesh: G3.mesh.rbox(dw - .1, .02, .07, .008), col: P.shelf, line: .006 });
  // es di luar: tetesan es dari tepi atas dan bawah panel
  if (fo > .02) {
    for (let i = 0; i < 9; i++) { const L = (22 + (i * 37) % 40) / 700 * KL3.h * 1.5 * fo; A(M4.chain(M4.T(-w / 2 + .09 + i * (w - .18) / 8, h - .015, zf + .03), M4.S(.018, L, .018)), { mesh: icicle(), col: P.ice, line: .005 }); }
    for (let i = 0; i < 6; i++) { const L = (16 + (i * 23) % 26) / 700 * KL3.h * 1.5 * fo; A(M4.chain(M4.T(-w / 2 + .11 + i * (w - .22) / 5, kf3(420), zf + .04), M4.S(.016, L, .016)), { mesh: icicle(), col: P.ice, line: .005 }); }
  }
  return { dial: M4.pt(F, dp), inside: M4.pt(F, [0, (yS + yI) / 2, zf]), drawer: M4.pt(F, [0, (dr0 + dr1) / 2, zf]), top: M4.pt(F, [0, h, zf]), F };
}
const icicle = () => G3.mesh.lathe('es', [[0, -1], [.28, -.6], [.62, -.25], [1, 0], [0, .02]], 16);
function lerpHex(a, b, t) { const A = G3.hex(a), B = G3.hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(t)) * 255).toString(16).padStart(2, '0')).join(''); }

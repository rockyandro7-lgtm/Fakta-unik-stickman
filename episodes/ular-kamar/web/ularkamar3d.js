// ---------- ularkamar3d.js: set dan benda video full "Ular masuk kamar" (28-12-2026). Muat sesudah adegan3d.js + ular3d.js, sebelum shots.js. ----------
// Kamar: ranjang x -1.7..0.3 (bantal di kiri), nakas x 1.05, pintu x 1.95, lemari x -2.55, tumpukan baju di pojok kanan x 3.0. Lantai y 0, dinding z -1.3.
const PTX = 1.98, BAJU = [3.02, -.88], LMR = -2.62, KLG = .15;           // KLG = tinggi celah kolong yang kelihatan
const MLMU = [.5, .56, .95], MSNT = [.62, .66, .98], SIANG = [1, 1, 1];   // malam pekat (sama dengan thumbnail), malam + senter, siang
const cahaya = h => { G3.S.tint = G3.hex(h); };
const mulS = (f, m) => { const n0 = G3.S.items.length; const r = f(); if (m) for (const it of G3.S.items.slice(n0)) it.mul = it.mul ? it.mul.map((v, i) => v * m[i]) : m; return r; };
const latarU = (a, b, lantai) => { const tx = G3.tex('latU:' + a + b, 1920, 1080, c => { const g = c.createRadialGradient(960, 480, 60, 960, 480, 1150); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); c.translate(960, 480); c.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); path(c, [[0, 0], [-120, -1700], [120, -1700]], true); c.fill(); } }); G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 1.0, -3.4), M4.S(19, 10.7, 1)), mode: 1, tex: tx, col: a, flat: 1, recv: false, cast: false }); if (lantai) G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 1.4), M4.RX(-Math.PI / 2), M4.S(19, 9.6, 1)), col: lantai, cast: false }); };
// ===== pintu dengan celah bawah. o: { buka (rad ke arah kamera), celah, col, dalam, nama, handuk 0..1, karet }. hasil: { D, gagang, titik }
function pintuU(x, z, o = {}) {
  const w = .94, h = 2.02, cl = o.celah == null ? .075 : o.celah, col = o.col || '#c98b4e', F = M4.T(x, 0, z), A = kerangka(F), D = M4.chain(F, M4.T(-w / 2, 0, .05), M4.RY(-(o.buka || 0))), B = kerangka(D);
  for (const s of [-1, 1]) A(M4.T(s * (w / 2 + .06), h / 2 + .03, .03), { mesh: G3.mesh.rbox(.12, h + .06, .14, .02), col: '#8a5a34', line: .01 });
  A(M4.T(0, h + .1, .03), { mesh: G3.mesh.rbox(w + .24, .13, .14, .02), col: '#8a5a34', line: .01 });
  A(M4.T(0, h / 2, -.01), { mesh: G3.mesh.rbox(w, h, .02, .005), col: o.dalam || '#1d1730', flat: 1, recv: false, cast: false });
  A(M4.T(0, .065, .028), { mesh: G3.mesh.rbox(w - .005, .13, .01, .003), col: o.dalam || '#1d1730', flat: 1, recv: false, cast: false });
  const hh = h - cl; B(M4.T(w / 2, cl + hh / 2, 0), { mesh: G3.mesh.rbox(w - .01, hh - .01, .055, .02), col, line: .01, rim: .15 });
  for (const [y, k] of [[.3, .36], [.75, .38]]) { B(M4.T(w / 2, h * y, .028), { mesh: G3.mesh.rbox(w * .7, h * k, .018, .012), col: mixC(col, '#8a5a34', .35), line: .006 }); B(M4.T(w / 2, h * y, .036), { mesh: G3.mesh.rbox(w * .6, h * k - .09, .02, .012), col: mixC(col, '#ffffff', .12), line: .005 }); }
  B(M4.chain(M4.T(w - .09, h * .49, .07), M4.S(.04)), { mesh: SPH(), col: '#ffd23a', line: .007, rim: .5 });
  if (o.nama) kartu3('uk:nama' + o.nama, M4.chain(D, M4.T(w / 2, h * .78, .06)), .5, .22, 500, 220, (c, W2, H2) => { rrect(c, 12, 12, W2 - 24, H2 - 24, 46); fillStroke(c, o.warnaNama || '#ffe45a', 14); text(c, o.nama, W2 / 2, H2 / 2 + 8, 120, INK, null, 0); }, { dyn: false });
  if (o.karet) B(M4.T(w / 2, .05, .02), { mesh: G3.mesh.rbox(w - .03, .1, .07, .015), col: '#2b2f45', line: .008, rim: .3 });
  if (o.handuk > 0) handukU([x - w / 2 + .02, .055, z + .13], w - .04, clamp(o.handuk));
  return { D, gagang: M4.pt(D, [w - .09, h * .49, .11]), titik: (px, py, pz = .05) => M4.pt(D, [w / 2 + px, py, pz]) };
}
// handuk tergulung sepanjang celah; k = bagian yang sudah tersumpal dari kiri
function handukU(p, w, k, o = {}) { const L = w * k; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([p[0], p[1], p[2]], [p[0] + L, p[1], p[2]], .062), col: '#ff8fb3', line: .01, rim: .25 }); for (let i = 0; i <= 7; i++) { const x = p[0] + w * i / 7; if (x > p[0] + L) break; G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x - .012, p[1], p[2]], [x + .012, p[1], p[2]], .066), col: '#ffffff', recv: false }); } for (const x of [p[0], p[0] + L]) bl3(M4.T(x, p[1], p[2]), .02, .06, .06, '#ffd0de', { line: .006 }); }
// ===== tumpukan baju kotor. gerak 0..1 (berdenyut), t. buka 0..1 = tersibak
const BAJUW = ['#e5574a', '#4f86d9', '#ffd23a', '#6cbf6a', '#f2f0e8', '#b071d6', '#ff9a4a', '#58c7c9', '#8b93ad'];
function tumpukBaju(x, z, o = {}) {
  const t = o.t || 0, g = o.gerak || 0, bk = o.buka || 0, R = rng(21);
  bayang3(x, 0, z, .62, .48, .4);
  BAJUW.forEach((col, i) => { const a = i * 2.4 + .5, lv = i < 4 ? 0 : i < 7 ? 1 : 2, rr = [.34, .21, .07][lv], sx = .26 + R() * .06, d = g * .045 * Math.sin(t * 13 + i * 1.7), p = [x + Math.cos(a) * rr * (1 + bk * 1.1), [.1, .25, .4][lv] * (1 - bk * .35) + Math.abs(d), z + Math.sin(a) * rr * .75 * (1 + bk * .6)]; bl3(M4.chain(M4.T(p), M4.RY(a), M4.RZ(.25 * Math.sin(i * 3) + d * 3)), sx, .13, .2, col, { line: .01, rim: .2 }); if (i % 3 === 0) tb3([p[0] + Math.cos(a) * .16, p[1], p[2] + .1], [p[0] + Math.cos(a) * .36, p[1] - .07, p[2] + .2], .055, col, { line: .009 }); });
  // kaus kaki belang di puncak
  tb3([x - .06, .5 * (1 - bk * .5), z + .1], [x + .1, .47 * (1 - bk * .5), z + .2], .042, '#f7f7f2', { line: .008 }); tb3([x + .0, .485 * (1 - bk * .5), z + .14], [x + .04, .478 * (1 - bk * .5), z + .163], .045, '#e5574a');
}
// ===== kamar Budi. o: { siang, m (pengali gelap), buka (pintu), baju {..} | false, kelambu, gorden 0..1 terbuka, bersih, jam, dalam (warna di balik pintu), juntai }
function kamarU(t, o = {}) {
  cahaya(o.siang ? '#d8d0cc' : '#b9b4e0'); const m = o.m || (o.siang ? null : MLMU); let P;
  mulS(() => {
    kamar3d(t, { who: 'B', night: !o.siang, selimut: false }); const z0 = KM3.wall;
    // dinding samping
    const wx = kamarTex('B').wall; for (const [x, s] of [[-3.35, 1], [3.75, -1]]) { G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(x, 2.25, 1.4), M4.RY(s * Math.PI / 2), M4.S(5.4, 4.5, 1)), mode: 1, tex: wx, uvt: [.6, 1, 0, 0], col: HCP.dindB[0], cast: false, s0: -1, s1: -.9 }); kt3(M4.T(x + s * .02, .05, 1.4), .04, .1, 5.4, .01, '#fff6e6', { line: .008 }); }
    // kolong gelap
    if (!o.bersih) { G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(-.7, .09, -1.12), M4.S(1.96, .19, 1)), col: '#0d0a22', flat: 1, recv: false, cast: false }); }
    // gorden
    const gb = o.gorden || 0; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) kt3(M4.T(KM3.win[0] + s * (.5 + (i - 1) * .1 * (1 - .4 * gb) + .04 * gb), 1.62, z0 + .13 + .02 * (i % 2)), .13, 1.62, .07, .03, ['#ff9a5a', '#ffb070', '#ff9a5a'][i], { line: .009 }); tb3([KM3.win[0] - .78, 2.46, z0 + .13], [KM3.win[0] + .78, 2.46, z0 + .13], .022, '#8a5a34');
    // lemari
    const dx = o.lemariGeser || 0; kt3(M4.T(LMR + dx, 1.02, -1.0), .96, 2.0, .52, .03, '#b9773f', { line: .011 }); for (const s of [-1, 1]) { kt3(M4.T(LMR + dx + s * .235, 1.05, -.735), .44, 1.8, .03, .02, '#d29357', { line: .009 }); bl3(M4.T(LMR + dx + s * .05, 1.05, -.7), .024, .024, .024, '#ffd23a'); }
    P = pintuU(PTX, z0 + .02, { buka: o.buka || 0, dalam: o.dalam, handuk: o.handuk, karet: o.karet });
    if (o.juntai !== false && !o.siang) juntaiU();
    if (o.baju !== false) tumpukBaju(BAJU[0], BAJU[1], Object.assign({ t }, o.baju));
  }, m);
  if (o.wekerJam != null) weker3(1.0, .605, -1.0, { t, jam: o.wekerJam, s: .9 });
  return P;
}
// selimut menjuntai ke lantai di depan ranjang
function juntaiU() { const tex = kamarTex('B').selimut; G3.add({ mesh: G3.mesh.rbox(.62, .66, .07, .03), M: M4.T(-.02, .34, -.1), col: HCP.selB, mode: 1, tex, line: .011, rim: .15 }); }
const JTM = [.8, .84, 1];
// selimut di pangkuan Budi (sama dengan thumbnail)
function selimutU(o = {}) { const tex = kamarTex('B').selimut; for (const [x, w, y, h] of [[-.42, 1.5, .55, .2], [-.72, .8, .6, .26]]) G3.add({ mesh: G3.mesh.rbox(w, h, 1.18, .09), M: M4.T(x, y, -.71), col: HCP.selB, mode: 1, tex, line: .011, rim: .15, mul: o.m || JTM }); }
const TAKUTU = { eyes: 'wide', eyeR: .054, mouth: 'teeth', browUp: 1.3, browAng: .5, sweat: 1 };
// Budi duduk di kasur (pose thumbnail). o: { face, L, R (lengan), lean, dx }
const dudukU = (t, o = {}) => stick3d(Object.assign({}, BUDI3, { x: -1.22 + (o.dx || 0), z: -.72, sit: .5, yaw: .3, lean: -.12, t, headTilt: -.1, headYaw: .1, armLen: 1.5, kaki: { L: [[.15, .03, .03], [.14, -.03, 0]], R: [[.15, .03, -.02], [.14, -.03, 0]] } }, o, { face: Object.assign({}, TAKUTU, { look: [.95, .1] }, o.face), arms: { L: o.L || ke([-1.32, .93, -.38]), R: o.R || ke([-1.02, .93, -.36]) } }));
// kobra berdiri di atas selimut. o: { naik 0..1, megar, f, yaw, pitch, condong, lidah, dx, dz }
function kobraU(t, o = {}) {
  const n = o.naik == null ? 1 : o.naik, mg = o.megar == null ? 1 : o.megar; badanUlar('C', [[.5, .74, -1.05], [.15, .74, -1.0], [-.35, .76, -.95], [.1, .76, -.5], [-.2, .78, -.3], [-.55, .78, -.35], [-.45, .78, -.6]], .07);
  const lj = o.lidah == null ? (Math.sin(t * 2.3) > .55 ? 1 : .25) : o.lidah;
  return kepalaUlar('K', M4.chain(M4.T(-.36, .72, -.62), M4.RY(-.55 + (o.yaw || 0)), M4.RZ(.025 * Math.sin(t * 1.7))), 1.08, { dyn: 1, h: lerp(.12, .62, n) + .012 * Math.sin(t * 2.1), megar: mg * n, condong: (o.condong || 0) + .02 * Math.sin(t * 1.3), f: Object.assign({ look: [-.75, .2] }, o.f), pitch: o.pitch == null ? .1 : o.pitch, lidah: lj });
}
// sorot mata ular di kegelapan (dua mata kuning), p = titik tengah
function mataU(p, s, t, o = {}) { const bk = (t * .37 + (o.ph || 0)) % 1 < .04 ? .1 : 1; for (const q of [-1, 1]) { G3.add({ mesh: SPH(), M: M4.chain(M4.T(p[0] + q * s * .9, p[1], p[2]), M4.RZ(q * .35), M4.S(s * .55, s * .42 * bk, s * .2)), col: '#fff04a', flat: 1, recv: false, cast: false }); G3.add({ mesh: SPH(), M: M4.chain(M4.T(p[0] + q * s * .9 + (o.look || 0) * s * .2, p[1], p[2] + s * .14), M4.S(s * .11, s * .34 * bk, s * .1)), col: INK, flat: 1, recv: false, cast: false }); } }
// ===== lorong depan kamar. o: { sisi 'budi' | 'ibu', buka, handuk, celah, dalam, m, polos }
function lorongU(t, o = {}) {
  cahaya('#d6c9cf'); const ibu = o.sisi === 'ibu', z0 = -1.3, dind = ibu ? '#f3b9a6' : '#f0d6a2'; let P;
  mulS(() => {
    const tx = G3.tex('uk:lorong' + (ibu ? 'I' : 'B'), 2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, mixC(dind, '#ffffff', .2)); g.addColorStop(1, dind); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.2)'; if (ibu) { for (let y = 40, j = 0; y < h; y += 100, j++) for (let x = (j % 2) * 50; x < w; x += 100) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); } } else for (let x = 0; x < w; x += 128) c.fillRect(x, 0, 26, h); c.fillStyle = mixC(dind, '#8a5a34', .32); c.fillRect(0, h * .72, w, h * .28); c.fillStyle = mixC(dind, '#8a5a34', .55); c.fillRect(0, h * .72, w, 12); }, false, true);
    G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.25, z0), M4.S(12, 4.5, 1)), mode: 1, tex: tx, col: dind, cast: false, s0: -1, s1: -.9 });
    G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 1.6), M4.RX(-Math.PI / 2), M4.S(12, 5.8, 1)), mode: 1, tex: kamarTex('B').floor, col: HCP.lantai, cast: false, s0: -1, s1: -.9 }); kt3(M4.T(0, .055, z0 + .02), 12, .11, .04, .01, '#fff6e6', { line: .008 });
    P = pintuU(0, z0 + .02, { buka: o.buka || 0, celah: o.celah, dalam: o.dalam || (ibu ? '#2a1c33' : '#141a44'), handuk: o.handuk, nama: ibu ? 'IBU' : 'BUDI', warnaNama: ibu ? '#ff9fbf' : '#8fe0a8', col: ibu ? '#d9785e' : '#c98b4e' });
    // hiasan: foto keluarga, lampu dinding, pot
    kt3(M4.T(-1.5, 1.7, z0 + .03), .62, .5, .04, .02, '#8a5a34', { line: .009 }); kartu3('uk:foto', M4.T(-1.5, 1.7, z0 + .056), .52, .4, 416, 320, (c, w, h) => { c.fillStyle = '#bfe6ff'; c.fillRect(0, 0, w, h); for (const [x, y, r, col] of [[120, 170, 62, '#2f9b5a'], [292, 170, 62, '#f28c38'], [208, 140, 70, '#ec5b86']]) { rrect(c, x - 48, y + 34, 96, 160, 40); fillStroke(c, col, 9); circle(c, x, y, r); fillStroke(c, '#f6f2ea', 9); propFace(c, x, y, r * 1.8, { eyes: 'happy', mouth: 'smile' }, {}); } }, { dyn: false });
    kt3(M4.T(1.5, 1.95, z0 + .06), .1, .26, .1, .03, '#8a5a34', { line: .008 }); pt3(M4.T(1.5, 2.02, z0 + .15), 'uk:kap', [[.17, 0], [.1, .24], [.095, .24], [.16, 0]], '#ffe7a8', { flat: .9, recv: false });
    pt3(M4.T(2.3, 0, z0 + .3), 'uk:pot', [[0, 0], [.14, 0], [.19, .3], [.21, .3], [.21, .35], [0, .35]], '#e07a4a'); for (let i = 0; i < 7; i++) { const a = i * .9; bl3(M4.chain(M4.T(2.3 + Math.cos(a) * .17, .62 + .1 * (i % 3), z0 + .3 + Math.sin(a) * .13), M4.RY(-a), M4.RZ(.9)), .24, .05, .08, i % 2 ? '#4fae5e' : '#3d9450'); }
  }, o.m || [.93, .87, .86]);
  return P;
}
const hangat = (ctx, a = .22) => sinarU(ctx, [1.5, 2.12, -1.1], 330, '255,214,130', a);
// cahaya lembut di titik dunia p (dipanggil di layar)
function sinarU(ctx, p, r, col = '255,240,170', a = .5) { const q = G3.project(p); if (q[2] <= .05) return; scr(ctx, c => { c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(0, 0, W, H); }); }
const vinyetU = (ctx, a = .55) => scr(ctx, ctx2 => { const g = ctx2.createRadialGradient(W / 2, H / 2, H * .5, W / 2, H / 2, W * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(8,4,30,${a})`); ctx2.fillStyle = g; ctx2.fillRect(0, 0, W, H); });
// ===== senter di tangan: dari a mengarah ke b, dengan kerucut cahaya
function senterU(a, b, o = {}) { const d = V3.norm(V3.sub(b, a)), e = V3.add(a, V3.mul(d, .2)); tb3(V3.add(a, V3.mul(d, -.06)), V3.add(a, V3.mul(d, .12)), .026, '#e5392f', { line: .007 }); tb3(V3.add(a, V3.mul(d, .12)), e, .042, '#ffd23a', { line: .007 }); if (o.k !== 0) { const L = V3.len(V3.sub(b, a)) * (o.jauh || 1); G3.add({ mesh: G3.mesh.lathe('uk:kerucut', [[.05, 0], [.32, 1]], 28), M: M4.chain(M4.seg(e, V3.add(e, V3.mul(d, L)), 1), M4.S(o.lebar || 1, 1, o.lebar || 1)), col: '#fff2a8', alpha: (o.k || 1) * .22, flat: 1, recv: false, cast: false }); } }
// ===== sapu ijuk: a = ujung gagang, b = pangkal ijuk
function sapuU(a, b) { const d = V3.norm(V3.sub(b, a)); tb3(a, b, .017, '#d9a552'); G3.add({ mesh: G3.mesh.lathe('uk:ijuk', [[0, 0], [.04, 0], [.06, .05], [.13, .24], [.12, .26], [0, .24]]), M: M4.seg(b, V3.add(b, d), 1), col: '#5a3a26', line: .009, rim: .2 }); tb3(V3.add(b, V3.mul(d, .02)), V3.add(b, V3.mul(d, .06)), .062, '#e5392f', { line: .006 }); }
// ===== kulkas dengan nomor damkar
function kulkasU(x, z, o = {}) {
  const A = kerangka(M4.T(x, 0, z)); A(M4.T(0, .92, 0), { mesh: G3.mesh.rbox(.95, 1.82, .7, .06), col: '#dff1f5', line: .012, rim: .2 }); A(M4.T(0, 1.32, .36), { mesh: G3.mesh.rbox(.95, .012, .02, .004), col: '#7fa4b3' }); for (const [y, h] of [[1.55, .22], [1.0, .4]]) A(M4.T(-.38, y, .38), { mesh: G3.mesh.rbox(.04, h, .05, .015), col: '#8fa9b8', line: .007 });
  kartu3('uk:stiker', M4.chain(M4.T(x + .1, 1.02, z + .362), M4.RZ(-.05)), .56, .42, 560, 420, (c, w, h) => { rrect(c, 14, 14, w - 28, h - 28, 34); fillStroke(c, '#fff3c4', 14); rrect(c, 14, 14, w - 28, 120, 34); fillStroke(c, '#e5392f', 14); text(c, 'DAMKAR', w / 2, 80, 88, '#fff', null, 0); text(c, '112', w / 2, 226, 150, INK, null, 0); text(c, 'atau nomor kotamu', w / 2, 346, 46, INK, null, 0); }, { dyn: false }); bl3(M4.T(x + .1, 1.24, z + .38), .035, .035, .02, '#2f9b5a'); kt3(M4.chain(M4.T(x - .12, 1.55, z + .363), M4.RZ(.12)), .2, .16, .008, .004, '#8fd3ff', { line: .006 }); bl3(M4.T(x + .26, 1.56, z + .37), .05, .05, .02, '#ff9a4a');
  bayang3(x, 0, z, .6, .45, .3);
}
// ===== petugas damkar: helm + jaket bergaris
const DAMKAR3 = { key: 'damkar', cols: ['#d8402c'], hat: null };
const orangKamu = { key: 'kamu', cols: ['#ffc93c'], hat: 'tuft' };
function damkarU(o) {
  const B = orang(Object.assign({ P: DAMKAR3 }, o)), hr = .19 * SK, s = SK;
  for (const y of [.40, .49]) G3.add({ mesh: G3.mesh.rbox(.256 * s, .026 * s, .216 * s, .012 * s), M: M4.mul(B.B, M4.T(0, y * s, 0)), col: '#ffe45a', line: .004, rim: .3 });
  const A = kerangka(B.HM); A(M4.chain(M4.T(0, .3 * hr, 0), M4.S(hr * 1.1, hr * .95, hr * 1.12)), { mesh: G3.mesh.lathe('uk:helm', [[1.34, 0], [1.36, .05], [1.0, .1], [.96, .4], [.72, .76], [.3, .95], [0, 1]]), col: '#ffc21a', line: .011, rim: .35 });
  A(M4.T(0, .82 * hr, .84 * hr), { mesh: G3.mesh.rbox(.42 * hr, .4 * hr, .08 * hr, .05 * hr), col: '#e5392f', line: .007 }); A(M4.chain(M4.T(0, 1.12 * hr, 0), M4.S(.09 * hr, .24 * hr, .9 * hr)), { mesh: SPH(), col: '#e0a400', line: .006 });
  return B;
}
// ===== tikus abu-abu. M = titik lantai, menghadap +Z. o: { s, t, lari, f, koper }
function tikusU(M, o = {}) {
  const s = o.s || 1, t = o.t || 0, F = M4.mul(M, M4.S(s)), A = (m, sx, sy, sz, col, q) => bl3(M4.mul(F, m), sx, sy, sz, col, q), hp = o.lari ? Math.abs(Math.sin(t * 16)) * .03 : 0;
  A(M4.T(0, .1 + hp, -.03), .085, .08, .13, '#8b93ad'); A(M4.T(0, .15 + hp, .11), .07, .065, .075, '#9aa2bb'); for (const q of [-1, 1]) { A(M4.T(q * .055, .22 + hp, .09), .04, .042, .014, '#9aa2bb'); A(M4.T(q * .055, .22 + hp, .1), .025, .027, .012, '#ffb0c0', { line: 0 }); A(M4.T(q * .028, .165 + hp, .172), .013, .016, .01, INK, { line: 0 }); A(M4.T(q * .05, .02, .05 - .1 * (q > 0) + (o.lari ? .05 * Math.sin(t * 16 + q) : 0)), .022, .018, .035, '#ffb0c0', { line: .004 }); }
  A(M4.T(0, .14 + hp, .19), .016, .013, .014, '#ff6f8c', { line: .004 }); const P = []; for (let i = 0; i <= 10; i++) { const q = i / 10; P.push(M4.pt(F, [Math.sin(q * 5 + t * (o.lari ? 12 : 2)) * .04 * q, .08 + q * .1, -.14 - q * .24])); } for (let i = 0; i < 10; i++) G3.add({ mesh: G3.mesh.tube(), M: M4.seg(P[i], P[i + 1], .011 * s * (1 - i * .06)), col: '#ffb0c0', line: .004, recv: false });
  if (o.koper) { kt3(M4.mul(F, M4.T(.17, .07, .06)), .12, .1, .05, .012, '#c0563a', { line: .007 }); }
}
// remah-remah biskuit di lantai
function remahU(x, z, o = {}) { const R = rng(o.seed || 5), n = o.n || 12; for (let i = 0; i < n; i++) { const a = R() * TAU, r = Math.sqrt(R()) * (o.r || .3), s = .012 + R() * .022; kt3(M4.chain(M4.T(x + Math.cos(a) * r * 1.4, s * .7, z + Math.sin(a) * r * .7), M4.RY(R() * 3), M4.S(s / .05)), .1, .06, .08, .02, ['#e0a45a', '#c98540', '#f0c583'][i % 3], { line: .005, mul: o.m }); } if (o.bungkus !== false) kt3(M4.chain(M4.T(x + .34, .04, z - .02), M4.RY(.5), M4.RX(-1.3)), .24, .3, .03, .012, '#e5392f', { line: .008, mul: o.m }); }
// kulit ular yang ditinggal (pucat, kering, bersisik)
function kulitUlar(P, r = .05, o = {}) { const tx = G3.tex('uk:sisik', 256, 1024, (c, w, h) => { c.fillStyle = '#efe4c8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,125,85,.6)'; c.lineWidth = 5; for (let y = 0, j = 0; y < h + 30; y += 26, j++) for (let x = -20 + (j % 2) * 22; x < w + 30; x += 44) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 22, y + 26); c.lineTo(x + 44, y); c.stroke(); } }); G3.add({ mesh: G3.mesh.path('uk:kulit' + (o.key || ''), kurva3(P, 14), q => r * Math.min(1, .15 + Math.pow(q / .3, .8)) * (1 + .08 * Math.sin(q * 60)), 18), M: o.M || M4.I(), col: '#efe4c8', mode: 1, tex: tx, line: .009, rim: .35 }); }
// kotak plastik bening bertutup, ular melingkar di dalam. M = alas tengah
function wadahU(M, t, o = {}) {
  const w = .62, h = .42, d = .44, F = m => M4.mul(M, m);
  if (o.isi !== false) { const P = []; for (let i = 0; i <= 60; i++) { const q = i / 60, a = q * TAU * 2.1; P.push(M4.pt(M, [Math.cos(a) * (.2 - .05 * q), .05 + .11 * q, Math.sin(a) * (.13 - .03 * q)])); } badanD('W', P, .042, { belang: 12 }); const e = P[60]; kepalaUlar('W', M4.chain(M4.T(M4.pt(M, [.0, .17, .1])), M4.RY((o.yaw || 0))), .62, { rebah: 1, f: Object.assign({ mulut: 'cemberut', alis: .5, look: [0, 0] }, o.f), lidah: 0 }); }
  kt3(F(M4.T(0, .012, 0)), w, .024, d, .01, '#d5ecf7', { line: .009 }); for (const s of [-1, 1]) for (const q of [-1, 1]) kt3(F(M4.T(s * (w / 2 - .008), h / 2, q * (d / 2 - .008))), .022, h, .022, .008, '#d5ecf7', { line: .008 });
  G3.add({ mesh: G3.mesh.rbox(w, h, .008, .003), M: F(M4.T(0, h / 2, d / 2)), col: '#cdeeff', alpha: .2, flat: 1, recv: false, cast: false, rim: .5 }); for (const s of [-1, 1]) G3.add({ mesh: G3.mesh.rbox(.008, h, d, .003), M: F(M4.T(s * w / 2, h / 2, 0)), col: '#cdeeff', alpha: .2, flat: 1, recv: false, cast: false });
  if (o.tutup !== 0) { kt3(F(M4.T(0, h + .02, 0)), w + .05, .05, d + .05, .02, '#ff9a4a', { line: .01 }); for (const x of [-.12, 0, .12]) kt3(F(M4.T(x, h + .047, 0)), .05, .006, .05, .002, '#7a3f16'); }
  return { L: M4.pt(M, [-w / 2 - .02, h * .5, .06]), R: M4.pt(M, [w / 2 + .02, h * .5, .06]) };
}
// kaki besar untuk penjelasan. asal = pangkal paha di kiri atas, telapak di kanan. o: { tali, bengkak, plester (0..2), papan, gigit, dy }
function kakiU(o = {}) {
  const a = o.a || [-1.5, .62, 0], l = o.b || [-.25, .8, 0], f = o.c || [1.0, .5, 0], bk = o.bengkak || 0, kc = mixC(INK, '#7a4ad0', bk);
  tb3(a, l, .1, INK, { line: 0 }); bl3(M4.T(l), .1, .1, .1, INK, { line: 0 }); tb3(l, f, .1 * (1 + .25 * bk), kc, { line: 0 }); bl3(M4.chain(M4.T(f[0] + .04, f[1] + .1, f[2]), M4.RZ(-.2)), .13 * (1 + .3 * bk), .26 * (1 + .25 * bk), .15 * (1 + .3 * bk), kc, { line: .008 });
  const g = V3.lerp(l, f, .56); if (o.gigit !== false) for (const s of [-1, 1]) { bl3(M4.T(g[0] + s * .04, g[1] + .035, .096), .021, .021, .014, '#ff5a6a', { line: 0, flat: 1 }); }
  if (o.tali > 0) { const p = V3.lerp(l, f, .22), k = o.tali; for (const q of [-.03, 0, .03]) cincin3(M4.chain(M4.T(p[0] + q, p[1], 0), M4.RZ(-.24), M4.RY(Math.PI / 2)), 'uk:tali', .115, .02, '#c98b4e', {}); tb3([p[0], p[1] + .1, .06], [p[0] - .16 * k, p[1] + .34 * k, .16], .018, '#c98b4e'); tb3([p[0], p[1] + .1, .06], [p[0] + .18 * k, p[1] + .32 * k, .16], .018, '#c98b4e'); }
  if (o.plester) for (let i = 0; i < o.plester; i++) { const p = V3.lerp(l, f, .56 + i * .26); kt3(M4.chain(M4.T(p[0], p[1], .1), M4.RZ(-.24 + .7 * (i ? -1 : 1))), .24, .085, .02, .01, '#ffcf9a', { line: .007 }); kt3(M4.chain(M4.T(p[0], p[1], .112), M4.RZ(-.24 + .7 * (i ? -1 : 1))), .08, .08, .012, .006, '#ffe9cf', { line: .004 }); }
  if (o.papan > 0) { const k = o.papan, d = V3.norm(V3.sub(f, l)), an = Math.atan2(d[1], d[0]), md = V3.lerp(l, f, .45); for (const s of [-1, 1]) kt3(M4.chain(M4.T(md[0] - s * Math.sin(an) * (.13 + .5 * (1 - k)), md[1] + s * Math.cos(an) * (.13 + .5 * (1 - k)), .0), M4.RZ(an)), 1.5, .07, .26, .02, '#e3b27a', { line: .009 }); if (k > .95) for (const q of [-.05, .3, .62, .92]) { const p = V3.lerp(l, f, q); for (const e of [-.03, 0, .03]) cincin3(M4.chain(M4.T(p[0] + e * d[0], p[1] + e * d[1], 0), M4.RZ(an), M4.RY(Math.PI / 2), M4.S(1, 1, 1)), 'uk:perban', .175, .024, '#ffffff', {}); } }
  return { gigit: g, l, f };
}
// anak kobra + telur menetas
function telurU(x, z, k, t, o = {}) { const s = o.s || 1; pt3(M4.chain(M4.T(x, 0, z), M4.RZ(o.rz || 0), M4.S(s)), 'uk:cangkang', [[0, 0], [.07, .01], [.115, .07], [.125, .13], [.112, .19], [.1, .175], [.09, .2], [0, .19]], '#fffaf0', { line: .009 }); if (k < .5) pt3(M4.chain(M4.T(x + .02 * Math.sin(t * 20) * k, .0, z), M4.S(s)), 'uk:telurTutup', [[.112, .185], [.09, .24], [.05, .28], [0, .29]], '#fffaf0', { line: .009 }); else { pt3(M4.chain(M4.T(x + .17 * s, .02, z + .1), M4.RZ(2.6), M4.S(s)), 'uk:telurTutup2', [[.1, -.04], [.09, .02], [.05, .06], [0, .07]], '#fffaf0', { line: .008 }); const h = easeOut(inv(.5, 1, k)); kepalaUlar('B' + (o.id || 0), M4.chain(M4.T(x, .1 * s, z), M4.RY((o.yaw || 0) + .15 * Math.sin(t * 2 + x * 3))), .52 * s, { dyn: 1, h: .08 + .34 * h, megar: h * (o.megar == null ? .9 : o.megar), f: Object.assign({ bulat: 1, alis: .25, mulut: 'tutup', look: [0, .1] }, o.f), lidah: Math.sin(t * 3 + x * 5) > .6 ? 1 : 0, pitch: .05 }); } }
// nomor babak kecil di kiri atas
function babakU(ctx, t, a, no, str) { const k = win(t, a + .15, a + 3.1, .3); if (k <= 0) return; scr(ctx, c => { c.globalAlpha = clamp(k * 1.5); c.translate(70 - 60 * (1 - easeOut(k)), 92); circle(c, 40, 0, 44); fillStroke(c, '#ffe45a', 8); text(c, String(no), 40, 5, 56, INK, null, 0); text(c, str, 104, 4, 50, '#fff', INK, 12, 'Poppins', 700, 'left'); }); }
// penghitung waktu bergaya jam digital di layar
const jamU = (ctx, x, y, str, k, o = {}) => { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const z = backOut(clamp(k)) * (o.s || 1); c.scale(z, z); rrect(c, -190, -84, 380, 168, 36); fillStroke(c, '#141a3c', 12, '#fff'); text(c, str, 0, 9, 124, o.col || '#7cf0a0', null, 0); }); };
// cap "KESALAHAN 1/2"
const capU = (ctx, str, k, x = W / 2, y = 250) => { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const z = 1 + 1.2 * (1 - easeOut(clamp(k))); c.scale(z, z); c.globalAlpha = clamp(k * 2); c.rotate(-.06); c.font = '700 104px Poppins'; const w = c.measureText(str).width + 110; rrect(c, -w / 2, -84, w, 168, 26); c.fillStyle = 'rgba(255,255,255,.94)'; c.fill(); c.lineWidth = 16; c.strokeStyle = '#e5262a'; c.stroke(); text(c, str, 0, 8, 104, '#e5262a', null, 0); }); };
// panah dua arah dengan tulisan di tengah (layar), dari titik dunia a ke b
function ukurU(ctx, a, b, str, k, o = {}) { if (k <= 0) return; const A = G3.project(a), B = G3.project(b); scr(ctx, c => { const q = easeOut(clamp(k)), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, x0 = lerp(mx, A[0], q), x1 = lerp(mx, B[0], q), y0 = lerp(my, A[1], q), y1 = lerp(my, B[1], q), an = Math.atan2(y1 - y0, x1 - x0); for (const [lw, col] of [[26, INK], [13, o.col || '#ffe45a']]) { line(c, x0, y0, x1, y1, lw, col); for (const [x, y, s] of [[x0, y0, 1], [x1, y1, -1]]) for (const e of [-.55, .55]) line(c, x, y, x + s * Math.cos(an + e) * 44, y + s * Math.sin(an + e) * 44, lw, col); } if (str) text(c, str, mx, my + (o.dy == null ? -62 : o.dy), o.size || 78, o.col || '#ffe45a', INK, 17); }); }
// gelembung pikiran di layar 16:9
const pikirU = (ctx, x, y, r, k, tail, draw, bg) => scr(ctx, c => gelembung(c, x, y, r, k, tail, draw, bg));
// guling 2D (gelembung) dan 3D
const gulingS = (c, x, y, s, rot = -.2) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); rrect(c, -150, -48, 300, 96, 46); fillStroke(c, '#fff', 11); for (const q of [-80, 0, 80]) { c.fillStyle = '#8fd3ff'; c.fillRect(q - 14, -42, 28, 84); } for (const q of [-1, 1]) { ellipse(c, q * 146, 0, 14, 40); fillStroke(c, '#dfeaf6', 9); } c.restore(); };
function gulingU(a, b, r = .13, o = {}) { const tx = G3.tex('uk:guling', 64, 512, (c, w, h) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#8fd3ff'; for (let y = 40; y < h; y += 96) c.fillRect(0, y, w, 34); }); tb3(a, b, r, '#fffdf6', { mode: 1, tex: tx, line: .011, rim: .25, mul: o.m }); for (const p of [a, b]) bl3(M4.T(p), r * .97, r * .97, r * .97, '#fffdf6', { line: .011, mul: o.m }); }
// tulisan bicara di layar (dialog cepat)
const bilang = (ctx, x, y, str, k, o = {}) => { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const z = backOut(clamp(k)); c.scale(z, z); c.font = `700 ${o.size || 64}px Poppins`; const w = c.measureText(str).width + 80; c.beginPath(); rrect(c, -w / 2, -62, w, 124, 46); fillStroke(c, o.bg || '#fff', 10); if (o.ekor) { path(c, [[o.ekor * 40 - 22, 56], [o.ekor * 40 + 22, 56], [o.ekor * 90, 112]], true); c.fillStyle = o.bg || '#fff'; c.fill(); } text(c, str, 0, 5, o.size || 64, o.col || INK, null, 0); }); };
// pemotong layar: gambar adegan 3D ke separuh layar. sisi -1 kiri, 1 kanan
function belahU(ctx, sisi, cam, scene, lay) { G3.begin(cam); scene(); G3.render(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); const m = W / 2; if (sisi < 0) path(ctx, [[0, 0], [m + 50, 0], [m - 50, H], [0, H]], true); else path(ctx, [[m + 50, 0], [W, 0], [W, H], [m - 50, H]], true); ctx.clip(); ctx.drawImage(G3.canvas, sisi * W * .25, 0); ctx.restore(); if (lay) lay(); }
const garisBelah = ctx => scr(ctx, c => { line(c, W / 2 + 50, -10, W / 2 - 50, H + 10, 30, INK); line(c, W / 2 + 50, -10, W / 2 - 50, H + 10, 14, '#fff'); });
// hujan garis-garis di layar
function hujanU(ctx, t, k = 1) { if (k <= 0) return; scr(ctx, c => { const R = rng(4); c.strokeStyle = `rgba(210,232,255,${.5 * k})`; c.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = R() * (W + 300), v = 1500 + R() * 900, y = (R() * 1400 + t * v) % 1400 - 200; c.lineWidth = 3 + R() * 4; c.beginPath(); c.moveTo(x - y * .16, y); c.lineTo(x - y * .16 - 12, y + 72); c.stroke(); } }); }
// satu baris naskah = satu SH. U(i, w => [[awal | kamera..., ]], w => tulisan, o). w('kata', geser, ke-n) = waktu kata di baris itu
const AKHIR = window.WARP ? WARP.new_end + 1.6 : ENDT, lsU = i => LN[i] ? ls(i) : AKHIR;
function U(i, segs, tags, o = {}) { const w = (s, d = 0, n = 0) => wt(i, s, d, n), a = lsU(i), b = lsU(i + 1), S = segs(w, a, b); if (S[0][0] == null) S[0][0] = a; BR(a, b, o, S, tags ? tags(w, a, b).map(g => { const z = g.slice(); if (z[2] == null) z[2] = b + .1; return z; }) : null, o.post ? (ctx, t) => o.post(ctx, t, w, a, b) : null); }

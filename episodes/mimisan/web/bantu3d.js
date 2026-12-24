// ---------- bantu3d.js: pembantu shot 3D bersama (23-12-2026). Dimuat SESUDAH tokoh3d.js, props3d.js, cegukan3d.js; SEBELUM shots.js. ----------
// Dikumpulkan dari shots.js Nyamuk ngiung / Soda / Cegukan supaya episode baru tidak menyalin ulang.
const ID2 = { x: 540, y: 960, z: 1 };
// kamera keyframe: keys [[t, [ex, ey, ez, ax, ay, az, fov], ease?], ...]
const kam = (t, keys, sc) => { const c = kf(t, keys); return { eye: [c[0], c[1], c[2]], at: [c[3], c[4], c[5]], fov: c[6], shCenter: sc || [c[3], .9, -.5] }; };
// kamera dari depan menatap titik x = cx0 (q = 0 jauh, 1 dekat), dy = geser tinggi, dx = geser mata ke samping
const camS = (cx0, q, dy = 0, dx = .15) => [cx0 + dx, lerp(1.4, 1.22, q) + dy, lerp(3.7, 2.3, q), cx0, lerp(.98, .88, q) + dy, -.4, 40];
// kamera mengorbit titik tgt: jarak d, az (0 = dari depan +Z, positif = ke kanan +X), el = sudut naik
const orbZ = (tgt, d, az, el, fov = 40) => [tgt[0] + d * Math.cos(el) * Math.sin(az), tgt[1] + d * Math.sin(el), tgt[2] + d * Math.cos(el) * Math.cos(az), tgt[0], tgt[1], tgt[2], fov];
const locW = (x, z, yaw, lx, ly, lz) => [x + lx * Math.cos(yaw) + lz * Math.sin(yaw), ly, z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
const bicara = (f, t, a, b) => Object.assign({}, f, { talk: talkAt(t, a, b) });
const jari3 = (hand, d, len = .075, r = .016) => { const e = V3.add(hand, V3.mul(V3.norm(d), len)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, e, r), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(r * 1.1)), col: INK, recv: false }); return e; };
// posisi kepala di layar: [x, y, jari-jari]
const kepalaScr = head => { const a = G3.project(head), b = G3.project(V3.add(head, [0, .285, 0])); return [a[0], a[1], Math.abs(a[1] - b[1])]; };
const deret = (a, n, step) => Array.from({ length: n }, (_, i) => a + i * step);
const nHit = (t, hits) => hits.filter(h => t >= h).length;
const goyang = (cam, t, hits, amp = .014) => { let a = 0; for (const h of hits) { const d = t - h; if (d >= 0 && d < .22) a = Math.max(a, amp * (1 - d / .22)); } if (a) { const s = shake(t + 60, a, 1, 6); cam.eye = V3.add(cam.eye, [s[0], s[1], 0]); } return cam; };
const lerpA = (a, b, q) => a.map((v, i) => lerp(v, b[i], q));
const cxA = (x, a = 250, b = 830) => clamp(x, a, b);
// tokoh dengan lonjakan kaget (hop: [waktu]) dan cegukan (hik). tt = waktu kejadian, t = waktu gerak
function orang(o) {
  const tt = o.tt == null ? o.t : o.tt, j = hikJ(tt, o.hik), h = hopJ(tt, o.hop, o.hopW), H = o.hopH == null ? .2 : o.hopH;
  let f = o.face; if (h > .12 && o.kaget !== false) f = Object.assign({}, f, { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: .2, talk: 0 }); else if (j > .22) f = Object.assign({}, f, { eyes: 'wide', mouth: 'o', browUp: 1, talk: 0, look: [0, -.2] });
  const A0 = o.arms || {}, up = h * (o.hopArm == null ? 1 : o.hopArm), arms = {};
  for (const k of ['L', 'R']) { const a = A0[k] || [.3, -.12]; arms[k] = Array.isArray(a) ? lerpA(a, [2.2, .5], up) : up > 0 && !o.keep ? { mix: [a, [2.2, .5], up] } : a; }
  const legs = h > 0 || !o.legs ? { L: [.1 + .55 * h, -.04 - .9 * h], R: [.1 + .55 * h, -.04 - .9 * h] } : o.legs;
  return stick3d(Object.assign({}, o.P || BUDI3, o, { face: f, arms, legs, y: (o.y || 0) + H * h + .055 * j, headPitch: (o.headPitch || 0) - .22 * j, armLen: o.armLen || 1.5 }));
}
// lengan ke titik dunia / titik lokal tokoh (lx ke arah sisi tangannya sendiri)
const ke = (p, pole, max = 1.9) => ({ to: p, poleL: pole || [.6, -1, -.2], max });
// (satuan METER seperti titik dunia, dari pusat kaki tokoh; stick3d memakai satuan tinggi tokoh)
const lok = (x, y, z, pole, max = 1.9) => ({ loc: [x / SK, y / SK, z / SK], poleL: pole || [.6, -1, -.2], max });
const camp = (a, b, q) => ({ mix: [a, b, clamp(q)] });
// kabel/tali menggantung dari a ke b (dunia), n ruas, melendut sag
function kabel3(a, b, sag = .1, r = .008, col = '#f4f4f0', o = {}) {
  const n = o.n || 14, P = []; for (let i = 0; i <= n; i++) { const q = i / n, p = V3.lerp(a, b, q); p[1] -= Math.sin(q * Math.PI) * sag; if (o.minY != null) p[1] = Math.max(o.minY, p[1]); if (o.dz) p[2] += Math.sin(q * Math.PI) * o.dz; P.push(p); }
  for (let i = 0; i < n; i++) { G3.add({ mesh: G3.mesh.tube(), M: M4.seg(P[i], P[i + 1], r), col, line: o.line == null ? .006 : o.line, recv: false, flat: o.flat || 0 }); if (i) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(P[i]), M4.S(r)), col, recv: false, flat: o.flat || 0 }); }
  return P;
}
// panel gambar 2D di titik 3D (menghadap +Z kecuali M diberikan)
function kartu3(key, M, w, h, pw, ph, draw, o = {}) { const tx = G3.tex(key, pw, ph, c => draw(c, pw, ph), o.dyn !== false); G3.add({ mesh: G3.mesh.plane(), M: M4.mul(M, M4.S(w, h, 1)), mode: 3, tex: tx, flat: o.flat == null ? .6 : o.flat, recv: false, cast: false }); }
// tanda silang / centang bundar di layar
const silangS = (ctx, x, y, r, k) => { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const s = backOut(clamp(k)); c.scale(s, s); drawX(c, 0, 0, r, 1); }); };
const centangS = (ctx, x, y, r, k) => { if (k <= 0) return; scr(ctx, c => { c.translate(x, y); const s = backOut(clamp(k)); c.scale(s, s); drawCheck(c, 0, 0, r, 1); }); };

// ===== IRAMA GAMBAR v9 (23-12-2026, permintaan pemilik: shot, pergantian adegan, dan gerak kamera lebih banyak; lihat reference/irama-gambar-v9.md) =====
// potong(t, segs, tEnd): satu adegan 3D dipotong jadi beberapa gambar, kamera selalu bergerak.
// segs = [[t0, A, B?, o?], ...]; A, B = [ex, ey, ez, ax, ay, az, fov] atau fungsi(t) -> itu (kamera mengikuti benda). B kosong = maju pelan 7%.
// o: { e: easing A->B (bawaan lurus), hentak: [waktu] (kamera menyentak maju di kata kunci), goyang: [waktu], amp, roll: [a, b], tangan: kuat goyang tangan, maju: skala jarak akhir }
// Semua t0 dicatat di IRAMA; alat tools/win/cek_irama.js menghitung jumlah gambar, rata-rata, dan jeda terpanjang.
const IRAMA = window.IRAMA = new Set();
const dorong = (A, k = .93) => [lerp(A[3], A[0], k), lerp(A[4], A[1], k), lerp(A[5], A[2], k), A[3], A[4], A[5], A[6]];
const hentakK = (t, hits) => { let k = 0; for (const h of hits || []) { const d = t - h; if (d >= 0 && d < .7) k = Math.max(k, d < .09 ? d / .09 : Math.pow(1 - (d - .09) / .61, 2)); } return k; };
function potong(t, segs, tEnd) {
  for (const s of segs) IRAMA.add(+s[0].toFixed(3));
  let i = 0; while (i + 1 < segs.length && t >= segs[i + 1][0]) i++;
  const [t0, A0, B0, o = {}] = segs[i], t1 = i + 1 < segs.length ? segs[i + 1][0] : tEnd, d = t - t0, val = v => typeof v === 'function' ? v(t) : v;
  const A = val(A0), B = B0 ? val(B0) : dorong(A, o.maju || .93), q = clamp(d / Math.max(.05, t1 - t0)), c = lerpA(A, B, o.e ? o.e(q) : q);
  // mendarat: 0,25 dtk pertama kamera masih menyelesaikan gerakan; lalu goyang tangan halus + sentakan di kata kunci
  const land = i || o.darat ? .05 * Math.pow(1 - clamp(d / .25), 2) : 0, k = 1 + land - .1 * hentakK(t, o.hentak), at = [c[3], c[4], c[5]], eye = V3.add(at, V3.mul(V3.sub([c[0], c[1], c[2]], at), k)), L = V3.len(V3.sub(eye, at)), h = (o.tangan == null ? 1 : o.tangan) * .0038 * L, u = t + 40 + i * 3.7;
  eye[0] += h * (Math.sin(u * 1.7) + .6 * Math.sin(u * 2.9 + 1)); eye[1] += h * (Math.sin(u * 1.3 + 2) + .5 * Math.sin(u * 3.1));
  const cam = { eye, at, fov: c[6] || 40, shCenter: [at[0], .9, -.5], roll: o.roll ? lerp(o.roll[0], o.roll[1], ease3(q)) : 0 };
  return o.goyang ? goyang(cam, t, o.goyang, o.amp || .02) : cam;
}
// kamera menatap (x, y, z) dari jarak d; az = ke samping, el = ketinggian. Ukuran: d 1,2 sisipan | 1,8 dekat | 2,6 sedang | 3,6 lebar
const lht = (x, y, z, d, az = 0, el = .06, fov = 40) => orbZ([x, y, z], d, az, el, fov);
// easing untuk potong(): gerak besar terjadi di antara waktu a..b saja, sisanya merayap pelan. Pakai { e: geserDi(t0, t1, a, b) }
const geserDi = (t0, t1, a, b) => q => .16 * q + .84 * ease3(inv(a, b, lerp(t0, t1, q)));
// kepulan debu 2D di titik dunia p, k 0..1 umur
function debu(ctx, p, k, o = {}) { if (k <= 0 || k >= 1) return; const a = G3.project(p), z = 2.4 / Math.max(.4, a[2]) * (o.s || 1), n = o.n || 9, R = rng(o.seed || 6); scr(ctx, c => { for (let i = 0; i < n; i++) { const an = Math.PI + (i / (n - 1)) * Math.PI, v = (150 + R() * 230) * z * easeOut(k); uap(c, a[0] + Math.cos(an) * v * 1.25, a[1] + Math.sin(an) * v * .5, (70 + R() * 60) * z * (.5 + k * .7), (o.a || .75) * (1 - k), o.col || '240,226,204'); } }); }
// bidikan tokoh berdiri: puncak kepala selalu di bawah label (y layar ±380), berapa pun jaraknya. dy = geser bidikan
const bdk = (x, z, d, az = 0, el = .04, dy = 0) => lht(x, 1.44 - .22 * d + dy, z, d, az, el);
// kaburkan gambar yang sudah ada di layar (px). Dipakai untuk mata minus / silau
function kaburS(ctx, px) { if (px < .5) return; scr(ctx, c => { c.filter = `blur(${px.toFixed(1)}px)`; c.drawImage(c.canvas, -12, -20, W + 24, H + 40); c.filter = 'none'; }); }

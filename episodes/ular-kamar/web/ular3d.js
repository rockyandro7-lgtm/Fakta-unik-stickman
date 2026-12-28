// ---------- ular3d.js: ular kobra kartun 3D (28-12-2026). Dimuat sesudah gl3d.js, tokoh3d.js, bantu3d.js ----------
const UL = { badan: '#c98a2b', gelap: '#7d4a17', perut: '#ffe7ae', garis: '#d9a552', mata: '#fff04a', lidah: '#ff2f3f', mulut: '#8a1420' };
// kurva halus (Catmull-Rom) lewat semua titik
function kurva3(pts, n = 14) {
  const r = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < n; j++) { const q = j / n, q2 = q * q, q3 = q2 * q; r.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * q3))); } }
  r.push(pts[pts.length - 1]); return r;
}
// badan di lantai: pts dunia dari EKOR ke pangkal leher. belang = jumlah gelang
function badanUlar(key, pts, r, o = {}) {
  const tx = G3.tex('ul:belang' + (o.belang || 16), 64, 2048, (c, w, h) => { c.fillStyle = UL.badan; c.fillRect(0, 0, w, h); const n = o.belang || 16; for (let i = 0; i < n; i++) { const y = (i + .5) * h / n, d = h / n * .24; c.fillStyle = UL.gelap; c.fillRect(0, y - d, w, d * 2); c.fillStyle = '#e9b659'; c.fillRect(0, y - d * 1.45, w, d * .45); c.fillRect(0, y + d, w, d * .45); } });
  G3.add({ mesh: G3.mesh.path('ul:' + key, kurva3(pts, 16), q => r * (o.ekor === false ? 1 : Math.min(1, .1 + Math.pow(q / .3, .75))), 22), M: M4.I(), col: UL.badan, mode: 1, tex: tx, line: .012, rim: .3 });
}
// leher tegak + tudung + kepala. M = pangkal leher di lantai (sumbu Z = arah hadap). k = ukuran, condong = maju ke depan
function kepalaUlar(key, M, k = 1, o = {}) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.chain(M, M4.S(k), m) }, it)), h = o.h || .62, cd = o.condong || 0, H0 = [0, h + .13, .07 + cd];
  const perut = G3.tex('ul:perutLeher', 512, 1024, (c, w, hh) => { c.fillStyle = UL.badan; c.fillRect(0, 0, w, hh); c.fillStyle = UL.perut; c.fillRect(w * .02, 0, w * .46, hh); c.fillStyle = UL.garis; for (let i = 0; i < 16; i++) c.fillRect(w * .02, i * hh / 16, w * .46, 9); });
  const lp = kurva3([[0, -.02, 0], [0, h * .3, -.05], [0, h * .62, -.05], [0, h * .9, .01 + cd * .6], H0], 12);
  G3.add({ mesh: G3.mesh.path('ul:leher' + key, lp, q => (o.r || .085) * (1 - .22 * q), 26), M: M4.chain(M, M4.S(k)), col: UL.badan, mode: 1, tex: perut, line: .012, rim: .3 });
  // tudung: depan krem bergaris, tepi cokelat
  const td = G3.tex('ul:tudung', 1024, 1024, (c, w, hh) => { c.fillStyle = UL.badan; c.fillRect(0, 0, w, hh); c.save(); ellipse(c, w / 2, hh * .52, w * .37, hh * .42); c.fillStyle = UL.perut; c.fill(); c.clip(); c.strokeStyle = UL.garis; c.lineWidth = 17; for (let y = 90; y < hh; y += 82) { c.beginPath(); c.moveTo(0, y - 30); c.quadraticCurveTo(w / 2, y + 36, w, y - 30); c.stroke(); } c.restore();
    for (const s of [-1, 1]) { ellipse(c, w / 2 + s * 215, hh * .43, 62, 84, s * .15); c.fillStyle = UL.gelap; c.fill(); ellipse(c, w / 2 + s * 215, hh * .43, 26, 40, s * .15); c.fillStyle = UL.badan; c.fill(); } });
  A(M4.chain(M4.T(0, h * .74, .035 + cd * .45), M4.RX(.1 + cd * .5), M4.S(.275 * (o.tudung || 1), .3, .085)), { mesh: G3.mesh.sphere(), col: UL.badan, mode: 2, tex: td, line: .013, rim: .25 });
  // kepala + muka
  const HM = M4.chain(M4.T(H0), M4.RY(o.yaw || 0), M4.RX(o.pitch || 0)), f = o.f || {};
  const mk = G3.tex('ul:muka' + key, 1024, 1024, (c, w) => { const X = x => w / 2 + x * w / 2, L = v => v * w / 2; c.lineJoin = c.lineCap = 'round';
    const lk = f.look || [0, 0]; for (const s of [-1, 1]) { const ex = X(s * .4), ey = X(-.2); c.save(); c.beginPath(); c.moveTo(ex - L(.34), ey - (s > 0 ? L(.02) : L(.3))); c.lineTo(ex + L(.34), ey - (s > 0 ? L(.3) : L(.02))); c.lineTo(ex + L(.4), ey + L(.5)); c.lineTo(ex - L(.4), ey + L(.5)); c.closePath(); c.clip(); ellipse(c, ex, ey, L(.27), L(.29)); c.fillStyle = UL.mata; c.fill(); c.lineWidth = L(.055); c.strokeStyle = INK; c.stroke(); ellipse(c, ex + lk[0] * L(.1), ey + lk[1] * L(.1), L(.06), L(.2)); c.fillStyle = INK; c.fill(); ellipse(c, ex + lk[0] * L(.1) - L(.06), ey + lk[1] * L(.1) - L(.1), L(.035), L(.045)); c.fillStyle = '#fff'; c.fill(); c.restore();
      c.beginPath(); c.moveTo(ex - s * L(.3), ey - L(.04)); c.lineTo(ex + s * L(.33), ey - L(.32)); c.lineWidth = L(.1); c.strokeStyle = INK; c.stroke(); }
    // mulut menganga + taring panjang
    const my = X(.24), mp = () => { c.beginPath(); c.moveTo(X(-.5), my + L(.02)); c.quadraticCurveTo(X(-.25), my - L(.1), X(0), my - L(.02)); c.quadraticCurveTo(X(.25), my - L(.1), X(.5), my + L(.02)); c.quadraticCurveTo(X(.46), my + L(.6), X(0), my + L(.64)); c.quadraticCurveTo(X(-.46), my + L(.6), X(-.5), my + L(.02)); c.closePath(); };
    mp(); c.fillStyle = UL.mulut; c.fill(); c.save(); c.clip(); ellipse(c, X(0), my + L(.62), L(.26), L(.2)); c.fillStyle = '#ff7f8c'; c.fill(); c.restore(); mp(); c.lineWidth = L(.06); c.strokeStyle = INK; c.stroke();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X(s * .4), my - L(.03)); c.lineTo(X(s * .17), my - L(.04)); c.lineTo(X(s * .25), my + L(.4)); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.lineWidth = L(.04); c.stroke(); }
    for (const s of [-1, 1]) { ellipse(c, X(s * .08), X(.06), L(.024), L(.034)); c.fillStyle = INK; c.fill(); } }, true);
  A(M4.chain(HM, M4.S(.19, .165, .17)), { mesh: G3.mesh.sphere(), col: UL.badan, mode: 2, tex: mk, line: .013, rim: .3 });
  // lidah bercabang
  if (o.lidah !== false) { const L0 = [0, -.1, .12], L1 = [0, -.15, .23], g = (a, b) => A(HM, { mesh: G3.mesh.path('ul:ld' + key + a, b, .013, 10), col: UL.lidah, line: .006, recv: false }); g('a', kurva3([L0, [0, -.115, .18], L1], 8)); for (const s of [-1, 1]) g('b' + s, kurva3([L1, [s * .018, -.185, .25], [s * .05, -.225, .255]], 6)); }
  return M4.pt(M4.chain(M, M4.S(k), HM), [0, 0, 0]);
}

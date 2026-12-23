// ---------- hp3d.js: HP 3D. Badan = lempeng sudut bulat, layar = kanvas yang digambar fungsi isi* env_apps ----------
// Satuan lokal = piksel HP 2D (badan 300 x 600, layar LW x LH dari env_apps), dikecilkan ke tinggi o.h meter.
// M: matriks pusat HP di dunia (layar menghadap +Z lokal). o: { key, col, h, t, isi(ctx), pct, jam, terang, glowR, redup, mati, res }
// Hasil: { pt(lx, ly, lz) -> titik dunia (ly ke bawah seperti 2D), M }
function layarHP(c, o) {
  const scrP = () => rrect(c, -LW, -LH, LW * 2, LH * 2, 32), tr = clamp(o.terang || 0);
  scrP(); c.fillStyle = o.mati ? '#1e2338' : APP.layar; c.fill();
  c.save(); scrP(); c.clip();
  if (!o.mati) {
    if (o.isi) o.isi(c);
    if (o.pct != null || o.jam) {
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-LW, -LH, LW * 2, 56);
      if (o.jam) text(c, o.jam, -LW + 58, -LH + 30, 24, APP.tinta, INK, 0);
      if (o.pct != null) { const p = clamp(o.pct / 100), col = p > .5 ? APP.hijau : p > .2 ? APP.kuning : APP.merah; rrect(c, LW - 66, -LH + 19, 44, 22, 6); fillStroke(c, '#fff', 4, APP.tinta); c.fillStyle = col; c.fillRect(LW - 63, -LH + 22, 38 * p, 16); c.fillStyle = APP.tinta; c.fillRect(LW - 21, -LH + 25, 5, 10); }
    }
    if (o.redup > 0) { c.fillStyle = `rgba(8,10,30,${.5 * o.redup})`; c.fillRect(-LW, -LH, LW * 2, LH * 2); }
    if (tr > 0) { c.fillStyle = `rgba(255,255,236,${.32 * tr})`; c.fillRect(-LW, -LH, LW * 2, LH * 2); }
  }
  path(c, [[-200, -300], [-90, -300], [-220, 40], [-330, 40]]); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill();
  c.restore();
  scrP(); fillStroke(c, null, 7); rrect(c, -34, -LH + 8, 68, 20, 10); c.fillStyle = INK; c.fill();
}
const HP_D = 30;   // tebal badan (piksel lokal)
function hp3d(M, o = {}) {
  const k = (o.h || .5) / 600, Mk = M4.mul(M, M4.S(k, k, k)), res = o.res || 2.4, mw = LW + 6, mh = LH + 6;
  G3.add({ mesh: G3.mesh.slab(300, 600, HP_D, 46), M: Mk, col: o.col || APP.caseB, line: .01, rim: .3 });
  const tx = G3.tex('hp:' + (o.key || 'a'), Math.round(mw * 2 * res), Math.round(mh * 2 * res), (c, w, h) => { c.translate(w / 2, h / 2); c.scale(res, res); layarHP(c, o); }, true, true);
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(Mk, M4.T(0, 0, HP_D / 2 + .6), M4.S(mw * 2, mh * 2, 1)), mode: 3, tex: tx, flat: 1, recv: false, cast: false });
  const tr = clamp(o.terang || 0);
  if (tr > 0) {
    const R = o.glowR || 640, gt = G3.tex('hpglow', 512, 512, (c) => {
      c.translate(256, 256); const g = c.createRadialGradient(0, 0, 25, 0, 0, 256); g.addColorStop(0, `rgba(${APP.sinar},.6)`); g.addColorStop(1, `rgba(${APP.sinar},0)`); c.fillStyle = g; c.fillRect(-256, -256, 512, 512);
      for (let i = 0; i < 14; i++) { c.rotate(TAU / 14); c.beginPath(); c.moveTo(0, 0); c.lineTo(-19, -256); c.lineTo(19, -256); c.closePath(); c.fillStyle = `rgba(${APP.sinar},.11)`; c.fill(); }
    });
    G3.add({ mesh: G3.mesh.plane(), M: M4.chain(Mk, M4.T(0, 0, -HP_D), M4.RZ((o.t || 0) * .25), M4.S(R * 2, R * 2, 1)), mode: 3, tex: gt, alpha: tr, flat: 1, recv: false, cast: false });
  }
  return { M: Mk, pt: (lx, ly, lz = 0) => M4.pt(Mk, [lx, -ly, lz]) };
}
// HP menghadap titik e (mis. kamera), dimiringkan sedikit; P pusat HP
function hpHadap(P, e, o = {}) {
  const dx = e[0] - P[0], dz = e[2] - P[2], dy = e[1] - P[1];
  const yaw = Math.atan2(dx, dz) + (o.yaw || 0), pitch = -Math.atan2(dy, Math.hypot(dx, dz)) * (o.pk == null ? .8 : o.pk) + (o.pitch || 0);
  return M4.chain(M4.T(P), M4.RY(yaw), M4.RX(pitch), M4.RZ(o.roll || 0));
}
// tangan memegang HP (titik pegangan sama dengan tanganHP 2D: kiri di sisi kiri tengah, kanan di kanan bawah)
const pegangHP = h => ({ L: h.pt(-156, 70, -8), R: h.pt(152, 170, -8) });
// jempol: garis tebal dari tangan kanan ke titik layar (lx, ly)
function jempol3(h, hand, lx, ly) {
  const tip = h.pt(lx, ly, HP_D / 2 + 14);
  G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, tip, .017), col: INK, recv: false });
  G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(tip), M4.S(.021)), col: INK, recv: false });
  return tip;
}

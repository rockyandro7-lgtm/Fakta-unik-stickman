// ---------- props3d.js: benda dapur 3D untuk kalimat 12 (palet sama dengan env_listrik / env_apps / env_kerupuk) ----------
// Semua fungsi: (x, y, z) = titik bawah tengah benda di dunia. Mengembalikan titik penting (mulut wadah dll.).
// bayangan lembut di bidang datar setinggi y
function bayang3(x, y, z, rx, rz, a = .28) {
  const tx = G3.tex('blob', 256, 256, (c) => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(40,20,40,1)'); g.addColorStop(1, 'rgba(40,20,40,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(x, y + .003, z), M4.RX(-Math.PI / 2), M4.S(rx * 2, rz * 2, 1)), mode: 3, tex: tx, alpha: a, recv: false, cast: false, flat: 1 });
}
// magic com: badan putih, tutup merah berengsel di belakang (lid 0..1), panel COOK/WARM + wajah di depan
function riceCooker3d(x, y, z, o = {}) {
  const P = LISTRIK, F = M4.chain(M4.T(x, y, z), M4.RY(o.yaw || 0)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it)), lid = clamp(o.lid || 0);
  A(M4.I(), { mesh: G3.mesh.lathe('rc:body', [[0, 0], [.15, 0], [.19, .03], [.2, .08], [.2, .29], [.19, .3], [0, .3]]), col: P.cook, line: .01, rim: .2 });
  for (const s of [-1, 1]) A(M4.T(s * .21, .25, 0), { mesh: G3.mesh.rbox(.05, .04, .1, .015), col: P.cookSh, line: .007 });
  A(M4.chain(M4.T(0, .3, -.19), M4.RX(-lid * .7), M4.T(0, 0, .19)), { mesh: G3.mesh.lathe('rc:lid', [[.205, 0], [.2, .05], [.15, .09], [0, .105]]), col: P.lid, line: .01, rim: .25 });
  A(M4.chain(M4.T(0, .3, -.19), M4.RX(-lid * .7), M4.T(0, .1, .19)), { mesh: G3.mesh.rbox(.08, .03, .05, .012), col: P.lidSh, line: .007 });
  if (lid > .05) A(M4.T(0, .292, 0), { mesh: G3.mesh.lathe('rc:in', [[.18, 0], [.18, .005], [0, .005]]), col: '#3a2a22', recv: false });
  const tx = G3.tex('rc:muka:' + (o.key || 'a'), 420, 300, (c) => {
    c.translate(210, 150); rrect(c, -70, 38, 140, 92, 16); fillStroke(c, '#e9e4d8', 6); circle(c, -28, 70, 13); fillStroke(c, '#7a2a2a', 4); circle(c, 28, 70, 13); fillStroke(c, P.warm, 4);
    text(c, 'COOK', -28, 102, 15, INK, INK, 0); text(c, 'WARM', 28, 102, 15, INK, INK, 0);
    if (o.face) drawFace(c, 0, -40, 100, o.face, { t: o.t || 0 }, null);
  }, true);
  A(M4.chain(M4.T(0, .165, .2015), M4.S(.21, .15, 1)), { mesh: G3.mesh.plane(), mode: 3, tex: tx, flat: .5, cast: false });
  bayang3(x, y, z, .26, .2);
  return { mulut: M4.pt(F, [0, .32, 0]) };
}
// mangkok nasi: dimiringkan (tilt) ke depan lokal; isi 0..1 (gundukan nasi)
function bowl3d(M, o = {}) {
  G3.add({ mesh: G3.mesh.lathe('mangkok', [[0, 0], [.045, 0], [.05, .012], [.085, .05], [.105, .085], [.1, .088], [0, .088]]), M, col: '#fdfbf4', line: .008, rim: .2 });
  const f = clamp(o.isi == null ? 1 : o.isi);
  if (f > .02) G3.add({ mesh: G3.mesh.sphere(), M: M4.mul(M, M4.chain(M4.T(0, .085, 0), M4.S(.09 * Math.sqrt(f), .05 * f, .09 * Math.sqrt(f)))), col: '#fffdf2', line: .007, rim: .2 });
  return { bibir: M4.pt(M, [0, .09, .1]) };
}
// tong sampah hijau, tutup berengsel di belakang (buka 0..1)
function tong3d(x, y, z, buka = 0) {
  const F = M4.T(x, y, z), A = (m, it) => G3.add(Object.assign({ M: M4.mul(F, m) }, it));
  A(M4.I(), { mesh: G3.mesh.lathe('tong', [[0, 0], [.15, 0], [.19, .5], [.175, .5], [.175, .48], [0, .48]]), col: '#3f8f6a', line: .01, rim: .2 });
  A(M4.chain(M4.T(0, .5, -.19), M4.RX(-buka * 1.3), M4.T(0, .012, .19)), { mesh: G3.mesh.lathe('tongtutup', [[.205, 0], [.205, .025], [0, .03]]), col: '#2f7656', line: .009 });
  bayang3(x, y, z, .24, .24);
  return { mulut: [x, y + .5, z] };
}
// karung beras berlabel, berputar di sekitar titik pegangan (M = posisi + rotasi)
function karung3d(M, o = {}) {
  G3.add({ mesh: G3.mesh.rbox(.34, .42, .2, .07), M: M4.mul(M, M4.T(0, -.06, 0)), col: '#dcbf8a', line: .01, rim: .2 });
  G3.add({ mesh: G3.mesh.rbox(.3, .05, .16, .02), M: M4.mul(M, M4.T(0, .17, 0)), col: '#b8955c', line: .008 });
  const tx = G3.tex('karung:label', 256, 160, (c) => { rrect(c, 12, 12, 232, 136, 18); fillStroke(c, '#fff7e0', 7); text(c, o.label || 'BERAS', 128, 82, 52, '#d23a2a', INK, 0); });
  G3.add({ mesh: G3.mesh.plane(), M: M4.mul(M, M4.chain(M4.T(0, -.06, .101), M4.S(.22, .14, 1))), mode: 3, tex: tx, cast: false });
  return { mulut: M4.pt(M, [0, .2, 0]), L: M4.pt(M, [-.17, .1, 0]), R: M4.pt(M, [.12, -.2, .06]) };
}

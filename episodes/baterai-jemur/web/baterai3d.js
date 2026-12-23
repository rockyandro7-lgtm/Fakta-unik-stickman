// ---------- baterai3d.js: aset episode "Baterai remote dijemur, keisi lagi?" (23-12-2026) ----------
// Baterai 3D (sumbu +Y, isi terlihat), remote, tampah, senter, jam dinding, odol, dunia dalam baterai, matahari.
const BT = { merek: '#ff8a2a', gelap: '#4f6bb8', kutub: '#d9dee8', isi: '#7cf0a0', bocor: '#c98a3a' };
const btMesh = () => G3.mesh.lathe('bt:badan', [[0, -1], [.3, -1], [.33, -.96], [.33, .94], [.3, .98], [0, .98]]);
// M: pusat baterai, h = setengah tinggi. o: { f (muka), id, t, kena (basah bocor 0..1), sisa 0..1 (jendela isi), key }
function baterai3(M, h = .1, o = {}) {
  const S = M4.chain(M, M4.S(h)), A = (m, it) => G3.add(Object.assign({ M: M4.mul(S, m) }, it));
  A(M4.I(), { mesh: btMesh(), col: BT.gelap, line: .01, rim: .5 });
  A(M4.T(0, .5, 0), { mesh: G3.mesh.lathe('bt:oranye', [[0, -.32], [.342, -.32], [.342, .45], [0, .45]]), col: BT.merek, rim: .5 });
  A(M4.T(0, 1.02, 0), { mesh: G3.mesh.lathe('bt:kutub', [[.13, -.06], [.13, .08], [.1, .11], [0, .11]]), col: BT.kutub, line: .008, rim: .6 });
  if (o.sisa != null) kartu3('bt:sisa' + (o.id || 0), M4.chain(S, M4.T(0, -.25, .345)), .42, 1.0, 126, 300, (c, w, h2) => { c.clearRect(0, 0, w, h2); rrect(c, 8, 8, w - 16, h2 - 16, 26); c.fillStyle = '#10142c'; c.fill(); const n = 4, k = clamp(o.sisa); for (let i = 0; i < n; i++) { rrect(c, 24, h2 - 28 - (i + 1) * 62, w - 48, 50, 10); c.fillStyle = k * n > i + .02 ? (k < .3 ? '#ff5a3c' : BT.isi) : 'rgba(255,255,255,.13)'; c.fill(); } }, { flat: 1 });
  if (o.f) kartu3('bt:muka' + (o.id || 0), M4.chain(S, M4.T(0, -.05, .36)), .8, .64, 420, 336, (c, w, h2) => { c.clearRect(0, 0, w, h2); propFace(c, w / 2, h2 / 2 - 10, 330, o.f, { t: o.t || 0 }); }, { flat: .9 });
  if (o.kena > 0) { const k = clamp(o.kena); for (const [x, y, z, r] of [[.2, -.98, .22, .16], [-.16, -1.0, .26, .13], [.02, -.94, .33, .12], [.26, -.8, .2, .08]]) A(M4.chain(M4.T(x, y - .06 * k, z), M4.S(r * k, r * 1.1 * k, r * .7 * k)), { mesh: G3.mesh.sphere(), col: BT.bocor, line: .006, rim: .7 }); }
}
// genangan cairan bocor di bidang datar
function bocoran3(x, y, z, k, s = 1) { if (k <= 0) return; for (const [dx, dz, r] of [[0, 0, .1], [.09, .03, .06], [-.08, .035, .055], [.03, .07, .05]]) G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(x + dx * s, y, z + dz * s), M4.S(r * s * k, .006, r * .6 * s * k)), col: BT.bocor, line: .006, rim: .8 }); }
// tampah anyaman datar, titik tengah (x, y, z)
function tampah3(x, y, z, r = .34, tilt = 0) {
  const F = M4.chain(M4.T(x, y, z), M4.RX(tilt)); G3.add({ mesh: G3.mesh.lathe('bt:tampah', [[0, 0], [.94, 0], [1, .05], [1.0, .13], [.94, .13], [.93, .05], [0, .035]]), M: M4.chain(F, M4.S(r)), col: '#e6b86a', line: .011, rim: .2 });
  kartu3('bt:anyam', M4.chain(F, M4.T(0, r * .062, 0), M4.RX(-Math.PI / 2)), r * 1.84, r * 1.84, 512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); circle(c, w / 2, h / 2, 250); c.save(); c.clip(); c.fillStyle = '#f0c97e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) if ((i + j) % 2) { c.fillStyle = '#d9a554'; c.fillRect(i * 32, j * 32, 30, 30); } c.restore(); }, { dyn: false, flat: .3 }); return F;
}
// remote TV: sisi tombol +Z lokal, atas +Y. o: { buka (tutup baterai lepas: sisi belakang), tekan 0..1, sinyal }
function remote3(M, s = 1, o = {}) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.chain(M, M4.S(s), m) }, it)); A(M4.I(), { mesh: G3.mesh.rbox(.115, .34, .045, .022), col: '#39415f', line: .01, rim: .4 });
  const y = .115; A(M4.chain(M4.T(-.0, y, .024), M4.S(.02, .02, .012 - .006 * (o.tekan || 0))), { mesh: G3.mesh.sphere(), col: '#ff4a3c', line: .005 });
  for (let r = 0; r < 4; r++) for (let q = -1; q <= 1; q++) A(M4.chain(M4.T(q * .032, .06 - r * .042, .023), M4.S(.011, .011, .007)), { mesh: G3.mesh.sphere(), col: ['#ffd23a', '#dfe4ee', '#7cc6ff', '#dfe4ee'][r], recv: false });
  A(M4.T(0, .172, 0), { mesh: G3.mesh.rbox(.06, .014, .03, .005), col: '#7a2f3a', line: .004 });
}
// remote dari belakang, slot baterai terbuka berisi dua baterai (menghadap +Z)
function remoteBelakang3(M, s = 1, o = {}) {
  const A = (m, it) => G3.add(Object.assign({ M: M4.chain(M, M4.S(s), m) }, it)); A(M4.I(), { mesh: G3.mesh.rbox(.23, .62, .07, .035), col: '#39415f', line: .012, rim: .4 }); A(M4.T(0, -.06, .03), { mesh: G3.mesh.rbox(.17, .3, .02, .015), col: '#171b30', line: .008 });
  for (const [i, dx] of [[0, -.042], [1, .042]]) if (!o.kosong) baterai3(M4.chain(M, M4.S(s), M4.T(dx, -.06, .05 + (o.keluar || 0) * .2), M4.RZ(i ? Math.PI : 0)), .125, { kena: o.kena || 0 });
  if (o.kena > 0) for (const [x, y, r] of [[-.05, -.2, .04], [.045, .09, .036], [.06, -.19, .03], [-.03, .1, .028]]) A(M4.chain(M4.T(x, y, .05), M4.S(r * o.kena, r * .8 * o.kena, .014)), { mesh: G3.mesh.sphere(), col: BT.bocor, line: .006, rim: .8 });
}
// senter mainan & jam dinding untuk ikut menyumbang baterai
function senterB3(M) { const A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it)); A(M4.I(), { mesh: G3.mesh.lathe('bt:senter', [[0, -.16], [.042, -.16], [.045, .04], [.075, .1], [.075, .15], [0, .15]]), col: '#e5392f', line: .01, rim: .4 }); A(M4.T(0, .151, 0), { mesh: G3.mesh.lathe('bt:kaca', [[.066, 0], [.05, .012], [0, .014]]), col: '#dff4ff', line: .005 }); }
function jam3(M, r, putar, o = {}) {
  G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M, M4.S(r * 1.08, r * 1.08, r * .14)), col: o.col || '#2fa39b', line: .011, rim: .3 });
  kartu3('bt:jam' + (o.id || 0), M4.chain(M, M4.T(0, 0, r * .15)), r * 1.8, r * 1.8, 420, 420, (c, w) => { c.clearRect(0, 0, w, w); circle(c, w / 2, w / 2, 200); c.fillStyle = '#fffaf0'; c.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(c, w / 2 + Math.cos(a) * 168, w / 2 + Math.sin(a) * 168, w / 2 + Math.cos(a) * 186, w / 2 + Math.sin(a) * 186, i % 3 ? 9 : 16, INK); } const j = (a, L, lw, col) => line(c, w / 2, w / 2, w / 2 + Math.sin(a) * L, w / 2 - Math.cos(a) * L, lw, col); j(putar / 12 * TAU, 96, 24, INK); j(putar * TAU, 148, 15, '#e5392f'); circle(c, w / 2, w / 2, 18); c.fillStyle = INK; c.fill(); }, { flat: .9 });
}
// matahari berwajah di langit
function matahari3(x, y, z, r, t, f) { const F = M4.chain(M4.T(x, y, z)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .25, L = r * (1.45 + .1 * Math.sin(t * 4 + i)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg([x + Math.cos(a) * r * 1.12, y + Math.sin(a) * r * 1.12, z], [x + Math.cos(a) * L, y + Math.sin(a) * L, z], r * .09), col: '#ffb52a', line: .008, flat: .9, recv: false, cast: false }); } G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(F, M4.S(r)), col: '#ffd84a', line: .012, flat: .8, recv: false, cast: false }); if (f) kartu3('bt:surya', M4.chain(F, M4.T(0, 0, r * 1.02)), r * 1.7, r * 1.36, 420, 336, (c, w, h) => { c.clearRect(0, 0, w, h); propFace(c, w / 2, h / 2 - 10, 330, f, { t }); }, { flat: 1 }); }
// odol: tabung pipih menghadap +Z, tutup ke +X, ekor digulung dari kiri. o: { gulung 0..1, keluar 0..1, pencet }. Hasil: { ekor, tutup } (dunia)
function odol3(M, o = {}) {
  const g = clamp(o.gulung || 0), L = .6, x0 = -L / 2 + L * .68 * g, x1 = L / 2, LB = x1 - x0, A = (m, it) => G3.add(Object.assign({ M: M4.mul(M, m) }, it)), tb = .34 + .3 * g - .18 * (o.pencet || 0);
  A(M4.chain(M4.T((x0 + x1) / 2, 0, 0), M4.RZ(-Math.PI / 2), M4.S(.115, LB / 2, .115 * tb)), { mesh: G3.mesh.lathe('bt:tabung', [[0, -1], [1, -1], [1.02, -.9], [.98, .2], [.9, .7], [.62, .93], [.4, 1], [0, 1]]), col: '#ffffff', line: .011, rim: .35 });
  A(M4.chain(M4.T(lerp(x0, x1, .66), 0, 0), M4.RZ(-Math.PI / 2), M4.S(.117, LB * .11, .117 * tb)), { mesh: G3.mesh.lathe('bt:pita', [[0, -1], [.985, -1], [.93, 1], [0, 1]]), col: '#38a8f0', rim: .35 });
  if (g < .3) A(M4.T(x0 - .008, 0, 0), { mesh: G3.mesh.rbox(.03, .236, .02, .006), col: '#cfe6f5', line: .008 }); else A(M4.chain(M4.T(x0 - .01, 0, .012), M4.S(.022 + .034 * g, .124, .022 + .034 * g)), { mesh: G3.mesh.lathe('bt:gulung', [[0, -1], [1, -1], [1, 1], [0, 1]]), col: '#cfe6f5', line: .01, rim: .4 });
  A(M4.chain(M4.T(x1 + .045, 0, 0), M4.RZ(-Math.PI / 2)), { mesh: G3.mesh.lathe('bt:leher', [[0, -.05], [.052, -.05], [.044, .035], [0, .035]]), col: '#2f8fe0', line: .009 });
  if (o.keluar > 0) { const k = clamp(o.keluar); for (let i = 0; i < 7; i++) if (k * 7 > i) A(M4.chain(M4.T(x1 + .09 + i * .022 * k, -.0045 * i * i * k, 0), M4.S(.03)), { mesh: G3.mesh.sphere(), col: i % 2 ? '#a9e0ff' : '#ffffff', line: .007, rim: .3 }); }
  return { ekor: M4.pt(M, [x0 - .01, 0, 0]), tutup: M4.pt(M, [x1 - .1, 0, 0]) };
}
// lampu kecil di ujung kabel (nyala/redup) dipakai di dunia dalam baterai
function lampuB3(p, k) { G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(p), M4.S(.09)), col: mixC('#8b93a8', '#fff0a0', clamp(k)), line: .01, flat: .4 + .6 * k, rim: .5, recv: false }); G3.add({ mesh: G3.mesh.lathe('bt:fitting', [[0, -.05], [.05, -.05], [.05, .02], [0, .02]]), M: M4.T(p[0], p[1] - .1, p[2]), col: '#8b93a8', line: .008 }); }

// ---------- kamar3d.js: kamar tidur siang versi 3D (palet HCP env_hpcas: kamar Budi biru bergaris, kamar Rani peach bertotol) ----------
// Lantai y = 0, dinding belakang z = KM3.wall. Ranjang memanjang sepanjang X (sandaran di kiri), tokoh duduk menghadap +Z.
const KM3 = { wall: -1.3, bedX0: -1.7, bedX1: .3, bedZ0: -1.28, bedZ1: -.16, seat: .5, sitX: -.4, sitZ: -.72, nakas: [1.05, -1.05], win: [.05, 1.95] };
function kamarTex(who) {
  const R = who === 'R', d = R ? HCP.dindR : HCP.dindB;
  const wall = G3.tex('kamar:dinding:' + who, 2048, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, d[0]); g.addColorStop(1, d[1]); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.14)';
    if (R) { for (let y = 40, j = 0; y < h; y += 96, j++) for (let x = (j % 2) * 48; x < w; x += 96) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); } }
    else for (let x = 0; x < w; x += 96) c.fillRect(x, 0, 38, h);
  }, false, true);
  const floor = G3.tex('kamar:lantai', 2048, 2048, (c, w, h) => {
    c.fillStyle = HCP.lantai; c.fillRect(0, 0, w, h); const r = rng(8), pw = w / 32;
    for (let i = 0; i < 32; i++) {
      c.fillStyle = i % 2 ? 'rgba(120,70,30,.10)' : 'rgba(255,225,180,.07)'; c.fillRect(i * pw, 0, pw, h);
      c.fillStyle = 'rgba(70,40,20,.45)'; c.fillRect(i * pw - 2, 0, 4, h);
      for (let k = 0; k < 2; k++) c.fillRect(i * pw, (r() * h) | 0, pw, 4);
    }
  }, false, true);
  const sky = G3.tex('kamar:langit', 512, 576, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#ffe9b0'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const sg = c.createRadialGradient(200, 380, 40, 200, 380, 170); sg.addColorStop(0, 'rgba(255,220,110,.75)'); sg.addColorStop(1, 'rgba(255,220,110,0)'); c.fillStyle = sg; c.fillRect(0, 0, w, h);
    c.beginPath(); c.arc(200, 380, 75, 0, TAU); c.fillStyle = '#ffcd46'; c.fill();
    c.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, rr] of [[330, 140, 46], [385, 130, 58], [440, 150, 40], [90, 200, 34], [130, 190, 42]]) { c.beginPath(); c.arc(x, y, rr, 0, TAU); c.fill(); }
  });
  const selimut = G3.tex('kamar:selimut:' + who, 512, 512, (c, w, h) => {
    c.fillStyle = R ? HCP.selR : HCP.selB; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.16)';
    for (let i = -4; i < 10; i++) { c.beginPath(); c.moveTo(i * 64, h); c.lineTo(i * 64 + 22, h); c.lineTo(i * 64 + 22 + 160, 0); c.lineTo(i * 64 + 160, 0); c.closePath(); c.fill(); }
  });
  const skyN = G3.tex('kamar:langitMalam', 512, 576, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141a4a'); g.addColorStop(1, '#3a3f86'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const r = rng(5); c.fillStyle = '#fff8d8'; for (let i = 0; i < 40; i++) { c.globalAlpha = .4 + r() * .6; c.beginPath(); c.arc(r() * w, r() * h * .8, 1.5 + r() * 2.5, 0, TAU); c.fill(); } c.globalAlpha = 1;
    const mg = c.createRadialGradient(360, 150, 30, 360, 150, 150); mg.addColorStop(0, 'rgba(255,245,200,.55)'); mg.addColorStop(1, 'rgba(255,245,200,0)'); c.fillStyle = mg; c.fillRect(0, 0, w, h);
    c.beginPath(); c.arc(360, 150, 52, 0, TAU); c.fillStyle = '#fff4c4'; c.fill(); c.beginPath(); c.arc(384, 136, 46, 0, TAU); c.fillStyle = '#25296a'; c.fill();
  });
  return { wall, floor, sky, skyN, selimut };
}
// o: { who 'B'|'R', selimut: 'duduk' | false, sit: [x, z] (posisi tokoh yang duduk, untuk tonjolan kaki), night: langit jendela malam }
function kamar3d(t, o = {}) {
  const who = o.who || 'B', X = kamarTex(who), z0 = KM3.wall, A = it => G3.add(it), KY = HCP.kayu, KD = HCP.kayuDk;
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 0, 1.4), M4.RX(-Math.PI / 2), M4.S(9, 5.4, 1)), mode: 1, tex: X.floor, col: HCP.lantai, cast: false, s0: -1, s1: -.9 });
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(0, 2.25, z0), M4.S(9, 4.5, 1)), mode: 1, tex: X.wall, col: HCP.dindB[0], cast: false, s0: -1, s1: -.9 });
  A({ mesh: G3.mesh.rbox(9, .1, .04, .01), M: M4.T(0, .05, z0 + .02), col: '#fff6e6', line: .008 });
  // jendela
  const [wx, wy] = KM3.win, ww = .78, wh = .88;
  A({ mesh: G3.mesh.rbox(ww + .1, wh + .1, .05, .03), M: M4.T(wx, wy, z0 + .02), col: '#fffaf0', line: .009 });
  A({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(wx, wy, z0 + .048), M4.S(ww - .02, wh - .02, 1)), mode: 1, tex: o.night ? X.skyN : X.sky, col: '#bfe2f5', cast: false, flat: 1, recv: false });
  for (const [x, y, w, h] of [[wx, wy, .035, wh], [wx, wy, ww, .035]]) A({ mesh: G3.mesh.rbox(w, h, .03, .01), M: M4.T(x, y, z0 + .06), col: '#fffaf0', line: .007 });
  A({ mesh: G3.mesh.rbox(ww + .24, .06, .14, .02), M: M4.T(wx, wy - wh / 2 - .07, z0 + .07), col: KY, line: .008 });
  // ranjang: rangka, kasur, sandaran, bantal, kaki
  const bx = (KM3.bedX0 + KM3.bedX1) / 2, bw = KM3.bedX1 - KM3.bedX0, bz = (KM3.bedZ0 + KM3.bedZ1) / 2, bd = KM3.bedZ1 - KM3.bedZ0;
  A({ mesh: G3.mesh.rbox(bw + .06, .14, bd + .06, .03), M: M4.T(bx, .25, bz), col: KY, line: .01 });
  A({ mesh: G3.mesh.rbox(bw, .2, bd, .07), M: M4.T(bx, KM3.seat - .1, bz), col: HCP.kasur, line: .01, rim: .15 });
  for (const x of [KM3.bedX0 + .1, KM3.bedX1 - .1]) for (const z of [KM3.bedZ0 + .1, KM3.bedZ1 - .1]) A({ mesh: G3.mesh.rbox(.09, .2, .09, .02), M: M4.T(x, .1, z), col: KD, line: .008 });
  A({ mesh: G3.mesh.rbox(.09, 1.05, bd + .1, .04), M: M4.T(KM3.bedX0 - .03, .52, bz), col: KY, line: .01, rim: .15 });
  A({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(KM3.bedX0 + .3, KM3.seat + .09, bz), M4.RY(.08), M4.S(.2, .1, .36)), col: HCP.bantal, line: .009, rim: .2 });
  if (o.selimut !== false) {
    const sx0 = KM3.sitX - .26, sx1 = KM3.bedX1 + .02, sw = sx1 - sx0;
    A({ mesh: G3.mesh.rbox(sw, .1, bd + .05, .045), M: M4.T(sx0 + sw / 2, KM3.seat + .035, bz + .01), col: who === 'R' ? HCP.selR : HCP.selB, mode: 1, tex: X.selimut, line: .01, rim: .15 });
    const [px, pz] = o.sit || [KM3.sitX, KM3.sitZ];
    A({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(px + .02, KM3.seat + .07, pz + .26), M4.S(.27, .11, .34)), col: who === 'R' ? HCP.selR : HCP.selB, mode: 1, tex: X.selimut, line: .01, rim: .15 });
  }
  // nakas + stopkontak
  const [nx, nz] = KM3.nakas;
  A({ mesh: G3.mesh.rbox(.52, .56, .42, .03), M: M4.T(nx, .28, nz), col: KY, line: .01 });
  A({ mesh: G3.mesh.rbox(.58, .05, .46, .02), M: M4.T(nx, .58, nz), col: KY, line: .009, rim: .15 });
  for (const y of [.16, .4]) { A({ mesh: G3.mesh.rbox(.44, .18, .03, .025), M: M4.T(nx, y, nz + .215), col: '#d99f68', line: .008 }); A({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(nx, y, nz + .24), M4.S(.025)), col: '#ffd23a', line: .006 }); }
  A({ mesh: G3.mesh.rbox(.13, .13, .03, .02), M: M4.T(nx + .2, .86, z0 + .015), col: '#ffffff', line: .007 });
  for (const s of [-1, 1]) A({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(nx + .2 + s * .025, .86, z0 + .032), M4.S(.011, .011, .005)), col: '#39415f' });
  blob3(nx, nz + .05, .4, .18);
}

// Usulan thumbnail video full "Ular masuk kamar". Teks maksimal 3 kata, tidak mengulang judul. Ruangan digelapkan (mul), tokoh dan ular tetap terang.
const MLM = [.5, .56, .95];
function redup(f, m = MLM) { const n0 = G3.S.items.length; f(); for (const it of G3.S.items.slice(n0)) it.mul = m; }
function judulT(ctx, baris, x, y, s, rot = -.05, al = 'left') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (const p of [0, 1]) baris.forEach(([w, col], i) => { const yy = i * s * .96; if (!p) { ctx.save(); ctx.translate(12, 18); text(ctx, w, 0, yy, s, 'rgba(0,0,0,.6)', 'rgba(0,0,0,.6)', s * .24, 'Poppins', 700, al); ctx.restore(); } else text(ctx, w, 0, yy, s, col, '#17101c', s * .22, 'Poppins', 700, al); }); ctx.restore(); }
const TAKUT = { eyes: 'wide', eyeR: .054, mouth: 'teeth', browUp: 1.3, browAng: .5, sweat: 1 };
const vinyet = (ctx, a = .6) => { const g = ctx.createRadialGradient(W / 2, H / 2, H * .5, W / 2, H / 2, W * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(8,4,30,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
const sinar = (ctx, x, y, r, col, a) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); };
const PUTIH_K = ['#ffffff', '#ffe000'];
const ADEGAN = {
  // A: kaki Budi hampir menginjak lantai, kobra keluar dari kolong kasur
  A(ctx) {
    const t = 1; draw3d(ctx, { eye: [-.28, .84, 2.5], at: [-.28, .83, 0], fov: 34, shCenter: [0, .9, -.3], tint: '#b9b4e0' }, () => {
      redup(() => kamar3d(t, { who: 'B', night: true, selimut: false }));
      stick3d(Object.assign({}, BUDI3, { x: .12, z: -.1, sit: .5, yaw: -.1, lean: .1, t, face: Object.assign({}, TAKUT, { look: [-.95, .95] }), headTilt: -.12, headPitch: .1, headYaw: -.12, armLen: 1.5,
        arms: { L: [2.5, .35, .1], R: ke([.62, .56, -.25]) }, kaki: { L: [[-.06, .0, .17], [-.12, -.08, .06]], R: [[.03, .03, .17], [.02, -.1, .06]] } }));
      badanUlar('A', [[.5, .05, -1], [0, .06, -.7], [.2, .07, -.1], [.62, .08, .2], [.4, .085, .5], [-.2, .085, .62], [-.72, .085, .45]], .085);
      kepalaUlar('A', M4.chain(M4.T(-.72, .02, .36), M4.RY(.45)), 1.02, { f: { look: [.7, -.6] }, pitch: -.15 });
    });
    vinyet(ctx, .5); judulT(ctx, [['JANGAN', PUTIH_K[0]], ['TURUN!', PUTIH_K[1]]], 80, 190, 262);
  },
  // B: Budi mencari ke arah kiri, tidak tahu ularnya sudah berdiri di belakangnya
  B(ctx) {
    const t = 1; draw3d(ctx, { eye: [.0, .84, 2.5], at: [.0, .83, 0], fov: 34, shCenter: [0, .9, -.3], tint: '#b9b4e0' }, () => {
      redup(() => kamar3d(t, { who: 'B', night: true, selimut: false }));
      stick3d(Object.assign({}, BUDI3, { x: -.4, y: -.2, z: .5, sit: .14, yaw: -.34, t, face: { eyes: 'wide', eyeR: .052, mouth: 'wobble', browUp: 1.1, browAng: .4, look: [-.95, .35] }, headTilt: -.06, armLen: 1.5, arms: { L: ke([-.5, -.1, .7]), R: ke([-.1, -.1, .7]) } }));
      badanUlar('B', [[1.7, .05, -.9], [1.5, .06, -.2], [.9, .07, -.1], [.15, .08, -.02], [.3, .085, .2], [.68, .085, .22]], .09);
      kepalaUlar('B', M4.chain(M4.T(.64, .02, .12), M4.RY(-.4)), 1.62, { f: { look: [-.75, .7] }, pitch: .12, condong: .03 });
    });
    vinyet(ctx, .5); judulT(ctx, [['AWAS', PUTIH_K[0]], ['BELAKANG!', PUTIH_K[1]]], 80, 165, 212);
  },
  // C: Budi terbangun di kasur, kobra sudah berdiri di atas selimutnya
  C(ctx) {
    const t = 1; draw3d(ctx, { eye: [-.76, 1.24, 1.8], at: [-.76, 1.06, -.5], fov: 33, shCenter: [-.5, .9, -.5], tint: '#b9b4e0' }, () => {
      redup(() => kamar3d(t, { who: 'B', night: true, selimut: false }));
      const tex = kamarTex('B').selimut; for (const [x, w, y, h] of [[-.42, 1.5, .55, .2], [-.72, .8, .6, .26]]) G3.add({ mesh: G3.mesh.rbox(w, h, 1.18, .09), M: M4.T(x, y, -.71), col: HCP.selB, mode: 1, tex, line: .011, rim: .15, mul: [.8, .84, 1] });
      stick3d(Object.assign({}, BUDI3, { x: -1.22, z: -.72, sit: .5, yaw: .3, lean: -.12, t, face: Object.assign({}, TAKUT, { look: [.95, .1] }), headTilt: -.1, headYaw: .1, armLen: 1.5, arms: { L: ke([-1.32, .93, -.38]), R: ke([-1.02, .93, -.36]) } }));
      badanUlar('C', [[.5, .74, -1.05], [.15, .74, -1.0], [-.35, .76, -.95], [.1, .76, -.5], [-.2, .78, -.3], [-.55, .78, -.35], [-.45, .78, -.6]], .07);
      kepalaUlar('C', M4.chain(M4.T(-.36, .72, -.62), M4.RY(-.55)), 1.08, { f: { look: [-.75, .2] }, pitch: .1 });
    });
    vinyet(ctx, .5); judulT(ctx, [['JANGAN GERAK!', PUTIH_K[1]]], 90, 1285, 262, -.03);
  },
};

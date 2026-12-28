// ---------- tokoh3d.js: Budi/Rani/Ibu versi 3D, proporsi SAMA dengan drawStick 2D (chars.js). ----------
// Kepala bola + wajah 2D lama (drawFace) dicat di depan kepala, badan kacang, tangan-kaki tabung hitam, telapak bola.
// Koordinat 2D tokoh (satuan s, y ke bawah) dipetakan ke 3D: X = x*s, Y = -y*s, Z = z*s. Tokoh menghadap +Z bila yaw 0.
// o: { key, x, z, yaw, s, cols, hat 'tuft'|'rani'|'chef', blush, face (objek face/exprTrack), t,
//      lean, headTilt, headYaw, headPitch, bob, legs {L:[a1,a2],R:[..]} (bidang depan, seperti 2D),
//      sit: tinggi dudukan (kaki lurus ke depan, pinggul di tinggi itu),
//      walk {dist, amp, w} (jalan ke depan tokoh, kaki tidak meluncur), arms {L, R}, armLen }
// spesifikasi lengan: [a1,a2] (sudut 2D bidang depan) | {to:[x,y,z] dunia, pole:[x,y,z] arah siku, max} | {swing, bend}
// Hasil: { hand: {L:[x,y,z], R:[...]}, head:[x,y,z], B (matriks badan) }
const SK = 1.5;
const TK3 = { head: '#f6f2ea', hair: '#3a2418', clip: '#ffd23a' };
const BUDI3 = { key: 'budi', cols: ['#2f9b5a'], hat: 'tuft' };
const RANI3 = { key: 'rani', cols: ['#f28c38'], hat: 'rani', blush: true };
const IBU3 = { key: 'ibu', cols: ['#ec5b86'], hat: 'chef', blush: true };

function faceTex(key, face, o) {
  return G3.tex('face:' + key, 512, 512, (c) => {
    c.translate(256, 256); const k = 256 / .19; c.scale(k, k);
    if (o.blush) { ellipse(c, -.1, .06, .035, .02); ellipse(c, .1, .06, .035, .02); c.fillStyle = 'rgba(240,120,120,.35)'; c.fill(); }
    drawFace(c, 0, 0, .19, face || {}, { t: o.t || 0 }, null);
  }, true);
}
// dua tulang (bahu-siku-tangan) di ruang dunia; pole = arah ke mana siku menekuk
function ik3(S, T, l1, l2, pole, maxK = 1.6) {
  let d = V3.sub(T, S), L = V3.len(d); const dn = V3.mul(d, 1 / (L || 1));
  let k = 1; if (L > (l1 + l2) * .999) k = Math.min(maxK, L / ((l1 + l2) * .999));
  l1 *= k; l2 *= k; const dd = clamp(L, Math.abs(l1 - l2) + 1e-4, (l1 + l2) * .999);
  const a = (l1 * l1 + dd * dd - l2 * l2) / (2 * dd), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let pp = V3.sub(pole, V3.mul(dn, V3.dot(pole, dn))); pp = V3.norm(pp);
  const E = V3.add(V3.add(S, V3.mul(dn, a)), V3.mul(pp, h)), Hd = V3.add(S, V3.mul(dn, dd));
  return [E, Hd];
}
function stick3d(o) {
  const s = o.s || SK, t = o.t || 0, al = o.armLen || 1.35, ink = INK;
  const LW = .016 * s, line = o.line == null ? .011 : o.line;
  // --- kaki dulu (menentukan seberapa badan turun) ---
  const leg = {}; const l = .155 * s; const wk = o.walk, ww = wk ? (wk.w == null ? 1 : wk.w) : 0;
  let ph = 0; if (wk) { const amp = wk.amp || .34; const stride = 4 * .31 * Math.sin(amp) * s; ph = wk.dist / stride * TAU; }
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const hip = [side * .055 * s, .3 * s, 0];
    const [a1, a2] = (o.legs || { L: [.1, -.04], R: [.1, -.04] })[k];
    const p = limbPts(side * .055, -.3, side, a1, a2, .155, .155);
    let knee = [p[1][0] * s, -p[1][1] * s, 0], foot = [p[2][0] * s, -p[2][1] * s, 0];
    if (o.sit != null) { knee = V3.add(hip, [0, -.02 * s, .155 * s]); foot = V3.add(knee, [0, -.07 * s, .135 * s]); }
    const kl = o.kaki && o.kaki[k]; if (kl) { knee = V3.add(hip, V3.mul(kl[0], s)); foot = V3.add(knee, V3.mul(kl[1], s)); }   // o.kaki = {L: [lutut dari pinggul, telapak dari lutut]} satuan s, mis. kaki menjulur dari kasur
    if (ww > 0) {
      const amp = wk.amp || .34, q = ph + (side < 0 ? 0 : Math.PI), th = amp * Math.sin(q), sw = Math.max(0, Math.cos(q - .35)), kb = .06 + .78 * sw * sw;
      const kn = V3.add(hip, [0, -l * Math.cos(th), l * Math.sin(th)]), ft = V3.add(kn, [0, -l * Math.cos(th - kb), l * Math.sin(th - kb)]);
      knee = V3.lerp(knee, kn, ww); foot = V3.lerp(foot, ft, ww);
    }
    leg[k] = { hip, knee, foot };
  }
  const drop = o.sit != null ? o.sit - .3 * s : -Math.min(leg.L.foot[1], leg.R.foot[1]) + .022 * s;
  // o.y = tinggi alas tokoh (mis. kasur); o.rot = matriks putar tambahan di titik kaki (rebahan: lihat ROT_TELENTANG)
  const B = M4.chain(M4.T(o.x || 0, o.y || 0, o.z || 0), o.rot || M4.I(), M4.RY(o.yaw || 0), M4.RZ(-(o.lean || 0)), M4.T(0, drop - (o.bob || 0) * s, 0));
  const BK = B, WK = p => M4.pt(BK, p);
  // o.pitch = badan membungkuk ke depan di pinggul (kaki tetap tegak); 0 = tegak, 1,9 = nungging (22-12-2026, Cegukan)
  const BA = o.pitch ? M4.chain(B, M4.T(0, .31 * s, 0), M4.RX(o.pitch), M4.T(0, -.31 * s, 0)) : B;
  const W3 = p => M4.pt(BA, p);
  const R3 = v => M4.dir(BA, v);
  const limb = (a, b, r) => { G3.add({ mesh: G3.mesh.tube(), M: M4.seg(a, b, r), col: ink, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(b), M4.S(r)), col: ink, recv: false }); };
  for (const k of ['L', 'R']) {
    const g = leg[k], hp = WK(g.hip), kn = WK(g.knee), ft = WK(g.foot);
    limb(hp, kn, LW); limb(kn, ft, LW);
    // telapak: lonjong ke depan tokoh
    const fd = o.footDir || 0, fp = WK(V3.add(g.foot, [fd * .02 * s, .0, .022 * s]));
    G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(fp), M4.RY(o.yaw || 0), M4.S(.046 * s, .026 * s, .066 * s)), col: ink, line: .006, recv: false });
  }
  // --- badan ---
  const cols = o.cols || ['#2f9b5a'];
  G3.add({ mesh: G3.mesh.rbox(.25 * s, .35 * s, .21 * s, .1 * s), M: M4.mul(BA, M4.T(0, .445 * s, 0)), col: cols[0], line, rim: .25 });
  // --- lengan ---
  const hand = {};
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const shL = [side * .105 * s, .535 * s, 0], SH = W3(shL);
    const l1 = .14 * al * s, l2 = .13 * al * s;
    const armPts = sp => {
      if (sp.mix) { const a = armPts(sp.mix[0]), b = armPts(sp.mix[1]), q = clamp(sp.mix[2]); return [V3.lerp(a[0], b[0], q), V3.lerp(a[1], b[1], q)]; }
      const pole = sp.poleL ? R3(sp.poleL.map((v, i) => i === 0 ? v * side : v)) : sp.pole;
      if (Array.isArray(sp)) { const p = limbPts(side * .105, -.535, side, sp[0], sp[1], .14 * al, .13 * al); return [W3([p[1][0] * s, -p[1][1] * s, (sp[2] || 0) * s * .5]), W3([p[2][0] * s, -p[2][1] * s, (sp[2] || 0) * s])]; }
      if (sp.loc) return ik3(SH, W3([sp.loc[0] * s * side, sp.loc[1] * s, sp.loc[2] * s]), l1, l2, pole || R3([side * .6, -1, -.3]), sp.max || 1.7);
      if (sp.to) return ik3(SH, sp.to, l1, l2, pole || R3([side * .5, -1, -.6]), sp.max || 1.7);
      const sw = sp.swing || 0, bd = sp.bend == null ? .35 : sp.bend; const e = V3.add(shL, V3.mul(V3.norm([side * .2, -Math.cos(sw), Math.sin(sw)]), l1)); const h = V3.add(e, V3.mul(V3.norm([side * .16, -Math.cos(sw + bd), Math.sin(sw + bd)]), l2));
      return [W3(e), W3(h)];
    };
    const [E, Hd] = armPts((o.arms || {})[k] || [.3, -.12]);
    limb(SH, E, LW); limb(E, Hd, LW);
    G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(Hd), M4.S(.034 * s)), col: ink, recv: false });
    hand[k] = Hd;
  }
  // --- kepala ---
  const hr = .19 * s, HC = [0, .765 * s, 0];
  const HM = M4.chain(BA, M4.T(HC), M4.RY(o.headYaw || 0), M4.RX(o.headPitch || 0), M4.RZ(-(o.headTilt || 0)));
  G3.add({ mesh: G3.mesh.sphere(), M: M4.mul(HM, M4.S(hr * (1 + (o.face && o.face.pop || 0) * .03), hr * (1 - (o.face && o.face.pop || 0) * .04), hr)), col: TK3.head, mode: 2, tex: faceTex(o.key || 'x', o.face, o), line, rim: .2 });
  const hat = o.hat;
  if (hat === 'tuft') {
    // dua lengkung jambul (sama dengan drawTuft), sebagai tabung hitam di atas kepala
    const top = -.19, q = (a, c, b, n = 9) => { const r = []; for (let i = 0; i <= n; i++) { const u = i / n; r.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]); } return r; };
    const c1 = q([-.05, top + .012], [-.06, top - .09], [0, top - .1]).concat(q([0, top - .1], [.02, top - .04], [.02, top + .01]).slice(1));
    const c2 = q([0, top + .008], [.06, top - .08], [.1, top - .06]).concat(q([.1, top - .06], [.07, top - .02], [.05, top + .02]).slice(1));
    [[c1, .012], [c2, -.012]].forEach(([c, z], i) => G3.add({ mesh: G3.mesh.path('tuft' + i, c.map(([x, y]) => [x * s, -y * s, z * s]), .0085 * s), M: HM, col: o.tuftCol || ink, line: o.tuftCol ? .007 : 0, recv: false }));   // o.tuftCol / o.hair = warna rambut (tokoh tua)
  } else if (hat === 'rani') {
    // tudung rambut + poni (batas depan tinggi, belakang rendah), kuncir di belakang + jepit kuning
    const capM = G3.mesh.cap('rani', ph => { const b = (1 - Math.cos(ph)) / 2; return 1.02 + .95 * Math.pow(b, 1.25) + .08 * Math.sin(ph * 5) * Math.max(0, Math.cos(ph)); });
    G3.add({ mesh: capM, M: M4.mul(HM, M4.S(hr * 1.055)), col: o.hair || TK3.hair, line, rim: .15 });
    G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(HM, M4.T(0, -.2 * hr, -1.28 * hr), M4.RX(.45), M4.S(.3 * hr, .62 * hr, .3 * hr)), col: o.hair || TK3.hair, line, rim: .15 });
    G3.add({ mesh: G3.mesh.rbox(.36 * hr, .16 * hr, .2 * hr, .05 * hr), M: M4.chain(HM, M4.T(0, .3 * hr, -1.02 * hr), M4.RX(.5)), col: TK3.clip, line: line * .8 });
  } else if (hat === 'chef') {
    G3.add({ mesh: G3.mesh.lathe('chef', [[0, 0], [.75, 0], [.78, .4], [1.05, .55], [1.1, .8], [.8, 1.02], [0, 1.08]]), M: M4.chain(HM, M4.T(0, .62 * hr, 0), M4.S(hr * .78)), col: '#ffffff', line });
  }
  return { hand, head: M4.pt(HM, [0, 0, 0]), B: BA, HM, foot: { L: WK(leg.L.foot), R: WK(leg.R.foot) } };
}
// rebahan telentang: kepala ke arah -X, wajah menghadap ke atas (+Y), sisi kanan tokoh ke arah -Z (22-12-2026, Nyamuk ngiung)
const ROT_TELENTANG = M4.mul(M4.RY(Math.PI / 2), M4.RX(-Math.PI / 2));
// tokoh melirik ke titik dunia p (yaw kepala relatif badan, dibatasi)
function lookYaw(o, p) { const dx = p[0] - (o.x || 0), dz = p[2] - (o.z || 0); return clamp(Math.atan2(dx, dz) - (o.yaw || 0), -.9, .9); }
// bayangan lembut di lantai di bawah benda (tambahan selain bayangan matahari, supaya terasa menapak)
function blob3(x, z, r, a = .3) {
  const tx = G3.tex('blob', 256, 256, (c) => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(40,20,40,1)'); g.addColorStop(1, 'rgba(40,20,40,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  G3.add({ mesh: G3.mesh.plane(), M: M4.chain(M4.T(x, .002, z), M4.RX(-Math.PI / 2), M4.S(r * 2, r * 1.4, 1)), mode: 3, tex: tx, alpha: a, recv: false, flat: 1 });
}

// ---------- pembantu shot 3D ----------
// mulut bicara selama kata-kata dalam kutipan (a..b); hasil 0..1 untuk face.talk.
// Bila web/vo_env.js dimuat (VO_ENV, dibuat tools/sync/mulut.py dari audio/vo.wav), bukaan mulut mengikuti keras-pelan suara asli
// per suku kata; tanpa itu mulut membuka-menutup dengan irama tetap per kata.
function talkAt(t, a, b) {
  if (typeof VO_ENV !== 'undefined') {
    const w = WORDS.find(w => w.s >= a - .01 && w.s < b && t >= w.s - .05 && t < w.e + .06); if (!w) return 0;
    const v = VO_ENV.v, x = t * VO_ENV.fps, i = Math.floor(x), q = (v[i] || 0) + ((v[i + 1] || 0) - (v[i] || 0)) * (x - i);
    return clamp(.1 + q / 100 * .95);
  }
  const w = WORDS.find(w => w.s >= a - .01 && w.s < b && t >= w.s && t < w.e - .04); if (!w) return 0; const p = (t - w.s) / Math.max(.12, w.e - w.s); return clamp(.25 + .75 * Math.abs(Math.sin(p * Math.PI * Math.max(1, Math.round((w.e - w.s) / .14))))); }
// fase langkah dari jarak tempuh (kaki tidak meluncur)
const walkPh = (dist, amp = .34, s = SK) => dist / (4 * .31 * Math.sin(amp) * s) * TAU;
const ease3 = x => x * x * (3 - 2 * x);
// gambar adegan 3D ke layar shot 2D (kamera 2D diabaikan; semua gerak kamera di 3D)
function draw3d(ctx, cam, scene) { G3.begin(cam); scene(); G3.render(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(G3.canvas, 0, 0); ctx.restore(); }

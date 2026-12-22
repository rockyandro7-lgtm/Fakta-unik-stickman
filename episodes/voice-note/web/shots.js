// ---------- Mitos Rumahan: "Suara kita di voice note aneh gara-gara HP?" (VERSI 3D, ~63 dtk, tanpa CTA) ----------
// Bentuk cerita ke-48 "tersangka yang salah + saksi yang terbalik": Budi nyalahin mikrofon HP, rekam ulang di HP Rani (tetap cempreng),
// di HP Ibu sambil diberatin (tambah aneh); Rani rekam suaranya sendiri dan ikut nutup kuping, padahal buat Budi persis suara Rani.
// Ibu: "Tutup kupingmu, terus ngomong" -> berat dan bergema. Jawaban: suara masuk lewat udara + getaran tulang kepala; yang lewat tulang
// bikin lebih berat dan cuma kita yang dengar; rekaman = jalan udara saja = suara yang didengar orang lain. Analogi: ngunyah kerupuk.
// Loop: "Besoknya, sebelum kirim voice note lagi, tetap aja," -> shot terakhir = hookScene dengan waktu negatif (Budi merekam), frame terakhir = frame 0.
const ID2 = { x: 540, y: 960, z: 1 };
const kam = (t, keys, sc) => { const c = kf(t, keys); return { eye: [c[0], c[1], c[2]], at: [c[3], c[4], c[5]], fov: c[6], shCenter: sc || [-.1, .8, -.6] }; };
const camK = (q, dx = 0) => [lerp(.7, .5, q) + dx, lerp(1.42, 1.3, q), lerp(3.9, 3.0, q), lerp(-.02, .06, q) + dx * .5, lerp(1.0, .98, q), -.5, 40];
const camW = (q, dx = 0) => [lerp(.3, .24, q) + dx, lerp(1.45, 1.36, q), lerp(4.5, 3.8, q), lerp(.04, .08, q) + dx, lerp(1.0, .98, q), -.5, 40];
const AIMK = camK(.5).slice(0, 3);
const locW = (x, z, yaw, lx, ly, lz) => [x + lx * Math.cos(yaw) + lz * Math.sin(yaw), ly, z - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
const bicara = (f, t, a, b) => Object.assign({}, f, { talk: talkAt(t, a, b) });
const kunyah = (f, t, k) => Object.assign({}, f, { talk: k * (.25 + .6 * Math.abs(Math.sin(t * 9))) });
const jari3 = (hand, d, len = .075, r = .016) => { const e = V3.add(hand, V3.mul(V3.norm(d), len)); G3.add({ mesh: G3.mesh.tube(), M: M4.seg(hand, e, r), col: INK, recv: false }); G3.add({ mesh: G3.mesh.sphere(), M: M4.chain(M4.T(e), M4.S(r * 1.1)), col: INK, recv: false }); };
const cx = x => clamp(x, 220, 860);
const HP3H = .54;
const RANI_S = [.3, -.6], BUDI2 = [-.6, -.72], RANI_B = [.66, -.1], IBU_B = [.98, -.1];   // BUDI2/RANI_S: duduk berdua (kalimat 5 ke atas)
const HP_IBU = '#8a5cf6';
// ----- HP dipegang alami (sama dengan Tutup aplikasi 3D): HP di depan dada, condong ke mata tokoh dan sedikit ke kamera -----
function poseHP(o = {}) {
  const X = o.x == null ? KM3.sitX : o.x, Z = o.z == null ? KM3.sitZ : o.z, yaw = o.yaw == null ? .55 : o.yaw, t = o.t || 0, off = o.off || [.46, .93, .2];
  const P = [X + off[0] + Math.sin(t * 1.3) * .003, off[1] + Math.sin(t * 1.7) * .004, Z + off[2]];
  const hy = yaw + (o.headYaw == null ? .05 : o.headYaw), eye = [X + Math.sin(hy) * .25, 1.22, Z + Math.cos(hy) * .25];
  const dC = V3.norm(V3.sub(o.aim || AIMK, P)), dE = V3.norm(V3.sub(eye, P)), n = V3.norm(V3.lerp(dE, dC, o.cheat == null ? .78 : o.cheat));
  return { P, n, nc: V3.norm(V3.lerp(n, dC, .6)), M: hpHadap(P, V3.add(P, n), { pk: 1, roll: o.roll || 0 }), X, Z, yaw };
}
const camHP = (Q, d, fov = 40) => { const e = V3.add(Q.P, V3.mul(Q.nc, d)); return [e[0], e[1], e[2], Q.P[0], Q.P[1], Q.P[2], fov]; };
// tokoh duduk di ranjang. o: { P, x, z, yaw, t, face, hp (false = tanpa HP), col, key, hpo (opsi layar), kuping 0..1 (tangan ke kuping),
// jatuh 0..1 (HP jatuh ke kasur di depan lutut), armL/armR (spec atau fungsi(h)), headYaw, headPitch, lean, off }
function duduk(o) {
  const P = o.P || BUDI3, Q = poseHP({ x: o.x, z: o.z, t: o.t, yaw: o.yaw, headYaw: o.headYaw, off: o.off });
  const ku = clamp(o.kuping || 0), jt = clamp(o.jatuh || 0);
  let h = null;
  if (o.hp !== false) {
    let M = Q.M;
    if (jt > 0) {
      const L = [Q.X + .3, KM3.seat + .09, Q.Z + .42], y0 = Math.atan2(Q.n[0], Q.n[2]), p0 = -Math.atan2(Q.n[1], Math.hypot(Q.n[0], Q.n[2])), q = easeIn(jt);
      const pos = V3.lerp(Q.P, L, q); pos[1] += Math.sin(jt * Math.PI) * .05;
      M = M4.chain(M4.T(pos), M4.RY(lerp(y0, y0 + .25, q)), M4.RX(lerp(p0, -Math.PI / 2 + .6, q)));
    }
    h = hp3d(M, Object.assign({ h: o.h || HP3H, key: o.key || P.key, col: o.col || APP.caseB, t: o.t, jam: '19.30', pct: 76 }, o.hpo || {}));
  }
  const pick = (v, d) => typeof v === 'function' ? v(h) : (v || d);
  const hold = h && jt < 1 ? { R: { to: h.pt(-172, 150, -50), poleL: [.5, -1, -.3], max: 1.35 }, L: { to: h.pt(-40, 270, -50), poleL: [.7, -1, .1], max: 1.35 } } : { L: [.3, -.12], R: [.3, -.12] };
  let arms = { L: pick(o.armL, hold.L), R: pick(o.armR, hold.R) };
  if (ku > 0) arms = { L: { mix: [arms.L, KUPING_ARM, ku] }, R: { mix: [arms.R, KUPING_ARM, ku] } };
  const B = stick3d(Object.assign({}, P, { x: Q.X, z: Q.Z, sit: KM3.seat, yaw: Q.yaw, armLen: 1.6, t: o.t, face: o.face, lean: o.lean || 0, arms,
    headYaw: o.headYaw == null ? .05 * (1 - ku) : o.headYaw, headPitch: o.headPitch == null ? .1 * (1 - ku) : o.headPitch }));
  return { h, B, Q };
}
// tokoh berdiri, opsional memegang HP di tangan kanan. o: { P, x, z, yaw, t, face, hp (opsi hp3d), kuping, walk, armL, headYaw, lean }
function berdiri(o) {
  const x = o.x, z = o.z, yaw = o.yaw || 0; let h = null;
  if (o.hp) { const Pb = locW(x, z, yaw, .26, .92, .3); h = hp3d(hpHadap(Pb, AIMK, { pk: .5, yaw: -.25 }), Object.assign({ h: .32, key: 'b-' + o.P.key, col: APP.caseR, t: o.t }, o.hp)); }
  let arms = { L: o.armL || [.3, -.12], R: h ? { to: h.pt(0, 255, -10), poleL: [.4, -1, -.3], max: 1.9 } : (o.armR || [.3, -.12]) };
  const ku = clamp(o.kuping || 0); if (ku > 0) arms = { L: { mix: [arms.L, KUPING_ARM, ku] }, R: { mix: [arms.R, KUPING_ARM, ku] } };
  return { B: stick3d(Object.assign({}, o.P, { x, z, yaw, t: o.t, face: o.face, headYaw: o.headYaw || 0, walk: o.walk, lean: o.lean || 0, arms })), h };
}
// tokoh masuk berjalan dari kanan (x0) ke titik (tx, tz) lalu berbalik ke yaw akhir
const masuk = (t, t0, t1, x0, tx, yawEnd) => { const q = easeOut(inv(t0, t1, t)), x = lerp(x0, tx, q), w = 1 - inv(t1 - .15, t1, t); return { x, walk: { dist: x0 - x, w }, yaw: lerp(-Math.PI / 2, yawEnd, easeInOut(inv(t1 - .3, t1 + .2, t))) }; };
// ----- efek 2D di atas adegan 3D -----
function gelHP(ctx, h, k, t, jenis, o = {}) { if (!h || k <= 0) return; const p = G3.project(h.pt(0, o.ly || 0, 20)); scr(ctx, c => gelSuara(c, p[0], p[1], o.ang == null ? -Math.PI / 2 : o.ang, k, t, Object.assign({ jenis, spread: 1.1, len: 300, n: 4 }, o))); }
const kepalaScr = head => { const a = G3.project(head), b = G3.project(V3.add(head, [0, .285, 0])); return [a[0], a[1], Math.abs(a[1] - b[1])]; };
function gema(ctx, head, k, t, col = '#5f8dff') {
  if (k <= 0) return; const [x, y, r] = kepalaScr(head);
  scr(ctx, c => { for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1; c.beginPath(); c.arc(x, y, r * (1.08 + q * .9), 0, TAU); c.lineWidth = 20 * (1 - q) + 2; c.strokeStyle = col; c.globalAlpha = clamp(k) * (1 - q) * .9; c.stroke(); } });
}
// gelombang dari mulut tokoh (titik 3D di depan wajah)
function gelMulut(ctx, B, yaw, k, t, jenis, o = {}) { if (k <= 0) return; const m = G3.project(V3.add(B.head, [Math.sin(yaw) * .3, -.07, Math.cos(yaw) * .3])); scr(ctx, c => gelSuara(c, m[0], m[1], o.ang == null ? 0 : o.ang, k, t, Object.assign({ jenis, spread: .7, len: 240, n: 3 }, o))); }
// panel gelombang (pita) di layar. jenis: cempreng | berat | aneh | udara
function pita(ctx, x, y, w, h, jenis, label, k, t, o = {}) {
  if (k <= 0) return;
  scr(ctx, c => {
    c.translate(x, y); const s = backOut(clamp(k)) * (1 + .08 * (o.pop || 0)); c.scale(s, s);
    rrect(c, -w / 2, -h / 2, w, h, 26); fillStroke(c, '#20264a', 8);
    c.save(); rrect(c, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 18); c.clip(); c.beginPath();
    for (let i = 0; i <= 140; i++) {
      const u = i / 140, X = -w / 2 + 20 + u * (w - 40); let Y;
      if (jenis === 'cempreng') { const ph = (u * 16 + t * 3) % 1; Y = (Math.abs(ph * 2 - 1) * 2 - 1) * h * .26 * (.65 + .35 * Math.sin(u * 9 + t * 5)); }
      else if (jenis === 'berat') Y = Math.sin(u * TAU * 2.2 - t * 4) * h * .3;
      else if (jenis === 'aneh') Y = Math.sin(u * TAU * 3 - t * 5) * h * .22 + Math.sin(u * TAU * 13 + t * 7) * h * .1;
      else Y = Math.sin(u * TAU * 5 - t * 6) * h * .2;
      i ? c.lineTo(X, Y) : c.moveTo(X, Y);
    }
    c.lineWidth = jenis === 'berat' ? 16 : 9; c.lineJoin = 'round'; c.lineCap = 'round';
    c.strokeStyle = o.col || (jenis === 'cempreng' ? '#ffd23a' : jenis === 'berat' ? '#6f9bff' : jenis === 'aneh' ? '#d68cff' : '#ffffff'); c.stroke(); c.restore();
    if (label) text(c, label, 0, -h / 2 - 34, o.ls || 46, '#fff', INK, 10);
    if (o.silang) { c.globalAlpha = clamp(o.silang); line(c, -w * .32, -h * .4, w * .32, h * .4, 18, '#ff4a3a'); line(c, -w * .32, h * .4, w * .32, -h * .4, 18, '#ff4a3a'); }
  });
}
// HP 2D sederhana untuk diagram (badan 300 x 600, layar = isi)
function hp2d(c, x, y, s, col, isi) { c.save(); c.translate(x, y); c.scale(s, s); rrect(c, -150, -300, 300, 600, 46); fillStroke(c, col, 12); c.save(); rrect(c, -LW, -LH, LW * 2, LH * 2, 32); c.clip(); isi(c); c.restore(); rrect(c, -LW, -LH, LW * 2, LH * 2, 32); fillStroke(c, null, 7); c.restore(); }

// ===== 0 HOOK: Budi dengerin voice note-nya sendiri, terus langsung nutup kuping. =====
const H0 = { de: wt(0, 'dengerin'), vo: wt(0, 'voice'), se: wt(0, 'sendiri'), te: wt(0, 'terus'), nu: wt(0, 'nutup'), ku: wt(0, 'kuping') };
// isi layar hook: merekam (lt < -.55), lalu pesan suara muncul dan diputar mulai lt = 0
const vnLayar = lt => cc => { if (lt < -.55) isiVN(cc, { rekam: true, rekamT: (lt + 4.2) * 1.5, t: lt }); else isiVN(cc, { main: lt >= 0, p: clamp(lt / 6.5), dur: '0:07', t: lt }); };
function hookScene(ctx, lt, t) {
  const te = lt + 40, ku = easeInOut(inv(H0.nu - .35, H0.nu + .05, lt)), jt = inv(H0.nu - .3, H0.nu + .08, lt);
  const fB = bicara(EM(lt, [[-9, 'sombong', { look: [.9, .1] }], [-.55, 'netral', { look: [.9, .15] }], [H0.vo, 'cemas', { look: [.9, .1] }], [H0.se + .05, 'kaget'], [H0.nu - .2, 'meringis']], 1), t, ls(13), ENDT - .7);
  const cam = kam(lt, [[-4.2, camK(.3)], [-.6, camK(.42), ease], [0, camK(.45)], [H0.se, camK(.62), ease], [H0.nu, camK(.55), ease], [ls(1), camK(.52), ease]]);
  let S;
  draw3d(ctx, cam, () => { kamar3d(te, { who: 'B' }); S = duduk({ t: te, face: fB, kuping: ku, jatuh: jt, hpo: { isi: vnLayar(lt) } }); });
  if (lt >= 0) gelHP(ctx, S.h, 1, te, 'cempreng', { spread: Math.PI, len: 250, n: 4 });
  else if (lt < -.55) gelMulut(ctx, S.B, S.Q.yaw + .05, fB.talk > .15 ? 1 : .4, te, 'udara', { ang: Math.PI * .35, len: 160, spread: .5 });
  tag(ctx, 'VOICE NOTE SENDIRI', win(lt, H0.vo - .1, H0.te + .1), '#7cf0a0', 540, 300, 92);
  tag(ctx, 'LANGSUNG TUTUP KUPING', win(lt, H0.nu - .15, ls(1) + .2), '#ffd23a', 540, 300, 80, .04);
}
SH(0, ls(1), { tr: 'whip' }, (ctx, lt, t) => hookScene(ctx, lt, t));

// ===== 1 Budi ngomel: "Ini pasti mikrofon HP-nya rusak. Suaraku nggak secempreng ini." =====
const T1 = { ng: wt(1, 'ngomel'), in: wt(1, 'ini'), mi: wt(1, 'mikrofon'), ru: wt(1, 'rusak'), su: wt(1, 'suaraku'), se: wt(1, 'secempreng') };
SH(ls(1), ls(2), { tr: 'whip' }, (ctx, lt, t) => {
  const te = t, up = easeInOut(inv(ls(1), T1.in, t)) * (1 - easeInOut(inv(T1.su - .2, T1.su + .2, t)));
  const fB = bicara(EM(t, [[ls(1), 'curiga', { look: [.9, .3] }], [T1.mi, 'curiga', { look: [.9, .5] }], [T1.su, 'sombong'], [T1.se + .1, 'ngeden']], 2), t, T1.in, ls(2));
  const cam = kam(t, [[ls(1), camK(.5)], [T1.mi, camK(.72, .12), ease], [T1.su, camK(.5), ease], [ls(2), camK(.46), ease]]);
  const dada = easeOut(inv(T1.su, T1.su + .3, t));
  let S;
  draw3d(ctx, cam, () => {
    kamar3d(te, { who: 'B' });
    S = duduk({ t: te, face: fB, off: [.46, .93 + .12 * up, .2 + .05 * up], hpo: { isi: cc => isiVN(cc, { p: 1, dur: '0:07', t: te }) },
      armL: dada > 0 ? h => ({ mix: [{ to: h.pt(-40, 270, -50), poleL: [.7, -1, .1], max: 1.35 }, { to: locW(KM3.sitX, KM3.sitZ, .55, .03, .8, .2), poleL: [.6, -1, .3], max: 1.6 }, dada] }) : null });
  });
  // lingkaran di lubang mikrofon (bawah HP)
  const km = win(t, T1.mi - .1, T1.su - .05);
  if (km > 0) { const p = G3.project(S.h.pt(0, 284, 18)); scr(ctx, c => { c.globalAlpha = km; c.beginPath(); c.arc(p[0], p[1], 46 + 6 * Math.sin(t * 9), 0, TAU); c.lineWidth = 10; c.strokeStyle = '#ff4a3a'; c.stroke(); text(c, 'MIC?', p[0] + 110, p[1] + 10, 64, '#ff4a3a', INK, 10); }); }
  tag(ctx, 'MIC RUSAK?', win(t, T1.mi - .1, T1.su), '#ff8a5e', 540, 300, 104);
  pita(ctx, 300, 330, 390, 140, 'berat', 'DI KEPALA BUDI', win(t, T1.su, ls(2) + .2), te, { ls: 40 });
  pita(ctx, 780, 330, 390, 140, 'cempreng', 'DI HP', win(t, T1.su + .25, ls(2) + .2), te, { ls: 40, pop: Math.abs(Math.sin((t - T1.se) * 6)) * win(t, T1.se, T1.se + .6) });
});

// ===== 2 Padahal kata Rani: "Lho, itu kan suaramu. Persis." =====
const T2 = { ka: wt(2, 'kata'), lh: wt(2, 'lho'), it: wt(2, 'itu'), su: wt(2, 'suaramu'), pe: wt(2, 'persis') };
SH(ls(2), ls(3), { tr: 'whip' }, (ctx, lt, t) => {
  const m = masuk(t, ls(2) - .2, T2.ka + .25, 1.7, RANI_B[0], -.55);
  const fR = bicara(EM(t, [[ls(2), 'netral', { look: [-.8, 0] }], [T2.lh, 'datar', { look: [-.8, .1] }], [T2.pe - .05, 'netral']], 3), t, T2.lh, ls(3));
  const fB = EM(t, [[ls(2), 'cemas', { look: [.9, -.2] }], [T2.su, 'kaget', { look: [.9, -.2] }], [T2.pe + .5, 'sadar', { look: [.9, -.3] }]], 4);
  const cam = kam(t, [[ls(2), camW(0)], [T2.lh, camW(.25), ease], [ls(3), camW(.32), ease]]);
  let S, R;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B' });
    S = duduk({ t, face: fB, yaw: .85, headYaw: .1, hpo: { isi: cc => isiVN(cc, { main: t > T2.ka, p: clamp((t - T2.ka) / 6.5), t }) } });
    R = berdiri({ P: RANI3, x: m.x, z: RANI_B[1], yaw: m.yaw, t, face: fR, walk: m.walk, headYaw: -.1 });
  });
  if (t > T2.ka) gelHP(ctx, S.h, easeOut(inv(T2.ka, T2.ka + .3, t)), t, 'cempreng', { spread: 1.2, len: 260, ang: -.3 });
  tag(ctx, 'PERSIS.', win(t, T2.pe - .05, ls(3) + .2), '#7cf0a0', 540, 300, 130);
});

// ===== 3 Budi naik level. Rekam ulang pakai HP Rani. Tetap cempreng. =====
const T3 = { na: wt(3, 'naik'), re: wt(3, 'rekam'), hp: wt(3, 'hp'), ra: wt(3, 'rani'), te: wt(3, 'tetap'), ce: wt(3, 'cempreng') };
SH(ls(3), ls(4), { tr: 'whip' }, (ctx, lt, t) => {
  const rek = t >= T3.re - .1 && t < T3.te, main = t >= T3.te;
  const fB = bicara(EM(t, [[ls(3), 'licik', { look: [.9, .2] }], [T3.re - .1, 'sombong', { look: [.9, .2] }], [T3.te, 'sadar', { look: [.9, .1] }]], 5), t, T3.re + .4, T3.te - .1);
  const cam = kam(t, [[ls(3), camK(.42)], [T3.re, camK(.58), ease], [T3.te, camK(.7, .06), ease], [ls(4), camK(.74, .06), ease]]);
  let S;
  draw3d(ctx, cam, () => { kamar3d(t, { who: 'B' }); S = duduk({ t, face: fB, col: APP.caseR, key: 'hpRani', hpo: { isi: cc => rek ? isiVN(cc, { rekam: true, rekamT: (t - T3.re) * 2, t }) : isiVN(cc, { main, p: main ? clamp((t - T3.te) / 4) : 0, dur: '0:04', t, nama: 'Rani' }) } }); });
  if (rek) gelMulut(ctx, S.B, S.Q.yaw + .05, fB.talk > .15 ? 1 : .4, t, 'udara', { ang: Math.PI * .35, len: 160, spread: .5 });
  if (main) gelHP(ctx, S.h, easeOut(inv(T3.te, T3.te + .25, t)), t, 'cempreng', { spread: Math.PI, len: 260 });
  tag(ctx, 'NAIK LEVEL', win(t, ls(3), T3.re), '#ffd23a', 540, 300, 104);
  tag(ctx, 'HP RANI', win(t, T3.hp - .1, T3.te), APP.caseR, 540, 300, 120);
  tag(ctx, 'TETAP CEMPRENG', win(t, T3.te, ls(4) + .2), '#ffd23a', 540, 300, 100, .04);
});

// ===== 4 Pakai HP Ibu, sambil suaranya dibikin berat. Malah tambah aneh. =====
const T4 = { hp: wt(4, 'hp'), ib: wt(4, 'ibu'), sa: wt(4, 'sambil'), be: wt(4, 'berat'), ma: wt(4, 'malah'), an: wt(4, 'aneh') };
SH(ls(4), ls(5), { tr: 'whip' }, (ctx, lt, t) => {
  const rek = t < T4.ma, main = t >= T4.ma, deep = easeInOut(inv(T4.sa - .2, T4.sa + .2, t)) * (1 - inv(T4.ma - .1, T4.ma + .1, t));
  const fB = bicara(EM(t, [[ls(4), 'licik', { look: [.9, .2] }], [T4.sa, 'ngeden', { look: [.9, .3] }], [T4.ma, 'sadar', { look: [.9, .1] }]], 6), t, T4.sa, T4.ma - .05);
  const lucu = inv(T4.an - .1, T4.an + .1, t);
  const fR = EM(t, [[ls(4), 'netral', { look: [-.8, .1] }], [T4.be - .2, 'curiga', { look: [-.8, .2] }], [T4.an - .1, 'bangga']], 7);
  const cam = kam(t, [[ls(4), camW(.2)], [T4.sa, camW(.42, -.12), ease], [T4.ma, camW(.36), ease], [ls(5), camW(.4), ease]]);
  let S, R;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B' });
    S = duduk({ t, face: fB, col: HP_IBU, key: 'hpIbu', headPitch: .1 + .22 * deep, hpo: { isi: cc => rek ? isiVN(cc, { rekam: t > T4.sa - .2, rekamT: (t - T4.sa) * 2, t, nama: 'Ibu' }) : isiVN(cc, { main, p: clamp((t - T4.ma) / 4), dur: '0:05', t, nama: 'Ibu' }) } });
    R = berdiri({ P: RANI3, x: RANI_B[0], z: RANI_B[1], yaw: -.55, t, face: fR, lean: lucu * Math.sin(t * 16) * .05, headYaw: -.1, armL: lucu > 0 ? [.9 * lucu + .3, -1.6 * lucu] : null, armR: lucu > 0 ? [.9 * lucu + .3, -1.6 * lucu] : null });
  });
  if (rek && t > T4.sa - .1) gelMulut(ctx, S.B, S.Q.yaw + .05, fB.talk > .15 ? 1 : .5, t, 'berat', { ang: Math.PI * .4, len: 170, spread: .55, col: '#6f9bff' });
  if (main) gelHP(ctx, S.h, easeOut(inv(T4.ma, T4.ma + .25, t)), t, 'cempreng', { spread: Math.PI, len: 260, col: '#d68cff', w: 12 });
  if (lucu > 0) { const p = kepalaScr(R.B.head); sfxS(ctx, 'WKWK', cx(p[0] + 30), p[1] - p[2] - 70, 74, lucu, '#fff', .1); }
  tag(ctx, 'HP IBU', win(t, T4.hp - .1, T4.sa + .1), HP_IBU, 540, 300, 120);
  tag(ctx, 'SUARA DIBERATIN', win(t, T4.be - .2, T4.ma), '#6f9bff', 540, 300, 92);
  tag(ctx, 'TAMBAH ANEH', win(t, wt(4, 'tambah') - .1, ls(5) + .2), '#d68cff', 540, 300, 108, .04);
});

// ===== 5 Terus Rani iseng rekam suaranya sendiri. Begitu diputar, dia ikut nutup kuping. =====
const T5 = { is: wt(5, 'iseng'), re: wt(5, 'rekam'), be: wt(5, 'begitu'), di: wt(5, 'diputar'), ik: wt(5, 'ikut'), nu: wt(5, 'nutup') };
SH(ls(5), ls(6), { tr: 'whip' }, (ctx, lt, t) => {
  const rek = t >= T5.re - .1 && t < T5.di, main = t >= T5.di, ku = easeInOut(inv(T5.nu - .3, T5.nu + .05, t)), jt = inv(T5.nu - .25, T5.nu + .1, t);
  const fR = bicara(EM(t, [[ls(5), 'licik', { look: [.9, .2] }], [T5.re, 'sombong', { look: [.9, .2] }], [T5.di + .05, 'kaget'], [T5.nu - .2, 'meringis']], 8), t, T5.re + .3, T5.be);
  const fB = EM(t, [[ls(5), 'netral', { look: [.8, 0] }], [T5.di + .3, 'licik', { look: [.8, 0] }]], 9);
  const cam = kam(t, [[ls(5), camK(.45, .62)], [T5.re, camK(.6, .66), ease], [T5.di, camK(.66, .66), ease], [T5.nu, camK(.52, .5), ease], [ls(6), camK(.46, .45), ease]]);
  let R;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', sit: RANI_S });
    duduk({ t, face: fB, hp: false, x: BUDI2[0], z: BUDI2[1], yaw: .75, headYaw: .25 });
    R = duduk({ P: RANI3, x: RANI_S[0], z: RANI_S[1], t, face: fR, col: APP.caseR, key: 'hpR2', kuping: ku, jatuh: jt, h: .48,
      hpo: { isi: cc => rek ? isiVN(cc, { rekam: true, rekamT: (t - T5.re) * 2, t, nama: 'Rani' }) : isiVN(cc, { main, p: clamp((t - T5.di) / 4), dur: '0:04', t, nama: 'Rani' }) } });
  });
  if (rek) gelMulut(ctx, R.B, R.Q.yaw + .05, fR.talk > .15 ? 1 : .4, t, 'udara', { ang: Math.PI * .35, len: 160, spread: .5 });
  if (main) gelHP(ctx, R.h, easeOut(inv(T5.di, T5.di + .25, t)), t, 'cempreng', { spread: Math.PI, len: 250 });
  tag(ctx, 'RANI REKAM SENDIRI', win(t, T5.is - .1, T5.di), APP.caseR, 540, 300, 88);
  tag(ctx, 'IKUT TUTUP KUPING', win(t, T5.ik - .1, ls(6) + .2), '#ffd23a', 540, 300, 90, .04);
});

// ===== 6 Padahal buat Budi, rekaman itu persis suara Rani. =====
const T6 = { bu: wt(6, 'budi'), re: wt(6, 'rekaman'), pe: wt(6, 'persis'), ra: wt(6, 'rani') };
SH(ls(6), ls(7), { tr: 'whip' }, (ctx, lt, t) => {
  const nod = Math.sin(inv(T6.pe, T6.pe + 1.2, t) * Math.PI * 4) * .12 * win(t, T6.pe, T6.pe + 1.3);
  const fR = EM(t, [[ls(6), 'meringis'], [T6.pe + .2, 'kaget', { look: [-.8, 0] }]], 10);
  const fB = EM(t, [[ls(6), 'datar', { look: [.8, .3] }], [T6.pe, 'netral', { look: [.8, .1] }]], 11);
  const cam = kam(t, [[ls(6), camK(.25, -.15)], [T6.pe, camK(.36, -.15), ease], [ls(7), camK(.4, -.15), ease]]);
  let R, B;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', sit: RANI_S });
    R = duduk({ P: RANI3, x: RANI_S[0], z: RANI_S[1], t, face: fR, col: APP.caseR, key: 'hpR2', kuping: 1, jatuh: 1, h: .48, hpo: { isi: cc => isiVN(cc, { main: true, p: clamp((t - ls(6) + 2.6) / 4), dur: '0:04', t, nama: 'Rani' }) } });
    B = duduk({ t, face: fB, hp: false, x: BUDI2[0], z: BUDI2[1], yaw: .75, headYaw: .2, headPitch: .05 + nod });
  });
  gelHP(ctx, R.h, .8, t, 'cempreng', { spread: Math.PI, len: 220 });
  const ang = easeInOut(inv(T6.pe - .1, T6.pe + .4, t)); if (ang > 0) { const p = kepalaScr(B.B.head); sfxS(ctx, 'PERSIS!', clamp(p[0], 260, 820), p[1] - p[2] - 80, 70, ang, '#7cf0a0', -.08); }
  tag(ctx, 'BUAT BUDI:', win(t, T6.bu - .1, T6.pe), '#fff', 540, 300, 100);
  tag(ctx, 'PERSIS SUARA RANI', win(t, T6.pe - .05, ls(7) + .2), '#7cf0a0', 540, 300, 88, .04);
});

// ===== 7 Ibu cuma bilang: "Tutup kupingmu, terus ngomong." =====
const T7 = { ib: wt(7, 'ibu'), bi: wt(7, 'bilang'), tu: wt(7, 'tutup'), ku: wt(7, 'kupingmu'), te: wt(7, 'terus'), ng: wt(7, 'ngomong') };
SH(ls(7), ls(8), { tr: 'whip' }, (ctx, lt, t) => {
  const m = masuk(t, ls(7) - .3, T7.bi, 1.8, IBU_B[0], -.5), ku = easeInOut(inv(T7.tu - .1, T7.tu + .3, t));
  const fI = bicara(EM(t, [[ls(7), 'netral', { look: [-.8, .1] }], [T7.tu, 'lega'], [T7.ng, 'netral']], 12), t, T7.tu, ls(8));
  const fB = EM(t, [[ls(7), 'curiga', { look: [.8, -.2] }], [T7.ng, 'sadar', { look: [.8, -.2] }]], 13);
  const fR = EM(t, [[ls(7), 'meringis'], [T7.tu + .1, 'curiga', { look: [.8, -.2] }]], 14);
  const cam = kam(t, [[ls(7), camW(-.1, .12)], [T7.tu, camW(.1, .18), ease], [ls(8), camW(.16, .2), ease]]);
  let I;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', sit: RANI_S });
    duduk({ t, face: fB, hp: false, x: BUDI2[0], z: BUDI2[1], yaw: .75, headYaw: .3 });
    duduk({ P: RANI3, x: RANI_S[0], z: RANI_S[1], t, face: fR, col: APP.caseR, key: 'hpR2', jatuh: 1, h: .48, kuping: 1 - inv(T7.tu, T7.tu + .4, t), headYaw: .3, hpo: { isi: cc => isiVN(cc, { p: 1, dur: '0:04', t, nama: 'Rani' }) } });
    I = berdiri({ P: IBU3, x: m.x, z: IBU_B[1], yaw: m.yaw, t, face: fI, walk: m.walk, kuping: ku });
  });
  if (t > T7.ng - .1) gelMulut(ctx, I.B, -.5, 1, t, 'berat', { ang: Math.PI * .7, len: 160, spread: .5 });
  tag(ctx, 'TUTUP KUPING', win(t, T7.tu - .1, T7.te), '#ffd23a', 540, 300, 110);
  tag(ctx, 'TERUS NGOMONG', win(t, T7.te - .05, ls(8) + .2), '#fff', 540, 300, 104, .04);
});

// ===== 8 Budi nyoba. Suaranya langsung kedengaran berat dan bergema. =====
const T8 = { ny: wt(8, 'nyoba'), su: wt(8, 'suaranya'), ke: wt(8, 'kedengaran'), be: wt(8, 'berat'), bg: wt(8, 'bergema') };
SH(ls(8), ls(9), { tr: 'whip' }, (ctx, lt, t) => {
  const ku = easeInOut(inv(ls(8), T8.ny + .2, t));
  const fB = bicara(EM(t, [[ls(8), 'ngeden', { look: [.6, 0] }], [T8.su, 'kaget'], [T8.be, 'takjub']], 15), t, T8.su, ls(9));
  const fR = EM(t, [[ls(8), 'curiga', { look: [-.8, 0] }], [T8.bg, 'kaget', { look: [-.8, 0] }]], 16);
  const cam = kam(t, [[ls(8), camK(.45, -.85)], [T8.su, camK(.7, -.9), ease], [ls(9), camK(.78, -.92), ease]]);
  let B;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', sit: RANI_S });
    B = duduk({ t, face: fB, hp: false, x: BUDI2[0], z: BUDI2[1], kuping: ku, yaw: .5 });
    duduk({ P: RANI3, x: RANI_S[0], z: RANI_S[1], t, face: fR, col: APP.caseR, key: 'hpR2', jatuh: 1, h: .48, headYaw: -.5, hpo: { isi: cc => isiVN(cc, { p: 1, dur: '0:04', t, nama: 'Rani' }) } });
  });
  const g = easeOut(inv(T8.su, T8.su + .4, t)); gema(ctx, B.B.head, g, t);
  if (g > 0) { const p = kepalaScr(B.B.head); sfxS(ctx, 'HALOOO', clamp(p[0] - 30, 300, 780), Math.max(470, p[1] - p[2] * 1.75), 88, g, '#6f9bff', -.06); }
  tag(ctx, 'BERAT + BERGEMA', win(t, T8.be - .1, ls(9) + .2), '#6f9bff', 540, 300, 96);
});

// ===== 9-11a Penjelasan: diagram kepala (2D) =====
const T9 = { ja: wt(9, 'jadi'), wa: wt(9, 'waktu'), du: wt(9, 'dua'), ud: wt(9, 'udara'), ge: wt(9, 'getaran'), te: wt(9, 'tulang') };
const T10 = { ya: wt(10, 'yang'), tu: wt(10, 'tulang'), be: wt(10, 'berat'), cu: wt(10, 'cuma'), de: wt(10, 'dengar') };
const T11 = { re: wt(11, 'rekaman'), na: wt(11, 'nangkep'), ud: wt(11, 'udara'), it: wt(11, 'itu'), or: wt(11, 'orang') };
const KX = 470, KY = 800, KS = .9;   // kepala diagram
SH(ls(9), T11.it, { tr: 'whip' }, (ctx, lt, t) => {
  const zoom = easeInOut(inv(T10.ya - .2, T10.ya + .4, t)) * (1 - easeInOut(inv(T11.re - .2, T11.re + .3, t)));
  const cam = CKS(t, [[ls(9), { x: 540, y: 960, z: 1.0 }], [T9.du, { x: 540, y: 940, z: 1.03 }, ease], [T10.ya, { x: 420, y: 860, z: 1.18 }, ease], [T11.re, { x: 560, y: 940, z: 1.0 }, ease], [T11.it, { x: 560, y: 940, z: 1.0 }]], 2);
  applyCam(ctx, cam, 1); bgSinar(ctx, '#34418c', '#121838', t);
  const pop = backOut(inv(ls(9), ls(9) + .35, t));
  const ud = easeOut(inv(T9.ud - .1, T9.ud + .5, t)) * (1 - .65 * inv(T10.ya, T10.ya + .3, t) * (1 - inv(T11.re, T11.re + .3, t)));
  const tl = easeOut(inv(T9.ge - .1, T9.ge + .6, t)) * (1 - .8 * inv(T11.re, T11.re + .4, t));
  ctx.save(); ctx.translate(KX, KY); ctx.scale(pop, pop); ctx.translate(-KX, -KY);
  drawKepalaP(ctx, KX, KY, KS, { t, bicara: true, udara: ud, tulang: tl, udaraIn: ud });
  ctx.restore();
  // label jalan
  const lu = win(t, T9.ud - .05, T11.it + 1), lt2 = win(t, T9.ge - .05, T11.it + 1);
  if (lu > 0) { ctx.save(); ctx.globalAlpha = lu * (t > T10.ya && t < T11.re ? .45 : 1); text(ctx, 'UDARA', KX - 250, KY + 330, 56, '#7fd0ff', INK, 12); ctx.restore(); }
  if (lt2 > 0) { ctx.save(); ctx.globalAlpha = lt2 * (t > T11.re ? .35 : 1); text(ctx, 'TULANG', KX + 60, KY + 228, 52, '#ffb35e', INK, 12); ctx.restore(); }
  // tulang -> lebih berat, cuma kamu
  pita(ctx, 540, 300, 460, 140, 'berat', 'LEBIH BERAT', win(t, T10.be - .1, T10.cu), t, { ls: 44 });
  tag(ctx, 'CUMA KAMU YANG DENGAR', win(t, T10.cu - .05, T11.re), '#ffb35e', 540, 300, 80);
  // rekaman: HP di depan mulut menangkap jalan udara saja
  const hk = backOut(inv(T11.re - .1, T11.re + .35, t));
  if (hk > 0) {
    hp2d(ctx, 880, 870, .6 * hk, APP.caseB, cc => isiVN(cc, { rekam: true, rekamT: (t - T11.re) * 2, t }));
    const x = win(t, T11.ud - .1, T11.it + 1); if (x > 0) { ctx.save(); ctx.globalAlpha = x; line(ctx, 330, 540, 430, 640, 16, '#ff4a3a'); line(ctx, 430, 540, 330, 640, 16, '#ff4a3a'); ctx.restore(); }
  }
  tag(ctx, 'DUA JALAN', win(t, T9.du - .1, T9.ud), '#fff', 540, 300, 120);
  tag(ctx, '1. UDARA', win(t, T9.ud - .1, T9.ge), '#7fd0ff', 540, 300, 112);
  tag(ctx, '2. GETARAN TULANG', win(t, T9.ge - .1, T10.be - .1), '#ffb35e', 540, 300, 88);
  tag(ctx, 'REKAMAN = UDARA AJA', win(t, T11.na - .1, T11.it + .2), '#7fd0ff', 540, 300, 86);
});

// ===== 11b Itu suara yang tiap hari didengar orang lain. =====
SH(T11.it, ls(12), { tr: 'whip' }, (ctx, lt, t) => {
  const fB = bicara(EM(t, [[T11.it - 1, 'sadar', { look: [.8, -.1] }], [T11.or + .2, 'netral', { look: [.8, -.2] }]], 17), t, T11.it, ls(12));
  const fR = EM(t, [[T11.it - 1, 'netral', { look: [-.8, 0] }]], 18), fI = EM(t, [[T11.it - 1, 'lega', { look: [-.8, .1] }]], 19);
  const cam = kam(t, [[T11.it, camW(-.12, .24)], [ls(12), camW(-.02, .24), ease]]);
  let B;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', sit: RANI_S });
    B = duduk({ t, face: fB, hp: false, x: BUDI2[0], z: BUDI2[1], yaw: .75, headYaw: .3 });
    duduk({ P: RANI3, x: RANI_S[0], z: RANI_S[1], t, face: fR, hp: false, headYaw: -.6 });
    berdiri({ P: IBU3, x: IBU_B[0], z: IBU_B[1], yaw: -.6, t, face: fI });
  });
  tag(ctx, 'YANG DIDENGAR', win(t, T11.it, ls(12) + .2), '#ffd23a', 540, 270, 96);
  tag(ctx, 'ORANG LAIN', win(t, T11.it + .15, ls(12) + .2), '#ffd23a', 540, 380, 96, .03);
  pita(ctx, 300, 560, 380, 130, 'cempreng', 'REKAMAN', win(t, T11.or - .2, ls(12) + .2), t, { ls: 38 });
  pita(ctx, 780, 560, 380, 130, 'cempreng', 'KUPING ORANG', win(t, T11.or, ls(12) + .2), t, { ls: 38 });
});

// ===== 12 Kayak ngunyah kerupuk: di kepalamu kresnya kencang, orang sebelah cuma dengar pelan. =====
const T12 = { ng: wt(12, 'ngunyah'), ke: wt(12, 'kerupuk'), kp: wt(12, 'kepalamu'), kr: wt(12, 'kresnya'), or: wt(12, 'orang'), pe: wt(12, 'pelan') };
SH(ls(12), ls(13), { tr: 'whip' }, (ctx, lt, t) => {
  const ch = t > T12.ng ? 1 : 0, gig = inv(T12.ng, ls(13), t);
  const fB = kunyah(EM(t, [[ls(12), 'bangga', { look: [.6, 0] }], [T12.kp, 'kaget'], [T12.or, 'lega']], 20), t, ch);
  const fR = EM(t, [[ls(12), 'netral', { look: [-.8, 0] }], [T12.or + .1, 'datar', { look: [-.8, 0] }]], 21);
  const cam = kam(t, [[ls(12), camK(.4, -.12)], [T12.kp, camK(.58, -.22), ease], [T12.or, camK(.42, -.05), ease], [ls(13), camK(.38, -.05), ease]]);
  let B, R;
  draw3d(ctx, cam, () => {
    kamar3d(t, { who: 'B', sit: RANI_S });
    const yaw = .55, kp = locW(BUDI2[0], BUDI2[1], yaw, .08, 1.06 + Math.abs(Math.sin(t * 9)) * .01 * ch, .36);
    B = duduk({ t, face: fB, hp: false, x: BUDI2[0], z: BUDI2[1], yaw, headYaw: .05, armR: { to: V3.add(kp, [.03, -.06, -.02]), poleL: [.5, -1, -.2], max: 1.7 } });
    kerupuk3d(M4.chain(M4.T(kp), M4.RY(.55), M4.RZ(.3)), { gigit: gig });
    R = duduk({ P: RANI3, x: RANI_S[0], z: RANI_S[1], t, face: fR, hp: false, headYaw: -.55 });
  });
  const big = win(t, T12.kp - .1, T12.or + .3), small = win(t, T12.or, ls(13) + .3);
  gema(ctx, B.B.head, big, t, '#ffb35e');
  if (big > 0) { const p = kepalaScr(B.B.head); sfxS(ctx, 'KRES! KRES!', clamp(p[0], 330, 750), Math.max(480, p[1] - p[2] * 1.8), 100 + 8 * Math.abs(Math.sin(t * 9)), big, '#ffb35e', -.06); }
  if (small > 0) { const p = kepalaScr(R.B.head); sfxS(ctx, 'kres', clamp(p[0] + p[2] * 1.3, 200, 900), p[1] - p[2] * .2, 54, small, '#c9d3e6', .1); }
  tag(ctx, 'DI KEPALA: KENCANG', win(t, T12.kp - .1, T12.or), '#ffb35e', 540, 300, 84);
  tag(ctx, 'ORANG SEBELAH: PELAN', win(t, T12.or - .05, ls(13) + .2), '#c9d3e6', 540, 300, 80, .04);
});

// ===== 13 LOOP: Besoknya, sebelum kirim voice note lagi, tetap aja, -> hook (waktu negatif = Budi merekam voice note baru) =====
SH(ls(13), ENDT, { tr: 'whip' }, (ctx, lt, t) => {
  hookScene(ctx, Math.min(0, t - ENDT + 1 / 30), t);
  tag(ctx, 'BESOKNYA', win(t, ls(13), ls(13) + 1.5), '#fff', 540, 300, 110);
});

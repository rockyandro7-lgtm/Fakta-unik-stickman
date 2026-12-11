// ---------- Aset episode "Kecoak terbang ngincer orang yang takut?" (11-12-2026) ----------
// Aturan v6: satu fungsi per benda, palet KCP terkunci, tata letak KCL terkunci. Latar = rumahBG (env_jemur) malam, tanpa hujan.
// Kecoak digambar tampak atas (kepala ke arah rot), satu fungsi untuk diam / jalan / terbang / kaget / di wajah.
const KCP = {
  body: '#8a4a22', bodyDk: '#5a2c12', bodyHi: '#b8703a', wing: '#a9612c', wingHi: '#d08a4c', hind: 'rgba(240,225,200,.55)', hindLn: '#8a6a4a',
  pron: '#c07a3e', pronMark: '#5a2c12', leg: '#5a2c12', ant: '#5a2c12',
  shade: '#1d1d24', shadeHi: '#5a5f78', koran: '#f2efe4', koranLn: '#9a968a', koranHead: '#3a3a44',
  handuk: '#4ab3f0', handukDk: '#2a7fbf', ember: '#ff8a3c', emberDk: '#c95a1c', plane: '#ffffff', planeDk: '#cfd6e2',
  radar: '#0f3a2a', radarLn: '#3fdc8a', radarHi: '#b8ffd8', bad: '#ff4a3c',
  micro: '#1a1430', micro2: '#2c2250', hair: '#f6e2b0', hairDk: '#b8945a', wind: '#9fe0ff', spark: '#ffe45a',
};
// Tata letak (terkunci). Tokoh s 600, kaki y 1560 (JL.feet). Kecoak di tembok pada KCL.spot. Lantai mendarat KCL.land.
JL.win[0] = 1180;   // jendela digeser ke kanan supaya tembok tempat kecoak bersih dari gorden (semua shot episode ini)
const KCL = { budi: 380, rani: 790, ibu: 600, spot: [740, 930], land: [620, 1600], headY: 1560 - .765 * 600 };

// ===== KECOAK (satu fungsi). (x,y) pusat badan, panjang ±120 pada s = 1, kepala ke arah atas saat rot = 0.
// o: { rot, t, fly 0..1 (sayap terbuka), walk 0..1, face 'netral'|'kaget'|'pusing', eyes:true, cerci 0..1 (sorot bulu ekor), wind 0..1 (bulu ekor tertiup), shadow }
function drawKecoak(ctx, x, y, s = 1, o = {}) {
  const P = KCP, t = o.t || 0, fly = clamp(o.fly || 0), wk = o.walk || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (o.shadow) { ellipse(ctx, 6, 10, 46, 70); ctx.fillStyle = 'rgba(30,20,20,.18)'; ctx.fill(); }
  // kaki (3 pasang)
  const legs = [[-34, -.9], [-4, -.15], [26, .55]];
  legs.forEach(([ly, a0], i) => { for (const sd of [-1, 1]) {
    const sw = wk ? Math.sin(t * 22 + i * 2.1 + (sd > 0 ? Math.PI : 0)) * .35 * wk : 0, tuck = fly * .9;
    const a = sd * (Math.PI / 2 - a0 * (1 - tuck) - sw) ;
    const k1 = [sd * 20, ly], k2 = [k1[0] + Math.sin(a) * 34 * (1 - tuck * .5), k1[1] - Math.cos(a) * 34 * (1 - tuck * .5)], k3 = [k2[0] + Math.sin(a + sd * .5) * 40 * (1 - tuck * .6), k2[1] - Math.cos(a + sd * .5) * 40 * (1 - tuck * .6) + 14];
    ctx.beginPath(); ctx.moveTo(...k1); ctx.lineTo(...k2); ctx.lineTo(...k3); ctx.lineWidth = 6; ctx.strokeStyle = P.leg; ctx.lineJoin = 'round'; ctx.stroke();
    for (let q = .3; q < 1; q += .3) { const px = lerp(k2[0], k3[0], q), py = lerp(k2[1], k3[1], q); line(ctx, px, py, px + sd * 7, py - 4, 3, P.leg); } } });
  // ekor: cerci
  for (const sd of [-1, 1]) { const ww = (o.wind || 0) * Math.sin(t * 9 + sd) * .25; ctx.save(); ctx.translate(sd * 10, 58); ctx.rotate(sd * .28 + ww);
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(0, 34); ctx.lineTo(5, 0); ctx.closePath(); fillStroke(ctx, P.bodyDk, 3);
    if (o.cerci) { ctx.globalAlpha = o.cerci; for (let k = 0; k < 5; k++) line(ctx, 0, 6 + k * 6, sd * (10 + ww * 20), 4 + k * 6, 2, P.hair); circle(ctx, 0, 18, 16); ctx.lineWidth = 3; ctx.strokeStyle = P.spark; ctx.stroke(); }
    ctx.restore(); }
  // sayap belakang (bening, saat terbang)
  if (fly > 0) { const fl = .75 + .25 * Math.sin(t * 60); for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 8, -20); ctx.rotate(sd * (.5 + 1.0 * fly)); ctx.scale(fl, 1);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 90, 10, sd * 70, 90); ctx.quadraticCurveTo(sd * 20, 110, 0, 60); ctx.closePath(); ctx.fillStyle = P.hind; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = P.hindLn; ctx.stroke();
    for (let k = 1; k < 4; k++) line(ctx, 0, 0, sd * (20 + k * 16), 30 + k * 18, 1.5, P.hindLn); ctx.restore(); } }
  // perut
  ellipse(ctx, 0, 14, 30, 50); fillStroke(ctx, P.body, 5);
  ctx.save(); ellipse(ctx, 0, 14, 30, 50); ctx.clip(); for (let k = 0; k < 5; k++) line(ctx, -30, 0 + k * 14, 30, 0 + k * 14, 3, P.bodyDk); ctx.restore();
  // sayap depan (menutup / membuka)
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 4, -22); ctx.rotate(sd * (.06 + 1.15 * fly) + (fly ? Math.sin(t * 60) * .12 * fly : 0));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 34, 6, sd * 30, 70); ctx.quadraticCurveTo(sd * 22, 92, sd * 2, 88); ctx.closePath(); fillStroke(ctx, P.wing, 4);
    line(ctx, sd * 8, 8, sd * 16, 78, 2.5, P.wingHi); ctx.restore(); }
  // pronotum (perisai) + kepala
  ellipse(ctx, 0, -40, 32, 22); fillStroke(ctx, P.pron, 5); ellipse(ctx, 0, -40, 14, 10); ctx.fillStyle = P.pronMark; ctx.fill();
  ellipse(ctx, 0, -60, 14, 10); fillStroke(ctx, P.bodyDk, 4);
  // antena
  for (const sd of [-1, 1]) { const wv = Math.sin(t * 5 + sd) * .25 + (o.face === 'kaget' ? sd * .3 : 0); ctx.beginPath(); ctx.moveTo(sd * 6, -66);
    ctx.bezierCurveTo(sd * 30, -120, sd * (60 + wv * 40), -150, sd * (90 + wv * 60), -170 + wv * 20); ctx.lineWidth = 4; ctx.strokeStyle = P.ant; ctx.stroke(); }
  // mata kartun (menghadap kamera, tidak ikut rot)
  if (o.eyes !== false) { ctx.save(); ctx.translate(0, -44); ctx.rotate(-(o.rot || 0)); const kg = o.face === 'kaget';
    for (const sd of [-1, 1]) { ellipse(ctx, sd * 13, 0, kg ? 13 : 11, kg ? 15 : 12); fillStroke(ctx, '#fff', 3.5);
      if (o.face === 'pusing') { ctx.beginPath(); for (let a = 0; a < 9; a += .5) ctx.lineTo(sd * 13 + Math.cos(a + t * 8) * a * .9, Math.sin(a + t * 8) * a * .9); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); }
      else { circle(ctx, sd * 13 + (o.look || 0) * 4, 2, kg ? 3.5 : 5); ctx.fillStyle = INK; ctx.fill(); } }
    ctx.restore(); }
  ctx.restore();
}
// Garis gerak terbang di belakang kecoak (arah dari (x0,y0) ke (x,y)).
function jejakTerbang(ctx, x0, y0, x, y, k = 1) {
  if (k <= 0) return; const dx = x - x0, dy = y - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.save(); ctx.globalAlpha = .6 * k; for (let i = -1; i <= 1; i++) { const off = i * 18; line(ctx, x - dx / L * 70 + nx * off, y - dy / L * 70 + ny * off, x - dx / L * (170 + Math.abs(i) * 30) + nx * off, y - dy / L * (170 + Math.abs(i) * 30) + ny * off, 6, '#fff'); } ctx.restore();
}
// Lintasan terbang kecoak: dari a ke b, melayang turun sedikit (meluncur), u 0..1. Hasil [x, y, rot]
function lintas(a, b, u, sag = 60) {
  const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * sag * .3 + u * u * sag;
  const x2 = lerp(a[0], b[0], u + .01), y2 = lerp(a[1], b[1], u + .01) + Math.sin(Math.PI * (u + .01)) * sag * .3 + (u + .01) * (u + .01) * sag;
  return [x, y, Math.atan2(x2 - x, -(y2 - y))];
}

// ===== KACAMATA HITAM: digambar sesudah wajah (lewat drawFace di bawah). o.shades = 0..1 =====
const _drawFaceKC = drawFace;
drawFace = function (ctx, hx, hy, hr, f, o, sil) {
  _drawFaceKC(ctx, hx, hy, hr, f, o, sil);
  if (sil || !o.shades) return; const k = o.shades, turn = f.turn || 0, ey = hy - .01;
  ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(0, (1 - k) * -.25);
  for (const sd of [-1, 1]) { const x = hx + sd * .075 + turn * .06; ctx.beginPath(); ctx.ellipse(x, ey, .062, .046, 0, 0, TAU); ctx.fillStyle = KCP.shade; ctx.fill(); ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x - .02, ey - .015, .018, .01, -.4, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(hx - .015 + turn * .06, ey - .01); ctx.quadraticCurveTo(hx + turn * .06, ey - .03, hx + .015 + turn * .06, ey - .01); ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, hx - .137 + turn * .06, ey - .01, hx - hr * .98, ey - .03, .014); line(ctx, hx + .137 + turn * .06, ey - .01, hx + hr * .98, ey - .03, .014);
  ctx.restore();
};

// ===== KORAN digulung. (x,y) = genggaman, rot = arah batang (0 = ke atas). =====
function drawKoran(ctx, x, y, s = 1, rot = 0) {
  const P = KCP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -24, -260, 48, 290, 18); fillStroke(ctx, P.koran, 6);
  ctx.save(); rrect(ctx, -24, -260, 48, 290, 18); ctx.clip(); for (let k = 0; k < 9; k++) line(ctx, -18, -235 + k * 22, 14 - (k % 3) * 8, -235 + k * 22, 4, P.koranLn);
  ctx.fillStyle = P.koranHead; ctx.fillRect(-24, -200, 48, 18); ctx.restore();
  ellipse(ctx, 0, -260, 24, 9); fillStroke(ctx, '#e4e0d2', 5); ctx.beginPath(); ctx.arc(0, -260, 14, 0, 5); ctx.lineWidth = 3; ctx.strokeStyle = P.koranLn; ctx.stroke();
  ctx.restore();
}
// ===== HANDUK dikibas. (x,y) = genggaman, ang = arah kibasan, t = waktu (melambai). =====
function drawHandukKibas(ctx, x, y, s = 1, ang = 0, t = 0) {
  const P = KCP; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const L = 300, W = 120, n = 10, top = [], bot = [];
  for (let i = 0; i <= n; i++) { const u = i / n, w = Math.sin(t * 14 - u * 5) * 40 * u; top.push([u * L, -W / 2 * (.4 + .6 * u) + w]); bot.push([u * L, W / 2 * (.4 + .6 * u) + w]); }
  path(ctx, top.concat(bot.reverse())); ctx.fillStyle = P.handuk; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (const f of [.3, .7]) { ctx.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, w = Math.sin(t * 14 - u * 5) * 40 * u; const yy = (f - .5) * W * (.4 + .6 * u) + w; i ? ctx.lineTo(u * L, yy) : ctx.moveTo(u * L, yy); } ctx.lineWidth = 4; ctx.strokeStyle = P.handukDk; ctx.stroke(); }
  ctx.restore();
}
// ===== EMBER telungkup (menutup kecoak). (x,y) = dasar di lantai. drop 0..1 (turun dari atas) =====
function drawEmberT(ctx, x, y, s = 1, drop = 1) {
  const P = KCP; ctx.save(); ctx.translate(x, y - (1 - drop) * 380); ctx.scale(s, s);
  if (drop > .9) { ellipse(ctx, 0, 6, 160, 18); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-110, -200); ctx.lineTo(110, -200); ctx.lineTo(150, 0); ctx.closePath(); fillStroke(ctx, P.ember, 8);
  rrect(ctx, -160, -26, 320, 30, 12); fillStroke(ctx, P.emberDk, 7); rrect(ctx, -116, -214, 232, 24, 10); fillStroke(ctx, P.emberDk, 6);
  line(ctx, -80, -170, -100, -50, 8, 'rgba(255,255,255,.35)');
  ctx.restore();
}
// ===== PESAWAT KERTAS. (x,y) = tengah, rot = arah hidung (0 = ke kanan). =====
function drawPesawat(ctx, x, y, s = 1, rot = 0) {
  const P = KCP; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[110, 0], [-90, -60], [-50, 0]]); fillStroke(ctx, P.plane, 5);
  path(ctx, [[110, 0], [-90, 40], [-50, 0]]); fillStroke(ctx, P.planeDk, 5);
  path(ctx, [[110, 0], [-70, 10], [-50, 0]]); fillStroke(ctx, '#e9eef5', 4);
  ctx.restore();
}
// ===== RADAR "pendeteksi takut" (gelembung pikiran Rani). (x,y) pusat, r jari-jari. o: { t, cross 0..1, blip [x,y] relatif } =====
function drawRadar(ctx, x, y, r, o = {}) {
  const P = KCP, t = o.t || 0; ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r); fillStroke(ctx, P.radar, 8);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  for (const k of [.33, .66]) { circle(ctx, 0, 0, r * k); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(63,220,138,.5)'; ctx.stroke(); }
  line(ctx, -r, 0, r, 0, 2, 'rgba(63,220,138,.4)'); line(ctx, 0, -r, 0, r, 2, 'rgba(63,220,138,.4)');
  const a = t * 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a - .7, a); ctx.closePath(); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(63,220,138,.1)'); g.addColorStop(1, 'rgba(63,220,138,.45)'); ctx.fillStyle = g; ctx.fill();
  line(ctx, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 4, P.radarHi);
  if (o.blip) { const [bx, by] = o.blip, pulse = .5 + .5 * Math.sin(t * 10); circle(ctx, bx * r, by * r, 10 + pulse * 6); ctx.fillStyle = P.bad; ctx.fill(); }
  ctx.restore();
  if (o.cross) { const k = backOut(clamp(o.cross)); ctx.scale(k, k); line(ctx, -r * .7, -r * .7, r * .7, r * .7, 22, INK); line(ctx, r * .7, -r * .7, -r * .7, r * .7, 22, INK); line(ctx, -r * .7, -r * .7, r * .7, r * .7, 13, P.bad); line(ctx, r * .7, -r * .7, -r * .7, r * .7, 13, P.bad); }
  ctx.restore();
}
// ===== Garis angin (dari ayunan sapu/koran). (x,y) asal, ang arah, k kekuatan 0..1, t waktu =====
function anginGaris(ctx, x, y, ang, k, t, len = 380, n = 5) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = clamp(k);
  for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 46, ph = (t * 2.2 + i * .23) % 1, x0 = ph * len * .6, L = len * (.35 + .25 * (i % 2));
    ctx.beginPath(); ctx.moveTo(x0, off); ctx.bezierCurveTo(x0 + L * .3, off - 14, x0 + L * .6, off + 14, x0 + L, off); if (i % 2 === 0) ctx.arc(x0 + L + 10, off - 10, 12, Math.PI / 2, Math.PI * 2.2);
    ctx.lineWidth = 8; ctx.strokeStyle = KCP.wind; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}

// ===== DUNIA MIKRO: ujung badan kecoak (cerci) dengan bulu halus pengindra angin =====
// o: { t, wind 0..1 (angin pelan -> badai), dir (1 dari kiri), signal 0..1 (sinyal saraf menyala ke badan), hi 0..1 }
function cerciBG(ctx, t, o = {}) {
  const P = KCP, wind = o.wind || 0, dir = o.dir || 1;
  const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1300); g.addColorStop(0, P.micro2); g.addColorStop(1, P.micro); ctx.fillStyle = g; ctx.fillRect(-1000, -1000, 3200, 4000);
  // ujung perut besar di bawah
  ctx.save(); ctx.translate(540, 1900);
  ellipse(ctx, 0, 0, 620, 520); fillStroke(ctx, P.body, 12);
  ctx.save(); ellipse(ctx, 0, 0, 620, 520); ctx.clip(); for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(0, 120, 620 - k * 20, 520 - k * 70, 0, Math.PI, 0); ctx.lineWidth = 9; ctx.strokeStyle = P.bodyDk; ctx.stroke(); } ctx.restore();
  ctx.restore();
  // dua cerci
  for (const sd of [-1, 1]) {
    const bx = 540 + sd * 170, by = 1420, sway = Math.sin(t * 1.3 + sd) * .03 + wind * dir * .08;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(sd * .32 + sway);
    const L = 760, segs = 12;
    ctx.beginPath(); ctx.moveTo(-46, 0); ctx.quadraticCurveTo(-30, -L * .6, 0, -L); ctx.quadraticCurveTo(30, -L * .6, 46, 0); ctx.closePath(); fillStroke(ctx, P.bodyDk, 10);
    for (let k = 1; k < segs; k++) { const yy = -L * k / segs, w = 46 * (1 - k / segs); line(ctx, -w, yy, w, yy, 5, P.body); }
    // bulu halus
    const r = rng(sd > 0 ? 7 : 3);
    for (let k = 0; k < 26; k++) {
      const u = .06 + k / 26 * .9, yy = -L * u, w = 46 * (1 - u), side = k % 2 ? 1 : -1, len = 70 + r() * 70;
      const base = side * (1.05 + r() * .3), bend = wind * dir * (1.2 + r() * .4) * (o.stormy ? 1 + .6 * Math.sin(t * 25 + k) : 1) + Math.sin(t * 2.2 + k) * (.06 + .3 * wind);
      const a = base + bend - sway;
      const hx = side * w * .9, hy = yy, ex = hx + Math.sin(a) * len, ey = hy - Math.cos(a) * len;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + Math.sin(a - .3 * side) * len * .5, hy - Math.cos(a - .3 * side) * len * .5, ex, ey); ctx.lineWidth = 6; ctx.strokeStyle = P.hair; ctx.lineCap = 'round'; ctx.stroke();
      circle(ctx, hx, hy, 7); ctx.fillStyle = P.hairDk; ctx.fill();
      if (o.hi) { ctx.save(); ctx.globalAlpha = o.hi * (.5 + .5 * Math.sin(t * 8 + k)); circle(ctx, ex, ey, 9); ctx.fillStyle = P.spark; ctx.fill(); ctx.restore(); }
    }
    // sinyal saraf: titik cahaya turun ke badan
    if (o.signal) { for (let k = 0; k < 4; k++) { const ph = (t * 1.8 + k * .25) % 1; ctx.save(); ctx.globalAlpha = o.signal * (1 - ph * .3); circle(ctx, 0, -L * (1 - ph) + 20, 16); ctx.fillStyle = P.spark; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); } }
    ctx.restore();
  }
}
// Helm dipegang (belum dipakai), dari episode Ikan goreng.
function drawHelmProp(ctx, cx, cy, hr, visor = 1, rot = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); const k = hr / .19; ctx.scale(k, k);
  ctx.beginPath(); ctx.roundRect(-.19 * .8, -.19 * .5, .19 * 1.6, .19 * 1.3, .19 * .32); ctx.fillStyle = '#2c2540'; ctx.fill();
  hatHelm(ctx, 0, 0, .19, .017, { visor }); ctx.restore();
}

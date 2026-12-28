// ---------- gl3d.js: penggambar 3D mini (WebGL2), tanpa pustaka luar. Prototipe 3D (21-12-2026). ----------
// Gaya: toon dua nada (sisi gelap diberi warna, bukan hitam), garis hitam tebal (inverted hull, tebal tetap di layar),
// bayangan matahari (shadow map + PCF lembut). Warna dipakai apa adanya (sRGB) supaya sama dengan palet 2D.
// Per frame: G3.begin(cam) -> G3.add({...}) berkali-kali -> G3.render() -> ctx.drawImage(G3.canvas, 0, 0).
// Mesh: sphere, cap, rbox, lathe, tube, plane, path, slab (lempeng sudut bulat).
// Item: { mesh, M, col:'#hex', tex, mode: 0 polos | 1 tekstur uv | 2 wajah (proyeksi depan bola) | 3 stiker (alpha),
//         line: tebal garis (0 = tanpa), cast, recv, alpha, rim, flat (1 = tanpa bayangan diri), uvt:[sx,sy,ox,oy] }

const V3 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)],
};
const M4 = {
  I: () => { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  chain(...ms) { return ms.reduce((a, b) => M4.mul(a, b)); },
  persp(fovy, asp, n, f) { const m = new Float32Array(16), t = 1 / Math.tan(fovy / 2); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; },
  ortho(l, r, b, t, n, f) { const m = M4.I(); m[0] = 2 / (r - l); m[5] = 2 / (t - b); m[10] = -2 / (f - n); m[12] = -(r + l) / (r - l); m[13] = -(t + b) / (t - b); m[14] = -(f + n) / (f - n); return m; },
  lookAt(e, a, up = [0, 1, 0]) {
    const z = V3.norm(V3.sub(e, a)), x = V3.norm(V3.cross(up, z)), y = V3.cross(z, x), m = M4.I();
    m[0] = x[0]; m[4] = x[1]; m[8] = x[2]; m[1] = y[0]; m[5] = y[1]; m[9] = y[2]; m[2] = z[0]; m[6] = z[1]; m[10] = z[2];
    m[12] = -V3.dot(x, e); m[13] = -V3.dot(y, e); m[14] = -V3.dot(z, e); return m;
  },
  T(x, y, z) { const m = M4.I(); if (Array.isArray(x)) [x, y, z] = x; m[12] = x; m[13] = y; m[14] = z; return m; },
  S(x, y = x, z = x) { const m = M4.I(); m[0] = x; m[5] = y; m[10] = z; return m; },
  RX(a) { const m = M4.I(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; },
  RY(a) { const m = M4.I(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; },
  RZ(a) { const m = M4.I(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; },
  pt(m, p) { const x = p[0], y = p[1], z = p[2]; return [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]; },
  dir(m, p) { const x = p[0], y = p[1], z = p[2]; return [m[0] * x + m[4] * y + m[8] * z, m[1] * x + m[5] * y + m[9] * z, m[2] * x + m[6] * y + m[10] * z]; },
  // matriks normal = invers-transpos 3x3 kiri atas
  nrm(m) {
    const a = m[0], b = m[4], c = m[8], d = m[1], e = m[5], f = m[9], g = m[2], h = m[6], i = m[10];
    const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g, det = a * A + b * B + c * C || 1e-9;
    const D = -(b * i - c * h), E = a * i - c * g, F = -(a * h - b * g), G = b * f - c * e, Hh = -(a * f - c * d), Ii = a * e - b * d;
    return new Float32Array([A / det, B / det, C / det, D / det, E / det, F / det, G / det, Hh / det, Ii / det]);
  },
  // matriks untuk tabung satuan (y 0..1, jari-jari 1) dari p0 ke p1 dengan jari-jari r
  seg(p0, p1, r) {
    const yv = V3.sub(p1, p0), L = V3.len(yv) || 1e-6, yn = V3.mul(yv, 1 / L);
    const ref = Math.abs(yn[1]) < .9 ? [0, 1, 0] : [1, 0, 0], xn = V3.norm(V3.cross(ref, yn)), zn = V3.cross(xn, yn), m = M4.I();
    m[0] = xn[0] * r; m[1] = xn[1] * r; m[2] = xn[2] * r; m[4] = yv[0]; m[5] = yv[1]; m[6] = yv[2]; m[8] = zn[0] * r; m[9] = zn[1] * r; m[10] = zn[2] * r;
    m[12] = p0[0]; m[13] = p0[1]; m[14] = p0[2]; return m;
  },
};

const G3 = (() => {
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const gl = canvas.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true, alpha: false });
  if (!gl) throw new Error('WebGL2 tidak tersedia');
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const info = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const RCG = window.REEL || {}, PCF = RCG.PCF || 2;   // kelembutan tepi bayangan; 1 = sepertiga lebih cepat di mesin tanpa GPU (config.js)
  // ---------- shader ----------
  const VS = `#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec2 aU;
uniform mat4 uM, uVP, uLVP; uniform mat3 uNM;
out vec3 vW; out vec3 vN; out vec3 vL; out vec2 vU; out vec4 vS;
void main(){ vec4 w=uM*vec4(aP,1.); vW=w.xyz; vN=uNM*aN; vL=aP; vU=aU; vS=uLVP*w; gl_Position=uVP*w; }`;
  const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vW; in vec3 vN; in vec3 vL; in vec2 vU; in vec4 vS;
uniform vec3 uCol, uL, uEye, uTint, uShT, uMul; uniform float uA, uRecv, uRim, uMode, uFlat, uTx, uS0, uS1;
uniform vec4 uUVT; uniform sampler2D uTex; uniform sampler2DShadow uSh;
out vec4 o;
float shadowAt(vec3 N){
  vec3 p=vS.xyz/vS.w*.5+.5;
  if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.) return 1.;
  float b=.0006+.0022*(1.-clamp(dot(N,uL),0.,1.)); float s=0.;
  for(int i=-${PCF};i<=${PCF};i++) for(int j=-${PCF};j<=${PCF};j++) s+=texture(uSh, vec3(p.xy+vec2(float(i),float(j))*uTx, p.z-b));
  return s/${(2 * PCF + 1) ** 2}.;
}
void main(){
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  vec3 base=uCol; float a=uA;
  if(uMode>.5&&uMode<1.5){ vec4 t=texture(uTex, vU*uUVT.xy+uUVT.zw); base=base*(1.-t.a)+t.rgb; }
  else if(uMode>1.5&&uMode<2.5){ if(vL.z>0.){ vec4 t=texture(uTex, vL.xy*.5+.5)*smoothstep(0.,.3,vL.z); base=base*(1.-t.a)+t.rgb; } }
  else if(uMode>2.5){ vec4 t=texture(uTex, vU*uUVT.xy+uUVT.zw); if(t.a<.02) discard; base=t.rgb/t.a; a*=t.a; }
  float ndl=dot(N,uL);
  float lam=mix(smoothstep(uS0,uS1,ndl),1.,uFlat);
  float sh=uRecv>.5?shadowAt(N):1.;
  float lit=lam*sh;
  vec3 col=base*mix(uTint,vec3(1.),lam)*mix(uShT,vec3(1.),sh);
  col*=mix(.93,1.,N.y*.5+.5);
  vec3 V=normalize(uEye-vW);
  col+=pow(1.-clamp(dot(N,V),0.,1.),3.)*uRim*vec3(1.,.96,.88)*(.35+.65*lit);
  o=vec4(col*uMul,a);
}`;
  const VS_LINE = `#version 300 es
layout(location=0) in vec3 aP; layout(location=3) in vec3 aO;
uniform mat4 uM, uVP; uniform mat3 uNM; uniform vec3 uEye; uniform float uOut;
void main(){ vec4 w=uM*vec4(aP,1.); vec3 n=normalize(uNM*aO); float d=length(w.xyz-uEye); w.xyz+=n*uOut*d/4.5; gl_Position=uVP*w; }`;
  const FS_LINE = `#version 300 es
precision highp float; uniform vec3 uInk; out vec4 o; void main(){ o=vec4(uInk,1.); }`;
  const VS_SH = `#version 300 es
layout(location=0) in vec3 aP; uniform mat4 uM, uLVP; void main(){ gl_Position=uLVP*uM*vec4(aP,1.); }`;
  const FS_SH = `#version 300 es
precision highp float; void main(){}`;
  function prog(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader: ' + gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link: ' + gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  const PM = prog(VS, FS), PL = prog(VS_LINE, FS_LINE), PS = prog(VS_SH, FS_SH);

  // ---------- mesh ----------
  function mesh(pos, nrm, uv, idx, on) {
    // perbaiki urutan segitiga supaya menghadap ke arah normal (generator tidak perlu hati-hati)
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
      const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
      const fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
      if (fx * (nrm[a] + nrm[b] + nrm[c]) + fy * (nrm[a + 1] + nrm[b + 1] + nrm[c + 1]) + fz * (nrm[a + 2] + nrm[b + 2] + nrm[c + 2]) < 0) { const k = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = k; }
    }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const bufs = [], buf = (data, loc, n) => { const b = gl.createBuffer(); bufs.push(b); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0); };
    buf(pos, 0, 3); buf(nrm, 1, 3); buf(uv, 2, 2); buf(on || nrm, 3, 3);
    const ib = gl.createBuffer(); bufs.push(ib); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, n: idx.length, bufs };
  }
  const cache = {};
  const cached = (key, f) => cache[key] || (cache[key] = f());
  // buang mesh ber-key supaya panggilan berikutnya membangun ulang (bentuk yang berubah tiap frame, mis. badan ular merayap)
  const lupa = key => { const m = cache[key]; if (!m) return; gl.deleteVertexArray(m.vao); for (const b of m.bufs || []) gl.deleteBuffer(b); delete cache[key]; };
  const grid = (nu, nv, f) => { // f(u,v) -> [p, n, uv]
    const P = [], N = [], U = [], I = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [p, n, uv] = f(i / nu, j / nv); P.push(...p); N.push(...n); U.push(...uv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; I.push(a, c, b, b, c, d); }
    return [P, N, U, I];
  };
  // bola satuan; titik depan (wajah) = +Z
  const sphere = () => cached('sphere', () => { const [P, N, U, I] = grid(64, 40, (u, v) => { const th = v * Math.PI, ph = u * TAU; const p = [Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)]; return [p, p, [u, 1 - v]]; }); return mesh(P, N, U, I); });
  // tutup bola sebagian (rambut): batas bawah th(ph) dalam radian dari puncak, ph 0 = depan
  const cap = (key, thOf) => cached('cap:' + key, () => { const [P, N, U, I] = grid(72, 24, (u, v) => { const ph = u * TAU, th = v * thOf(ph); const p = [Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)]; return [p, p, [u, v]]; }); return mesh(P, N, U, I); });
  // kotak bersudut bulat (lebar w, tinggi h, tebal d, jari-jari sudut r), pusat di tengah
  function rbox(w, h, d, r, m = 6) {
    return cached(`rb:${w},${h},${d},${r}`, () => {
      const he = [w / 2, h / 2, d / 2]; r = Math.min(r, he[0], he[1], he[2]) * .999;
      const vals = hh => { const a = []; for (let i = 0; i <= m; i++) a.push(-(hh - r) - r * Math.cos(Math.PI / 2 * i / m)); const b = a.slice().reverse().map(x => -x); return a.concat(b); };
      const P = [], N = [], U = [], I = [];
      for (const [ax, s, ua, va] of [[2, 1, 0, 1], [2, -1, 0, 1], [0, 1, 2, 1], [0, -1, 2, 1], [1, 1, 0, 2], [1, -1, 0, 2]]) {
        const vu = vals(he[ua]), vv = vals(he[va]), base = P.length / 3;
        for (let j = 0; j < vv.length; j++) for (let i = 0; i < vu.length; i++) {
          const p = [0, 0, 0]; p[ax] = s * he[ax]; p[ua] = vu[i]; p[va] = vv[j];
          const inn = p.map((x, k) => clamp(x, -(he[k] - r), he[k] - r)); let n = V3.sub(p, inn); const L = V3.len(n);
          if (L < 1e-7) { n = [0, 0, 0]; n[ax] = s; } else n = V3.mul(n, 1 / L);
          P.push(...V3.add(inn, V3.mul(n, r))); N.push(...n); U.push((vu[i] + he[ua]) / (2 * he[ua]), (vv[j] + he[va]) / (2 * he[va]));
        }
        for (let j = 0; j < vv.length - 1; j++) for (let i = 0; i < vu.length - 1; i++) { const a = base + j * vu.length + i, b = a + 1, c = a + vu.length, d = c + 1; I.push(a, b, c, b, d, c); }
      }
      return mesh(P, N, U, I);
    });
  }
  // putaran profil [[r,y],...] dari bawah ke atas mengelilingi sumbu Y
  function lathe(key, prof, seg = 48) {
    return cached('la:' + key, () => {
      const K = prof.length, nrm2 = prof.map((p, k) => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(K - 1, k + 1)]; const tr = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tr, ty) || 1; return [ty / l, -tr / l]; });
      const [P, N, U, I] = grid(seg, K - 1, (u, v) => { const k = Math.round(v * (K - 1)), ph = u * TAU, [r, y] = prof[k], [nr, ny] = nrm2[k]; return [[r * Math.sin(ph), y, r * Math.cos(ph)], [nr * Math.sin(ph), ny, nr * Math.cos(ph)], [u, k / (K - 1)]]; });
      return mesh(P, N, U, I);
    });
  }
  const tube = () => lathe('tube', [[1, 0], [1, .5], [1, 1]], 20);
  // tabung mengikuti garis titik-titik [[x,y,z],...] (rambut, kabel), ujung dibulatkan; r boleh fungsi(q 0..1) untuk badan yang mengecil (ular, ekor)
  function path(key, pts, r, seg = 12) {
    return cached('pa:' + key, () => {
      const P = [], N = [], U = [], I = [], K = pts.length; let ref = [0, 0, 1];
      const ring = (c, tg, rr, v) => { let x = V3.cross(ref, tg); if (V3.len(x) < 1e-4) x = V3.cross([1, 0, 0], tg); x = V3.norm(x); const y = V3.cross(tg, x); ref = y; for (let i = 0; i <= seg; i++) { const a = i / seg * TAU, n = V3.add(V3.mul(x, Math.cos(a)), V3.mul(y, Math.sin(a))); P.push(...V3.add(c, V3.mul(n, rr))); N.push(...n); U.push(i / seg, v); } };
      for (let k = 0; k < K; k++) { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(K - 1, k + 1)]; ring(pts[k], V3.norm(V3.sub(b, a)), typeof r === 'function' ? r(k / (K - 1)) : r * (k === 0 || k === K - 1 ? .75 : 1), k / (K - 1)); }
      for (let k = 0; k < K - 1; k++) for (let i = 0; i < seg; i++) { const a = k * (seg + 1) + i, b = a + 1, c = a + seg + 1, d = c + 1; I.push(a, c, b, b, c, d); }
      return mesh(P, N, U, I);
    });
  }
  // lempeng sudut bulat (HP, papan, kartu): persegi panjang sudut bulat r di bidang XY, tebal d sepanjang Z, sisi tegak
  function slab(w, h, d, r, n = 8) {
    return cached(`sl:${w},${h},${d},${r}`, () => {
      const O = [], cs = [[w / 2 - r, h / 2 - r, 0], [-(w / 2 - r), h / 2 - r, Math.PI / 2], [-(w / 2 - r), -(h / 2 - r), Math.PI], [w / 2 - r, -(h / 2 - r), 1.5 * Math.PI]];
      for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = a0 + i / n * Math.PI / 2; O.push([cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]); }
      const P = [], N = [], U = [], I = [], On = [], K = O.length, on = (nx, ny, s) => { const l = Math.hypot(nx, ny, .6); On.push(nx / l, ny / l, s * .6 / l); };
      for (const s of [1, -1]) {
        const b = P.length / 3; P.push(0, 0, s * d / 2); N.push(0, 0, s); U.push(.5, .5); On.push(0, 0, s);
        for (const [x, y, nx, ny] of O) { P.push(x, y, s * d / 2); N.push(0, 0, s); U.push(x / w + .5, y / h + .5); on(nx, ny, s); }
        for (let i = 0; i < K; i++) I.push(b, b + 1 + i, b + 1 + (i + 1) % K);
      }
      const sb = P.length / 3;
      for (const s of [1, -1]) for (const [x, y, nx, ny] of O) { P.push(x, y, s * d / 2); N.push(nx, ny, 0); U.push(x / w + .5, y / h + .5); on(nx, ny, s); }
      for (let i = 0; i < K; i++) { const a = sb + i, b = sb + (i + 1) % K, c = sb + K + i, e = sb + K + (i + 1) % K; I.push(a, b, c, b, e, c); }
      return mesh(P, N, U, I, On);
    });
  }
  const plane = () => cached('plane', () => mesh([-.5, -.5, 0, .5, -.5, 0, -.5, .5, 0, .5, .5, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], [0, 0, 1, 0, 0, 1, 1, 1], [0, 1, 2, 1, 3, 2]));

  // ---------- tekstur dari kanvas 2D ----------
  const white = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, white); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
  const texs = {};
  // tex(key, w, h, draw(ctx, w, h), dynamic): dynamic = gambar ulang tiap panggilan (wajah, tombol)
  function tex(key, w, h, draw, dynamic = false, aniso8 = false) {
    let T = texs[key];
    if (!T) { const c = document.createElement('canvas'); c.width = w; c.height = h; T = texs[key] = { c, ctx: c.getContext('2d'), t: gl.createTexture(), fresh: true }; }
    if (T.fresh || dynamic) {
      T.ctx.setTransform(1, 0, 0, 1, 0, 0); T.ctx.clearRect(0, 0, w, h); T.ctx.save(); draw(T.ctx, w, h); T.ctx.restore();
      gl.bindTexture(gl.TEXTURE_2D, T.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, T.c); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso && aniso8) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      T.fresh = false;
    }
    return T.t;
  }

  // ---------- bayangan ----------
  const SM = RCG.SM || 4096, shTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT32F, SM, SM, 0, gl.DEPTH_COMPONENT, gl.FLOAT, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const shFB = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shFB); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0);
  gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  const hexc = {}; const hex = c => hexc[c] || (hexc[c] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255));
  const S = { items: [], VP: null, eye: null, L: V3.norm([-.42, .85, .95]), LVP: null, tint: hex('#d8d0cc'), shT: hex('#bdb2c4'), lineK: 1.8, bg: '#000000', ink: hex(INK), s0: -.04, s1: .1 };
  function begin(cam) {
    S.items = []; S.eye = cam.eye;
    const up = cam.roll ? [Math.sin(cam.roll), Math.cos(cam.roll), 0] : [0, 1, 0];
    S.V = M4.lookAt(cam.eye, cam.at, up); S.P = M4.persp((cam.fov || 36) * Math.PI / 180, W / H, .05, 60); S.VP = M4.mul(S.P, S.V);
    const c = cam.shCenter || [0, 1, -.5], e = V3.add(c, V3.mul(S.L, 12));
    S.LVP = M4.mul(M4.ortho(-4.2, 4.2, -4.2, 4.2, 1, 30), M4.lookAt(e, c, [0, 1, 0]));
    if (cam.tint) S.tint = hex(cam.tint);
  }
  const PUTIH = [1, 1, 1];   // it.mul = [r,g,b] pengali warna per benda (mis. ruangan digelapkan, tokoh tetap terang)
  const add = it => { S.items.push(it); return it; };
  function project(p) { const m = S.VP, x = p[0], y = p[1], z = p[2], w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * .5 + .5) * W, (1 - ((m[1] * x + m[5] * y + m[9] * z + m[13]) / w * .5 + .5)) * H, w]; }
  function render() {
    const its = S.items;
    // 1. peta bayangan
    gl.bindFramebuffer(gl.FRAMEBUFFER, shFB); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
    gl.useProgram(PS.p); gl.uniformMatrix4fv(PS.u.uLVP, false, S.LVP);
    for (const it of its) if (it.cast !== false && !it.alpha && it.mode !== 3) { gl.uniformMatrix4fv(PS.u.uM, false, it.M); gl.bindVertexArray(it.mesh.vao); gl.drawElements(gl.TRIANGLES, it.mesh.n, gl.UNSIGNED_INT, 0); }
    gl.disable(gl.POLYGON_OFFSET_FILL);
    // 2. gambar utama
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
    const bg = hex(S.bg); gl.clearColor(bg[0], bg[1], bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(PM.p); const u = PM.u;
    gl.uniformMatrix4fv(u.uVP, false, S.VP); gl.uniformMatrix4fv(u.uLVP, false, S.LVP); gl.uniform3fv(u.uL, S.L); gl.uniform3fv(u.uEye, S.eye); gl.uniform3fv(u.uTint, S.tint); gl.uniform3fv(u.uShT, S.shT);
    gl.uniform1f(u.uTx, (PCF > 1 ? 1.1 : 1.6) / SM); gl.uniform1i(u.uTex, 0); gl.uniform1i(u.uSh, 1);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.activeTexture(gl.TEXTURE0);
    const draw = it => {
      it.NM = it.NM || M4.nrm(it.M);
      gl.uniformMatrix4fv(u.uM, false, it.M); gl.uniformMatrix3fv(u.uNM, false, it.NM);
      gl.uniform3fv(u.uCol, hex(it.col || '#ffffff')); gl.uniform1f(u.uA, it.alpha || 1); gl.uniform3fv(u.uMul, it.mul || PUTIH); gl.uniform1f(u.uRecv, it.recv === false ? 0 : 1);
      gl.uniform1f(u.uRim, it.rim || 0); gl.uniform1f(u.uMode, it.mode || 0); gl.uniform1f(u.uFlat, it.flat || 0);
      gl.uniform1f(u.uS0, it.s0 == null ? S.s0 : it.s0); gl.uniform1f(u.uS1, it.s1 == null ? S.s1 : it.s1);
      gl.uniform4fv(u.uUVT, it.uvt || [1, 1, 0, 0]); gl.bindTexture(gl.TEXTURE_2D, it.tex || white);
      gl.bindVertexArray(it.mesh.vao); gl.drawElements(gl.TRIANGLES, it.mesh.n, gl.UNSIGNED_INT, 0);
    };
    const solid = its.filter(it => !it.alpha && it.mode !== 3), blend = its.filter(it => it.alpha || it.mode === 3);
    for (const it of solid) draw(it);
    // 3. garis luar (sisi belakang yang digembungkan)
    gl.useProgram(PL.p); gl.uniformMatrix4fv(PL.u.uVP, false, S.VP); gl.uniform3fv(PL.u.uEye, S.eye); gl.uniform3fv(PL.u.uInk, S.ink);
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT);
    for (const it of solid) if (it.line) { gl.uniformMatrix4fv(PL.u.uM, false, it.M); gl.uniformMatrix3fv(PL.u.uNM, false, it.NM); gl.uniform1f(PL.u.uOut, it.line * S.lineK); gl.bindVertexArray(it.mesh.vao); gl.drawElements(gl.TRIANGLES, it.mesh.n, gl.UNSIGNED_INT, 0); }
    gl.disable(gl.CULL_FACE);
    // 4. stiker dan benda tembus pandang (urut dari jauh)
    if (blend.length) {
      gl.useProgram(PM.p); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -4);
      const d = it => { const p = [it.M[12], it.M[13], it.M[14]]; return -V3.len(V3.sub(p, S.eye)); };
      blend.sort((a, b) => d(a) - d(b)).forEach(draw);
      gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND);
    }
    gl.bindVertexArray(null);
  }
  return { canvas, gl, info, begin, add, render, project, tex, hex, S, mesh: { sphere, cap, rbox, lathe, tube, plane, path, slab, lupa } };
})();

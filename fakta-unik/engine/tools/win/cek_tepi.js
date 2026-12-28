// cek_tepi.js: jalankan dari folder episode (NODE_PATH ke tools/win/node_modules) SEBELUM render. Mencari pita hitam di tepi layar
// (latar 3D kurang lebar/tinggi, atau transisi yang bergeser) dan galat frame, tiap 5 frame + tiap frame di sekitar portal/match.
const { chromium } = require('playwright'); const { pathToFileURL } = require('url'); const path = require('path');
const WIN = process.platform === 'win32', CHROME = process.env.CHROME || (WIN ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);   // di Linux: Chromium bawaan Playwright + WebGL lewat CPU
(async () => {
  const b = await chromium.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-webgl', ...(WIN ? ['--enable-gpu', '--use-angle=d3d11'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('[err]', e.message)); p.on('console', m => /GL Driver/.test(m.text()) || console.log('[page]', m.text()));
  await p.goto(pathToFileURL(path.join(process.cwd(), 'web', 'index.html')).href); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(async ([LG_, BG_, NB_]) => {
    const q = document.createElement('canvas'); q.width = 64; q.height = 5; const c = q.getContext('2d', { willReadFrequently: true }), F = new Set(), X = [];
    for (let f = 0; f < TOTAL_FRAMES; f += LG_) F.add(f);
    SHOTS.forEach(s => { if (s.tr === 'portal' || s.tr === 'match') { X.push(s.tr + ' ' + s.end.toFixed(2)); for (let f = Math.round((s.end - .45) * FPS); f <= (s.end + .45) * FPS; f++) F.add(f); } });
    const out = [], err = []; let n = 0;
    for (const f of [...F].filter(f => f >= 0 && f < TOTAL_FRAMES).sort((a, b) => a - b).filter((f, i, A) => Math.floor(i * NB_ / A.length) === BG_)) {
      try { renderFrame(f); } catch (e) { err.push((f / FPS).toFixed(2) + ' ' + e.message); continue; }
      c.drawImage(canvas, 0, 0, W, 5, 0, 0, 64, 1); c.drawImage(canvas, 0, H - 5, W, 5, 0, 1, 64, 1);
      c.save(); c.setTransform(0, 1, 1, 0, 0, 0); c.drawImage(canvas, 0, 0, 5, H, 2, 0, 1, 64); c.drawImage(canvas, W - 5, 0, 5, H, 3, 0, 1, 64); c.restore(); c.drawImage(canvas, W * .1, H * .27, W * .8, H * .36, 0, 4, 64, 1);
      const d = c.getImageData(0, 0, 64, 5).data, L = y => { const a = []; for (let i = 0; i < 64; i++) { const k = (y * 64 + i) * 4; a.push(.3 * d[k] + .59 * d[k + 1] + .11 * d[k + 2]); } return a; }, mid = L(4).sort((a, b) => a - b)[32];
      ['atas', 'bawah', 'kiri', 'kanan'].forEach((nm, y) => { const l = L(y); let run = 0, mx = 0; for (const v of l) { run = v < 5 ? run + 1 : 0; mx = Math.max(mx, run); } if ((mid > 30 && l.filter(v => v < 13).length > 38) || mx > 5) out.push([f / FPS, nm, mx]); });
      if (++n % 40 === 0) await new Promise(r => setTimeout(r));
    }
    return { out, err, X, n };
  }, [+process.env.LANGKAH || 5, ...(process.env.BAGIAN || '0/1').split('/').map(Number)]);   // LANGKAH = jarak frame yang dicek; BAGIAN=i/n = hanya potongan ke-i dari n (jalankan n proses sekaligus)
  // gabungkan frame berurutan: sisi awal-akhir (bagian tepi yang hitam)
  const G = L => ['atas', 'bawah', 'kiri', 'kanan'].flatMap(nm => { const A = L.filter(x => x[1] === nm), R = []; for (const x of A) { const z = R[R.length - 1]; if (z && x[0] - z[1] < .2) { z[1] = x[0]; z[2] = Math.max(z[2], x[2]); } else R.push([x[0], x[0], x[2]]); } return R.map(z => `${nm} ${z[0].toFixed(2)}-${z[1].toFixed(2)} (${Math.round(z[2] / .64)}%)`); }).join(', ');
  await b.close(); console.log(`${path.basename(process.cwd())}: ${r.n} frame | transisi: ${r.X.join(', ') || '-'} | tepi hitam: ${G(r.out) || 'tidak ada'}`); r.err.slice(0, 5).forEach(e => console.log('[galat]', e));
})();

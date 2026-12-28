// cek_irama.js: jalankan dari folder episode (NODE_PATH ke tools/win/node_modules). Mencetak jumlah gambar (potongan), rata-rata, jeda terpanjang, dan jumlah di 10 dtk pertama.
// Potongan = awal tiap SH + semua t0 di potong() (bantu3d.js). Target: reference/irama-gambar-v9.md.
const { chromium } = require('playwright'); const { pathToFileURL } = require('url'); const path = require('path');
const WIN = process.platform === 'win32', CHROME = process.env.CHROME || (WIN ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);   // di Linux: Chromium bawaan Playwright + WebGL lewat CPU
(async () => {
  const b = await chromium.launch({ executablePath: CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-webgl', ...(WIN ? ['--enable-gpu', '--use-angle=d3d11'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('[err]', e.message)); p.on('console', m => /GL Driver/.test(m.text()) || console.log('[page]', m.text()));
  await p.goto(pathToFileURL(path.join(process.cwd(), 'web', 'index.html')).href);
  const r = await p.evaluate(() => { const E = SHOTS[SHOTS.length - 1].end, err = []; SHOTS.forEach((s, i) => { for (const q of [.02, .5, .98]) try { renderFrame(Math.round(lerp(s.start, s.end, q) * FPS)); } catch (e) { err.push(i + ' ' + e.message); } }); const T = [...new Set([...SHOTS.map(s => s.start), ...[...IRAMA].filter(t => t > -2.5).map(t => t < 0 ? E + t : t)].map(t => +t.toFixed(2)))].filter(t => t >= 0 && t < E - .1).sort((a, b) => a - b); return { E, T, n: SHOTS.length, err }; });
  await b.close(); const C = r.T.filter((t, i) => !i || t - r.T[i - 1] > .12), D = C.map((t, i) => (i + 1 < C.length ? C[i + 1] : r.E) - t), mx = Math.max(...D), aw = C.filter(t => t < 10).length;
  r.err.forEach(e => console.log('[shot]', e)); console.log(`${path.basename(process.cwd())}: ${C.length} gambar / ${r.E.toFixed(1)} dtk (${r.n} SH), rata-rata ${(r.E / C.length).toFixed(2)} dtk, terpanjang ${mx.toFixed(2)} dtk di ${C[D.indexOf(mx)].toFixed(1)}, 10 dtk pertama ${aw} gambar`);
  if (process.env.DAFTAR) console.log('awal gambar:', C.join(' '));   // DAFTAR=1 = cetak semua waktu potongan
  console.log('di atas 3,5 dtk:', C.map((t, i) => [t, D[i]]).filter(x => x[1] > 3.5).map(x => x[0].toFixed(1) + ' (' + x[1].toFixed(1) + ')').join(', ') || 'tidak ada', '| di bawah 0,6 dtk:', C.map((t, i) => [t, D[i]]).filter(x => x[1] < .6).map(x => x[0].toFixed(1) + ' (' + x[1].toFixed(2) + ')').join(', ') || 'tidak ada');
})();

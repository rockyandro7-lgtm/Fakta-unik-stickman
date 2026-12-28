// Thumbnail video full 16:9 (28-12-2026). Jalankan dari folder episode: node thumb_full.js [A B C]
// Digambar 2560x1440 lalu diperkecil ke 1280x720 supaya garisnya halus. Hasil: thumbnail_full_<A|B|C>.jpg
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const T = '../../fakta-unik/engine/template/web/', E = '../';
const SRC = ['lib', 'chars', 'env', 'env_home', 'env_health', 'env_sleep', 'env_listrik', 'env_kerupuk'].map(f => T + f + '.js').concat([E + 'kulkas-nyetrum/web/env_hpcas.js', E + 'kulkas-nyetrum/web/env_nyamuk.js', T + 'fx_v5.js', T + 'shots_base.js', T + 'gl3d.js', T + 'tokoh3d.js', T + 'kamar3d.js', T + 'props3d.js', E + 'kulkas-nyetrum/web/nyamuk3d.js', E + 'kulkas-nyetrum/web/cegukan3d.js', T + 'bantu3d.js', T + 'props3db.js', E + 'kulkas-nyetrum/web/nyetrum3d.js', 'web/ular3d.js', 'web/thumb_adegan.js']);
(async () => {
  const win = process.platform === 'win32', CH = process.env.CHROME || (win ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);
  const args = ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-webgl'].concat(win ? ['--enable-gpu', '--use-angle=d3d11'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']);
  const b = await chromium.launch({ ...(CH ? { executablePath: CH } : {}), args }), p = await b.newPage();
  p.on('pageerror', e => console.log('[err]', e.stack || e.message));
  await p.goto(pathToFileURL(path.resolve('web/thumb.html')).href); await p.evaluate(() => document.fonts.load('700 40px Poppins'));
  await p.addScriptTag({ content: 'const WORDS = [{ s: 0, e: 1, l: 0 }];' });
  for (const f of SRC) await p.addScriptTag({ content: fs.readFileSync(f, 'utf8').replace('const W = 1080, H = 1920', 'const W = 2560, H = 1440') });
  for (const k of process.argv.slice(2).length ? process.argv.slice(2) : ['A', 'B', 'C']) {
    const d = await p.evaluate(k => { const a = document.createElement('canvas'); a.width = W; a.height = H; ADEGAN[k](a.getContext('2d')); const o = document.createElement('canvas'); o.width = 1280; o.height = 720; const c = o.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(a, 0, 0, 1280, 720); return o.toDataURL('image/jpeg', .94); }, k);
    fs.writeFileSync(`thumbnail_full_${k}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log('ok', k);
  }
  await b.close();
})();

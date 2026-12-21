// Pembuat thumbnail bersama. Episode: thumb.js = require('./thumb_base').run({...}) dijalankan dari folder episode.
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const fs = require('fs'), path = require('path');
const CHROME = process.env.CHROME || (process.platform === 'win32' ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);
// o: { scene: fungsi(ctx, cam) dijalankan di halaman, camS, camL, l1, l2, s1, s2, title, ts, extra: fungsi(ctx) }
exports.run = async o => {
  // Episode 3D (index.html memuat gl3d.js): pakai GPU seperti render_win.js.
  const is3d = /gl3d\.js/.test(fs.readFileSync(path.join(process.cwd(), 'web', 'index.html'), 'utf8'));
  const args = ['--allow-file-access-from-files'].concat(is3d ? ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-webgl'] : []);
  const browser = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.goto(pathToFileURL(path.join(process.cwd(), 'web', 'index.html')).href);
  await page.evaluate(async () => { await document.fonts.load('700 40px Poppins'); });
  const out = await page.evaluate(`(() => { try { const o = ${JSON.stringify(Object.assign({}, o, { scene: null, extra: null }))}; const scene = ${o.scene.toString()}; const extra = ${o.extra ? o.extra.toString() : 'null'};
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d'); scene(ca, o.camS); ca.setTransform(1, 0, 0, 1, 0, 0); if (extra) extra(ca); ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 1460, 0, 1920); g.addColorStop(0, 'rgba(20,10,30,0)'); g.addColorStop(.4, 'rgba(20,10,30,.55)'); g.addColorStop(1, 'rgba(20,10,30,.55)'); ca.fillStyle = g; ca.fillRect(0, 1460, 1080, 460);
    ca.save(); ca.translate(540, 1610); ca.rotate(-.04); text(ca, o.l1, 0, 0, o.s1 || 104, '#fff', INK, 24); ca.restore();
    ca.save(); ca.translate(540, 1760); ca.rotate(-.04); text(ca, o.l2, 0, 0, o.s2 || 120, '#ffd23a', INK, 28); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; scene(s.getContext('2d'), o.camL);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d'); cb.drawImage(s, 0, o.cropY || 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 470, 0, 720); g2.addColorStop(0, 'rgba(20,10,30,0)'); g2.addColorStop(.5, 'rgba(20,10,30,.5)'); g2.addColorStop(1, 'rgba(20,10,30,.5)'); cb.fillStyle = g2; cb.fillRect(0, 470, 1280, 250);
    cb.save(); cb.translate(640, 620); cb.rotate(-.03); text(cb, o.title, 0, 0, o.ts || 56, '#fff', INK, 14); cb.restore();
    return [a.toDataURL("image/jpeg", .92), b.toDataURL("image/jpeg", .92)]; } catch (e) { throw new Error(e.stack); } })()`);
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok'); await browser.close();
};

// Thumbnail episode noda kunyit dari aset video yang sama (env_kunyit.js + shots.js: halaman()).
// Jalankan dari folder episode:  node thumb.js   -> thumbnail_shorts_1080x1920.jpg + thumbnail_1280x720.jpg
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const fs = require('fs'), path = require('path');
const CHROME = process.env.CHROME || (process.platform === 'win32' ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);
(async () => {
  const browser = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.goto(pathToFileURL(path.join(process.cwd(), 'web', 'index.html')).href);
  await page.evaluate(async () => { await document.fonts.load('700 40px Poppins'); });
  const out = await page.evaluate(() => {
    const scene = (ctx, cam) => {
      halaman(ctx, 10, cam, { sabun: false, shirt: { noda: { red: 1, spread: .6, glow: .5 } } });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 880, y: 2300, s: 1800, shadow: false, flip: -1, armLen: 1.3, headTilt: .08, arms: { L: [.3, -.2], R: [.3, -.2] },
        face: { eyes: 'wide', mouth: 'o', browUp: 1, sweat: 1, look: [.8, .3] } }));
      drawSabunBatang(ctx, 640, 1560, 1.1, { rot: -.3, foam: 1, t: 10 });
      ctx.restore(); };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 470, y: 1030, z: 2.0, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(20,10,30,.75)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 640);
    ca.save(); ca.translate(540, 230); ca.rotate(-.05); text(ca, 'DIKUCEK SABUN', 0, 0, 108, '#fff', INK, 26); ca.restore();
    ca.save(); ca.translate(540, 380); ca.rotate(-.05); text(ca, 'MALAH MERAH?!', 0, 0, 122, '#ff5a5a', INK, 26); ca.restore();
    const g3 = ca.createLinearGradient(0, 1400, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.65)'); ca.fillStyle = g3; ca.fillRect(0, 1400, 1080, 520);
    ca.save(); ca.translate(540, 1640); ca.rotate(-.04); text(ca, 'noda kunyit', 0, 0, 92, '#fff', INK, 22); text(ca, 'JANGAN DIKUCEK!', 0, 120, 108, '#ffd23a', INK, 24); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 470, y: 1030, z: 2.0, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 560, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 300);
    cb.save(); cb.translate(640, 80); cb.rotate(-.03); text(cb, 'Noda kunyit kena sabun malah jadi merah?', 0, 0, 54, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

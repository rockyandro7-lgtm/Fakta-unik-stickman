// Thumbnail episode Kulkas diputar paling dingin, dari aset video yang sama (env_kulkas.js + shots.js: dapurK(), drawDialBesar()).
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
    // Budi licik memutar tombol kulkas ke angka paling dingin, kulkas menggigil berbunga es
    const scene = (ctx, cam) => {
      const t = 9, h = [DW[0] + 6, DW[1] + 8];
      dapurK(ctx, t, cam, { k: { door: 1, dial: 7, frost: .7, frostOut: .5, cold: .8, mood: 'shiver', look: .5, shake: 0, eggs: { crack: .6 } },
        bx: BH, fB: EM(0, [[0, 'licik', { look: [-.9, -.4] }]], 99), armsB: { L: armTo(BH, -1, h[0], h[1], 1), R: idleArms(t).R }, front: c => handDot(c, h[0], h[1], 14) });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 520, y: 1130, z: 1.35, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    drawDialBesar(ca, 800, 420, 150, 7);
    ca.save(); ca.translate(800, 420); ca.rotate(-.1); text(ca, 'MAX', 0, 250, 60, '#9fe0ff', INK, 14); ca.restore();
    const g = ca.createLinearGradient(0, 1480, 0, 1920); g.addColorStop(0, 'rgba(20,10,30,0)'); g.addColorStop(.4, 'rgba(20,10,30,.55)'); g.addColorStop(1, 'rgba(20,10,30,.55)'); ca.fillStyle = g; ca.fillRect(0, 1480, 1080, 440);
    ca.save(); ca.translate(540, 1620); ca.rotate(-.04); text(ca, 'PALING DINGIN', 0, 0, 112, '#9fe0ff', INK, 26); ca.restore();
    ca.save(); ca.translate(540, 1770); ca.rotate(-.04); text(ca, 'BIAR AWET?', 0, 0, 120, '#ffd23a', INK, 28); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 560, y: 1080, z: 1.0, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 700, 1080, 608, 0, 0, 1280, 720);
    drawDialBesar(cb, 1080, 200, 110, 7);
    const g2 = cb.createLinearGradient(0, 470, 0, 720); g2.addColorStop(0, 'rgba(20,10,30,0)'); g2.addColorStop(.5, 'rgba(20,10,30,.5)'); g2.addColorStop(1, 'rgba(20,10,30,.5)'); cb.fillStyle = g2; cb.fillRect(0, 470, 1280, 250);
    cb.save(); cb.translate(640, 620); cb.rotate(-.03); text(cb, 'Kulkas diputar paling dingin biar awet?', 0, 0, 52, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

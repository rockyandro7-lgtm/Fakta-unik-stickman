// Thumbnail episode Magic com dicolok seharian, dari aset video yang sama (env_magic.js + shots.js: dapur()).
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
    // Budi kaget membuka magic com: nasi kuning keras, centong menancap, lampu WARM menyala
    const scene = (ctx, cam, big) => {
      const t = 3.3, bx = big ? 330 : BX, hx = MB[0] + 40, hy = MB[1] - 330 * MS - 40;
      dapur(ctx, t, cam, { jam: 19, bx, fB: { eyes: 'wide', mouth: 'o', browUp: 1, look: [.9, .6] }, armsB: { R: reach(bx, BK, S, 1, hx, hy, 1), L: reach(bx, BK, S, 1, bx + 60, BK - 620, -1) },
        mcB: { lid: 1, yel: 1, dry: .9, warm: 1 }, mcI: { hide: big },
        front: c => { handDot(c, hx, hy); drawCentong(c, MB[0] - 20, MB[1] - 300 * MS + 6, .55, .25, {}); lampGlow(c, LAMP_W[0], LAMP_W[1], 1, '255,170,60'); } });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 500, y: 1130, z: 2.1, r: 0 }, true);
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(20,10,30,.78)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 460);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, 'MAGIC COM NYALA', 0, 0, 108, '#fff', INK, 24); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'SEHARIAN?', 0, 0, 150, '#ffd23a', INK, 28); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.75)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(540, 1780); ca.rotate(-.04); text(ca, 'BIAR NASINYA ANGET TERUS', 0, 0, 64, '#9fd3ff', INK, 18); ca.restore();
    // 16:9: dipotong dari kanvas tegak di pita y 656..1264
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 640, y: 1060, z: .92, r: 0 }, false);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 240); g2.addColorStop(0, 'rgba(20,10,30,.8)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 240);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Magic com dicolok seharian biar nasi tetap anget?', 0, 0, 44, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

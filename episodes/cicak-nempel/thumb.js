// Thumbnail episode Cicak nempel di langit-langit, dari aset video yang sama (env_cicakn.js + shots.js: ruang(), cicakPlafon()).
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
    // Budi mendongak takjub: cicak lari terbalik di langit-langit
    const scene = (ctx, cam) => {
      const t = 9;
      ruang(ctx, t, cam, { ceil: c => cicakPlafon(c, 9), fB: { eyes: 'wide', mouth: 'o', browUp: 1, look: [-.3, -.9] }, bExtra: { headTilt: .12 },
        armsB: { R: armTo(BX, -1, BX - 190, 900, 1), L: idleArms(t).L } });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 420, y: 720, z: 1.5, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 720, 0, 1200); g.addColorStop(0, 'rgba(20,10,30,0)'); g.addColorStop(.5, 'rgba(20,10,30,.5)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 720, 1080, 480);
    ca.save(); ca.translate(540, 860); ca.rotate(-.05); text(ca, 'KENAPA CICAK', 0, 0, 110, '#fff', INK, 24); ca.restore();
    ca.save(); ca.translate(540, 1010); ca.rotate(-.05); text(ca, 'NGGAK JATUH?', 0, 0, 118, '#ffd23a', INK, 28); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 560, y: 715, z: .72, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 220, 0, 450); g2.addColorStop(0, 'rgba(20,10,30,0)'); g2.addColorStop(.5, 'rgba(20,10,30,.45)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 220, 1280, 230);
    cb.save(); cb.translate(640, 335); cb.rotate(-.03); text(cb, 'Cicak nempel di langit-langit pakai lem?', 0, 0, 50, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

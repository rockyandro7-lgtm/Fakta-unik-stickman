// Thumbnail episode Lalat gosok tangan, dari aset video yang sama (env_lalat.js + shots.js: ruang()).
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
    // Budi melotot: lalat hinggap di nasi gorengnya sambil gosok-gosok tangan
    const scene = (ctx, cam) => {
      const t = 3.0;
      ruang(ctx, t, cam, { fB: { eyes: 'wide', mouth: 'o', browUp: 1, look: [-.6, .8] }, armsB: { L: armTo(BX, -1, SP_HOLD[0], SP_HOLD[1], 1), R: idleArms(t).R }, rx: -9999, fR: null,
        table: c => { sendokBudi(c, SP_HOLD, SP_ROT, 1); drawLalatB(c, FLY_P[0], FLY_P[1], FS, { t, rub: 1, dirt: .7, hair: .8, look: [1, 0] }); } });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 700, y: 1170, z: 2.5, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(20,10,30,.78)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 460);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, 'LALAT GOSOK TANGAN', 0, 0, 82, '#fff', INK, 24); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'LAGI NGAPAIN?', 0, 0, 140, '#ffd23a', INK, 28); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.75)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(540, 1780); ca.rotate(-.04); text(ca, 'CUMA HINGGAP SEDETIK', 0, 0, 70, '#9fd3ff', INK, 18); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 640, y: 1150, z: 1.2, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 240); g2.addColorStop(0, 'rgba(20,10,30,.8)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 240);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Lalat cuma hinggap sebentar, nggak apa-apa?', 0, 0, 48, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

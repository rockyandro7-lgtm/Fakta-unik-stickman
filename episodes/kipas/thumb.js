// Thumbnail episode Kipas angin di kamar kosong dari aset video yang sama (env_kipas.js + shots.js: kamar()).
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
    const scene = (ctx, cam, big = true) => {
      kamar(ctx, 3.3, cam, { jam: 17.5, termo: 31, f1: { spd: 3, btn: 3, wind: 1, face: { eyes: 'normal', mouth: 'teeth', browAng: -.35, sweat: 1 } }, f2: { spd: 3, btn: 3, wind: 1, face: { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 } } });
      if (!big) { drawStick(ctx, C(BUDI, { x: 1180, y: FT, s: 600, flip: -1, armLen: 1.3, arms: { L: [.3, -.2], R: [.3, -.2] }, face: { eyes: 'wide', mouth: 'o', browUp: .8, sweat: 1, look: [-.7, 0] } })); return; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 900, y: 2720, s: 1700, shadow: false, flip: -1, armLen: 1.3, headTilt: .06, arms: { L: [.3, -.2], R: [.3, -.2] },
        face: { eyes: 'wide', mouth: 'o', browUp: .8, sweat: 1, look: [-.7, -.5] } }));
      ctx.restore(); };
    const CAM = { x: 420, y: 1150, z: 1.05, r: 0 };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, CAM);
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, 'rgba(20,10,30,.78)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 440);
    ca.save(); ca.translate(540, 150); ca.rotate(-.05); text(ca, 'KAMAR KOSONG', 0, 0, 120, '#fff', INK, 26); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'KIPAS NYALA 6 JAM', 0, 0, 96, '#8fd8f2', INK, 22); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.7)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(330, 1760); ca.rotate(-.06); text(ca, 'TETAP 31°?!', 0, 0, 96, '#ff5a3a', INK, 26); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 720, y: 1000, z: .92, r: 0 }, false);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 560, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 260); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 260);
    cb.save(); cb.translate(640, 75); cb.rotate(-.03); text(cb, 'Kipas nyala di kamar kosong, adem?', 0, 0, 58, '#fff', INK, 14); cb.restore();
    cb.save(); cb.translate(740, 650); cb.rotate(-.05); text(cb, 'TETAP 31°', 0, 0, 74, '#ff5a3a', INK, 16); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

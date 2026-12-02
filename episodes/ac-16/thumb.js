// Thumbnail episode AC 16 derajat dari aset video yang sama (env_ac.js + shots.js: rumah()).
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
      rumah(ctx, 10.3, cam, { bg: { heat: .7 }, B: { ac: { set: 16, mode: 'ngebut', wind: 1, shake: .5, face: { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 } } } });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 280, y: 2560, s: 1750, shadow: false, flip: 1, armLen: 1.3, headTilt: -.06, arms: { L: [.3, -.2], R: [.3, -.2] },
        face: { eyes: 'wide', mouth: 'grin', browUp: .6, sweat: 1, look: [.7, -.6] } }));
      drawRemoteAC(ctx, 800, 1250, 2.1, { set: 16, press: 1, beam: 0, rot: .22 });
      ctx.restore(); };
    const CAM = { x: 560, y: 600, z: 1.55, r: 0 };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, CAM);
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(20,10,30,.75)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 420);
    ca.save(); ca.translate(540, 150); ca.rotate(-.05); text(ca, 'AC 16°', 0, 0, 150, '#8fd8f2', INK, 28); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'BIAR CEPAT DINGIN?', 0, 0, 92, '#fff', INK, 22); ca.restore();
    const g3 = ca.createLinearGradient(0, 1450, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.7)'); ca.fillStyle = g3; ca.fillRect(0, 1450, 1080, 470);
    ca.save(); ca.translate(540, 1700); ca.rotate(-.04); text(ca, '16 vs 25', 0, 0, 96, '#fff', INK, 22); text(ca, 'SIAPA DULUAN?', 0, 118, 104, '#ffd23a', INK, 24); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, CAM);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 380, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 260); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 260);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'AC diset 16° biar cepat dingin?', 0, 0, 60, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

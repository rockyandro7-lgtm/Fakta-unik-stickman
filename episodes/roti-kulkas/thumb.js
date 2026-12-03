// Thumbnail episode Roti di kulkas malah keras, dari aset video yang sama (env_roti.js + shots.js: dapur()).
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
      dapur(ctx, 3.3, cam, { door: 1, plateN: 3 });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 330, y: 2520, s: 1700, shadow: false, flip: 1, armLen: 1.3, headTilt: .06, arms: { L: [.3, -.2], R: reach(330, 2520, 1700, 1, 800, 1560, 1) },
        face: { eyes: 'wide', mouth: 'teeth', browAng: -.3, browUp: .3, sweat: 1, look: [.8, -.3] } }));
      drawRoti(ctx, 810, 1300, 2.2, { hard: 1, rot: .18, t: 3.3, face: { eyes: 'flinch', mouth: 'wavy', browAng: -.3 } });
      sfxS(ctx, 'TOK!', 830, 900, 150, 1, '#fff', .14);
      ctx.restore(); };
    const sceneL = ctx => {   // versi 16:9: kamera lebih lebar, tokoh lebih kecil, dipotong di pita y 656..1264
      dapur(ctx, 3.3, { x: 380, y: 980, z: 1.15, r: 0 }, { door: 1, plateN: 3 });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 330, y: 1640, s: 760, shadow: false, flip: 1, armLen: 1.3, headTilt: .06, arms: { L: [.3, -.2], R: reach(330, 1640, 760, 1, 640, 1130, 1) },
        face: { eyes: 'wide', mouth: 'teeth', browAng: -.3, browUp: .3, sweat: 1, look: [.8, -.3] } }));
      drawRoti(ctx, 700, 1000, 1.25, { hard: 1, rot: .18, t: 3.3, face: { eyes: 'flinch', mouth: 'wavy', browAng: -.3 } });
      sfxS(ctx, 'TOK!', 900, 860, 110, 1, '#fff', .14);
      ctx.restore(); };
    const CAM = { x: 260, y: 820, z: 1.35, r: 0 };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, CAM);
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, 'rgba(20,10,30,.75)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 440);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, 'DI KULKAS', 0, 0, 140, '#8fd8f2', INK, 28); ca.restore();
    ca.save(); ca.translate(540, 310); ca.rotate(-.05); text(ca, 'MALAH KERAS?', 0, 0, 110, '#fff', INK, 24); ca.restore();
    const g3 = ca.createLinearGradient(0, 1450, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.7)'); ca.fillStyle = g3; ca.fillRect(0, 1450, 1080, 470);
    ca.save(); ca.translate(540, 1720); ca.rotate(-.04); text(ca, 'BUKAN KERING!', 0, 0, 112, '#ffd23a', INK, 24); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    sceneL(cs);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 260); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 260);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Roti di kulkas malah keras?', 0, 0, 62, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

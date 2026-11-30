// Thumbnail episode goreng ikan meletup dari aset video yang sama (env_ikan.js + shots.js: dapur()).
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
      dapur(ctx, 10, cam, { fire: 1, heat: 1, wokFish: { fry: .35, wet: .7 }, pops: [[9.86, 0, 0, 21, 1.9], [9.9, -120, 0, 15, 1.2], [9.88, 110, 0, 23, 1.3]] });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      const hx = 860, hy = 2250 - .765 * 1800;
      drawStick(ctx, C(BUDI_H, { x: 860, y: 2250, s: 1800, shadow: false, flip: -1, armLen: 1.3, headTilt: .1, arms: { L: [.3, -.2], R: [.3, -.2] },
        face: { eyes: 'flinch', mouth: 'wobble', browAng: .25, sweat: 1 } }));
      visorSplat(ctx, hx, hy, .19 * 1800, 2); ctx.restore(); };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 750, y: 1100, z: 1.6, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    sfxText(ca, 'DOR!', 250, 760, 140, 1, '#ffd23a', -.15);
    const g = ca.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(20,10,30,.75)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 640);
    ca.save(); ca.translate(540, 240); ca.rotate(-.05); text(ca, 'GORENG IKAN', 0, 0, 112, '#fff', INK, 26); ca.restore();
    ca.save(); ca.translate(540, 390); ca.rotate(-.05); text(ca, 'PAKAI HELM?!', 0, 0, 120, '#ffb03a', INK, 26); ca.restore();
    const g3 = ca.createLinearGradient(0, 1400, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.65)'); ca.fillStyle = g3; ca.fillRect(0, 1400, 1080, 520);
    ca.save(); ca.translate(540, 1620); ca.rotate(-.04); text(ca, 'yang meletup', 0, 0, 92, '#fff', INK, 22); text(ca, 'BUKAN MINYAK!', 0, 120, 112, '#8fd3ff', INK, 24); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 750, y: 1100, z: 1.6, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 560, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 300);
    cb.save(); cb.translate(640, 80); cb.rotate(-.03); text(cb, 'Goreng ikan meletup? Bukan salah minyaknya', 0, 0, 52, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

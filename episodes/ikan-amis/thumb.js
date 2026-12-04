// Thumbnail episode ikan amis dari aset video yang sama (env_amis.js + shots.js: dapur()).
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
      dapur(ctx, 10, cam, { cats: { pops: [-99, -99, -99, -99, -99] }, ice: 1, fB: null });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 780, y: 2250, s: 1800, shadow: false, flip: -1, armLen: 1.3, headTilt: .08, arms: { L: [.3, -.2], R: reach(780, 2250, 1800, -1, 420, 1180, -1) },
        face: { eyes: 'flinch', mouth: 'wobble', browAng: .25, sweat: 1 } }));
      drawIkan(ctx, 300, 1390, 1.8, { t: 10, wet: 1, drip: 1, rot: -.25, face: EXPR.meringis });
      drawBau(ctx, 300, 1240, 2.4, 10, 1); ctx.restore(); };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 300, y: 620, z: 1.55, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, 'rgba(20,10,30,.75)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 640);
    ca.save(); ca.translate(540, 200); ca.rotate(-.05); text(ca, 'DICUCI 5x', 0, 0, 120, '#8fd3ff', INK, 26); ca.restore();
    ca.save(); ca.translate(540, 350); ca.rotate(-.05); text(ca, 'MASIH AMIS?!', 0, 0, 124, '#9dff7a', INK, 26); ca.restore();
    const g3 = ca.createLinearGradient(0, 1400, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.65)'); ca.fillStyle = g3; ca.fillRect(0, 1400, 1080, 520);
    ca.save(); ca.translate(540, 1640); ca.rotate(-.04); text(ca, 'bukan kurang', 0, 0, 92, '#fff', INK, 22); text(ca, 'BERSIH!', 0, 120, 124, '#ffd23a', INK, 24); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 300, y: 620, z: 1.55, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.filter = 'blur(18px)'; cb.drawImage(a, 0, 500, 1080, 608, -40, -40, 1360, 800); cb.filter = 'none'; cb.fillStyle = 'rgba(20,10,30,.25)'; cb.fillRect(0, 0, 1280, 720); cb.drawImage(s, 0, 0, 1080, 1920, 437, 0, 405, 720); cb.lineWidth = 8; cb.strokeStyle = INK; cb.strokeRect(437, -10, 405, 740);
    const g2 = cb.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 300);
    cb.save(); cb.translate(220, 300); cb.rotate(-.05); text(cb, 'DICUCI 5x', 0, 0, 64, '#8fd3ff', INK, 14); text(cb, 'MASIH', 0, 90, 70, '#9dff7a', INK, 14); text(cb, 'AMIS?!', 0, 180, 70, '#9dff7a', INK, 14); cb.restore(); cb.save(); cb.translate(1060, 360); cb.rotate(-.05); text(cb, 'bukan kurang', 0, 0, 50, '#fff', INK, 12); text(cb, 'BERSIH!', 0, 80, 72, '#ffd23a', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

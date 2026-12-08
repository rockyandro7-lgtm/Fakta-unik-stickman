// Thumbnail episode Kumis dicukur biar cepat tebal, dari aset video yang sama (env_kumis.js + shots.js: kamar()).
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
    // Budi mencukur busa di kumis dengan silet Bapak; Bapak mengintip curiga dari pintu
    const scene = (ctx, cam) => {
      const t = 100.6, hand = handFor([LIP[0] + 10, LIP[1]]);
      kamar(ctx, t, cam, { door: .95, fB: { eyes: 'half', mouth: 'smirk', browOne: 1, look: [.2, .3] }, kumis: { stub: .35, foam: 1, cut: .55 }, sink: { razor: 'hand' },
        armsB: { R: reach(BX, BK, S, 1, hand[0], hand[1], -1), L: idleArms(t, 1).L },
        fP: { eyes: 'wide', mouth: 'frown', browAng: -.2, look: [.7, -.4] }, armsP: idleArms(t, 4),
        front: c => { siletDi(c, hand); for (let i = 0; i < 2; i++) qmark(c, DX + 120 + i * 90, BK - 860 - i * 30, 70, (i - .5) * .3, 1); } });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 450, y: 1120, z: 1.75, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(20,10,30,.78)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 460);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, 'KUMIS DICUKUR', 0, 0, 112, '#fff', INK, 24); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'BIAR TEBAL?', 0, 0, 150, '#ffd23a', INK, 28); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.75)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(540, 1780); ca.rotate(-.04); text(ca, 'SEMINGGU KEMUDIAN...', 0, 0, 84, '#9fd3ff', INK, 18); ca.restore();
    // 16:9: dipotong dari kanvas tegak di pita y 656..1264
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 420, y: 1000, z: .9, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 240); g2.addColorStop(0, 'rgba(20,10,30,.8)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 240);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Kumis dicukur biar cepat tebal? Lihat akarnya', 0, 0, 50, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

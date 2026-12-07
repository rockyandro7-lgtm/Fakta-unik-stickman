// Thumbnail episode Ayam berkokok sebelum terang, dari aset video yang sama (env_ayam.js + shots.js: halaman()).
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
    // kandang tertutup sarung bergetar, si Jago menyembul berkokok di atas sarung, Budi kaget di kiri
    const scene = (ctx, cam, big) => {
      const t = 3.3;
      halaman(ctx, t, cam, { sarung: 1, shake: 1, weker: { h: 4, m: 0, ring: 1 },
        people: [c => tokoh(c, t, BUDI, 260, { eyes: 'wide', mouth: 'o', browUp: 1, sweat: 1, look: [.9, -.3] },
          { L: reach(260, BK, S, 1, 170, 1000, -1), R: reach(260, BK, S, 1, 360, 990, 1) }, 1)] });
      ctx.save(); applyCam(ctx, cam, 1);
      const p = [KX, 960];
      const g = ctx.createRadialGradient(p[0], p[1], 30, p[0], p[1], 360); g.addColorStop(0, 'rgba(255,214,90,.75)'); g.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 360, p[1] - 360, 720, 720);
      burst(ctx, p[0], p[1] - 20, 230, 13, 'rgba(255,210,70,.55)', 3, .62);
      drawAyam(ctx, p[0] - 30, 1102, .95, { t, kind: 'jago', crow: 1, eye: 'closed', flap: .8 });
      ctx.restore();
      if (big) sfxS(ctx, 'KUKURUYUK!', 680, 520, 104, 1, '#fff', -.1);
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 470, y: 1060, z: 1.5, r: 0 }, true);
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, 'rgba(10,10,30,.8)'); g.addColorStop(1, 'rgba(10,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 440);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, 'DITUTUP SARUNG', 0, 0, 120, '#9fd3ff', INK, 26); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'TETAP KUKURUYUK?!', 0, 0, 104, '#ffd23a', INK, 24); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(10,10,30,0)'); g3.addColorStop(1, 'rgba(10,10,30,.75)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(540, 1780); ca.rotate(-.04); text(ca, 'BUKAN NUNGGU MATAHARI', 0, 0, 76, '#fff', INK, 20); ca.restore();
    // 16:9: dipotong dari kanvas tegak di pita y 656..1264
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 380, y: 1060, z: .6, r: 0 }, false);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 240); g2.addColorStop(0, 'rgba(10,10,30,.8)'); g2.addColorStop(1, 'rgba(10,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 240);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Ditutup sarung, tetap berkokok jam 4', 0, 0, 56, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

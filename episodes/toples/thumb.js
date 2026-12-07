// Thumbnail episode Tutup toples macet, dari aset video yang sama (env_toples.js + shots.js: dapur()).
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
      dapur(ctx, 3.3, cam, {});
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawStick(ctx, C(BUDI, { x: 300, y: 2560, s: 1700, shadow: false, flip: 1, armLen: 1.3, headTilt: -.04, arms: { L: reach(300, 2560, 1700, 1, 548, 1380, -1), R: reach(300, 2560, 1700, 1, 760, 820, 1) },
        face: { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 } }));
      mukaMerah(ctx, 300, 2560 - .765 * 1700, .19 * 1700, 1, 3.3);
      drawToplesSelai(ctx, 760, 1560, 2.7, { t: 3.3, face: { eyes: 'half', mouth: 'smirk', browOne: 1, look: [-.5, 0] } });
      circle(ctx, 760, 875, 52); ctx.fillStyle = INK; ctx.fill(); circle(ctx, 548, 1380, 52); ctx.fill();
      sfxS(ctx, 'NGGH!', 300, 700, 120, 1, '#fff', -.12);
      ctx.restore(); };
    const sceneL = ctx => {   // versi 16:9: Budi + toples + Nenek memegang sendok, dipotong di pita y 656..1264
      dapur(ctx, 3.3, { x: 640, y: 1000, z: 1.0, r: 0 }, { fN: { eyes: 'half', mouth: 'smile' }, armsN: { L: reach(TSL.nenek, TSL.back, 600, -1, 900, 1000, 1), R: idleArms(1).R }, cupTake: true,
        fB: { eyes: 'flinch', mouth: 'teeth', browAng: -.35, sweat: 1 }, armsB: { L: reach(TSL.budi, TSL.back, 600, 1, 530, 1180, -1), R: reach(TSL.budi, TSL.back, 600, 1, 575, 1040, 1) },
        front: c => { drawToplesSelai(c, 575, 1268, .92, { t: 3.3, face: { eyes: 'half', mouth: 'smirk', browOne: 1 } }); },
        extra: c => { mukaMerah(c, TSL.budi, TSL.back - .765 * 600, .19 * 600, 1, 3.3); drawSendokMakan(c, 860, 960, .9, -Math.PI / 2 + .3); } });
      };
    const CAM = { x: 540, y: 1000, z: 1, r: 0 };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 600, y: 1050, z: 1.3, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, 'rgba(20,10,30,.75)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 440);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, '10 MENIT', 0, 0, 150, '#ffd23a', INK, 28); ca.restore();
    ca.save(); ca.translate(540, 310); ca.rotate(-.05); text(ca, 'NGGAK KEBUKA?!', 0, 0, 104, '#fff', INK, 24); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.7)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(540, 1780); ca.rotate(-.04); text(ca, 'BUKAN KURANG TENAGA', 0, 0, 80, '#9fd3ff', INK, 20); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    sceneL(cs);
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 260); g2.addColorStop(0, 'rgba(20,10,30,.75)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 260);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Toples macet? Bukan kurang tenaga', 0, 0, 58, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

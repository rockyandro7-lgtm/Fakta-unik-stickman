// Thumbnail episode Kucing dikasih susu malah mencret, dari aset video yang sama (env_kucing.js + shots.js: teras()).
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
    // Rani tersenyum menuang susu, kucing menjilat; di pintu Ibu kaget melihat keset kotor
    const scene = (ctx, cam) => {
      const t = 100.6, rot = 2.0, mouth = pourAt(POUR_HAND, rot);
      teras(ctx, t, cam, { door: 1, mat: { mess: 1.3, flies: 4 }, fR: { eyes: 'happy', mouth: 'grin' }, armsR: { R: reach(RX, BK, S, 1, POUR_HAND[0], POUR_HAND[1], -1), L: idleArms(t, 2).L },
        fI: { eyes: 'wide', mouth: 'o', browAng: .2, look: [-.3, .8] }, armsI: { L: reach(IX, BK, S, 1, IX - 90, BK - 560, 1), R: reach(IX, BK, S, 1, IX + 90, BK - 560, -1) },
        bowls: [{ x: BW[0], fill: .7 }], cat: { drink: 1, lap: true, happy: true, face: { eyes: 'happy', mouth: 'smile' } },
        front: c => { drawKotakSusu(c, POUR_HAND[0], POUR_HAND[1] - 10, CARTON_S, rot); handDot(c, POUR_HAND[0], POUR_HAND[1]); aliranSusu(c, mouth[0], mouth[1], BW[0], BW[1] - 45, 1, t); } });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 560, y: 1200, z: 1.3, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    const g = ca.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(20,10,30,.78)'); g.addColorStop(1, 'rgba(20,10,30,0)'); ca.fillStyle = g; ca.fillRect(0, 0, 1080, 460);
    ca.save(); ca.translate(540, 160); ca.rotate(-.05); text(ca, 'KUCING DIKASIH SUSU', 0, 0, 92, '#fff', INK, 22); ca.restore();
    ca.save(); ca.translate(540, 300); ca.rotate(-.05); text(ca, 'MALAH MENCRET?', 0, 0, 106, '#ffd23a', INK, 26); ca.restore();
    const g3 = ca.createLinearGradient(0, 1500, 0, 1920); g3.addColorStop(0, 'rgba(20,10,30,0)'); g3.addColorStop(1, 'rgba(20,10,30,.75)'); ca.fillStyle = g3; ca.fillRect(0, 1500, 1080, 420);
    ca.save(); ca.translate(540, 1780); ca.rotate(-.04); text(ca, 'PADAHAL DOYAN BANGET', 0, 0, 80, '#9fd3ff', INK, 18); ca.restore();
    // 16:9: dipotong dari kanvas tegak di pita y 656..1264
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 560, y: 1255, z: .85, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 656, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 0, 0, 240); g2.addColorStop(0, 'rgba(20,10,30,.8)'); g2.addColorStop(1, 'rgba(20,10,30,0)'); cb.fillStyle = g2; cb.fillRect(0, 0, 1280, 240);
    cb.save(); cb.translate(640, 70); cb.rotate(-.03); text(cb, 'Kucing dikasih susu, kok malah mencret?', 0, 0, 54, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

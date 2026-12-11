// Thumbnail episode Kecoak terbang, dari aset video yang sama (env_kecoak.js + shots.js: ruang(), drawKecoak()).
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
    // kecoak bersayap meluncur ke muka Budi yang ketakutan, Rani ngakak
    const scene = (ctx, cam) => {
      const t = 9, hp = headPos(BX, 1, -.05), rp = [hp[0] + 230, hp[1] - 130];
      ruang(ctx, t, cam, {
        fB: EM(0, [[0, 'kaget', { look: [.8, -.2] }]], 99), bExtra: { lean: -.05 },
        armsB: { L: armTo(BX, 1, BX - 170, 960, 1), R: armTo(BX, 1, BX + 60, 1020, -1) },
        rx: RX, fR: EM(0, [[0, 'bangga', { look: [-.7, -.2] }]], 98), armsR: { L: armTo(RX, -1, RX - 40, 1250, 1), R: armTo(RX, -1, RX + 40, 1250, -1) },
        front: c => { jejakTerbang(c, SPOT[0], SPOT[1], rp[0], rp[1], .9); drawKecoak(c, rp[0], rp[1], 1.5, { t: .3, rot: -2.07, fly: 1, face: 'kaget' }); },
      });
    };
    const a = document.createElement('canvas'); a.width = 1080; a.height = 1920; const ca = a.getContext('2d');
    scene(ca, { x: 585, y: 1000, z: 1.5, r: 0 });
    ca.setTransform(1, 0, 0, 1, 0, 0);
    sfxText(ca, 'AAAA!', 280, 520, 120, 1, '#ff5a3c', -.08);
    const g = ca.createLinearGradient(0, 1460, 0, 1920); g.addColorStop(0, 'rgba(20,10,30,0)'); g.addColorStop(.4, 'rgba(20,10,30,.55)'); g.addColorStop(1, 'rgba(20,10,30,.55)'); ca.fillStyle = g; ca.fillRect(0, 1460, 1080, 460);
    ca.save(); ca.translate(540, 1610); ca.rotate(-.04); text(ca, 'KECOAK NGINCER', 0, 0, 104, '#fff', INK, 24); ca.restore();
    ca.save(); ca.translate(540, 1760); ca.rotate(-.04); text(ca, 'YANG TAKUT?', 0, 0, 120, '#ffd23a', INK, 28); ca.restore();
    const s = document.createElement('canvas'); s.width = 1080; s.height = 1920; const cs = s.getContext('2d');
    scene(cs, { x: 590, y: 1060, z: 1.0, r: 0 });
    const b = document.createElement('canvas'); b.width = 1280; b.height = 720; const cb = b.getContext('2d');
    cb.drawImage(s, 0, 700, 1080, 608, 0, 0, 1280, 720);
    const g2 = cb.createLinearGradient(0, 470, 0, 720); g2.addColorStop(0, 'rgba(20,10,30,0)'); g2.addColorStop(.5, 'rgba(20,10,30,.5)'); g2.addColorStop(1, 'rgba(20,10,30,.5)'); cb.fillStyle = g2; cb.fillRect(0, 470, 1280, 250);
    cb.save(); cb.translate(640, 620); cb.rotate(-.03); text(cb, 'Kecoak terbang ngincer orang yang takut?', 0, 0, 52, '#fff', INK, 14); cb.restore();
    return [a.toDataURL('image/jpeg', .92), b.toDataURL('image/jpeg', .92)];
  });
  fs.writeFileSync('thumbnail_shorts_1080x1920.jpg', Buffer.from(out[0].split(',')[1], 'base64'));
  fs.writeFileSync('thumbnail_1280x720.jpg', Buffer.from(out[1].split(',')[1], 'base64'));
  console.log('thumbnail ok');
  await browser.close();
})();

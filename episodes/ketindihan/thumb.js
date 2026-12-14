// Thumbnail episode Ketindihan. Jalankan dari folder episode: node thumb.js
require('./thumb_base').run({
  scene: (ctx, cam) => {
    const t = 40.2;
    ranjangTD(ctx, t, cam, { kaku: 1, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [0, .9], sweat: 1 }, gelap: .42, lights: [[440, 1060, 460, .98], [440, 1440, 420, .85]], atas: c => penindihTD(c, 440, 1610, .92, t, { ly: -1 }) });
  },
  camS: { x: 440, y: 1190, z: 1.34, r: 0 }, camL: { x: 440, y: 1150, z: 1.0, r: 0 }, l1: 'KETINDIHAN', l2: 'DITINDIH SETAN?', s1: 146, s2: 108, title: 'Ketindihan pas tidur, ditindih setan?', ts: 66, cropY: 640,
});

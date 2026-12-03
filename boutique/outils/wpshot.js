const { chromium } = require('playwright');
const pages = process.argv.slice(3);
(async () => {
  const b = await chromium.launch();
  for (const w of [1440, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    for (const u of pages) {
      await p.goto('http://127.0.0.1:9400' + u, { waitUntil: 'networkidle', timeout: 90000 });
      await p.waitForTimeout(600);
      const n = (u.replace(/\//g, '_') || 'accueil') + '-' + w;
      await p.screenshot({ path: process.argv[2] + '/' + n + '.png', fullPage: true });
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      console.log(n, 'débordement', ov);
    }
  }
  await b.close();
})();

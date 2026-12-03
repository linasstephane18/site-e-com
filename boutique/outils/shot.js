const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [w, name] of [[1440,'ordi'],[390,'mobile']]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    await p.goto('file://' + process.argv[2], { waitUntil: 'networkidle' });
    await p.waitForTimeout(800);
    await p.screenshot({ path: process.argv[3] + '/' + name + '.png', fullPage: true });
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(name, 'débordement horizontal:', ov);
  }
  await b.close();
})();

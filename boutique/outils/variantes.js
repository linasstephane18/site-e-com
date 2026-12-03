const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 800 } });
  const cols = {abricot:'#FFE2C6', sauge:'#DCEADB', ciel:'#DCEAF7', beurre:'#FFEFC2'};
  for (const [n,c] of Object.entries(cols)) {
    await p.goto('file:///home/user/site-e-com/boutique/site/index.html', { waitUntil: 'networkidle' });
    await p.addStyleTag({ content: `:root{--surface-douce:${c}}` });
    await p.waitForTimeout(300);
    await p.locator('.banniere').screenshot({ path: `var-${n}.png` });
  }
  await b.close();
})();

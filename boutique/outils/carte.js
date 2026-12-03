const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const cle = fs.readFileSync('/root/.config/claude-to-woocommerce/zoomieskids/partage.txt','utf8').trim();
  const out = process.argv[2];
  const b = await chromium.launch();
  for (const [nom, vp] of [['ordi',{width:1440,height:900}],['mobile',{width:390,height:844}]]) {
    const p = await b.newPage({ viewport: vp });
    await p.goto('https://zoomieskids.shop/?woo-share=' + encodeURIComponent(cle), { waitUntil: 'networkidle', timeout: 90000 });
    await p.goto('https://zoomieskids.shop/produit/cubes-magnetiques-de-construction-150-pieces/', { waitUntil: 'networkidle' });
    await p.click('button.single_add_to_cart_button, button:has-text("Ajouter au panier")'); await p.waitForTimeout(3000);
    await p.goto('https://zoomieskids.shop/commande/', { waitUntil: 'networkidle' }); await p.waitForTimeout(6000);
    const options = await p.$$eval('.wc-block-components-radio-control__option, .wc-block-checkout__payment-method label', e => e.map(x => x.innerText.trim().replace(/\s+/g,' ')).filter(Boolean));
    const iframes = p.frames().filter(f => /stripe/.test(f.url())).length;
    console.log(nom, 'options', JSON.stringify(options), 'iframes stripe', iframes);
    const zone = await p.$('.wc-block-checkout__payment-method, #payment-method');
    if (zone) { await zone.scrollIntoViewIfNeeded(); await p.waitForTimeout(1500); await zone.screenshot({ path: `${out}/paiement-${nom}.png` }); }
    await p.close();
  }
  await b.close();
})();

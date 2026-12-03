const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const out = process.argv[2];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:9400/produit/cubes-magnetiques-de-construction-150-pieces/', { waitUntil: 'networkidle' });
  await p.screenshot({ path: out + '/fiche.png', fullPage: true });
  await p.click('button.single_add_to_cart_button, .wc-block-components-product-add-to-cart-button, button:has-text("Ajouter au panier")');
  await p.waitForTimeout(2500);
  await p.screenshot({ path: out + '/tiroir.png' });
  await p.goto('http://127.0.0.1:9400/panier/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  await p.screenshot({ path: out + '/panier.png', fullPage: true });
  await p.goto('http://127.0.0.1:9400/commande/', { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  await p.screenshot({ path: out + '/commande.png', fullPage: true });
  await p.goto('http://127.0.0.1:9400/mon-compte/', { waitUntil: 'networkidle' });
  const ctx = p.context(); await ctx.clearCookies();
  await p.goto('http://127.0.0.1:9400/mon-compte/', { waitUntil: 'networkidle' });
  await p.screenshot({ path: out + '/compte.png', fullPage: true });
  await b.close();
})();

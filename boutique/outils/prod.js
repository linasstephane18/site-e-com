const { chromium } = require('playwright'); const fs=require('fs');
const code = fs.readFileSync('/home/user/site-e-com/scripts/menu-mobile.js','utf8').replace(/^\/\/.*$/gm,'').trim().replace(/^await /,'');
(async () => {
  const url = process.argv[2]; const out = process.argv[3];
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
  for (const [u,n] of [['/','accueil'],['/boutique/','boutique'],['/categorie-produit/bebe/','bebe'],['/produit/cubes-magnetiques-de-construction-150-pieces/','fiche'],['/a-propos/','a-propos'],['/contact/','contact']]) {
    await p.goto('https://zoomieskids.shop' + u + '?frais=3', { waitUntil: 'networkidle', timeout: 90000 }); await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/${n}-1440.png`, fullPage: true });
  }
  for (const [w,h] of [[390,844],[768,1024]]) for (const u of ['/','/boutique/']) {
    const m = await ctx.newPage(); await m.setViewportSize({ width: w, height: h });
    await m.goto('https://zoomieskids.shop' + u + '?frais=3', { waitUntil: 'networkidle', timeout: 90000 }); await m.waitForTimeout(800);
    if (w===390 && u==='/') await m.screenshot({ path: `${out}/accueil-390.png`, fullPage: true });
    const r = await m.evaluate(`(async()=>{ return ${code} })()`).catch(e=>({err:e.message}));
    console.log(w, u, typeof r === 'string' ? r.slice(0,300) : JSON.stringify(r).slice(0,300));
    await m.close();
  }
  await b.close();
})();

const { chromium } = require('playwright'); const fs=require('fs');
const code = fs.readFileSync('/home/user/site-e-com/scripts/menu-mobile.js','utf8');
(async () => { const b = await chromium.launch();
  for (const [w,h] of [[390,844],[768,1024],[1440,900]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('http://127.0.0.1:9400/', { waitUntil: 'networkidle' });
    const r = await p.evaluate(`(async()=>{ return ${code.replace(/^\/\/.*$/gm,'').trim().replace(/^await /,'')} })()`).catch(e=>'ERR '+e.message);
    console.log(w, JSON.stringify(r));
  } await b.close(); })();

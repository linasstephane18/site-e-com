const { chromium } = require('playwright');
(async () => { const [url,out]=process.argv.slice(2); const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:1000}});
 await p.goto(url,{waitUntil:'networkidle',timeout:90000});
 await p.goto('https://zoomieskids.shop/wp-admin/'+(process.argv[4]||'admin.php?page=wc-admin'),{waitUntil:'networkidle',timeout:90000}); await p.waitForTimeout(6000);
 await p.screenshot({path:out+'/'+(process.argv[5]||'wc-admin')+'.png',fullPage:true});
 console.log((await p.innerText('body')).replace(/\s+/g,' ').slice(0,1500)); await b.close(); })();

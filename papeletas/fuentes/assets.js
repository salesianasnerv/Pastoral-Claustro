// Genera iconos y og.jpg: node assets.js URL_DE_LA_PAGINA CARPETA_SALIDA
const {chromium}=require('playwright');
(async()=>{const [url,out]=process.argv.slice(2);const b=await chromium.launch();
const p=await b.newPage({viewport:{width:512,height:512}});await p.goto(url+'icono.html');await p.waitForTimeout(800);
for(const [n,s] of [['icon-512.png',400],['icon-maskable-512.png',300]]){await p.evaluate(s=>document.body.style.setProperty('--s',s+'px'),s);await p.screenshot({path:out+'/'+n})}
const q=await b.newPage({viewport:{width:1200,height:630}});await q.goto(url);await q.waitForTimeout(1200);await q.click('#bEjemplo');await q.waitForTimeout(800);
await q.addStyleTag({content:'.panel{display:none}main{grid-template-columns:1fr}.pagewrap{display:none}.prev{padding:18px 120px}header a{display:none}'});await q.waitForTimeout(300);
await q.screenshot({path:out+'/og.png'});await b.close()})();

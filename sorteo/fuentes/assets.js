const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const out=process.argv[2];
const p=await b.newPage({viewport:{width:512,height:512}});await p.goto('file:///home/user/sorteo/icono.html');await p.waitForTimeout(1200);
for(const [n,s] of [['icon-512.png',380],['icon-maskable-512.png',300]]){await p.evaluate(s=>document.body.style.setProperty('--s',s+'px'),s);await p.screenshot({path:out+'/'+n})}
await b.close();
const b2=await chromium.launch();const q=await b2.newPage({viewport:{width:1200,height:630}});
await q.goto('file:///home/user/sorteo/sorteo.html');await q.evaluate(()=>localStorage.setItem('sorteo-nervion-v1',JSON.stringify({hist:[{n:458,s:'0458',p:'x',t:''}],sonido:false,modo:'reels',titulo:'Sorteo'})));
await q.reload();await q.waitForTimeout(1200);
await q.evaluate(()=>{document.body.classList.add('proy');document.getElementById('prize').textContent='Rodillos · Ruleta · Bombo';document.getElementById('lastwin').remove();document.querySelector('.hbtns').remove();document.getElementById('sub').textContent='Del 0001 al 1000 · sin repetir premiados';});
await q.waitForTimeout(300);await q.screenshot({path:out+'/og.png'});await b2.close()})();

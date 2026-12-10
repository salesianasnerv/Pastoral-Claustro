const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [n,vp] of [['m1',{width:390,height:800}],['m2',{width:844,height:390}],['m3',{width:768,height:1024}]]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/user/sorteo/sorteo.html');await p.waitForTimeout(600);
await p.screenshot({path:n+'.png'});if(n==='m1'){await p.click('[data-m=wheel]');await p.waitForTimeout(300);await p.screenshot({path:'m1w.png'});await p.click('#go');await p.waitForTimeout(6200);await p.screenshot({path:'m1b.png'})}await p.close()}
console.log(errs);await b.close()})();

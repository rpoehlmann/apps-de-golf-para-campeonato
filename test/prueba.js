const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs');
(async()=>{const sv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync(require('path').join(__dirname,'../index.html')))}).listen(8123);
const b=await chromium.launch();const x=await b.newContext({viewport:{width:375,height:740},geolocation:{latitude:-33,longitude:-71,accuracy:4},permissions:['geolocation']});
const p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123');
const T=i=>p.textContent('#'+i);
console.log('demo',await T('f'),await T('c'),await T('b'),'overflow',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.click('#meas');const m=await p.locator('#map').boundingBox();await p.mouse.move(m.x+m.width/2,m.y+m.height*.5);await p.mouse.down();await p.mouse.move(m.x+m.width/2,m.y+m.height*.75);await p.mouse.up();console.log('drag',await T('c'),await T('shot'));
await p.fill('#tx','1: -32.99900, -71.0; -32.99910, -71.0');await p.click('#save');console.log(await T('msg'));
await p.click('#gps');await p.waitForTimeout(800);console.log('gps',await T('f'),await T('c'),await T('b'),await T('st'),await T('acc'));
await p.click('[data-m="2"]');console.log(await T('mk'),await p.inputValue('#tx'));
await p.reload();console.log('persist',await p.inputValue('#tx'));
await p.fill('#tx','1: hola');await p.click('#save');console.log(await T('msg'));
await b.close();sv.close()})()

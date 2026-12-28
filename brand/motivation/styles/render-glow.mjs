// node brand/motivation/styles/render.mjs [1 2 3 4]  -> out/glow-N.png and out/glow.jpg (still pictures only)
import http from 'http';import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const {chromium}=createRequire('/')('playwright');const root=path.resolve(import.meta.dirname,'../../..'),out=path.join(import.meta.dirname,'out');fs.mkdirSync(out,{recursive:true});
const type={'.html':'text/html','.js':'text/javascript'};const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const port=srv.address().port,b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const want=process.argv.slice(2).length?process.argv.slice(2):['1','2','3','4','5','6'];
await Promise.all(want.map(async s=>{const p=await b.newPage({viewport:{width:1000,height:1100}});p.on('pageerror',e=>console.log(s,String(e)));p.on('console',m=>m.type()==='error'&&console.log(s,m.text()));
 await p.goto(`http://localhost:${port}/brand/motivation/styles/glow.html?s=${s}`);await p.waitForFunction(()=>document.title==='done',null,{timeout:90000});await p.locator('canvas').screenshot({path:`${out}/glow-${s}.png`})}));
if([1,2,3,4,5,6].every(i=>fs.existsSync(`${out}/glow-${i}.png`))){const n=['A  LINE','B  SLIM','C  ATHLETE','D  BEAN','E  LANTERN','F  SLIM + SCARF'];const p=await b.newPage({viewport:{width:2400,height:1980}});const im=i=>'data:image/png;base64,'+fs.readFileSync(`${out}/glow-${i}.png`).toString('base64');
 await p.setContent(`<body style="margin:0;background:#f4f1ea;font:900 52px Montserrat,Arial;color:#1c1a1e"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:28px;padding:28px">${[1,2,3,4,5,6].map(i=>`<div><img src="${im(i)}" style="width:100%;border-radius:22px;display:block"><div style="padding:14px 8px 0">${n[i-1]}</div></div>`).join('')}</div>`);await p.locator('div').first().screenshot({path:`${out}/glow.jpg`,quality:88})}
await b.close();srv.close();

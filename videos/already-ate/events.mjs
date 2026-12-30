// seconds of everything that sounds -> out/events.json
import * as M from './motion.js';import fs from 'fs';const e={dur:M.DUR,...M.E,spins:M.SPINS,son:[],dad:[],bites:[],scr:[],ticks:[]};
const st=(F,L,run,x0,x1)=>{let c0=null,x_=null;for(let i=0;i<M.END*120;i++){const t=i/120,a=F(t);if(L==='son'&&!a.on){c0=null;continue}const m=a.x/a.s/run(a),c=Math.floor(m);if(c0!==null&&c!==c0&&Math.abs(a.x-x_)*120/370>.35)e[L].push([t,a.e??-1]);c0=c;x_=a.x}};st(M.son,'son',a=>a.e===0?.62:.58);st(M.dad,'dad',()=>.56);
let p=0;for(let t=0;t<M.END;t+=1/240){const m=Math.floor(M.hours(t)*2);if(m!==p&&t>.1){if(M.SPINS.some(([a,b])=>t>a-.05&&t<b+.05)||t>5.3&&t<6.25)e.ticks.push(t);p=m}}
for(const[a,b,per]of[[2.95,4.2,.44],[13.5,14.5,.46],[19.0,20.1,.6]])for(let t=a;t<b;t+=per)e.bites.push(t);for(let t=6.95;t<9.2;t+=.76)e.scr.push(t);e.eats=[];for(let t=M.E.eat;t<M.END-.6;t+=.65)e.eats.push(t);
fs.mkdirSync(import.meta.dirname+'/out',{recursive:true});fs.writeFileSync(import.meta.dirname+'/out/events.json',JSON.stringify(e));console.log(e.son.length,e.dad.length,e.ticks.length,e.eats.length);

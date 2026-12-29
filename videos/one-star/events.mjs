// film seconds of everything that sounds -> out/events.json
import * as M from './motion.js';import fs from 'fs';const F=M.film,e={dur:M.DUR,throws:M.TH.map(q=>F(q[0])),stars:M.TH.map(q=>F(q[0]+q[1])),cthrows:M.CT.map(q=>F(q[0])),clands:M.CT.map(q=>F(q[0]+q[1])),steps:[],crowd:[]};for(const[k,t]of Object.entries({...M.E,q1:M.QUIET[0][0],q2:M.QUIET[0][1],away:7.0,cloud1:15.0,turnback:20.0,shutting:20.8,down:23,burst1:35.7,yes:38,join:40.5}))e[k]=F(t);
let c0=null;for(let i=0;i<M.END*120;i++){const t=i/120,c=Math.floor(Math.abs(M.X(t)-(t>35?-100:0))/.62+.24);if(c0!==null&&c!==c0)e.steps.push([F(t),t>16&&t<19.3?1:0]);c0=c}
for(let t=39.4;t<46.6;t+=.21)e.crowd.push(F(t+.05*Math.sin(t*31)));
fs.mkdirSync(import.meta.dirname+'/out',{recursive:true});fs.writeFileSync(import.meta.dirname+'/out/events.json',JSON.stringify(e));console.log(JSON.stringify(e,(k,v)=>typeof v==='number'?+v.toFixed(2):v));

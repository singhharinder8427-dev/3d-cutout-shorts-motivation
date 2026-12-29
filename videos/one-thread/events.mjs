// film seconds of everything that sounds -> out/events.json
import * as M from './motion.js';import fs from 'fs';const F=M.film,e={dur:M.DUR,takes:M.TAKE.map(F),steps:[],turns:[],go:[]};for(const[k,t]of Object.entries({...M.E,q1:M.QUIET[0][0],q2:M.QUIET[0][1],girlsees:3.5,happy:6.6,pass0:20.0,look:23.0,hopeup:26.7,tallstep:25.4,slide:35.35,turn:34.5,two:45.4,go2:47.0,neck:50.4,crowd1:39.0,crowd2:39.5,crowd3:40.0}))e[k]=F(t);
let c0=null;for(let i=0;i<M.END*120;i++){const t=i/120,c=Math.floor(M.X(t)/.62+.24);if(c0!==null&&c>c0&&!(t>35&&t<38.1))e.steps.push(F(t));c0=c}
let p0=0;for(let t=14.9;t<19;t+=1/240){const p=Math.floor(M.phase(t)/(2*Math.PI)+.001);if(p>p0){e.turns.push(F(t));p0=p}}
fs.mkdirSync(import.meta.dirname+'/out',{recursive:true});fs.writeFileSync(import.meta.dirname+'/out/events.json',JSON.stringify(e));console.log(JSON.stringify(e,(k,v)=>typeof v==='number'?+v.toFixed(2):v));

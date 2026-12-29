// film seconds of everything that sounds -> out/events.json (story time = film time)
import * as M from './motion.js';import fs from 'fs';const e={dur:M.DUR,...M.E,q1:M.QUIET[0][0],q2:M.QUIET[0][1],his:[],hers:[],stars:M.SHS};
const steps=(F,run,off,a,b,out,face)=>{let u0=null;for(let i=a*120;i<b*120;i++){const t=i/120,x=F(t),v=(F(t+.02)-F(t-.02))/.04;const r=run(t,x),u=Math.floor((x*Math.sign(v||1))/r+off);if(u0!==null&&u!==u0&&Math.abs(v)>.25&&(!out.length||t-out[out.length-1]>.16))out.push(+t.toFixed(3));u0=u}};
steps(M.X,t=>t>34.2&&t<39.5?.95:.62,.3,0,25.5,e.his);steps(M.X,t=>t>34.2&&t<39.6?.95:.62,.3,34.2,50,e.his);steps(t=>M.girl(Math.min(t,19.3)).X,(t,x)=>.6*M.scOf(x),.3,0,19.2,e.hers);for(let u=19.8;u<22.5;u+=.5)e.hers.push(u);
e.his.push(45.28);fs.mkdirSync(import.meta.dirname+'/out',{recursive:true});fs.writeFileSync(import.meta.dirname+'/out/events.json',JSON.stringify(e));console.log(e.his.length,'steps of his,',e.hers.length,'of hers');

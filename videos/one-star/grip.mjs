// do hands meet what they pull, hold and catch? (run it before anybody looks at the film)
import * as M from './motion.js';const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),h=M.handOf,T=[];
M.TH.forEach(([t0],i)=>{const s=M.scale(t0);T.push([`throw ${i+1}: hand at the heart`,Math.max(0,t0-.70*s),t0-.62*s,t=>d(h(M.pose(t),'f'),M.heartOf(M.pose(t))),.14]);T.push([`throw ${i+1}: hand up when it leaves`,t0-.02,t0,t=>Math.max(0,M.heartOf(M.pose(t))[1]+.36-h(M.pose(t),'f')[1]),.02])});
T.push(['last spark: hand at the heart',30.1,30.2,t=>d(h(M.pose(t),'f'),M.heartOf(M.pose(t))),.14],['the child: two hands together',42.4,45.9,t=>d(h(M.kid(t),'f'),h(M.kid(t),'n')),.10],['climb: near hand on the snow',16.5,19,t=>{const q=h(M.pose(t),'n');return Math.max(0,q[1]-M.G(q[0])-.05)},.25]);
for(const[n,a,b,f,l]of T){let m=0,q=a;for(let t=a;t<=b;t+=.01){const v=f(t);if(v>m){m=v;q=t}}console.log(m<=l?'ok  ':'LOOK',n.padEnd(34),m.toFixed(3),'m at',q.toFixed(2))}

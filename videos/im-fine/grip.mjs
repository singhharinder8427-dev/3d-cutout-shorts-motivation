// hands and things (run it before anybody looks at the film)
import * as M from './motion.js';const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),h=M.handOf,P=t=>M.pose(t);
const T=[['cat food over the bowl',4.65,5.25,t=>Math.abs(h(P(t),'n')[0]-M.BOWL),.14],['cereal to his mouth',7.95,8.05,t=>d(h(P(t),'n'),[P(t).x+.10,1.18]),.14],['taps the phone on his knee',8.85,8.98,t=>d(h(P(t),'n'),[P(t).X+.38,.72]),.12],['hand on the door handle',39.6,40.2,t=>d(h(P(t),'f'),[-4.20,1.02]),.10],['lamp switch',26.95,27.1,t=>d(h(P(t),'f'),[.02,1.38]),.30],['friend in the sink',46.3,49.5,t=>Math.abs(h(M.friend(t),'n')[0]-1.80),.16]];
for(const[n,a,b,f,l]of T){let m=0,q=a;for(let t=a;t<b;t+=.02){const v=f(t);if(v>m){m=v;q=t}}console.log(m<=l?'ok  ':'LOOK',n.padEnd(28),m.toFixed(3),'m at',q.toFixed(2))}

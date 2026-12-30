// do the hands really meet what they hold?
import * as M from './motion.js';const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),h=M.handOf,HM=M.HM;
const w=t=>{const w=M.walker(t);return[[w.x-.04*w.sc,w.y+.86*w.sc],[w.x,w.y+.89*w.sc]]};
const T=[['his hand on the seat',0,20.6,t=>d(h(M.pose(t),'f'),M.seatAt(t)),.05],['both hands when he will not let go',20.72,21.2,t=>d(h(M.pose(t),'n'),M.seatAt(t)),.07],['his hands on the walker, near',38.5,44.4,t=>d(h(M.pose(t),'n'),w(t)[0]),.05],['his hands on the walker, far',38.5,44.4,t=>d(h(M.pose(t),'f'),w(t)[1]),.05],['her hand at his back',41.75,43.8,t=>{const B=M.pose(t);return d(h(M.girl(t),'n'),[B.x+Math.sin(B.lean)*78*M.U-.115,B.y+Math.cos(B.lean)*78*M.U])},.07],['her hands on the walker',46.15,46.85,t=>d(h(M.girl(t),'n'),w(t)[0]),.065]];
for(const[n,a,b,f,l]of T){let m=0,q=a;for(let t=a;t<b;t+=.02){const v=f(t);if(v>m){m=v;q=t}}console.log(m<=l?'ok  ':'LOOK',n.padEnd(36),m.toFixed(3),'m at',q.toFixed(2))}

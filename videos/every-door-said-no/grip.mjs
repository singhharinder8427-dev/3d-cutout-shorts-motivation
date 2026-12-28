// how far a hand is from the thing it holds, second by second (run it before the picture gate)
import * as M from './motion.js';const w=(t,s,p)=>{const P=M.pose(t),h=M.world(P,M.hand(P.raw,s));return Math.hypot(h[0]-p[0],h[1]-p[1])};
const run=(n,a,b,f)=>{let m=0,at=0;for(let t=a;t<=b;t+=.02){const d=f(t);if(d>m){m=d;at=t}}console.log(n.padEnd(22),'largest gap',m.toFixed(3),'at',at.toFixed(2))};
run('door handle',1.6,2.01,t=>w(t,'f',M.knobAt(t)));run('handle on wall',29.75,31.0,t=>{const h=M.HANDLE(t);return w(t,'f',[M.DX+.52,h[1]])});
for(const[a,b]of[[31.12,31.58],[31.72,32.19],[33.56,34.0],[34.46,34.88]])run('board '+a,a,b,t=>w(t,'f',M.gripAt(t).p));
run('sign',35.2,35.6,t=>{const s=M.SGN(t);const k=M.ss(35.24,35.44,t);return w(t,'f',[s[0]+M.mix(-.05,.14,k),s[1]+M.mix(.1,-.12,k)])});
for(const[h,x,y]of M.HITS){const q=M.hammer(h),a=q[2];console.log('hit',h,'head misses by',Math.hypot(q[0]-Math.cos(a)*.40-x,q[1]+Math.sin(a)*.40-y).toFixed(3))}
run('hammer taken',29.02,29.04,t=>{const q=M.hammer(29.01);return w(29.02,'n',q)});
run('small one',32.86,33.6,t=>{const Q=M.small(t),g=M.smallGrip(t);return Math.max(...['n','f'].map((s,i)=>{const h=M.hand(Q.raw,s);return Math.hypot(Q.X+h[0]*.66-g[i][0],h[1]*.66-g[i][1])}))});

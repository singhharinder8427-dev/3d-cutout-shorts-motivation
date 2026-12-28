import * as M from './motion.js';const D=180/Math.PI,B=[];let over=0,sink=0,hipv=0,l;const add=(k,t,v)=>{const b=B.find(b=>b.k===k&&t-b.b<.12);if(b){b.b=t;b.v=Math.max(b.v,v)}else B.push({k,a:t,b:t,v})};
for(let i=0;i<=M.DUR*60;i++){const t=i/60,P=M.pose(t),U=M.U,Q=M.faced(P);if(P.over>1.012)add('leg too short',t,P.over);
 const up=(h,s=0)=>[P.x+P.dir*(Math.sin(P.lean)*h+Math.cos(P.lean)*s)*U,P.y+(Math.cos(P.lean)*h-Math.sin(P.lean)*s)*U],q=P.lean+P.head,nk=up(130,2),hd=[nk[0]+P.dir*(Math.sin(q)*54+Math.cos(q)*8)*U,nk[1]+(Math.cos(q)*54-Math.sin(q)*8)*U];
 const pts=[['hip',[P.x,P.y],24],['chest',up(94),34],['head',hd,45]];for(const f of['N','F']){const k=M.knee([P.x,P.y],Q[f]);pts.push(['knee',[P.x+(k[0]-P.x)*P.dir,k[1]],17.5],['ankle',[P[f].x,P[f].y],12.5],['toe',[P[f].x+P.dir*Math.cos(P[f].a)*M.FOOT,P[f].y+Math.sin(P[f].a)*M.FOOT],9.5])}
 for(const[s,a]of[[-20,P.arms[0]],[13,P.arms[1]]]){const o=up(107,s),e=[o[0]+P.dir*Math.sin(a[0]/D)*58*U,o[1]-Math.cos(a[0]/D)*58*U],h=[e[0]+P.dir*Math.sin((a[0]+a[1])/D)*60*U,e[1]-Math.cos((a[0]+a[1])/D)*60*U];pts.push(['elbow',e,13.5],['hand',h,15])}
 for(const[n,p,r]of pts){const g=p[1]-r*U;if(g<-.012)add(n+' under floor',t,-g*100);const w=p[0]+r*U-M.doorX(t);if(t<21.15&&w>.02)add(n+' in door',t,w*100)}
 if(l&&Math.abs(P.y-l.y)*60>2.2)add('hip jerk',t,Math.abs(P.y-l.y)*60);if(l&&Math.abs(P.x-l.x)*60>4)add('hip x jump',t,Math.abs(P.x-l.x)*60);if(l)hipv=Math.max(hipv,Math.abs(P.y-l.y)*60);l=P}
const a=M.pose(0),b=M.pose(30);console.log('loop x',(b.x-a.x-M.X2).toFixed(3),'feet',(b.N.x-a.N.x-M.X2).toFixed(3),'max hip speed',hipv.toFixed(2),'start x',a.x.toFixed(2),'run from',M.pose(27.72).x.toFixed(2));
B.sort((x,y)=>x.a-y.a);for(const x of B)console.log(x.k.padEnd(18),x.a.toFixed(2),'-',x.b.toFixed(2),x.v.toFixed(2));

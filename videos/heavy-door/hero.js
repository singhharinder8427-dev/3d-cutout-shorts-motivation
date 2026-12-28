// Copy of kit/glow-heart/hero.js with more faces (set brows, gasp, grit, grin, blink). Draws the flat Glow Heart for one pose from motion.js. Units: 1 = U metres, origin at the hips, y down.
import {U,TH,SH,FOOT,knee,mix,ss} from './motion.js';
const N=x=>x.toFixed(1),D=Math.PI/180;
const seg=(a,b,r,q)=>{const t=Math.atan2(b[1]-a[1],b[0]-a[0]),d=Math.hypot(b[0]-a[0],b[1]-a[1])||.01,k=Math.acos(Math.max(-1,Math.min(1,(r-q)/d))),P=(c,R,s)=>[c[0]+R*Math.cos(t+s*k),c[1]+R*Math.sin(t+s*k)],A=P(a,r,1),B=P(b,q,1),C=P(b,q,-1),E=P(a,r,-1);return`M${A.map(N)}L${B.map(N)}A${q} ${q} 0 0 0 ${C.map(N)}L${E.map(N)}A${r} ${r} 0 ${r>q?1:0} 0 ${A.map(N)}Z`};
const part=(ds,fill,ink)=>`<g stroke="${ink}" stroke-width="7" stroke-linejoin="round" fill="${ink}">${ds.map(d=>`<path d="${d}"/>`).join('')}</g><g fill="${fill}">${ds.map(d=>`<path d="${d}"/>`).join('')}</g>`;
const hex=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('');
export function hero(P,ropes){
 const g=Math.min(1,Math.max(0,P.glow)),dk=1-g,C={near:hex('#6fa3ff','#4b68a8',dk),far:hex('#3a5fae','#293f74',dk),ink:'#0b1126',scarf:hex('#ff7a3d','#b85a3c',dk),scarf2:hex('#c9532a','#7d3b2c',dk),heart:hex('#a5622f','#ffe08a',g),eye:'#ffffff'};
 const u=p=>[(p[0]-P.x)/U,-(p[1]-P.y)/U],up=(h,s=0)=>[Math.sin(P.lean)*h+Math.cos(P.lean)*s,-Math.cos(P.lean)*h+Math.sin(P.lean)*s],go=(a,ang,l)=>[a[0]+Math.sin(ang)*l,a[1]+Math.cos(ang)*l];
 const leg=f=>{const k=u(knee([P.x,P.y],f)),a=u([f.x,f.y]),t=u([f.x+Math.cos(f.a)*FOOT,f.y+Math.sin(f.a)*FOOT]);return[seg([0,0],k,23,17.5),seg(k,a,17.5,12.5),seg(a,t,12.5,9.5)]};
 const arm=([s,e],sh)=>{s*=D;e*=D;const a=go(sh,s,58),b=go(a,s+e,52);return[seg(sh,a,15.5,13.5),seg(a,b,13.5,11.5),seg(b,go(b,s+e,8),15.5,15)]};
 const T=122,nk=up(T+8,2),ht=up(T-38,20),sn=up(T-15,-20),sf=up(T-15,13),q=P.lean+P.head,hd=[nk[0]+Math.sin(q)*54+Math.cos(q)*8,nk[1]-Math.cos(q)*54+Math.sin(q)*8];
 const rope=(r,w)=>{const p=r.map(u),n=p.length,L=[],R=[];p.forEach((c,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*(.62+.5*i/(n-1));L.push([c[0]-dy/l*h,c[1]+dx/l*h]);R.push([c[0]+dy/l*h,c[1]-dx/l*h])});
  const cur=Q=>Q.slice(1).map((b,i)=>{const a=Q[i],z=Q[Math.max(0,i-1)],d=Q[Math.min(Q.length-1,i+2)];return`C${N(a[0]+(b[0]-z[0])/6)} ${N(a[1]+(b[1]-z[1])/6)} ${N(b[0]-(d[0]-a[0])/6)} ${N(b[1]-(d[1]-a[1])/6)} ${N(b[0])} ${N(b[1])}`}).join('');R.reverse();return`M${L[0].map(N)}${cur(L)}L${R[0].map(N)}${cur(R)}Z`};
 const heart='M0 13C-20 -1 -15 -15 -7 -14C-3 -14 0 -10 0 -8C0 -10 3 -14 7 -14C15 -15 20 -1 0 13Z',hs=mix(.72,1.2,g)*(1+.25*Math.max(0,P.glow-1.05)),lid=P.s,sm=(1-2*ss(.15,.75,P.s))*(1-.85*(P.set||0));
 const set=P.set||0,op=1-.92*(P.blink||0),gp=P.gasp||0,gr=P.grit||0,gn=P.grin||0;
 const eye=(x,rx,ry,d)=>{const e=Math.max(lid,set),in_=(set>lid?-1:1)*-3.4*d*Math.min(1,e*1.5),by=set>lid?-11:-13;return`<ellipse cx="${x}" cy="${N(-3+lid*4)}" rx="${N(rx*(1+.12*gp))}" ry="${N(Math.max(1.3,ry*(1-.4*lid)*(1-.15*set)*(1+.18*gp)*op))}"/>`+(e>.05?`<path d="M${x-7} ${N(by-in_*-1)}L${x+6} ${N(by+in_*-1)}" fill="none" stroke="${C.ink}" stroke-width="3.6" stroke-linecap="round" opacity="${Math.min(1,e*2).toFixed(2)}"/>`:'')};
 const mouth=gp>.05?`<ellipse cx="23" cy="20" rx="${N(3+4*gp)}" ry="${N(2+7*gp)}"/>`:gr>.05?`<rect x="${N(23-10)}" y="${N(18-4*gr)}" width="20" height="${N(2+8*gr)}" rx="3"/><path d="M16.5 ${N(18-3*gr)}V${N(19+3*gr)}M23 ${N(18-3*gr)}V${N(19+3*gr)}M29.5 ${N(18-3*gr)}V${N(19+3*gr)}" stroke="${C.near}" stroke-width="1.6"/>`:gn>.05?`<path d="M11 ${N(15-gn)}Q23 ${N(18+1*gn)} 34 ${N(14-gn)}Q${N(32)} ${N(18+13*gn)} 22 ${N(18+13*gn)}Q13 ${N(18+12*gn)} 11 ${N(15-gn)}Z"/>`:`<path d="M12 ${N(18-3*sm)}Q23 ${N(18+5*sm)} 33 ${N(18-4*sm)}" fill="none" stroke="${C.eye}" stroke-width="3.4" stroke-linecap="round"/>`;
 return`${part(leg(P.F),C.far,C.ink)}${part(arm(P.arms[1],sf),C.far,C.ink)}${part([rope(ropes[1],8.5)],C.scarf2,C.ink)}
 ${part([seg(up(2),up(T-28),24,34),seg(up(T-28),up(T-10),34,24),seg(up(T-10),nk,13,12),...leg(P.N)],C.near,C.ink)}
 <circle cx="${N(ht[0])}" cy="${N(ht[1])}" r="${N(68*P.glow+6)}" fill="url(#g)" opacity="${N(.3+.7*g)}"/><path d="${heart}" fill="${C.heart}" transform="translate(${N(ht[0])} ${N(ht[1])}) rotate(${N(P.lean/D)}) scale(${N(hs*10)/10})"/>
 <circle cx="${N(hd[0])}" cy="${N(hd[1])}" r="44" fill="${C.near}" stroke="${C.ink}" stroke-width="3.5"/>
 <g transform="translate(${hd.map(N)}) rotate(${N((q*.8-.1)/D)})" fill="${C.eye}">${eye(13,5.4,8.5,-1)}${eye(31,4.6,8.2,1)}${mouth}</g>
 ${part([rope(ropes[0],9.5)],C.scarf,C.ink)}${part([seg(up(T+5,-19),up(T+5,20),12.5,12.5)],C.scarf,C.ink)}${part(arm(P.arms[0],sn),C.near,C.ink)}`}
export const defs='<defs><radialGradient id="g"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset=".45" stop-color="#ff9a3c" stop-opacity=".32"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs>';

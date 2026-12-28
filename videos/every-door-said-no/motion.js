// "Every Door Said No" in numbers. Metres, y up, floor at 0. The hallway is seen from the side, doors face us, he runs left to right; after the great slam he faces left.
import {C,act,full,reach,set,S0,hand,world,neck,track,ss,mix,cl,gait as step,U,TH,SH,FOOT} from '../../kit/flat2d/people.js';import {ropes as scarf} from '../../kit/flat2d/scarf.js';export {ss,mix,cl,U,world,hand,neck,track};
const A=.056,D=Math.PI/180,PI=Math.PI,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t)),sin=Math.sin,cos=Math.cos;export {bump};
export const FPS=30,END=43.6;
export const E={grab:1.72,slam1:1.92,brk:2.02,sign:2.5,look:2.95,tug:3.42,push:5.7,kick:8.3,s1:10.3,s2:10.88,s3:11.46,floor:12.18,sit:14.5,see:15.4,stand:16.25,open:17.6,slam:20.0,land:20.88,cover:21.7,out:22.3,glow:23.35,grip:23.95,snap:25.5,on:26.0,beat:26.9,burst:27.75,pick:29.3,wallh:29.75,h1:30.95,h2:31.55,h3:32.15,drop:32.4,lift:32.85,give:33.6,h4:33.98,h5:34.85,h6:35.58,edge:35.8,open2:36.4,turn:38.0,through:39.4,text:40.9};
const SP=track([[0,1],[1.85,1],[1.95,.45],[2.15,.6],[2.5,1.1],[3.6,1.1],[8.15,1.05],[8.3,.6],[8.5,1.1],[11.36,.95],[11.5,.6],[11.75,1.1],[13,1.15],[17,1.1],[19.9,1.05],[20.02,.35],[20.3,.42],[20.8,.95],[22.3,1],[24.9,1.05],[25.4,.9],[26,.9],[27.6,1.05],[27.78,.5],[28.1,1.05],[30.6,1.05],[31,.9],[35.5,.9],[36.35,.95],[36.5,.45],[36.8,.6],[37.2,1.05],[41,1.05],[50,1]]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
// ---- where he is
const V0=track([[0,2.5],[1.25,2.5],[1.7,.9],[1.9,.2],[1.99,-4.6],[2.14,-3.6],[2.45,0],[2.8,.62],[3.3,.5],[3.5,.12],[3.9,.12],[4.4,2.9],[5.25,2.7],[5.68,0],[6.2,0],[6.55,.3],[6.9,0],[7.6,-.42],[8.24,-.3],[8.36,-3.2],[8.55,-2.2],[8.95,0],[9.15,0],[9.55,3.3],[11.1,3.4],[11.5,3.0],[11.86,0],[12.8,0],[13.15,2.9],[13.9,2.4],[14.5,0],[16.3,0],[16.7,1.3],[17.3,1.4],[17.8,3.0],[19.1,2.9],[19.7,1.0],[19.98,.4],[20.06,5.6],[20.5,5.6],[20.9,2],[21.15,0],[60,0]]);
const Sn=600,ac=[0];for(let i=1;i<=22*Sn;i++)ac.push(ac[i-1]+V0((i-.5)/Sn)/Sn);const X0=t=>{const i=Math.max(0,Math.min(t,21.9))*Sn,a=i|0;return mix(ac[a],ac[a+1],i-a)};
export const XL=X0(21.5),DX=XL-1.18;                                          // where he lands; the middle of the bare wall
const XB=track([[28.4,XL],[29.3,DX+1.0],[29.7,DX+.97],[30.9,DX+.97],[31.12,DX+1.08],[31.46,DX+.78],[31.58,DX+.78],[31.72,DX+.90],[32.05,DX+.39],[32.25,DX+.39],[32.7,DX+.44],[33.2,DX+.42],[33.55,DX+.32],[33.85,DX+.39],[34.02,DX+.39],[34.42,DX+1.20],[34.47,DX+1.20],[34.74,DX+.88],[34.92,DX+.88],[35.16,DX+1.30],[35.22,DX+1.30],[35.44,DX+.72],[35.7,DX+.72],[35.98,DX+1.0],[36.35,DX+.97],[36.75,DX+.66],[37.3,DX+1.0],[39.4,DX+1.0],[40.35,DX+.36],[60,DX+.36]]);
export const X=t=>t<28.4?X0(t):XB(t),dir=track([[0,1],[20.0,1],[20.03,-1],[60,-1]]);const V=t=>(X(t+.02)-X(t-.02))/.04;
// ---- the doors: h = hinge x (on the right), w = width, H = height, a(t) = angle: 0 shut, 90 pointing at us
const sweep=(t0,a0,d=.17)=>t=>t<t0?a0:a0*(1-ss(0,d,t-t0)**1.4)+(t>t0+d?1.6*Math.exp(-(t-t0-d)*9)*Math.abs(sin((t-t0-d)*30)):0);
const W1=1.12,w2=1.15,h1=X0(E.grab)+.34,e2=t=>X0(t)+.37,h2=e2(5.7)+cos(52*D)*w2;
export const DOORS=[{n:1,h:h1,w:W1,H:2.3,a:sweep(E.slam1,103)},{n:2,h:h2,w:w2,H:2.3,a:t=>t<5.7?mix(96,52,ss(4.7,5.7,t)):t<E.kick?Math.acos(cl((h2-e2(t))/w2,-1,1))/D:sweep(E.kick,Math.acos(cl((h2-e2(E.kick))/w2,-1,1))/D,.09)(t)},
 ...[E.s1,E.s2,E.s3].map((s,i)=>({n:3+i,h:X0(s)+.34+1.0,w:1.0,H:2.2,a:sweep(s-.10,104,.14)}))];
export const NAIL=[h1-W1-.44,1.62],knobAt=t=>{const d=DOORS[0],a=d.a(t)*D,u=.9;return[d.h-cos(a)*u*d.w,1.02+(1.02/d.H*.13-.05)*sin(a)*u]};                         // the sign's nail; the handle on a door: part of the width, height
export const SEAT=X0(14.8)+.02,CHAIRS=[-1.8,-.9,0,.92],SMALL=SEAT+1.95;    // the empty chair is number 2
export const GD={x:X0(19.95)-.34,w:3.1,H:5.0,a:t=>t<E.slam-.1?86*ss(E.open,19.5,t):86*(1-ss(-.10,.035,t-E.slam))},PIL=XL+.62;
// ---- his own door: hinge on the left, opens away from us
export const OWN={h:DX-.60,w:1.2,H:2.16,a:t=>74*ss(E.open2,E.open2+.55,t)**.8+3*bump(36.9,37.0,37.1,37.4,t)},KN=[DX+.40,1.02];
const G0=t=>.13*ss(39.7,40.0,t);
function gait(t){const s=dir(t)<0?-1:1,x=s*(X(t)-(t<25?0:DX)),vv=s*V(t),v=cl(Math.abs(vv)/2.6),RUN=t<25?.8:.46,PH=.35,u=x/RUN+PH,duty=mix(.64,.44,v),foX=n=>(n+.5-PH)*RUN-.05;
 const f=o=>{const c=(u-o)/2,k=Math.floor(c),p=c-k,j=2*k+o,roll=(n,h)=>{const a=h*50*D,tx=foX(n)+FOOT;return[tx-cos(a)*FOOT-x,A+sin(a)*FOOT,-a/D]};if(p<duty)return[...roll(j,ss(duty*.55,duty,p)),p];const q=(p-duty)/(1-duty),e=ss(-.05,1,q),z=roll(j,1);return[mix(z[0],foX(j+2)-x,e),mix(z[1],A,ss(0,.72,q))+(.09+.13*v)*sin(PI*q**.85)**1.1,mix(z[2],0,ss(.3,.92,q)),p]};
 const N=f(0),F=f(1),R=(TH+SH)*.985;let hy=mix(.745,.69,v)+.03*v*Math.abs(sin(PI*(u-.35)));for(const q of[N,F])if(q[3]<duty)hy=Math.min(hy,q[1]+Math.sqrt(Math.max(.05,R*R-q[0]*q[0])));
 const am=mix(4,42,v),a=q=>{const w=q*6.283;return[-am*cos(w)-5*v,mix(14,80,v)+14*v*cos(w+3.1)]},n=a(N[3]),g=a(F[3]);return[0,hy,mix(2,15,v),-3*v,n[0],n[1],g[0],g[1],N[0],N[1],N[2],F[0],F[1],F[2]]}
// ---- moving things of the last part: boards, handle, hammer. keys [time, x, y, turn]; between keys a smooth move, with a bow of height b
const mv=K=>t=>{if(t<=K[0][0])return K[0].slice(1,4);for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const a=K[i],b=K[i+1],k=(b[5]?cl:ss)(...(b[5]?[(t-a[0])/(b[0]-a[0])]:[a[0],b[0],t])),q=(t-a[0])/(b[0]-a[0]);return[mix(a[1],b[1],k),mix(a[2],b[2],k)+(b[4]||0)*4*q*(1-q),mix(a[3],b[3],k)]}return K[K.length-1].slice(1,4)};
const GX=GD.x,TS0=E.slam+.05,b3=(bx,by,f)=>[bx-cos(f)*.94,by+sin(f)*.94,PI/2-f];export const CLAD=GX+1.98; // where the cladding begins
const m3=mv([[TS0,CLAD+.86,1.12,0],[21.6,DX+.02,.40,-1.20,1.2,1],[31.72,DX+.02,.40,-1.20],[32.05,DX-.38,.98,-.02],[E.drop,DX-.38,.98,-.02],[32.68,DX-.84,.07,PI/2,.05,1]]);
export const BOARDS=[ // w, h, path. In place they stand upright
 {w:.38,h:2.14,at:mv([[TS0,CLAD+.20,1.24,0],[21.2,DX+.43,1.07,-.07,.9,1],[E.h1-.02,DX+.43,1.07,-.07],[E.h1+.05,DX+.40,1.09,0]])},
 {w:.40,h:2.0,at:mv([[TS0+.02,CLAD+.52,1.18,0],[21.4,DX+.18,.46,-1.10,1.3,1],[31.12,DX+.18,.46,-1.10],[31.46,DX+.01,1.02,.015]])},
 {w:.37,h:1.88,at:t=>{if(t<E.lift)return m3(t);const f=t<E.give?mix(0,50*D,ss(E.lift,33.35,t)):mix(50*D,PI/2+.01,ss(E.give,33.87,t));return b3(DX+mix(.10,-.38,ss(E.give,33.87,t)),mix(.07,.04,ss(E.give,33.87,t)),f)}},
 {w:1.1,h:.19,cross:1,at:mv([[TS0+.05,CLAD+.62,2.36,0],[21.5,DX+.80,.57,PI/2+.05,1.1,1],[34.45,DX+.80,.57,PI/2+.05],[34.74,DX+.0,.62,.05]])}];
export const PLACED=[E.h1,31.46,33.87,34.74];
// who holds what: board, from, in place, let go, grip on the board at the start and in place
const CARRY=[[1,31.12,31.46,31.58,[.15,.62],[.15,.02]],[2,31.72,32.05,32.19,[.13,.62],[.13,.02]],[2,33.55,33.87,34.02,[-.10,-.17],[.13,.12]],[3,34.45,34.74,34.9,[.36,.04],[.46,-.03]]];
export const gripAt=t=>{for(const[i,a,b,c,g0,g1]of CARRY)if(t>a-.10&&t<c+.07){const k=ss(a,b,t),[x,y,q]=BOARDS[i].at(t),g=[mix(g0[0],g1[0],k),mix(g0[1],g1[1],k)];return{p:[x+g[0]*cos(q)-g[1]*sin(q),y+g[0]*sin(q)+g[1]*cos(q)],w:ss(a-.10,a,t)*(1-ss(c,c+.07,t)),i,on:t>=a&&t<=c}}return null};
export const smallGrip=t=>{const f=t<E.give?mix(0,50*D,ss(E.lift,33.35,t)):50*D,s=[1.02,.84];return s.map(q=>[DX+.10-cos(f)*q-.03,.09+sin(f)*q-.09*ss(0,.5,f)])};
export const HANDLE=t=>{if(t<20.9)return null;if(t<22.15){const k=ss(20.95,22.1,t);return[mix(XL-.38,DX+.52,k),.055,-k*9]}if(t<E.pick)return[DX+.52,.055,-9];return[mix(DX+.52,KN[0]+.03,ss(E.pick,E.wallh,t))-.03*ss(E.h1-.02,E.h1+.05,t),mix(.055,KN[1],ss(E.pick,E.wallh,t)),mix(-9,-2*PI,ss(E.pick,E.wallh,t))]};
const HIT=[[E.h1,KN[0],KN[1]+.17],[E.h2,DX+.02,1.50],[E.h3,DX-.36,1.48],[E.h4,DX-.36,1.52],[E.h5,DX+.10,.70],[E.h6,DX+.12,1.60]],HA=-14;export const HITS=HIT;
// the hammer: a broken lamp with its iron foot. It leans by the pillar, his near hand takes it, swings it, lets it fall
const REST=[DX+1.32,.58],TAKE=30.55,LETGO=35.86;
const ham=t=>{const lr=[X(t)-REST[0],REST[1],-78];let q=lerp(lr,[.10,.84,55],ss(TAKE,TAKE+.16,t)),any=0;for(const[h,x,y]of HIT){const w=t<h?ss(h-.36,h-.17,t):1-ss(h+.05,h+.22,t),k=t<h?1-ss(h-.10,h,t)**2:0,lx=X(t)-x-.40*cos(HA*D),hp=[lx,y-.40*sin(HA*D),HA],up=[-.16,Math.min(1.42,y+.24),140];if(w>0)q=lerp(q,lerp(hp,up,k),w)}return q};
const hmv=mv([[TS0,CLAD+1.2,.9,-90],[21.5,REST[0],REST[1],-78+360,1.3,1],[TAKE,REST[0],REST[1],-78+360]]);
export const hammer=t=>{if(t<TS0)return null;if(t<TAKE){const q=hmv(t);return[q[0],q[1],q[2]*D]}if(t<LETGO){const q=pose(t),h=world(q,hand(q.raw,'n'));return[h[0],h[1],ham(t)[2]*D]}const q=pose(LETGO),h=world(q,hand(q.raw,'n')),u=t-LETGO,T=Math.sqrt((h[1]-.05)/4.9),k=cl(u/T);return[h[0]+.12*k,h[1]-(h[1]-.05)*k*k,mix(ham(LETGO)[2],178,k)*D]};export const HOLD=[TAKE,LETGO];
// ---- his poses
const loc=(t,x,y)=>[(x-X(t))*(dir(t)<0?-1:1),y-G0(t)];
const Z={
 want:t=>{const k=knobAt(t);return reach(set(S0,{hx:.05,hy:.70,lean:16,head:-4,ns:40,ne:40}),'f',k[0]-X(t)-.03,k[1])},
 fling:t=>set(S0,{hx:-.05,hy:.66,lean:-26,head:10,ns:60,ne:26,fs:78,fe:16,nx:.34,ny:.13,na:18,fx:-.20}),
 look:t=>reach(set(S0,{hy:.735,lean:3,head:7,ns:6,ne:14,nx:.1,fx:-.1}),'f',.34,1.16),
 tug:t=>{const w=.045*Math.abs(sin((t-3.42)*13))*bump(3.47,3.57,3.85,3.95,t);return reach(set(S0,{hy:.72,lean:8,head:4,nx:.16,fx:-.15,fs:14,fe:30}),'n',.27+w,.86+w)},
 shove:t=>{const s=.012*sin(t*31)*ss(5.9,6.4,t),p=set(S0,{hx:-.04,hy:.60+s,lean:33+2*sin(t*5),head:-2,nx:-.44,na:-16,fx:-.10});p[8]-=.0;reach(p,'n',.36,.84);return reach(p,'f',.37,1.12)},
 seatd:t=>set(S0,{hx:0,hy:.165,lean:-24+16*ss(8.75,9.05,t),head:12,ns:-30,ne:10,fs:40,fe:20,nx:.60,ny:.07,na:24,fx:.54,fy:.1,fa:30}),
 up:t=>set(S0,{hx:.05,hy:.44,lean:42,head:-8,ns:30,ne:50,fs:60,fe:40,nx:.26,fx:-.26,fa:-24,fy:A+.03}),
 dive:t=>set(S0,{hx:.05,hy:.55,lean:62,head:-34,ns:-60,ne:14,fs:104,fe:2,nx:-.52,ny:.34,na:-60,fx:-.62,fy:.26,fa:-66}),
 prone:t=>{const h=bump(11.98,12.1,12.15,12.19,t);return set(S0,{hx:0,hy:.14,lean:80,head:mix(-34,-20,ss(11.8,12.1,t))+14*bump(12.17,12.2,12.4,12.6,t),ns:-74,ne:8,fs:92+52*h,fe:4+34*h,nx:-.72,ny:.1,na:-62,fx:-.71,fy:.105,fa:-62})},
 weary:t=>set(S0,{lean:13,head:20,ns:4,ne:8,fs:0,fe:8}),
 half:t=>{const k=ss(14.5,15.2,t)*.75+.05*sin(t*2.2);return set(S0,{hx:mix(-.02,-.10,k),hy:mix(.72,.60,k),lean:mix(12,24,k),head:mix(18,6,ss(15.2,15.6,t)),ns:12,ne:30,fs:20,fe:34,nx:.16,fx:.04})},
 rise:t=>set(S0,{hy:.752,lean:-3,head:mix(10,-2,ss(16.3,16.8,t)),ns:6,ne:26,fs:4,fe:22,nx:.08,fx:-.08}),
 down:t=>set(S0,{lean:7,head:30,ns:6,ne:20,fs:4,fe:18}),
 arms:t=>set(S0,{lean:1,head:-14,ns:68+6*sin(t*7),ne:14,fs:104+6*sin(t*7+1),fe:4}),
 foot:t=>set(S0,{hx:.02,hy:.74,lean:-2,head:-12,ns:70,ne:10,fs:108,fe:0,nx:.34,ny:.36,na:14,fx:-.06}),
 blast:t=>set(S0,{hx:0,hy:.62,lean:-34-14*ss(20.1,20.7,t),head:20,ns:92,ne:10,fs:112,fe:6,nx:.56,ny:.62,na:36,fx:.42,fy:.44,fa:20}),
 slump:t=>{const l=bump(20.88,20.95,21.0,21.3,t);return set(S0,{hx:0,hy:.135,lean:-15-8*l,head:mix(8,42,ss(21.2,21.7,t))-10*l,ns:-8,ne:10,fs:22,fe:12,nx:mix(.52,.36,ss(21.2,21.65,t)),fx:mix(.46,.29,ss(21.2,21.65,t))})},
 hold:t=>{const p=Z.slump(22),s=SGN(t),k=ss(E.grip,24.35,t);p[3]=mix(42,24,ss(26,26.6,t))-6*bump(24.4,24.6,24.8,25,t);if(k>0){const r=.285,a=s[2],q=[[cos(a)*r,sin(a)*r],[-cos(a)*r,-sin(a)*r]],n=[...p];const L=(d)=>loc(t,s[0]+d[0],s[1]+d[1]);reach(n,'n',...L(q[0]));reach(n,'f',...L(q[1]));return lerp(p,n,k)}return p},
 wake:t=>{const p=set(S0,{hx:-.02,hy:.41,lean:14,head:mix(24,-14,ss(28.5,28.8,t))+16*ss(28.95,29.1,t),nx:.24,fx:-.33,fy:.115,fa:-58,ns:20,ne:40,fs:30,fe:20});const s=SGN(t);return reach(p,'n',...loc(t,s[0]+.18,s[1]+.05))},
 get:t=>{const h=HANDLE(t);return reach(set(S0,{hx:-.05,hy:mix(.42,.735,ss(29.35,29.75,t)),lean:mix(52,8,ss(29.35,29.75,t)),head:-4,nx:.18,fx:-.20,fa:mix(-20,0,ss(29.4,29.7,t)),fy:A+mix(.03,0,ss(29.4,29.7,t)),ns:14,ne:30}),'f',...loc(t,h[0]+.04,h[1]))},
 idea:t=>{const h=HANDLE(t),q=ham(t),k=ss(30.36,TAKE,t),p=set(S0,{hy:mix(.742,.64,bump(30.36,TAKE,TAKE+.05,30.8,t)),lean:mix(8,-2,ss(29.9,30.3,t))-2*k,head:mix(4,-6,ss(29.9,30.3,t))+10*k,nx:.15,fx:-.15,ns:8,ne:22});reach(p,'f',...loc(t,KN[0]+.12,h[1]-.02));if(k>0){const n=[...p];reach(n,'n',q[0],q[1]);return lerp(p,n,k)}return p},
 build:t=>{const h=ham(t),G=gripAt(t);let p=set(S0,{hx:.02,hy:.72,lean:12,head:-2,nx:.20,fx:-.20});p[3]+=16*bump(32.75,33.0,33.5,33.75,t);
  let L=null,w=0;if(t<E.h1+.1){L=loc(t,KN[0]+.12,KN[1]-.02);w=1-ss(E.h1+.01,E.h1+.1,t)}else if(G){L=loc(t,...G.p);w=G.w}else if(t>35.02&&t<35.8){const s=SGN(t);L=loc(t,s[0]+mix(-.05,.14,ss(35.24,35.44,t)),s[1]+mix(.10,-.12,ss(35.24,35.44,t)));w=ss(35.02,35.18,t)*(1-ss(35.66,35.8,t))}
  const lo=L?w*(1-ss(.45,1.0,L[1])):0,far=L?w*ss(.42,.62,L[0]):0;const dp=L?w*(1-ss(.2,.5,L[1])):0;p[1]-=.17*lo+.15*dp;p[2]+=22*lo+9*far+16*dp;reach(p,'n',h[0],h[1]);if(L){const n=[...p];reach(n,'f',...L);n[6]=n[6];p=lerp([...p.slice(0,6),16,40,...p.slice(8)],n,w)}else{p[6]=16;p[7]=40}return p},
 proud:t=>set(S0,{hy:.75,lean:-6,head:-6,ns:-22,ne:58,fs:-14,fe:62,nx:.13,fx:-.13}),
 press:t=>{const a=OWN.a(t)*D,kx=OWN.h+(KN[0]-OWN.h)*cos(a),p=set(S0,{hx:.05,hy:.69,lean:22,head:-6,nx:.24,fx:-.28,fa:-14}),k=1-ss(36.6,36.8,t);reach(p,'f',...lerp([.42,1.1],loc(t,kx+.06,KN[1]),k));return reach(p,'n',.42,1.16)},
 awe:t=>{const k=ss(37.5,37.9,t),g=ss(39.0,39.3,t);return set(S0,{hy:.748,lean:mix(-9,3,k)-6*g,head:mix(-10,22,k)-14*g,ns:mix(40,8,k),ne:mix(20,24,k),fs:mix(56,6,k)+22*g,fe:mix(18,20,k)+20*g,nx:.12,fx:-.12})},
 call:t=>set(S0,{hy:.748,lean:-2,head:9+2*sin(t*1.6),ns:4,ne:14,fs:44+4*sin(t*1.7),fe:10,nx:.11,fx:-.11})};
const L=[[1.3,2.03,.3,.05,Z.want,0],[2.02,2.62,.07,.35,Z.fling,1],[2.7,3.42,.28,.22,Z.look,0],[3.38,3.98,.18,.25,Z.tug,0],[5.6,8.3,.22,.06,Z.shove,1],[8.32,9.02,.12,.18,Z.seatd,1],[8.98,9.3,.2,.3,Z.up,1],[11.12,11.5,.2,.15,Z.dive,1],[11.46,12.5,.15,.3,Z.prone,1],[12.42,12.8,.26,.35,Z.up,1],[12.75,14.6,.5,.4,Z.weary,0],[14.3,16.2,.5,.3,Z.half,1],[16.1,16.6,.3,.35,Z.rise,0],[16.75,17.25,.25,.3,Z.down,0],[17.95,19.7,.4,.2,Z.arms,0],[19.6,20.0,.22,.05,Z.foot,1],[20.0,20.86,.06,.12,Z.blast,1],[20.8,23.9,.12,.2,Z.slump,1],[23.8,28.0,.1,.4,Z.hold,1],[27.95,29.15,.45,.25,Z.wake,1],[29.05,29.75,.25,.25,Z.get,1],[29.65,30.74,.2,.12,Z.idea,1],[30.68,35.74,.12,.2,Z.build,0],[35.72,36.15,.2,.2,Z.proud,0],[36.08,36.82,.22,.3,Z.press,0],[36.8,39.3,.35,.35,Z.awe,1],[40.35,60,.4,1,Z.call,1]];
const air=t=>{for(const[a,b,h]of[[1.95,2.4,.10],[8.34,8.62,.16],[11.2,11.5,.06],[20.02,20.86,.62]])if(t>a&&t<b){const q=(t-a)/(b-a);return 4*h*q*(1-q)}return 0};
export const FLY=[[1.93,2.6],[8.3,9.3],[11.1,12.8],[20.0,21.2]],SEATED=[[20.8,28.9]],SOLID=[],ground=(x,t)=>G0(t),QUIET=[[22.55,23.25]];export {SEATED as HELD};
export const glow=t=>track([[0,1],[1.7,1.05],[1.95,.8],[2.6,.62],[3.6,.7],[4.4,.95],[5.7,.95],[6.5,1.15],[6.95,1.35],[7.8,.9],[8.35,.7],[9.4,.95],[10.8,1.05],[11.6,.7],[12.2,.55],[13.4,.5],[14.4,.38],[15.2,.20],[15.6,.28],[16.3,.7],[17,.85],[18.4,1.15],[19.9,1.3],[20.05,.9],[20.9,.6],[21.7,.4],[22.3,0],[23.35,0],[27.55,.5],[27.85,1.6],[28.6,1.25],[30.6,1.3],[31.2,1.25],[36.3,1.25],[36.6,1.6],[37.6,1.3],[60,1.25]])(t);
export const dark=t=>bump(21.9,22.35,27.62,27.82,t);
export function pose(t){let p=gait(t);for(const[a,b,i,o,f,legs]of L){if(t<a||t>b+o)continue;const k=ss(a,a+i,t)*(1-ss(b,b+o,t)),q=f(t);if(!legs)for(let n=8;n<14;n++)q[n]=p[n];p=lerp(p,q,k)}
 const B=full(p,X(t),G0(t)+air(t),dir(t),t);B.glow=Math.max(0,glow(t));B.col='hero';B.heart=1;const b=(...a)=>bump(...a,t);
 B.s=Math.max(b(2.45,2.65,3.35,3.5)*.8,b(12.2,12.5,15.3,15.7)*.75,b(8.6,8.8,9,9.2)*.4,b(20.85,21.0,26.2,26.8)*.7);B.set=Math.max(.12,b(3.3,3.42,9.6,10),b(9.3,9.6,11.3,11.6),b(12.1,12.2,12.4,12.7),b(16.2,16.5,17,17.5),b(24.1,24.4,25.8,26.1),b(30.8,30.95,32.5,32.8));
 B.grit=Math.max(b(3.42,3.5,3.95,4.1),b(6,6.2,8.25,8.35),b(10.4,10.7,11.3,11.5)*.8,b(12.1,12.15,12.3,12.5),b(24.3,24.5,25.6,25.9));B.gasp=Math.max(b(1.92,1.96,2.6,2.8),b(8.3,8.35,8.7,8.9),b(20.0,20.05,20.9,21.05),b(26.05,26.2,26.8,27)*.4,b(32.95,33.1,33.45,33.6)*.6,b(36.5,36.7,37.5,37.8)*.8);
 B.grin=Math.max(1-ss(1.75,1.9,t),b(6.7,6.85,7,7.2)*.7,b(17.9,18.3,19.9,20.0),b(30.1,30.4,31.2,31.5),b(31.55,31.7,32.15,32.35),b(33.62,33.85,36.3,36.5),ss(38.95,39.2,t));B.blink=Math.max(...[.7,4.6,9.8,13.6,16.6,18.2,28.9,30.3,35.95,37.75,39.7,41.9].map(q=>1-ss(0,.07,Math.abs(t-q))),b(14.2,14.9,15.2,15.4)*.5,b(21.2,21.5,26.0,26.3),b(20.9,20.95,21,21.1));return B}
// ---- the NO sign: [x, y, turn]. It hangs from his neck as a pendulum that never passes level, and always faces us
const PEN=[],SL=.43;{let th=0,w=0,lx=null,lv=0;const h=1/240;for(let i=Math.round(2.3*240);i<=22*240;i++){const t=i*h,n=neck(pose(t)),v=lx===null?0:(n[0]-lx)/h;const a=lx===null?0:cl((v-lv)/h,-60,60);lx=n[0];lv=v;w+=(-9.8/SL*sin(th)-a/SL*cos(th)*.55-4.2*w)*h;th=cl(th+w*h,-.62,.62);PEN[i]=th}}
const hang=t=>{const B=pose(t),n=neck(B),i=Math.min(22*240,Math.max(Math.round(2.3*240),Math.round(t*240))),th=PEN[i]||0,y=n[1]-SL*cos(th);const fl=ss(.95,1.3,B.lean);return[n[0]+B.dir*(.03-.30*fl)+SL*sin(th)*(1-fl),Math.max(y,.15),y<.15?0:th*.8]};
export const heartAt=B=>[B.x+B.dir*(sin(B.lean)*86*U+.075),B.y+cos(B.lean)*86*U];
export const LEAN=[DX+1.10,.17],SPOT=[DX-.01,1.50];
export function SGN(t){if(t<E.slam1+.03)return[NAIL[0],NAIL[1],0];if(t<E.sign){const q=(t-E.slam1-.03)/(E.sign-E.slam1-.03),h=hang(t);return[mix(NAIL[0],h[0],ss(0,.8,q)),mix(NAIL[1],h[1],q)+.42*4*q*(1-q),.5*sin(q*PI)]}if(t<21.2)return hang(t);
 const c=[X0(21.5)-.045,.545],r=-PI*(.5*ss(25.0,25.45,t)+.5*ss(25.55,26.0,t))+.05*sin(t*22)*bump(24.4,24.5,24.85,25,t);if(t<27.6){const h=hang(21.2),k=ss(21.2,21.7,t),d=.04*bump(24.4,24.6,24.8,25,t);return[mix(h[0],c[0],k)-d,mix(h[1],c[1],k)+d*.4+.05*ss(25,25.5,t),mix(h[2],0,k)+r]}
 const lap=[c[0]-.22,.26,-PI];if(t<35.2){const k=ss(27.6,28.0,t),m=ss(28.3,29.0,t);return[mix(mix(c[0],lap[0],k),LEAN[0],m),mix(mix(c[1]+.05,lap[1],k),LEAN[1],m),-PI-.1*m]}const k=ss(35.2,35.44,t);return[mix(LEAN[0],SPOT[0],k),mix(LEAN[1],SPOT[1],k)+.10*4*k*(1-k)*.5,mix(-PI-.1,-PI+.03,k)]}
// ---- the others. Each has a sign of their own: sg = turn of the sign (0 = NO, -PI = ON)
const chair=(t,q)=>set(S0,{hx:-.02,hy:.50,lean:6+1.5*sin(t*1.3+q),head:22+3*sin(t*.9+q),ns:24,ne:46,fs:28,fe:40,nx:.37,fx:.31});
export function waiting(i,t){const q=i*1.7,x=SEAT+CHAIRS[i];let p=chair(t,q),grin=0;if(i===1){const k=bump(13.9,14.3,15.8,16.3,t);p[3]-=14*k;reach(p,'f',mix(.3,.60,k),mix(.62,.56+.07*Math.abs(sin(t*7)),k))}if(i===3){const k=bump(14.4,14.8,16,16.5,t);p[3]-=10*k}return{...full(p,x,0,1,t),sc:[1.03,.96,1,1.0][i],hat:['bun','','','beanie'][i],col:'shade',s:.75,blink:1-ss(0,.08,Math.abs(((t*.3+q*.31)%1)-.5)),grin,sg:0}}
const SX=track([[17.4,SMALL],[17.9,SMALL-.28],[18.9,SMALL-.28],[19,SMALL-.28],[29.9,DX-3.1],[32.3,DX-1.12],[32.75,DX-1.02],[33.3,DX-.80],[33.65,DX-.80],[34.2,DX-1.12],[36.5,DX-1.12],[36.9,DX-1.3],[39.9,DX-1.3],[41.1,DX-.32],[60,DX-.32]]);
export const SC=.66;export function small(t){const x=SX(t),late=t>25,sit=set(S0,{hx:-.02,hy:.62,lean:4,head:-2,ns:30,ne:50,fs:34,fe:44,nx:.42,ny:.24,na:-18,fx:.36,fy:.21,fa:-14}),lean=set(sit,{}),st=set(S0,{hy:.745,lean:-3,head:-16,ns:6,ne:16,fs:4,fe:14});lean[2]=20;lean[3]=-20;
 let p=act([[0,()=>sit],[15.0,()=>lean,.6],[16.9,()=>sit,.4],[17.4,()=>st,.4],[25,t=>step((x-DX)/SC+40,.7,.6,0,.5)],[34.25,()=>set(S0,{lean:-4,head:-18,ns:6,ne:20,fs:6,fe:20}),.25]],t);
 if(late){const k=bump(32.72,E.lift,33.62,33.82,t);if(k>0){const up=ss(E.lift,33.3,t),n=[...set(S0,{hy:mix(.33,.75,up),lean:mix(66,-4,up),head:mix(-10,-24,up)}).slice(0,8),...p.slice(8)];smallGrip(t).forEach((q,i)=>reach(n,i?'f':'n',(q[0]-x)/SC,(q[1]-.0)/SC));p=lerp(p,n,k)}
  const f=bump(36.45,36.7,37.4,37.7,t);if(f>0)p=lerp(p,set(S0,{hx:-.04,lean:-10,head:-14,ns:60,ne:70,fs:70,fe:60,nx:.14,fx:-.2}),f);const g=bump(37.6,37.95,39.1,39.4,t);if(g>0){const a=TS(t),n=set(S0,{hy:.745,lean:4,head:mix(26,18,ss(38.9,39.1,t)),nx:.1,fx:-.1}),c=[.10,.90],r=.37;reach(n,'n',c[0]-cos(a)*r,c[1]-sin(a)*r);reach(n,'f',c[0]+cos(a)*r,c[1]+sin(a)*r);p=lerp(p,n,g)}
  if(t>39.4)p=lerp(p,step((x-DX)/SC+40,.7,.6,0,.5),ss(39.6,39.9,t)*(1-ss(40.95,41.2,t)));if(t>41)p=lerp(p,set(S0,{lean:-4,head:-14,ns:4,ne:14,fs:30,fe:16,nx:.16,fx:-.12}),ss(41.0,41.4,t))}
 return{...full(p,x,0,t<18.95?(t<17.5?-1:mix(-1,1,ss(17.5,17.75,t))):1,t),sc:SC,col:'shade',hat:'beanie',s:late?.45*(1-ss(37.5,38.9,t)):.5*(1-ss(14.8,15.2,t)),gasp:Math.max(bump(36.45,36.6,37.2,37.5,t)*.8,bump(38.75,38.9,39.1,39.3,t)*.5),grin:ss(39.1,39.4,t),blink:Math.max(...[15.9,18.2,33.2,37.7,40.3,42.2].map(q=>1-ss(0,.07,Math.abs(t-q)))),sg:TS(t),big:1.35,lit:ss(36.5,37.0,t),heart:ss(39.0,39.6,t)*.9}}
export const TS=t=>-PI*(.5*ss(38.1,38.45,t)+.5*ss(38.5,38.9,t));
export function walkers(i,t){const st=[1.62,2.20,2.80,3.4][i],x0=DX-st-3.1,d=cl((t-39.1-.25*i)*1.35,0,3.1),q=i*1.3,x=x0+d,go=d>0&&d<3.1;let p=act([[0,()=>step(x+i*.37,.6,.6,q,.6)],[39.1+.25*i+3.1/1.35,()=>set(S0,{lean:-2,head:-8+2*sin(t+q),ns:6,ne:16})]],t,.35);const tn=40.3+.42*i,a=-PI*ss(tn,tn+.55,t),g=bump(tn-.2,tn,tn+.55,tn+.8,t);if(g>0){const n=[...p];n[3]=16;reach(n,'n',.10-cos(a)*.27,.93-sin(a)*.27);reach(n,'f',.10+cos(a)*.27,.93+sin(a)*.27);p=lerp(p,n,g)}
 return{...full(p,x,0,1,t),sc:[.98,1.04,.96,1.02][i],hat:['bun','','cap','beanie'][i],col:'shade',s:.7*(1-ss(tn+.4,tn+.8,t)),grin:ss(tn+.5,tn+.9,t),blink:0,sg:a,lit:ss(1.5,2.5,d)}}
export const signOf=(P)=>{const n=neck(P),y=P.Y+(n[1]-P.Y)*P.sc-.43*P.sc;return[P.x+(n[0]-P.x)*P.sc+P.dir*.03,y,P.sg]};
export const ropes=()=>scarf(pose,END,{ground:(x,t)=>G0(t),fall:t=>t>20&&t<20.9?1:0});
// ---- camera
const cx=track([[0,.45],[1.2,.55],[1.8,.35],[2.4,.35],[3.0,.12],[3.9,.26],[4.6,.7],[5.6,.55],[6.4,.38],[8.2,.45],[8.9,.75],[9.5,.7],[10.3,.8],[11.4,.65],[12.1,.45],[12.8,.35],[13.5,.45],[14.6,.55],[15.6,.75],[16.6,.7],[17.5,1.1],[18.6,1.2],[19.6,.1],[20.0,-.1],[20.9,-.3]]),ax=track([[20.8,XL-.3],[21.6,XL-.2],[22.4,XL-.07],[25,XL-.05],[27.55,XL-.05],[28.5,DX+.75],[29.6,DX+.5],[31,DX+.3],[33,DX-.1],[34.2,DX-.1],[35.4,DX+.2],[36.3,DX+.12],[37.4,DX-.1],[38.0,DX-.42],[39.2,DX-.42],[40.4,DX-.5],[41.2,DX-.62],[60,DX-.7]]),
 zm=track([[0,400],[1.2,370],[1.8,350],[2.4,350],[3.0,440],[3.95,540],[4.6,350],[5.6,370],[6.6,430],[8.1,430],[8.6,340],[9.5,320],[10.4,300],[11.4,320],[12.1,410],[12.8,390],[13.6,330],[14.6,330],[15.5,390],[16.3,390],[17.4,300],[18.3,225],[19.7,222],[20.1,226],[20.9,300],[21.7,370],[22.4,520],[23.4,900],[25,1120],[26.8,1180],[27.55,1050],[28.4,440],[29.3,400],[30.3,420],[31,350],[32,330],[33.4,345],[34.2,345],[35.3,350],[36.2,330],[36.7,250],[37.4,250],[38.0,300],[39.1,310],[40.2,240],[41.4,218],[60,205]]),cy=track([[0,.28],[17.4,.28],[18.4,.42],[20.4,.42],[21.3,.2],[22.4,-.1],[23.4,.12],[25,.18],[27.55,.18],[28.5,.08],[29.4,.22],[36.3,.24],[60,.3]]);
export const cam=t=>{const sh=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r):0,s=sh(E.slam1+.15,.05,9)+sh(E.kick+.08,.05,8)+sh(E.s1+.04,.035,9)+sh(E.s2+.04,.04,9)+sh(E.s3+.04,.05,8)+sh(E.slam+.04,.17,5)+sh(E.land,.07,8)+[E.h1,E.h2,E.h3,E.h4,E.h5,E.h6].reduce((a,h)=>a+sh(h,.016,12),0),k=ss(20.2,21.3,t);return{x:mix(X(t)+cx(t),ax(t),k)+s*sin(t*90),y:cy(t)+s*sin(t*77+1),z:zm(t)}};

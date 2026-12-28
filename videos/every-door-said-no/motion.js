// "Every Door Said No" in numbers. Metres, y up, floor at 0. The hallway is seen from the side, doors face us, he runs left to right; after the great slam he faces left.
import {C,act,full,reach,set,S0,hand,world,neck,track,ss,mix,cl,gait as step,U,TH,SH,FOOT} from '../../kit/flat2d/people.js';import {ropes as scarf} from '../../kit/flat2d/scarf.js';export {ss,mix,cl,U,world,hand,neck,track};
const A=.056,D=Math.PI/180,PI=Math.PI,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t)),sin=Math.sin,cos=Math.cos;export {bump};
export const FPS=30,END=43.6;
export const E={grab:1.72,slam1:1.92,sign:2.5,look:2.95,tug:3.42,push:5.7,kick:8.3,s1:10.3,s2:10.88,s3:11.46,floor:12.18,sit:14.5,see:15.4,stand:16.25,open:17.6,slam:20.0,land:20.88,cover:21.7,out:22.3,glow:23.35,grip:23.95,snap:25.5,on:26.0,beat:26.9,burst:27.75,pick:29.3,wallh:29.75,h1:31.2,h2:31.9,h3:32.6,drop:32.85,lift:33.35,give:34.05,h4:34.45,h5:35.0,h6:35.6,edge:35.8,open2:36.4,turn:38.0,through:39.4,text:40.9};
const SP=track([[0,1],[1.85,1],[1.95,.45],[2.15,.6],[2.5,1.1],[3.6,1.1],[8.15,1.05],[8.3,.6],[8.5,1.1],[11.36,.95],[11.5,.6],[11.75,1.1],[13,1.15],[17,1.1],[19.9,1.05],[20.02,.35],[20.3,.42],[20.8,.95],[22.3,1],[24.9,1.05],[25.4,.9],[26,.9],[27.6,1.05],[27.78,.5],[28.1,1.05],[31,1.05],[35.6,1.05],[36.35,.95],[36.5,.45],[36.8,.6],[37.2,1.05],[41,1.05],[50,1]]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
// ---- where he is
const V0=track([[0,2.5],[1.25,2.5],[1.7,.9],[1.9,.2],[1.99,-4.6],[2.14,-3.6],[2.45,0],[2.8,.62],[3.3,.5],[3.5,.12],[3.9,.12],[4.4,2.9],[5.25,2.7],[5.68,0],[6.2,0],[6.55,.3],[6.9,0],[7.6,-.42],[8.24,-.3],[8.36,-3.2],[8.55,-2.2],[8.95,0],[9.15,0],[9.55,3.3],[11.1,3.4],[11.5,3.0],[11.86,0],[12.8,0],[13.15,2.9],[13.9,2.4],[14.5,0],[16.3,0],[16.7,1.3],[17.3,1.4],[17.8,3.0],[19.1,2.9],[19.7,1.0],[19.98,.4],[20.06,5.6],[20.5,5.6],[20.9,2],[21.15,0],[60,0]]);
const Sn=600,ac=[0];for(let i=1;i<=22*Sn;i++)ac.push(ac[i-1]+V0((i-.5)/Sn)/Sn);const X0=t=>{const i=Math.max(0,Math.min(t,21.9))*Sn,a=i|0;return mix(ac[a],ac[a+1],i-a)};
export const XL=X0(21.5),DX=XL-1.18;                                          // where he lands; the middle of the bare wall
const XB=track([[28.4,XL],[29.3,DX+1.02],[30.9,DX+1.0],[31.25,DX+1.02],[31.6,DX+.80],[32.1,DX+.78],[32.45,DX+.42],[33.0,DX+.44],[33.5,DX+.50],[34.5,DX+.42],[34.85,DX+.86],[35.6,DX+.84],[35.95,DX+1.0],[36.35,DX+.97],[36.75,DX+.62],[37.3,DX+1.0],[39.4,DX+1.0],[40.35,DX+.36],[60,DX+.36]]);
export const X=t=>t<28.4?X0(t):XB(t),dir=track([[0,1],[20.0,1],[20.14,-1],[60,-1]]);const V=t=>(X(t+.02)-X(t-.02))/.04;
// ---- the doors: h = hinge x (on the right), w = width, H = height, a(t) = angle: 0 shut, 90 pointing at us
const sweep=(t0,a0,d=.17)=>t=>t<t0?a0:a0*(1-ss(0,d,t-t0)**1.4)+(t>t0+d?1.6*Math.exp(-(t-t0-d)*9)*Math.abs(sin((t-t0-d)*30)):0);
const W1=1.12,w2=1.15,h1=X0(E.grab)+.56,e2=t=>X0(t)+.37,h2=e2(5.7)+cos(52*D)*w2;
export const DOORS=[{n:1,h:h1,w:W1,H:2.3,a:sweep(E.slam1,103)},{n:2,h:h2,w:w2,H:2.3,a:t=>t<5.7?mix(96,52,ss(4.7,5.7,t)):t<E.kick?Math.acos(cl((h2-e2(t))/w2,-1,1))/D:sweep(E.kick,Math.acos(cl((h2-e2(E.kick))/w2,-1,1))/D,.09)(t)},
 ...[E.s1,E.s2,E.s3].map((s,i)=>({n:3+i,h:X0(s)+.34+1.0,w:1.0,H:2.2,a:sweep(s-.10,104,.14)}))];
export const NAIL=[h1-W1-.44,1.62],HAND1=[.93,1.02];                         // the sign's nail; the handle on a door: part of the width, height
export const SEAT=X0(14.8)+.02,CHAIRS=[-1.8,-.9,0,.92],SMALL=SEAT+1.95;    // the empty chair is number 2
export const GD={x:X0(19.95)-.34,w:3.1,H:5.0,a:t=>t<E.slam?86*ss(E.open,19.5,t):86*(1-ss(0,.13,t-E.slam))},PIL=XL+.62;
// ---- his own door: hinge on the left, opens away from us
export const OWN={h:DX-.60,w:1.2,H:2.16,a:t=>74*ss(E.open2,E.open2+.55,t)**.8+3*bump(36.9,37.0,37.1,37.4,t)},KN=[DX+.40,1.02];
const G0=t=>.13*ss(39.7,40.0,t);
function gait(t){const s=dir(t)<0?-1:1,x=s*(X(t)-(t<25?0:DX)),vv=s*V(t),v=cl(Math.abs(vv)/2.6),RUN=t<25?.8:.46,PH=.35,u=x/RUN+PH,duty=mix(.64,.44,v),foX=n=>(n+.5-PH)*RUN-.05;
 const f=o=>{const c=(u-o)/2,k=Math.floor(c),p=c-k,j=2*k+o,roll=(n,h)=>{const a=h*50*D,tx=foX(n)+FOOT;return[tx-cos(a)*FOOT-x,A+sin(a)*FOOT,-a/D]};if(p<duty)return[...roll(j,ss(duty*.55,duty,p)),p];const q=(p-duty)/(1-duty),e=ss(-.05,1,q),z=roll(j,1);return[mix(z[0],foX(j+2)-x,e),mix(z[1],A,ss(0,.72,q))+(.09+.13*v)*sin(PI*q**.85)**1.1,mix(z[2],0,ss(.3,.92,q)),p]};
 const N=f(0),F=f(1),R=(TH+SH)*.985;let hy=mix(.745,.69,v)+.03*v*Math.abs(sin(PI*(u-.35)));for(const q of[N,F])if(q[3]<duty)hy=Math.min(hy,q[1]+Math.sqrt(Math.max(.05,R*R-q[0]*q[0])));
 const am=mix(4,42,v),a=q=>{const w=q*6.283;return[-am*cos(w)-5*v,mix(14,80,v)+14*v*cos(w+3.1)]},n=a(N[3]),g=a(F[3]);return[0,hy,mix(2,15,v),-3*v,n[0],n[1],g[0],g[1],N[0],N[1],N[2],F[0],F[1],F[2]]}
// ---- moving things of the last part: boards, handle, hammer. keys [time, x, y, turn]; between keys a smooth move, with a bow of height b
const mv=K=>t=>{if(t<=K[0][0])return K[0].slice(1,4);for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const a=K[i],b=K[i+1],k=(b[5]?cl:ss)(...(b[5]?[(t-a[0])/(b[0]-a[0])]:[a[0],b[0],t])),q=(t-a[0])/(b[0]-a[0]);return[mix(a[1],b[1],k),mix(a[2],b[2],k)+(b[4]||0)*4*q*(1-q),mix(a[3],b[3],k)]}return K[K.length-1].slice(1,4)};
const GX=GD.x;export const BOARDS=[ // w, h, path. In place they stand upright
 {w:.38,h:2.14,at:mv([[20.02,GX+1.9,2.4,0],[21.25,DX+.92,1.06,-.10,1.1,1],[30.75,DX+.92,1.06,-.10],[31.02,DX+.40,1.09,0]])},
 {w:.40,h:2.0,at:mv([[20.04,GX+2.3,2.0,.3],[21.45,DX+.1,.05,1.57,1.5,1],[31.24,DX+.1,.05,1.57],[31.72,DX+.01,1.02,.015]])},
 {w:.37,h:1.88,at:mv([[20.06,GX+2.0,3.0,-.4],[21.7,DX-.62,.06,1.60,1.5,1],[31.98,DX-.62,.06,1.60],[32.42,DX-.38,.98,-.02],[E.drop,DX-.38,.98,-.02],[33.12,DX-.74,.07,1.50,.05,1],[E.lift,DX-.74,.07,1.50],[33.85,DX-.56,.98,.62],[E.give,DX-.55,1.0,.55],[34.28,DX-.38,.98,-.01]])},
 {w:1.1,h:.19,cross:1,at:mv([[20.05,GX+2.6,3.4,.8],[21.6,XL+.1,.10,.05,1.2,1],[34.48,XL+.1,.10,.05],[34.86,DX+.0,.62,.05]])}];
export const HANDLE=t=>{if(t<20.9)return null;if(t<22.15){const k=ss(20.95,22.1,t);return[mix(XL-.38,DX+.52,k),.055,-k*9]}if(t<E.pick)return[DX+.52,.055,-9];return[mix(DX+.52,KN[0],ss(E.pick,E.wallh,t)),mix(.055,KN[1],ss(E.pick,E.wallh,t)),mix(-9,-2*PI,ss(E.pick,E.wallh,t))]};
const HIT=[[E.h1,KN[0],KN[1]],[E.h2,DX+.02,1.55],[E.h3,DX-.36,1.5],[E.h4,DX-.36,1.5],[E.h5,DX+.12,.64],[E.h6,DX+.10,1.60]];
// the hammer hand, in his own direction: swings back, hits, rests
const ham=t=>{let q=[.12,.80,60],near=9;for(const[h,x,y]of HIT){const k=t<h?ss(h-.42,h-.16,t)*(1-ss(h-.10,h,t)**2):0,lx=X(t)-x-.40,hitp=[lx,y,4],up=[.02,Math.min(1.5,y+.28),140];const w=t<h?ss(h-.42,h-.2,t):1-ss(h+.05,h+.24,t);if(w>0){const p=lerp(hitp,up,k);q=lerp(q,p,w)}}return q};
export const hammer=t=>{if(t<30.95||t>35.95)return null;const q=pose(t),h=world(q,hand(q.raw,'n')),a=ham(t)[2]*D;return[h[0],h[1],a]};
const HB=t=>{for(const[i,a,b]of[[0,30.75,31.25],[1,31.45,31.9],[2,32.12,32.62],[2,33.98,34.45],[3,34.66,35.05]])if(t>a-.2&&t<b+.2)return[i,ss(a-.2,a,t)*(1-ss(b,b+.2,t))];return null};
// ---- his poses
const loc=(t,x,y)=>[(x-X(t))*(dir(t)<0?-1:1),y-G0(t)];
const Z={
 want:t=>reach(set(S0,{hx:.05,hy:.70,lean:16,head:-4,ns:40,ne:40}),'f',.52,1.04),
 fling:t=>set(S0,{hx:-.05,hy:.66,lean:-26,head:10,ns:60,ne:26,fs:78,fe:16,nx:.34,ny:.13,na:18,fx:-.20}),
 look:t=>reach(set(S0,{hy:.735,lean:3,head:7,ns:6,ne:14,nx:.1,fx:-.1}),'f',.34,1.16),
 tug:t=>{const w=.045*Math.abs(sin((t-3.42)*13))*bump(3.47,3.57,3.85,3.95,t);return reach(set(S0,{hy:.72,lean:8,head:4,nx:.16,fx:-.15,fs:14,fe:30}),'n',.27+w,.86+w)},
 shove:t=>{const s=.012*sin(t*31)*ss(5.9,6.4,t),p=set(S0,{hx:-.04,hy:.60+s,lean:33+2*sin(t*5),head:-2,nx:-.44,na:-16,fx:-.10});p[8]-=.0;reach(p,'n',.36,.84);return reach(p,'f',.37,1.12)},
 seatd:t=>set(S0,{hx:0,hy:.165,lean:-24+16*ss(8.75,9.05,t),head:12,ns:-30,ne:10,fs:40,fe:20,nx:.60,ny:.07,na:24,fx:.54,fy:.1,fa:30}),
 up:t=>set(S0,{hx:.05,hy:.44,lean:42,head:-8,ns:30,ne:50,fs:60,fe:40,nx:.26,fx:-.26,fa:-24,fy:A+.03}),
 dive:t=>set(S0,{hx:.05,hy:.55,lean:62,head:-30,ns:96,ne:4,fs:104,fe:2,nx:-.52,ny:.34,na:-60,fx:-.62,fy:.26,fa:-66}),
 prone:t=>{const h=bump(12.02,12.12,12.16,12.2,t);return set(S0,{hx:0,hy:.14,lean:81,head:mix(-26,10,ss(11.8,12.1,t)),ns:88,ne:6,fs:94+44*h,fe:4+30*h,nx:-.72,ny:.1,na:-62,fx:-.71,fy:.105,fa:-62})},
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
 idea:t=>{const h=HANDLE(t);return reach(set(S0,{hy:.742,lean:mix(8,-2,ss(29.9,30.3,t)),head:mix(4,-6,ss(29.9,30.3,t)),nx:.13,fx:-.13,ns:8,ne:22}),'f',...loc(t,h[0]+.05,h[1]))},
 build:t=>{const h=ham(t),low=bump(34.5,34.8,35.08,35.35,t),B=HB(t);let p=set(S0,{hx:.02,hy:.72-.16*low,lean:12+20*low+8*bump(31.35,31.45,31.55,31.7,t)+8*bump(32.05,32.15,32.25,32.4,t),head:-2,nx:.20,fx:-.20});
  p[3]+=16*bump(33.2,33.5,33.95,34.2,t);reach(p,'n',h[0],h[1]);if(B){const b=BOARDS[B[0]].at(t),n=[...p];let y=b[1]+(BOARDS[B[0]].cross?0:.15);const L=loc(t,b[0]+.12,Math.max(.08,y));const lo=1-ss(.1,.8,L[1]);n[1]-=.13*lo;n[2]+=24*lo;reach(n,'f',...L);p=lerp(p,n,B[1])}else if(t>35.12&&t<35.8){const s=SGN(t),n=[...p];reach(n,'f',...loc(t,s[0]+.16,s[1]));p=lerp(p,n,bump(35.12,35.22,35.65,35.8,t))}else{p[6]=16;p[7]=40}return p},
 proud:t=>set(S0,{hy:.75,lean:-6,head:-6,ns:-22,ne:58,fs:-14,fe:62,nx:.13,fx:-.13}),
 press:t=>{const a=OWN.a(t)*D,kx=OWN.h+(KN[0]-OWN.h)*cos(a),p=set(S0,{hx:.05,hy:.69,lean:22,head:-6,nx:.24,fx:-.28,fa:-14}),k=1-ss(36.6,36.8,t);reach(p,'f',...lerp([.42,1.1],loc(t,kx+.06,KN[1]),k));return reach(p,'n',.42,1.16)},
 awe:t=>{const k=ss(37.5,37.9,t),g=ss(39.0,39.3,t);return set(S0,{hy:.748,lean:mix(-9,3,k)-6*g,head:mix(-10,22,k)-14*g,ns:mix(40,8,k),ne:mix(20,24,k),fs:mix(56,6,k)+22*g,fe:mix(18,20,k)+20*g,nx:.12,fx:-.12})},
 call:t=>set(S0,{hy:.748,lean:-2,head:9+2*sin(t*1.6),ns:4,ne:14,fs:44+4*sin(t*1.7),fe:10,nx:.11,fx:-.11})};
const L=[[1.35,1.92,.3,.07,Z.want,0],[1.93,2.62,.07,.35,Z.fling,1],[2.7,3.42,.28,.22,Z.look,0],[3.38,3.98,.18,.25,Z.tug,0],[5.45,8.3,.25,.06,Z.shove,1],[8.32,9.02,.12,.18,Z.seatd,1],[8.98,9.3,.2,.3,Z.up,1],[11.12,11.5,.2,.15,Z.dive,1],[11.46,12.5,.15,.3,Z.prone,1],[12.42,12.8,.26,.35,Z.up,1],[12.75,14.6,.5,.4,Z.weary,0],[14.3,16.2,.5,.3,Z.half,1],[16.1,16.6,.3,.35,Z.rise,1],[16.75,17.25,.25,.3,Z.down,0],[17.95,19.7,.4,.2,Z.arms,0],[19.6,20.0,.22,.05,Z.foot,1],[20.0,20.86,.06,.12,Z.blast,1],[20.8,23.9,.12,.2,Z.slump,1],[23.8,28.0,.1,.4,Z.hold,1],[27.95,29.15,.45,.25,Z.wake,1],[29.05,29.75,.25,.25,Z.get,1],[29.65,30.8,.2,.25,Z.idea,1],[30.7,35.72,.25,.25,Z.build,0],[35.7,36.15,.2,.2,Z.proud,1],[36.08,36.82,.22,.3,Z.press,1],[36.8,39.3,.35,.35,Z.awe,1],[40.35,60,.4,1,Z.call,1]];
const air=t=>{for(const[a,b,h]of[[1.95,2.4,.10],[8.34,8.62,.16],[11.2,11.5,.06],[20.02,20.86,.62]])if(t>a&&t<b){const q=(t-a)/(b-a);return 4*h*q*(1-q)}return 0};
export const FLY=[[1.93,2.6],[8.3,9.3],[11.1,12.8],[20.0,21.2]],SEATED=[[20.8,28.9]],SOLID=[],ground=(x,t)=>G0(t),QUIET=[[22.55,23.25]];export {SEATED as HELD};
export const glow=t=>track([[0,1],[1.7,1.05],[1.95,.8],[2.6,.62],[3.6,.7],[4.4,.95],[5.7,.95],[6.5,1.15],[6.95,1.35],[7.8,.9],[8.35,.7],[9.4,.95],[10.8,1.05],[11.6,.7],[12.2,.55],[13.4,.5],[14.4,.38],[15.2,.20],[15.6,.28],[16.3,.7],[17,.85],[18.4,1.15],[19.9,1.3],[20.05,.9],[20.9,.6],[21.7,.4],[22.3,0],[23.35,0],[27.55,.5],[27.85,1.6],[28.6,1.25],[30.6,1.3],[31.2,1.25],[36.3,1.25],[36.6,1.6],[37.6,1.3],[60,1.25]])(t);
export const dark=t=>bump(21.9,22.35,27.62,27.82,t);
export function pose(t){let p=gait(t);for(const[a,b,i,o,f,legs]of L){if(t<a||t>b+o)continue;const k=ss(a,a+i,t)*(1-ss(b,b+o,t)),q=f(t);if(!legs)for(let n=8;n<14;n++)q[n]=p[n];p=lerp(p,q,k)}
 const B=full(p,X(t),G0(t)+air(t),dir(t),t);B.glow=Math.max(0,glow(t));B.col='hero';B.heart=1;const b=(...a)=>bump(...a,t);
 B.s=Math.max(b(2.7,2.9,3.4,3.6)*.5,b(12.2,12.5,15.3,15.7)*.75,b(8.6,8.8,9,9.2)*.4,b(21.1,21.4,26.2,26.8)*.7);B.set=Math.max(.12,b(3.5,3.7,9.6,10),b(9.3,9.6,11.3,11.6),b(12.1,12.2,12.4,12.7),b(16.2,16.5,17,17.5),b(24.1,24.4,25.8,26.1),b(31,31.2,33,33.3));
 B.grit=Math.max(b(3.55,3.6,3.95,4.1),b(6,6.2,8.25,8.35),b(10.4,10.7,11.3,11.5)*.8,b(12.1,12.15,12.3,12.5),b(24.3,24.5,25.6,25.9));B.gasp=Math.max(b(1.92,1.96,2.6,2.8),b(8.3,8.35,8.7,8.9),b(20.0,20.05,20.9,21.05),b(26.05,26.2,26.8,27)*.4,b(33.3,33.45,33.8,34)*.6,b(36.5,36.7,37.5,37.8)*.8);
 B.grin=Math.max(1-ss(1.75,1.9,t),b(6.7,6.85,7,7.2)*.7,b(17.9,18.3,19.9,20.0),b(30.1,30.4,31.2,31.5),b(31.9,32.1,32.6,32.8),b(34.2,34.5,36.3,36.5),ss(38.95,39.2,t));B.blink=Math.max(...[.7,4.6,9.8,13.6,16.6,18.2,28.9,30.3,35.95,37.75,39.7,41.9].map(q=>1-ss(0,.07,Math.abs(t-q))),b(14.2,14.9,15.2,15.4)*.5,b(21.2,21.5,26.0,26.3),b(20.9,20.95,21,21.1));return B}
// ---- the NO sign: [x, y, turn]. It hangs from his neck as a pendulum that never passes level, and always faces us
const PEN=[],SL=.43;{let th=0,w=0,lx=null,lv=0;const h=1/240;for(let i=Math.round(2.3*240);i<=22*240;i++){const t=i*h,n=neck(pose(t)),v=lx===null?0:(n[0]-lx)/h;const a=lx===null?0:cl((v-lv)/h,-60,60);lx=n[0];lv=v;w+=(-9.8/SL*sin(th)-a/SL*cos(th)*.55-4.2*w)*h;th=cl(th+w*h,-.62,.62);PEN[i]=th}}
const hang=t=>{const B=pose(t),n=neck(B),i=Math.min(22*240,Math.max(Math.round(2.3*240),Math.round(t*240))),th=PEN[i]||0,y=n[1]-SL*cos(th);return[n[0]+B.dir*.03+SL*sin(th),Math.max(y,.15),y<.15?0:th*.8]};
export const heartAt=B=>[B.x+B.dir*(sin(B.lean)*86*U+.075),B.y+cos(B.lean)*86*U];
export const LEAN=[DX+1.02,.17],SPOT=[DX-.01,1.62];
export function SGN(t){if(t<E.slam1+.03)return[NAIL[0],NAIL[1],0];if(t<E.sign){const q=(t-E.slam1-.03)/(E.sign-E.slam1-.03),h=hang(t);return[mix(NAIL[0],h[0],ss(0,.8,q)),mix(NAIL[1],h[1],q)+.42*4*q*(1-q),.5*sin(q*PI)]}if(t<21.2)return hang(t);
 const c=[X0(21.5)-.045,.545],r=-PI*(.5*ss(25.0,25.45,t)+.5*ss(25.55,26.0,t))+.05*sin(t*22)*bump(24.4,24.5,24.85,25,t);if(t<27.6){const h=hang(21.2),k=ss(21.2,21.7,t),d=.04*bump(24.4,24.6,24.8,25,t);return[mix(h[0],c[0],k)-d,mix(h[1],c[1],k)+d*.4+.05*ss(25,25.5,t),mix(h[2],0,k)+r]}
 const lap=[c[0]-.22,.26,-PI];if(t<35.12){const k=ss(27.6,28.0,t),m=ss(28.3,29.0,t);return[mix(mix(c[0],lap[0],k),LEAN[0],m),mix(mix(c[1]+.05,lap[1],k),LEAN[1],m),-PI-.1*m]}const k=ss(35.2,35.46,t);return[mix(LEAN[0],SPOT[0],k),mix(LEAN[1],SPOT[1],k)+.10*4*k*(1-k)*.5,mix(-PI-.1,-PI+.03,k)]}
// ---- the others. Each has a sign of their own: sg = turn of the sign (0 = NO, -PI = ON)
const chair=(t,q)=>set(S0,{hx:-.02,hy:.50,lean:6+1.5*sin(t*1.3+q),head:22+3*sin(t*.9+q),ns:24,ne:46,fs:28,fe:40,nx:.37,fx:.31});
export function waiting(i,t){const q=i*1.7,x=SEAT+CHAIRS[i];let p=chair(t,q),grin=0;if(i===1){const k=bump(13.9,14.3,15.8,16.3,t);p[3]-=14*k;reach(p,'f',mix(.3,.60,k),mix(.62,.56+.07*Math.abs(sin(t*7)),k))}if(i===3){const k=bump(14.4,14.8,16,16.5,t);p[3]-=10*k}return{...full(p,x,0,1,t),sc:[1.03,.96,1,1.0][i],hat:['bun','','','beanie'][i],col:'shade',s:.75,blink:1-ss(0,.08,Math.abs(((t*.3+q*.31)%1)-.5)),grin,sg:0}}
const SX=track([[17.4,SMALL],[17.9,SMALL-.28],[18.9,SMALL-.28],[19,SMALL-.28],[30.2,DX-3.0],[32.5,DX-1.12],[34.4,DX-1.12],[36.5,DX-1.12],[36.9,DX-1.3],[39.9,DX-1.3],[41.1,DX-.32],[60,DX-.32]]);
export const SC=.66;export function small(t){const x=SX(t),late=t>25,sit=set(S0,{hx:-.02,hy:.62,lean:4,head:-2,ns:30,ne:50,fs:34,fe:44,nx:.42,ny:.24,na:-18,fx:.36,fy:.21,fa:-14}),lean=set(sit,{}),st=set(S0,{hy:.745,lean:-3,head:-16,ns:6,ne:16,fs:4,fe:14});lean[2]=20;lean[3]=-20;
 let p=act([[0,()=>sit],[15.0,()=>lean,.6],[16.9,()=>sit,.4],[17.4,()=>st,.4],[25,t=>step((x-DX)/SC+40,.7,.6,0,.5)],[32.55,()=>set(S0,{lean:-4,head:-18,ns:6,ne:20,fs:6,fe:20}),.25]],t);
 if(late){const b=BOARDS[2].at(t),k=bump(33.12,33.35,E.give,34.25,t);if(k>0){const n=set(S0,{hy:mix(.44,.75,ss(33.4,33.75,t)),lean:mix(46,-6,ss(33.4,33.75,t)),head:-20,nx:.2,fx:-.2});for(const[w,dx,dy]of[['n',-.10,-.05],['f',.12,.02]])reach(n,w,(b[0]+dx-x)/SC,(b[1]+dy-.06)/SC);p=lerp(p,n,k)}
  const f=bump(36.45,36.7,37.4,37.7,t);if(f>0)p=lerp(p,set(S0,{hx:-.04,lean:-10,head:-14,ns:60,ne:70,fs:70,fe:60,nx:.14,fx:-.2}),f);const g=bump(37.6,37.95,39.1,39.4,t);if(g>0){const a=TS(t),n=set(S0,{hy:.745,lean:4,head:mix(26,18,ss(38.9,39.1,t)),nx:.1,fx:-.1}),c=[.10,.90],r=.37;reach(n,'n',c[0]-cos(a)*r,c[1]-sin(a)*r);reach(n,'f',c[0]+cos(a)*r,c[1]+sin(a)*r);p=lerp(p,n,g)}
  if(t>39.4)p=lerp(p,step((x-DX)/SC+40,.7,.6,0,.5),ss(39.6,39.9,t)*(1-ss(40.95,41.2,t)));if(t>41)p=lerp(p,set(S0,{lean:-4,head:-14,ns:4,ne:14,fs:30,fe:16,nx:.16,fx:-.12}),ss(41.0,41.4,t))}
 return{...full(p,x,0,t<18.95?(t<17.5?-1:mix(-1,1,ss(17.5,17.75,t))):1,t),sc:SC,col:'shade',hat:'beanie',s:late?.45*(1-ss(37.5,38.9,t)):.5*(1-ss(14.8,15.2,t)),gasp:Math.max(bump(36.45,36.6,37.2,37.5,t)*.8,bump(38.75,38.9,39.1,39.3,t)*.5),grin:ss(39.1,39.4,t),blink:Math.max(...[15.9,18.2,33.2,37.7,40.3,42.2].map(q=>1-ss(0,.07,Math.abs(t-q)))),sg:TS(t),big:1.35,lit:ss(36.5,37.0,t),heart:ss(39.0,39.6,t)*.9}}
export const TS=t=>-PI*(.5*ss(38.1,38.45,t)+.5*ss(38.5,38.9,t));
export function walkers(i,t){const st=[1.75,2.45,3.2,4.0][i],x0=DX-st-3.1,d=cl((t-39.1-.25*i)*1.35,0,3.1),q=i*1.3,x=x0+d,go=d>0&&d<3.1;let p=act([[0,()=>step(x+i*.37,.6,.6,q,.6)],[39.1+.25*i+3.1/1.35,()=>set(S0,{lean:-2,head:-8+2*sin(t+q),ns:6,ne:16})]],t,.35);const tn=40.3+.42*i,a=-PI*ss(tn,tn+.55,t),g=bump(tn-.2,tn,tn+.55,tn+.8,t);if(g>0){const n=[...p];n[3]=16;reach(n,'n',.10-cos(a)*.27,.93-sin(a)*.27);reach(n,'f',.10+cos(a)*.27,.93+sin(a)*.27);p=lerp(p,n,g)}
 return{...full(p,x,0,1,t),sc:[.98,1.04,.96,1.02][i],hat:['bun','','cap','beanie'][i],col:'shade',s:.7*(1-ss(tn+.4,tn+.8,t)),grin:ss(tn+.5,tn+.9,t),blink:0,sg:a,lit:ss(1.5,2.5,d)}}
export const signOf=(P)=>{const n=neck(P),y=P.Y+(n[1]-P.Y)*P.sc-.43*P.sc;return[P.x+(n[0]-P.x)*P.sc+P.dir*.03,y,P.sg]};
export const ropes=()=>scarf(pose,END,{ground:(x,t)=>G0(t),fall:t=>t>20&&t<20.9?1:0});
// ---- camera
const cx=track([[0,.45],[1.2,.55],[1.8,.35],[2.4,.35],[3.0,.12],[3.9,.26],[4.6,.7],[5.6,.55],[6.4,.38],[8.2,.45],[8.9,.75],[9.5,.7],[10.3,.8],[11.4,.65],[12.1,.45],[12.8,.35],[13.5,.45],[14.6,.55],[15.6,.75],[16.6,.7],[17.5,1.1],[18.6,1.2],[19.6,.1],[20.0,-.1],[20.9,-.3]]),ax=track([[20.8,XL-.3],[21.6,XL-.2],[22.4,XL-.07],[25,XL-.05],[27.55,XL-.05],[28.5,DX+.75],[29.6,DX+.5],[31,DX+.3],[33,DX-.1],[34.2,DX-.1],[35.4,DX+.2],[36.3,DX+.12],[37.4,DX-.1],[38.0,DX-.42],[39.2,DX-.42],[40.4,DX-.5],[41.2,DX-.62],[60,DX-.7]]),
 zm=track([[0,400],[1.2,370],[1.8,350],[2.4,350],[3.0,440],[3.95,540],[4.6,350],[5.6,370],[6.6,430],[8.1,430],[8.6,340],[9.5,320],[10.4,300],[11.4,320],[12.1,410],[12.8,390],[13.6,330],[14.6,330],[15.5,390],[16.3,390],[17.4,300],[18.3,225],[19.7,222],[20.1,226],[20.9,300],[21.7,370],[22.4,520],[23.4,900],[25,1120],[26.8,1180],[27.55,1050],[28.4,440],[29.3,400],[30.3,420],[31,350],[32,330],[33.4,345],[34.2,345],[35.3,350],[36.2,330],[36.7,250],[37.4,250],[38.0,300],[39.1,310],[40.2,240],[41.4,218],[60,205]]),cy=track([[0,.28],[17.4,.28],[18.4,.42],[20.4,.42],[21.3,.2],[22.4,-.1],[23.4,.12],[25,.18],[27.55,.18],[28.5,.08],[29.4,.22],[36.3,.24],[60,.3]]);
export const cam=t=>{const sh=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r):0,s=sh(E.slam1+.15,.05,9)+sh(E.kick+.08,.05,8)+sh(E.s1+.04,.035,9)+sh(E.s2+.04,.04,9)+sh(E.s3+.04,.05,8)+sh(E.slam+.12,.17,5)+sh(E.land,.07,8)+[E.h1,E.h2,E.h3,E.h4,E.h5,E.h6].reduce((a,h)=>a+sh(h,.016,12),0),k=ss(20.2,21.3,t);return{x:mix(X(t)+cx(t),ax(t),k)+s*sin(t*90),y:cy(t)+s*sin(t*77+1),z:zm(t)}};

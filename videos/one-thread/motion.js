// "Everyone Took One Thread" in numbers. Metres, y up. A road through the snow, home far away on its mountain.
import {C,act,full,set,S0,hand,neck,reach,track,ss,mix,cl,gait as step,U} from '../../kit/flat2d/people.js';import {rope,gy} from '../../kit/flat2d/night.js';export {ss,mix,cl,U,neck,gy};
const A=.056,PI=Math.PI,sin=Math.sin,cos=Math.cos,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));const T_=(...a)=>track(a);
export const FPS=30,END=53,CRF=17;
export const E={gust:.9,see:3.2,kneel:3.9,take1:4.7,pull1:5.0,wind1:5.85,tie1:6.5,go1:7.4,stop2:9.6,spin:14.9,stop:19.0,beg:21.0,back:25.2,hope:26.6,hook:27.6,last:29.3,black:30.0,fist:31.0,close:32.7,tight:34.25,rise:34.7,tug:35.3,light:36.4,snap:37.4,fall:37.95,leave:39.3,girl:40.7,offer:42.2,knot:44.0,two:45.3,knit:45.7,walk:47.0,give:49.6,keep:50.7,text:50.2};
export const TAKE=[10.15,11.25,12.15,12.9,13.9,14.3,14.65];                       // the moments a thread leaves his hand
const SP=T_([0,1],[9.9,1],[14,1.08],[18.6,1.08],[19.1,.8],[19.7,1.1],[20.8,1.32],[25,1.32],[26.3,1.08],[27.5,1],[29.4,.85],[30,1],[36.9,1],[37.36,.35],[37.9,.45],[38.3,1.05],[39.5,1.2],[41.8,1.2],[42.6,1],[43.7,1],[44.05,.55],[44.6,.9],[45,1],[60,1]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
const Sn=300,integ=(V,x0=0)=>{const q=[x0];for(let i=1;i<=(END+2)*Sn;i++)q.push(q[i-1]+V((i-.5)/Sn)/Sn);return t=>{const i=cl(t,0,END+1.9)*Sn,a=i|0;return mix(q[a],q[a+1],i-a)}};
// ---- him: where he is
const WALK=integ(T_([0,1.3],[.8,1.3],[1.05,.55],[1.35,1.2],[2.6,1.25],[3.3,0],[7.35,0],[7.8,1.25],[9.0,1.25],[9.6,0],[21.7,0],[22.2,.75],[24.2,.55],[24.9,0],[46.9,0],[47.5,1.15],[48.7,1.15],[49.3,0],[50.9,0],[51.5,1.05],[60,1.05]));
export const X=t=>WALK(t)+.34*ss(35.35,35.95,t)*(1-ss(37.35,38.0,t))-.12*ss(37.4,37.9,t);
export const X2=X(5),X3=X(12),X6=X(28),X7=X(46),X10=X(50),G0=X2+.80;
const V=t=>(X(t+.03)-X(t-.03))/.06;
export const turn=T_([0,1],[14.9,1],[60,1]);
// the spin: one turn after another, faster and faster, then it stops at once
export const PH=integ(T_([0,0],[14.9,0],[15.4,3.2],[16.5,8],[17.6,14.5],[18.6,16.5],[18.98,0],[60,0])),PHE=PH(19.5),phase=t=>PH(t)*(Math.round(PHE/(2*PI))*2*PI/PHE);
const facing=t=>t>14.9&&t<19?cos(phase(t)):1,spinK=t=>bump(14.9,15.5,18.85,19.05,t);
// ---- how much of the scarf is left, in metres; the band round his neck; the light in his heart
const len0=T_([0,2.12],[5.0,2.12],[6.2,1.92],[9.9,1.92],[60,1.92]);
export const len=t=>{let l=len0(t);TAKE.forEach((k,i)=>l-=(i<4?.24:.08)*ss(k-.1,k+.5,t));return t<14.9?l:mix(l,.0,ss(15.2,18.75,t))};
export const band=T_([0,1],[27.7,1],[29.2,.12],[29.5,0],[60,0]);
export const glow=t=>{const p=t>24&&t<34?.05*sin(t*7):0;return Math.max(0,p*.6+T_([0,1.1],[3,1.0],[6.5,1.3],[8,1.1],[11,1.0],[14,.85],[17,.72],[19,.6],[21,.45],[24.5,.34],[26.7,.44],[27.6,.34],[29.3,.16],[30.4,.10],[32.6,.12],[32.8,.30],[34,.42],[35,.75],[36.4,1.0],[37.35,1.75],[38.2,1.25],[40,1.1],[43.9,1.1],[44.1,1.8],[45,1.35],[60,1.25])(t))};
export const reachPx=T_([0,820],[6,820],[10,740],[14,660],[17,620],[19,460],[21,330],[25,260],[27,280],[29.5,190],[33,230],[34.5,420],[36.4,760],[37.4,1150],[39,900],[43.9,900],[44.6,1250],[47,1700],[60,1900]);
export const hope=T_([0,0],[38,0],[40.5,.16],[43.9,.36],[44.6,.52],[47,.80],[50,1],[60,1]),storm=T_([0,1],[3.4,.75],[5,.45],[9,.45],[14.5,.5],[17,.7],[19.1,.5],[20.5,1.05],[24,1.35],[26.5,1.1],[29.5,1.3],[34,.7],[37.3,.75],[38.2,.4],[41,.16],[43,0],[60,0]),near=T_([0,0],[44,0],[49,1],[60,1]);
// ---- the end of the scarf in his hand
export const TH=t=>{const x=X(t);return t<9?[x+.21,gy(x)+.80]:[x+.15,gy(x)+.95]};
export const holdK=t=>Math.max(bump(4.35,4.6,6.5,6.75,t),bump(9.55,9.95,14.75,14.95,t));
// ---- the others. per(): anybody, anywhere
const per=(p,x,y,d,t,sc,o={})=>({...full(p,x,y+gy(x),d,t),sc,col:'shade',glow:1,heart:0,s:0,set:0,blink:0,gasp:0,grit:0,grin:0,hat:'',tie:0,al:1,...o}),blk=(t,q)=>1-ss(0,.08,Math.abs(((t+q*1.7)%3.4)-1.7));
export const neckOf=P=>{const k=P.sc||1,L=P.lean,w=P.dir*Math.min(1,P.wide??1);return[P.X+((P.x-P.X)+w*sin(L)*126*U)*k,P.Y+((P.y-P.Y)+cos(L)*126*U)*k]},handOf=(P,w)=>{const h=hand(P.raw,w),k=P.sc||1;return[P.X+P.dir*h[0]*k,P.Y+h[1]*k]};
// somebody who goes where F(t) says: his feet follow the ground he covers
const mover=(F,sc,t,{face=0,lean=4,run=.62,duty=.6,arms=.8,v1=.7}={})=>{const x=F(t),v=(F(t+.03)-F(t-.03))/.06,d=face||(v<-.06?-1:1),k=ss(.08,v1,Math.abs(v)),w=step(x*Math.sign(v||1)*1/sc,run,duty,.3,arms),s=set(S0,{hy:.742+.004*sin(t*2.2+x),ns:6,ne:16,fs:8,fe:14}),p=lerp(s,w,k);for(const i of[8,9,10,11,12,13])p[i]=mix(s[i],w[i],k);p[2]=lean*k+1;p[3]=-2;return{p,x,v,d,k}};
const toW=(p,w,P,x,d,sc,y)=>reach(p,w,(P[0]-x)*d/sc,(P[1]-y-gy(x))/sc),shiver=(t,q,k)=>.011*k*sin(t*41+q*3);
const coldP=(t,q=0)=>set(S0,{hy:.70,lean:15+1.5*sin(t*19+q),head:14,ns:36,ne:98,fs:46,fe:104,nx:.08,fx:-.07});
// the little girl: cold at the road, warm with his thread, carried off with the others, and back
export const GSC=.63,GX=T_([0,G0],[7.7,G0],[9.9,X3-1.02],[14.6,X3-1.02],[15.4,X3-1.75],[19.6,X3-1.75],[20.2,X3-1.5],[22.7,X3+1.75],[23.0,X3+1.95],[23.75,X3+1.95],[25.6,X3+5.6],[36,X6+3.1],[40.5,X6+3.1],[42.0,X6+.80],[46.9,X6+.80],[47.4,X(47.4)+.66],[47.9,X(47.9)+.62],[60,X(60)+.62]);
const GXX=t=>t>47.9?X(t)+.62:GX(t);
export function girl(t){if(t>25.6&&t<36.2)return null;const far=bump(35,36,40.6,42.2,t),sc=mix(GSC,.40,far),gYl=.62*far-(t>8.2&&t<26?.0:0)+.10*bump(7.6,8.2,14.7,15.4,t)-.32*bump(14.7,15.5,19.6,20.6,t)+.12*bump(20,20.8,25,26,t);let{p,x,v,d}=mover(GXX,sc,t,{run:.60,lean:5}),o={hat:'beanie',blink:blk(t,.4)};
 if(t<7.7){d=-1;const c=1-ss(6.1,6.7,t);p=lerp(set(S0,{hy:.742,lean:-3,head:-16-6*ss(3.6,4.2,t)+10*ss(6.8,7.3,t),ns:8+10*bump(6.5,6.7,7.2,7.5,t),ne:20,fs:12,fe:20}),coldP(t),c*.9+0*c);if(t>3.4&&t<6.1)p[3]=mix(p[3],-22,ss(3.4,3.9,t)*.9);const h=bump(6.55,6.7,6.85,7.0,t);p[9]+=.12*h;p[12]+=.12*h;p[1]+=.10*h;x+=shiver(t,1,c);o.s=.85*c;o.grin=ss(6.45,6.7,t)*(1-ss(7.6,8.2,t)*.5)}
 else if(t<14.7){d=t<9.8?1:1;p[3]=-12;o.grin=.5}else if(t<20){d=1;p[3]=mix(-12,-2,ss(14.7,15.1,t));o.grin=.5*(1-ss(14.7,15,t));p=lerp(p,set(S0,{lean:-6,head:-6,ns:60,ne:96,fs:66,fe:92,nx:.14,fx:-.16}),bump(15.4,15.8,19.3,19.9,t));o.gasp=bump(15.2,15.5,19.2,19.7,t)*.7;o.s=ss(19.2,19.8,t)*.7}
 else if(t<26){if(t>22.95&&t<23.8){d=-1;p=set(S0,{hy:.742,lean:4,head:-14,fs:mix(20,96,bump(23.1,23.3,23.5,23.7,t)),fe:24,ns:6,ne:16})}o.s=.8}
 else if(t<40.5){d=-1;p=set(S0,{hy:.742,lean:4,head:-4});o.s=.6}
 else if(t<47){d=-1;const up=ss(41.9,42.4,t);p=lerp(p,set(S0,{hy:.738,lean:7,head:-10,nx:.1,fx:-.1}),up);o.s=.4*(1-ss(42,42.6,t));o.grin=ss(43.9,44.2,t);
  const N=[X6+.80-.06,gy(X6)+1.02*GSC+.10],K=knotAt(t),k=ss(42.2,42.5,t),q=ss(42.75,43.3,t),r=ss(44.5,45,t),a=[mix(N[0],K[0]+.035,q)+.05*sin(t*8)*bump(42.4,42.6,42.8,43,t),mix(N[1],K[1]+.02*sin(t*11)*bump(43.3,43.5,43.9,44.05,t),q)],b=[...p];toW(b,'f',a,x,-1,sc,gYl);toW(b,'n',[a[0]+.03,a[1]-.05],x,-1,sc,gYl);const kk=k*(1-r);for(let i=4;i<8;i++)p[i]=mix(p[i],b[i],kk)}
 else{p[3]=-12;o.grin=1}
 o.tie=t<5.9?0:t<42.55?ss(5.95,6.5,t):0;o.al=t<30?1-ss(X3+3.4,X3+5.2,x):ss(36.2,37.6,t);return per(p,x,gYl,d,t,sc,o)}
export const knotAt=t=>[X6+.45,gy(X6)+.86-.02*ss(44,44.3,t)];
// the seven who take a thread. Four ask, three no longer do
const PE=[[1.0,''],[.92,'bun'],[1.06,'cap'],[.95,''],[1.0,'beanie'],[.94,'bun'],[1.05,'']],SLOT=.60,OFF=X3+.98;
const LN=[.05,.15,.26,.10,-.06,.18,-.36];                                       // nearer or further than he is
const GOT=[-1.15,-1.85,-1.70,-2.45,1.15,1.90,1.95];                                  // where they pull from
export function person(i,t){const[sc0,hat]=PE[i],k=TAKE[i],asks=i<4,q=i*1.3;if(t<7.4||t>25.8)return null;
 const F=u=>{let s=i;for(let m=0;m<i;m++)s-=m<4?ss(TAKE[m]+.15,TAKE[m]+.75,u):.35*ss(TAKE[m],TAKE[m]+.6,u);let x=OFF+SLOT*Math.max(0,s)-(asks?0:.18)*ss(k-.6,k-.1,u)+(3.9+.35*i)*(1-ss(7.4,9.7+.22*i,u));const g=X3+GOT[i];x=mix(x,g,ss(k+.35,k+(asks?1.75:1.0),u));x+=Math.sign(GOT[i])*.34*ss(15.2,18.6,u);
  const go=asks?[19.4,20.15,19.6,20.45][i]:19.4+.1*i;x+=Math.max(0,u-go)**1*1.45*ss(go,go+.7,u);return x};
 const passing=t>19.3,ly=mix(LN[i]*(asks?ss(k+.4,k+1.2,t):ss(9.5,12,t)),.10+.05*i,i<4?ss(19.2,20.5,t):0),sc=sc0*.93*(1-ly*.35);let{p,x,v,d,k:wk}=mover(F,sc,t,{lean:passing?5:4});const o={hat,blink:blk(t,q)};
 if(t<k+.35){d=-1;const c=1-ss(k,k+.5,t),wait=ss(9.2+.2*i,9.9+.25*i,t)*(1-ss(k+.1,k+.35,t));x+=shiver(t,i,c*.8);const r=[...p];p[2]=mix(p[2],9,wait);const turnNow=bump(k-.75,k-.25,k+.05,k+.3,t);if(asks){const e=eh(t);const a=[...p];a[2]=p[2]=mix(p[2],10,turnNow);toW(a,'f',[mix(x-.42*sc,e[0]+.03,turnNow),mix(gy(x)+ly+1.02*sc,e[1],turnNow)],x,-1,sc,ly);for(const n of[6,7])p[n]=mix(p[n],a[n],Math.max(wait*(i<4?1:.8),turnNow))}
   else{const a=[...p],e=neck1(t);toW(a,'f',[mix(x-.42*sc,e[0]+.12,turnNow),mix(gy(x)+ly+1.02*sc,e[1]-.12,turnNow)],x,-1,sc,ly);for(const n of[6,7])p[n]=mix(p[n],a[n],Math.max(wait,turnNow))}
   p[3]=-4;o.s=.5*c;o.grin=ss(k-.05,k+.2,t)}
 else if(!passing){d=Math.sign(GOT[i]);const pl=ss(14.9,15.6,t),nk=ss(k+.3,k+.6,t);if(pl>0){const w=sin(t*6+q);p=lerp(p,set(S0,{hx:.05,hy:.665+.012*w,lean:24+3*w,head:-14,nx:.30,fx:-.32,fa:-16,fy:A+.03}),pl)}const a=[...p];reach(a,'f',.17,1.06+.02*sin(t*6+q));reach(a,'n',.06,1.00+.02*sin(t*6+q));for(let n=4;n<8;n++)p[n]=mix(p[n],a[n],nk);o.grin=1}
 else{d=1;o.grin=.8;if(t<[19.4,20.15,19.6,20.45,19.4,19.5,19.6][i]){p=lerp(p,set(S0,{lean:0,head:-4}),.5)}}
 o.tie=t<k?0:ss(k+.25,k+.7,t)*(t>18.6?2:1);o.al=t>19.3?1-ss(X3+3.0,X3+5.0,x):1;o.lane=ly;return per(p,x,ly,d,t,sc,o)}
// the end of the thread he offers: between his two hands, then out to them
const eh=t=>{let k=0;for(const q of TAKE.slice(0,4))k=Math.max(k,bump(q-.6,q-.15,q+.05,q+.4,t));const a=TH(t);return[mix(a[0]+.10,X3+.50,k),mix(a[1]+.05,gy(X3)+1.03,k)]};export const offerAt=eh;
const neck1=t=>{const x=X(t);return[x+.05,gy(x)+1.27]};
// the tall one, in a scarf made of everybody's threads
export const TS=1.42,TX=T_([0,X6+6],[25.2,X6+5.2],[27.0,X6+1.18],[28.2,X6+1.18],[30.2,X6+3.05],[34.3,X6+3.05],[35.35,X6+3.05],[35.95,X6+3.25],[36.5,X6+3.2],[37.35,X6+2.55],[37.95,X6+2.72],[39.9,X6+2.72],[42.4,X6+6.6],[60,X6+9]);
let TG=null;const TUG=()=>TG||(TG=[...tall(37.4199).raw]);
export function tall(t){if(t<25.1||t>42.3)return null;const sc=TS,ly=-.05;let{p,x,v,d,k}=mover(TX,sc,t,{lean:6,run:.62});const o={tallOne:1,blink:blk(t,2)};
 if(t<28.25){d=-1;const l=ss(26.9,27.5,t),h=bump(27.15,27.55,28.0,28.6,t),b=ss(27.75,28.2,t);p=lerp(p,set(S0,{hy:.735,lean:mix(8,14,h),head:16,ns:-8,ne:26,nx:.16,fx:-.14}),l);const a=[...p],n=neck1b(t);toW(a,'f',[mix(n[0]+.09,x-.50,b),mix(n[1]-.02,gy(x)+1.02,b)],x,-1,sc,ly);for(const i of[6,7])p[i]=mix(p[i],a[i],h);o.grin=ss(26.6,27,t)}
 else if(t<34.4){d=1;const a=[...p];reach(a,'n',-.02,.98);reach(a,'f',.15,1.02);for(let i=4;i<8;i++)p[i]=mix(p[i],a[i],ss(28.25,28.6,t));if(t>34.15)p=lerp(p,set(S0,{lean:-12,head:-10,nx:.2,fx:-.2,ns:p[4]+10,ne:p[5],fs:p[6]+10,fe:p[7]}),ss(34.22,34.36,t));o.grin=t<34.2?.8:0;o.gasp=ss(34.22,34.35,t)}
 else if(t<37.42){d=-1;const w=sin(t*9)*bump(35.3,35.6,37.2,37.4,t),k2=ss(36.3,37.3,t),q=set(S0,{hx:mix(.10,.0,k2),hy:mix(.62,.66,k2),lean:mix(-16,22,k2)+2*w,head:mix(6,-10,k2),nx:mix(.30,.36,k2),fx:mix(-.26,-.34,k2),fa:-22*k2,fy:A+.05*k2});p=lerp(set(S0,{lean:2,head:2,nx:.12,fx:-.12}),q,ss(34.9,35.35,t));const H=th2(t);toW(p,'n',[H[0]-.02,H[1]-.03],x,-1,sc,ly);toW(p,'f',[H[0]+.10,H[1]+.03],x,-1,sc,ly);o.gasp=bump(34.2,34.3,34.7,34.9,t)+ss(36.5,36.9,t);o.grit=bump(35,35.2,36.3,36.5,t);o.set=bump(34.8,35,36.2,36.4,t)}
 else{d=-1;const f=ss(37.42,37.95,t),g=ss(38.9,39.8,t),fallP=set(S0,{hx:.10,hy:mix(.60,.17,f**1.6),lean:mix(-10,-34,f)+8*Math.exp(-Math.max(0,t-37.95)*5)*sin((t-37.95)*16)*(t>37.95?1:0),head:mix(-10,14,f),ns:mix(100,-38,f),ne:20,fs:mix(110,-30,f),fe:18,nx:mix(.2,.62,f),ny:mix(.1,.30,bump(37.5,37.8,38.0,38.3,t))+0*f,fx:mix(-.1,.56,f),fy:mix(A,.20,bump(37.5,37.8,38.0,38.3,t)),na:20*f,fa:20*f});if(t<39.0)p=t<37.7?lerp(TUG(),fallP,ss(37.42,37.68,t)):fallP;else if(t<39.95)p=lerp(fallP,set(S0,{lean:18,head:20,ns:30,ne:40,nx:.14,fx:-.12}),ss(39.05,39.85,t));else{d=1;p[2]=14;p[3]=16}o.gasp=bump(37.4,37.45,38.4,38.7,t);o.s=ss(38.6,39,t)}
 o.al=(t<34?ss(X6+5.2,X6+3.2,x)+0:1)*(1-ss(X6+4.6,X6+6.2,x));if(t<27)o.al=1-ss(X6+3.6,X6+5.2,x);return per(p,x,ly,d,t,sc,o)}
const neck1b=t=>{const P=pose(t);const n=neckOf(P);return[n[0]+.17,n[1]-.12]};
// the thread between them, when it is tight: his fist, the tall one's hands
export const fistAt=t=>{const x=X(t),k=ss(34.7,35.3,t),l=ss(37.35,37.6,t);return[x+mix(.24,mix(.40,.26,l),k),gy(x)+mix(.74,mix(1.0,1.06,l),k)+.008*sin(t*31)*bump(35.2,35.4,37.2,37.4,t)]};
export const th2=t=>{const x=TX(t);return[x-mix(.62,.80,ss(35.3,36.3,t)),gy(x)+1.36+.01*sin(t*27)*bump(35.2,35.4,37.2,37.4,t)]};
// those who look on, and go: small, far behind
const WS=[[1.55,39.0,1],[2.1,39.5,1],[2.62,40.0,1],[3.6,39.25,1],[4.05,39.8,1]];
export function watcher(i,t){if(t<36||t>44.5)return null;const[dx,go]=WS[i],sc=.60*PE[i][0]*.93,F=u=>X6+dx+Math.max(0,u-go)*1.05*ss(go,go+.6,u);let{p,x,d}=mover(F,sc,t,{lean:7});if(t<go){d=-1;p=set(S0,{hy:.742,lean:3,head:2,ns:5,ne:14})}p[3]=t<go?2:8;return per(p,x,.66+.05*(i%2),d,t,sc,{hat:PE[i][1],tie:1,s:.55,set:.4*(1-ss(go,go+.3,t)),blink:blk(t,i),al:ss(36.2,37.4,t)*.85*(1-ss(X6+4.2,X6+6,x))*(1-ss(42.8,44,t))})}
// two come back in the morning, each with a thread to give
export function friend(i,t){if(t<44.6)return null;const j=[1,0][i],sc=PE[j][0]*.95,F=u=>{const a=X6+mix(5.4+.7*i,1.55+.62*i,ss(44.6,46.0+.2*i,u)),b=X(u)-[1.0,1.62][i];return mix(a,b,ss(46.9+.1*i,48.9+.15*i,u))},ly=.12+.10*i;let{p,x,v,d}=mover(F,sc,t,{lean:4});if(t<47){d=-1;const a=[...p],k=bump(45.3+.15*i,45.7+.15*i,46.4,46.8,t);toW(a,'f',[x-.52*sc,gy(x)+ly+1.02*sc],x,-1,sc,ly);for(const n of[6,7])p[n]=mix(p[n],a[n],k)}else d=t<49.2+.1*i?(v<-.05?-1:1):1;p[3]=-6;return per(p,x,ly,d,t,sc,{hat:PE[j][1],tie:1,grin:1,blink:blk(t,i+5),al:1-ss(X6+3.2,X6+4.8,x)})}
// the last one at the road, as cold as she was
export const CX=X10+1.27;
export function stranger(t){if(t<46.5)return null;const c=1-ss(50.35,50.8,t),a=ss(48.9,49.5,t)*(1-ss(50.1,50.5,t)),sc=.96;let p=lerp(set(S0,{hy:.742,lean:-2,head:-6}),coldP(t,2),c);const q=[...p];toW(q,'n',[CX-.52+.30*ss(50.2,50.6,t),giveAt(t)[1]],CX,-1,sc,0);for(const n of[4,5])p[n]=mix(p[n],q[n],a);const go=u=>CX+1.12*Math.max(0,u-51.35)*ss(51.35,51.9,u);let d=-1,x=CX+shiver(t,2,c);if(t>51.2){d=1;x=go(t);p=mover(go,sc,t,{lean:4}).p}return per(p,x,.05*ss(51,51.6,t),d,t,sc,{hat:'cap',s:.7*c,grin:ss(50.4,50.8,t),tie:ss(50.3,50.7,t),blink:blk(t,3)})}
export const giveAt=t=>{const x=X10,k=ss(49.45,49.95,t);return[mix(x+.20,x+.60,k),gy(x)+mix(1.12,1.36,k)]};
// ---- him: what he does
const at=(p,w,P,t)=>{const x=X(t);return reach(p,w,P[0]-x,P[1]-gy(x))},KN={hx:-.05,hy:.42,lean:20,head:4,nx:.22,fx:-.30,fy:.1,fa:-58};
const Z={
 storm:t=>{const g=bump(.75,1.0,1.4,1.9,t),p=step(X(t),.62,.62,0,.6);p[2]=13+11*g;p[3]=2+8*g;p[1]-=.03*g;const q=[...p];reach(q,'f',mix(.26,.30,g),mix(1.10,1.42,g));p[6]=q[6];p[7]=q[7];return p},
 look:t=>set(S0,{hy:.735,lean:12*ss(3.3,3.8,t),head:16*ss(3.3,3.8,t),ns:-6,ne:20,fs:20,fe:26}),
 kneel:t=>{const p=set(S0,KN),g=[G0-.150,gy(G0)+.715],a=TH(t),k=ss(5.05,5.75,t),w=(t-5.8)*2*PI/.62,c=bump(5.75,5.9,6.4,6.55,t),e=ss(6.5,6.8,t);p[3]=mix(4,-2,ss(6.4,6.7,t));const u=ss(4.0,4.6,t);at(p,'n',[mix(X2-.02,a[0],u*(1-e)),mix(gy(X2)+.62,a[1],u*(1-e))],t);return at(p,'f',[mix(mix(a[0]+.05,g[0]-.02,k)+.050*cos(w)*c,X2+.24,e),mix(mix(a[1]+.05,g[1],k)+.045*sin(w)*c,gy(X2)+.50,e)],t)},
 offer:t=>{const tired=ss(12.2,14.4,t),p=set(S0,{hy:.737+.004*sin(t*2.4),lean:mix(4,7,tired),head:mix(-3,6,tired),nx:.12,fx:-.12});at(p,'n',TH(t),t);return at(p,'f',eh(t),t)},
 startle:t=>set(S0,{hy:.72,lean:-6*sin(t*7),head:4,ns:-30,ne:40,fs:60,fe:50,nx:.16,fx:-.16}),
 spin:t=>{const w=phase(t),k=spinK(t);return set(S0,{hy:.752,lean:-3+5*sin(w*.5),head:8+4*sin(w),ns:mix(-30,-92,k),ne:-12,fs:mix(50,92,k),fe:12,nx:.03,fx:mix(-.12,-.05,k),fy:A+.13*k,fa:-24*k,na:0})},
 dizzy:t=>{const q=t-19.0,e=Math.exp(-q*1.3);return set(S0,{hx:.05*sin(q*5)*e,hy:.70,lean:17*sin(q*5.2)*e+6,head:14*cos(q*4.6)*e+8,ns:-40*e+4,ne:30,fs:52*e+8,fe:34,nx:.18,fx:-.18})},
 cold:t=>{const p=coldP(t);p[1]=.715;return p},
 beg:t=>{const m=V(t),k=ss(.1,.5,m),s=set(S0,{hy:.715,nx:.10,fx:-.10}),p=lerp(s,step(X(t),.44,.64,0,.3),k);p[2]=mix(14,18,k);p[3]=2;p[4]=16;p[5]=62;const dn=ss(24.2,24.9,t);p[2]-=4;reach(p,'f',mix(.60,.20,dn)+.012*sin(t*23),mix(1.16,.72,dn)+.010*sin(t*29));return p},
 knees:t=>{const h=bump(26.5,26.95,27.5,27.75,t),z=ss(27.8,29.4,t),p=set(S0,{hx:-.05,hy:mix(.40,.36,z),lean:mix(mix(24,6,h),28,z),head:mix(mix(18,-30,h),20,z),nx:.2,fx:-.32,fy:.1,fa:-58,ns:22,ne:20});const q=[...p];reach(q,'f',.46,1.02);p[6]=mix(mix(30,24,z),q[6],h);p[7]=mix(14,q[7],h);if(t>33){p[2]=26;p[3]=mix(24,2,ss(34.2,34.6,t));at(p,'f',fistAt(t),t);const f=fistAt(t);at(p,'n',[f[0]-.07,f[1]-.03],t)}return p},
 tug:t=>{const w=sin(t*9.5)*bump(35.2,35.5,37.1,37.35,t),k=ss(35.9,37.3,t),p=set(S0,{hx:mix(-.10,-.24,k),hy:mix(.67,.585,k)+.01*w,lean:mix(-6,-27,k)+2*w,head:mix(4,12,k),nx:.32,fx:-.28,na:8});const f=fistAt(t);at(p,'f',f,t);return at(p,'n',[f[0]-.11,f[1]-.03],t)},
 won:t=>{const b=bump(37.4,37.6,37.75,38.0,t),p=set(S0,{hx:-.04*b,hy:.735+.005*sin(t*2.6),lean:mix(-1,-14,b),head:mix(-1,4,b),nx:.13,fx:mix(-.12,-.24,b),ns:4,ne:14});at(p,'f',fistAt(t),t);const q=[...p];reach(q,'n',.02,.78);return p},
 knot:t=>{const p=set(S0,{...KN,hx:-.04,hy:.41,lean:18,head:6-6*ss(44,44.5,t)}),K=knotAt(t),k=ss(41.6,42.6,t),f=fistAt(t),r=ss(44.7,45.3,t),x=X(t),g=gy(x),j=.02*sin(t*10)*bump(43.3,43.5,43.9,44.05,t);at(p,'f',[mix(mix(f[0],K[0]-.03,k),x+.26,r),mix(mix(f[1]-.32*ss(41.2,41.7,t)*(1-k),K[1]-.01+j,k),g+.52,r)],t);return at(p,'n',[mix(mix(x+.1,K[0]-.09,k),x+.16,r),mix(mix(g+.5,K[1]-.06,k),g+.52,r)],t)},
 home:t=>{const m=V(t),k=ss(.1,.8,m),p=lerp(set(S0,{hy:.742,lean:2,head:-4}),step(X(t),.62,.61,0,.8),k);p[2]=mix(1,4,k);p[3]=-5+9*bump(49.3,49.6,50.2,50.5,t);const q=[...p],s=ss(50.55,50.95,t);reach(q,'n',.13,1.12);for(const n of[4,5])p[n]=mix(p[n],q[n],s);const r=[...p],a=bump(49.35,49.7,50.15,50.5,t);at(r,'f',giveAt(t),t);for(const n of[6,7])p[n]=mix(p[n],r[n],a);return p}};
const base=t=>{const m=V(t),k=ss(.08,.7,m),w=step(X(t),.62,.62,0,.8);w[2]=6;w[3]=-3;return lerp(set(S0,{hy:.742}),w,k)};
const CLIPS=[[0,Z.storm],[2.95,base,.3],[3.25,Z.look,.3],[3.95,Z.kneel,.5],[6.85,base,.45],[9.45,Z.offer,.35],[14.72,Z.startle,.2],[14.95,Z.spin,.3],[19.0,Z.dizzy,.10],[20.1,Z.cold,.5],[20.9,Z.beg,.45],[24.75,Z.knees,.55],[34.75,Z.tug,.55],[37.4,Z.won,.18],[41.1,Z.knot,.6],[46.3,Z.home,.6]];
export function pose(t){const x=X(t),p=act(CLIPS,t),sh=(ss(20,21,t)*(1-ss(29.8,30.2,t)))*.5,b=(...a)=>bump(...a,t),B=full(p,x+shiver(t,0,sh),gy(x),facing(t),t);if(t>14.9&&t<19)B.wide=.55+.45*Math.abs(facing(t));B.glow=glow(t);B.col='hero';B.heart=1;B.sc=1;
 B.gasp=Math.max(b(3.35,3.5,3.8,4.1)*.3,b(14.65,14.8,18.9,19.3),b(27.6,27.75,28.4,28.8)*.7,b(35.35,35.45,35.8,36)*.4,b(40.7,41,41.4,41.7)*.35);B.grit=Math.max(b(.8,.95,1.5,1.9)*.7,b(35.0,35.2,37.3,37.45));
 B.grin=Math.max(b(5.9,6.3,7.6,8.2),b(9.9,10.1,12.2,13.4)*.9,b(26.7,26.9,27.5,27.62)*.7,ss(43.9,44.2,t));B.s=Math.max(b(13.2,14,14.6,14.75)*.35,b(19.1,19.5,26.4,26.7)*.8,b(27.75,28.1,34.2,34.7),b(39.4,39.8,41.4,41.8)*.5);B.set=Math.max(b(0,.05,2.9,3.2)*.5,b(34.6,34.8,37.8,38.4)*.9);
 B.blink=Math.max(...[2.4,7.7,11.7,20.5,23.4,26.3,39.5,42.9,46.6,48.3,51.4].map(q=>1-ss(0,.07,Math.abs(t-q))),b(19.1,19.2,19.5,19.7)*.7,b(28.6,29.3,33.6,34.2)*.85);return B}
export const lookOut=t=>t;
export const FLY=[],HELD=[],SOLID=[],ground=x=>gy(x),QUIET=[[30.35,31.05]],FASTARM=[[14.6,19.4],[37.2,37.8]],spin=spinK;
export const dark=t=>bump(29.35,30.1,33.35,33.5,t);
// ---- the black: his hand, close. open 1 -> 0; how far the thread has run through it
export const fist=t=>({a:bump(30.95,31.7,33.55,34.05,t),open:1-ss(32.52,32.72,t)+.05*sin(t*17)*bump(31.2,31.8,32.4,32.5,t),run:t<32.7?900*Math.max(0,t-31)-120*Math.max(0,t-32.3):900*1.7-48,jerk:t>32.7?Math.exp(-(t-32.7)*5)*sin((t-32.7)*46):0});
export const scarf=()=>rope(pose,15.6,{wind:t=>T_([0,1],[2.8,.95],[3.5,.55],[4.4,.05],[7.3,.05],[8,.30],[9.4,.16],[60,.12])(t)+.25*bump(.7,.95,1.4,1.9,t),len,hold:()=>null});
// ---- camera: he stands on the same line, the lens comes nearer when it matters
const CZ=T_([0,300],[2.8,300],[4.7,415],[6.7,415],[8.2,290],[10,285],[13.4,258],[15.6,250],[18.6,250],[19.6,275],[21.5,278],[24.8,300],[26.6,272],[28.6,285],[30,300],[33.8,300],[34.4,262],[36.4,250],[37.3,258],[38.3,234],[40.4,246],[42.2,385],[44.4,425],[45.4,330],[47,290],[49.3,300],[51,285],[53,262]),CX_=T_([0,-.52],[1.9,-.42],[4.6,.36],[6.8,.42],[8.2,.35],[9.8,.62],[13.4,.45],[15.6,.0],[18.8,.0],[20.2,.25],[22,.55],[24.8,.45],[26.6,.72],[28.2,.70],[30,1.0],[34.3,1.42],[36.6,1.42],[38.0,1.66],[39.5,1.60],[41.5,1.05],[42.6,.42],[44.6,.42],[46.2,.75],[47.6,.25],[49.4,.50],[51,.45],[53,.30]);
export const cam=t=>{const sq=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r):0,s=sq(E.stop,.030,8)+sq(E.tight,.022,9)+sq(E.fall,.04,7)+.010*spinK(t)*ss(16.5,18.5,t),x=WALK(t)+CX_(t),z=CZ(t);return{x:x+s*sin(t*83),y:348/z+s*sin(t*71+1),z}};
// ---- the few words, small and quiet, only where the idea turns: [words, from, to, height on the picture]
export const WORDS=[['He never said no.',10.9,14.1,850],['Then he needed one.',21.2,24.7,850],['This one is mine.',32.72,35.3,500],['Say no. See who stays.',39.3,42.3,850],['Keep one thread for yourself.',50.2,60,410]];

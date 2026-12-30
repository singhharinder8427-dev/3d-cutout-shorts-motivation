// "Dad Never Let Go of the Bike" in numbers. Metres, y up, along one street. They ride round the block: house 0 and house 4 are their own.
import {full,set,S0,hand,neck,reach,track,ss,mix,cl,gait,U} from '../../kit/flat2d/people.js';import {ropes} from '../../kit/flat2d/scarf.js';import {W,GP} from './street.js';export {ss,mix,cl,U,neck};
const A=.056,PI=Math.PI,sin=Math.sin,cos=Math.cos,D=PI/180,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),T_=(...a)=>track(a);export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=50.3,CRF=17,HM=44.28;                                   // HM = the place in front of their house, the second time
export const E={lamp1:4.1,lamp2:8.3,friends:9.6,lamp3:13.0,meet:14.7,gulp:15.7,off:16.6,say:19.0,grab:20.15,tip:20.75,crash:21.35,still:21.9,reach:23.7,wait:24.75,up:25.5,bike:27.7,mount:28.6,go:29.4,stop:30.6,porch:33.0,sit:35.0,rise:37.9,street:39.9,shaky:41.0,hand:41.6,free:44.3,first:45.0,second:45.75,third:46.5,text:46.6};
const SP=T_([0,1],[13,1.02],[20.1,1],[20.7,.62],[21.3,.45],[21.6,.6],[22.2,1],[24,1.1],[27,1.12],[30,1],[33,1.12],[35,1.15],[37,1.12],[40,1.2],[41.5,1],[44,1],[45,.92],[47,1],[60,1]),Wt=[0];while(Wt[Wt.length-1]<END)Wt.push(Wt[Wt.length-1]+SP(Wt[Wt.length-1])/FPS/4);
export const NF=Math.floor((Wt.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(Wt.length-1.001,f*4),a=i|0;return mix(Wt[a],Wt[a+1],i-a)},film=t=>{let a=0,b=Wt.length-1;while(b-a>1){const m=(a+b)>>1;Wt[m]<t?a=m:b=m}return a/4/FPS};
const Sn=240,integ=V=>{const q=[0];for(let i=1;i<=(END+1)*Sn;i++)q.push(q[i-1]+V((i-.5)/Sn)/Sn);return t=>{const i=cl(t,0,END+.9)*Sn,a=i|0;return mix(q[a],q[a+1],i-a)}};
// ---- the bike: how far it has come, how big it is
const run0=integ(T_([0,2.55],[13.2,2.6],[14.7,0],[16.65,0],[17.7,2.5],[20.1,2.6],[20.75,0],[60,0])),RK=(HM+.30-.30)/run0(20.8);export const RUN=t=>.30+run0(t)*RK;
export const age=t=>ss(E.lamp1-.35,E.lamp1+.5,t)+ss(E.lamp2-.35,E.lamp2+.5,t)+ss(E.lamp3-.35,E.lamp3+.5,t);
const byAge=(L,t)=>{const a=Math.min(2.999,age(t)),i=a|0;return mix(L[i],L[i+1],a-i)};
export const K=t=>byAge([.60,.74,.86,1.0],t),SC=t=>byAge([.60,.72,.82,.90],t),LAMPS=[-1.15,RUN(E.lamp1),RUN(E.lamp2),RUN(E.lamp3),HM-1.35,HM+2.45,HM+6.2,HM-5.2];
const ST=20.75;                                                                  // from here the bike lies, is lifted, and leaves without him
const goX=integ(T_([0,0],[29.3,0],[30.0,.72],[31.0,.95],[32.6,1.08],[33.4,2.2],[34.2,2.6],[60,2.6]));
export function bike(t){const k=K(t),X=RUN(t),far=.55*ss(30.4,33.6,t);let x=X,rot=0,lay=0,y=0,spin=null,roll=X/(.33*k);
 if(t>20.1&&t<=21.35){rot=-.34*ss(20.45,21.1,t);y=.02*ss(20.4,20.8,t)}
 if(t>21.1){const q=ss(21.2,21.62,t),up=ss(27.75,28.45,t),b=bump(21.6,21.68,21.7,21.85,t);rot=-.34*(1-q);lay=ss(21.25,21.6,t)*(1-up)-.10*b;x=X+.98*(1-(1-cl((t-21.25)/.8))**2.2)+goX(t);y=-.06*lay+.10*far;roll+=goX(t)/(.33*k)}
 if(t>20.7){const w=t-20.7;spin=roll+15*(1-Math.exp(-w*.55))/.55*(1-ss(26.5,27.7,t)*0)}
 const wob=.055*sin((t-29.3)*7)*bump(29.3,29.6,30.8,31.6,t);return{x,y,k,rot:rot+wob,lay,roll,spin,far,sc:mix(1,.62,far),ped:-X*2.3/k*.55-goX(t)*1.3+.6}}
const BK=k=>({r:.33*k,seat:[-.17*k,.80*k],bar:[.33*k,1.0*k],crank:[-.02*k,.29*k],cr:.15*k,ax:[.50*k,.33*k]});
// a point of the bike in the street, wherever the bike is
export const onBike=(b,p)=>{const k=b.k,[px,py]=[.5*k,.33*k],a=(p[0]-px)*cos(b.rot)-(p[1]-py)*sin(b.rot)+px,d=(p[0]-px)*sin(b.rot)+(p[1]-py)*cos(b.rot)+py,f=b.sc;return[b.x+(a+.35*b.lay*d)*f,b.y+d*mix(1,.42,b.lay)*f]};
export const seatAt=t=>{const b=bike(t);return onBike(b,[-.29*b.k,.80*b.k])};
// ---- seasons
const SE=[[0,'summer'],[E.lamp1,'autumn'],[E.lamp2,'spring'],[E.lamp3,'summer'],[18.3,'autumn'],[29.6,'night',2.6],[34.4,'winter',1.6],[37.6,'summer',1.8],[44.3,'morning',3.6]];
export const season=t=>{let i=0;while(i<SE.length-1&&t>SE[i+1][0]-.5)i++;if(!i)return['summer','summer',0];return[SE[i-1][1],SE[i][1],ss(SE[i][0]-.5,SE[i][0]-.5+(SE[i][2]||1.6),t)]};
// ---- him
const GAP=t=>byAge([.66,.84,.96,1.04],t);
const XD=T_([20.75,HM-.74],[21.5,HM-.62],[22.2,HM-.66],[23.0,HM-.66],[23.8,HM-.64],[27.6,HM-.64],[28.0,HM-.64],[29.45,HM-.64],[30.6,HM+.60],[33.1,HM+.60]);
export const depth=t=>ss(33.3,34.95,t)*(1-ss(38.35,39.95,t));
const WKX=T_([0,HM+.36],[39.9,HM+.36],[40.2,HM+.36],[40.5,HM+.58],[41.0,HM+.58],[41.9,HM+.58],[42.3,HM+.80],[42.9,HM+.80],[43.2,HM+1.0],[60,HM+1.0]);
const XO=T_([37,HM-.10],[39.95,HM-.10],[40.55,HM-.08],[40.95,HM+.13],[42.2,HM+.13],[42.9,HM+.36],[43.3,HM+.38],[43.8,HM+.54],[44.75,HM+.54],[45.25,HM+.94],[45.55,HM+.97],[46.05,HM+1.36],[46.3,HM+1.39],[46.9,HM+1.80],[60,HM+1.80]);
export const X=t=>t<20.75?mix(RUN(t)-GAP(t),HM-.74,ss(20.3,20.75,t)):t<33.1?XD(t):t<38?mix(HM+.60,HM-.10,ss(33.1,35,t)):XO(t);
// their porch on the picture, as a point of the street
const porch=t=>{const c=cam0(t);return{x:c.x+(4*6.864-1.45-.62*c.x+1.92),y:(GP-1304)/c.z}};
export const place=t=>{const d=depth(t);if(d<=0)return{x:X(t),y:0,sc:1,d:0};const p=porch(t);return{x:mix(X(t),p.x,d),y:mix(0,p.y,d),sc:mix(1,.52,d),d}};
const V=t=>(X(t+.03)-X(t-.03))/.06;
const to=(p,w,P,o)=>reach(p,w,(P[0]-o.x)*(o.dir||1)/(o.sc||1),(P[1]-(o.y||0))/(o.sc||1));
// the body gives way until the hands are on their points
const grip=(p,L,o)=>{const d=o.dir||1,s0=o.sc||1;for(let i=0;i<14;i++)for(const[w,P]of L){const l=p[2]*D,s=w==='n'?-20:13,sx=p[0]+(sin(l)*107+cos(l)*s)*U,sy=p[1]+(cos(l)*107-sin(l)*s)*U,dx=(P[0]-o.x)*d/s0-sx,dy=(P[1]-(o.y||0))/s0-sy,r=Math.hypot(dx,dy);if(r>.49){const k=(r-.49)/r;p[0]+=dx*k*.5;p[1]+=dy*k*.8}}for(const[w,P]of L)to(p,w,P,o);return p};
const KN={hx:-.05,hy:.42,lean:12,head:-10,nx:.22,fx:-.30,fy:.1,fa:-58};
const walk=(x,v,{lean=4,L=.62,arms=.8}={})=>lerp(set(S0,{hy:.742}),(()=>{const w=gait(x,L,.62,.1,arms);w[2]=lean;w[3]=-3;return w})(),ss(.05,.5,Math.abs(v)));
const Z={
 push:t=>{const x=X(t),v=V(t),k=K(t),r=gait(x,.80,.44,.1,.8),s=set(S0,{hy:.72,nx:.16,fx:-.18}),w=ss(.3,1.5,v),p=lerp(s,r,w),l=byAge([46,41,37,34],t);p[2]=l-4*(1-w);p[3]=-l*.55;const o={x};
  if(t>14.5&&t<16.8){const g=bump(14.7,15.1,16.4,16.7,t);p[3]=mix(p[3],-2,g);p[2]+=6*g}
  const q=[...p],wv=bump(10.0,10.3,11.6,11.9,t);p[4]=mix(p[4],172+12*sin(t*15),wv);p[5]=mix(p[5],14,wv);const b2=ss(20.1,20.4,t);grip(p,[['f',seatAt(t)]],o);if(b2>0){const r=[...p];const S=seatAt(t);to(r,'n',[S[0]-.02,S[1]+.02],o);p[4]=mix(p[4],r[4],b2);p[5]=mix(p[5],r[5],b2)}return p},
 hold:t=>{const p=set(S0,{hx:.02,hy:.70,lean:28,head:-12,nx:.26,fx:-.40}),S=seatAt(Math.min(t,21.28)),o={x:X(t)};return grip(p,[['f',S],['n',[S[0]-.02,S[1]+.02]]],o)},
 drop:t=>{const p=set(S0,{hx:.06,hy:mix(.66,.44,ss(21.4,21.9,t)),lean:mix(34,26,ss(21.4,22,t)),head:-14,nx:.26,fx:-.34,fy:mix(A,.1,ss(21.4,21.8,t)),fa:-58*ss(21.4,21.8,t),ns:mix(50,16,ss(21.35,21.6,t)),ne:46,fs:mix(60,26,ss(21.35,21.6,t)),fe:56});return p},
 kneel:t=>{const g=ss(23.4,23.9,t)*(1-ss(26.4,27,t)),fr=ss(24.75,24.95,t),p=set(S0,{...KN,hx:-.05+.05*g,lean:12+14*g-8*fr,head:-6-6*g}),q=[...p];reach(q,'n',mix(.44,.40,fr),mix(.62,.78,fr)+.01*sin(t*9));reach(q,'f',mix(.52,.46,fr),mix(.74,.92,fr)+.01*sin(t*8));for(const i of[4,5,6,7])p[i]=mix([0,0,0,0,24,20,30,16][i],q[i],g);return p},
 stand:t=>{const v=V(t),x=X(t),r=gait(x,.72,.5,.1,.7),k=ss(.02,.35,v),p=lerp(set(S0,{hy:.735,lean:10,head:-2,nx:.16,fx:-.16,ns:4,ne:14}),r,k);p[2]=mix(10,14,k);const q=[...p],dn=ss(32.4,33.2,t);reach(q,'f',.48,1.0+.015*sin(t*3));for(const i of[6,7])p[i]=mix(q[i],p[i],dn);p[3]=mix(-2,14,dn);return p},
 away:t=>{const p=gait(t*1.0,.60,.62,.1,.6);p[2]=6;p[3]=12;const e=ss(34.7,35.0,t);return lerp(p,set(S0,{hy:.735,lean:6,head:8}),e)},
 sit:t=>{const o=ss(35.6,37,t),l=sin(t*1.3)*.8;return set(S0,{hx:0,hy:.385+.005*sin(t*2),lean:mix(8,19,o)+l,head:mix(0,14,o)-10*bump(36.3,36.7,37.2,37.6,t),nx:.40,fx:.32,ns:mix(34,26,o),ne:52,fs:mix(38,30,o),fe:46})},
 rise:t=>{const k=ss(37.9,38.5,t),o=place(t),p=set(S0,{hy:mix(.45,.70,k),hx:mix(.05,0,k),lean:mix(40,21,k),head:-8,nx:.16,fx:-.14});const s=gait((t-38.4)*.55,.30,.68,.1,.2);if(t>38.5){const w=ss(38.5,38.7,t)*(1-ss(39.8,39.95,t));for(const i of[8,9,10,11,12,13])p[i]=mix(p[i],s[i],w)}const h=WG(t);return grip(p,[['n',h[0]],['f',h[1]]],{x:o.x,y:o.y,sc:o.sc})},
 old:t=>{const x=X(t),v=V(t),r=gait(x,.23,.68,.1,.2),sh=bump(41.0,41.15,41.6,41.95,t),p=lerp(set(S0,{hy:.70,nx:.15,fx:-.14}),r,ss(.03,.2,v));p[1]=Math.min(p[1],.705)+.004*sin(t*21)*(1-ss(41.6,42,t))-.03*sh;p[2]=mix(21,14,ss(41.7,42.3,t))+7*sh*sin(t*9);p[3]=-7+6*sh-4*ss(41.8,42.1,t);const h=WG(t);return grip(p,[['n',h[0]],['f',h[1]]],{x})},
 free:t=>{const x=X(t),v=V(t),r=gait(x-HM-.54,.42,.62,.1,.5),w=ss(.1,.6,v),up=ss(44.5,45,t),b=1-ss(46.9,47.4,t),p=lerp(set(S0,{hy:.735,nx:.12,fx:-.12}),r,w);p[2]=mix(12,2,up)+5*sin(t*6)*b*up;p[3]=mix(-6,-9,up);p[1]-=.012*b;const j=ss(47.1,47.7,t),l=.012*Math.abs(sin(t*8))*j*(1-ss(48.6,49.2,t));p[4]=mix(mix(24,-52,up)+14*sin(t*7)*b,58,j);p[5]=mix(24,12,j);p[6]=mix(mix(40,74,up)+12*sin(t*6+1)*b,116+9*sin(t*8.5)*(1-ss(48.8,49.6,t)),j);p[7]=mix(18,8,j);p[1]+=l;const h=1-ss(44.85,45.05,t);if(h>0){const q=[...p];to(q,'n',WG(t)[0],{x});for(const i of[4,5])p[i]=mix(p[i],q[i],h)}return p}};
const CL=[[0,Z.push],[20.6,Z.hold,.10],[21.32,Z.drop,.12],[22.1,Z.kneel,.5],[27.7,Z.stand,.7],[33.15,Z.away,.35],[34.95,Z.sit,.45],[37.6,Z.rise,.6],[39.95,Z.old,.15],[44.45,Z.free,.45]];
const act=(L,t)=>{let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const p=L[i][1](t),w=L[i][2]||.3;if(i&&t<L[i][0]+w){const q=L[i-1][1](t),k=ss(L[i][0],L[i][0]+w,t);return p.map((v,j)=>mix(q[j],v,k))}return p};
// the walker: where it stands, and its two handles
export const walker=t=>{const o=place(t),d=o.d,lift=.03*(bump(40.15,40.25,40.4,40.5,t)+bump(41.95,42.05,42.2,42.3,t)+bump(42.9,43,43.1,43.2,t));if(t<38.4){return{x:o.x+mix(.98,.46,ss(37.35,37.95,t))*o.sc,y:o.y+.02*bump(37.4,37.55,37.75,37.9,t)*o.sc,sc:o.sc,al:ss(35.5,36.9,t)}}const hop=t<39.95?.02*Math.abs(sin((t-38.4)*6)):0;const as=ss(44.45,44.9,t);return{x:t<39.95?o.x+.46*o.sc:WKX(t)-.10*as,y:o.y+(lift+hop+.10*as+.03*bump(44.45,44.6,44.75,44.9,t))*o.sc,sc:o.sc,al:1}};
const WG=t=>{const w=walker(t);return[[w.x-.04*w.sc,w.y+.86*w.sc],[w.x+.0*w.sc,w.y+.89*w.sc]]};
export const dirH=T_([0,1],[47.15,1],[47.38,-1],[60,-1]);
export const glow=t=>T_([0,1],[20,1],[21.4,.8],[27,.75],[31,.85],[34,.7],[37,.5],[41,.55],[41.8,.95],[45,1.1],[47,1.35],[60,1.35])(t);
export function pose(t){const o=place(t),p=act(CL,t),B=full(p,o.x,o.y,dirH(t),t);if(B.wide<1)B.wide=Math.max(.6,B.wide);B.sc=o.sc;B.base=o.y;B.col='hero';B.heart=1;B.glow=glow(t);const b=(...a)=>bump(...a,t);
 B.grin=Math.max(b(-1,0,13.6,14.2)*(1-b(12.0,12.2,12.8,13)*.6),b(30.6,31.2,32.4,33)*.5,b(41.9,42.2,44.3,44.6)*.7,ss(45.4,45.9,t));
 B.gasp=Math.max(b(20.3,20.5,21.9,22.3),b(24.75,24.85,25.2,25.5)*.6,b(29.4,29.5,30,30.3)*.7,b(41.02,41.12,41.5,41.75),b(44.6,44.75,45.2,45.5)*.7);B.grit=Math.max(b(16.8,17,18.8,19.1)*.8,b(37.9,38.1,38.5,38.8)*.8,b(40.0,40.2,40.6,40.8)*.7);
 B.set=Math.max(b(14.5,14.7,16.6,16.8)*.85);B.s=Math.max(b(19.1,19.4,20.2,20.4)*.6,b(21.9,22.3,28.8,29.3)*.85,b(32.4,33,37.6,38)*.6,b(38.6,39,41.0,41.1)*.5);
 B.blink=Math.max(...[2.3,6.2,9.4,12.4,15.25,18.2,23.2,26.2,28.7,31.6,35.4,38.9,42.6,44.2,48.4].map(q=>1-ss(0,.07,Math.abs(t-q))),b(36.0,36.2,36.35,36.5)*.9);return B}
// ---- her: five, eight, twelve, sixteen, and grown up
const GX0=HM+.30;
const GXW=T_([26.4,HM+.50],[26.9,HM+.50],[27.6,HM+1.06],[28.6,HM+1.06]);
const GOa=T_([40.0,HM-2.9],[40.2,HM-2.7],[41.55,HM-.50],[42,HM-.50],[43.8,HM-.12],[45.25,HM-.14],[46.0,HM+.50],[60,HM+.50]),backX=t=>{let v=0;for(const q of[-.12,-.06,0,.06,.12]){const B=pose(t+q);v+=B.x+sin(B.lean)*78*U-.115}return v/5},GO=t=>{const k=bump(41.2,41.6,44.0,44.4,t);return k>0?mix(GOa(t),backX(t)-.42,k):GOa(t)};
const ride=(t,b)=>{const g=BK(b.k),sc=SC(t),f=b.sc,o={x:b.x,y:b.y,sc:sc*f},s=onBike(b,g.seat),p=set(S0,{lean:16,head:-6});p[0]=(s[0]-o.x)/o.sc;p[1]=(s[1]-o.y)/o.sc+.075;const pd=i=>onBike(b,[g.crank[0]+cos(b.ped+i*PI)*g.cr,g.crank[1]+sin(b.ped+i*PI)*g.cr]),a=pd(0),c=pd(1);p[8]=(a[0]-o.x)/o.sc-.05;p[9]=(a[1]-o.y)/o.sc+.06;p[10]=0;p[11]=(c[0]-o.x)/o.sc-.05;p[12]=(c[1]-o.y)/o.sc+.06;p[13]=0;return{p,o}};
const bars=(p,b,o,dx=0)=>{const g=BK(b.k),h=onBike(b,[g.bar[0]-.09*b.k,g.bar[1]+.02]);to(p,'n',[h[0],h[1]],o);to(p,'f',[h[0]+.04*b.k*b.sc,h[1]+.01],o);return p};
export function girl(t){const b=bike(t),q=(...a)=>bump(...a,t);let P,o={},x,y=0,dir=1,sc=SC(t),p,sway=0;
 if(t<21.9||(t>28.95&&t<34.2)){const r=ride(t,b);p=r.p;x=r.o.x;y=r.o.y;sc=r.o.sc;const w=(t<20?RUN(t+.03)-RUN(t-.03):0)/.06;p[2]=byAge([12,17,16,11],t)+1.5*sin(t*5)+(t<4?4*sin(t*7)*(1-ss(3,4,t)):0);p[3]=-6-8*q(8.9,9.3,12.4,12.9)*-1.4+10*q(14.5,14.8,16.5,16.8)-10*q(5.2,5.6,7,7.4);
  if(t>18.7&&t<21.9){p[2]+=mix(0,20,ss(20.35,20.9,t))-7*q(18.9,19.2,20.1,20.3);p[3]+=-10*q(18.9,19.2,20.1,20.3)}if(t>28.9)p[2]=14+6*sin((t-29.3)*7)*q(29.2,29.5,30.8,31.5);bars(p,b,r.o);sway=t<34?24*cl((t<20.6?(RUN(t+.03)-RUN(t-.03))/.06/2.5:t>29.3?ss(29.6,30.6,t):0),0,1.2)+5*sin(t*6):0;
  if(t>21.0&&t<22){const k=ss(21.05,21.5,t),S=sitP(t),g=o2=>o2;const X1=HM+.50,m=mix(x,X1,k);const pp=lerp(p,S,k);pp[1]=mix(p[1],S[1],k*k)+.10*sin(PI*k);p=pp;x=m;y=mix(y,0,k);sway=30*(1-k)}
  if(t<29.4&&t>28.9){}}
 else if(t<26.35){x=HM+.50;dir=t<24.45?1:-1;const k=ss(25.45,26.3,t),h=q(24.6,24.8,25.5,25.9);p=lerp(sitP(t),set(S0,{hy:.715,hx:-.02,lean:14,head:-10,nx:.12,fx:-.14,ns:20,ne:14}),k);const m=bump(0,.45,.55,1,k);p[1]+=.0*m;p[2]+=26*m;p[8]=mix(p[8],.10,m);const r=[...p];reach(r,'f',.56,p[1]+.44);for(const i of[6,7])p[i]=mix(p[i],r[i],h);sway=0}
 else if(t<34.2){x=GXW(t);dir=t<26.75?-1:1;const v=(GXW(t+.03)-GXW(t-.03))/.06;p=walk(x,v,{L:.5});p[1]-=.02+.012*Math.abs(sin(t*6))*ss(.1,.5,v);p[2]+=mix(6,0,ss(26.8,27.2,t));const l=ss(27.5,27.8,t);if(l>0){const g=[...p],f=1-ss(27.8,28.45,t);g[2]=mix(6,46,f);g[1]=mix(.735,.60,f);g[0]=-.02;const B=bike(t);bars(g,B,{x,y:0,sc});p=lerp(p,g,l)}if(t>28.45){const k=ss(28.45,28.95,t),r=ride(t,b);bars(r.p,b,r.o);p=lerp(p,r.p,k);p[1]+=.10*sin(PI*k);x=mix(x,r.o.x,k);y=mix(0,r.o.y,k)}}
 else if(t<40)return null;
 else{sc=.93;x=GO(t);const v=(GO(t+.03)-GO(t-.03))/.06;p=walk(x,v,{L:.56,lean:5});const D0=pose(t),h=q(41.35,41.65,43.9,44.3),bk=[D0.x+sin(D0.lean)*78*U-.115,D0.y+cos(D0.lean)*78*U];const r=[...p];to(r,'n',bk,{x,sc});for(const i of[4,5])p[i]=mix(p[i],r[i],h);p[3]=-4;const rd=ss(44.3,44.7,t);if(rd>0){const W=WG(t),a=ss(45.65,46.05,t),e=[...p];reach(e,'n',.25,.92);reach(e,'f',.32,1.02);const m=[...p];to(m,'n',W[0],{x,sc});to(m,'f',W[1],{x,sc});for(const i of[4,5,6,7])p[i]=mix(p[i],mix(e[i],m[i],a),rd);p[2]=mix(p[2],10,rd);const ch=ss(46.9,47.3,t)*(1-ss(48.9,49.6,t));if(ch>0){const c=[...p],s=.04*sin(t*17);reach(c,'n',.34-s,1.20);reach(c,'f',.38+s,1.24);for(const i of[4,5,6,7])p[i]=mix(p[i],c[i],ch);p[2]=mix(p[2],3,ch)}}sway=10*ss(.2,1,v)+2*sin(t*2)}
 const G=full(p,x,y,dir,t);Object.assign(G,{sc,base:y,col:'shade',girl:'pony',heart:0,glow:1,sway,s:0,set:0,gasp:0,grit:0,grin:0,blink:0});
 G.gasp=Math.max(q(-1,0,2.6,3.2)*.8,q(9.2,9.5,10,10.3)*.3,q(20.3,20.45,21.8,22.2),q(29.4,29.6,30.4,30.8)*.6,q(44.8,45,45.4,45.7)*.5);G.grin=Math.max(q(3.3,3.8,8.3,9.0)*.9,q(13.1,13.4,14.2,14.5)*.6,q(30.8,31.3,40,41),q(41.8,42.2,44.3,44.7)*.8,ss(45.5,46,t));
 G.s=Math.max(q(9.4,9.9,12.6,13)*.65,q(18.6,18.9,20.2,20.4)*.5,q(21.8,22.2,24.4,24.7)*.8);G.set=Math.max(q(24.6,24.8,27,28)*.5,q(28.2,28.5,29.5,30)*.4);
 G.blink=Math.max(q(14.9,15.0,16.35,16.5)*.92,...[1.7,5.4,7.6,11.2,17.6,19.6,23.6,26.6,28.3,31.9,41.1,43.2,44.1,46.9,48.9].map(z=>1-ss(0,.07,Math.abs(t-z))));return G}
function sitP(t){const u=ss(21.5,21.65,t)*(1-ss(21.65,21.9,t)),p=set(S0,{hx:0,hy:.135+.05*u,lean:mix(-4,16,ss(22.2,22.8,t)),head:mix(4,18,ss(22.2,22.8,t))-22*ss(24.4,24.7,t),nx:.36,fx:.44,ns:36,ne:40,fs:44,fe:30});const k=ss(22.3,22.8,t)*(1-ss(25.3,25.7,t)),q=[...p];reach(q,'n',.30,.34);reach(q,'f',.36,.38);for(const i of[4,5,6,7])p[i]=mix(p[i],q[i],k);return p}
// the skinned knee: her far knee, from the fall until she rides
export const hurt=t=>ss(21.6,21.9,t)*(1-ss(33,34,t));
// ---- the others
const per=(p,x,y,dir,t,sc,o)=>({...full(p,x,y,dir,t),sc,base:y,col:'shade',heart:0,glow:1,s:0,set:0,gasp:0,grit:0,grin:0,blink:1-ss(0,.08,Math.abs((t+(o.q||0))%3.1-1.5)),...o});
export const FR=[{t0:8.7,k:.86,sc:.80,hat:'cap',col:'#8a7a4f',v:1.75,y:.10,q:0},{t0:9.9,k:.86,sc:.82,hat:'bun',col:'#5a6fa0',v:1.6,y:.10,q:1.1}].map(f=>({...f,at:t=>{const x=RUN(t)-2.7+(t-f.t0)*f.v,k=f.k,b={x,y:f.y,k,rot:0,lay:0,sc:1,roll:x/(.33*k),ped:-x*1.3+f.q};if(t<f.t0||x>RUN(t)+3.2)return null;return b}}));
export function friend(i,t){const f=FR[i],b=f.at(t);if(!b)return null;const g=BK(b.k),p=set(S0,{lean:22,head:-4}),o={x:b.x,y:b.y,sc:f.sc},s=onBike(b,g.seat);p[0]=(s[0]-o.x)/o.sc;p[1]=(s[1]-o.y)/o.sc+.075;[0,1].forEach(j=>{const a=onBike(b,[g.crank[0]+cos(b.ped+j*PI)*g.cr,g.crank[1]+sin(b.ped+j*PI)*g.cr]);p[8+3*j]=(a[0]-o.x)/o.sc-.05;p[9+3*j]=(a[1]-o.y)/o.sc+.06;p[10+3*j]=0});bars(p,b,o);return{b,P:per(p,b.x,b.y,1,t,f.sc,{hat:f.hat,grin:1,q:f.q}),col:f.col}}
export const BX=RUN(15.5)+1.10;
export function boy(t){if(t<12.3||t>19.4)return null;const bk=ss(16.35,16.75,t),y=.13*bk,g=ss(15.2,15.6,t),p=set(S0,{hy:.742-.02*g,lean:mix(2,-9,g)+4*bk,head:mix(-2,6,g),ns:20,ne:70+3*sin(t*17)*g,fs:16,fe:84+3*sin(t*17)*g,nx:.07,fx:-.08});const d=t<17.35?-1:1;return per(p,BX+.10*bk,y,d,t,mix(.98,.94,bk),{hat:'cap',grin:1-ss(14.9,15.3,t),gasp:bump(15.3,15.6,16.6,17,t)*.6,s:ss(17,17.3,t)*.7,q:2})}
// ---- words, camera
export const WORDS=[['“I’ve got you.”',.7,3.3,620,400],['“Dad. Let go.”',18.75,20.9,540,380],['“I’ve got you, Dad.”',41.7,43.9,640,330],['Someone once ran behind you, too.',46.6,60,540,330]];
const CO=T_([0,-.30],[4,-.22],[8.5,-.24],[13,-.20],[14.7,.12],[16.6,.10],[18,-.10],[20.2,-.20],[20.8,-.24]),CZ=T_([0,400],[3.6,392],[5,350],[8,345],[9.4,318],[12.8,318],[14.6,322],[16.6,322],[18.5,330],[20.6,338],[21.6,352],[24,372],[26.6,366],[28.6,340],[30.6,302],[33,288],[39.9,300],[41,356],[43.6,366],[45.2,345],[47.5,318],[60,314]);
const CH=T_([20.7,HM+.06],[22,HM+.22],[26,HM+.24],[28.5,HM+.46],[30.8,HM+1.45],[32.3,HM+2.05],[33.3,HM+1.45],[35,HM+.10],[39.9,HM+.10],[41,HM-.06],[43.6,HM+.24],[45.2,HM+.55],[47.4,HM+.90],[60,HM+.88]);
function cam0(t){const x=t<20.7?RUN(t)+CO(t):mix(RUN(t)+CO(t),CH(t),ss(20.7,21.6,t));return{x,z:CZ(t)}}
export const zoom=t=>ss(33.6,35.5,t)*(1-ss(37.7,39.6,t));                                 // nearer to the porch
export const cam=t=>{const c=cam0(t),q=t-E.crash,s=q>0?.028*Math.exp(-q*6):0;return{x:c.x+s*sin(t*83),z:c.z,dy:s*c.z*sin(t*71),y:193/c.z}};
export const porchPx=t=>{const c=cam0(t),p=porch(t);return[W/2+(p.x-c.x)*c.z,1304]};
export const lampOn=t=>1-ss(44.6,46.6,t);
export const GROUND=0,ground=(x,t)=>place(t).y,FLY=[[20.45,20.68]],/* the bike stops and drags him along: his soles skid on purpose */HELD=[[34.9,38.4]],SEAT=[],SOLID=[],QUIET=[],FASTARM=[[21.2,22.3],[33,35.4],[37.7,38.2]];
export const scarfs=()=>[ropes(t=>{const o=place(t),B=pose(t);return{...full(B.raw,X(t),0,B.dir,t)}},END,{wind:t=>.12*ss(33,34,t)*(1-ss(44,45,t)),ground:()=>0}),ropes(t=>{const G=girl(t)||girl(t<37?34.19:40);return{...full(G.raw,G.X,0,G.dir,t)}},END,{wind:t=>t<20?.05:0,ground:()=>0})];
export const handOf=(P,w)=>{const h=hand(P.raw,w);return[P.X+P.dir*h[0]*P.sc,P.Y+h[1]*P.sc]};

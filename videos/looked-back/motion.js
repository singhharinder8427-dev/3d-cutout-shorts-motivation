// "He Was First. Then He Looked Back." in numbers. Metres, y up. One mountain side that rises to the right, the great lamp on its top at XT.
import {C,act,full,set,S0,hand,neck,reach,track,ss,mix,cl,gait as step,U,TH,SH} from '../../kit/flat2d/people.js';export {ss,mix,cl,U,neck};
const A=.056,PI=Math.PI,sin=Math.sin,cos=Math.cos,exp=Math.exp,LEG=(TH+SH)*.985,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),T_=(...a)=>track(a);export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=45.3,CRF=17;
export const E={rock:2.85,fall:4.75,ground:5.12,see:5.75,j1:6.5,j2:7.2,j3:7.9,j4:8.3,j5:8.62,up:8.75,torn:10.0,cry:10.3,turn:11.0,bump1:11.5,bump2:11.86,knee:13.0,heart:14.25,lift:15.3,go:16.5,crash:16.75,try1:22.9,try2:24.1,push:23.75,slide:24.75,try3:25.25,rise:25.8,black:28.25,hand:29.8,look:30.8,stand:31.4,reach:32.7,toes:33.9,touch:34.5,light:35.0,sit:37.1,down:37.3,back:41.2,text:40.3};
// slow motion: a little on every jump over the child, on the touch and on the light
const SP=T_([0,1],[4.6,1],[5.0,.75],[5.3,1],[6.2,1],[6.45,.62],[6.75,1],[6.95,1],[7.15,.62],[7.45,1],[7.65,1],[7.85,.55],[8.2,1],[15.2,1],[16.6,1.05],[17.6,1.15],[21.8,1.2],[22.8,1],[28,1],[34.0,1],[34.45,.7],[34.9,.6],[35.15,.6],[35.8,1],[60,1]),WW=[0];while(WW[WW.length-1]<END)WW.push(WW[WW.length-1]+SP(WW[WW.length-1])/FPS/4);
export const NF=Math.floor((WW.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(WW.length-1.001,f*4),a=i|0;return mix(WW[a],WW[a+1],i-a)},film=t=>{let a=0,b=WW.length-1;while(b-a>1){const m=(a+b)>>1;WW[m]<t?a=m:b=m}return a/4/FPS};
const Sn=300,integ=(V,x0=0)=>{const q=[x0];for(let i=1;i<=(END+2)*Sn;i++)q.push(q[i-1]+V((i-.5)/Sn)/Sn);return t=>{const i=cl(t,0,END+1.9)*Sn,a=i|0;return mix(q[a],q[a+1],i-a)}};
// ---- the mountain. G = height of the ground; the far summit has the same top but steeper sides
export const XT=22.2,XC=12;
const prof=side=>{const n=50,q=[0],x0=-14,sl=x=>{const d=x-XT;return side*(1-ss(-2.7,-1.0,d))-.40*ss(1.5,3.0,d)*(side>.5?side/.4:1)+.02*cos(x*1.7)*(1-ss(-3,-2,d))};for(let i=1;i<=60*n;i++)q.push(q[i-1]+sl(x0+(i-.5)/n)/n);const f=x=>{const i=cl((x-x0)*n,0,60*n-1.01),a=i|0;return mix(q[a],q[a+1],i-a)+(x<x0?(x-x0)*side:0)},t0=f(XT);return x=>f(x)-t0};
export const G=prof(.30),GF=prof(.92),slope=x=>(G(x+.05)-G(x-.05))/.1;
// a pose stands on the slope: every foot on its own ground, the hip low enough for the lower leg
const fit=(p,x,d=1,sc=1,g=G)=>{const q=[...p];for(const i of[8,11]){const X=x+d*q[i]*sc;q[i+1]+=(g(X)-g(x))/sc;q[i+2]+=Math.atan((g(X+.05)-g(X-.05))/.1)*d*57.3}for(const i of[8,11]){const h=Math.max(0,p[i+1]-A),dx=q[i]-q[0];q[1]=Math.min(q[1],q[i+1]+Math.sqrt(Math.max(.03,LEG*LEG-dx*dx))+3.5*h)}return q};
// ---- him: where he is
const seg=(V,t0,t1,D)=>{let s=0;for(let i=0;i<2000;i++)s+=V(t0+(t1-t0)*(i+.5)/2000)*(t1-t0)/2000;return D/s};
const V0=T_([0,2.8],[2,2.85],[4.9,2.7],[5.3,2.3],[5.9,0]),V1=T_([8.75,0],[9.1,1.7],[9.6,1.6],[10.1,0]),V2=T_([11.0,0],[11.3,2.4],[11.46,2.5],[11.56,1.3],[11.8,2.2],[12.5,2.6],[13.1,0]),V3=T_([16.5,0],[17.0,1.05],[22.6,1.15],[23.4,.9],[23.8,0]),V4=T_([26.2,0],[26.7,.95],[27.7,.9],[28.1,0]);
export const X0=-.4,XS=15.05,XH=17.15,XK=12.79,XR=20.35,XE=XT-.155,WICK=2.5;
const k0=seg(V0,0,5.9,XS-X0),k1=seg(V1,8.75,10.1,XH-XS),k2=seg(V2,11,13.1,XH-XK),k3=seg(V3,16.5,23.8,XR-XK),k4=seg(V4,26.2,28.1,XE-XR);
const Vh=t=>t<5.9?V0(t)*k0:t>8.75&&t<10.1?V1(t)*k1:t>11&&t<13.1?-V2(t)*k2:t>16.5&&t<23.8?V3(t)*k3:t>26.2&&t<28.1?V4(t)*k4:0;
export const X=integ(Vh,X0),V=Vh;
// which way he looks: 0 = up the mountain, 1 = down
const TN=T_([0,0],[5.5,0],[5.8,1],[8.45,1],[8.72,0],[10.55,0],[10.8,1],[15.75,1],[16.15,0],[39.4,0],[39.75,1],[60,1]),facing=t=>cos(PI*cl(TN(t)));
const Dh=t=>facing(t)<0?-1:1;
export const glow=t=>Math.max(0,T_([0,1.1],[5.5,1.05],[8.7,.95],[9.8,.72],[10.7,.62],[11.1,1.05],[12,1.2],[14.2,1.15],[14.5,1.6],[15.2,1.2],[17,1.05],[20,.92],[23,.88],[26,.8],[28,.42],[29.4,.32],[31,.42],[32,.7],[33.5,.8],[34.5,1.0],[35.0,1.7],[36,1.3],[60,1.25])(t)+(t>28&&t<34?.10*Math.max(0,sin(t*5.2))**5:0));
export const reachPx=T_([0,860],[5,860],[6.2,1000],[8.5,960],[10,760],[11.2,820],[13.5,820],[14.5,980],[16.5,820],[20,740],[22.8,860],[24,1000],[27,820],[28.5,500],[34.9,600],[35.5,1500],[38,1900],[60,2000]);
export const hope=T_([0,0],[35,0],[35.4,.34],[37,.42],[40.5,.62],[43.5,.74],[60,.76]),storm=T_([0,.55],[5,.45],[6,.22],[9,.2],[10,.14],[11.2,.3],[13,.2],[16.7,.3],[20,.15],[24,.12],[28,.12],[35,0],[60,0]);
// ---- others
const per=(p,x,y,d,t,sc,o={})=>({...full(p,x,y,d,t),sc,col:'shade',glow:1,heart:0,s:0,set:0,blink:0,gasp:0,grit:0,grin:0,hat:'',al:1,...o}),blk=(t,q)=>1-ss(0,.08,Math.abs(((t+q*1.7)%3.4)-1.7));
export const bodyPt=(P,h,k=0)=>{const s=P.sc||1,L=P.lean;return[P.X+((P.x-P.X)+P.dir*(sin(L)*h+cos(L)*k)*U)*s,P.Y+((P.y-P.Y)+(cos(L)*h-sin(L)*k)*U)*s]},handOf=(P,w)=>{const h=hand(P.raw,w),k=P.sc||1;return[P.X+P.dir*h[0]*k,P.Y+h[1]*k]},headOf=P=>{const n=bodyPt(P,130,2),a=P.lean+P.head,s=P.sc||1;return[n[0]+P.dir*(sin(a)*54+cos(a)*8)*U*s,n[1]+(cos(a)*54-sin(a)*8)*U*s]};
const toW=(p,w,P,x,d,sc,y)=>reach(p,w,(P[0]-x)*d/sc,(P[1]-y)/sc);
// somebody who runs or walks where F(t) says
const goer=(F,sc,t,{lean=16,run=.68,g=G,q=0,arms=.9,ph=0}={})=>{const x=F(t),v=(F(t+.03)-F(t-.03))/.06,d=v<-.08?-1:1,m=Math.abs(v),k=ss(.1,.9,m),fast=ss(1.15,1.6,m),w=step(x*d/sc,run,mix(.60,.42,fast>.5?1:0),ph,arms),s=set(S0,{hy:.735+.006*sin(t*2.6+q),ns:6,ne:18,fs:10,fe:18});w[2]=mix(6,lean,fast)+(d<0?-6:0);const p=lerp(s,w,k);for(const i of[8,9,10,11,12,13])p[i]=mix(s[i],w[i],k);return{p:fit(p,x,d,sc,g),x,v,d,k}};
const LEAP=set(S0,{hy:.73,lean:22,head:-4,ns:-52,ne:66,fs:62,fe:52,nx:.46,ny:.36,na:14,fx:-.50,fy:.30,fa:-70});
// the ones who jump over the child: [lane, size, hat, start, jump, speed before, speed after]
export const JJ=[[-.04,1.0,'',-.45,E.j1,2.05],[.05,.95,'beanie',-1.0,E.j2,2.05],[-.02,.97,'bun',-1.5,E.j3,2.0],[.12,.90,'',-.75,E.j4,1.32],[.09,.93,'beanie',-1.75,E.j5,1.10]];
const JF=.40,jx=(i,t)=>{const[,,,x0,tj,v]=JJ[i],va=(XC-.05-x0)/tj;const u=t-tj;return u<0?XC-.05+va*u:XC-.05+va*u*(1-ss(0,1.0,u))+(v*u)*ss(0,1.0,u)};
export function jumper(i,t){const[ly,sc,hat,,tj]=JJ[i];if(t>16)return null;const F=u=>jx(i,u);let{p,x,d}=goer(F,sc,t,{run:[.70,.66,.68,.62,.60][i],q:i,ph:i*.37,lean:[17,19,16,20,20][i]});const u=(t-tj+JF)/(2*JF),k=bump(-.16,.12,.86,1.10,u),h=u>0&&u<1?4*u*(1-u)*[.66,.60,.70,.56,.56][i]:0;
 const L=[...LEAP];L[2]=mix(26,10,cl(u));L[8]=mix(.34,.42,cl(u));L[9]=mix(.40,.16,ss(.4,1,u));L[12]=mix(.12,.40,ss(0,.5,u));L[4]+=i*8-10;p=lerp(p,fit(L,x,d,sc),k);const cr=bump(-.40,-.12,-.06,.10,u)+.9*bump(.96,1.06,1.12,1.42,u);p[1]-=.075*cr;p[2]+=8*cr;
 const o={hat,blink:blk(t,i),lane:ly};if(i===0)o.set=.7;if(i===1){o.grit=.8;p[3]+=14*bump(-.5,-.1,.4,.7,u)}if(i===2){o.gasp=.7;p[3]+=20*bump(-.7,-.2,.5,.8,u)}if(i===3){o.s=.7;o.gasp=.3}if(i===4)o.grit=.7;
 // the shoulder that hits him on his way down
 if(i===3||i===4){const b=i===3?E.bump1:E.bump2,w=bump(b-.03,b+.10,b+.22,b+.6,t);p[2]-=22*w;p[3]+=10*w;p[4]-=50*w;p[6]+=30*w;o.gasp=Math.max(o.gasp||0,w)}
 return per(p,x,G(x)+h*sc-ly,d,t,sc,o)}
// two who were ahead of the child, and pass him while he stands
export function ahead(i,t){if(t>13)return null;const[x0,v,sc,hat]=[[1.95,2.08,.96,'bun'],[2.75,2.02,1.0,'']][i],ly=[.10,-.05][i],F=u=>x0+v*u;const{p,x,d}=goer(F,sc,t,{run:.70,q:i+7,ph:i*.6+.2});return per(p,x,G(x)-ly,d,t,sc,{hat,lane:ly,set:.5*(1-i),gasp:i*.6,blink:blk(t,i+3)})}
// a second small one, the last of all: the dark takes it at the start, and somebody fetches it at the end
export function lost(t){if(t>4)return null;const F=u=>-1.62+1.25*u-.10*u*u;const{p,x,d}=goer(F,.66,t,{run:.60,ph:.4,lean:12});p[4]=60;p[6]=70;return per(p,x,G(x)+.02,d,t,.66,{hat:'bun',gasp:1,al:1})}
// ---- the dark. front = where it meets the ground, h = its height, lean = how far its crest hangs over. It moves in heaves: reach, grab, pull itself after
const heave=t=>{const u=((t*.74)%1+1)%1;return ss(0,.42,u)-ss(.42,1,u)};
const TF=T_([0,-1.95],[.8,-1.1],[2,.6],[5,5.7],[6.5,8.8],[7.8,10.5],[8.7,10.95],[10,11.05],[12.6,11.18],[13.4,11.30],[14.2,11.42],[14.7,11.18],[15.6,11.28],[16.4,11.5],[16.8,12.62],[17.4,12.9]);
export const tideL=t=>{const hv=heave(t);let x,h=1,l=0;if(t<17.4)x=TF(t);else x=mix(TF(t),X(t)-mix(1.55,1.35,ss(20,23,t)),ss(17,18.6,t));if(t>23)x=mix(x,XT-2.35+.45*ss(25.8,28,t),ss(23,25.5,t));
 h=T_([0,1.12],[1.2,1.15],[5,.95],[8,.92],[11,.95],[12.6,1.02],[13.6,1.30],[14.3,1.34],[14.7,1.22],[16.3,1.36],[16.62,1.42],[16.86,.80],[17.6,.74],[20,.80],[23,.62],[25,.50],[27.5,.95],[60,.95])(t);l=T_([0,.45],[.5,.8],[.95,.15],[11,.1],[12.8,.25],[13.8,.95],[14.3,1.0],[14.7,.72],[16.3,1.05],[16.62,1.25],[16.86,.2],[18,.15],[60,.1])(t);
 const f=t-E.light;if(f>0){x-=1.2*(1-exp(-f*5))+4.2*f*f*.55+1.2*f;h*=1-.55*ss(0,1.6,f);l=-.35*ss(0,.5,f)}
 return{x:x+.16*hv*(f>0?.3:1),h:h*(1+.05*hv),l:l+.16*hv,a:1-ss(3.0,3.6,f),hv}};
export const tideR=t=>{if(t<21.5)return null;const hv=heave(t+.6),f=t-E.light;let x=XT+4.6-1.9*ss(23.6,27.6,t),h=.45+.45*ss(24.5,28,t),l=.1;if(f>0){x+=1.2*(1-exp(-f*5))+2.3*f*f+1.2*f;h*=1-.55*ss(0,1.6,f);l=-.35*ss(0,.5,f)}return{x:x-.14*hv,h:h*(1+.05*hv),l:l+.16*hv,a:1-ss(3,3.6,f),hv}};
// the part of it that comes over the edge toward us: 0 = below the picture, 1 = it covers everything
export const flood=t=>{const f=t-E.light;if(f>0)return .27*(1-ss(0,1.1,f));return .30*ss(24.4,26.2,t)+.03*heave(t+.2)*bump(24.5,25.5,27,27.6,t)+.85*ss(26.9,E.black,t)**1.5};
export const dark=t=>t<E.light?ss(E.black-.5,E.black,t):1-ss(E.light+.06,E.light+.34,t);
// ---- the child
export const CS=.72;const KNEEL={hx:-.02,hy:.43,lean:12,head:-14,nx:.20,fx:-.30,fy:.1,fa:-58};
const cx=t=>XC-.32-(4.75-Math.min(t,4.75))*2.0;
const LIE=(t)=>{const e=bump(5.9,6.2,6.32,6.42,t)+bump(6.75,6.95,7.03,7.12,t)*.8+bump(8.9,9.6,9.9,10.2,t)*.8,duck=JJ.reduce((m,j)=>Math.max(m,bump(j[4]-.35,j[4]-.18,j[4]+.12,j[4]+.35,t)),0);const p=set(S0,{hx:0,hy:.145+.02*e,lean:62-14*e+8*duck,head:-30-6*e+34*duck,nx:-.70,ny:.10,na:-60,fx:-.68,fy:.11,fa:-60});p[9]-=.20;p[12]-=.20;const arm=bump(10.1,10.5,12.6,13.1,t),w=.05*sin(t*7)*arm;reach(p,'n',mix(.60,.80,arm),mix(.20,.62,arm)+w);reach(p,'f',.66,.21);return p};
const DOWN=(t,x)=>{const p=fit(set(S0,KNEEL),x,1,CS);p[2]=12+10*ss(13.9,14.25,t);p[3]=-16-6*bump(13.6,13.9,14.1,14.3,t);p[4]=14;p[5]=30;return p};
// sitting on his shoulders
const rideAt=(B,t,k=0)=>{const d=B.dir,s=bodyPt(B,110,-10),c=CS,h=headOf(B),x=s[0]-d*.035,hy=s[1]+.16,q=set(S0,{hx:0,hy:.56,lean:14+3*sin(X(t)*5.5),head:-4,nx:.29,ny:.10,na:-50,fx:.31,fy:.10,fa:-50}),Y=hy-.56*c;reach(q,'n',(h[0]-d*mix(.06,.0,k)-x)*d/c,(h[1]+mix(.18,.19,k)-Y)/c);reach(q,'f',(h[0]+d*.10-x)*d/c,(h[1]+.13-Y)/c);return{p:q,x,Y,d}};
export const palmGoal=t=>[XT-.004,G(XT)+WICK-.02];
const standAt=(B,t)=>{const d=B.dir,s=bodyPt(B,110,-10),c=CS,n=bodyPt(B,130,2),x=n[0]-d*.12,Y=s[1]+.055,q=set(S0,{hy:.735+.025*ss(E.toes,E.touch,t),lean:3,head:-26,nx:.06,fx:-.06});const g=palmGoal(t),u=ss(E.reach-.35,E.reach+.75,t),low=[x+d*.20,Y+1.05*c],try_=.035*sin(t*9)*bump(33.3,33.45,33.8,34,t),tg=[mix(low[0],g[0],u),mix(low[1],g[1]-.17*(1-ss(E.toes,E.touch-.03,t))+try_,u)];const h=ss(E.light+.35,E.light+.9,t);reach(q,'f',(tg[0]-x)*d/c,(tg[1]-Y)/c);reach(q,'n',-.16,.92);if(h>0){const r=[...q];r[4]=-150+6*sin(t*10);r[5]=-30;r[6]=132+7*sin(t*11);r[7]=14;for(const i of[4,5,6,7])q[i]=mix(q[i],r[i],h)}return{p:q,x,Y,d}};
export const liftK=t=>ss(E.lift+.1,E.go-.05,t),standK=t=>ss(E.stand,E.stand+1.15,t)*(1-ss(E.sit,E.sit+1.0,t));
export function child(t){const o={hat:'cap',blink:blk(t,.3)};
 if(t<5.3){const{p,x}=goer(cx,CS,t,{run:.66,lean:12,q:3});const k=ss(4.72,5.12,t),q=LIE(t),tw=bump(4.7,4.85,5.0,5.2,t);let r=lerp(p,q,k);r[1]+=.05*tw;r[4]=mix(r[4],100,tw);r[6]=mix(r[6],110,tw);o.gasp=ss(4.7,4.8,t);const xx=mix(x,XC,ss(4.75,5.15,t));return per(r,xx,G(xx),1,t,CS,o)}
 if(t<E.lift){const k=ss(13.05,13.75,t),x=XC+.20*ss(13.15,13.95,t),p=lerp(LIE(t),DOWN(t,x),k),B=pose(t),h=bodyPt(B,82,14),y=G(x);const u=ss(13.95,E.heart,t),a=[...p];toW(a,'f',[h[0]-.055,h[1]-.01],x,1,CS,y);for(const i of[6,7])p[i]=mix(p[i],a[i],u);p[1]+=.008*sin(t*38)*(t>9?1-ss(14.2,14.6,t):0);o.s=1-ss(14.4,15,t);o.gasp=Math.max(...JJ.map(j=>bump(j[4]-.4,j[4]-.2,j[4]+.2,j[4]+.4,t)))*.8+bump(10.2,10.4,10.9,11.1,t)+bump(11.4,11.6,12.2,12.5,t)+bump(13.6,13.8,14.1,14.3,t)*.7;o.gasp=Math.min(1,o.gasp);return per(p,x,y,1,t,CS,o)}
 const B=pose(t);
 if(t<E.go){const k=liftK(t),x0=XC+.20,a=(()=>{const q=DOWN(t,x0),h=bodyPt(B,82,14);return toW(q,'f',[h[0]+.055*B.dir,h[1]-.01],x0,1,CS,G(x0))})(),r=rideAt({...B,dir:1},t),u1=ss(0,.55,k),u2=ss(.5,1,k),up=set(S0,{hy:.735,lean:2,head:4,ns:30,ne:30,fs:40,fe:30,nx:.06,fx:-.05,na:-30,fa:-30}),mid=[B.X-.06,bodyPt(B,110)[1]+.16],P0=lerp(a,up,u1),px=mix(mix(x0,mid[0],u1),r.x,u2),h0=G(x0)+a[1]*CS,hipY=mix(mix(h0,mid[1]+.1,u1)+.10*sin(PI*u1)*0,r.Y+.56*CS,u2),p=lerp(P0,r.p,u2);o.grin=ss(.6,.9,k)*.6;return per(p,px,hipY-p[1]*CS,1,t,CS,o)}
 const sk=standK(t),r=rideAt(B,t,bump(28,29.5,31,31.5,t));let q=r;if(sk>0){const s=standAt(B,t);q={p:lerp(r.p,s.p,sk),x:mix(r.x,s.x,sk),Y:mix(r.Y+.56*CS,s.Y+s.p[1]*CS,sk),d:r.d};q.Y-=q.p[1]*CS}
 if(sk<=0&&t>36){q.p[3]=-6;const wv=bump(40.3,40.7,42.4,42.8,t);if(wv>0){const z=[...q.p];reach(z,'f',.34+.05*sin(t*9),1.36);for(const i of[6,7])q.p[i]=mix(q.p[i],z[i],wv)}}
 o.grin=t<28?0:ss(35,35.2,t);o.s=Math.max(bump(17,18,22,24,t)*.4,bump(26,27,31.2,32,t)*.6);o.gasp=bump(23,23.4,24.2,24.6,t)*.4+bump(26.5,27,28,28.4,t)*.8;return per(q.p,q.x,q.Y,q.d,t,CS,o)}
export const kid=t=>{const c=child(t);if(t>=E.go)c.wide=pose(t).wide;return c};
export const legK=t=>{const k=standK(t);return t<E.stand||k<=0?0:1-ss(.04,.42,k)};export const riding=t=>t>=E.go&&standK(t)<=0||(t>=E.lift&&t<E.go&&liftK(t)>.86);
// ---- the light: his heart, the palm of the child, the wick
export const palm=t=>t<E.heart?0:T_([14.25,0],[14.6,1],[15.4,.8],[17,.5],[24,.45],[29.5,.55],[33.2,.5],[33.55,1.1],[34.5,1.15],[35,1.2],[36.0,.3],[37,0],[60,0])(t);
export const pulse=t=>cl((t-32.45)/.95),wickK=t=>cl((t-E.touch)/(E.light-E.touch)),burn=t=>ss(E.light-.03,E.light+.12,t);
// ---- those who reached the top. x from the wick, in their own plane
export const TOP=[[1.0,''],[.95,'beanie'],[.97,'bun'],[.96,''],[1.0,'beanie']];
const JH=[.36,.33,.30],jmp=(t,t0,h)=>{const u=(t-t0)/.62;return{h:u>0&&u<1?4*u*(1-u)*h:0,air:bump(-.12,.10,.80,1.0,u),cr:bump(-.62,-.22,-.10,.06,u)+bump(.94,1.06,1.2,1.7,u)}};
const REACH=(sw=0)=>{const p=set(S0,{hy:.735,lean:1,head:-24,nx:.09,fx:-.10});p[4]=-160+sw*90;p[5]=-25;return reach(p,'f',.27+sw,1.66)};
const SLOT=[-.02,.52,.98,1.95,-.72],ARR=[18.4,19.0,19.5,18.9,20.2];
export const kid2=t=>{if(t<E.down+1.5)return null;const P=top(0,t);if(!P)return null;const r=rideAt({...P},t);return per(r.p,r.x,r.Y,r.d,t,.66,{hat:'bun',grin:1,blink:blk(t,2)})};
export function top(i,t){if(t<ARR[i]-1.6)return null;const[sc,hat]=TOP[i],w=near(t),g=w>.999?x=>G(x):x=>mix(GF(x),G(x),w),a=ARR[i];
 // where they stand: A jumps, B pushes him off, C climbs the post, D sees the dark, E tries last
 const F=u=>{let x=XT+SLOT[i];x-=1.9*Math.max(0,a+2-u)*(1-ss(a+1.6,a+2,u)*.0);x=Math.min(x,XT+SLOT[i]);if(i===0){x-=1.08*ss(E.push,E.push+.45,u);x+=0;if(u>E.down)x-=3.9*ss(E.down,E.down+2.0,u);if(u>39.4)x+=3.55*ss(39.5,42.6,u)}if(i===1){x-=.10*ss(E.push-.6,E.push,u)+.40*ss(E.push+.03,E.push+.36,u);x+=.42*ss(24.8,25.2,u);x+=.12*ss(26.1,27.0,u);if(u>35)x+=0}if(i===4){x+=.70*ss(24.6,25.02,u);x-=.70*ss(26.0,26.6,u)+.24*ss(36,36.8,u);if(u>41.6)x-=2.6*Math.max(0,u-41.75)*.62*ss(41.6,42.5,u)}if(i===2)x+=.02*ss(22.4,22.8,u)+.12*ss(26,26.6,u)+.30*ss(36,37,u);if(i===3)x-=.12*ss(26.2,27.2,u)-.18*ss(36.2,37,u);if(i===3&&u>42.5)x+=1.5*Math.max(0,u-42.6)*ss(42.5,43.3,u);return x};
 let{p,x,v,d,k}=goer(F,sc,t,{run:t<24?.66:.5,g,q:i,lean:14,ph:i*.3});const o={hat,blink:blk(t,i+1),s:t<35?.45:0};let h=0;const still=1-k,mixTo=(q,w)=>{p=lerp(p,q,w)},J=(t0,H,sw)=>{const j=jmp(t,t0,H);h=Math.max(h,j.h);mixTo(fit(REACH(sw),x,d,sc,g),bump(t0-.40,t0-.05,t0+.62,t0+.95,t));if(j.air>0){const q=[...p];q[9]+=.10*j.air;q[12]+=.17*j.air;q[10]-=46*j.air;q[13]-=58*j.air;p=q}p[1]-=.10*j.cr;p[2]+=10*j.cr;o.grit=Math.max(o.grit||0,bump(t0-.2,t0,t0+.5,t0+.7,t)*.9)};
 const up=ss(a+1.7,a+2.3,t);if(t>a+1.6&&t<E.rise+.4&&i!==2&&i!==3){p[3]=mix(p[3],-22,up)}
 if(i===0){d=t<E.down?(t>E.push&&t<26?1:d):d;J(21.55,.34,.02);J(E.try1,JH[0],.02);const f=bump(E.push,E.push+.12,E.push+.5,E.push+1.0,t);p[2]-=14*f;p[4]-=60*f;p[6]+=70*f;o.gasp=f;o.s=bump(24.8,25.3,34,35,t)}
 if(i===1){d=-1;J(E.try2,JH[1],.02);const f=bump(E.push-.35,E.push-.03,E.push+.06,E.push+.3,t);if(f>0){const q=[...p];q[2]=18;reach(q,'n',.46,1.08);reach(q,'f',.48,1.14);mixTo(q,f)}o.set=bump(23,23.3,23.8,24,t)}
 if(i===4){d=1;J(E.try3,JH[2],-.02)}
 if(i===2){d=1;const c=ss(22.7,24.0,t)*(1-ss(E.slide,E.slide+.62,t)),on=bump(22.4,22.9,25.3,25.7,t),q=set(S0,{hy:.72,lean:5,head:-20,nx:.18,ny:.40+.10*sin(t*9)*bump(22.8,23,23.9,24.1,t),fx:.13,fy:.12-.10*sin(t*9)*bump(22.8,23,23.9,24.1,t),na:-10,fa:-20});reach(q,'n',.24,1.36+.08*sin(t*9)*bump(22.8,23,23.9,24.1,t));reach(q,'f',.24,1.56-.08*sin(t*9)*bump(22.8,23,23.9,24.1,t));mixTo(q,on*(1-.0));h=.72*c;o.grit=on*.9*(1-ss(E.slide,E.slide+.1,t));o.gasp=bump(E.slide,E.slide+.08,E.slide+.8,E.slide+1.1,t)}
 if(i===3){d=t<34?1:-1;const f=bump(22.0,22.5,34,35,t),q=set(S0,{hy:.715,lean:-9+1.5*sin(t*8),head:4,fs:66+4*sin(t*7),fe:54,ns:52,ne:74,nx:.13,fx:-.17});mixTo(fit(q,x,1,sc,g),f*(1-k));o.gasp=f}
 // the dark comes over the edge: they shrink from it
 const fear=bump(E.rise+.3+.12*i,E.rise+1.1+.12*i,34.9,35.1,t);if(fear>0&&i!==3){const q=fit(set(S0,{hy:.68,lean:10,head:12+3*sin(t*9+i),ns:48,ne:108,fs:58,fe:104,nx:.11,fx:-.12}),x,d,sc,g);mixTo(q,fear*(1-k*.6));o.gasp=fear*.8;o.s=fear;o.grit=0;x+=.006*sin(t*40+i)*fear}
 // light
 const f=t-E.light;if(f>0){d=x<XT?1:-1;if(i===3&&t>42.6)d=1;if(i===4&&t>41.7)d=-1;if(i===0&&t>E.down)d=v<-.05?-1:1;const sh=bump(0,.15,.7,1.3,f),q=fit(set(S0,{hy:.70,lean:-12,head:8,ns:70,ne:96,fs:96,fe:80,nx:.14,fx:-.20}),x,d,sc,g),up2=fit(set(S0,{hy:.742+.006*sin(t*3+i),lean:-3,head:-16+(t>38?12*ss(38,39,t):0),ns:6+4*sin(t*2+i),ne:16,fs:12,fe:20}),x,d,sc,g);mixTo(up2,(1-k)*ss(.6,1.2,f)*(i===0&&t>39?0:1));mixTo(q,sh);if(i!==0||t<36.7){const ch=bump(1.2+.15*i,1.6+.15*i,2.6+.2*i,3.2+.2*i,f);if(i!==0&&ch>0){const z=[...p];z[4]=-150+7*sin(t*11+i);z[5]=-32;z[6]=138+8*sin(t*12+i);z[7]=14;for(const n of[4,5,6,7])p[n]=mix(p[n],z[n],ch);h+=.10*Math.abs(sin(t*8+i))*ch}}o.gasp=1-ss(.7,1.2,f);o.grin=ss(.9,1.4,f);o.s=0;o.grit=0;o.set=0;
  if(i===0){o.grin=ss(40.5,41.4,t);o.s=bump(35.9,36.3,37.4,38,t)*.7;if(t>36&&t<37.4)p[3]=mix(p[3],14,bump(36,36.4,37.1,37.4,t));if(t>39){p[2]=8;const K=kidHold(x,p,t,sc);reach(p,'n',K[0],K[1]);reach(p,'f',K[0]+.05,K[1]+.02)}}}
 return per(p,x,g(x)+h-(i===4?.05:i===1?.03:0),d,t,sc,{...o,al:ss(a-1.6,a-.3,t),lane:[0,.03,0,0,.05][i]})}
const kidHold=(x,p,t,sc)=>{const P=full(p,0,0,1,t),s=bodyPt({...P,sc:1},110,-10);return[s[0]-.035+.27*.68,s[1]+.16-.24*.68]};
// ---- him: what he does
const at=(p,w,P,t)=>toW(p,w,P,X(t),Dh(t),1,G(X(t))),KN={hx:-.03,hy:.42,lean:14,head:10,nx:.22,fx:-.30,fy:.1,fa:-58};
const FT=(p,t)=>fit(p,X(t),Dh(t));
const Z={
 run:t=>{const p=step(X(t),.90,.42,.2,.85);p[2]=18;p[3]=-4;const u=(t-E.rock+.36)/.72,k=bump(-.18,.10,.86,1.10,u);let q=FT(p,t);if(k>0)q=lerp(q,FT([...LEAP],t),k);q[1]-=.06*(bump(-.40,-.12,-.05,.08,u)+bump(.96,1.06,1.12,1.4,u));return q},
 stop:t=>FT(set(S0,{hx:-.02,hy:.66,lean:-10,head:4,ns:40,ne:40,fs:-30,fe:40,nx:.26,fx:-.16}),t),
 look:t=>{const b=JJ.slice(0,3).reduce((m,j)=>m+bump(j[4]-.05,j[4]+.08,j[4]+.2,j[4]+.5,t),0),p=FT(set(S0,{hy:.735+.005*sin(t*2.5)-.02*b,lean:3-6*b,head:6,ns:12,ne:30,fs:30,fe:50,nx:.14,fx:-.12}),t);const q=[...p];reach(q,'f',.46,1.06);const k=ss(6.3,6.8,t)*(1-ss(8.2,8.5,t));p[6]=mix(p[6],q[6],k);p[7]=mix(p[7],q[7],k);return p},
 jog:t=>{const p=step(X(t),.62,.44,.1,.7);p[2]=12;p[3]=-10;const m=ss(.1,.8,V(t)),s=set(S0,{hy:.735,head:-14});return FT(lerp(s,p,m),t)},
 torn:t=>{const up=1-ss(10.5,10.8,t),p=FT(set(S0,{hy:.72,lean:mix(7,4,up),head:mix(8,-16,up),nx:.20,fx:-.20}),t);reach(p,'f',mix(-.42,.42,up),mix(1.30,1.36,up));reach(p,'n',.24,.88);return p},
 down:t=>{const p=step(-X(t),.82,.42,.35,.85);p[2]=5;p[3]=2;const q=FT(p,t),b=(a,f)=>bump(a-.03,a+.08,a+.14,a+.42,t)*f,w=b(E.bump1,1)+b(E.bump2,.8);q[2]-=20*w;q[3]+=14*w;q[4]+=50*w;q[6]+=20*w;return q},
 knee:t=>{const p=FT(set(S0,{...KN,lean:KN.lean+4*bump(14.2,14.4,14.8,15.2,t)}),t),s=[XC+.25,G(XC)+.68],k=ss(13.2,13.8,t);at(p,'f',[mix(X(t)-.35,s[0]+.02,k),mix(G(XC)+.45,s[1]+.02,k)],t);const l=ss(15.05,E.lift+.05,t);reach(p,'n',mix(-.10,.40,l),mix(.52,.60,l));return p},
 lift:t=>{const k=liftK(t),rise=ss(.05,.75,k),p=FT(set(S0,{hx:mix(-.03,0,rise),hy:mix(.42,.70,rise)-.03*bump(.7,.85,.9,1,k),lean:mix(14,4,rise)*(1-.0),head:mix(10,-8,bump(.1,.4,.7,1,k)),nx:mix(.22,.13,rise),fx:mix(-.30,-.13,rise),fy:mix(.1,A,rise),fa:mix(-58,0,rise)}),t),c0=k;const x0=XC+.20,u1=ss(0,.55,c0),u2=ss(.5,1,c0),B=full(p,X(t),G(X(t)),Dh(t),t),r=rideAt({...B,dir:1},t),hp=[mix(mix(x0,B.X-.06,u1),r.x,u2),mix(mix(G(x0)+.31,bodyPt(B,110)[1]+.26,u1),r.Y+.56*CS,u2)];const g=[hp[0]+.06*(1-u1),hp[1]+.30*(1-u2)],s=hold(B),q=u2;at(p,'n',[mix(g[0],s[0],q),mix(g[1],s[1],q)],t);at(p,'f',[mix(g[0]-.04,s[0]+.05,q),mix(g[1]+.03,s[1]+.02,q)],t);return p},
 climb:t=>{const p=step(X(t),.50,.62,.1,.35),m=ss(.05,.6,V(t));const s=set(S0,{hy:.72,lean:12,head:-14});const q=lerp(s,p,m);q[1]-=.035*m;q[2]=mix(10,22,m)+2*sin(X(t)*6.3)*m;q[3]=mix(-24,-8,m);const f=FT(q,t),k=ss(23.4,24,t)*(1-ss(26,26.4,t));f[3]=mix(f[3],-26,k);return holdC(f,t)},
 night:t=>{const f=FT(set(S0,{hy:.735+.004*sin(t*2.4),lean:3,head:mix(8,-22,ss(E.look,E.look+.5,t)),nx:.10,fx:-.09}),t);return holdC(f,t)},
 high:t=>{const to=ss(E.toes,E.touch-.04,t)*(1-ss(35.6,36.2,t)),j=.006*sin(t*33)*bump(32,33,34.4,34.6,t),p=set(S0,{hx:j,hy:.735+.042*to,lean:0,head:mix(-20,-24,to),nx:.09,fx:-.09,ny:A+.058*to,fy:A+.058*to,na:-36*to,fa:-36*to});p[4]=212;p[5]=-52;p[6]=200;p[7]=-30;return FT(p,t)},
 end:t=>{const f=FT(set(S0,{hy:.738+.004*sin(t*2.3),lean:1,head:mix(-10,3,ss(39.2,39.8,t)),nx:.10,fx:-.09}),t),q=holdC(f,t),k=ss(39.8,40.4,t);q[4]=mix(q[4],-9+2*sin(t*2),k);q[5]=mix(q[5],16,k);return q}};
// his hands on the shins of the child
const hold=B=>{const s=bodyPt(B,110,-10);return[s[0]+B.dir*(-.035+.27*CS),s[1]+.16-.24*CS]},holdC=(p,t)=>{const B=full(p,X(t),G(X(t)),Dh(t),t),h=hold(B);at(p,'n',h,t);return at(p,'f',[h[0]+.05*B.dir,h[1]+.02],t)};
const CLIPS=[[0,Z.run],[5.28,Z.stop,.32],[5.75,Z.look,.35],[8.6,Z.jog,.3],[9.95,Z.torn,.35],[10.98,Z.down,.28],[12.72,Z.knee,.42],[E.lift,Z.lift,.12],[E.go-.02,Z.climb,.30],[28.0,Z.night,.5],[E.stand+.15,Z.high,.65],[E.sit+.1,Z.end,.8]];
let mt=-1,mv=null;
export function pose(t){if(t===mt)return mv;const x=X(t),p=act(CLIPS,t),b=(...a)=>bump(...a,t),f=facing(t),u=(t-E.rock+.36)/.72,h=u>0&&u<1?4*u*(1-u)*.42:0,B=full(p,x,G(x)+h,Dh(t),t);B.wide=.5+.5*Math.abs(f);B.glow=glow(t);B.col='hero';B.heart=1;B.sc=1;
 B.set=Math.max(b(0,.05,5,5.3)*.7,b(11,11.15,12.8,13.2)*.9,b(17.5,18,22.5,23)*.3);B.gasp=Math.max(b(5.7,5.85,6.2,6.35)*.6,...JJ.slice(0,3).map(j=>b(j[4]-.06,j[4]+.05,j[4]+.3,j[4]+.5)*.9),b(11.48,11.56,11.75,11.95)*.6,b(33.35,33.5,33.8,34)*.3);B.grit=Math.max(b(18,18.4,22.6,23)*.7,b(E.lift+.1,E.lift+.3,16.1,16.4)*.6,b(34.0,34.15,34.5,34.6)*.8);B.grin=Math.max(b(3.3,3.7,4.6,5.1)*.8,ss(35.05,35.3,t)*.85);B.s=Math.max(b(8.1,8.5,8.9,9.3)*.5,b(9.7,10.4,10.9,11.05)*.8,b(20,21,25.8,26.5)*.35,b(24,25,30.6,31.2)*.5);
 B.blink=Math.max(...[2.2,8.62,10.62,14.95,19.6,24.4,30.3,38.2,41.9,43.8].map(q=>1-ss(0,.07,Math.abs(t-q))));mt=t;mv=B;return B}
export const FLY=[[E.rock-.36,E.rock+.36]],HELD=[],SOLID=[],ground=x=>G(x),QUIET=[[28.62,29.62]],FASTARM=[[E.rock-.5,E.rock+.5],[5.2,5.9],[8.5,8.9],[10.5,11.5],[E.lift,E.go+.2],[12.7,13.2]];
// ---- camera: the height follows the mountain. S: metres -> pixels
const CZ=T_([0,218],[1.4,216],[3.2,258],[4.4,262],[5.0,246],[6.1,220],[8.1,222],[8.9,236],[10.2,250],[11.0,236],[12.2,236],[13.4,320],[14.4,372],[15.4,350],[16.6,268],[18.5,290],[21,262],[23.2,206],[27.0,206],[28.2,225],[29.6,640],[31.3,620],[32.6,395],[34.4,372],[34.9,360],[35.5,250],[37.5,214],[41,202],[46,190],[60,190]),
 CO=T_([0,-.05],[1.6,-.62],[3.2,.05],[4.3,-.25],[5.0,-.62],[5.9,-1.05],[6.2,-1.52],[8.0,-1.52],[8.9,.42],[10.2,.45],[11.0,-.45],[12.2,-1.05],[13.4,-.55],[14.6,-.42],[15.6,-.30],[16.8,-.05],[18.5,.15],[21,1.0],[22.2,1.42],[23.4,1.5],[26.2,1.6],[28.1,.12],[60,.12]),
 CG=T_([0,1470],[4,1470],[6,1430],[8.4,1430],[10,1440],[13.5,1400],[16,1420],[20,1440],[23,1500],[27.6,1500],[29.5,1790],[31.3,1790],[32.7,1735],[34.6,1700],[35.6,1530],[41,1520],[60,1520]);
export const cam=t=>{const sq=(q,a,r)=>t>q?a*exp(-(t-q)*r):0,s=sq(E.ground,.018,9)+sq(E.crash,.035,7)+sq(E.light,.04,6)+[E.j1,E.j2,E.j3].reduce((m,q)=>m+sq(q+JF,.016,10),0),z=CZ(t),x=X(t)+CO(t),L=(G(x-.9)+2*G(x)+G(x+.9))/4;return{x:x+s*sin(t*83),y:L+(CG(t)-1257.6)/z+s*sin(t*71+1),z}};
export const at2=c=>(x,y)=>[540+(x-c.x)*c.z,1257.6-(y-c.y)*c.z];
// ---- the summit seen from far: it comes nearer as we climb, and at the end it is the ground he stands on
export const near=t=>ss(18.7,20.9,t<16.5?0:cam(t).x)*(t<16.5?0:1);
export const plane=t=>{const c=cam(t),S=at2(c),w=near(t),q=c.x,k=T_([-3,30],[8,40],[13,50],[15.5,72],[17.6,128],[18.4,142],[30,142])(q),fx=T_([-3,850],[8,800],[13,770],[15.5,760],[17.6,770],[30,800])(q),fy=T_([-3,560],[8,600],[13,640],[15.5,740],[17.6,960],[30,1000])(q),[mx,my]=S(XT,0),kk=Math.exp(mix(Math.log(k),Math.log(c.z),w)),px=mix(fx,mx,w),py=mix(fy,my,w);return{k:kk,x:px,y:py,w,S:(x,y)=>[px+(x-XT)*kk,py-y*kk]}};
// ---- his scarf: a short pulled rope, worked out once
export function scarf(){const n=10,l=.086,sub=8,out=[],W=T_([0,1],[5.2,1],[5.8,.25],[8.6,.15],[9,.7],[9.8,.5],[10.3,.12],[11.05,.1],[11.3,-1],[12.6,-1],[13.1,-.15],[15,0],[16.6,.1],[17.2,.35],[23,.3],[24,.12],[28,.1],[34.9,.05],[35.05,1.1],[35.8,.5],[36.5,.12],[39.4,.12],[40.0,-.6],[60,-.55]);let p,o;const an=t=>{const B=pose(t),q=bodyPt(B,124,-14);return q};
 for(let i=-40;i<=END*30+2;i++)for(let j=0;j<sub;j++){const Tm=(i+j/sub)/30,t=Math.max(0,Tm),h=1/30/sub,a=an(t);if(Tm<0)a[0]+=2.8*Tm,a[1]+=.84*Tm;const w=W(t),aw=Math.abs(w);if(!p){p=[...Array(n)].map((_,c)=>[a[0]-c*l,a[1]]);o=p.map(q=>[...q])}
  for(let c=1;c<n;c++){const dx=p[c][0]-o[c][0],dy=p[c][1]-o[c][1],s=c/n;o[c]=[...p[c]];p[c][0]+=dx*.965+(-15*w+4*w*sin(Tm*3.1))*h*h;p[c][1]+=dy*.965+(-8+aw*(6.8+78*sin(Tm*9.5-c*.8)*(.25+.75*s)))*h*h}p[0]=a;
  for(let k=0;k<16;k++)for(let c=1;c<n;c++){const dx=p[c][0]-p[c-1][0],dy=p[c][1]-p[c-1][1],d=Math.hypot(dx,dy)||1e-6,q=(d-l)/d;if(c===1){p[c][0]-=dx*q;p[c][1]-=dy*q}else{p[c][0]-=dx*q/2;p[c][1]-=dy*q/2;p[c-1][0]+=dx*q/2;p[c-1][1]+=dy*q/2}}
  for(let c=1;c<n;c++)p[c][1]=Math.max(p[c][1],G(p[c][0])+.05);if(j===sub-1&&i>=0)out.push(p.map(q=>[...q]))}
 return t=>{const x=Math.min(out.length-1.001,t*30),i=x|0,f=x-i;return out[i].map((q,k)=>[mix(q[0],out[i+1][k][0],f),mix(q[1],out[i+1][k][1],f)])}}
export const lamp=t=>({dx:1.15});
// ---- the few words: [line, from, to, height on the picture]
export const WORDS=[['Everyone saw. Nobody stopped.',8.2,10.0,300],['He could still win.',10.12,11.6,300],['Now he was last.',18.4,20.9,330],['Nobody could reach it alone.',25.4,27.35,270],["You're not behind.",E.text,60,300],["You're carrying someone.",E.text+1.1,60,372]];

// "He Lit One Star Every Night" in numbers. Metres, y up. He walks left, away from home (home is right, on its mountain), and at the end right, home again.
import {C,act,full,set,S0,hand,neck,reach,track,ss,mix,cl,gait as step,U,TH as TL,SH as SL} from '../../kit/flat2d/people.js';import {ropes} from '../../kit/flat2d/scarf.js';export {ss,mix,cl,U,neck,set,S0};
const A=.056,PI=Math.PI,sin=Math.sin,cos=Math.cos,D=PI/180,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),T_=(...a)=>track(a);export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=51.2,CRF=17;
export const E={pull:.1,throw1:.95,star1:2.3,people:4.3,laugh:4.9,shrug:5.3,leave:6.7,go:7.9,climb:16.0,slip:17.3,top:19.7,look:20.2,shut:22.0,on:24.2,stream:27.9,stream2:29.25,stop:29.7,last:31.0,out:31.25,knees:31.45,star:33.5,open:35.0,drop:36.1,relit:37.2,stand:37.8,home:39.2,fall:41.3,catch:42.4,arrive:43.5,night:44.5,kid:46.75,kidstar:47.85,text:47.9};
// every throw: [release, seconds of flight]. The first 15 are seen as stars, the others fall into the cloud
export const TH=[[.95,1.35],[9.75,.95],[11.45,.85],[12.6,.75],[13.3,.7],[13.85,.62],[14.3,.58],[14.7,.55],[15.05,.55],[15.4,.55],[15.75,.55],[16.4,.6],[17.0,.6],[18.0,.6],[18.65,.6]],NS=TH.length;
export const CT=[[25.4,.55],[26.5,.5],[27.3,.45],...[...Array(20)].map((_,i)=>[27.95+i*.066+.0*i,.42]),[31.0,.75]];
const SP=T_([0,1],[3,1.05],[8,1.08],[19,1.08],[24,1.12],[29,1.1],[30.4,1.05],[32,1.05],[34.8,1.05],[35.05,.42],[35.7,.5],[36.4,.95],[38,1.05],[46.3,1.1],[48,1.05],[60,1]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
const Sn=300,integ=(V,x0=0)=>{const q=[x0];for(let i=1;i<=(END+2)*Sn;i++)q.push(q[i-1]+V((i-.5)/Sn)/Sn);return t=>{const i=cl(t,0,END+1.9)*Sn,a=i|0;return mix(q[a],q[a+1],i-a)}};
// ---- the land he walks on: his own hill, then the long steep one, then its flat top
const G_=T_([-60,5.2],[-20,5.12],[-13,5.02],[-11.9,4.95],[-11.2,4.66],[-10.5,4.1],[-8.5,1.95],[-7.6,1.25],[-6.2,.68],[-4,.12],[-2.2,-.34],[-1.1,-.22],[0,0],[1.1,-.22],[2.6,-1.0],[6,-2.5],[30,-6]);
export const G=G_,sl=x=>(G(x+.04)-G(x-.04))/.08;
// ---- where he is
const VX=T_([0,0],[7.9,0],[8.35,-1.45],[9.0,-1.45],[9.3,0],[10.35,0],[10.7,-1.4],[10.9,-1.3],[11.15,0],[11.95,0],[12.3,-1.55],[14,-1.72],[15.6,-1.65],[16.1,-1.05],[17.2,-1.1],[17.3,0],[17.38,.8],[17.55,0],[17.75,-.5],[18.1,-1.1],[19.0,-1.2],[19.4,-1.0],[19.8,0],[24.15,0],[24.6,-1.2],[28.6,-1.15],[29.2,-.7],[29.7,0],[39.1,0],[39.6,1.2],[43.0,1.25],[43.6,0],[60,0]);
export const X=integ(VX);const DIST=integ(t=>Math.abs(VX(t))),TURN=[[7.75,-1],[9.35,1],[10.2,-1],[11.1,1],[11.85,-1],[20.0,1],[23.85,-1],[29.85,1]];
export const X0=X(43.8);
const dir=t=>{let d=1;for(const[a,q]of TURN){if(t>a+.26)d=q;else if(t>a){const c=cos(PI*ss(a,a+.26,t));return -q*c}}return d};
// ---- his light
export const glow=t=>{const f=t>24&&t<31?.04*sin(t*7):0;return Math.max(0,f+T_([0,1.3],[1.2,1.15],[3,1.15],[9.7,1.1],[14,.98],[16.5,.82],[19,.70],[22,.60],[25,.55],[27.8,.46],[29.3,.30],[30.8,.22],[31.0,.13],[31.25,.09],[31.7,0],[37.15,0],[37.3,1.75],[38.4,1.25],[60,1.2])(t))};
export const reachPx=T_([0,760],[3.4,740],[4.6,640],[7.6,640],[8.8,740],[14,700],[17,540],[20,470],[23,400],[28,360],[30.8,270],[31.7,60],[35.05,60],[36.2,430],[37.1,470],[37.4,1100],[39,1200],[44,1300],[60,1500]);
export const hope=T_([0,0],[35.0,0],[36.4,.20],[37.3,.27],[41,.36],[44.6,.38],[45.4,.30],[46.6,.40],[49,.66],[60,.70]),storm=T_([0,.1],[12.5,.12],[15.2,.45],[17,.95],[19,.85],[22,.65],[26,.75],[29,.9],[31.5,.6],[33.5,.35],[35,.25],[36.5,.12],[60,.08]);
// ---- the nights: the moon crosses the sky once for every star. np = nights gone by; its place, its phase
const NT=[[0,.30],[.95,.5],[7.6,.62],...TH.slice(1).map((q,i)=>[q[0],1.5+i]),[19.6,NS+.05],[22,NS+.5],[30,NS+.5]],npA=track(NT);
export const nights=t=>npA(t);
export const moonAt=t=>{if(t>44.2){const k=ss(44.3,46.0,t);return{x:mix(1200,700,k),y:mix(420,-190,k**1.2),ph:-.35,a:bump(44.35,44.7,45.7,46.0,t)*.85}}const n=nights(t),f=n-Math.floor(n),k=Math.floor(n);return{x:mix(1240,-160,f),y:300+560*(2*f-1)**2,ph:[-.55,-.3,0,.3,.55,.8,-.8][k%7],a:bump(.06,.2,.8,.94,f)}};
// ---- throws: hand to the heart, out with it, back, up, let go
const all=[...TH,...CT.filter((_,i)=>i<3||i===CT.length-1)].map(q=>q[0]).sort((a,b)=>a-b);
export const scale=t0=>{const i=all.indexOf(t0),g=Math.min(i?t0-all[i-1]:9,1.15);return t0===.95||t0===31.0?1.35:cl(g/1.1,.36,1)};
const shOf=p=>{const L=p[2]*D;return[p[0]+(sin(L)*107+cos(L)*13)*U,p[1]+(cos(L)*107-sin(L)*13)*U]};export const heartL=p=>{const L=p[2]*D;return[p[0]+(sin(L)*84+cos(L)*20)*U,p[1]+(cos(L)*84-sin(L)*20)*U]};
const HP=[[-.80,'h'],[-.66,"h"],[-.36,[.26,.10]],[-.17,[.10,.27]],[0,[.24,.42]],[.12,[.33,.36]],[.34,[.34,.22]],[.6,[.22,-.1]]];
const armAt=(p,u)=>{const s=shOf(p),h=heartL(p),P=HP.map(([k,v])=>v==='h'?[k,h[0]+.05,h[1]]:[k,s[0]+v[0],s[1]+v[1]]);let i=0;while(i<P.length-2&&u>P[i+1][0])i++;const a=P[i],b=P[i+1],k=ss(a[0],b[0],u);return[mix(a[1],b[1],k),mix(a[2],b[2],k)]};
const throwArm=(p,t)=>{for(const t0 of all){const s=scale(t0),u=(t-t0)/s;if(u<-.98||u>.62)continue;const k=t0===.95?1-ss(.3,.6,u):bump(-.98,-.74,.28,.6,u),q=reach([...p],'f',...armAt(p,u)),w=bump(-.4,-.15,-.05,.12,u),l=bump(-.1,.04,.2,.55,u);p[6]=mix(p[6],q[6],k);p[7]=mix(p[7],q[7],k);if(s>.6){p[2]+=-7*w+7*l;p[3]+=-16*bump(-.3,0,.4,.8,u)}}
 // the many nights in the cloud run together: the hand stays up, one spark after the other
 const m=bump(27.6,27.9,29.25,29.6,t);if(m>0){const s=shOf(p),q=reach([...p],'f',s[0]+.27+.05*sin((t-27.95)*2*PI/.264),s[1]+.36+.035*cos((t-27.95)*2*PI/.264));p[6]=mix(p[6],q[6],m);p[7]=mix(p[7],q[7],m)}return p};
// ---- feet on a slope
const R=(TL+SL)*.99,land=(p,x,d)=>{const g=G(x);let hy=p[1];for(const i of[8,11]){const h=p[i+1]-A,on=1-ss(.01,.10,h),fx=x+d*p[i],s=sl(fx+d*.05);p[i+1]+=Math.max(G(fx),G(fx+d*.10)-.10*s*d)-g;p[i+2]+=Math.atan(s*d)/D*mix(.75,1,on);if(on>.02){const dx=p[i]-p[0],m=p[i+1]+Math.sqrt(Math.max(.02,R*R-dx*dx));hy=mix(hy,Math.min(hy,m),on)}}p[1]=hy;return p};
const walkP=(t,l=6,h=-3,duty=.62,arms=.8)=>{const m=Math.abs(VX(t)),k=ss(.08,.7,m),w=step(DIST(t),.62,duty,0,arms);w[2]=l;w[3]=h;return lerp(set(S0,{hy:.742,lean:l*.4,head:h}),w,k)};
const climbP=t=>{const x=DIST(t),p=step(x,.34,.66,0,.15);p[2]=43;p[3]=-34;p[0]=.03;p[1]=.60;const w=((x/.52)%1+1)%1,st=w<.5,l=st?mix(.66,.42,w/.5):mix(.42,.66,ss(.5,1,w)),X_=X(t),g=q=>G(X_-q)-G(X_);const s=bump(17.25,17.35,17.6,17.8,t);p[1]-=.03*s;p[3]+=30*s;const hy=p[1];return Object.assign(p,{grip:[l,g(l)+.045+(st?0:.12*sin(PI*(w-.5)*2))]})};
const KN={hx:-.05,hy:.40,lean:22,head:20,ns:18,ne:16,fs:24,fe:12,nx:.22,fx:-.30,fy:.1,fa:-58};
const Z={
 first:t=>set(S0,{hx:.03,hy:.71+.004*sin(t*2.3),lean:3,head:mix(-6,-24,ss(.9,1.3,t)),ns:mix(8,-30,bump(.7,1.0,1.5,2.3,t)),ne:22,nx:.18,fx:-.20}),
 joy:t=>{const k=bump(2.3,2.55,2.95,3.3,t),j=Math.max(0,sin((t-2.38)*2*PI/.5))*bump(2.3,2.4,2.8,2.95,t);return set(S0,{hx:.02,hy:.735+.09*j,lean:-4*k,head:-24+4*k,ns:mix(10,-38,k)-14*j,ne:mix(20,96,k),fs:mix(10,158,k)-8*j,fe:mix(20,18,k),nx:.13,fx:-.13,ny:A+.065*j,fy:A+.065*j})},
 crowd:t=>set(S0,{hy:.738+.004*sin(t*2.3),lean:mix(2,7,ss(5.4,6.2,t))-4*ss(7.0,7.4,t),head:mix(-14,18,ss(4.2,4.9,t))-14*ss(6.9,7.3,t)+8*bump(7.3,7.42,7.45,7.6,t),ns:6,ne:14,fs:6,fe:14,nx:.10,fx:-.10}),
 walk:t=>walkP(t),
 climb:t=>climbP(t),
 top:t=>{const d=ss(21.5,22.6,t);return set(S0,{hy:mix(.742,.722,d),lean:mix(-3,8,d),head:mix(-27,-30,ss(20.6,21.5,t))+mix(0,44,ss(22.9,23.6,t)),ns:mix(8,2,d),ne:14,fs:mix(12,2,d),fe:mix(20,10,d),nx:.10,fx:-.10})},
 tired:t=>walkP(t,11,7,.64,.45),
 last:t=>set(S0,{hy:.725,lean:7,head:mix(-16,4,ss(30.1,30.6,t)),ns:4,ne:14,nx:.11,fx:-.11}),
 knees:t=>{const u=ss(33.7,34.6,t),b=ss(35.0,35.5,t),q=set(S0,KN);q[2]=mix(26,-4,Math.max(u*.7,b));q[3]=mix(24,-28,u);const o=bump(35.1,35.7,38,38.6,t);q[4]=mix(16,32,o);q[5]=mix(14,28,o);q[6]=mix(20,48,o);q[7]=mix(10,26,o);return q},
 proud:t=>set(S0,{hy:.742,lean:-3,head:-20+8*bump(38.3,38.6,38.8,39.1,t),ns:4,ne:12,fs:8,fe:16,nx:.10,fx:-.10}),
 home:t=>walkP(t,3,-15),
 beside:t=>{const l=bump(43.8,44.3,46.4,46.8,t),k=ss(47,47.6,t);return set(S0,{hy:.742+.004*sin(t*2.2),lean:mix(1,-3,k),head:mix(-14,12,l)-8*k,ns:4,ne:12,fs:mix(8,34,ss(44,44.8,t)),fe:mix(14,10,ss(44,44.8,t)),nx:.10,fx:-.10})}};
const CLIPS=[[0,Z.first],[2.25,Z.joy,.22],[3.15,Z.crowd,.7],[7.75,Z.walk,.3],[15.85,Z.climb,.45],[19.15,Z.walk,.4],[19.9,Z.top,.5],[23.95,Z.tired,.5],[29.75,Z.last,.5],[31.4,Z.knees,.75],[37.7,Z.proud,.75],[39.05,Z.home,.4],[43.4,Z.beside,.5]];
export function pose(t){const x=X(t),dd=dir(t),d=dd<0?-1:1;let p=act(CLIPS.map(([a,f,b])=>[a,f,b]),t);p=[...p];const kn=bump(31.4,32.1,37.75,38.3,t);
 const cb=bump(15.85,16.3,19.1,19.55,t);p=land(p,x,d);if(cb>0){const g=climbP(t).grip,q=reach([...p],'n',...g);p[4]=mix(p[4],q[4],cb);p[5]=mix(p[5],q[5],cb);if(cb>0){const l2=.60-.10*sin(DIST(t)*6),q2=reach([...p],'f',l2,G(x-l2)-G(x)+.05);p[6]=mix(p[6],q2[6],cb);p[7]=mix(p[7],q2[7],cb)}}
 throwArm(p,t);const b=(...a)=>bump(...a,t),B=full(p,x,G(x),d,t);B.wide=Math.max(.36,Math.abs(dd));B.glow=glow(t);B.col='hero';B.heart=1;B.sc=1;
 B.gasp=Math.max(b(1.2,1.4,2.3,2.7)*.35,b(21.3,21.6,22.4,23)*.7,b(17.25,17.35,17.7,17.9)*.8,b(35.05,35.3,36.6,37.0)*.8);B.grit=b(16.2,16.6,18.9,19.4)*(1-b(17.2,17.3,17.8,18));B.grin=Math.max(b(2.65,2.9,4.6,5.3),b(20.2,20.5,21.2,21.45)*.7,ss(37.25,37.6,t));
 B.s=Math.max(b(5.5,6.2,7.0,7.3)*.6,b(22.3,23,24.2,24.8)*.9,b(26,27,29,29.4)*.35,b(29.5,30,34.2,34.9)*.9);B.set=Math.max(b(.0,.05,.9,1.2)*.5,b(7.4,7.7,15.6,16.2)*.45,b(16.1,16.5,19,19.5)*.7,b(24.6,25,26.4,27)*.6);
 B.blink=Math.max(...[3.1,6.3,8.7,10.4,12.1,20.8,23.4,25.9,30.2,39.4,41.2,44.1,45.2,49.1].map(q=>1-ss(0,.07,Math.abs(t-q))),b(31.6,32.1,33.7,34.05));return B}
// ---- others
const per=(p,x,y,d,t,sc,o={})=>({...full(p,x,y,d,t),sc,col:'shade',glow:1,heart:0,s:0,set:0,blink:0,gasp:0,grit:0,grin:0,hat:'',al:1,...o}),blk=(t,q)=>1-ss(0,.08,Math.abs(((t+q*1.7)%3.4)-1.7));
export const handOf=(P,w)=>{const h=hand(P.raw,w),k=P.sc||1;return[P.X+P.dir*h[0]*k,P.Y+h[1]*k]},heartOf=P=>{const h=heartL(P.raw);return[P.X+P.dir*Math.min(1,P.wide??1)*h[0],P.Y+h[1]]};
// somebody who goes where F(t) says; gr = the ground under him (0 = a flat place of its own)
const mover=(F,sc,t,{face=0,lean=4,head=-2,gr=null,run=.62,arms=.8}={})=>{const x=F(t),v=(F(t+.03)-F(t-.03))/.06,d=face||(v<-.06?-1:1),k=ss(.08,.7,Math.abs(v)),w=step(x*d/sc,run,.6,.3,arms),s=set(S0,{hy:.742+.004*sin(t*2.2+x),ns:6,ne:16,fs:8,fe:14}),p=lerp(s,w,k);p[2]=lean*k+1;p[3]=head;if(gr){const g=G(x);for(const i of[8,11])p[i+1]+=(G(x+d*p[i]*sc)-g)/sc;p[1]+=Math.min(0,p[9]-A,p[12]-A)*.8}return{p,x,v,d,k}};
// scene 2: those at the foot of his hill, in a place of their own near the lens (330 pixels a metre). off = how far that place is below the picture, 0..1
export const fgOff=t=>1-bump(3.5,4.55,7.55,8.5,t);
export function below(t){if(t<3.4||t>8.6)return[];const L=[],go=(x0,a,v)=>u=>x0+Math.max(0,u-a)*v*ss(a,a+.5,u);
 {const a=6.75,m=mover(go(-1.12,a,-1.25),1,t);let p=m.p,d=t<a?1:-1;if(t<a+.3)p=lerp(lerp(set(S0,{hy:.742,head:-13,lean:-1}),C.shrug(.25+cl((t-5.2)*.6,0,.35)),bump(5.15,5.4,6.0,6.3,t)),p,ss(a,a+.3,t));L.push(per(p,m.x,0,d,t,1.0,{s:.35,blink:blk(t,1)}))}
 {const a=6.95,m=mover(go(.48,a,1.35),.94,t);let p=m.p,d=t<a?-1:1;if(t<a+.3)p=lerp(lerp(set(S0,{hy:.742,head:-14}),C.laugh(t),ss(4.7,5,t)*(1-ss(6.6,6.9,t))),p,ss(a,a+.3,t));L.push(per(p,m.x,0,d,t,.94,{hat:'bun',grin:ss(4.6,4.8,t),blink:Math.max(blk(t,2),bump(4.8,5,6.3,6.6,t)*.8)}))}
 {const a=6.7,m=mover(go(1.12,a,1.3),1.04,t);let p=m.p,d=t<a?-1:1;if(t<a+.3)p=lerp(lerp(set(S0,{hy:.742,head:-14}),C.point(t),ss(4.35,4.7,t)*(1-ss(6.3,6.6,t))),p,ss(a,a+.3,t));L.push(per(p,m.x,0,d,t,1.04,{hat:'cap',grin:ss(4.3,4.6,t),blink:blk(t,3)}))}
 {const k=ss(4.6,5.1,t),p=set(S0,{hy:.742+.004*sin(t*3),lean:-5,head:mix(-8,-30,k)+3*sin(t*1.3),ns:14,ne:34,fs:18,fe:40});L.push(per(p,-.31,-.14,1,t,.65,{hat:'beanie',grin:ss(5,5.4,t),blink:blk(t,.4)}))}
 return L}
// scene 6: the lost ones, in the dark on the slope in front of him
const LOST=[[-13.2,.42,'bun',.72,-1.35],[-15.0,-.50,'cap',.76,-1.75],[-15.6,.45,'',.68,-1.10],[-17.4,-.42,'beanie',.46,-1.50],[-18.6,.5,'',.72,-1.3],[-18.0,-.45,'',.70,-1.95],[-13.9,-.4,'',.66,-2.0],[-21.0,.4,'bun',.70,-1.7]];
export function lost(t){if(t<24.6||t>31.2)return[];return LOST.map(([x0,v,h,sc,y],i)=>{const F=u=>x0+v*(u-25)+.12*sin(u*1.7+i*2),m=mover(F,sc,t,{face:Math.sign(v),lean:9,head:6+9*sin(t*1.4+i*2),arms:.2}),p=m.p,k=.05*sin(t*2.6+i);reach(p,'f',.47,1.16+k);reach(p,'n',.40,1.04-k);return per(p,m.x,G(m.x)+y,m.d,t,sc,{hat:h,s:.8,gasp:i%2?.35:0,blink:blk(t,i),al:ss(24.7+.15*i,25.6+.15*i,t)*(1-ss(30.3,31.1,t))*.95,lane:-y})})}
// scenes 9, 10: they walk home under the stars. He stops, they go on
const GO=[[1.0,'cap',1.02,1.62,.10,38.2],[.92,'bun',1.68,1.80,.13,38.5],[.62,'',.9,1.36,.62,0],[.58,'',1.6,1.34,.66,0],[.60,'',2.25,1.38,.64,0]];
export function going(t){if(t<38.2||t>49)return[];const o=[];GO.forEach(([sc,h,dx,v,ly,t0],i)=>{const far=!t0,F=far?u=>X(39.3)+dx+(u-38.6)*v:u=>X(u)-mix(dx+4.2,dx,ss(t0,t0+3.6,u))+Math.max(0,u-43.2)*v*ss(43.2,43.8,u),m=mover(F,sc*.93,t,{lean:2,head:-19+4*sin(t*.9+i),gr:1});o.push(per(m.p,m.x,G(m.x)+ly,1,t,sc*.93,{hat:h,grin:1,blink:blk(t,i+3),al:(far?ss(38.5,39.8,t):1),lane:ly}))});return o}
export const KX=X0+.66,KSC=.63;
// the child: catches the spark that falls, keeps it in its hands, throws it
export function kid(t){if(t<38.4)return null;const x=KX,y=G(x),u=(t-E.kid);let p=set(S0,{hy:.742+.004*sin(t*2.8),lean:-3,head:-22+4*sin(t*1.1),ns:8,ne:18,fs:10,fe:20,nx:.09,fx:-.09});const s=[...p],up=ss(41.4,42.0,t)*(1-.0),lo=ss(42.5,43.1,t);
 reach(s,'f',mix(.33,.30,lo),mix(1.46,1.16,lo));reach(s,'n',mix(.28,.25,lo),mix(1.42,1.12,lo));for(const i of[4,5,6,7])p[i]=mix(p[i],s[i],up);p[3]=mix(p[3],-2,bump(42.6,43.2,45.4,46,t));p[1]-=.03*bump(42.35,42.45,42.5,42.7,t);
 const w=ss(-.75,-.3,u)*(1-ss(-.06,.06,u)),r=ss(-.1,.02,u)*(1-ss(.5,1.1,u));if(u>-.8){const q=set(S0,{hy:.742-.05*w,lean:-9*w+11*r-3*(1-w-r),head:-20-8*r,nx:.15,fx:-.17,ns:-34*r+4,ne:24});const h=reach([...q],'f',mix(mix(.30,.02,w),.34,r),mix(mix(1.16,1.48,w),1.64,r));q[6]=h[6];q[7]=h[7];p=lerp(p,q,ss(-.8,-.35,u)*(1-ss(.9,1.6,u)))}
 const c=per(p,x,y,t<43.2||t>44.9?1:1,t,KSC,{hat:'beanie',grin:Math.max(ss(39.5,40,t)*.8,ss(42.3,42.5,t)),gasp:bump(41.5,41.8,42.2,42.4,t)*.7,set:bump(46.0,46.3,46.7,46.9,t)*.5,blink:blk(t,.4),al:ss(38.5,39.5,t)});return c}
export const FLY=[],HELD=[],SOLID=[],ground=x=>G(x),QUIET=[[32.4,33.4]],FASTARM=[[2.2,3.4],[.7,1.8],...all.map(a=>[a-.5,a+.45]),[27.5,29.7]];
export const dark=t=>bump(31.6,32.25,33.35,33.6,t)*1+0*t,night2=t=>ss(33.35,33.6,t)*(1-ss(35.0,35.35,t));
export const scarfR=()=>ropes(pose,END,{wind:t=>T_([0,.28],[3,.10],[12,0],[15,-.35],[17,-.75],[19,-.6],[20,-.12],[24.2,-.15],[25,-.4],[29,-.45],[30,-.15],[31.4,0],[60,0])(t),ground:x=>G(x)});
// ---- camera. h = the height it stands on; he keeps his line, the lens goes back for the people below and for the sky
const CZ=T_([0,345],[2.4,330],[3.3,318],[4.7,116],[7.3,116],[8.7,275],[12,285],[16,275],[19,268],[20.6,300],[24,300],[25.6,262],[29,262],[31,300],[34.8,300],[35.5,255],[37.4,268],[39.2,262],[43.2,262],[45,285],[60,292]),SX=T_([0,410],[3.2,410],[4.7,365],[7.3,365],[8.8,600],[12,620],[16,560],[19,520],[20.4,430],[24,440],[25.6,600],[29.4,600],[31,440],[35,440],[37,420],[39.4,400],[43.4,390],[45,340],[60,335]),SY=T_([0,1500],[3.3,1500],[4.7,1330],[7.3,1330],[8.8,1500],[24.4,1500],[25.6,1330],[29.3,1330],[30.8,1500],[60,1500]);
const HS=(()=>{const n=END*30+60|0,q=[...Array(n+1)].map((_,i)=>G(X(i/30))),s=q.map((_,i)=>{let a=0,w=0;for(let k=-14;k<=14;k++){const j=cl(i+k,0,n),v=1+cos(k/15*PI);a+=q[j]*v;w+=v}return a/w});return t=>{const i=cl(t*30,0,n-1.001),a=i|0;return mix(s[a],s[a+1],i-a)}})();
export const cam=t=>{const sq=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r)*sin((t-q)*70):0,z=CZ(t),x=X(t)+(540-SX(t))/z+sq(E.open,.025,6)+sq(E.relit,.018,8),h=HS(t)+(SY(t)-1500)/z;return{x,h,z,y:h+242.4/z}};
export const WORDS=[['One changes nothing.',4.95,7.35,835],['Nothing to show for it.',22.1,24.5,330],['He did it anyway.',25.7,28.7,330],['It was there all along.',37.25,39.9,960],["Keep going. It's already working.",47.95,60,925]];

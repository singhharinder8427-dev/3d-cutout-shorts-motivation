// "Look Up Before It's Gone" in numbers. Metres, y up. A hill, a road through the snow, a tree, a bridge, a bench; and all the way back.
import {act,full,set,S0,hand,reach,track,ss,mix,cl,gait as step,U} from '../../kit/flat2d/people.js';import {gy} from '../../kit/flat2d/night.js';export {ss,mix,cl,U};
const sin=Math.sin,cos=Math.cos,T_=(...a)=>track(a),lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=50.6,CRF=17,NF=Math.floor(END*FPS),DUR=NF/FPS,story=f=>f/FPS,film=t=>t;
export const E={pull1:3.6,finger1:4.05,gone1:7.2,go1:8.2,pull2:10.75,finger2:11.05,gone2:13.15,go2:14.0,wait:16.4,hang:18.55,leave:19.3,go3:20.2,finger3:21.9,stutter:24.75,dies:25.5,glass:26.75,star:27.5,open:29.9,point:30.9,turn:32.0,alone:32.75,drop:30.75,run:34.3,bench:35.75,bridge:36.95,tree:38.3,there:39.8,tug:40.75,finger4:41.45,take:42.55,show:44.1,phone:45.0,give:45.65,raise:46.5,text:47.2};
export const HX=-1.05,hillY=x=>.52*Math.exp(-(((x-HX)/1.75)**2)),G=x=>gy(x)+hillY(x),TREE=1.45,BRIDGE=5.85,BENCH=8.45;
// ---- him: where he is
const XB=12.95;export const X=T_([-1,-1.85],[0,-.60],[2.5,2.45],[3.45,3.0],[8.15,3.0],[8.9,3.42],[10.0,5.45],[10.7,6.2],[13.95,6.2],[14.7,6.62],[15.9,8.85],[16.6,9.9],[16.601,9.9],[20.1,9.9],[21,10.3],[25.35,12.9],[25.7,XB],[34.2,XB],[34.9,11.95],[38.6,1.35],[39.45,.0],[39.9,-.16],[41.55,-.16],[42.05,-.02],[42.85,-.02],[43.2,-.42],[43.7,-1.50],[44.0,-1.86],[45.0,-1.86],[45.45,-1.66],[45.75,-1.65],[46.35,-1.62],[47.0,-1.38],[60,-1.38]);
const V=t=>(X(t+.03)-X(t-.03))/.06;
const facing=t=>t<31.8?1:t<33?cos(Math.PI*ss(31.95,32.35,t)):t<43?-1:-cos(Math.PI*ss(43.95,44.25,t));
export const scOf=x=>x<3.05?.62:x<6?mix(.62,.76,ss(3.1,4.9,x)):mix(.76,.88,ss(6.3,8.5,x));           // she grows on the way from one place to the next
// ---- his light
export const glow=T_([0,.42],[3.5,.36],[7.0,.5],[8,.34],[13.4,.42],[14.5,.27],[20,.2],[25,.13],[25.6,.10],[29.3,.12],[29.9,.55],[31,.9],[32.2,.8],[33.2,.42],[34.2,.55],[36,.85],[39.4,1.1],[41.2,1.1],[42.2,.72],[43,.85],[45.6,1.15],[46.4,1.4],[60,1.35]);
export const reachPx=T_([0,980],[3.5,860],[20,820],[23,660],[25.5,600],[29.5,520],[30.2,1500],[33.5,1150],[36,1050],[40,900],[44,950],[47,1700],[60,1900]);
export const hope=T_([0,0],[44.3,0],[46.5,.42],[48.5,.60],[60,.64]);
export const greyLow=T_([0,.34],[3.5,.5],[24,.5],[29.3,.5],[30,0],[39.4,0],[40.2,.34],[44.2,.34],[45.2,0],[60,0]),greyAll=T_([0,0],[19.8,0],[22,.62],[25.6,.72],[29.3,.55],[30,0],[60,0]);
export const dark=t=>t<25.45?0:t<29.35?ss(25.45,25.62,t):mix(1,.62,ss(29.3,29.7,t))*(1-ss(29.86,30.25,t));
// ---- the sky
export const W1={x:T_([-1,400],[0,470],[3,650],[4.6,850],[6.1,1220],[7.2,1690],[9,2400]),y:T_([0,505],[2.5,520],[4.6,690],[7.2,790])},W2={x:T_([29,60],[29.9,170],[34,640],[37,1050],[40,1700])},W3={x:T_([44,-720],[45.5,-420],[48.4,470],[50.6,600],[52,680])};
export const river=T_([0,0],[14.6,0],[16.5,1.2],[19.0,1.2],[20.6,0],[29.85,0],[30.2,1.0],[36,.95],[40.5,.45],[45,.12],[60,0]),starry=T_([0,.6],[20,.6],[23,.3],[29.88,.3],[30.1,1],[44,.9],[48,.35],[60,.3]);
const SH=[[9.7,60,120,520,390],[10.0,560,60,1010,320],[10.35,-120,380,330,640],[10.7,380,200,860,480],[11.0,700,420,1100,650],[11.3,100,250,540,500],[11.6,300,560,700,790],[11.75,620,80,1060,335],[12.05,-60,520,380,775],[12.3,420,330,800,550],[12.45,20,160,420,390],[12.62,330,130,760,380]];
for(let i=0;i<12;i++){const r=k=>{const v=sin(i*57.1+k*33.7)*7351.3;return v-Math.floor(v)},x=-150+r(1)*950,y=40+r(2)*560;SH.push([10.1+i*.19,x,y,x+440,y+256])}
for(let i=0;i<24;i++){const r=k=>{const v=sin(i*91.7+k*47.3)*9173.1;return v-Math.floor(v)},x=-100+r(1)*900,y=60+r(2)*480;SH.push([29.75+i*.42+r(3)*.2,x,y,x+430,y+250])}
export const SHS=SH.map(s=>+s[0].toFixed(2)).sort((a,b)=>a-b);
export const shooting=t=>SH.filter(s=>t>s[0]&&t<s[0]+.95).map(([a,x,y,p,q])=>{const u=(t-a)/.95,k=1-(1-u)**1.6;return[mix(x,p,k),mix(y,q,k),420*sin(Math.PI*Math.min(1,u*1.05+.05)),bump(0,.12,.62,1,u)]});
const wd=P=>{P.wide=Math.max(.42,P.wide);return P};
// ---- somebody, anywhere. sc = size, ly = how far up the picture (further away)
const slope=(P)=>{P.wide=Math.max(.42,P.wide);const d=q=>{q.y+=(G(q.x)-G(P.X))};d(P.N);d(P.F);return P};
const per=(p,x,y,d,t,sc,o={})=>({...wd(full(p,x,G(x)+y,d,t)),sc,col:'shade',glow:1,heart:0,s:0,set:0,blink:0,gasp:0,grit:0,grin:0,hat:'',al:1,...o}),blk=(t,q)=>1-ss(0,.08,Math.abs(((t+q*1.7)%3.4)-1.7));
export const at=(P,h)=>{const k=P.sc||1;return[P.X+((P.x-P.X)+P.dir*P.wide*(h[0]-P.raw[0]))*k,P.Y+h[1]*k]},handOf=(P,w)=>at(P,hand(P.raw,w)),neckOf=P=>{const k=P.sc||1,L=P.lean,w=P.dir*Math.min(1,P.wide??1);return[P.X+((P.x-P.X)+w*sin(L)*126*U)*k,P.Y+((P.y-P.Y)+cos(L)*126*U)*k]};
const toW=(p,w,q,x,d,sc,ly=0)=>reach(p,w,(q[0]-x)*d/sc,(q[1]-ly-G(x))/sc),blend=(p,q,ks,k)=>{for(const i of ks)p[i]=mix(p[i],q[i],k);return p},ARM={n:[4,5],f:[6,7]};
const go=(p,w,x,y,k)=>k<=0?p:blend(p,reach([...p],w,x,y),ARM[w],k);
const stride=(x,v,sc,{run=.62,duty=.62,arms=.8}={})=>{const k=ss(.08,.6,Math.abs(v)),w=step(x*Math.sign(v||1)/sc,run,duty,.3,arms),s=set(S0,{hy:.742,ns:5,ne:14,fs:4,fe:12});const p=lerp(s,w,k);p[2]=1+4*k;p[3]=0;return[p,k]};
// the raised finger: the arm goes out to the side and the forearm stands straight up
const FING=[-60,-117],finger=(p,k,t)=>{p[4]=mix(p[4],FING[0]+1.5*sin(t*5),k);p[5]=mix(p[5],FING[1]+3*sin(t*5),k);return p};
export const fing=t=>Math.max(bump(4.0,4.32,6.35,6.7,t),bump(11.0,11.3,12.75,13.05,t),bump(21.85,22.2,24.55,24.95,t));
export const fing4=t=>bump(41.4,41.72,44.35,44.65,t);
// ---- his screen
export const on=t=>t<24.75?1:t>E.dies?0:cl(1-bump(24.75,24.78,24.86,24.9,t)*.8-bump(25.02,25.05,25.16,25.2,t)*.95-bump(25.3,25.32,25.36,25.4,t)*.7);
const lookUp=t=>Math.max(bump(6.85,7.15,7.65,8.05,t),bump(12.95,13.25,13.65,14.0,t));
export const holds=t=>t<E.drop;                                                    // the dead phone leaves his hand when he turns to her
export const phoneFall=t=>{const u=cl((t-E.drop)/.42),x=mix(XB+.37,XB+.57,u);return{x,y:mix(G(XB)+1.10,G(x)+.05,u*u),r:mix(-.16,1.45,u),f:mix(1,.42,u)}};
// ---- him: what he does
const Z={
 walk:t=>{const v=V(t),[p,k]=stride(X(t),v,1);const l=lookUp(t);const w=bump(3.5,3.8,6.6,7.0,t)*(.5+.5*sin((t-3.6)*7.5))+.6*bump(10.8,11,12.7,13,t)*(.5+.5*sin((t-10.8)*8));p[0]-=.035*w;p[1]-=.006*w;p[2]+=1-3*l-6.5*w;p[3]=mix(13+1.5*sin(t*1.3)+4*w,-24,l);const y=1.20+.008*sin(t*7)-.16*l;return go(p,'f',.40-.03*l,y,1)},
 up:t=>{const u=ss(29.35,30.15,t),p=set(S0,{hy:.742+.004*sin(t*2.4),lean:mix(8,-5,u),head:mix(17,-26,u)-3*sin(t*1.3)*u,nx:.12,fx:-.12,ns:8,ne:18});go(p,'f',mix(.40,.30,u),mix(1.18,.98,u),1);p[7]=mix(p[7],12,ss(30.75,31.0,t));p[6]=mix(p[6],8,ss(30.75,31.0,t));go(p,'f',.44,1.74,ss(31.05,31.4,t));return go(p,'n',.30,.88,ss(31.5,31.9,t))},
 // look! he points at the sky, his other hand is for her; there is nobody
 alone:t=>{const a=ss(32.7,33.4,t),d=ss(33.45,33.9,t),p=set(S0,{hy:mix(.742,.725,a),lean:mix(3,8,a),head:mix(6,17,a)-10*d,nx:.13,fx:-.12});go(p,'n',mix(.47,.20,a),mix(1.02,.70,a),1);return go(p,'f',mix(-.42,-.12,a),mix(1.62,.66,a),1)},
 run:t=>{const v=V(t),x=X(t),w=step(-x,.95,.43,.3,.72),k=ss(.5,2.2,Math.abs(v)),s=set(S0,{hy:.735,lean:10,head:-4,nx:.14,fx:-.14}),p=lerp(s,w,k);p[2]=mix(9,14,k);p[3]=-9-6*bump(35.3,35.6,36.1,36.4,t)-7*bump(36.6,36.9,37.4,37.7,t);return p},
 there:t=>{const b=.5+.5*sin(t*9),e=1-ss(40,41.5,t),v=V(t),[w,k]=stride(X(t),v,1),s=set(S0,{hy:.735+.008*b*e,lean:6+3*b*e,head:-4,nx:.14,fx:-.13,ns:6,ne:18});const p=lerp(s,w,k),h=ss(41.75,42.2,t);p[3]=mix(-4,12,h);const r=bump(40.2,40.6,41.75,42.1,t),j=.035*sin((t-40.7)*13)*bump(40.7,40.8,41.35,41.5,t),q=sleeve(t);blend(p,toW([...p],'f',[q[0]+.02+j,q[1]],X(t),-1,1),ARM.f,r);
  go(p,'n',-.20,.80,bump(42.3,42.6,42.72,43.0,t));go(p,'n',.24,1.02,bump(42.85,43.15,43.5,43.85,t));go(p,'f',.27,1.06,bump(42.85,43.15,44.1,44.3,t));return p},
 show:t=>{const v=V(t),[p,k]=stride(X(t),v,1);p[2]=2*k+2;p[3]=mix(-4,-25,ss(46.2,46.9,t))+2*sin(t*1.1);const q=giveAt(t);blend(p,toW([...p],'f',q,X(t),1,1),ARM.f,1-ss(45.75,46.1,t));const sh=[-.75-.02,G(-.75)+1.10*.94];blend(p,toW([...p],'f',sh,X(t),1,1),ARM.f,ss(46.75,47.15,t));return p}};
export const giveAt=t=>{const u=ss(44.0,44.4,t),g=ss(45.15,45.5,t);return[mix(mix(-1.56,-1.33,u),-1.24,g),G(-1.3)+mix(mix(1.06,1.70,u),1.38,g)+.012*sin(t*6)*(1-g)]};
const CL=[[0,Z.walk],[29.3,Z.up,.01],[31.95,Z.alone,.3],[34.05,Z.run,.35],[39.55,Z.there,.4],[43.75,Z.show,.3]];
export function pose(t){const x=X(t),p=act(CL,t);finger(p,fing(t),t);const b=(...a)=>bump(...a,t),B=slope(full(p,x,G(x),facing(t),t));B.glow=glow(t)*(t>25.6&&t<29.8?.85+.15*sin(t*7):1);B.col='hero';B.heart=1;B.sc=1;
 B.gasp=Math.max(b(6.95,7.15,7.5,7.8)*.45,b(29.7,30.0,30.7,30.95)*.8,b(35,35.3,36,36.4)*.35,b(45.9,46.2,46.5,46.8)*.5);B.grin=Math.max(b(1.2,1.4,2.4,2.8)*.5,b(17,17.2,18.6,19)*.8,b(30.85,31.05,32.4,32.75),b(39.6,39.9,41.55,41.9)*.9,ss(46.6,46.95,t));
 B.s=Math.max(b(7.5,7.65,7.9,8.1)*.4,b(24.85,25.1,29.72,29.9)*.6,b(32.6,33.1,34.0,34.7)*.95,b(34.0,34.4,39.0,39.6)*.62,b(41.8,42.15,42.7,43.1)*.75);
 B.blink=Math.max(...[2.2,5.4,9.1,12.2,15.1,18.2,23.3,33.05,33.25,37.4,40.3,43.2,46.0,49.1].map(q=>1-ss(0,.07,Math.abs(t-q))));return B}
// ---- the girl
export const HX2=-.75;const GX=T_([-1,-3.0],[0,-1.70],[2.5,1.36],[3.45,2.06],[7.7,2.06],[8.35,2.10],[8.9,2.42],[10.0,4.40],[10.7,5.12],[14.05,5.12],[14.8,5.55],[15.9,7.75],[16.6,8.85],[17.45,8.85],[18.0,9.27],[19.35,9.27]);
// she goes: back, and away from the road. k = how small the distance makes her
export const leave=t=>{const u=cl((t-19.35)/5.2);return{x:9.27-1.25*ss(.06,1.05,u),k:mix(1,.36,1-(1-u)**2.1),d:(t-19.35)*1.0}};
export const project=(x,k,c)=>[540+(x-c.x)*c.z*k,1500-G(x)*c.z*k-(1-k)*205];
export const sleeve=t=>{const P=grown(t,1);return at(P,[-.075+P.raw[0],.985])};
const grown=(t,only)=>{const x=HX2,sc=.94,f=fing4(t),j=bump(40.75,40.85,41.3,41.45,t)*sin((t-40.7)*13),see=ss(44.2,44.5,t),tk=ss(45.2,45.5,t),up=ss(45.95,46.45,t),p=set(S0,{hx:.012*j,hy:.742+.003*sin(t*2.2),lean:3-1.5*j-3*up,head:mix(mix(15,-6,see),-26,up)+2*sin(t*1.2)*up,nx:.12,fx:-.12});
 p[4]=5-4*j;p[5]=14+6*j;if(only)return per(p,x,0,-1,t,sc);finger(p,f,t);const dn=ss(44.7,44.95,t);go(p,'f',.40,1.20,1-dn);const q=giveAt(t);if(t>44.9){const a=ss(44.95,45.45,t),w=[q[0]+.03,q[1]+.02];go(p,'f',.25,.95,bump(44.9,45.1,45.2,45.5,t)*.4);p[2]=mix(p[2],10,a*(1-up));blend(p,toW([...p],'f',w,x,-1,sc),ARM.f,a);go(p,'f',.36,1.72,up)}
 const o={girl:'pony',sway:6+5*sin(t*1.5)-8*up+10*Math.abs(j),blink:Math.max(blk(t,.7)*(t>44&&t<46?0:1),bump(44.45,44.5,44.52,44.58,t)),gasp:Math.max(bump(44.35,44.6,45.1,45.5,t)*.7,bump(46.2,46.4,46.7,46.95,t)*.8),grin:ss(46.75,47.05,t)+bump(45.45,45.6,46.0,46.25,t)*.6};return per(p,x,0,-1,t,sc,o)};
export const herOn=t=>1-ss(45.35,45.5,t),herPhone=t=>{if(t<44.75)return null;const u=cl((t-44.75)/.44),x=mix(-1.17,-1.05,u);return{x,y:mix(G(HX2)+1.24*.94,G(x)-.10,u*u),r:mix(-.16,1.5,u),f:mix(1,.42,u)}};
export function girl(t){if(t>25.6&&t<36.5)return null;if(t>=36.5)return grown(t);
 if(t>19.35){const L=leave(t),d=cos(Math.PI*ss(19.35,19.7,t)),sc=.88,w=step(L.d/sc,.56,.62,.3,.6),p=lerp(set(S0,{hy:.735,lean:6,head:16}),w,ss(19.5,19.9,t));p[2]=7;p[3]=19-14*bump(21.0,21.3,21.9,22.3,t);const P=per(p,L.x,0,d,t,sc,{girl:'pony',sway:3+4*sin(t*4),s:.9,blink:blk(t,.3)});P.far=L.k;return P}
 const x=GX(t),v=(GX(t+.03)-GX(t-.03))/.06,sc=scOf(x),[p,k]=stride(x,v,sc,{run:.6}),o={girl:'pony',blink:blk(t,.4)},T=t*2*Math.PI;let ly=0;
 // 1: she skips beside him, her whale swims above her head, the other hand has his scarf
 const a=1-ss(3.0,3.5,t);if(a>0){const h=Math.max(0,sin((t+.12)*5.2))**1.2*bump(-1,-.9,2.6,3.0,t);ly=.13*h*sc/.62;p[3]=mix(p[3],-28,a);p[2]=mix(p[2],-3,a);go(p,'n',.46,1.10-.10*h,a);go(p,'f',.42+.03*sin(t*4),1.80+.05*sin(t*5.2),a);o.gasp=a*(.45+.45*Math.max(0,sin(t*5.2)))}
 // 2: with both hands and all her weight
 const b=bump(3.3,3.75,7.2,7.6,t);if(b>0){const w=sin((t-3.6)*7.5),l=set(S0,{hx:-.10-.03*w,hy:.66-.012*w,lean:-19-4*w,head:-12+4*w-10*bump(5.0,5.3,6.0,6.3,t),nx:.20,fx:-.26});reach(l,'n',.42-.03*w,1.06);reach(l,'f',.46-.03*w,1.14);blend(p,l,[...p.keys()],b);o.gasp=Math.max(o.gasp||0,b*(.55+.4*Math.max(0,sin(t*9))))}
 const d1=bump(7.25,7.6,8.6,9.4,t),d2=bump(13.2,13.55,14.7,15.6,t);p[3]+=18*d1+18*d2;p[2]+=5*(d1+d2);o.s=Math.max(d1,d2,ss(18.9,19.3,t))*.9;
 // 3: one hand pulls, the other points
 const c=bump(10.55,10.95,13.1,13.45,t);if(c>0){const w=sin((t-10.8)*8)*bump(10.9,11,12.6,12.9,t);p[3]=mix(p[3],-14+3*w,c);p[2]=mix(p[2],-3-2*w,c);go(p,'n',.52-.035*w,1.18,c);go(p,'f',.44+.02*sin(t*6),1.82,c);o.grin=c*.7;o.gasp=bump(10.9,11.1,11.5,11.7,t)*.6}
 // 4: she waits. Half a hand goes up and sinks again. Then she hangs her whale on his scarf
 if(t>15.8){const w=ss(16.2,16.7,t),z=ss(17.4,17.8,t);p[3]=mix(p[3],mix(-9,12,z),w);p[2]=mix(p[2],mix(1,8,z),w);o.s=Math.max(o.s,.15*w+.5*z);go(p,'n',.36,.98,bump(16.75,17.0,17.05,17.35,t)*.8);const kk=bump(17.8,18.2,18.8,19.15,t);go(p,'n',.0,.74,bump(17.35,17.6,17.7,17.95,t));
  if(kk>0){const e=tailEnd(t);blend(p,toW([...p],'n',[e[0]-.05,e[1]-.01],x,1,sc),ARM.n,kk);blend(p,toW([...p],'f',[e[0]+.0,e[1]+.07],x,1,sc),ARM.f,kk)}}
 o.sway=cl(8+16*Math.abs(v)/1.3,0,30)+5*sin(t*9)*k+18*(ly>0?ly/.13:0)*.6-6*b*sin((t-3.6)*7.5);return per(p,x,ly,1,t,sc,o)}
// ---- his scarf, and hers: a pulled rope each. hold = [x, y, how firmly]
export const holdP=t=>{const k=Math.max(1-ss(7.15,7.4,t),bump(10.7,11.0,13.1,13.35,t));if(k<=0||t>13.4)return null;return[...handOf(girl(t),'n'),k]};
function sim(body,l0,n,hold,wind){const out=[],toy=[],sub=8;let p,o,q,qo,ox;for(let i=-30;i<=END*30+1;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/30,t=Math.max(0,T),h=1/30/sub,P=body(t);if(!P){p=null;if(j===sub-1&&i>=0){out.push(null);toy.push(null)}continue}
  const s=P.sc,k=neckOf(P),d=P.dir*Math.min(1,P.wide),T0=-d*.075*s,_=(ox=ox===undefined||!p?T0:ox+cl(T0-ox,-.0025,.0025)),a=[k[0]+ox,k[1]+.01*s],l=l0*s;if(!p){p=[...Array(n)].map((_,c)=>[a[0]-d*.02*c,a[1]-c*l]);o=p.map(z=>[...z]);q=[p[n-1][0],p[n-1][1]-.12];qo=[...q]}
  const w=wind(t);for(let c=1;c<n;c++){const dx=p[c][0]-o[c][0],dy=p[c][1]-o[c][1];o[c]=[...p[c]];p[c][0]+=dx*.955+(-2.2*w+.8*w*sin(T*9-c))*h*h*3;p[c][1]+=dy*.955+(-8+6.2*Math.min(1,w)+Math.min(1.2,w)*16*sin(T*15-c*1.15))*h*h}
  const g=[q[0]-qo[0],q[1]-qo[1]];qo=[...q];q[0]+=g[0]*.985;q[1]+=g[1]*.985-9*h*h;
  p[0]=a;const H=hold&&hold(t);let L=l;if(H){const D=Math.hypot(H[0]-a[0],H[1]-a[1])/(n-1)*1.02;L=mix(l,Math.max(l,D),H[2])}
  for(let it=0;it<16;it++){if(H){p[n-1][0]=mix(p[n-1][0],H[0],H[2]);p[n-1][1]=mix(p[n-1][1],H[1],H[2])}for(let c=1;c<n;c++){const dx=p[c][0]-p[c-1][0],dy=p[c][1]-p[c-1][1],D=Math.hypot(dx,dy)||1e-6,e=(D-L)/D;if(c===1){p[c][0]-=dx*e;p[c][1]-=dy*e}else{p[c][0]-=dx*e/2;p[c][1]-=dy*e/2;p[c-1][0]+=dx*e/2;p[c-1][1]+=dy*e/2}}}
  if(!H&&Math.abs(P.dir)===1)for(let c=1;c<n;c++){const m=k[0]+ox*1.13;if((p[c][0]-m)*P.dir>0){const e=cl((m-p[c][0])*.05,-.0035,.0035);p[c][0]+=e;o[c][0]+=e}}
  const dx=q[0]-p[n-1][0],dy=q[1]-p[n-1][1],D=Math.hypot(dx,dy)||1e-6;q[0]=p[n-1][0]+dx*.13/D;q[1]=p[n-1][1]+dy*.13/D;
  if(j===sub-1&&i>=0){out.push(p.map(z=>[...z]));toy.push([...q])}}return{out,toy}}
let R1,R2;const windH=t=>cl(Math.abs(V(t))*.17-.12,0,1)*(t>34?2.1:1)+.05,windG=t=>.10+(t<16.6?.25*cl(Math.abs((GX(t+.03)-GX(t-.03))/.06)):0);
const S1=()=>R1||(R1=sim(pose,.085,6,holdP,windH)),S2=()=>R2||(R2=sim(t=>t>19.35&&t<36?girl(t):girl(t),.085,5,null,windG));
const get=(A,t)=>A[Math.min(A.length-1,Math.max(0,Math.round(t*30)))];
export const tail=t=>get(S1().out,t),tailG=t=>get(S2().out,t),tailEnd=t=>{const a=tail(t);return a[a.length-1]};
// ---- the little whale: where its string is held, and where it hangs
export function toy(t){const up=(h,k=1)=>({a:h,b:[h[0]+.01,h[1]+.15*k],onhand:1});
 if(t<17.9){const P=girl(t),s=P.sc,h=handOf(P,'f'),hip=at(P,[-.10+P.raw[0],P.raw[1]+.0]),w=.10*sin(t*4.6)*(t<3.4||t>8.2&&t<10.6||t>14.1&&t<16.5?1:.25),hg=[hip,[hip[0]-.02+.13*w,hip[1]-.15]];if(t<2.95){const z=up(h);return{...z,r:-.10+.10*sin(t*5.2)}}
  const k=ss(2.95,3.5,t),z=up(h),n=handOf(P,'n'),m=ss(17.55,17.75,t);const A=[mix(z.a[0],hg[0][0],k),mix(z.a[1],hg[0][1],k)],B=[mix(z.b[0],hg[1][0],k),mix(z.b[1],hg[1][1],k)];return{a:[mix(A[0],n[0],m),mix(A[1],n[1],m)],b:[mix(B[0],n[0],m),mix(B[1],n[1]-.13,m)],r:mix(-.1,w*.8,k)}}
 const e=t<43.2?tailEnd(t):null,q=e&&get(S1().toy,t);if(t<18.75){const n=handOf(girl(t),'n'),k=ss(18.4,18.7,t);return{a:[mix(n[0],e[0],k),mix(n[1],e[1],k)],b:[mix(n[0],q[0],k),mix(n[1]-.13,q[1],k)],r:0}}
 const ang=(a,b)=>cl((b[0]-a[0])*2.2,-.5,.5);if(t<42.6)return{a:e,b:q,r:ang(e,q)*.6,flip:t>32.1};
 const P=pose(t),n=handOf(P,'n'),f=handOf(P,'f');if(t<43.4){const k=ss(42.6,42.78,t),z=k<1?e:n,y=k<1?q:n,a=[mix(z[0],n[0],k),mix(z[1],n[1],k)],m=ss(43.15,43.4,t),c=[mix(a[0],f[0],m),mix(a[1],f[1],m)];return{a:c,b:[mix(mix(y[0],n[0]+.03,k),c[0]+.03,m),mix(mix(y[1],n[1]-.13,k),c[1]-.13,m)],r:0,flip:1}}
 const G2=girl(t),h=handOf(G2,'f'),k=ss(45.5,45.7,t),a=[mix(f[0],h[0],k),mix(f[1],h[1],k)],u=ss(45.95,46.4,t),sw=.05*sin((t-44)*5)*Math.exp(-Math.max(0,t-44.1)*.9);return{a,b:[a[0]+(sw+.10*ss(44.0,44.4,t))*(1-u)+.02*u,a[1]+mix(-.14,.15,u)],r:mix(sw*3,-.08+.06*sin(t*2),u),flip:t<44.1,onhand:u>.6}}
// ---- the others, each behind a screen
const cr=(t,x,v,sc,hat,q,ly)=>{const[p]=stride(x,v,sc,{run:.6});p[2]=5;p[3]=13+2*sin(t+q);go(p,'f',.40,1.20+.008*sin(t*6+q),1);const P=per(p,x,ly,1,t,sc,{hat,blink:blk(t,q),scr:1,scroll:t*.5+q});return P};
export function crowd(t){const L=[];if(t<5){L.push(cr(t,-2.68+.62*t,.62,.98,'cap',.2,.02),cr(t,.30+1.36*t,1.36,.97,'beanie',.7,.03),cr(t,.98+1.36*t,1.36,1,'bun',1.4,.03))}
 if(t>19.5&&t<25.7){const u=t-20.5;L.push(cr(t,11.15+.60*u,.60,.90,'cap',.3,.08),cr(t,11.68+.60*u,.60,.88,'',1.1,.10))}return L}
// two far down the road: they stop, let their screens sink and look up too
export function late(t){if(t<43.6)return[];return[0,1].map(i=>{const F=u=>1.85+.36*i-1.52*ss(43.6-.3,46.3+.25*i,u),x=F(t),v=(F(t+.03)-F(t-.03))/.06,sc=.50,[p]=stride(x,v,sc,{run:.6}),u=ss(46.9+.35*i,47.5+.35*i,t);p[3]=mix(13,-26,u);p[2]=mix(4,-4,u);go(p,'f',.40,1.20,1-u);const P=per(p,x,0,-1,t,sc,{hat:i?'':'cap',blink:blk(t,i+3),scr:1,on:1-ss(.35,.7,u),scroll:t*.5+i,gasp:u*.5});P.Yfix=1418+8*i;P.al=1;return P})}
// ---- footprints: his and hers, side by side, from the hill to the bench; then only his
export const prints=t=>{const L=[],m=t<34.2?X(t):XB,h=t<19.35?GX(t):9.27;for(let i=-3;i*.62<m-.12;i++)L.push([i*.62,.10+.045*(i%2?1:0),1,.55]);let x=-1.9,i=0;while(x<h-.05){const s=scOf(x);L.push([x,.235+.03*(i%2),s*.9,.62]);x+=.60*s;i++}return L};
export const trail=t=>{const L=[];for(let u=19.55;u<Math.min(t,24.6);u+=.42){const q=leave(u);L.push([q.x,q.k])}return L};
// ---- the dead glass in his hands
export const glass=t=>({a:bump(E.glass,27.3,28.75,29.05,t),star:cl((t-E.star)/.85),look:ss(27.75,28.2,t),s:.75-.4*ss(27.9,28.3,t)});
export const FLY=[],HELD=[],SOLID=[],ground=x=>G(x),QUIET=[[25.85,26.65]],FASTARM=[[29.2,29.5]];
// ---- camera: he stands on the same line; the lens opens when the sky does
const CZ=T_([0,250],[2.4,254],[3.9,330],[7.6,330],[9.2,288],[10.8,315],[13.8,315],[15.2,288],[16.8,316],[19.2,318],[21.5,300],[25.4,302],[29.3,300],[30.3,222],[32,222],[33.4,262],[34.6,286],[38.4,288],[40.2,330],[43,330],[45.6,325],[47.6,266],[52,258]),CO=T_([0,-.35],[3.4,-.33],[8,-.33],[11,-.36],[14,-.36],[16.8,-.50],[19.3,-.50],[21.2,-.34],[25.4,-.33],[29.3,-.33],[30.3,-.42],[32.6,-.55],[34.4,-.42],[36,-.28],[60,-.28]),CA=T_([39,-.40],[40,-.52],[42.6,-.60],[44.1,-1.14],[60,-1.16]);
export const cam=t=>{const z=CZ(t),k=ss(38.6,40.0,t);return{x:mix(X(t)+CO(t),CA(t),k),y:348/z,z}};
export const WORDS=[['One moment.',4.25,6.5,330],['She stopped asking.',22.15,24.75,330],['He finally looked up.',30.45,32.9,330],['One moment.',41.65,43.75,330],["They won't ask forever.",47.2,60,225]];

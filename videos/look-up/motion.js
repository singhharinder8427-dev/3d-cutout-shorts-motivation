// "Look Up Before It's Gone", second story, in numbers. Metres, y up. A bench with a birthday cake, a hill with a sled, a long road, a bus stop. Real life only.
import {act,full,set,S0,hand,reach,track,ss,mix,cl,gait as step,U} from '../../kit/flat2d/people.js';import {gy} from '../../kit/flat2d/night.js';export {ss,mix,cl,U};
const sin=Math.sin,cos=Math.cos,T_=(...a)=>track(a),lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=50.8,CRF=17,NF=Math.floor(END*FPS),DUR=NF/FPS,story=f=>f/FPS,film=t=>t;
export const T0=0,E={pull1:1.65,finger1:2.6,blow:5.05,see1:5.75,tuck:7.95,go1:8.6,slide:12.0,finger2:12.15,land:13.35,see2:14.05,go2:14.95,wait:17.4,leave:18.95,go3:19.65,finger3:20.95,stutter:23.55,dies:24.3,glass:25.45,open:28.55,drop:28.9,turn:29.15,alone:29.75,find:30.65,unfold:31.35,run:33.75,hill:36.0,bench:37.25,there:38.8,busstop:39.7,tug:39.55,finger4:40.45,take:41.95,show:43.15,phone:43.9,both:44.55,hug:46.5,text:47.1};
export const HX=4.0,hillY=x=>.85*Math.exp(-(((x-HX)/.95)**2)),G=x=>gy(x)+hillY(x),BENCH=.55,CAKE=.33,STOP=-.85,XB=12.7,HX2=-2.0;
// ---- him: where he is
export const X=T_([-1,.60],[0,1.52],[1.2,2.18],[1.75,2.25],[8.5,2.25],[9.2,2.72],[11.2,6.05],[11.8,6.6],[14.85,6.6],[15.6,7.15],[16.9,9.0],[17.4,9.4],[19.55,9.4],[20.4,9.85],[24.1,12.62],[24.45,XB],[33.65,XB],[34.5,11.9],[38.0,.35],[38.75,-1.1],[39.0,-1.2],[40.75,-1.2],[41.2,-1.06],[41.8,-1.06],[42.1,-1.4],[42.65,-2.6],[42.95,-3.04],[46.25,-3.04],[46.8,-2.63],[60,-2.63]);
const V=t=>(X(t+.03)-X(t-.03))/.06,PI=Math.PI;
const facing=t=>t<8?cos(PI*bump(5.6,5.9,6.75,7.05,t)):t<20?cos(PI*bump(13.9,14.2,14.62,14.9,t)):t<29?1:t<31?cos(PI*ss(29.15,29.5,t)):t<42?-1:-cos(PI*ss(42.8,43.1,t));
// ---- light
export const glow=T_([0,.42],[2,.36],[5.6,.36],[6.1,.5],[7.2,.34],[14.2,.42],[15.2,.26],[19,.2],[24,.13],[24.4,.10],[28.3,.12],[28.9,.32],[30.2,.24],[31.2,.30],[32.4,.85],[34,.95],[38.8,1.1],[40.4,1.1],[41.3,.72],[42.4,.9],[44.6,1.15],[46.8,1.5],[60,1.45]);
export const reachPx=T_([0,1050],[19,980],[22,720],[24.4,600],[28.3,600],[30,700],[32.5,1250],[36,1100],[39.5,900],[43,950],[46.5,1700],[60,1900]);
export const hope=T_([0,0],[43.9,0],[45.8,.28],[47.5,.96],[48.4,1],[60,1]);
export const greyLow=T_([0,.40],[19,.5],[23,.5],[28,.5],[30,.3],[32,0],[39,0],[39.8,.34],[43.4,.34],[44.4,0],[60,0]),greyAll=T_([0,0],[19,0],[21.2,.62],[24.4,.72],[28.2,.6],[31.5,.25],[32.4,0],[60,0]);
export const dark=t=>t<24.25?0:ss(24.25,24.42,t)*(1-ss(27.75,28.7,t));
export const starry=T_([0,.55],[19,.5],[22,.3],[28,.3],[33.5,.8],[44,.7],[48,.3],[60,.25]);
const wd=P=>{P.wide=Math.max(.55,P.wide);return P};
// ---- somebody, anywhere. sc = size, ly = how far up the picture (further away)
const slope=(P)=>{P.wide=Math.max(.55,P.wide);const d=q=>{q.y+=(G(q.x)-G(P.X))};d(P.N);d(P.F);return P};
const per=(p,x,y,d,t,sc,o={})=>({...wd(full(p,x,G(x)+y,d,t)),sc,col:'shade',glow:1,heart:0,s:0,set:0,blink:0,gasp:0,grit:0,grin:0,hat:'',al:1,...o}),blk=(t,q)=>1-ss(0,.08,Math.abs(((t+q*1.7)%3.4)-1.7));
export const at=(P,h)=>{const k=P.sc||1;return[P.X+((P.x-P.X)+P.dir*P.wide*(h[0]-P.raw[0]))*k,P.Y+h[1]*k]},handOf=(P,w)=>at(P,hand(P.raw,w)),neckOf=P=>{const k=P.sc||1,L=P.lean,w=P.dir*Math.min(1,P.wide??1);return[P.X+((P.x-P.X)+w*sin(L)*126*U)*k,P.Y+((P.y-P.Y)+cos(L)*126*U)*k]};
const toW=(p,w,q,x,d,sc,ly=0)=>reach(p,w,(q[0]-x)*d/sc,(q[1]-ly-G(x))/sc),blend=(p,q,ks,k)=>{for(const i of ks)p[i]=mix(p[i],q[i],k);return p},ARM={n:[4,5],f:[6,7]};
const go=(p,w,x,y,k)=>k<=0?p:blend(p,reach([...p],w,x,y),ARM[w],k);
const stride=(x,v,sc,{run=.62,duty=.62,arms=.8}={})=>{const k=ss(.08,.6,Math.abs(v)),w=step(x*Math.sign(v||1)/sc,run,duty,.3,arms),s=set(S0,{hy:.742,ns:5,ne:14,fs:4,fe:12});const p=lerp(s,w,k);p[2]=1+4*k;p[3]=0;return[p,k]};
// the raised finger: the arm goes out to the side and the forearm stands straight up
const FING=[-60,-117],finger=(p,k,t)=>{p[4]=mix(p[4],FING[0]+1.5*sin(t*5),k);p[5]=mix(p[5],FING[1]+3*sin(t*5),k);return p};
export const fing=t=>Math.max(bump(2.55,2.87,5.2,5.5,t),bump(12.1,12.4,13.5,13.8,t),bump(20.9,21.25,23.3,23.65,t)),fing4=t=>bump(40.4,40.72,43.4,43.7,t);
// ---- his screen
export const on=t=>t<E.stutter?1:t>E.dies?0:cl(1-bump(23.55,23.58,23.66,23.7,t)*.8-bump(23.82,23.85,23.96,24.0,t)*.95-bump(24.1,24.12,24.16,24.2,t)*.7);
const back=t=>Math.max(bump(5.55,5.85,6.75,7.05,t),bump(13.85,14.15,14.62,14.9,t));
export const holds=t=>t<E.drop,phoneFall=t=>{const u=cl((t-E.drop)/.42),x=mix(XB+.34,XB+.55,u);return{x,y:mix(G(XB)+1.10,G(x)+.05,u*u),r:mix(-.16,1.45,u),f:mix(1,.42,u)}};
export const PULL=t=>bump(1.6,1.9,4.35,4.7,t)*(.5+.5*sin((t-1.65)*7.5));
// ---- him: what he does
const TUG=[-1.60,1.02],pullAt=t=>[TUG[0]+.05*sin((t-39.5)*12)*bump(39.5,39.6,40.2,40.35,t),G(-1.6)+TUG[1]];
const Z={
 walk:t=>{const v=V(t),[p,k]=stride(X(t),v,1),l=back(t),w=PULL(t);p[0]-=.055*w;p[1]-=.012*w;p[2]+=1-11*w;p[3]=mix(13+1.5*sin(t*1.3)+4*w,5,l);return go(p,'f',.40-.04*l,1.20+.008*sin(t*7)-.20*l,1)},
 up:t=>{const u=ss(28.0,28.7,t),p=set(S0,{hy:.742+.004*sin(t*2.4),lean:mix(8,1,u),head:mix(17,-7,u),nx:.12,fx:-.12,ns:6,ne:16});go(p,'f',mix(.40,.30,u),mix(1.18,.98,u),1-ss(28.9,29.15,t));return p},
 // where is she? nobody. Then he sees the paper in his scarf
 alone:t=>{const a=ss(29.7,30.2,t),d=ss(30.3,30.6,t),e=ss(30.85,31.2,t),p=set(S0,{hy:mix(.742,.73,a),lean:mix(4,8,a),head:mix(2,17,a)+5*d-5*e+1.5*sin(t*2)*e,nx:.13,fx:-.12});go(p,'n',.44,.98,bump(29.35,29.6,29.75,30.2,t));go(p,'n',-.01,.86,bump(30.3,30.6,30.7,31.0,t));go(p,'n',.24,1.06,e);return go(p,'f',.34,1.08,e)},
 run:t=>{const v=V(t),x=X(t),w=step(-x,.95,.43,.3,.72),k=ss(.5,2.2,Math.abs(v)),s=set(S0,{hy:.735,lean:8,head:-2,nx:.14,fx:-.14,ns:8,ne:20}),p=lerp(s,w,k);p[2]=mix(8,14,k);p[3]=-6;return go(p,'f',.38,1.06+.025*sin(t*19)*k,1)},
 there:t=>{const b=.5+.5*sin(t*9),e=1-ss(39,40.5,t),v=V(t),[w,k]=stride(X(t),v,1),s=set(S0,{hy:.735+.008*b*e,lean:6+3*b*e,head:-4,nx:.14,fx:-.13,ns:6,ne:18}),p=lerp(s,w,k);p[3]=mix(-4,12,bump(40.75,41.15,41.7,42.0,t));const r=bump(39.0,39.35,40.65,40.95,t);blend(p,toW([...p],'n',pullAt(t),X(t),-1,1),ARM.n,r);const lo=bump(38.95,39.3,41.6,42.0,t);return go(p,'f',mix(.27,.08,lo),mix(1.02,.64,lo),1)},
 show:t=>{const v=V(t),[p]=stride(X(t),v,1),h=ss(46.35,46.85,t),x=X(t);p[2]=3+2*h;p[3]=mix(-2,7,ss(44.6,45,t))+1*h;const a=artAt(t),q=[a[0]-.155,a[1]-.10];blend(p,toW([...p],'f',q,x,1,1),ARM.f,1-ss(46.3,46.6,t));blend(p,toW([...p],'f',[-2.14,G(HX2)+1.12],x,1,1),ARM.f,h);return blend(p,toW([...p],'n',[-2.16,G(HX2)+.98],x,1,1),ARM.n,h)}};
// the middle of the open drawing in front of her
export const artAt=t=>{const u=ss(42.95,43.3,t),b=ss(44.2,44.6,t);return[mix(mix(-2.66,-2.55,u),-2.50,b),G(-2.4)+mix(mix(1.12,1.50,u),1.18,b)+.008*sin(t*5)*u]};
const CL=[[0,Z.walk],[27.6,Z.up,.01],[29.15,Z.alone,.3],[33.5,Z.run,.3],[38.7,Z.there,.35],[42.75,Z.show,.3]];
export function pose(t){const x=X(t),p=act(CL,t);finger(p,fing(t),t);const b=(...a)=>bump(...a,t),B=slope(full(p,x,G(x),facing(t),t));B.glow=glow(t)*(t>24.4&&t<28.3?.85+.15*sin(t*7):1);B.col='hero';B.heart=1;B.sc=1;
 B.gasp=Math.max(b(5.8,6.0,6.5,6.8)*.5,b(14.1,14.25,14.5,14.7)*.35,b(28.5,28.75,29.7,29.9)*.4,b(34,34.4,38,38.6)*.4,b(43.4,43.6,43.8,44)*.2);B.grin=Math.max(b(.3,.6,1.4,1.7)*.5,b(17.4,17.6,18.7,19)*.8,b(39.0,39.25,40.5,40.8)*.9,ss(44.6,44.95,t));
 B.s=Math.max(b(6.2,6.4,6.8,7.1)*.45,b(23.6,23.9,29.7,30.0)*.55,b(29.7,30.1,34.0,34.7)*.9,b(34.0,34.4,38.3,38.9)*.6,b(40.75,41.1,41.8,42.2)*.8);
 B.blink=Math.max(...[.9,4.1,8.3,10.1,13.0,16.2,18.2,22.1,29.0,30.45,36.4,39.3,42.4,45.3].map(q=>1-ss(0,.07,Math.abs(t-q))),ss(46.85,47.1,t));return B}
// ---- the girl. She grows on the road from one place to the next
const GX1=T_([-1,1.0],[0,1.02],[.4,1.05],[4.5,1.12],[7.0,1.12],[7.6,1.85],[8.55,1.85],[9.2,1.98],[10.9,3.86],[11.3,3.95],[11.98,3.95],[12.35,4.22],[12.8,5.05],[13.35,5.55],[16.45,5.55]);
const GX2=T_([16.3,5.4],[16.4,5.62],[17.75,8.1],[18.15,8.62],[19,8.62]),GX=t=>t<16.39?GX1(t):GX2(t);
export const scT=t=>t<16.39?mix(.64,.77,ss(8.8,10.8,t)):.90;
export const leave=t=>{const u=cl((t-18.95)/5);return{x:8.62-1.35*ss(.05,1.05,u),k:mix(1,.36,1-(1-u)**2.1),d:t-18.95}},project=(x,k,c)=>[540+(x-c.x)*c.z*k,1500-G(x)*c.z*k-(1-k)*205];
const grown=t=>{const x=HX2,sc=.93,f=fing4(t),j=bump(39.5,39.6,40.2,40.35,t)*sin((t-39.5)*12),see=ss(43.3,43.6,t),h=ss(46.4,46.9,t),p=set(S0,{hx:.012*j,hy:.742+.003*sin(t*2.2),lean:3-1.5*j+3*h,head:mix(15,8,see)-2*h,nx:.12,fx:-.12});p[4]=5;p[5]=14;finger(p,f,t);go(p,'f',.40,1.20,1-ss(43.75,44.0,t));const a=artAt(t);blend(p,toW([...p],'f',[a[0]+.155,a[1]-.10],x,-1,sc),ARM.f,ss(44.1,44.55,t)*(1-ss(46.3,46.7,t)));go(p,'f',.17,.70,ss(46.3,46.7,t));blend(p,toW([...p],'n',[-2.46,G(-2.5)+1.02],x,-1,sc),ARM.n,h);
 return per(p,x,0,-1,t,sc,{girl:'pony',sway:6+5*sin(t*1.5)+12*Math.abs(j),blink:Math.max(blk(t,.7)*(t>43&&t<46?0:1),bump(43.45,43.5,43.52,43.58,t),ss(46.9,47.15,t)),gasp:bump(43.4,43.65,44.1,44.5,t)*.8,grin:ss(44.5,44.85,t)})};
export const herPhone=t=>{if(t<43.8)return null;const u=cl((t-43.8)/.44),x=mix(-2.41,-2.30,u);return{x,y:mix(G(HX2)+1.22*.93,G(x)-.13,u*u),r:mix(-.16,1.5,u),f:mix(1,.42,u)}};
export const handBack=(p,k)=>go(p,'n',-.22,.70,k);
export function girl(t){if(t>24.5&&t<35.5||t>16.36&&t<16.42)return null;if(t>=35.5)return grown(t);
 if(t>18.95){const L=leave(t),d=cos(PI*ss(18.95,19.3,t)),sc=.90,w=step(L.d*1.0/sc,.56,.62,.3,.5),p=lerp(set(S0,{hy:.735,lean:6,head:16}),w,ss(19.1,19.5,t));p[2]=7;p[3]=18-12*bump(20.4,20.7,21.2,21.6,t);handBack(p,ss(19.05,19.35,t));const P=per(p,L.x,0,d,t,sc,{girl:'pony',sway:3+4*sin(t*4),s:.9,blink:blk(t,.3)});P.far=L.k;return P}
 const x=GX(t),v=(GX(t+.03)-GX(t-.03))/.06,sc=scT(t),[p,k]=stride(x,v,sc,{run:.6}),o={girl:'pony',blink:blk(t,.4),s:0,gasp:0,grin:0};let ly=0,d=1;
 // 1: she pulls and points at her cake. Then she blows out the candles alone
 const a=1-ss(4.35,4.65,t);if(a>0){const w=PULL(t),h=Math.max(0,sin(t*5.6))*bump(-1,-.9,4.2,4.4,t);ly=.09*h;p[1]-=.03*w;p[2]=mix(p[2],-7-12*w,a);p[3]=mix(p[3],-12+4*w,a);p[8]+=.06*a;p[11]-=.10*a;go(p,'n',.47-.04*w,1.12,a);go(p,'f',-.42-.02*sin(t*9),1.26,a*(1-ss(4.2,4.5,t)));o.grin=a*(1-.7*Math.max(0,sin(t*5.6)));o.gasp=a*.8*Math.max(0,sin(t*5.6)-.35)}
 d=t<4.4?1:t<7?cos(PI*bump(4.4,4.7,5.55,5.85,t)):1;const bl=bump(4.95,5.05,5.3,5.5,t),inh=bump(4.65,4.9,4.95,5.05,t);p[2]+=-9*inh+13*bl;p[3]+=-6*inh+2*bl;o.gasp=Math.max(o.gasp,.5*inh,.75*bl);
 // she takes the folded drawing from the bench, looks round: did he see it?
 go(p,'n',.27,.86,bump(5.7,5.95,6.0,6.25,t));const hd=ss(6.05,6.35,t)*(1-ss(8.2,8.5,t));go(p,'n',.20,.92,hd*(1-ss(7.35,7.7,t)));o.grin=Math.max(o.grin,bump(5.9,6.1,6.6,6.9,t)*.8);o.s=Math.max(o.s,bump(6.8,7.05,8.3,8.7,t)*.55);p[3]+=-10*bump(5.8,6.0,8.0,8.4,t);
 const tk=bump(7.45,7.8,8.05,8.35,t);if(tk>0){const e=tailEnd(t);blend(p,toW([...p],'n',[e[0]-.03,e[1]+.02],x,1,sc),ARM.n,tk)}
 // 2: the ride
 const r=t<16.39?ss(11.1,11.5,t):0;if(r>0){const fly=bump(11.95,12.15,13.35,13.7,t),wv=bump(11.4,11.6,11.8,12.0,t),q=set(S0,{hx:-.05,hy:.15,lean:-8-6*fly+10*bump(13.2,13.4,13.6,13.9,t),head:-6-4*fly,nx:.44,fx:.36,ny:.13,fy:.13,ns:42,ne:20,fs:46,fe:14});const u=Math.max(fly,wv);q[4]=mix(q[4],-158+8*sin(t*13),u);q[5]=mix(q[5],-8,u);q[6]=mix(q[6],128+8*sin(t*13+1),u);q[7]=mix(q[7],6,u);for(let i=0;i<14;i++)p[i]=mix(p[i],q[i],r);ly=.135*r;o.grin=Math.max(wv,bump(11.9,12.1,13.7,14.0,t));o.s=Math.max(o.s,ss(13.95,14.2,t)*.8);p[3]+=20*ss(14.0,14.3,t)-12*ss(15.1,15.6,t)}
 // 3: grown up, a suitcase in her hand. She waits, half a hand goes up and sinks again
 handBack(p,(t>16.4?1:0)*mix(1,.55,ss(17.95,18.2,t)));if(t>17.6){const w=ss(17.7,18.1,t);p[3]=mix(p[3],-3+13*ss(18.4,18.7,t),w);p[2]=mix(p[2],4,w);o.s=Math.max(o.s,.3*w+.5*ss(18.3,18.7,t));go(p,'f',.42,1.04,bump(18.12,18.35,18.42,18.72,t))}
 o.sway=cl(8+16*Math.abs(v)/1.3+34*bump(12.1,12.5,13.1,13.6,t),0,46)+5*sin(t*9)*k;return per(p,x,ly,d,t,sc,o)}
// ---- his scarf, and hers: a pulled rope each. hold = [x, y, how firmly]
export const holdP=t=>{const k=1-ss(4.35,4.6,t);return k>0&&t<4.7?[...handOf(girl(t),'n'),k]:null},holdG=t=>{const k=bump(39.2,39.45,40.5,40.7,t);return k>0?[...handOf(pose(t),'n'),k]:null};
function sim(body,l0,n,hold,wind){const out=[],toy=[],sub=8;let p,o,q,qo,ox;for(let i=-30;i<=END*30+1;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/30,t=Math.max(0,T),h=1/30/sub,P=body(t);if(!P){p=null;if(j===sub-1&&i>=0){out.push(null);toy.push(null)}continue}
  const s=P.sc,k=neckOf(P),d=P.dir*Math.min(1,P.wide),T0=-d*.075*s,_=(ox=ox===undefined||!p?T0:ox+cl(T0-ox,-.0025,.0025)),a=[k[0]+ox,k[1]+.01*s],l=l0*s;if(!p){p=[...Array(n)].map((_,c)=>[a[0]-d*.02*c,a[1]-c*l]);o=p.map(z=>[...z]);q=[p[n-1][0],p[n-1][1]-.12];qo=[...q]}
  const w=wind(t);for(let c=1;c<n;c++){const dx=p[c][0]-o[c][0],dy=p[c][1]-o[c][1];o[c]=[...p[c]];p[c][0]+=dx*.955+(-2.2*w+.8*w*sin(T*9-c))*h*h*3;p[c][1]+=dy*.955+(-8+6.2*Math.min(1,w)+Math.min(1.2,w)*16*sin(T*15-c*1.15))*h*h}
  const g=[q[0]-qo[0],q[1]-qo[1]];qo=[...q];q[0]+=g[0]*.985;q[1]+=g[1]*.985-9*h*h;
  p[0]=a;const H=hold&&hold(t);let L=l;if(H){const D=Math.hypot(H[0]-a[0],H[1]-a[1])/(n-1)*1.02;L=mix(l,Math.max(l,D),H[2])}
  for(let it=0;it<16;it++){if(H){p[n-1][0]=mix(p[n-1][0],H[0],H[2]);p[n-1][1]=mix(p[n-1][1],H[1],H[2])}for(let c=1;c<n;c++){const dx=p[c][0]-p[c-1][0],dy=p[c][1]-p[c-1][1],D=Math.hypot(dx,dy)||1e-6,e=(D-L)/D;if(c===1){p[c][0]-=dx*e;p[c][1]-=dy*e}else{p[c][0]-=dx*e/2;p[c][1]-=dy*e/2;p[c-1][0]+=dx*e/2;p[c-1][1]+=dy*e/2}}}
  if(!H&&Math.abs(P.dir)===1)for(let c=1;c<n;c++){const m=k[0]+ox*1.13;if((p[c][0]-m)*P.dir>0){const e=cl((m-p[c][0])*.05,-.0035,.0035);p[c][0]+=e;o[c][0]+=e}}
  const dx=q[0]-p[n-1][0],dy=q[1]-p[n-1][1],D=Math.hypot(dx,dy)||1e-6;q[0]=p[n-1][0]+dx*.13/D;q[1]=p[n-1][1]+dy*.13/D;
  if(j===sub-1&&i>=0){out.push(p.map(z=>[...z]));toy.push([...q])}}return{out,toy}}
let R1,R2;const windH=t=>cl(Math.abs(V(t))*.17-.12,0,1)*(t>33?2.1:1)+.05,windG=t=>.10+(t<18?.25*cl(Math.abs((GX(t+.03)-GX(t-.03))/.06)/2,0,1.4):0);
const S1=()=>R1||(R1=sim(pose,.085,6,holdP,windH)),S2=()=>R2||(R2=sim(girl,.085,5,holdG,windG));
const get=(A,t)=>A[Math.min(A.length-1,Math.max(0,Math.round(t*30)))];
export const tail=t=>get(S1().out,t),tailG=t=>get(S2().out,t),tailEnd=t=>{const a=tail(t);return a[a.length-1]};
// ---- her drawing: folded on the bench, in her hand, in his scarf; then open in his hand, in both their hands, in hers
export function paper(t){const lie=[1.24,G(1.24)+.55];if(t<5.95)return{p:lie,flat:1};if(t<7.95){const h=handOf(girl(t),'n'),k=ss(5.95,6.06,t);return{p:[mix(lie[0],h[0],k)+.02*k,mix(lie[1],h[1],k)],r:.2}}
 if(t<30.65){const e=tailEnd(t),h=t<8.2?handOf(girl(t),'n'):e,k=ss(7.95,8.1,t),b=tail(t),q=b[b.length-2];return{p:[mix(h[0],e[0],k),mix(h[1],e[1],k)],r:cl((e[0]-q[0])*-6,-1.2,1.2)*k,scarf:1}}
 const P=pose(t);if(t<33.4){const n=handOf(P,'n');return{p:n,r:.1}}if(t<42.85){const f=handOf(P,'f');return{o:[f[0]+P.dir*.13,f[1]+.125],r:.10+.05*sin(t*9)*(t<38.8)}}
 const a=artAt(t),k=ss(42.85,43.15,t),f=handOf(P,'f'),h=ss(46.25,46.6,t),g=handOf(girl(t),'f'),A=[mix(f[0]+P.dir*.13,a[0],k),mix(f[1]+.125,a[1],k)];return{o:[mix(A[0],g[0]-.02,h),mix(A[1],g[1]-.15,h)],r:mix(.10,0,k)+.12*h,two:ss(44.4,44.55,t)*(1-ss(46.2,46.3,t)),k:mix(1,.84,k)-.06*h}}
export const reading=t=>({a:bump(31.0,31.35,33.05,33.6,t),open:ss(31.4,31.95,t)});
// ---- the cake: how much of each flame is left, and the smoke
export const flame=(i,t)=>1-ss(5.08+.035*(5-i),5.14+.035*(5-i),t),lean=t=>bump(5.0,5.08,5.25,5.4,t),smoke=t=>t<5.15?-1:t-5.15;
// ---- sled, suitcase, bus
export const sled=t=>{const x=t<11.98?3.95:Math.min(GX(Math.min(t,14)),5.55),e=.12;return{x:x+.02,a:-Math.atan2(G(x+e)-G(x-e),2*e)}};
export const bagAt=t=>{if(t>=35.5)return{x:-1.60+.02,k:1,y:0,back:1};if(t>24.6)return{x:99,k:1,y:0};if(t<16.43)return{x:99,k:1,y:0};const P=girl(Math.min(t,24.4)),h=handOf(P,'n'),u=1;return{x:mix(7.80,h[0]-.0,u),k:P.far||1,y:0,far:P.far}};
export const BUS=T_([35,-16],[36.6,-11],[39.0,-3.25],[39.7,-2.9],[60,-2.9]);
// ---- the others, each behind a screen
const cr=(t,x,v,sc,hat,q,ly)=>{const[p]=stride(x,v,sc,{run:.6});p[2]=5;p[3]=13+2*sin(t+q);go(p,'f',.40,1.20+.008*sin(t*6+q),1);return per(p,x,ly,1,t,sc,{hat,blink:blk(t,q),scr:1,scroll:t*.5+q})};
export function crowd(t){const L=[];if(t<7){L.push(cr(t,2.34+.80*t,.80,.95,'beanie',.7,.10),cr(t,2.80+.84*t,.84,.98,'cap',1.4,.10),cr(t,-1.5+1.18*t,1.18,.93,'bun',.2,.13),cr(t,-2.3+1.18*t,1.18,.97,'',1.9,.13))}
 if(t>14.5&&t<18.5)L.push(cr(t,7.2+1.35*(t-15),1.35,.95,'beanie',.9,.12),cr(t,7.75+1.35*(t-15),1.35,.92,'bun',1.7,.12));if(t>18&&t<24.6){const u=t-20;L.push(cr(t,10.95+.60*u,.60,.90,'cap',.3,.08),cr(t,11.48+.60*u,.60,.88,'',1.1,.10))}return L}
// ---- footprints
export const prints=t=>{const L=[],m=t<33.6?X(t):XB,h=t<18.95?GX(t):8.62;for(let i=2;i*.62<m-.12;i++)L.push([i*.62,.10+.045*(i%2),1,.55]);let x=1.5,i=0;while(x<h-.05){const s=x<3.8?.64:x<5.8?.77:.9;if(x<3.9||x>5.8&&t>16.2)L.push([x,.235+.03*(i%2),s*.9,.62]);x+=.60*s;i++}if(t>30)for(let j=0;j<5;j++)L.push([-.55-.27*j,.12+.05*(j%2),-.9,.6]);return L};
export const trail=t=>{const L=[];for(let u=19.1;u<Math.min(t,24.2);u+=.40){const q=leave(u);L.push([q.x,q.k])}return L};
export const glass=t=>({a:bump(E.glass,25.95,27.4,27.7,t),look:bump(26.3,26.6,26.95,27.2,t),s:.75});
export const FLY=[],HELD=[[11.2,15.1]],SOLID=[],ground=x=>G(x),QUIET=[[24.65,25.4]],FASTARM=[[27.5,27.8]];
// ---- camera
const CZ=T_([0,276],[1.2,289],[2.4,306],[3.6,324],[4.8,336],[7.9,330],[9.6,285],[11.8,272],[13.6,278],[16.0,290],[17.6,312],[19,314],[21,300],[24.2,302],[28.2,300],[30,310],[31,330],[33.4,300],[34.6,282],[38,276],[39.4,274],[42.4,276],[44.8,318],[46.4,322],[48.6,288],[52,282]),CO=T_([0,-.35],[1.5,-.56],[3.0,-.67],[4.6,-.76],[6.8,-.72],[8.2,-.45],[9.6,-.45],[11.6,-1.12],[14.2,-1.12],[15.6,-.40],[17.6,-.55],[19.2,-.55],[20.8,-.34],[24.2,-.33],[28.3,-.2],[30,-.05],[33.4,-.05],[34.8,-.30],[60,-.30]),CA=T_([37,-.9],[39,-2.22],[41.8,-2.26],[43,-2.5],[60,-2.55]);
export const cam=t=>{const z=CZ(t),k=ss(37.2,38.8,t);return{x:mix(X(t)+CO(t),CA(t),k),y:348/z,z}};
export const WORDS=[['One moment.',2.85,5.1,330],['She stopped asking.',21.2,23.6,330],['He finally looked up.',28.75,31.05,330],['One moment.',40.65,42.8,330],["They won't ask forever.",47.1,60,330]];

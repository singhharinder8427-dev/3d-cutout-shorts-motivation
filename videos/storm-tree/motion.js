// "He Protected It From Every Storm" in numbers. Metres, y up. A bare hill: the edge at the left, home far away at the right. The wind always blows to the left.
import {act,full,set,S0,hand,neck,reach,track,ss,mix,cl,gait,U} from '../../kit/flat2d/people.js';import {rope,gy} from '../../kit/flat2d/night.js';import {SX,TX,EDGE,STX,GRIP} from './trees.js';export {ss,mix,cl,U,neck,gy};
const A=.056,PI=Math.PI,sin=Math.sin,cos=Math.cos,D=PI/180,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),T_=(...a)=>track(a);export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=52.95,CRF=17;
export const E={gust:1.15,letgo:2.2,hit:4.3,calm:6.1,run:7.4,pull:9.45,slip:11.3,pick:13.15,A:16.05,B:17.65,C:19.3,rest:20.4,creak:22.05,back:22.3,caught:23.1,storm:25.2,wall:26.3,breath:28.55,snap:29.6,black:30.15,slide:31.05,grip:32.2,light:33.2,down:34.1,drop:36.9,calm2:39.3,up:39.6,touch:41.35,acorn:44.0,plant:45.75,sprout:46.6,wind:47.9,stopped:48.4,step:48.8,stands:49.75,home:50.5,text:49.3};
export const PL=[15.2,15.58,15.94,16.95,17.25,17.55,18.6,18.9,19.2];                 // the moments a stone lies in the wall
const SP=T_([0,1],[4.15,1.05],[4.33,.42],[4.6,.55],[5.0,1.05],[7,1.12],[9.3,1.1],[11.2,1],[12.2,1.15],[15,1.15],[20,1.05],[22,1.1],[25,1.14],[28,1.05],[29.45,.95],[29.6,.26],[29.75,.32],[29.95,.9],[30.4,1],[32.1,1],[32.22,.45],[32.7,.8],[33.4,1],[36.7,1],[36.95,.55],[37.3,.9],[39.2,1.12],[41,1.25],[43.4,1.25],[44.2,1.08],[45,1.18],[46.5,1.3],[47.6,1.1],[47.8,1],[48.3,.75],[48.7,.9],[50.3,1.1],[60,1.1]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
const Sn=240,integ=V=>{const q=[0];for(let i=1;i<=(END+1)*Sn;i++)q.push(q[i-1]+V((i-.5)/Sn)/Sn);return t=>{const i=cl(t,0,END+.9)*Sn,a=i|0;return mix(q[a],q[a+1],i-a)}};
// ---- the weather. storm 0 = soft snow, 1 = storm, 1.7 = the biggest
export const storm=T_([0,1.1],[1.0,1.0],[1.3,1.35],[2.6,1.05],[4.0,1.0],[4.35,1.5],[5.3,1.3],[6.3,.2],[8,.10],[14.6,.10],[15.7,.5],[16.1,1.2],[16.6,1.2],[16.95,.35],[17.4,.35],[17.7,1.35],[18.25,1.35],[18.6,.35],[19.0,.35],[19.35,1.5],[20.0,1.4],[20.7,.12],[24.6,.10],[25.6,.8],[26.4,1.4],[28.35,1.7],[28.7,.35],[29.25,.25],[29.42,1.6],[29.6,1.9],[31,1.2],[33,.7],[34.5,.6],[36.6,.8],[36.95,1.7],[39.0,1.45],[40.2,.10],[47.6,.06],[48.1,.42],[49.4,.40],[50.6,.14],[60,.12]);
const sf=k=>mix(60,900,cl(k))*Math.max(1,k),sg=k=>mix(70,400,cl(k)),SFX=integ(t=>sf(storm(t))),SFY=integ(t=>sg(storm(t)));export const drift=t=>[SFX(t),SFY(t)];   // how far the snow has flown: it never leaps when the storm changes
export const hope=T_([0,0],[6.2,.0],[7.5,.12],[14,.10],[15.6,0],[16.7,.02],[17.2,.22],[17.6,.02],[18.3,.02],[18.8,.24],[19.3,.02],[20.2,.02],[21,.18],[24.6,.16],[26,0],[33,0],[36.5,.12],[39,.14],[41,.42],[44,.52],[46.2,.62],[47.8,.92],[49.5,1],[60,1]),near=T_([0,0],[48,0],[52.9,.5],[60,.6]);
// ---- him: where he is
const HB=2.62,XG=T_([0,1.60],[1.1,1.60],[1.55,1.50],[2.3,1.50],[3.15,2.71],[7.45,2.71],[9.35,-.78],[11.3,-.78],[11.62,-.47],[12.35,-.47],[12.98,.12],[13.45,.12],[14.95,HB],[20.75,HB],[21.75,3.62],[22.3,3.62],[22.98,2.82],[25.2,2.82],[25.65,2.53],[28.4,2.46],[29.6,2.44],[29.72,2.36],[30.15,.2],[30.4,-.3]);
const XM=T_([0,-1.02],[40.85,-1.02],[41.3,-.60],[42.0,-.60],[43.45,1.62],[44.75,1.62],[45.1,1.46],[46.25,1.46],[46.85,1.74],[47.95,1.74],[48.35,1.62],[48.75,1.62],[49.25,1.98],[50.5,1.98],[52.15,3.22],[54,3.22]);
export const facing=T_([0,-1],[2.25,-1],[2.42,1],[2.98,1],[3.16,-1],[11.95,-1],[12.42,-1],[12.6,1],[22.2,1],[22.36,-1],[22.86,-1],[23.04,1],[25.2,1],[25.42,-1],[30.3,-1],[30.4,1],[44.7,1],[44.95,-1],[50.38,-1],[50.58,1],[60,1]);
// the hang: he turns round the point his hands hold. L = lean of his body, a = the way his arms point (from upright)
const hang=(t,L,a,G=[GRIP[0],GRIP[1]+gy(STX)],w=1)=>{const sh=[G[0]-.485*sin(a*D),G[1]-.485*cos(a*D)],l=L*D,hip=[sh[0]-(sin(l)*107-cos(l)*20)*U,sh[1]-(cos(l)*107+sin(l)*20)*U],f=(o,r)=>{const q=(L+o)*D;return[-r*sin(q),-r*cos(q)]},n=f(4+7*w*sin(t*7),.70),m=f(-9+8*w*sin(t*6.2+1.4),.68),p=set(S0,{hx:0,hy:0,lean:L,head:-30-(L-35)*.4,nx:n[0],ny:n[1],na:-60,fx:m[0],fy:m[1],fa:-66});reach(p,'n',G[0]-hip[0],G[1]-hip[1]-.03);reach(p,'f',G[0]-hip[0]+.02,G[1]-hip[1]+.09);return{p,x:hip[0],y:hip[1]}};
const Lh=t=>mix(35,mix(66,40,ss(39.0,39.5,t)),ss(36.3,37.0,t))+(3*sin(t*2.6)+5*sin(t*5.7)*ss(36.6,37,t)*(1-ss(39,39.4,t)))+(t>32.2&&t<34?16*Math.exp(-(t-32.2)*3.4)*sin((t-32.2)*10):0),ah=t=>mix(68,78,ss(36.4,37,t)*(1-ss(39,39.5,t)));
// where the hill's snow is for him; left of the edge there is nothing
const inAir=t=>t>30.4&&t<40.8;
export const X=t=>{if(t<30.4)return XG(t);if(t>=40.8)return XM(t);return place(t).x};
function place(t){if(t<32.2){const k=ss(31.65,32.18,t),H=hang(t,Lh(32.2),ah(32.2)),u=ss(31.0,32.0,t),l=set(S0,{hx:0,hy:0,lean:80,head:-34,nx:-.70,ny:.02,na:-62,fx:-.68,fy:.06,fa:-62}),lx=mix(-1.22,-1.76,u),ly=gy(-1)+.17;reach(l,'n',.92,.02+.06*sin(t*13));reach(l,'f',.90,.10+.07*sin(t*11+2));return{p:lerp(l,H.p,k),x:mix(lx,H.x,k),y:mix(ly,H.y,k**1.3)}}
 const H=hang(t,Lh(t),ah(t));if(t<E.up)return H;const q=ss(E.up,40.8,t),kx=ss(E.up+.35,40.78,t),ky=ss(E.up,40.5,t),K=kneelUp(t),x=mix(H.x,-1.02,kx),y=mix(H.y,gy(-1.02),ky),p=lerp(H.p,K,q),G=[GRIP[0],GRIP[1]+gy(STX)],r=[...p];reach(r,'n',G[0]+.10*ky-x,G[1]+.10*ky-y);reach(r,'f',mix(G[0],STX+.10,ss(39.75,40.15,t))-x,mix(G[1]+.09,gy(STX)+.55,ss(39.75,40.15,t))-y);const h=1-ss(40.3,40.75,t);for(const i of[4,5,6,7])p[i]=mix(p[i],r[i],h);return{p,x,y}}
const kneelUp=()=>set(S0,{hx:-.05,hy:.42,lean:32,head:4,nx:.22,fx:-.30,fy:.1,fa:-58,ns:40,ne:20,fs:52,fe:16});
const V=t=>(X(t+.03)-X(t-.03))/.06;
// ---- his tree: height, and the lean of its six parts (degrees, minus = to the left)
export const CUT=1.36;
export const TH=T_([0,.62],[6.2,.62],[7.8,.92],[15.2,1.0],[16.0,1.05],[17.1,1.62],[17.6,1.66],[18.8,2.42],[19.25,2.46],[20.5,3.35],[60,3.35]);
const KA=[[0,[-6,-20,-34,-46,-56,-62]],[1.1,[-6,-18,-30,-42,-50,-56]],[1.4,[-8,-22,-38,-54,-66,-74]],[2.4,[-8,-24,-40,-54,-64,-70]],[3.3,[-6,-16,-26,-34,-40,-44]],[3.9,[-2,-4,-6,-8,-10,-12]],[6.1,[-1,-2,-3,-4,-5,-6]],[15.9,[0,0,1,1,2,2]],[16.35,[0,-3,-8,-13,-18,-22]],[17.1,[0,1,1,0,-2,-3]],[17.95,[0,-2,-7,-14,-21,-27]],[18.8,[0,2,2,0,-3,-5]],[19.7,[0,-3,-8,-17,-28,-38]],[20.6,[1,6,10,6,-2,-10]],[21.0,[1,7,12,10,4,-4]],[21.7,[4,16,28,36,42,46]],[22.4,[9,28,46,60,70,78]],[22.85,[11,33,53,68,80,88]],[23.12,[8,28,44,40,34,28]],[23.55,[2,21,33,0,-20,-38]],[23.9,[3,22,33,-6,-28,-50]],[24.4,[3,21,32,-4,-25,-46]],[25.2,[3,21,31,-4,-25,-44]],[25.7,[0,4,4,-10,-24,-36]],[26.4,[-2,-6,-16,-32,-50,-64]],[28.3,[-4,-12,-28,-52,-76,-92]],[28.75,[-1,-3,-6,-11,-17,-22]],[29.05,[0,1,3,3,1,-2]],[29.35,[0,0,0,-3,-8,-12]],[29.59,[-6,-18,-40,-66,-88,-98]],[60,[-6,-18,-40,-66,-88,-98]]].map(k=>k);
const KT=[0,1,2,3,4,5].map(i=>track(KA.map(([t,a])=>[t,a[i]])));
const angs=t=>{const w=cl(storm(t)-.15,0,1.4),a=KT.map((f,i)=>f(t)+(i+1)*w*(1.1*sin(t*11+i*.5)+.8*sin(t*17.3+i*.7))*.8+(i+1)*.35*sin(t*1.7+i*.4));return a};
export const stemOf=(t,h=TH(t),a=angs(t))=>{const n=24,L=[[TX,gy(TX)-.03]];for(let i=0;i<n;i++){const u=(i+.5)/n*5,j=Math.min(4,u|0),q=mix(a[j],a[j+1],u-j)*D,p=L[i];L.push([p[0]+sin(q)*h/n,p[1]+cos(q)*h/n])}return L};
const SNAP=()=>SNAP.v||(SNAP.v=stemOf(E.snap));
// after the snap: the stump swings back, the crown is carried off
export const stump=t=>{const a=angs(E.snap),q=t-E.snap,k=q>4?0:Math.exp(-q*4)*cos(q*21);return stemOf(t,3.35,a.map((v,i)=>v*k*.9+(q>4?-3:-3*(1-Math.exp(-q*4)))))};
export const crown=t=>{const L=SNAP(),i=Math.round(24*CUT/3.35),b=L[i],q=t-E.snap,r=1.5*q+2.2*q*q,o=[b[0]-.05-3.2*q-9*q*q,b[1]+1.6*q-1.2*q*q],c=cos(r),s=sin(r);return L.map(p=>{const x=p[0]-b[0],y=p[1]-b[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]})};
export const fallen=[[3.75,.13],[3.4,.10],[3.05,.085],[2.7,.10],[2.42,.16],[2.24,.22]];   // where the crown lies in the morning
// what he holds on to: a point of the stem at height y
export const onStem=(t,y)=>{const L=stemOf(t);for(let i=1;i<L.length;i++)if(L[i][1]>=y){const f=(y-L[i-1][1])/(L[i][1]-L[i-1][1]);return[mix(L[i-1][0],L[i][0],f),y]}return L[L.length-1]};
// ---- the other tree: size, how the wind moves it, its branch until the first big storm takes it
export const SK=T_([0,.24],[6.9,.24],[9.1,.46],[15.5,.50],[16.1,.52],[17.1,.68],[17.7,.69],[18.8,.80],[19.4,.81],[20.6,.90],[28,.92],[31,1],[60,1]),swayS=t=>-cl(storm(t)-.2,0,1.6)*mix(7,.55,ss(15.5,20.5,t))*(1+.22*sin(t*9)+.12*sin(t*15.7)),TWIG=17.95;
// ---- the wall: slots, and every stone's way
const WX=3.40,R=.19;export const slot=i=>{const j=i>>1,k=i%2;return[WX+(k?R:-R)*1.06+(j%2?.07:-.05),gy(WX)+R*.74+j*R*1.44]},SR=i=>R*(1+.07*((i*5)%3-1));
export const LOOSE=[.52,gy(.52)+R*.74],BL=[8,6,7,4,5,2,3],blow=i=>{const n=BL.indexOf(i);return n<0?99:E.wall+.30*n};
export const midHands=P=>{const a=hand(P.raw,'n'),b=hand(P.raw,'f');return[P.X+P.dir*(a[0]+b[0])/2,P.Y+(a[1]+b[1])/2]};
export const HITS=[[5,2.72,1.02,2.90,gy(2.9)+.10,.34],[3,2.60,.86,3.37,gy(3.37)+.44,.30]],hitAt=HITS.map(h=>blow(h[0])+.17),jolt=t=>hitAt.reduce((m,q)=>m+(t>q-.02?ss(q-.02,q+.05,t)*Math.exp(-Math.max(0,t-q-.05)*6):0),0);
export const ORD=[1,0,3,2,5,4,7,6,8];                                                   // which slot the n-th stone gets
export function stoneAt(n,t){const s=ORD[n],q=slot(s),p=PL[n],r=SR(s),off=blow(s);let P=null;if(n===0){if(t<E.pick)return{x:LOOSE[0],y:LOOSE[1],r,turn:0,s};if(t<p-.10){const h=midHands(pose(t)),k=ss(E.pick,E.pick+.12,t);return{x:mix(LOOSE[0],h[0]+.06,k),y:mix(LOOSE[1],h[1]-.02,k),r,turn:-.5*k,s,held:1}}P=[...(m=>[m[0]+.06,m[1]-.02])(midHands(pose(p-.10))),-.5]}
 else{const g=p-.175;if(t<g-.10)return null;const h=midHands(pose(Math.min(t,p-.10)));if(t<p-.10)return{x:h[0]+.05,y:h[1]-.03-.16*(1-ss(g-.10,g,t)),r,turn:.4,s,held:1,al:ss(g-.10,g-.03,t)};P=[h[0]+.05,h[1]-.03,.4]}
 if(t<p){const k=(t-p+.10)/.10;return{x:mix(P[0],q[0],k),y:mix(P[1],q[1],k)+.10*sin(PI*k),r,turn:P[2]*(1-k),s,held:1}}
 if(t<off){const w=t>26?.035*sin(t*31+s)*ss(off-.45,off-.05,t):0;return{x:q[0]+w-.05*ss(off-.2,off,t),y:q[1],r,turn:w*2,s}}
 const a=t-off,H=HITS.find(h=>h[0]===s);
 // two of them hit his back and drop; the wind lifts the others over his head
 if(H){const u=cl(a/.17,0,1);if(a<.17)return{x:mix(q[0]-.05,H[1],u**1.5),y:mix(q[1],H[2],1-(1-u)**2),r,turn:-2*u,s,fly:a};const v=a-.17,T=H[5],k=cl(v/T,0,1),b=v>T?.05*Math.exp(-(v-T)*7)*Math.abs(sin((v-T)*13)):0;return{x:mix(H[1],H[3],1-(1-k)**1.6),y:mix(H[2],H[4],k*k)+.10*sin(PI*k)*(1-k)+b,r,turn:-2+2.2*k,s,fly:v<T?a:0,front:H[0]===5&&v>.05&&t<30.2}}
 const x=q[0]-.05-.4*a-(a<.35?9.5*a*a:9.5*.1225+6.65*(a-.35)),y=q[1]+(2.28+.12*(s%2)-q[1])*sin(PI/2*cl(a/.22,0,1))-(a>.22?1.6*(a-.22)**2:0);return x<-3.5?null:{x,y,r,turn:-(5+s%3)*a,s,fly:a}}
// ---- the acorn and the little one that comes out of it
export const AX=1.0,ACX=2.06;
export const acorn=t=>{if(t<43.2||t>45.95)return null;const h=midHands(pose(t)),k=ss(43.75,43.95,t),g=ss(45.45,45.75,t);return{x:mix(mix(ACX,h[0]+.02,k),AX,g),y:mix(mix(gy(ACX)+.10,h[1]+.10,k),gy(AX)+.05-.10*ss(45.7,45.95,t),g),k}};
export const spr=t=>{const g=ss(46.55,47.7,t),w=ss(47.85,48.25,t),q=t-49.15,up=q>0?1-Math.exp(-q*3.2)*cos(q*7):0,b=-.05-(.95*w+.10*sin(t*13)*w)*(1-up)-.22*bump(49.6,50.2,60,61,t)*(1+.25*sin(t*5));return{h:.52*g,bend:b,g}};
// ---- what he does
const at=(p,w,P,t)=>{const x=X(t),d=facing(t)<0?-1:1;return reach(p,w,(P[0]-x)*d,P[1]-gy(x))};
// both hands really on their points: the body gives way until the arms are long enough
const grip=(p,L,t)=>{const x=X(t),y=gy(x),d=facing(t)<0?-1:1;for(let i=0;i<14;i++)for(const[w,P]of L){const l=p[2]*D,s=w==='n'?-20:13,sx=p[0]+(sin(l)*107+cos(l)*s)*U,sy=p[1]+(cos(l)*107-sin(l)*s)*U,dx=(P[0]-x)*d-sx,dy=P[1]-y-sy,r=Math.hypot(dx,dy);if(r>.495){const k=(r-.495)/r;p[0]+=dx*k*.8;p[1]+=dy*k*.8}}for(const[w,P]of L)reach(p,w,(P[0]-x)*d,P[1]-y);return p};
const KN={hx:-.05,hy:.42,lean:20,head:4,nx:.22,fx:-.30,fy:.1,fa:-58};
const walk=(t,{run=0,lean=4}={})=>{const d=facing(t)<0?-1:1,x=X(t)*d,v=V(t)*d,k=ss(.08,.7,Math.abs(v)),w=run?gait(x,.80,.44,.1,.75):gait(x,.62,.62,.1,.8);w[2]=run?13:lean;w[3]=run?-3:-3;return lerp(set(S0,{hy:.742+.004*sin(t*2.4)}),w,k)};
const nextStone=t=>{let i=1;while(i<PL.length-1&&t>PL[i]+.03)i++;return i};
const pullAt=[['n',[STX+.17,gy(STX)+.47]],['f',[STX+.05,gy(STX)+.53]]];
const Z={
 split:t=>{const g=bump(1.05,1.35,1.7,2.1,t),w=sin(t*10)*(.5+g),p=set(S0,{hx:.02+.05*g,hy:.62-.02*g,lean:26+5*g+1.4*w,head:-14+6*ss(1.75,2.05,t),nx:-.34,na:-10,fx:.40});const s=stemOf(t);grip(p,[['n',s[19]]],t);return reach(p,'f',.98,.86+.05*sin(t*7)+.04*g)},
 dash:t=>walk(t,{run:1}),
 shield:t=>{const h=t>4.3?Math.exp(-(t-4.3)*3.2):0,g=ss(3.2,3.5,t)*(1-ss(5.6,6.3,t)),u=ss(6.2,6.7,t),j=.012*sin(t*37)*g,p=set(S0,{hx:-.10+.09*h+j+.03*Math.sin(t*6)*(1-ss(4.2,4.4,t)),hy:.40-.045*h,lean:mix(52+9*h,34,u),head:mix(-20+16*h,8,u),nx:.22,fx:-.34,fy:.1,fa:-58});reach(p,'f',.74,.16);return reach(p,'n',mix(.24,.30,u),mix(.08,.34,u))},
 pull:t=>{const q=t-9.45,s=ss(0,.35,q),h=.5-.5*cos(cl(q-.35,0,1.5)*2*PI*2),k=s*(.55+.45*h),j=.008*sin(t*43)*k,p=set(S0,{hx:mix(-.02,-.30,k)+j,hy:mix(.62,.44,k),lean:mix(38,8,k),head:mix(-4,16,k),nx:.24,na:6,fx:-.02});return grip(p,pullAt,t)},
 seat:t=>{const f=ss(11.3,11.62,t),b=t>11.62?Math.exp(-(t-11.62)*7)*.05*Math.abs(sin((t-11.62)*14)):0,l=ss(11.8,12.05,t);return set(S0,{hx:mix(-.10,0,f),hy:mix(.42,.135,f**1.5)+b,lean:mix(6,-9,f),head:mix(14,mix(8,-14,l),f),ns:mix(60,-20,f),ne:mix(20,14,f),fs:mix(70,34,f),fe:22,nx:mix(.22,.44,f),ny:A+.12*bump(11.4,11.55,11.6,11.75,t),fx:mix(-.20,.37,f),fy:A+.10*bump(11.4,11.55,11.6,11.8,t)})},
 grab:t=>{const u=ss(12.9,13.12,t)*(1-ss(13.22,13.5,t)),p=set(S0,{hx:.0,hy:mix(.72,.56,u),lean:mix(6,44,u),head:mix(2,6,u),nx:.16,fx:-.20});const y=mix(.68,.16,u);reach(p,'n',mix(.33,.32,u),y-.02);return reach(p,'f',mix(.42,.45,u),y)},
 carry:t=>{const x=X(t),p=gait(x,.52,.62,.1);p[2]=-8;p[3]=8;p[1]-=.03;reach(p,'n',.33,.70);return reach(p,'f',.42,.72)},
 stack:t=>{const i=t<PL[0]+.03?0:nextStone(t),p1=PL[i],q=slot(ORD[i]),hy=cl(q[1]-gy(HB)+.10,.30,1.32),up=i?ss(p1-.175,p1-.02,t):1-0*t,hi=set(S0,{hx:.04,hy:.70-.10*cl(.7-hy,0,1),lean:mix(26,2,cl(hy)),head:0,nx:.2,fx:-.22}),lo=set(S0,{hx:.02,hy:.56,lean:42,head:4,nx:.2,fx:-.22});reach(hi,'n',.50,hy);reach(hi,'f',.58,hy+.03);reach(lo,'n',.36,.16);reach(lo,'f',.46,.18);if(i===0)return hi;const pv=PL[i-1],d=ss(pv+.02,Math.min(p1-.20,pv+.32),t);const q0=slot(ORD[i-1]),h0=cl(q0[1]-gy(HB)+.10,.30,1.32),h=set(S0,{hx:.04,hy:.70-.10*cl(.7-h0,0,1),lean:mix(26,2,cl(h0)),head:0,nx:.2,fx:-.22});reach(h,'n',.50,h0);reach(h,'f',.58,h0+.03);return up>0?lerp(lo,hi,up):lerp(h,lo,d)},
 brace:t=>{const b=bump(16.05,16.2,16.5,16.8,t)+bump(17.65,17.8,18.2,18.45,t)+bump(19.3,19.45,19.9,20.3,t),w=sin(t*15),p=set(S0,{hx:.02-.03*b+.008*w*b,hy:.64-.04*b,lean:22+8*b+1.5*w*b,head:-4,nx:-.42,na:-14,fx:.12}),y=ss(17,20,t);reach(p,'n',.44,mix(.52,.78,y));return reach(p,'f',.44,mix(.70,1.02,y))},
 tired:t=>set(S0,{hy:.728+.008*sin(t*3),lean:mix(12,2,ss(20.6,21,t)),head:mix(18,-12,ss(20.6,21,t)),ns:6,ne:16,fs:8,fe:18}),
 gohome:t=>{const p=walk(t,{lean:3});p[3]=-9;const l=ss(22.0,22.2,t);p[3]=mix(p[3],8,l);p[2]=mix(p[2],-5,l);return p},
 under:t=>{const c=ss(23.0,23.2,t),u=ss(23.2,23.75,t),q=bump(23.95,24.4,24.95,25.25,t),p=set(S0,{hx:.02,hy:mix(mix(.70,.60,c),.70,u),lean:mix(mix(6,30,c),13,u),head:mix(mix(0,8,c),-12,u),ns:mix(40,-2,u),ne:mix(40,14,u),fs:mix(40,10,u),fe:mix(40,20,u),nx:.20,fx:-.16});const r=[...p];reach(r,'f',.50,1.12);p[6]=mix(p[6],r[6],q);p[7]=mix(p[7],r[7],q);return p},
 hold:t=>{const s=cl(storm(t)/1.6),w=sin(t*13)*s,b=bump(28.6,28.9,29.3,29.45,t),p=set(S0,{hx:mix(-.03,-.10,s)+.008*w,hy:mix(.71,.62,s),lean:mix(2,-15,s)+1.3*w+15*jolt(t),head:mix(-8,7,s)-6*b+16*jolt(t),nx:.28,fx:-.28,na:6*s});const q0=stemOf(Math.min(t,E.snap)),a=q0[7],c=q0[8];return grip(p,[['n',[a[0]+.03,a[1]]],['f',[c[0]+.01,c[1]]]],t)},
 torn:t=>{const q=t-29.62,k=ss(0,.45,q);return set(S0,{hx:0,hy:mix(.64,.95,k),lean:mix(8,72,k),head:mix(-6,-30,k),ns:mix(70,112,k)+20*sin(t*21),ne:16,fs:mix(80,124,k)+20*sin(t*19+1),fe:14,nx:mix(.2,-.55,k),ny:mix(A,.72,k),na:-60*k,fx:mix(-.28,-.66,k),fy:mix(A,.60,k),fa:-60*k})},
 rise:()=>kneelUp(),
 thank:t=>{const p=set(S0,{hy:.735,lean:mix(5,11,ss(41.4,41.8,t)),head:mix(2,16,ss(41.4,41.8,t)),nx:.10,fx:-.12,fs:6,fe:16});return grip(p,[['n',[-.115,gy(0)+.92]]],t)},
 find:t=>{const g=bump(43.5,43.75,43.85,44.15,t),p=set(S0,{...KN,hy:.42-.03*g,lean:mix(16,40,g),head:mix(16,10,g)}),y=mix(.80,.14,g),x=mix(.40,.46,g);reach(p,'f',x,y);return reach(p,'n',x-.06,y-.05)},
 plant:t=>{const g=ss(45.1,45.5,t),e=ss(45.95,46.2,t),c=bump(45.7,45.75,45.8,45.92,t),p=set(S0,{...KN,hy:.40-.02*c,lean:mix(16,44,g),head:mix(16,8,g)}),y=mix(mix(.76,.14-.06*c,g),.34,e);reach(p,'f',.47,y);return reach(p,'n',.41,y-.02)},
 watch:t=>{const v=Math.abs(V(t)),p=walk(t,{lean:0}),k=1-ss(.05,.5,v),o=bump(48.0,48.25,48.95,49.7,t),f=bump(48.0,48.3,48.75,49.05,t),l=ss(48.95,49.4,t);p[2]=mix(4,12,f)-8*l*(1-ss(50,50.4,t));p[3]=mix(14,8,f);const q=[...p];reach(q,'n',mix(.36,.50,f),mix(.90,.62,f)+.012*sin(t*23)*f);reach(q,'f',mix(.44,.56,f),mix(1.02,.80,f)+.012*sin(t*21)*f);for(const i of[4,5,6,7])p[i]=mix(p[i],q[i],o);return p},
 home:t=>{const p=walk(t,{lean:3});p[3]=-6;return p}};
const CLIPS=[[0,Z.split],[2.25,Z.dash,.2],[3.0,Z.shield,.42],[7.0,Z.dash,.5],[9.25,Z.pull,.3],[11.3,Z.seat,.10],[12.3,walk,.45],[12.8,Z.grab,.25],[13.45,Z.carry,.25],[14.9,Z.stack,.22],[15.98,Z.brace,.14],[16.62,Z.stack,.14],[17.58,Z.brace,.14],[18.27,Z.stack,.14],[19.23,Z.brace,.14],[20.2,Z.tired,.4],[20.72,Z.gohome,.3],[22.25,Z.dash,.18],[22.9,Z.under,.2],[25.2,Z.hold,.35],[29.61,Z.torn,.12],[40.8,Z.rise,.1],[40.85,walk,.45],[41.2,Z.thank,.35],[41.95,walk,.35],[43.15,Z.find,.45],[44.7,Z.plant,.4],[46.2,Z.watch,.5],[50.35,Z.home,.3]];
export function pose(t){const x=X(t),b=(...a)=>bump(...a,t);let p,y=gy(x);if(inAir(t)){const q=place(t);p=q.p;y=q.y}else p=act(CLIPS,t);if(t>29.62&&t<30.4)y=gy(x)+.35*ss(29.62,30.1,t);
 const B=full(p,x,y,facing(t),t);B.wide=Math.max(.62,B.wide);B.glow=glow(t);B.col='hero';B.heart=1;B.sc=1;
 B.gasp=Math.max(b(.0,.05,.9,1.1)*.8,b(1.5,1.7,2.3,2.5),b(11.3,11.4,11.7,11.9),b(22.05,22.15,22.8,23)*.8,b(29.58,29.63,30.3,30.4),jolt(t)*.9,b(32.2,32.28,32.9,33.3)*.8,b(32.6,33.0,36.2,36.6)*.35,b(36.9,37,37.6,38)*.8,b(48.0,48.1,48.5,48.75)*.7);
 B.grit=Math.max(b(1.05,1.2,1.5,1.6),b(3.9,4.15,5.4,5.8),b(9.7,9.9,11.2,11.3),b(16.05,16.15,16.6,16.8),b(17.65,17.75,18.25,18.45),b(19.3,19.4,20.1,20.4),b(23.05,23.15,23.6,23.8)*.8,b(26.1,26.4,28.45,28.7),b(29.38,29.42,29.55,29.58),b(39.6,39.7,40.6,40.8)*.8);
 B.grin=Math.max(b(6.5,6.8,7.4,7.9),b(28.85,29.0,29.28,29.38)*.35,b(46.9,47.4,47.85,48)*.7,ss(49.6,50.0,t));
 B.s=Math.max(b(0,.05,3.0,3.3)*.35,b(11.6,11.8,12.3,12.6)*.25,b(20.3,20.6,20.8,21.1)*.35,b(22.2,22.4,25.3,25.8)*.6,b(26,26.4,28.5,28.8)*.45,b(29.55,29.6,30.3,30.5)*.5,b(31,31.1,32.2,32.35)*.8,b(40.9,41.3,43.4,44.2)*.55,b(48,48.1,48.9,49.3)*.45);
 B.set=Math.max(b(3.4,3.7,5.6,6.2)*.45,b(9.6,9.8,11.2,11.4)*.5,b(15.3,15.5,20,20.4)*.55);
 B.blink=Math.max(...[3.0,6.4,8.6,12.15,14.2,21.2,23.9,25.6,28.95,33.6,38.5,40.9,43.2,44.9,46.5,47.3,50.1,51.5].map(q=>1-ss(0,.07,Math.abs(t-q))),b(41.5,41.65,41.9,42.05)*.9,b(24.95,25.05,25.15,25.3)*.8,b(30.4,30.5,32.0,32.15)*.8);return B}
export const glow=t=>T_([0,1.1],[4.2,1.15],[4.35,1.5],[5.2,1.15],[7,1.2],[12,1.0],[16,1.0],[19,.92],[20.6,.78],[21.5,.95],[23,.8],[25,.62],[28.4,.55],[29.05,.85],[29.5,.6],[30,.3],[30.4,.10],[31.0,.14],[32.1,.12],[32.25,.55],[32.7,.34],[33.2,.5],[33.5,1.2],[36.8,1.2],[37,1.5],[39,1.2],[42,.9],[44.2,1.15],[47,1.15],[50,1.3],[60,1.3])(t)+.05*(t>30.4&&t<33.2?Math.max(0,sin(t*5))**4*2.4:0);
export const reachPx=T_([0,860],[3.5,760],[8,900],[12,900],[16,800],[20,780],[21.5,900],[25,820],[28.5,540],[29.6,560],[30.4,300],[33.2,330],[34.2,900],[37,980],[40,900],[43,1000],[47,1500],[60,1900]);
// ---- camera. dn = pixels the camera has gone down
const CX_=T_([0,.90],[1.6,.88],[2.4,1.0],[3.4,1.85],[6.6,1.85],[7.6,1.55],[9.3,-.42],[12.2,-.42],[13.4,.30],[15.1,1.52],[20.4,1.55],[21.6,2.15],[22.6,2.10],[23.8,1.80],[25.2,1.68],[26.2,1.30],[29.5,1.28],[30.15,.2],[30.38,.1],[30.4,-.95],[31.0,-.97],[31.7,-1.45],[32.2,-2.02],[33.2,-2.02],[34.1,-1.0],[35.4,-.62],[36.2,-.66],[37.0,-1.02],[39.2,-1.02],[40.6,-.75],[41.9,-.45],[43.4,1.25],[44.4,1.35],[46.1,1.12],[47.4,.86],[50.4,.86],[52.3,1.85],[54,1.93]),CZ=T_([0,305],[2.6,300],[3.7,405],[6.6,412],[7.6,300],[9.3,325],[9.8,335],[12.2,335],[13.4,275],[15.1,252],[20.4,250],[21.6,248],[22.6,250],[24.2,268],[25.4,258],[28.5,252],[29.5,262],[30.38,262],[30.4,540],[33.2,570],[34.1,330],[35.4,250],[37.0,240],[39.2,236],[40.6,300],[41.9,305],[43.4,300],[44.4,345],[46.1,345],[47.4,285],[50.4,285],[52.9,268],[54,266]);
const DN=T_([0,0],[30.38,0],[30.4,430],[33.2,430],[34.1,260],[34.4,380],[35.75,1130],[36.1,1130],[36.95,560],[39.2,560],[40.5,0],[60,0]);
export const cam=t=>{const j=t<30.4?Math.min(t,30.38):t,sq=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r):0,s=sq(E.hit,.022,7)+sq(E.snap,.040,6)*(t<30.4)+sq(E.grip,.012,9)+sq(E.slip+.32,.014,9)+sq(E.drop,.030,6),z=CZ(j),dn=DN(j);return{x:CX_(j)+s*sin(t*83),z,dn:dn+s*z*sin(t*71+1),y:(243-dn)/z}};
export const rootRun=t=>ss(33.15,34.15,t),sect=t=>ss(33.75,34.25,t)*(1-ss(39.45,40.3,t)),run=t=>T_([0,0],[34.0,0],[34.6,.30],[35.6,.86],[36.0,1],[60,1])(t),rootDim=t=>1-ss(39.2,40.2,t);
export const dark=t=>Math.max(bump(29.86,30.14,31.0,31.45,t)),mask=t=>t<30.3?0:1-ss(33.2,34.2,t);
export const FLY=[[29.55,41.0]],HELD=[],SOLID=[],ground=x=>gy(x),QUIET=[[30.42,31.12]],FASTARM=[[2.2,3.4],[11.28,11.7],[15,20.3],[29.5,30.5]];
export const scarf=()=>rope(pose,END,{n:16,l:.075,wind:t=>cl(.12+storm(t)*.72,0,1.15)*(t>30.4&&t<31.5?.35:t>31.5&&t<33.4?1.9:1),len:()=>1.08,hold:()=>null,ground:x=>x<EDGE-.02?-9:gy(x)});
export const handOf=(P,w)=>{const h=hand(P.raw,w);return[P.X+P.dir*h[0],P.Y+h[1]]};
// ---- the few words: [words, from, to, height on the picture]
export const WORDS=[['He could only save one.',.9,3.5,850],['He took every storm for it.',16.9,20.1,500],['It never learned to stand.',22.7,25.5,470],['This one faced them all.',37.1,39.6,330],['Stepping back is love, too.',49.3,60,410]];

// Moving test of the quest look: he runs from a wall of sand, leaps off the great dune and slides into the quiet. Metres, y up.
import {full,set,S0,hand,world,neck,reach,track,ss,mix,cl,gait as step,U} from '../../kit/flat2d/people.js';import {ropes as scarf} from '../../kit/flat2d/scarf.js';export {ss,mix,cl,U,world,hand,neck};
const A=.056,D=Math.PI/180,PI=Math.PI,sin=Math.sin,cos=Math.cos,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));export const bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=9.1,E={look:.55,hit:1.45,leap:3.42,land:4.02,deep:4.9,out:6.4,stop:7.7};
const SP=track([[0,1],[3.35,1],[3.5,.5],[3.95,.5],[4.12,1],[9.2,1]]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
const V=track([[0,3.1],[1.1,3.1],[1.7,1.7],[2.6,1.75],[3.1,2.7],[3.42,4.2],[4.0,4.6],[4.6,6.7],[5.5,7.4],[6.2,6.0],[6.9,3.0],[7.6,.5],[7.9,0],[20,0]]),S=600,ac=[0];for(let i=1;i<=12*S;i++)ac.push(ac[i-1]+V((i-.5)/S)/S);
export const X=t=>{const i=Math.max(0,t)*S,a=i|0;return mix(ac[a],ac[a+1],i-a)},CR=X(E.leap)+.25,DROP=10.5,LEN=X(6.7)-CR;
export const G=x=>{const u=x-CR,up=2.4*Math.exp(-((u/7.5)**2))*(u<0?1:0)+(u>=0?2.4:0)+.10*sin(x*.8)*ss(0,-3,u);if(u<0)return up;const k=cl(u/LEN);return 2.4-DROP*(k*k*(3-2*k)*.72+.28*(1-(1-k)**2.2))+.05*sin(x*.9)*ss(LEN,LEN+3,u)};
export const slope=x=>(G(x+.12)-G(x-.12))/.24;
function run(t){const x=X(t),p=step(x,.8,mix(.6,.44,cl((V(t)-1)/2)),0,.9);for(const i of[8,11])p[i+1]+=G(x+p[i])-G(x);const h=Math.min(0,G(x-.3)-G(x),G(x+.3)-G(x));p[1]+=h*.6;return p}
const onG=(t,p)=>{const x=X(t);for(const i of[8,11]){p[i+1]+=G(x+p[i])-G(x);p[i+2]+=Math.atan(slope(x+p[i]))/D}return p};
const Z={
 back:t=>{const p=run(t);p[2]=4;p[3]=-4;return p},
 guard:t=>{const p=run(t);p[2]=24+3*sin(t*9);p[3]=14;p[1]-=.05;reach(p,'n',.30,.98);return reach(p,'f',.34,1.06)},
 dash:t=>{const p=run(t);p[2]=26;p[3]=-10;return p},
 leap:t=>{const k=ss(E.leap,E.land,t);return set(S0,{hx:0,hy:.74,lean:mix(26,-6,k),head:mix(-22,2,k),ns:mix(-60,78,k),ne:20,fs:mix(150,124,k),fe:14,nx:mix(.44,.40,k),ny:mix(.46,.18,k),na:mix(24,-14,k),fx:mix(-.46,-.26,k),fy:mix(.40,.30,k),fa:-34})},
 surf:t=>{const x=X(t),a=Math.atan(slope(x)),w=sin(t*5.2),d=.10*Math.exp(-(t-E.land)*5),p=set(S0,{hx:-.10+.03*w,hy:.555-d+.02*sin(t*11),lean:-8+a/D*.22+6*w,head:4-a/D*.12-4*w,ns:-58-10*w,ne:18,fs:84+12*w,fe:16,nx:.40,fx:-.32});return onG(t,p)},
 rest:t=>onG(t,set(S0,{hy:.742+.008*sin(t*3),lean:3,head:mix(24,-10,ss(8.25,8.7,t)),ns:mix(16,4,ss(8.2,8.6,t)),ne:mix(96,14,ss(8.2,8.6,t)),fs:mix(20,8,ss(8.2,8.6,t)),fe:mix(100,16,ss(8.2,8.6,t)),nx:.12,fx:-.12}))};
const L=[[.35,1.25,.25,.3,Z.back],[1.2,2.85,.35,.35,Z.guard],[2.8,3.42,.3,.05,Z.dash],[3.40,4.03,.08,.10,Z.leap],[3.98,7.5,.12,.5,Z.surf],[7.35,20,.5,1,Z.rest]];
export const air=t=>{if(t<E.leap||t>E.land)return 0;const q=(t-E.leap)/(E.land-E.leap);return 4*1.0*q*(1-q)+.0};
export const FLY=[[E.leap,7.6]],SOLID=[],ground=x=>G(x),dir=t=>t>E.look&&t<1.12?1:1;
export const glow=t=>track([[0,1.15],[1.4,1.1],[2.0,.7],[2.9,.55],[3.4,.75],[4.0,1.2],[5.2,1.15],[7.2,.85],[8.2,.8],[8.8,1.0],[20,1]])(t);
export function pose(t){let p=run(t);for(const[a,b,i,o,f]of L){if(t<a||t>b+o)continue;p=lerp(p,f(t),ss(a,a+i,t)*(1-ss(b,b+o,t)))}
 const x=X(t),yb=t>E.leap&&t<E.land?mix(G(X(E.leap)),G(X(E.land)),(t-E.leap)/(E.land-E.leap)):G(x),B=full(p,x,yb+air(t),1,t),b=(...a)=>bump(...a,t);B.glow=glow(t);B.col='hero';B.heart=1;B.s=b(1.9,2.3,2.8,3.0)*.4+b(7.7,7.9,8.3,8.6)*.3;B.set=Math.max(b(1.5,1.7,3.5,3.9),b(0,.1,.3,.5)*.3);B.grit=b(1.7,1.9,2.7,2.9);B.gasp=Math.max(b(.6,.75,1.35,1.5),b(3.5,3.6,4.0,4.2)*.7);B.grin=b(4.3,4.6,6.9,7.4)+ss(8.7,8.95,t);B.blink=Math.max(...[.3,5.6,7.6,8.55].map(q=>1-ss(0,.07,Math.abs(t-q))),b(1.9,2.1,2.5,2.7)*.5);return B}
// the wall of sand: where its front is
export const front=track([[0,X(0)-7.5],[.8,X(.8)-5],[1.5,X(1.5)-.2],[2.1,X(2.1)+3.2],[2.9,X(2.9)+4.2],[3.5,X(3.5)+1.6],[4.2,CR+2.6],[5.2,CR+5.6],[6.4,CR+7.4],[8,CR+7.8],[20,CR+7.8]]),storm=t=>1-ss(5.6,8.0,t),inside=t=>bump(1.35,1.9,3.15,3.75,t);
export const wind=t=>-(.35+1.2*bump(1.2,1.7,3.3,4.0,t))*(1-ss(4,5,t));                 // from behind
export const ropes=()=>scarf(pose,END,{wind,ground:x=>G(x)});
const cx=track([[0,-.6],[.8,-.9],[1.6,.1],[3.0,1.2],[3.6,1.3],[4.4,1.3],[5.4,1.45],[6.6,1.15],[7.8,.7],[20,.6]]),zm=track([[0,205],[.9,188],[1.8,225],[2.8,240],[3.4,200],[4.0,158],[5.0,128],[5.8,126],[6.8,158],[7.8,205],[9.1,218],[20,218]]),cy=track([[0,.9],[1,1.3],[2,.7],[3.4,.6],[4.0,.2],[5.2,-1.2],[6.4,-.2],[7.6,.6],[20,.75]]);
const GS=x=>{let s=0;for(let i=-6;i<=6;i++)s+=G(x+i*.32);return s/13};
export const cam=t=>{const sh=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r):0,s=sh(E.land,.10,6)+.012*inside(t);return{x:X(t)+cx(t)+s*sin(t*90),y:GS(X(t))+air(t)*.45+cy(t)+s*sin(t*77),z:zm(t)}};
export const CRF=20;                                                                     // many small grains: a lighter file

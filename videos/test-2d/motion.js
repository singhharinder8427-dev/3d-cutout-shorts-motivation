// 2D test: he runs, the wind of a giant fan stops him, he throws a steel bar into it. Metres, y up, ground at 0.
import {gait,full,reach,set,S0,hand,world,neck,track,ss,mix,cl,U} from '../../kit/flat2d/people.js';export {ss,mix,cl,U,world,hand,neck};
export const FPS=30;const SP=track([[0,1],[3.95,1],[4.08,.3],[4.34,.3],[4.6,1],[6.3,1]]),W=[0];while(W[W.length-1]<6.05)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);export const NF=(W.length-1)>>2,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)};
export const FAN=7.35,BAR=5.42,HIT=4.17,THROW=4.03;
const V=track([[0,2.4],[1.35,2.4],[1.85,.62],[2.9,.5],[3.3,0],[4.42,0],[4.95,2.7],[7,2.7]]),S=600,ac=[0];for(let i=1;i<=7*S;i++)ac.push(ac[i-1]+V((i-.5)/S)/S);
export const X=t=>{const i=Math.max(0,t)*S,a=i|0;return mix(ac[a],ac[a+1],i-a)};
export const wind=t=>ss(1.25,1.75,t)*(1-ss(HIT,HIT+.22,t));
export const glow=t=>track([[0,1],[1.3,1],[2.2,.55],[3.2,.42],[3.8,.6],[4.17,1.35],[4.5,1.15],[6.3,1.1]])(t)+wind(t)*(.13*Math.sin(t*37)*Math.sin(t*13));
const lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
export function pose(t){const x=X(t),v=cl(V(t)/2.4),w=wind(t);let p=gait(x,.8,mix(.62,.44,v),.35,1);
 const guard=[...p];guard[2]=30+2.5*Math.sin(t*9);guard[3]=-6;guard[4]=62;guard[5]=92;guard[6]=88;guard[7]=54;guard[1]-=.03;p=lerp(p,guard,w*(1-ss(3.2,3.4,t)));
 // the bar: grab, pull back, throw
 const g=ss(3.15,3.42,t),b=ss(3.55,3.9,t),h=ss(THROW-.09,THROW+.05,t),o=1-ss(4.42,4.7,t),A=.056;
 const grab=reach(set(S0,{hx:.02,hy:.64,lean:33,head:6,nx:.3,fx:-.34,fa:-14,fs:92,fe:50}),'n',.42,.62),back=reach(set(S0,{hx:-.14,hy:.67,lean:-13,head:2,nx:.36,na:4,fx:-.3,fs:74,fe:14}),'n',-.36,1.42),fire=reach(set(S0,{hx:.2,hy:.63,lean:38,head:-12,nx:.38,fx:-.42,fy:A+.07,fa:-42,fs:-34,fe:46}),'n',.80,.80);
 const act=lerp(lerp(grab,back,b),fire,h),k=g*o;for(const i of[8,9,10,11,12,13])act[i]=mix(p[i],act[i],i<11?ss(3.5,3.8,t)*o:ss(3.2,3.5,t)*o);p=lerp(p,act,k);
 const P=full(p,x,0,1,t);P.glow=glow(t);P.col='hero';P.heart=1;P.s=0;P.set=Math.max(ss(1.5,1.8,t)*(1-ss(4.4,4.8,t)),.15);P.grit=Math.max(ss(1.9,2.2,t)*(1-ss(3.2,3.4,t))*.8,ss(3.95,4,t)*(1-ss(4.3,4.45,t)));P.gasp=ss(1.3,1.42,t)*(1-ss(1.6,1.8,t));P.grin=ss(4.75,5.05,t);P.blink=Math.max(1-ss(0,.07,Math.abs(t-.8)),wind(t)*.45*(1-ss(3.1,3.4,t)));return P}
// where the bar is: stuck in the ground, in his hand, flying, stuck in the fan
export function bar(t){const P=pose(t),h=world(P,hand(P.raw,'n'));if(t<3.42)return[BAR,.52,mix(68,62,ss(3.3,3.42,t))];if(t<THROW)return[h[0]+.1,h[1],mix(62,-2,ss(3.45,3.9,t))];const a=world(pose(THROW),hand(pose(THROW).raw,'n')),k=cl((t-THROW)/(HIT-THROW)),j=t>HIT?Math.exp(-(t-HIT)*9)*Math.sin((t-HIT)*70)*7:0;return[mix(a[0]+.1,FAN-.12,k),mix(a[1],1.62,k)+.05*Math.sin(Math.PI*k),mix(-2,-7,k)+j]}
export const spin=t=>{const a=q=>q<HIT?13*q:13*HIT+1.0*(1-Math.exp(-(q-HIT)*22))-.28*ss(0,.12,q-HIT)*Math.exp(-(q-HIT)*4)*Math.cos((q-HIT)*30);return a(t)};
export function ropes(){const out=[[],[]],sub=8;[[.085,7,0],[.066,7,2]].forEach(([l,n,q],r)=>{let p,o,lx;for(let i=-24;i<6.2*30;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/30,t=Math.max(0,T),P=pose(t),k=neck(P),a=[k[0]-.075*Math.cos(P.lean),k[1]+.075*Math.sin(P.lean)-(r?.03:0)],h=1/30/sub;if(T<0)a[0]+=2.4*T;const v=lx===undefined?2.4:(a[0]-lx)/h;lx=a[0];if(!p){p=[...Array(n)].map((_,c)=>[a[0]-c*l,a[1]]);o=p.map(z=>[...z])}
  const w=wind(t);for(let c=1;c<n;c++){const dx=p[c][0]-o[c][0],dy=p[c][1]-o[c][1];o[c]=[...p[c]];const b=.9*cl(v/2.4,0,1.2)+1.5*w,wx=-3.3*b+Math.sin(T*9+c)*.5*b,wy=.9*b+Math.sin(T*(15+9*w)-c*1.1+q)*2.6*b;p[c][0]+=dx*.965+wx*3*h*h;p[c][1]+=dy*.965+(-7+wy*7)*h*h}
  p[0]=a;for(let it=0;it<14;it++)for(let c=1;c<n;c++){const dx=p[c][0]-p[c-1][0],dy=p[c][1]-p[c-1][1],d=Math.hypot(dx,dy)||1e-6,e=(d-l)/d;if(c===1){p[c][0]-=dx*e;p[c][1]-=dy*e}else{p[c][0]-=dx*e/2;p[c][1]-=dy*e/2;p[c-1][0]+=dx*e/2;p[c-1][1]+=dy*e/2}}
  for(let c=1;c<n;c++){const L=k[0]-.1+(p[c][1]-k[1])*Math.tan(Math.min(P.lean,.7));if(p[c][0]>L)p[c][0]=mix(p[c][0],L,.6)}
  if(j===sub-1&&i>=0)out[r].push(p.map(z=>[...z]))}});return out}
const cx=track([[0,.35],[1.3,.3],[2.3,1.12],[3.3,1.24],[4.3,1.26],[4.8,1.1],[6.2,.4]]),zz=track([[0,395],[1.3,385],[2.3,278],[3.3,272],[3.98,275],[4.2,284],[4.7,280],[6.2,345]]);
export const cam=t=>{const s=t>HIT?Math.exp(-(t-HIT)*7)*.06:0,w=wind(t)*.006;return{x:X(t)+cx(t)+s*Math.sin(t*90)+w*Math.sin(t*51),y:.98+s*Math.sin(t*77+1)+w*Math.sin(t*43),z:zz(t)}};

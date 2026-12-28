// "Keep It Lit": one road, one shot. Metres, y up. Everything he hits is wrecked and he goes through the pieces.
import {C,act,full,reach,set,S0,hand,world,neck,knee,track,ss,mix,cl,U,TH,SH,FOOT} from '../../kit/flat2d/people.js';export {ss,mix,cl,U,world,hand,neck,C,full,set,S0,reach,track};
const A=.056,D=Math.PI/180,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),bump=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const FPS=30,END=38.6;
export const E={throw:4.86,hit:5.0,burst:5.62,vault:6.42,land:7.12,scroll:8.8,punch:11.2,smash:11.62,grab:13.2,yank:15.75,sit:18.55,close:19.0,rip:20.35,drop:22.95,slam:23.3,fall:23.5,bottom:24.72,out:24.95,spark:26.1,breath:27.2,catch:28.2,wall:32.05,give:35.55,text:36.3};
// slow motion on the big hits
const SP=track([[0,1],[4.75,1],[4.9,.4],[5.1,.4],[5.3,1],[6.35,1],[6.6,.62],[7.0,.7],[7.3,1.05],[8.9,1.1],[9.3,1.3],[10.4,1.25],[11.0,1],[11.15,.3],[11.4,.35],[11.7,.7],[12.1,1.05],[13.6,1.2],[15.1,1.2],[15.6,1],[18.8,1],[19.4,1.2],[20.2,1],[20.36,.45],[20.6,.5],[20.9,1],[31.85,1],[32.0,.33],[32.3,.45],[32.7,1],[33.3,1.25],[34.3,1.15],[35,1],[40,1]]),W=[0];while(W[W.length-1]<END)W.push(W[W.length-1]+SP(W[W.length-1])/FPS/4);
export const NF=Math.floor((W.length-1)/4),DUR=NF/FPS,story=f=>{const i=Math.min(W.length-1.001,f*4),a=i|0;return mix(W[a],W[a+1],i-a)},film=t=>{let a=0,b=W.length-1;while(b-a>1){const m=(a+b)>>1;W[m]<t?a=m:b=m}return a/4/FPS};
const RUN=.8,V=track([[0,2.5],[2.2,2.5],[2.75,.65],[3.7,.5],[4.05,0],[5.45,0],[6.05,3.1],[7.4,3.3],[7.9,2.6],[8.75,0],[11.25,0],[11.7,3.0],[12.7,2.8],[13.3,.75],[15.2,.42],[15.5,0],[16.0,0],[16.5,2.9],[17.5,2.7],[18.1,0],[20.75,0],[21.2,3.0],[22.5,2.9],[23.05,0],[28.75,0],[29.35,2.9],[31.8,3.3],[33.2,3.1],[34.25,0],[60,0]]);
const S=600,ac=[0];for(let i=1;i<=40*S;i++)ac.push(ac[i-1]+V((i-.5)/S)/S);const X0=t=>{const i=Math.max(0,Math.min(t,39.9))*S,a=i|0;return mix(ac[a],ac[a+1],i-a)};
export const X=t=>X0(t);
// places, all found from where he is at that moment
export const P={fan:X0(E.hit)+2.35,bar:X0(4.1)+.42,phone:X0(E.punch)+.78,chair:X0(18.4)+.05,weight:X0(23.2)+1.75,stair:X0(29.3)+.6,wall:X0(E.wall)+.42,child:X0(34.4)+.98,end:X0(34.4)+2.3};
export const LOW=-7,RISE=.36,NS=9,PH=.35,foX=n=>(n+.5-PH)*RUN-.05,n0=Math.ceil((P.stair+.05)/RUN-.5+PH),TOP=LOW+RISE*NS;
export const G=x=>x<foX(n0)-.35?LOW:Math.min(TOP,LOW+RISE*(1+Math.floor((x-foX(n0)+.35)/RUN)));
const level=t=>t<E.fall?0:t<28.8?Math.max(LOW,-4.9*1.0*(t-E.fall)**2):null;
const base=(t,x)=>{const l=level(t);if(l!==null)return l;return LOW+RISE*cl((x-foX(n0)+.4)/RUN,0,NS)};
const jump=t=>{for(const[a,b,h]of[[E.vault,E.land,.62],[16.62,17.12,.42],[17.98,18.5,.46]])if(t>a&&t<b){const q=(t-a)/(b-a);return 4*h*q*(1-q)}return 0};
function gait(t){const x=X(t),v=cl(V(t)/2.6),u=x/RUN+PH,duty=mix(.62,.44,v),b=base(t,x),gy=q=>t<28.8?0:G(q)-b;
 const f=o=>{const c=(u-o)/2,k=Math.floor(c),p=c-k,j=2*k+o,Q=n=>foX(n),roll=(n,h)=>{const a=h*50*D,tx=Q(n)+FOOT;return[tx-Math.cos(a)*FOOT-x,A+Math.sin(a)*FOOT+gy(Q(n)),-a/D]};if(p<duty)return[...roll(j,ss(duty*.55,duty,p)),p];const q=(p-duty)/(1-duty),s=roll(j,1),e=ss(-.05,1,q),en=A+gy(Q(j+2));return[mix(s[0],Q(j+2)-x,e),mix(s[1],en,ss(0,.72,q))+(.12+.1*v)*Math.sin(Math.PI*q**.85)**1.1,mix(s[2],0,ss(.3,.92,q)),p]};
 const N=f(0),F=f(1),R=(TH+SH)*.985;let hy=mix(.745,.69,v)+.03*v*Math.abs(Math.sin(Math.PI*(u-.35)));for(const q of[N,F])if(q[3]<duty)hy=Math.min(hy,q[1]+Math.sqrt(Math.max(.05,R*R-q[0]*q[0])));
 const am=mix(4,42,v),a=q=>{const w=q*6.283;return[-am*Math.cos(w)-5*v,mix(14,80,v)+14*v*Math.cos(w+3.1)]},n=a(N[3]),g=a(F[3]);return[0,hy,mix(2,15,v),-3*v,n[0],n[1],g[0],g[1],N[0],N[1],N[2],F[0],F[1],F[2]]}
const Z={
 guard:t=>set(S0,{hx:0,hy:.655,lean:30+2.5*Math.sin(t*9),head:-6,ns:62,ne:92,fs:88,fe:54}),
 grab:t=>reach(set(S0,{hx:.02,hy:.64,lean:33,head:6,nx:.3,fx:-.34,fa:-14,fs:92,fe:50}),'n',.42,.62),
 back:t=>reach(set(S0,{hx:-.14,hy:.67,lean:-13,head:2,nx:.36,na:4,fx:-.3,fs:74,fe:14}),'n',-.36,1.42),
 fire:t=>reach(set(S0,{hx:.2,hy:.63,lean:38,head:-12,nx:.38,fx:-.42,fy:A+.07,fa:-42,fs:-34,fe:46}),'n',.80,.80),
 leap:t=>set(S0,{hx:0,hy:.80,lean:20,head:-6,ns:-52,ne:84,fs:62,fe:74,nx:.52,ny:.40,na:12,fx:-.52,fy:.52,fa:-52}),
 stare:t=>set(S0,{hy:.735,lean:5,head:-15,ns:2,ne:8,fs:1,fe:7,nx:.07,fx:-.08}),
 sag:t=>set(S0,{hy:.70,lean:13,head:-6,ns:3,ne:5,fs:1,fe:5,nx:.07,fx:-.08}),
 cock:t=>set(S0,{hx:-.12,hy:.66,lean:-9,head:6,ns:-68,ne:112,fs:78,fe:40,nx:.32,fx:-.28}),
 punch:t=>set(S0,{hx:.16,hy:.655,lean:24,head:-6,ns:91,ne:1,fs:-50,fe:96,nx:.42,fx:-.42,fy:A+.07,fa:-38}),
 haul:t=>set(S0,{hx:.12,hy:.60+.012*Math.sin(t*15),lean:42+3*Math.sin(t*4.4),head:-8,ns:-58+4*Math.sin(t*7),ne:14,fs:66,fe:76}),
 plant:t=>set(S0,{hx:-.05,hy:.58,lean:30,head:4,ns:-20,ne:30,fs:40,fe:60,nx:.30,fx:-.34}),
 yank:t=>set(S0,{hx:.10,hy:.64,lean:26,head:-14,ns:70,ne:60,fs:88,fe:40,nx:.36,fx:-.36,fa:-20}),
 seat:t=>set(S0,{hx:-.20,hy:.70,lean:-33+1.2*Math.sin(t*2),head:14,ns:24,ne:58,fs:150,fe:96,nx:.50,ny:.72,na:58,fx:.46,fy:.68,fa:62}),
 sink:t=>set(S0,{hx:-.20,hy:.60,lean:-38,head:32,ns:26,ne:26,fs:40,fe:30,nx:.50,ny:.60,na:70,fx:.46,fy:.57,fa:72}),
 star:t=>set(S0,{hx:0,hy:.82,lean:0,head:-14,ns:118,ne:16,fs:-118+0,fe:-0+10,nx:.30,fx:-.30,na:-10,fa:-10}),
 brake:t=>set(S0,{hx:-.16,hy:.62,lean:-19,head:-12,ns:70,ne:60,fs:84,fe:50,nx:.34,na:10,fx:.05}),
 tumble:t=>set(S0,{hx:0,hy:.55,lean:-34-26*(t-E.fall),head:-14,ns:128+26*Math.sin(t*15),ne:18,fs:150+26*Math.sin(t*15+2),fe:14,nx:.42+.14*Math.sin(t*13),ny:.42,na:30,fx:.18-.16*Math.sin(t*13),fy:.12,fa:10}),
 lie:t=>set(S0,{hx:0,hy:.14,lean:84,head:2,ns:60,ne:30,fs:98,fe:2,nx:-.72,ny:.1,na:-62,fx:-.71,fy:.105,fa:-62}),
 cup:t=>{const p=set(S0,{hx:-.02,hy:.43,lean:27,head:24,nx:.24,fx:-.36,fy:.115,fa:-58});reach(p,'n',.40,.70+.006*Math.sin(t*9));return reach(p,'f',.45,.74)},
 blow:t=>{const p=set(S0,{hx:-.02,hy:.43,lean:30,head:30,nx:.24,fx:-.36,fy:.115,fa:-58});reach(p,'n',.40,.76);return reach(p,'f',.45,.80)},
 rise:t=>set(S0,{hy:.76,lean:-9,head:-14,ns:-30,ne:24,fs:-22,fe:20,nx:.14,fx:-.14}),
 ram:t=>set(S0,{hx:.05,hy:.68,lean:32,head:6,ns:78,ne:96,fs:86,fe:84}),
 give:t=>{const p=set(S0,{hx:-.05,hy:.435,lean:20,head:10,nx:.24,fx:-.36,fy:.115,fa:-58});reach(p,'n',.02,.70);return reach(p,'f',.62,.56)},
 hug:t=>{const p=set(S0,{hx:-.05,hy:.435,lean:14,head:8,nx:.24,fx:-.36,fy:.115,fa:-58});reach(p,'n',.44,.50);return reach(p,'f',.66,.58)}};
// [from, to, fade in, fade out, clip, legs from the clip too]
const L=[[2.3,4.05,.4,.25,Z.guard,0],[3.95,4.32,.25,.2,Z.grab,1],[4.3,4.82,.3,.08,Z.back,1],[4.78,5.5,.09,.35,Z.fire,1],[E.vault-.08,E.land-.06,.16,.2,Z.leap,1],[8.65,9.6,.35,.6,Z.stare,1],[9.5,10.75,.8,.3,Z.sag,1],[10.7,11.14,.3,.07,Z.cock,1],[11.12,11.6,.07,.2,Z.punch,1],[11.55,12.2,.18,.3,Z.ram,0],
 [13.15,15.35,.25,.25,Z.haul,0],[15.2,15.72,.3,.1,Z.plant,1],[15.68,16.2,.1,.35,Z.yank,1],[16.58,17.1,.12,.2,Z.leap,1],[18.0,19.2,.38,.6,Z.seat,1],[19.1,20.32,.8,.08,Z.sink,1],[20.28,20.85,.08,.3,Z.star,1],[22.75,23.55,.2,.15,Z.brake,1],[23.5,24.72,.15,.08,Z.tumble,1],[24.68,26.75,.1,.6,Z.lie,1],[26.6,27.35,.6,.4,Z.cup,1],[27.2,28.25,.5,.35,Z.blow,1],[28.2,28.95,.4,.35,Z.rise,1],[31.7,32.6,.25,.35,Z.ram,0],[34.35,35.4,.6,.45,Z.give,1],[35.2,60,.6,1,Z.hug,1]];
export const wind=t=>bump(2.0,2.6,E.hit,E.hit+.3,t),dir=track([[0,1],[18.02,1],[18.2,-1],[20.5,-1],[20.68,1],[60,1]]);
export const glow=t=>track([[0,1],[2.1,1],[3,.55],[4,.42],[4.7,.6],[5.0,1.2],[5.62,1.4],[6.4,1.1],[8.4,1],[9.4,.6],[10.5,.22],[10.8,.35],[11.2,1.3],[11.8,1.15],[13.1,1],[14.6,.6],[15.5,.5],[15.78,1.25],[16.5,1.05],[18.4,1],[19.3,.55],[20.2,.2],[20.36,1.45],[21,1.1],[23.1,1],[24.6,.85],[24.72,.5],[24.95,0],[26.1,0],[26.4,.10],[27.2,.13],[27.9,.24],[28.15,.35],[28.4,1.5],[29.2,1.25],[31.9,1.35],[32.1,1.7],[33.2,1.3],[35.4,1.15],[36,1.25],[60,1.2]])(t)+wind(t)*.12*Math.sin(t*37)*Math.sin(t*13)+(t>E.spark&&t<28?.02*Math.sin(t*23):0);
export const dark=t=>bump(24.75,25.05,27.6,28.5,t);
export function pose(t){let p=gait(t);for(const[a,b,i,o,f,legs]of L){if(t<a||t>b+o)continue;const k=ss(a,a+i,t)*(1-ss(b,b+o,t)),q=f(t);if(!legs)for(let n=8;n<14;n++)q[n]=p[n];p=lerp(p,q,k)}
 const x=X(t),b=base(t,x)+jump(t),B=full(p,x,b,dir(t),t);B.glow=Math.max(0,glow(t));B.col='hero';B.heart=1;
 B.s=Math.max(bump(9.6,10.4,10.7,10.95,t)*.8,bump(19.2,19.9,20.25,20.34,t)*.7,bump(24.9,25.1,27.8,28.3,t)*.6);B.set=Math.max(.15,bump(2.4,2.8,6.8,7.6,t),bump(10.75,11,12.2,12.8,t),bump(13.2,13.5,16.2,16.8,t),bump(20.25,20.32,21,21.6,t),bump(28.5,29,33,33.6,t))*(1-ss(33.5,34,t));
 B.grit=Math.max(bump(2.9,3.2,3.9,4.1,t)*.8,bump(4.8,4.84,5.2,5.5,t),bump(11.12,11.16,11.7,12,t),bump(13.5,13.8,16,16.3,t),bump(20.28,20.33,20.8,21.1,t),bump(31.8,31.95,32.5,32.9,t));B.gasp=Math.max(bump(2.1,2.25,2.5,2.7,t),bump(22.85,23,24.65,24.75,t),bump(27.3,27.6,28,28.2,t)*.35);B.grin=Math.max(bump(7.0,7.3,7.9,8.4,t),bump(16.6,16.9,17.4,17.9,t),bump(28.5,28.8,29.6,30.2,t),bump(32.7,33,33.8,34.2,t));
 B.blink=Math.max(...[.9,7.6,9.2,12.6,21.8,30.6,35.1,37.4].map(q=>1-ss(0,.07,Math.abs(t-q))),bump(2.4,2.8,3.9,4.1,t)*.45,bump(19.3,20.1,20.25,20.33,t)*.9,bump(24.7,24.78,26.5,26.9,t),bump(27.3,27.6,28.1,28.3,t)*.6);return B}
export function bar(t){const Q=pose(t),h=world(Q,hand(Q.raw,'n'));if(t<4.28)return[P.bar,.52,mix(68,62,ss(4.1,4.28,t))];if(t<E.throw)return[h[0]+.1,h[1],mix(62,-2,ss(4.3,4.7,t))];const q=pose(E.throw),a=world(q,hand(q.raw,'n')),k=cl((t-E.throw)/(E.hit-E.throw));return[mix(a[0]+.1,P.fan-.12,k),mix(a[1],1.62,k)+.05*Math.sin(Math.PI*k),mix(-2,-7,k)]}
export const spin=q=>q<E.hit?13*q:13*E.hit+.9*(1-Math.exp(-(q-E.hit)*18))+.25*Math.sin((q-E.hit)*46)*ss(0,.5,q-E.hit);
// grey people who hold him back
export const crew=[[-.98,1,0],[-1.42,.92,1.7],[-1.86,1.04,3.2]];
export function they(i,t){const[o,sc,q]=crew[i],rest=X0(E.grab)+o+(.05*i);let x=rest,p,dirn=1;if(t<12.6)p=C.sit(t,q);else if(t<E.yank){const g=E.grab+.12*i;x=t<g?rest:X(t)+o+.05*Math.sin(t*5+q);p=act([[0,t=>C.sit(t,q)],[12.75+.1*i,t=>set(S0,{hx:.04,hy:.66,lean:26,head:-6,ns:88,ne:14,fs:96,fe:8,nx:.2,fx:-.2}),.35],[g,t=>C.pull(t+q),.3]],t)}
 else{const u=t-E.yank-.05*i,f=X(E.yank)+o,go=ss(0,.42,u);x=f+(.95-.12*i)*go;p=act([[0,t=>C.pull(t+q)],[E.yank+.05*i,t=>set(S0,{hx:0,hy:.14,lean:82,head:-6+8*i,ns:[96,120,64][i],ne:6,fs:104,fe:4,nx:-.7,ny:.1,na:-62,fx:-.68,fy:.16,fa:-50}),.34]],t);const B=full(p,x,.28*Math.sin(Math.PI*cl(u/.42))+(i===1?.16*go:0),1,t);return{...B,sc,s:.3,gasp:1-ss(1,1.6,u),col:'shade',blink:0}}
 return{...full(p,x,0,dirn,t),sc,s:.2,set:t>12.9?.7:0,grit:t>13.4?.7:0,col:'shade',blink:0}}
export function child(t){const p=act([[0,t=>C.sit(t,1)],[35.0,t=>C.sitUp(t,1),.5],[36.4,t=>set(S0,{hy:.745,lean:-4,head:-14,ns:22,ne:70,fs:16,fe:60,nx:.08,fx:-.09}),.6]],t);return{...full(p,P.child,TOP,-1,t),sc:.66,col:'shade',s:.6*(1-ss(35.3,35.9,t)),gasp:bump(35.55,35.8,36.1,36.5,t)*.7,grin:ss(36.4,36.8,t),blink:1-ss(0,.07,Math.abs(t-37.2)),heart:ss(E.give,E.give+.5,t)*(1+.12*Math.sin(t*5)),hat:'beanie',lit:ss(E.give,E.give+.8,t)}}
export function ropes(){const out=[[],[]],sub=8;[[.085,7,0],[.066,7,2]].forEach(([l,n,q],r)=>{let p,o,lx,ly;for(let i=-24;i<(END+.3)*30;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/30,t=Math.max(0,T),B=pose(t),k=neck(B),a=[k[0]-B.dir*.075*Math.cos(B.lean),k[1]+.075*Math.sin(B.lean)-(r?.03:0)],h=1/30/sub;if(T<0)a[0]+=2.5*T;if(!p){p=[...Array(n)].map((_,c)=>[a[0]-c*l,a[1]]);o=p.map(z=>[...z]);lx=a[0]-2.5*h;ly=a[1]}
  const v=cl((a[0]-lx)/h,-4,4),vy=cl((a[1]-ly)/h,-9,5);lx=a[0];ly=a[1];const w=wind(t),fal=t>E.fall&&t<E.bottom?1:0;
  for(let c=1;c<n;c++){const dx=p[c][0]-o[c][0],dy=p[c][1]-o[c][1];o[c]=[...p[c]];const b=.9*v/2.4,B2=Math.abs(b)+1.5*w,wx=-3.3*(b+1.5*w)+Math.sin(T*9+c)*.5*B2,wy=.9*B2-vy*.55+Math.sin(T*(15+9*w)-c*1.1+q)*2.6*Math.min(2,B2+fal);p[c][0]+=dx*.965+wx*3*h*h;p[c][1]+=dy*.965+(-7+wy*7)*h*h}
  p[0]=a;const held=r===0?bump(E.grab,E.grab+.2,E.yank-.03,E.yank+.03,t):0,ht=held?(()=>{const m=they(0,t);return world(m,hand(m.raw,'f'))})():0;
  for(let it=0;it<14;it++){if(held){p[n-1][0]=mix(p[n-1][0],ht[0],held*.6);p[n-1][1]=mix(p[n-1][1],ht[1],held*.6)}for(let c=1;c<n;c++){const dx=p[c][0]-p[c-1][0],dy=p[c][1]-p[c-1][1],d=Math.hypot(dx,dy)||1e-6,L=held?l*1.25:l,e=(d-L)/d;if(c===1){p[c][0]-=dx*e;p[c][1]-=dy*e}else{p[c][0]-=dx*e/2;p[c][1]-=dy*e/2;p[c-1][0]+=dx*e/2;p[c-1][1]+=dy*e/2}}}
  const gy=t<E.fall?0:B.Y;for(let c=1;c<n;c++){p[c][1]=Math.max(p[c][1],gy+.03+.004*c);if(Math.abs(B.lean)<.95){const M=k[0]-B.dir*.1+(p[c][1]-k[1])*Math.tan(cl(B.lean,-.7,.7))*B.dir;if((p[c][0]-M)*B.dir>0)p[c][0]=mix(p[c][0],M,.6)}if(!w&&Math.abs(v)<.4&&!fal){const e=p[c][1]-(a[1]+.02);if(e>0)p[c][1]-=e*.22}}
  if(j===sub-1&&i>=0)out[r].push(p.map(z=>[...z]))}});return out}
const cx=track([[0,.35],[2.1,.3],[3,1.1],[4,1.24],[5.3,1.3],[6.3,1.15],[7.3,.5],[8.2,.6],[8.9,.95],[10.4,.62],[11.1,.85],[11.8,.6],[12.6,.1],[13.4,-.62],[15.4,-.66],[16.4,0],[17.2,.5],[18.2,.05],[20.2,-.02],[21,.2],[22.3,.7],[23.2,.95],[24.4,.5],[25,.35],[28,.25],[29,.3],[30.5,.6],[31.7,.95],[32.5,.6],[34,.55],[34.9,.48],[60,.48]]),zm=track([[0,392],[2.1,380],[3,286],[4,272],[5.4,268],[6.2,274],[7.2,318],[8.1,290],[9,250],[10.5,330],[11.1,300],[11.7,276],[12.7,310],[13.6,306],[15.4,322],[16.3,300],[17.4,318],[18.5,340],[20.1,420],[20.5,330],[21.5,318],[22.7,270],[23.4,255],[24.6,285],[26,470],[28,560],[28.5,430],[29.3,330],[31.5,275],[32.4,285],[33.6,300],[35.4,400],[36.4,372],[38.6,318]]);
export const cam=t=>{const sh=(q,a,r)=>t>q?a*Math.exp(-(t-q)*r):0,s=sh(E.hit,.05,8)+sh(E.burst,.10,6)+sh(11.2,.07,8)+sh(E.yank,.05,7)+sh(E.rip,.08,7)+sh(E.slam,.16,5)+sh(E.bottom,.10,7)+sh(E.wall,.12,6),w=wind(t)*.006,x=X(t),b=t<E.fall?0:t<28.8?Math.max(LOW,-4.9*Math.max(0,t-E.fall-.06)**2):base(t,x);return{x:x+cx(t)+s*Math.sin(t*90)+w*Math.sin(t*51),y:b+s*Math.sin(t*77+1)+w*Math.sin(t*43),z:zm(t)}};

// for tools/qa.mjs: his body may not be inside one of these while it is still whole [name, from x, to x, whole until]; he is in the air or falling at FLY
export const SOLID=[['fan',P.fan-.2,P.fan+.5,E.burst],['phone',P.phone+.12,P.phone+1.9,E.smash],['weight',P.weight-1,P.weight+1,E.slam+.12,E.slam-.1],['wall',P.wall+.05,P.wall+.7,E.wall+.05]],FLY=[[E.fall,E.bottom]],SEAT=[[17.95,20.95]],ground=(x,t,B)=>t<E.fall?0:t<28.8?B.Y:G(x),QUIET=[[E.bottom+.5,E.spark-.05]];
export const FASTARM=[[4.8,4.92]];

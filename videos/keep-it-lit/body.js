// "Nobody Claps for Foundations", the version without a voice: people, stones, tower, storm and camera in numbers. Metres, y up, ground at y = 0.
export const FPS=30,END=38,U=1/230,TH=84*U,SH=84*U,FOOT=30*U,A=.056;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;const D=Math.PI/180,sin=Math.sin,cos=Math.cos;
export const track=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]);m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],s=(t-K[i][0])/h,a=s*s*(3-2*s);return K[i][1]*(1-a)+K[i+1][1]*a+h*(m[i]*(s-2*s*s+s*s*s)+m[i+1]*(s*s*s-s*s))}};
const SPD=track([[0,1],[3.4,1],[4.2,1.4],[6.2,1.35],[7.5,1.25],[10,1.25],[10.4,1],[13,1],[13.4,.7],[14.2,.75],[14.6,1.05],[16.8,1.05],[17.4,.95],[19,1.05],[19.8,1.35],[22.6,1.35],[23.4,1],[24.6,1.1],[27.6,1.2],[28.4,1.35],[29.3,1.1],[32.8,1.1],[33.4,1],[35,1.2],[36.2,1],[38,1]]);
const WT=[0];while(WT[WT.length-1]<END-.45)WT.push(WT[WT.length-1]+SPD(WT[WT.length-1])/FPS/4);export const NF=Math.floor((WT.length-1)/4),DUR=NF/FPS;
export const story=f=>{const i=Math.min(WT.length-1.001,f*4),a=i|0;return mix(WT[a],WT[a+1],i-a)};export const film=t=>{let a=0,b=WT.length-1;while(b-a>1){const m=(a+b)>>1;WT[m]<t?a=m:b=m}return a/4/FPS};
// ---- places
export const PIT=[-2.9,-.5],DEEP=-9,ROW=.3,EDGE=3.6,SEA=-2.3,TW=[1.0,2.6],BR=.5,FLOOR=.14;
export const DIGP=1.55,STKP=1.55;
export const DIG0=.62,pitY=t=>-.72-.2*[1,2,3,4].reduce((s,k)=>s+ss(k*DIGP+.4,k*DIGP+.75,t+DIG0),0);                         // the hole gets deeper with every stab
export const level=t=>t<14.35?-5.4:mix(-5.4,0,ss(14.35,16.85,t)**.9);                        // top of the laid stones
export const rows=t=>t<5.9?2+.5*[1].filter(k=>t>=0).length:mix(4,22,ss(6.1,9.5,t));           // height of the tower, in rows
export const lit=y=>29.3+(y-DEEP)/-DEEP*3.7;                                                                  // when the light passes a row
// ---- a pose is 14 numbers, measured from the ground point under him, looking right
const S0=[0,.745,2,0, 5,14, 3,12, .08,A,0, -.09,A,0],set=(p,o)=>{const q=[...p],k={hx:0,hy:1,lean:2,head:3,ns:4,ne:5,fs:6,fe:7,nx:8,ny:9,na:10,fx:11,fy:12,fa:13};for(const i in o)q[k[i]]=o[i];return q};
const shoulder=(p,s)=>{const L=p[2]*D;return[p[0]+(sin(L)*107+cos(L)*s)*U,p[1]+(cos(L)*107-sin(L)*s)*U]};
const reach=(p,w,x,y)=>{const o=shoulder(p,w==='n'?-20:13),a=58*U,b=60*U,dx=x-o[0],dy=y-o[1],d=cl(Math.hypot(dx,dy),.06,a+b-1e-4),f=Math.atan2(dx,-dy),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1)),e=Math.PI-Math.acos(cl((a*a+b*b-d*d)/(2*a*b),-1,1)),i=w==='n'?4:6;p[i]=(f-q)/D;p[i+1]=e/D;return p};
export const hand=(p,w)=>{const o=shoulder(p,w==='n'?-20:13),i=w==='n'?4:6,s=p[i]*D,e=s+p[i+1]*D;return[o[0]+(sin(s)*58+sin(e)*60)*U,o[1]-(cos(s)*58+cos(e)*60)*U]};
const loopK=(K,ph)=>{ph=((ph%1)+1)%1;const n=K.length;let i=0;while(i<n-1&&ph>=K[i+1][0])i++;const a=K[i],b=i<n-1?K[i+1]:[1,...K[0].slice(1)],k=ss(a[0],b[0],ph);return a.slice(1).map((v,j)=>mix(v,b[j+1],k))};
const C={
 stand:(t,q=0)=>set(S0,{hy:.745+.006*sin(t*2.4+q),head:2*sin(t*1.1+q),ns:5+2*sin(t*1.7+q)}),
 // shovel: [phase, hip x,y, lean, head, top hand x,y, low hand x,y]
 dig:t=>{const[hx,hy,l,h,tx,ty,lx,ly]=loopK([[0,-.02,.72,0,-4,.10,1.02,.40,.86],[.2,.05,.68,20,8,.30,.92,.44,.56],[.36,.09,.61,30,16,.26,.78,.44,.42],[.5,.04,.60,26,12,.06,.60,.42,.46],[.66,-.03,.71,-2,-12,.12,.80,.42,1.10],[.8,-.03,.73,-6,-14,.14,.92,.40,1.28]],(t+DIG0)/DIGP);const p=set(S0,{hx,hy,lean:l,head:h,nx:.24,fx:-.24});reach(p,'f',tx,ty);return reach(p,'n',lx,ly)},
 stack:t=>{const[hx,hy,l,h,x,y]=loopK([[0,.08,.71,10,-8,.60,1.22],[.12,.07,.70,9,-4,.56,1.2],[.3,-.02,.72,0,4,.30,.8],[.46,.03,.52,38,14,.42,.36],[.6,.0,.6,20,2,.34,.55],[.82,-.05,.735,-8,-14,.26,1.36]],t/STKP);const p=set(S0,{hx,hy,lean:l,head:h,nx:.2,fx:-.2});reach(p,'f',x+.05,y+.06);return reach(p,'n',x-.06,y)},
 laugh:(t,q=0)=>{const b=Math.abs(sin(t*9+q));return set(S0,{hy:.70+.02*b,lean:-6+16*ss(-.4,.4,sin(t*2.1+q)),head:-12+8*b,ns:32,ne:104+8*b,fs:58+8*sin(t*2.1+q),fe:26,nx:.12,fx:-.13})},
 point:(t,q=0)=>{const b=Math.abs(sin(t*8+q));return set(S0,{hy:.72+.012*b,lean:12,head:8*b,ns:10,ne:112,fs:50+6*b,fe:6,nx:.12,fx:-.12})},
 cheer:(t,q=0)=>{const b=Math.max(0,sin(t*8.5+q));return set(S0,{hy:.72+.10*b,lean:-3,head:-16,ns:150+14*sin(t*8.5+q),ne:20,fs:158-12*sin(t*8.5+q),fe:16,nx:.12,fx:-.12,ny:A+.075*b,fy:A+.075*b,na:-14*b,fa:-14*b})},
 wave:t=>set(S0,{lean:-3,head:-4,fs:138+22*sin(t*9),fe:28,ns:-34,ne:80,nx:.13,fx:-.13}),
 look:(t,q=0)=>set(S0,{lean:16,head:12+3*sin(t*1.4+q),ns:20,ne:46,fs:6,fe:16,nx:.1,fx:-.1}),
 shrug:(t,q=0)=>{const k=ss(0,.25,t)*(1-ss(.95,1.2,t));return set(S0,{hy:.745+.012*k,head:14*k,lean:2-6*k,ns:mix(5,30,k),ne:mix(14,104,k),fs:mix(3,38,k),fe:mix(12,96,k)})},
 wipe:t=>set(S0,{lean:-4,head:-20,ns:52,ne:118+8*sin(t*9),fs:4,fe:14,nx:.16,fx:-.16}),
 open:t=>set(S0,{lean:-4,head:-8,ns:46,ne:26,fs:60,fe:20,nx:.13,fx:-.12}),
 droop:t=>set(S0,{hy:.725,lean:11,head:26,ns:2,ne:12,fs:0,fe:10}),
 wind:(t,q=0)=>set(S0,{hx:.02,hy:.67+.01*sin(t*13+q),lean:24+3*sin(t*5+q),head:-10,ns:78,ne:66,fs:20,fe:50,nx:.24,fx:-.3,fa:-8}),
 brace:t=>{const p=set(S0,{hx:-.16,hy:.62+.012*sin(t*17),lean:33+3*sin(t*3),head:8,nx:-.58,na:-14,fx:-.06});reach(p,'n',.44,.86);return reach(p,'f',.44,1.02)},
 splat:t=>set(S0,{hx:.06,hy:.70,lean:-20+10*ss(1.2,1.6,t),head:-22+16*ss(1.2,1.6,t),ns:mix(70,46,ss(1.1,1.4,t)),ne:mix(60,124,ss(1.1,1.4,t))+8*sin(t*22)*ss(1.3,1.4,t),fs:70,fe:30,nx:.16,fx:-.24}),
 shock:t=>set(S0,{hy:.70,lean:-12,head:-6,ns:70,ne:62,fs:80,fe:54,nx:.16,fx:-.2}),
 throwA:t=>set(S0,{hx:-.1,hy:.68,lean:-22,head:4,ns:-120,ne:26,fs:60,fe:30,nx:.26,fx:-.26}),
 throwB:t=>set(S0,{hx:.12,hy:.67,lean:26,head:-14,ns:96,ne:6,fs:78,fe:20,nx:.3,fx:-.3,fa:-16}),
 pull:t=>{const w=sin(t*7.5),p=set(S0,{hx:-.26,hy:.56+.02*w,lean:-27+5*w,head:20,nx:.26,na:4,fx:.02});reach(p,'n',.30+.09*w,.90);return reach(p,'f',.42-.09*w,.94)},
 carry:(x,o)=>{const p=gait(x,.44,.62,o);p[2]=-9;p[3]=10;p[1]-=.045;reach(p,'n',.33,.66);return reach(p,'f',.40,.68)},
 lay:k=>{const e=ss(0,1,k),p=set(S0,{hx:mix(0,-.14,e),hy:mix(.7,.36,e),lean:mix(-9,50,e),head:mix(10,12,e),nx:.12,fx:-.22,fa:-26*e,fy:A+.055*e});const x=mix(.33,.52,e),y=mix(.66,.02,e);reach(p,'n',x,y);return reach(p,'f',x+.07,y+.02)},
 press:t=>{const w=.02*sin(t*10),p=set(S0,{hx:-.12,hy:.34,lean:46,head:-12,nx:.12,fx:-.22,fa:-26,fy:A+.055});reach(p,'n',.56,.06+w);return reach(p,'f',-.02,.32)},
 lapse:t=>{const k=.5-.5*cos(t*11.5);return C.lay(k)},
 sit:(t,q=0)=>set(S0,{hx:0,hy:.135,lean:-5+1.2*sin(t*1.8+q),head:14,ns:42,ne:28,fs:46,fe:22,nx:.42,fx:.35}),
 sitUp:(t,q=0)=>set(S0,{hx:0,hy:.135,lean:-8,head:-26,ns:34,ne:22,fs:40,fe:18,nx:.42,fx:.35}),
 hang:t=>{const w=sin(t*5.2),p=set(S0,{hx:.02+.05*w,hy:.0,lean:-4-4*w,head:-22,nx:.10+.16*sin(t*8),ny:-.62,na:-60,fx:-.02-.16*sin(t*8+1),fy:-.64,fa:-60,fs:120+12*w,fe:18});return reach(p,'n',.16,.98)},
 hang2:t=>{const p=C.hang(t);reach(p,'f',.1,.92);return p},
 drag:t=>set(S0,{hx:0,hy:.14,lean:80,head:-34,ns:88,ne:4,fs:94,fe:2,nx:-.725,ny:.1,na:-62,fx:-.715,fy:.105,fa:-62}),
 kneel:t=>set(S0,{hx:-.02,hy:.40,lean:30,head:16,ns:24,ne:14,fs:30,fe:10,nx:.2,fx:-.34,fy:.1,fa:-58}),
 hold:t=>{const u=ss(35.5,36.3,t)-.35*ss(36.3,36.5,t)+.35*ss(36.5,36.8,t),p=set(S0,{lean:mix(4,-6,u),head:mix(0,-16,u),nx:.16,fx:-.15});reach(p,'f',mix(.16,.12,u),mix(.8,1.12,u));return reach(p,'n',mix(.36,.32,u),mix(.7,1.36,u))}
};
// walking and running: the foot stays where it lands; run = longer and calmer steps (M6)
function gait(x,RUN,duty,off=0,arms=1){const u=x/RUN+off,f=o=>{const c=(u-o)/2,k=Math.floor(c),p=c-k,j=2*k+o,X=n=>(n+.5-off)*RUN-.05-x,roll=(n,h)=>{const a=h*50*D,tx=X(n)+FOOT;return[tx-cos(a)*FOOT,A+sin(a)*FOOT,-a/D]};if(p<duty)return[...roll(j,ss(duty*.55,duty,p)),p];const q=(p-duty)/(1-duty),s=roll(j,1),e=ss(-.05,1,q);return[mix(s[0],X(j+2),e),mix(s[1],A,ss(0,.8,q))+(duty>.5?.07:.2)*sin(Math.PI*q**.85)**1.1,mix(s[2],0,ss(.3,.92,q)),p]};
 const N=f(0),F=f(1),run=duty<.5,R=(TH+SH)*.985;let hy=run?.69:.72;for(const q of[N,F])if(q[3]<duty)hy=Math.min(hy,q[1]+Math.sqrt(Math.max(.05,R*R-q[0]*q[0])));if(run)hy+=.03*Math.abs(sin(Math.PI*(u-.35)));
 const am=(run?42:20)*arms,a=q=>{const w=q*6.283;return[-am*cos(w)-(run?5:0),(run?80:18)+(run?14:8)*cos(w+3.1)]},n=a(N[3]),g=a(F[3]);return[0,hy,run?15:4,run?-3:0,n[0],n[1],g[0],g[1],N[0],N[1],N[2],F[0],F[1],F[2]]}
// ---- who does what, when. Clips melt into each other
const act=(L,t,b=.26)=>{let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const p=L[i][1](t);const w=L[i][2]??b;if(i&&t<L[i][0]+w){const q=L[i-1][1](t),k=ss(L[i][0],L[i][0]+w,t);return p.map((v,j)=>mix(q[j],v,k))}return p};
const HX=track([[0,-1.95],[6.2,-1.95],[10.9,-2.45],[12.45,-1.33],[14.3,-1.33],[16.9,-1.33],[17.3,-1.33],[24.6,-1.33],[25,-1.15],[27.9,-1.15],[28.5,-1.5],[34.2,-1.5],[35.2,-1.7],[38,-1.7]]);
const HY=t=>t<6.5?pitY(t):t<17.2?level(t)+(t>16.8?FLOOR*ss(16.8,17.05,t):0):FLOOR;
const HL=[[0,t=>C.dig(t)],[1.45,t=>C.shock(t),.2],[2.5,t=>C.wipe(t),.35],[3.45,t=>C.dig(t),.35],[8,t=>C.carry(HX(t)+2.45,0)],[12.45,t=>C.lay(ss(12.45,13.25,t)),.2],[13.4,t=>C.press(t)],[14.4,t=>C.lapse(t),.2],[16.85,t=>C.stand(t),.35],[17.6,t=>C.open(t),.35],[18.75,t=>C.droop(t),.5],[20.1,t=>C.wind(t),.5],[23.5,t=>C.shock(t),.25],[25.0,t=>C.throwA(t),.3],[25.55,t=>C.throwB(t),.16],[26.2,t=>C.pull(t),.25],[27.9,t=>C.sit(t),.55],[32.5,t=>C.sitUp(t),.5],[34.2,t=>C.stand(t),.7],[35.3,t=>C.hold(t),.4]];
const HDIR=track([[0,1],[17.0,1],[17.22,-1],[19.7,-1],[19.92,1],[28.3,1],[28.5,-1],[34.3,-1],[34.52,1],[38,1]]);
const NX=track([[0,.42],[.86,.42],[1.1,.56],[1.7,.56],[2.2,.05],[4.6,.05],[5.6,.42],[6,.42],[6.3,1.8],[10.9,1.8],[14,1.8],[14.01,.58],[23.5,.58],[23.75,.8],[24.55,EDGE+.05],[24.75,EDGE+.2],[26.35,EDGE+.2],[26.75,EDGE-.02],[27.75,-.1],[28.2,-.55],[28.8,-1.12],[34.4,-1.12],[35.3,-.6],[38,-.6]]);
const NY=t=>t<6?0:t<13.9?mix(0,rows(t)*BR,ss(6.05,6.3,t)):t<24.5?0:track([[24.5,0],[24.62,-.1],[24.95,-.98],[26.3,-.98],[26.62,-.35],[26.85,.02],[27.8,.02],[28.1,FLOOR],[38,FLOOR]])(t);
const NL=[[0,t=>C.stack(t+.35)],[.86,t=>C.splat(t),.1],[1.75,t=>C.laugh(t),.3],[4.6,t=>C.stand(t),.4],[6.4,t=>C.cheer(t)],[8.6,t=>C.wave(t)],[14,t=>C.brace(t),.01],[23.6,t=>gait(NX(t)-.58,.8,.42),.2],[24.55,t=>C.hang(t),.3],[26.2,t=>C.hang2(t),.2],[26.6,t=>C.drag(t),.3],[27.75,t=>C.kneel(t),.35],[28.35,t=>C.sit(t,2),.5],[32.7,t=>C.sitUp(t,2),.5],[34.4,t=>C.stand(t),.7],[35.5,t=>C.hold(t),.4]];
const NDIR=track([[0,1],[.80,1],[.90,-1],[4.7,-1],[4.95,1],[6.4,1],[6.6,-1],[13.9,-1],[14,1],[24.45,1],[24.62,-1],[28.0,-1],[28.25,1],[35.0,1],[35.2,-1],[38,-1]]);
const CR=[[-3.35,.95,'cap',0],[-2.62,1.05,'',1.7],[-1.95,.88,'bun',3.1],[-1.2,1.0,'beanie',4.4],[-.42,.92,'',5.2],[.2,1.04,'bun',.9]],TX=[-.62,-.02,.58,2.98,3.4,-1.25];
export function crowd(i,t){const[hx,sc,hat,q]=CR[i];let x=hx,z=-1.5-.12*(i%2),dir=x>-1.95?-1:1,p=S0,s=0,laugh=0,gasp=0,on=true;
 if(t<6.6){p=act([[0,t=>C.look(t,q)],[1.25+.1*i,t=>(i%2?C.laugh:C.point)(t,q)]],t);laugh=ss(1.2+.1*i,1.35+.1*i,t);gasp=ss(.86,.95,t)*(1-ss(1.15+.1*i,1.25+.1*i,t))}
 else if(t<14){x=TX[i];z=-1.25;dir=x<1.8?1:-1;p=C.cheer(t,q);laugh=1}
 else if(t<19.3+.1*i){const go=18.6+.12*i,w=(t-go)*.95;p=act([[14,t=>C.look(t,q)],[17.7+.1*i,t=>C.shrug(t-17.7-.1*i)]],t,.3);s=.3;if(t>go){dir=-1;x=hx-Math.max(0,w);p=act([[0,t=>C.stand(t,q)],[go,t=>gait(Math.max(0,w),.55,.6,q)]],t)}}
 else if(t<22.6){const t0=19.3+.1*i,x0=hx-.95*(19.3-18.6-.02*i),v=(t-t0);dir=-1;const d=2.35*Math.max(0,v-.12*(1-Math.exp(-v*6)));x=x0-d;p=gait(d+.665,.8,.43,q);s=.6;gasp=.8}
 else if(t<34.2)on=false;else{const stop=[-3.55,-4.3,-3.0,-3.9,-5.0,-4.65][i],from=stop-3.4,d=cl((t-34.2)*1.25,0,3.4);x=from+d;z=-1.5-.12*(i%2);dir=1;p=act([[0,t=>gait(d,.55,.6,q)],[34.2+3.4/1.25,t=>(i%2?C.cheer:C.stand)(t,q)]],t,.35);laugh=.7}
 return{...full(p,x,0,dir,t),z,sc,hat,s,grin:laugh>.5?1:0,gasp,on,col:'white',heart:t>34?ss(35.1+.18*i,35.8+.18*i,t):0,blink:blinkAt(t,q)}}
const blinkAt=(t,q)=>{const p=((t*.31+q*.37)%1+1)%1;return 1-ss(0,.018,Math.abs(p-.5))};
function full(p,X,Y,dir,t){const R=(TH+SH)*.997,q=[...p];for(const i of[8,11]){const dx=q[i]-q[0],dy=q[i+1]-q[1],d=Math.hypot(dx,dy);if(d>R){q[i]=q[0]+dx*R/d;q[i+1]=q[1]+dy*R/d}}
 if(q[9]>0)for(let i=0;i<8;i++){const e=Math.max(...[8,11].map(j=>17.6*U-knee([q[0],q[1]],{x:q[j],y:q[j+1]})[1]));if(e<=0)break;q[1]+=e*.8}
 const d=dir<0?-1:1;return{raw:q,X,Y,x:X+d*q[0],y:Y+q[1],lean:q[2]*D,head:q[3]*D,arms:[[q[4],q[5]],[q[6],q[7]]],N:{x:X+d*q[8],y:Y+q[9],a:q[10]*D},F:{x:X+d*q[11],y:Y+q[12],a:q[13]*D},dir:d,wide:Math.max(.07,Math.abs(dir)),t}}
export const world=(P,h)=>[P.X+P.dir*h[0],P.Y+h[1]];
export const glow=t=>track([[0,1],[12.4,.95],[13.4,.8],[13.8,1.15],[14.4,.95],[17.4,1],[18.7,.8],[19.4,.35],[20.5,.3],[23.4,.35],[25,.5],[26.3,.8],[27.8,.75],[28.8,.3],[29.4,.22],[32.6,.25],[33.2,1.25],[34.2,1.05],[38,1]])(t);
export function pose(t){const P=full(act(HL,t),HX(t),HY(t),HDIR(t),t);P.glow=glow(t);P.col='hero';
 P.s=track([[0,0],[1.9,0],[2.4,.45],[3.4,.2],[3.9,0],[18.5,0],[19.1,.9],[20,.7],[22,.4],[23.4,0],[28,0],[28.8,.7],[32.3,.6],[32.8,0],[38,0]])(t);P.set=track([[0,.35],[1.2,.3],[1.4,0],[3.4,0],[3.8,.5],[12.4,.3],[13.6,0],[14.4,.4],[16.6,.3],[17,0],[20,0],[20.6,.8],[23.3,.7],[23.6,0],[24.8,.4],[25.2,1],[27.8,1],[28.2,0],[38,0]])(t);
 P.gasp=Math.max(ss(1.4,1.5,t)*(1-ss(2.2,2.5,t)),ss(23.5,23.7,t)*(1-ss(24.7,25,t)),ss(32.7,33,t)*(1-ss(33.6,34,t))*.8);P.grit=Math.max(ss(25.5,25.6,t)*(1-ss(25.9,26.1,t)),ss(26.25,26.4,t)*(1-ss(27.6,27.9,t)));P.grin=Math.max(ss(17.3,17.6,t)*(1-ss(18.5,18.7,t)),ss(34,34.4,t)*1);P.blink=blinkAt(t,.6);P.heart=1;return P}
export function mate(t){const P=full(act(NL,t),NX(t),NY(t),NDIR(t),t);P.col='mint';P.glow=1;P.s=track([[0,0],[23.4,0],[24.6,.5],[27.9,.7],[32.5,.6],[33,0],[38,0]])(t);P.set=track([[0,.3],[.7,.3],[.85,0],[14,0],[14.1,1],[23.4,1],[23.6,0],[38,0]])(t);
 P.mud=ss(.84,.88,t)*(1-ss(1.45,1.7,t));P.grin=Math.max(ss(1.75,1.95,t)*(1-ss(4.4,4.7,t)),ss(6.4,6.6,t)*(1-ss(13,13.5,t)),ss(34.2,34.6,t)*1);P.gasp=Math.max(ss(.84,.9,t)*(1-ss(1.5,1.7,t)),ss(23.4,23.6,t)*(1-ss(26.7,27.1,t)),ss(32.9,33.2,t)*(1-ss(33.8,34.2,t))*.8);P.grit=t>14&&t<23.45?.9:0;P.blink=blinkAt(t,2.2);P.heart=ss(34.6,35.4,t);P.dim=1;return P}
export const wind=t=>ss(19.2,20.2,t)*(1-ss(27.8,30.5,t));
// the tower: sway, then each row falls on its own into the sea
export const FALL=23.45;export function towerRow(i,t){const y=(i+.5)*BR,H=11,cx=(TW[0]+TW[1])/2;if(t<FALL){const w=wind(t),a=w*(.05+.16*ss(19.8,23.4,t)**2);return{x:cx+a*(y/H)**1.6*3.2*(.55+.75*sin((t-19.4)*2.6-.02*i)),y,r:-a*.35*(y/H)*(.5+sin((t-19.4)*2.6))}}
 const th=q=>.16+ .55*q*q+.25*q,td=.72+.012*i,q=t-FALL,P=[TW[1],0],pos=k=>{const a=th(k),dx=cx-P[0],dy=y;return[P[0]+dx*cos(a)+dy*sin(a),P[1]-dx*sin(a)+dy*cos(a),-a]};
 const a0=mix(0,1,ss(0,.18,q)),base=towerRow(i,FALL-.0001);if(q<td){const p=pos(q);return{x:mix(base.x,p[0],a0),y:mix(base.y,p[1],a0),r:mix(base.r,p[2],a0)}}
 const p=pos(td),o=pos(td-.02),vx=(p[0]-o[0])/.02,vy=(p[1]-o[1])/.02,k=q-td;return{x:p[0]+vx*k*.9,y:p[1]+vy*k-4.9*k*k,r:p[2]-(1.1+.35*((i*7)%5-2))*k}}
export const knee=(h,f)=>{const dx=f.x-h[0],dy=f.y-h[1],d=Math.min(Math.hypot(dx,dy),TH+SH-1e-4),a=Math.atan2(dy,dx),b=Math.acos(cl((TH*TH+d*d-SH*SH)/(2*TH*d),-1,1));return[h[0]+cos(a+b)*TH,h[1]+sin(a+b)*TH]};
export const local=(P,p)=>[P.x+(p[0]-P.x)*P.dir,p[1]];
export const faced=P=>{if(P.dir>0)return P;const m=f=>({...f,x:2*P.x-f.x});return{...P,N:m(P.N),F:m(P.F)}};
export const neck=P=>[P.x+P.dir*sin(P.lean)*130*U,P.y+cos(P.lean)*130*U];
export function scarves(){const out=[[],[]],sub=8;[[.085,7,0],[.066,7,2]].forEach(([l,n,q],r)=>{let p=null,o,lx=null;
  for(let i=-20;i<END*FPS+2;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/FPS,t=Math.max(0,T),P=pose(t),nk=neck(P),c=cos(P.lean),s=sin(P.lean),a=[nk[0]-P.dir*.075*c,nk[1]+.075*s-(r?.03:0)],h=1/FPS/sub,vx=lx===null?0:cl((a[0]-lx)/h,-3,3);lx=a[0];
   if(!p){p=Array.from({length:n},(_,k)=>[a[0]-.03*k,a[1]-k*l]);o=p.map(z=>[...z])}const jump=Math.abs(a[1]-p[0][1])>.4||Math.abs(a[0]-p[0][0])>.4;if(jump){const dx=a[0]-p[0][0],dy=a[1]-p[0][1];for(let k=0;k<n;k++){p[k][0]+=dx;p[k][1]+=dy;o[k][0]+=dx;o[k][1]+=dy}}
   const g=wind(t),up=t>32.9&&t<35?.5:0;for(let k=1;k<n;k++){const dx=p[k][0]-o[k][0],dy=p[k][1]-o[k][1];o[k]=[...p[k]];const wx=-1.2*vx-3.6*g+sin(T*9+k+q)*(.4+g)*.5,wy=.95*g+sin(T*15-k*1.1+q)*2.6*g+up*2;p[k][0]+=dx*.965+wx*3*h*h;p[k][1]+=dy*.965+(-8+wy*7)*h*h}
   p[0]=[...a];for(let it=0;it<14;it++)for(let k=1;k<n;k++){const dx=p[k][0]-p[k-1][0],dy=p[k][1]-p[k-1][1],d=Math.hypot(dx,dy)||1e-6,e=(d-l)/d;if(k===1){p[k][0]-=dx*e;p[k][1]-=dy*e}else{p[k][0]-=dx*e/2;p[k][1]-=dy*e/2;p[k-1][0]+=dx*e/2;p[k-1][1]+=dy*e/2}}
   for(let k=1;k<n;k++){p[k][1]=Math.max(p[k][1],P.Y+.03);if(g<.3){const e=p[k][1]-(p[0][1]+.02);if(e>0)p[k][1]-=e*.09}const lim=nk[0]-P.dir*.1+(p[k][1]-nk[1])*Math.tan(P.lean)*P.dir;if((p[k][0]-lim)*P.dir>0)p[k][0]=mix(p[k][0],lim,.5)}
   if(j===sub-1&&i>=0)out[r].push(p.map(z=>[...z]))}});return out}
const CM={tx:[[0,-.62],[1.2,-.68],[3.2,-.85],[5.4,-.75],[7.4,1.1],[9.2,1.6],[10.3,1.6],[11.5,-1.45],[12.6,-1.28],[14.3,-1.2],[17,-1.65],[19.1,-1.75],[20.8,.2],[23.2,1.0],[24.4,1.36],[26.4,1.34],[26.9,1.05],[28.4,-1.1],[29.2,-1.3],[31.8,-1.35],[33.2,-1.1],[34.8,-.9],[36.6,-2.1],[38,-2.15]],
 ty:[[0,.62],[1.2,.6],[3.2,.42],[5.4,.3],[7.4,4.0],[9.2,10.9],[10.2,11.3],[11.7,-4.75],[12.6,-4.95],[14.3,-4.75],[16.9,.75],[19.1,.95],[20.8,2.6],[23.2,2.9],[24.5,1.0],[25.4,.35],[26.6,.3],[28.4,.75],[29.2,.2],[31.8,-3.6],[33.2,-1.2],[34.8,4.4],[36.6,1.35],[38,1.2]],
 h:[[0,6.7],[1.2,6.1],[3.2,5.7],[5.4,5.8],[7.4,6.2],[9.2,4.9],[10.2,4.7],[11.7,4.0],[12.8,3.3],[14.3,3.5],[16.9,4.0],[19.1,4.7],[20.8,8.8],[23.2,10.6],[24.4,11.6],[26.4,11.6],[28.4,3.9],[29.2,5],[31.8,12.6],[33.2,13],[34.8,16.5],[36.6,8.6],[38,8.0]],
 yaw:[[0,-10],[3.2,4],[5.7,9],[9.2,20],[11.7,-10],[14.3,8],[16.9,10],[19.1,4],[20.8,-10],[24.5,-6],[26.6,-2],[28.4,6],[31.8,0],[34.8,-6],[38,-8]],
 pitch:[[0,9],[5.7,13],[9.2,-4],[11.7,6],[14.3,8],[16.9,8],[19.1,6],[20.8,4],[23.2,2],[25.6,8],[28.4,7],[31.8,3],[34.8,2],[36.6,8],[38,9]]};
const CT=Object.fromEntries(Object.entries(CM).map(([k,v])=>[k,track(v)]));export const camera=t=>({tx:CT.tx(t),ty:CT.ty(t),h:CT.h(t),yaw:CT.yaw(t)*D,pitch:CT.pitch(t)*D,fov:30});
export const TEXT=[[.15,2.3,'YEAR 1','top'],[6.5,9.9,'YEAR 3','top'],[34.0,35.75,'Nobody claps|for foundations.','big'],[35.95,99,'Until the storm.','big']];
export {C,gait,act,full,reach,set,S0,shoulder};

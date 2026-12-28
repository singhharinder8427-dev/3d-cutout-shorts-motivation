// People in numbers: poses, steps, reaching hands. Metres, y up. A pose is 14 numbers measured from the ground point under him, looking right:
// [hip x, hip y, lean, head, near shoulder, near elbow, far shoulder, far elbow, near foot x, y, turn, far foot x, y, turn], angles in degrees.
export const U=1/230,TH=84*U,SH=84*U,FOOT=30*U,A=.056;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;const D=Math.PI/180,sin=Math.sin,cos=Math.cos;
export const track=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]);m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],s=(t-K[i][0])/h,a=s*s*(3-2*s);return K[i][1]*(1-a)+K[i+1][1]*a+h*(m[i]*(s-2*s*s+s*s*s)+m[i+1]*(s*s*s-s*s))}};
const S0=[0,.745,2,0, 5,14, 3,12, .08,A,0, -.09,A,0],set=(p,o)=>{const q=[...p],k={hx:0,hy:1,lean:2,head:3,ns:4,ne:5,fs:6,fe:7,nx:8,ny:9,na:10,fx:11,fy:12,fa:13};for(const i in o)q[k[i]]=o[i];return q};
const shoulder=(p,s)=>{const L=p[2]*D;return[p[0]+(sin(L)*107+cos(L)*s)*U,p[1]+(cos(L)*107-sin(L)*s)*U]};
const reach=(p,w,x,y)=>{const o=shoulder(p,w==='n'?-20:13),a=58*U,b=60*U,dx=x-o[0],dy=y-o[1],d=cl(Math.hypot(dx,dy),.06,a+b-1e-4),f=Math.atan2(dx,-dy),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1)),e=Math.PI-Math.acos(cl((a*a+b*b-d*d)/(2*a*b),-1,1)),i=w==='n'?4:6;p[i]=(f-q)/D;p[i+1]=e/D;return p};
export const hand=(p,w)=>{const o=shoulder(p,w==='n'?-20:13),i=w==='n'?4:6,s=p[i]*D,e=s+p[i+1]*D;return[o[0]+(sin(s)*58+sin(e)*60)*U,o[1]-(cos(s)*58+cos(e)*60)*U]};
const loopK=(K,ph)=>{ph=((ph%1)+1)%1;const n=K.length;let i=0;while(i<n-1&&ph>=K[i+1][0])i++;const a=K[i],b=i<n-1?K[i+1]:[1,...K[0].slice(1)],k=ss(a[0],b[0],ph);return a.slice(1).map((v,j)=>mix(v,b[j+1],k))};
// ready-made moves: each is a function of time (some take q, a shift so that people do not move alike)
const DIG0=.62,DIGP=1.55,STKP=1.55;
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
 kneel:t=>set(S0,{hx:-.02,hy:.40,lean:30,head:16,ns:24,ne:14,fs:30,fe:10,nx:.2,fx:-.34,fy:.1,fa:-58})
};
// walking and running: the foot stays where it lands (rule M6: about 3 steps a second, 0.8 m each)
function gait(x,RUN,duty,off=0,arms=1){const u=x/RUN+off,f=o=>{const c=(u-o)/2,k=Math.floor(c),p=c-k,j=2*k+o,X=n=>(n+.5-off)*RUN-.05-x,roll=(n,h)=>{const a=h*50*D,tx=X(n)+FOOT;return[tx-cos(a)*FOOT,A+sin(a)*FOOT,-a/D]};if(p<duty)return[...roll(j,ss(duty*.55,duty,p)),p];const q=(p-duty)/(1-duty),s=roll(j,1),e=ss(-.05,1,q);return[mix(s[0],X(j+2),e),mix(s[1],A,ss(0,.8,q))+(duty>.5?.07:.2)*sin(Math.PI*q**.85)**1.1,mix(s[2],0,ss(.3,.92,q)),p]};
 const N=f(0),F=f(1),run=duty<.5,R=(TH+SH)*.985;let hy=run?.69:.72;for(const q of[N,F])if(q[3]<duty)hy=Math.min(hy,q[1]+Math.sqrt(Math.max(.05,R*R-q[0]*q[0])));if(run)hy+=.03*Math.abs(sin(Math.PI*(u-.35)));
 const am=(run?42:20)*arms,a=q=>{const w=q*6.283;return[-am*cos(w)-(run?5:0),(run?80:18)+(run?14:8)*cos(w+3.1)]},n=a(N[3]),g=a(F[3]);return[0,hy,run?15:4,run?-3:0,n[0],n[1],g[0],g[1],N[0],N[1],N[2],F[0],F[1],F[2]]}
// clips melt into each other: [[from, clip, blend seconds], ...]
const act=(L,t,b=.26)=>{let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const p=L[i][1](t);const w=L[i][2]??b;if(i&&t<L[i][0]+w){const q=L[i-1][1](t),k=ss(L[i][0],L[i][0]+w,t);return p.map((v,j)=>mix(q[j],v,k))}return p};
const blinkAt=(t,q)=>{const p=((t*.31+q*.37)%1+1)%1;return 1-ss(0,.018,Math.abs(p-.5))};
// a pose placed in the world: X, Y = ground point, dir = 1 or -1 (values between while he turns)
function full(p,X,Y,dir,t){const R=(TH+SH)*.997,q=[...p];for(const i of[8,11]){const dx=q[i]-q[0],dy=q[i+1]-q[1],d=Math.hypot(dx,dy);if(d>R){q[i]=q[0]+dx*R/d;q[i+1]=q[1]+dy*R/d}}
 if(q[9]>0)for(let i=0;i<8;i++){const e=Math.max(...[8,11].map(j=>17.6*U-knee([q[0],q[1]],{x:q[j],y:q[j+1]})[1]));if(e<=0)break;q[1]+=e*.8}
 const d=dir<0?-1:1;return{raw:q,X,Y,x:X+d*q[0],y:Y+q[1],lean:q[2]*D,head:q[3]*D,arms:[[q[4],q[5]],[q[6],q[7]]],N:{x:X+d*q[8],y:Y+q[9],a:q[10]*D},F:{x:X+d*q[11],y:Y+q[12],a:q[13]*D},dir:d,wide:Math.max(.07,Math.abs(dir)),t}}
export const world=(P,h)=>[P.X+P.dir*h[0],P.Y+h[1]];
export const knee=(h,f)=>{const dx=f.x-h[0],dy=f.y-h[1],d=Math.min(Math.hypot(dx,dy),TH+SH-1e-4),a=Math.atan2(dy,dx),b=Math.acos(cl((TH*TH+d*d-SH*SH)/(2*TH*d),-1,1));return[h[0]+cos(a+b)*TH,h[1]+sin(a+b)*TH]};
export const local=(P,p)=>[P.x+(p[0]-P.x)*P.dir,p[1]];
export const faced=P=>{if(P.dir>0)return P;const m=f=>({...f,x:2*P.x-f.x});return{...P,N:m(P.N),F:m(P.F)}};
export const neck=P=>[P.x+P.dir*sin(P.lean)*130*U,P.y+cos(P.lean)*130*U];
export {C,gait,act,full,reach,set,S0,shoulder,blinkAt,loopK};

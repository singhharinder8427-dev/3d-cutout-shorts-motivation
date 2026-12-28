// "The Door Was Never Locked": every pose, the door, the light and the camera in numbers. Metres, y up. The doors stand at x = 0 and x = X2.
export const FPS=30,DUR=30,NF=FPS*DUR,U=1/230,TH=84*U,SH=84*U,FOOT=30*U,ANK=.056,X2=9.6,RUN=.6,LEAF=1.5;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;const D=Math.PI/180;
// smooth curve through keys that never overshoots
const track=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]);m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],s=(t-K[i][0])/h,a=s*s*(3-2*s);return K[i][1]*(1-a)+K[i+1][1]*a+h*(m[i]*(s-2*s*s+s*s*s)+m[i+1]*(s*s*s-s*s))}};
// ---- the door: angle of both leaves
export const theta=track([[0,0],[13.75,0],[14.2,.03],[15.55,.03],[16,.07],[16.85,.07],[17.3,.115],[18.1,.115],[18.6,.17],[19.45,.17],[20,.25],[20.95,.25],[21.35,.6],[21.75,1.5],[22.25,2.75],[22.45,2.62],[22.7,2.75],[40,2.75]]);
export const doorX=t=>LEAF*Math.sin(Math.min(theta(t),1.5));
export const glow=t=>track([[0,1],[1.2,1],[1.35,.55],[1.7,.95],[3.5,.95],[3.9,.68],[4.6,.68],[5,.42],[5.7,.42],[6.3,.2],[7.4,.18],[8.2,.07],[9.6,.07],[10.3,.2],[11,.26],[12.6,.3],[14.2,.42],[16,.55],[17.3,.66],[18.6,.76],[20,.9],[21.4,1.15],[22.3,.95],[24.4,.95],[26.6,1.15],[28,1],[30,1]])(t)+(t>6.3&&t<13?.025*Math.sin(t*7):0);
// ---- running on flat ground, as in the approved test
const V=2.6,HIT=1.22,TG=28.02;
const S=600,acc=[0];const vr=t=>V*ss(TG,TG+.55,t);for(let i=1;i<=(DUR-TG+.5)*S;i++)acc.push(acc[i-1]+vr(TG+(i-.5)/S)/S);
const ri=t=>{const i=(t-TG)*S;return mix(acc[i|0],acc[(i|0)+1]??acc[i|0],i-(i|0))};
const runX=t=>t<5?-.5-V*(HIT-t):X2-.5-V*HIT-(ri(30)-ri(t)),runV=t=>t<5?V:vr(t);
const foot=(u,off,duty)=>{const c=(u-off)/2,k=Math.floor(c),f=c-k,j=2*k+off,px=n=>(n+.5)*RUN-.05,roll=(n,h)=>{const a=h*55*D,tx=px(n)+FOOT;return{x:tx-Math.cos(a)*FOOT,y:ANK+Math.sin(a)*FOOT,a:-a}};
 if(f<duty)return{...roll(j,ss(duty*.55,duty,f)),down:true,f,n:j};const p=(f-duty)/(1-duty),A=roll(j,1),e=ss(-.05,1,p);return{x:mix(A.x,px(j+2),e),y:mix(A.y,ANK,ss(0,.8,p))+.23*Math.sin(Math.PI*p**.85)**1.1,a:mix(A.a,0,ss(.3,.92,p)),down:false,f,n:j}};
const PH=.3;
function gait(t){const x=runX(t),v=runV(t)/V,u=x/RUN+PH,duty=mix(.62,.42,v),N=foot(u,0,duty),F=foot(u,1,duty),fx=PH*RUN;N.x-=fx;F.x-=fx;let y=ANK+mix(.6,.635,v)+.03*v*Math.abs(Math.sin(Math.PI*(u-.35)));const R=(TH+SH)*.992;
 for(const f of[N,F])if(f.down)y=Math.min(y,f.y+Math.sqrt(R*R-(f.x-x)**2));for(const f of[N,F])if(!f.down){const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy);if(d>R){f.x=x+dx*R/d;f.y=y+dy*R/d}}
 const arm=q=>{const w=q*6.283;return[mix(4,-58*Math.cos(w)-6,v),mix(16,88+16*Math.cos(w+3.1),v)]};return{x,y,lean:mix(5,17,v),head:-3,aN:arm(N.f),aF:arm(F.f),N,F,v}}
// ---- acting: [time, hip x, hip y, lean, head, near arm s,e, far arm s,e, near foot x,y,angle, far foot x,y,angle]
const g0=gait(HIT),g1=gait(TG),row=(t,g)=>[t,g.x,g.y,g.lean,g.head,...g.aN,...g.aF,g.N.x,g.N.y,g.N.a/D,g.F.x,g.F.y,g.F.a/D],A=ANK;
const K=[row(HIT,g0),
 [1.31,-.24,.70,-7,-12, 62,100, 74,92, -.34,A,0, -.52,A,0],[1.55,-.25,.67,-4,-8, 60,104, 72,96, -.34,A,0, -.52,A,0],
 [1.75,-.40,.68,-15,-12, -10,40, 42,50, -.36,A,0, -.62,.14,-8],[1.95,-.62,.70,-10,4, -38,26, 34,40, -.42,.10,-20, -.88,A,0],[2.15,-.66,.71,9,14, 14,30, -10,24, -.66,A,0, -.88,A,0],
 [2.42,-.58,.735,8,24, 4,14, 2,12, -.66,A,0, -.62,.07,-6],[2.62,-.48,.74,4,24, 2,12, 4,12, -.56,.07,0, -.5,A,0],[2.82,-.25,.725,-8,18, 4,18, 8,18, -.44,A,0, -.38,A,0],
 [3.45,-.25,.135,-7,8, 42,26, 46,22, -.66,A,0, -.59,A,0],[3.75,-.25,.135,-7,10, 42,26, 46,22, -.66,A,0, -.59,A,0],[4.0,-.25,.135,-2,24, 40,30, 44,26, -.66,A,0, -.59,A,0],[4.8,-.25,.135,-2,25, 40,30, 44,26, -.66,A,0, -.59,A,0],[5.1,-.25,.135,3,34, 38,38, 42,34, -.66,A,0, -.59,A,0],[5.8,-.25,.135,3,35, 38,38, 42,34, -.66,A,0, -.59,A,0],[6.4,-.255,.135,10,42, 38,52, 42,46, -.64,A,0, -.57,A,0],
 [8.3,-.255,.135,12,44, 38,54, 42,48, -.64,A,0, -.57,A,0],[9.0,-.255,.135,6,46, 8,122, 42,44, -.64,A,0, -.57,A,0],[10.1,-.255,.135,5,46, 8,124, 42,44, -.64,A,0, -.57,A,0],[10.7,-.25,.135,-4,2, 14,104, 42,34, -.64,A,0, -.57,A,0],[11.1,-.25,.135,-3,0, 26,60, 40,30, -.6,A,0, -.5,A,0],
 [11.55,-.36,.34,34,-10, 50,20, 56,18, -.6,A,0, -.5,A,0],[12.05,-.55,.74,6,4, 6,20, 4,16, -.6,A,0, -.5,A,0],[12.35,-.55,.745,2,-6, 4,14, 4,14, -.6,A,0, -.5,A,0],
 [12.75,-.50,.735,4,-4, 60,40, 4,16, -.6,A,0, -.5,A,0],[13.1,-.44,.72,12,4, 60,30, -8,20, -.6,A,0, -.34,A,0],[13.35,-.5,.70,8,2, 60,30, 40,40, -.72,.09,-12, -.34,A,0],[13.6,-.5,.64,24,10, 60,30, 60,30, -.96,A,-6, -.42,A,0],
 [14.2,-.42,.62,31,14, 60,30, 60,30, -.96,A,-14, -.42,A,0],[14.7,-.44,.655,20,-10, 60,30, 60,30, -.96,A,-6, -.42,A,0],[15.3,-.47,.65,17,-6, 60,30, 60,30, -.96,A,-4, -.42,A,0],
 [15.6,-.46,.62,26,12, 60,30, 60,30, -.96,A,-10, -.42,A,0],[16,-.36,.60,36,16, 60,30, 60,30, -1.0,A,-22, -.42,A,0],[16.5,-.38,.64,22,2, 60,30, 60,30, -.82,.1,-20, -.42,A,0],[16.75,-.37,.63,24,8, 60,30, 60,30, -.72,A,-6, -.42,A,0],
 [17.3,-.26,.60,37,17, 60,30, 60,30, -.72,A,-24, -.42,A,-4],[17.75,-.28,.64,22,2, 60,30, 60,30, -.72,A,-10, -.26,.1,-10],[18.05,-.27,.62,25,8, 60,30, 60,30, -.72,A,-10, -.16,A,0],
 [18.6,-.14,.59,39,18, 60,30, 60,30, -.80,A,-28, -.16,A,0],[19.05,-.17,.64,22,4, 60,30, 60,30, -.62,.1,-20, -.16,A,0],[19.35,-.16,.62,25,10, 60,30, 60,30, -.52,A,-6, -.16,A,0],
 [20,-.0,.58,41,20, 60,30, 60,30, -.60,A,-30, -.16,A,0],[20.45,-.03,.64,18,-4, 60,30, 60,30, -.48,A,-10, -.1,.09,-8],[20.85,-.08,.56,30,14, 60,30, 60,30, -.48,A,-14, -.02,A,0],
 [21.2,.2,.62,40,6, 60,30, 60,30, -.40,.075,-40, -.02,A,-6],[21.45,.62,.62,48,0, 84,20, 96,14, .55,.13,-20, .06,.10,-50],[21.7,.98,.50,62,-10, 92,8, 98,6, .62,A,-14, .35,.17,-60],[21.95,1.24,.27,78,-22, 94,5, 102,4, .66,.10,-55, .62,.14,-60],[22.15,1.36,.135,86,-14, 95,3, 101,2, .74,.082,-62, .70,.088,-62],[22.28,1.38,.15,84,-14, 98,8, 104,6, .74,.14,-50, .70,.12,-50],[22.45,1.39,.135,86,-15, 95,3, 101,2, .74,.082,-62, .70,.088,-62],
 [23.9,1.39,.135,86,-15, 95,3, 101,2, .74,.082,-62, .70,.088,-62],[24.5,1.36,.14,66,-42, 30,62, 40,54, .72,.082,-62, .68,.088,-62],[25.5,1.36,.14,65,-50, 30,62, 40,54, .72,.082,-62, .68,.088,-62],
 [26.0,1.34,.34,52,-44, 24,14, 40,10, 1.02,.12,-30, .92,.09,-62],[26.35,1.40,.50,30,-24, 30,20, 36,20, 1.52,A,0, 1.08,.09,-60],[26.8,1.50,.745,-5,-10, -34,58, -30,52, 1.52,A,0, 1.34,.07,-14],[27.55,1.50,.75,-6,-12, -36,66, -32,60, 1.52,A,0, 1.38,A,0],row(TG,g1)];
// the slam and the pushes stand further back, so head and chest stay on his side of the door
for(const k of K){const d=k[0]>1.23&&k[0]<2.3?-.2:k[0]>13.2&&k[0]<21.1?-.3*ss(13.2,13.6,k[0])*(1-.35*ss(18.8,20.8,k[0])):0;k[1]+=d;k[9]+=d;k[12]+=d;if(k[0]>13.5&&k[0]<21.1)k[3]*=.86}
const ch=K[0].length,T=[];for(let c=1;c<ch;c++)T[c]=track(K.map(k=>[k[0],k[c]]));
export const dir=track([[0,1],[2.4,1],[2.62,-1],[12.1,-1],[12.33,1],[30,1]]);
// both hands on the door, near one first
const hN=track([[0,0],[12.4,0],[12.75,1],[21.15,1],[21.35,0],[30,0]]),hF=track([[0,0],[13.25,0],[13.55,1],[21.15,1],[21.35,0],[30,0]]);
const armIK=(sx,sy,tx,ty)=>{const a=58*U,b=60*U,dx=tx-sx,dy=ty-sy,d=cl(Math.hypot(dx,dy),.05,a+b-1e-4),p=Math.atan2(dx,-dy),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1)),e=Math.PI-Math.acos(cl((a*a+b*b-d*d)/(2*a*b),-1,1));return[(p-q)/D,e/D]};
export function pose(t){let P;if(t<HIT||t>=TG)P={...gait(t)};else{const g=c=>T[c](t);P={x:g(1),y:g(2),lean:g(3),head:g(4),aN:[g(5),g(6)],aF:[g(7),g(8)],N:{x:g(9),y:g(10),a:g(11)*D},F:{x:g(12),y:g(13),a:g(14)*D},v:0}}
 const free=(P,t)=>{const L=P.lean*D,q=L+P.head*D,X=(h,s)=>Math.sin(L)*h+Math.cos(L)*s;return P.x+Math.max(X(94,0)+34,X(130,2)+Math.sin(q)*54+Math.cos(q)*8+45)*U-doorX(t)};
 if(t<21.4&&dir(t)>0){const e=(free(P,t)+.05)*(1-ss(20.98,21.4,t));if(e>0)P.x-=e}
 for(const f of[P.N,P.F])f.y=Math.max(f.y,10*U-Math.sin(f.a)*FOOT);
 if(t>=HIT&&t<TG){const R=(TH+SH)*.985,lie=ss(46,62,P.lean);if(lie<1)for(const f of[P.N,P.F]){const dx=Math.min(Math.abs(f.x-P.x),R*.97);P.y=Math.min(P.y,mix(f.y+Math.sqrt(R*R-dx*dx),P.y,lie))}
  if(lie>0)for(const f of[P.N,P.F])f.x=mix(f.x,P.x-Math.sqrt(((TH+SH)*.9955)**2-(f.y-P.y)**2)+(f===P.F?.02:0),lie)}
 if(t>22&&t<26.7)for(let i=0;i<8;i++){const e=Math.max(...[P.N,P.F].map(f=>18*U-knee([P.x,P.y],f)[1]));if(e<=0)break;P.y+=e*.8}
 P.t=t;P.dir=dir(t)<0?-1:1;P.wide=Math.max(.06,Math.abs(dir(t)));const L=P.lean*D,sh=s=>[P.x+(Math.sin(L)*107+Math.cos(L)*s)*U,P.y+(Math.cos(L)*107-Math.sin(L)*s)*U];
 for(const[k,s,h,y]of[['aN',-20,hN(t),.80],['aF',13,hF(t),.96]])if(h>0){const w=armIK(...sh(s),doorX(t)-.1,y);P[k]=P[k].map((a,i)=>mix(a,w[i],h))}
 const R=(TH+SH)*.996;for(const f of[P.N,P.F]){const dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy);P.over=Math.max(P.over||0,d/R);if(d>R){f.x=P.x+dx*R/d;f.y=P.y+dy*R/d}}
 P.lean=L;P.head*=D;P.arms=[P.aN,P.aF];P.glow=glow(t);
 P.s=track([[0,0],[1.2,0],[1.35,.35],[2.2,.6],[3.4,.72],[6.3,1],[10.2,1],[10.8,.55],[12.4,.4],[13.4,.2],[14.3,.0],[22,0],[22.3,.55],[24.2,.5],[24.8,0],[30,0]])(t);
 P.set=track([[0,0],[12.6,0],[13.4,1],[14.2,1],[14.5,0],[15.3,.2],[15.7,1],[16.1,1],[16.5,.5],[17,1],[20,1],[20.5,.6],[20.9,1],[21.4,1],[21.6,0],[27.2,0],[27.6,.8],[29,.4],[29.8,0],[30,0]])(t);   // determined brows
 P.gasp=track([[0,0],[1.2,0],[1.3,1],[1.9,.5],[2.3,0],[14.15,0],[14.4,.7],[15,.5],[15.3,0],[21.3,0],[21.5,1],[22.1,1],[22.3,0],[24.5,0],[24.9,.9],[25.6,.6],[26.1,0],[30,0]])(t);
 P.grit=Math.max(0,...[[13.7,14.2],[15.6,16.1],[16.8,17.4],[18.1,18.7],[19.4,20.1],[20.9,21.35]].map(([a,b])=>ss(a-.12,a+.08,t)*(1-ss(b,b+.18,t))));
 P.grin=ss(25.8,26.3,t)*(1-ss(28.8,29.8,t));P.blink=Math.max(...[2.2,5.35,7.4,8.6,12.5,14.9,25.2,27.1].map(b=>1-ss(0,.09,Math.abs(t-b))),ss(1.24,1.3,t)*(1-ss(1.6,1.75,t)),ss(6.4,6.8,t)*(1-ss(8.1,8.5,t))*.55,ss(22.1,22.2,t)*(1-ss(24,24.3,t)),P.grit*.75);return P}
export const knee=(h,f)=>{const dx=f.x-h[0],dy=f.y-h[1],d=Math.min(Math.hypot(dx,dy),TH+SH-1e-4),a=Math.atan2(dy,dx),b=Math.acos(cl((TH*TH+d*d-SH*SH)/(2*TH*d),-1,1));return[h[0]+Math.cos(a+b)*TH,h[1]+Math.sin(a+b)*TH]};
// in the drawing he always looks to the right; when he faces left the drawing is mirrored round his hips
export const local=(P,p)=>[P.x+(p[0]-P.x)*P.dir,p[1]];
export const faced=P=>{if(P.dir>0)return P;const m=f=>({...f,x:2*P.x-f.x});return{...P,N:m(P.N),F:m(P.F)}};
export const neck=P=>[P.x+P.dir*Math.sin(P.lean)*130*U,P.y+Math.cos(P.lean)*130*U];
export function scarves(){const out=[[],[]],sub=8;[[.085,7,0],[.066,7,2]].forEach(([l,n,q],r)=>{const at=P=>{const k=neck(P),c=Math.cos(P.lean),s=Math.sin(P.lean);return[k[0]-P.dir*.075*c,k[1]+.075*s-(r?.03:0)]};let p=null,o,lx=null;
  for(let i=-30;i<NF;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/FPS,t=Math.max(0,T),P=pose(t),a=at(P);if(i<0)a[0]+=V*T;const h=1/FPS/sub,vx=lx===null?V:cl((a[0]-lx)/h,-3,3);lx=a[0];const vv=Math.abs(vx)/V,w=Math.sign(vx);
   if(!p){p=Array.from({length:n},(_,k)=>[a[0]-k*l,a[1]]);o=p.map(z=>[...z])}
   const gust=ss(21.3,21.6,t)*(1-ss(22.4,24,t));for(let k=1;k<n;k++){const dx=p[k][0]-o[k][0],dy=p[k][1]-o[k][1];o[k]=[...p[k]];const b=1.1*vv+gust*.8,wx=-3.2*b*(w||1)+Math.sin(T*9+k+q)*.5*b,wy=.95*b+Math.sin(T*15-k*1.1+q)*2.6*b;p[k][0]+=dx*.965+wx*3*h*h;const sit=t>2.5&&t<4.6;p[k][1]+=dy*(sit?.93:.965)+(sit?-26:-7+wy*7)*h*h}
   p[0]=[...a];for(let it=0;it<14;it++)for(let k=1;k<n;k++){const dx=p[k][0]-p[k-1][0],dy=p[k][1]-p[k-1][1],d=Math.hypot(dx,dy)||1e-6,e=(d-l)/d;if(k===1){p[k][0]-=dx*e;p[k][1]-=dy*e}else{p[k][0]-=dx*e/2;p[k][1]-=dy*e/2;p[k-1][0]+=dx*e/2;p[k-1][1]+=dy*e/2}}
   for(let k=1;k<n;k++){p[k][1]=Math.max(p[k][1],.035+.004*k);if(t>2.35&&t<14){const e=p[k][1]-(p[0][1]+.02);if(e>0)p[k][1]-=e*.09}if(Math.abs(P.lean)<.9){const nk=neck(P),lim=nk[0]-P.dir*.1+(p[k][1]-nk[1])*Math.tan(P.lean)*P.dir;if((p[k][0]-lim)*P.dir>0)p[k][0]=mix(p[k][0],lim,t>2.5&&t<11?1:.5)}if(t<21.3)p[k][0]=Math.min(p[k][0],doorX(t)-.02)}
   if(j===sub-1&&i>=0)out[r].push(p.map(z=>[...z]))}});return out}
const C={tx:[[0,-2.5],[1.3,-.75],[3.4,-.46],[8,-.4],[10.8,-.42],[12.5,-.5],[14.5,-.48],[19.5,-.2],[21.1,.05],[22.2,1.0],[24.6,1.45],[26.4,2.25],[27.8,2.4],[28.4,3.05],[28.9,4.15],[29.4,5.52],[30,X2-2.5]],
 ty:[[0,1.08],[1.3,.84],[3.4,.68],[8,.52],[10.8,.52],[12.5,.68],[14.5,.68],[19.5,.7],[21.1,.85],[22.2,.95],[24.6,.62],[26.4,1.12],[27.8,1.12],[30,1.08]],
 h:[[0,4.8],[1.3,3.8],[3.4,3.1],[8,2.5],[10.8,2.4],[12.5,3.05],[14.5,3.0],[19.5,3.2],[21.1,3.8],[22.2,4.2],[24.6,2.9],[26.4,5.2],[27.8,5.2],[30,4.8]],
 yaw:[[0,-42],[1.3,-36],[3.4,-27],[10.8,-19],[12.5,-25],[14.5,-30],[19.5,-35],[21.1,-50],[21.8,-60],[24.6,-67],[26.4,-75],[27.8,-74],[30,-42]],
 pitch:[[0,4],[3.4,5],[8,8],[10.8,7],[14.5,4],[21.1,5],[24.6,7],[26.4,-5],[27.8,-4],[30,4]],fov:[[0,28],[19.5,28],[22.2,34],[24.6,42],[26.4,58],[27.8,57],[30,28]]};
const CT=Object.fromEntries(Object.entries(C).map(([k,v])=>[k,track(v)]));
export const camera=t=>({tx:CT.tx(t),ty:CT.ty(t),h:CT.h(t),yaw:CT.yaw(t)*D,pitch:CT.pitch(t)*D,fov:CT.fov(t)});
export const WORDS=[[.2,1.2,'You keep waiting'],[1.3,2.9,'to feel ready.'],[3.7,4.55,'Tomorrow.'],[4.75,5.6,'Next week.'],[5.85,6.5,'When life'],[6.5,7.7,'calms down.'],[8.7,9.3,'But ready'],[9.3,10.6,'never comes.'],[11.3,12.4,'So push.'],[12.9,14.2,'Just once.'],[15.2,16.2,"It won't move"],[16.2,17,'much.'],[17.6,18.4,'Push again'],[18.4,19.8,'tomorrow.'],[21.5,22.3,'See, the door'],[22.3,24.3,'was never locked.'],[26.3,27,'It was only'],[27,28.7,'heavy.']];

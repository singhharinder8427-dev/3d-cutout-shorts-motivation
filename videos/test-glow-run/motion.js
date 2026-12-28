// The whole 6 s worked out in numbers (metres, y up) before anything is drawn. Feet are planted on real steps.
export const FPS=30,DUR=6,NF=FPS*DUR,RUN=.5,RISE=.22,U=1/230,TH=84*U,SH=84*U,ANK=.056,FOOT=30*U;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,D=Math.PI/180;
export {cl,ss,mix};
export const vel=t=>4.3*(1-ss(1.75,3.15,t))+4.5*ss(4.62,5.15,t);
const S=1200,acc=[0];for(let i=1;i<=DUR*S+S;i++)acc.push(acc[i-1]+vel((i-.5)/S)/S);
const raw=t=>{const i=t*S|0;return mix(acc[i],acc[i+1],t*S-i)},stop=raw(4),U0=Math.ceil(stop)+4.12-stop;   // he stops with both feet down
export const steps=t=>raw(t)+U0;
export const sad=t=>ss(2.1,3.2,t)*(1-ss(4.22,4.62,t));
export const glow=t=>{const down=ss(1.9,3.25,t),fl=down>0&&down<1?.12*Math.sin(t*31)*Math.sin(t*17):0;return t<4.15?mix(1,.1,down)+fl*(1-down)+(t>3.2?.03*Math.sin(t*7):0):mix(.1,1.12,ss(4.2,4.5,t))+.4*Math.exp(-(((t-4.52)/.13)**2))};
const foot=(u,off,duty)=>{const c=(u-off)/2,k=Math.floor(c),f=c-k,j=2*k+off,px=n=>(n+.5)*RUN-.045,py=n=>n*RISE+ANK;
 const roll=(n,h)=>{const a=h*52*D,tx=px(n)+FOOT;return{x:tx-Math.cos(a)*FOOT,y:py(n)+Math.sin(a)*FOOT,a:-a}};
 if(f<duty)return{...roll(j,ss(duty*.55,duty,f)),down:true,f,n:j};
 const p=(f-duty)/(1-duty),A=roll(j,1),e=ss(-.05,1,p),y=mix(A.y,py(j+2),ss(-.05,.68,p))+.2*Math.sin(Math.PI*p**.85)**1.1;return{x:mix(A.x,px(j+2),e),y,a:mix(A.a,0,ss(.25,.9,p)),down:false,f,n:j}};
export function pose(t){
 const u=steps(t),v=vel(t)/4.3,s=sad(t),duty=mix(.62,.43,cl(v)),N=foot(u,0,duty),F=foot(u,1,duty),x=u*RUN-.015,line=(u-.5)*RISE;
 const st=ss(4.3,4.6,t)*(1-ss(4.7,5.1,t));                                 // stands tall as the heart lights
 let want=mix(.585,.665,cl(v))+.02*st-.03*s,lift=.028*cl(v)*Math.abs(Math.sin(Math.PI*(u-.35))),y=line+want+lift;const R=(TH+SH)*.992;
 for(const f of[N,F])if(f.down){const dx=f.x-x;y=Math.min(y,f.y+Math.sqrt(Math.max(.01,R*R-dx*dx)))}
 for(const f of[N,F])if(!f.down){const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy);if(d>R){f.x=x+dx*R/d;f.y=y+dy*R/d}}
 const lean=(17*cl(v)+25*s-3*st+4*(1-cl(v))*(1-s)*(1-st))*D,arm=(q,near)=>{const w=q*6.283,r=[(-58*Math.cos(w)-6),(88+16*Math.cos(w+3.1))],k=cl(v)*(1-.0*s);let a=[mix(5,r[0],k),mix(14,r[1],k)];
  if(near){const h=ss(3.35,4.05,t)*(1-ss(4.3,4.55,t));a=[mix(a[0],14,h),mix(a[1],112,h)];a=[mix(a[0],-38,st),mix(a[1],46,st)]}else{const h=st;a=[mix(a[0],-24,h),mix(a[1],52,h)]}return a};
 return{t,u,v,s,st,x,y,line,N,F,lean,arms:[arm(N.f,1),arm(F.f,0)],head:(30*s-9*st)*D,glow:glow(t),duty}}
// two-bone leg, knee always forward
export const knee=(h,f)=>{const dx=f.x-h[0],dy=f.y-h[1],d=Math.min(Math.hypot(dx,dy),TH+SH-1e-4),a=Math.atan2(dy,dx),b=Math.acos(cl((TH*TH+d*d-SH*SH)/(2*TH*d),-1,1));return[h[0]+Math.cos(a+b)*TH,h[1]+Math.sin(a+b)*TH]};
// scarf: two ropes that are really pulled by the run, the wind and their own weight
export const neck=P=>[P.x+Math.sin(P.lean)*130*U,P.y+Math.cos(P.lean)*130*U];
export function scarves(){const out=[[],[]],sub=8;[[.085,7,0],[.066,7,2]].forEach(([l,n,q],r)=>{const at=P=>{const k=neck(P);return[k[0]-.075,k[1]-(r?.03:.0)]};let p=null,o;
  for(let i=-30;i<NF;i++)for(let j=0;j<sub;j++){const t=Math.max(0,(i+j/sub)/FPS),P=pose(t),a=at(P);if(i<0){const dt=(i+j/sub)/FPS;a[0]+=vel(0)*RUN*dt;a[1]+=vel(0)*RISE*dt}
   if(!p){p=Array.from({length:n},(_,k)=>[a[0]-k*l,a[1]]);o=p.map(z=>[...z])}
   const T=(i+j/sub)/FPS,h=1/FPS/sub;for(let k=1;k<n;k++){const vx=(p[k][0]-o[k][0]),vy=(p[k][1]-o[k][1]);o[k]=[...p[k]];const blow=1.1*P.v+.5*P.st,wx=-3.2*blow+Math.sin(T*9+k+q)*.5*blow,wy=.95*blow+Math.sin(T*15-k*1.1+q)*2.6*blow;p[k][0]+=vx*.965+(wx*3.0)*h*h;p[k][1]+=vy*.965+(-7+wy*7)*h*h}
   p[0]=[...a];for(let it=0;it<14;it++)for(let k=1;k<n;k++){const dx=p[k][0]-p[k-1][0],dy=p[k][1]-p[k-1][1],d=Math.hypot(dx,dy)||1e-6,e=(d-l)/d;if(k===1){p[k][0]-=dx*e;p[k][1]-=dy*e}else{p[k][0]-=dx*e/2;p[k][1]-=dy*e/2;p[k-1][0]+=dx*e/2;p[k-1][1]+=dy*e/2}}
   for(let k=1;k<n;k++){const nk=neck(P),lim=nk[0]-.1+(p[k][1]-nk[1])*Math.tan(P.lean)*1;if(p[k][0]>lim)p[k][0]=lim}   // stays behind his back
   if(j===sub-1&&i>=0)out[r].push(p.map(z=>[...z]))}});return out}
// camera: one smooth path, never bobs (follows the line of the steps, not the hips)
export function camera(t){const u=steps(t),a=ss(1.7,3.6,t),b=ss(4.2,5.6,t);return{tx:u*RUN+mix(mix(.25,.08,a),.55,b),ty:(u-.5)*RISE+mix(mix(.86,.9,a),1.05,b),h:mix(mix(3.1,2.75,a),4.1,b),yaw:mix(mix(-24,8,ss(0,3.6,t)),24,b)*D,pitch:mix(mix(1,5,a),13,b)*D}}

// THE LOCKED WORLD of the channel (user, 29 Dec 2026: "This is the background actually we need to lock"): a dark, muted night of snow, soft hills, far mountains and one small warm window.
// It is brighter only where his heart shines and only when there is hope. hope: 0 = night, .5 = the first light, 1 = morning. Example: videos/one-thread/.
// const N = night(g); N.world(t,c,{hope}); N.light(x,y,r,{hope}); people...; N.snow(t,c,storm); N.vignette(); N.text('one short line',a)
// Camera c = {x,z} in metres and pixels a metre; the ground line stands at GP pixels. S = N.at(c): metres -> pixels. gy(x) = height of the snow.
import {cl,mix,ss} from './people.js';
export const W=1080,H=1920,GP=1500,gy=x=>.09*Math.sin(x*.5);
const T2=Math.PI*2,rng=s=>()=>(s=s*16807%2147483647)/2147483647,D=[...Array(240)].map((_,i)=>{const r=rng(i*53+7);r();return[r(),r(),r(),r()]});
export const hx=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),cl(k))).toString(16).padStart(2,'0')).join('');
// the colours, locked: sky (4 stops), moon or sun rings, far mountains (light side, dark side), three hills (top, bottom), trees
const P=[{s:['#141b2c','#25304a','#435272','#4d5d80'],t:['#33405c','#253049','#2d3953','#212b42'],h:['#3a4763','#242e45','#4a5876','#26304a','#5f6f90','#232c42'],b:'#0f1523'},
 {s:['#10172a','#29334f','#6a5a68','#a87f68'],t:['#343d58','#262f48','#2f3852','#222a42'],h:['#3f4660','#252d44','#4c5673','#222a42','#606c8b','#1e2638'],b:'#141a2a'},
 {s:['#2a3b58','#6f7f95','#d0a684','#ebc797'],t:['#56607d','#434c69','#5f6a86','#4a5472'],h:['#8f8a97','#5b6079','#a9a3a8','#4d5672','#c9beb6','#434d69'],b:'#3a4058'}];
export function night(g){
const lin=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>q.addColorStop(o,c));return q},disc=(x,y,r,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.1,r),0,T2);g.fill();g.globalAlpha=1};
const glow=(x,y,r,c,a,m='source-over')=>{if(r<=0||a<=0)return;g.save();g.globalCompositeOperation=m;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.25,`rgba(${c},${a*.5})`);q.addColorStop(.6,`rgba(${c},${a*.13})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()};
const at=c=>(x,y)=>[W/2+(x-c.x)*c.z,GP-y*c.z],tri=(x,y,w,h,a,b)=>{g.fillStyle=a;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y);g.fill();g.fillStyle=b;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+w/2,y);g.lineTo(x+w*.08,y);g.lineTo(x-w*.05,y-h*.55);g.fill()};
const pal=h=>{const a=h<.5?0:1,k=h<.5?h*2:h*2-1;return(n,i)=>i===undefined?hx(P[a][n],P[a+1][n],k):hx(P[a][n][i],P[a+1][n][i],k)};
// the far goal: a small house with one warm window on top of the mountain
const homeAt=(c,near=0)=>[850-c.x*9,mix(650,700,near)];
function world(t,c,{hope=0,near=0}={}){const C=pal(hope),z=c.z,zo=(z-300)*.10,[mx,my]=homeAt(c,near);
 g.fillStyle=lin(0,0,0,H,[[0,C('s',0)],[mix(.42,.35,hope),C('s',1)],[mix(.62,.6,hope),C('s',2)],[.76,C('s',3)],[1,C('s',3)]]);g.fillRect(0,0,W,H);
 const nt=1-ss(.25,.6,hope);for(let i=0;i<60;i++){const[p,q,u,v]=D[i];disc(p*W,q*760,.7+1.5*v,'#cfd8ee',(.10+.35*u)*(.75+.25*Math.sin(t*2+v*30))*(1-ss(.6,.95,hope)))}
 if(nt>0){disc(250,400,210,'#4a5a7c',.35*nt);disc(250,400,140,'#5b6c90',.4*nt);disc(250,400,76+2*Math.sin(t*1.5),'#9fadc8',.6*nt)}
 // the sun comes up behind home
 const su=ss(.3,1,hope);if(su>0)[380,297,214,131].forEach((r,i)=>disc(mx-10,mix(1330,930,su),r*(1+.012*Math.sin(t*2-i)),['#dcb088','#e8c296','#f3d6ab','#fbe9c8'][i],mix(.25,1,su)));
 tri(mx+560,1290,560,270,C('t',2),C('t',3));tri(mx,1290,980,1290-my-16,C('t',0),C('t',1));tri(mx-440,1290,640,350,C('t',2),C('t',3));
 // home
 const k=1.05+.35*near;glow(mx,my,(150+10*Math.sin(t*2.3))*k,'255,180,94',.62);g.fillStyle='#0d1220';g.beginPath();g.moveTo(mx-15*k,my+20*k);g.lineTo(mx-15*k,my-6*k);g.lineTo(mx,my-22*k);g.lineTo(mx+15*k,my-6*k);g.lineTo(mx+15*k,my+20*k);g.fill();
 // hills
 const hill=(y0,am,wl,sd,d,i)=>{const s=c.x*z*d,Y=x=>y0+am*Math.sin((x+s)/wl+sd);g.fillStyle=lin(0,y0-am,0,y0+520,[[0,C('h',i)],[1,C('h',i+1)]]);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=12)g.lineTo(x,Y(x));g.lineTo(W,H);g.fill();return[Y,s]};
 const[Y1,s1]=hill(1222-zo,32,250,.5,.07,0);g.strokeStyle=C('b');g.lineCap='round';for(let i=Math.floor(s1/430)-1;i<(s1+W)/430+1;i++){const r=rng(i*91+2003);r();const x=i*430+r()*250-s1,q=.5+.45*r(),y=Y1(x)+4,w=Math.sin(t*1.8+i)*4;g.lineWidth=9*q;g.beginPath();g.moveTo(x,y);g.lineTo(x+w*.4,y-150*q);g.moveTo(x,y-80*q);g.lineTo(x-34*q+w,y-124*q);g.moveTo(x,y-100*q);g.lineTo(x+30*q+w,y-146*q);g.moveTo(x,y-124*q);g.lineTo(x-20*q+w,y-160*q);g.stroke()}
 hill(1362-zo*.6,36,310,2.3,.22,2);
 // the snow he walks on
 const S=at(c);g.fillStyle=lin(0,GP-30,0,H+60,[[0,C('h',4)],[1,C('h',5)]]);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+12;x+=12)g.lineTo(x,GP-gy(c.x+(x-W/2)/z)*z);g.lineTo(W+12,H);g.fill();
 g.strokeStyle='#dfe7f7';g.globalAlpha=.16;g.lineWidth=.016*z;g.beginPath();for(let x=0;x<=W+12;x+=12)g.lineTo(x,GP-gy(c.x+(x-W/2)/z)*z+.01*z);g.stroke();g.globalAlpha=1;
 for(let i=Math.floor((c.x-4)/.9);i<(c.x+4)/.9;i++){const r=rng(i*17+997);r();const[X,Y]=S(i*.9+r()*.7,0);g.fillStyle=`rgba(16,22,38,${.10+.08*r()})`;g.beginPath();g.ellipse(X,Y+(.30+1.0*r())*z,(.12+.2*r())*z,.018*z,0,0,T2);g.fill()}}
// the light of his heart: far from it the world is nearly without colour. r = how far it reaches, in pixels. Afterwards the window shines again: it is never out
function light(x,y,r,c,{hope=0,near=0}={}){const e=1-ss(.8,1,hope)*.45,f=(m,st)=>{g.globalCompositeOperation=m;const q=g.createRadialGradient(x,y,r*.10,x,y,Math.max(2,r));st.forEach(([o,s])=>q.addColorStop(o,s));g.fillStyle=q;g.fillRect(0,0,W,H)};g.save();f('saturation',[[0,'rgba(120,120,120,0)'],[.55,`rgba(120,120,120,${.06*e})`],[.8,`rgba(120,120,120,${.42*e})`],[1,`rgba(120,120,120,${.62*e})`]]);const m=(a,b,d,k)=>`rgb(${[a,b,d].map(v=>Math.round(mix(255,v,k*e))).join()})`;f('multiply',[[0,'#fff'],[.5,m(118,121,150,.10)],[.8,m(118,121,150,.68)],[1,m(118,121,150,1)]]);g.restore();
 const[mx,my]=homeAt(c,near),k=1.05+.35*near;glow(mx,my,90*k,'255,180,94',.5,'screen');g.fillStyle='#ffc777';g.beginPath();g.roundRect(mx-6*k,my-5*k,12*k,14*k,2);g.fill()}
const wrap=(v,n)=>((v%n)+n)%n;
// storm: 0 = soft flakes, 1 = the storm, more = worse. front = 1: a few big ones close to the lens
function snow(t,c,storm,front=0){const n=front?26:130;g.lineCap='round';for(let i=0;i<n;i++){const[p,q,u,v]=D[(i+(front?140:0))%240],k=front?1.8+u:.45+.9*u,sp=mix(60,900,cl(storm))*k*(.8+.4*v)*Math.max(1,storm),X=wrap(p*1500-c.x*c.z*.25*k-sp*t*1.0,1500)-200,Y=wrap(q*2100+t*mix(70,400,cl(storm))*k,2100)-90,l=mix(0,48,cl(storm))*k*(front?1.6:1);if(storm<.18){disc(X+12*Math.sin(t+v*9),Y,(1.4+2.4*v)*(front?1.7:1),'#dfe6f4',.5*(.3+.7*u)*(front?.5:1));continue}g.strokeStyle='#c9d4ea';g.globalAlpha=(front?.16:.42)*(.3+.7*v)*cl(.45+storm*.6);g.lineWidth=(1.2+1.9*k);g.beginPath();g.moveTo(X,Y);g.lineTo(X-l,Y+l*.42);g.stroke()}g.globalAlpha=1}
const vignette=(a=.5)=>{const q=g.createRadialGradient(W/2,H*.52,H*.40,W/2,H*.52,H*.68);q.addColorStop(0,'rgba(4,5,12,0)');q.addColorStop(1,`rgba(4,5,12,${a})`);g.fillStyle=q;g.fillRect(0,0,W,H)};
// one quiet line (rule M21); the page must load the font: fonts/montserrat-latin-500-normal.woff2 as "Quiet"
const text=(s,a,y=400,size=42)=>{if(a<=0||globalThis.BARE)return;g.save();g.globalAlpha=a*.92;g.font=`500 ${size}px Quiet`;g.textAlign='center';g.letterSpacing='1.5px';g.shadowColor='rgba(20,26,44,.55)';g.shadowBlur=14;g.fillStyle='#fdf1dc';g.fillText(s,W/2,y+8*(1-a));g.restore()};
// ---- wool. All points in pixels
const curve=a=>{const p=new Path2D();p.moveTo(...a[0]);for(let i=0;i<a.length-1;i++){const o=a[Math.max(0,i-1)],q=a[i],r=a[i+1],s=a[Math.min(a.length-1,i+2)];p.bezierCurveTo(q[0]+(r[0]-o[0])/6,q[1]+(r[1]-o[1])/6,r[0]-(s[0]-q[0])/6,r[1]-(s[1]-q[1])/6,r[0],r[1])}return p};
const line=(p,c,w,a=1,cap='round')=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.stroke(p);g.globalAlpha=1};
// the thread: thin and warm. crimp = pixels of the small waves wool keeps after it was knitted (0 = pulled tight)
function thread(a,w=5,o=1,crimp=0,run=0){if(o<=0||a.length<2)return;let q=a;if(crimp>.3){q=[];let s=0;for(let i=0;i<a.length-1;i++){const[p,r]=[a[i],a[i+1]],L=Math.hypot(r[0]-p[0],r[1]-p[1])||1,n=Math.max(1,Math.round(L/9));for(let j=0;j<n;j++){const u=j/n,k=Math.sin((s+L*u-run)*.33)*crimp;q.push([mix(p[0],r[0],u)-(r[1]-p[1])/L*k,mix(p[1],r[1],u)+(r[0]-p[0])/L*k])}s+=L}q.push(a[a.length-1])}const p=curve(q);line(p,'#ff9d4d',w*3.8,.20*o);line(p,'#ff8a4a',w,o);line(p,'#ffd2a0',w*.35,.8*o)}
// the scarf: knitted rows that can be taken away one by one. off = pixels by which the rows are shifted (keep it fixed to the neck: 0)
function knit(a,w,fringe=0,off=0){if(a.length<2)return;const p=curve(a),e=a[a.length-1],f=a[a.length-2],l=Math.hypot(e[0]-f[0],e[1]-f[1])||1,ux=(e[0]-f[0])/l,uy=(e[1]-f[1])/l,R=w*.26;if(fringe)for(const[c,k]of[['#0b1126',4],['#e06a30',0]])for(let i=-2;i<=2;i++){const o=i*w*.2,x=e[0]-uy*o,y=e[1]+ux*o,q=new Path2D();q.moveTo(x,y);q.lineTo(x+ux*w*.5*fringe,y+uy*w*.5*fringe+(i%2)*3);line(q,c,w*.17+k)}
 line(p,'#0b1126',w+7,1,'butt');line(p,'#f0763a',w,1,'butt');g.setLineDash([R*.42,R*.58]);g.lineDashOffset=-off;line(p,'#c9552a',w*.94,1,'butt');g.setLineDash([R*.18,R*.82]);g.lineDashOffset=-off-R*.5;line(p,'#ffab75',w*.94,.75,'butt');g.setLineDash([]);line(p,'#c9552a',w*.07,1,'butt')}
return{at,world,light,snow,vignette,text,thread,knit,glow,disc,lin,curve,line,tri,homeAt,D,wrap}}
// The long scarf as one pulled rope, worked out once. pose(t); n pieces of l metres; wind(t) 0..1; len(t) = how much of it is left; hold(t) = a point that holds its end, or null
export function rope(pose,END,{n=28,l=.086,wind,len,hold,ground=gy}){const out=[],sub=8;let p,o;const an=t=>{const B=pose(t),L=B.lean,U=1/230;return[B.x+B.dir*(Math.sin(L)*124*U-Math.cos(L)*.055),B.y+Math.cos(L)*124*U+Math.sin(L)*.055,B]};
 for(let i=-60;i<=END*30;i++)for(let j=0;j<sub;j++){const T=(i+j/sub)/30,t=Math.max(0,T),h=1/30/sub,[ax,ay]=an(t),w=wind(t),a=[ax+(T<0?1.25*T:0),ay];if(!p){p=[...Array(n)].map((_,c)=>[a[0]-c*l,a[1]]);o=p.map(q=>[...q])}
  for(let c=1;c<n;c++){const dx=p[c][0]-o[c][0],dy=p[c][1]-o[c][1];o[c]=[...p[c]];const s=c/n;p[c][0]+=dx*.965+(-15*w+4*w*Math.sin(T*3.1))*h*h;p[c][1]+=dy*.965+(-8+w*(6.6+78*Math.sin(T*8.5-c*.62)*(.25+.75*s)))*h*h}
  const H=hold(t),e=Math.max(1,Math.min(n-1,Math.round(len(t)/l)));p[0]=a;
  for(let k=0;k<22;k++){if(H){const q=H[2]??1;p[e][0]=mix(p[e][0],H[0],q);p[e][1]=mix(p[e][1],H[1],q)}for(let c=1;c<n;c++){const dx=p[c][0]-p[c-1][0],dy=p[c][1]-p[c-1][1],d=Math.hypot(dx,dy)||1e-6,q=(d-l)/d;if(c===1){p[c][0]-=dx*q;p[c][1]-=dy*q}else{p[c][0]-=dx*q/2;p[c][1]-=dy*q/2;p[c-1][0]+=dx*q/2;p[c-1][1]+=dy*q/2}}}
  for(let c=1;c<n;c++)p[c][1]=Math.max(p[c][1],ground(p[c][0])+.035);
  if(j===sub-1&&i>=0)out.push(p.map(q=>[...q]))}
 return t=>{const x=Math.min(out.length-1.001,t*30),i=x|0,f=x-i,L=Math.min(len(t)/l,n-1.001),R=out[i].map((q,k)=>[mix(q[0],out[i+1][k][0],f),mix(q[1],out[i+1][k][1],f)]),e=L|0,r=R.slice(0,e+1);if(L-e>.05)r.push([mix(R[e][0],R[e+1][0],L-e),mix(R[e][1],R[e+1][1],L-e)]);return r}}

// The stage: draws one shape at a time with a dark fill, his light on it and an outline lit by his heart (style D), and lets things break into pieces.
// const {lay,ob,S,ctx,piece,drawP,shard,R,smoke,label} = stage(g, seed)
import * as F from './world.js';import {cl,mix,hand,U} from './people.js';
const {W,H}=F,GY=H*F.GY,T2=Math.PI*2;
export const lerpR=(r,x)=>{const i=Math.min(r.length-1.001,x),a=i|0,f=i-a;return r[a].map((p,k)=>[mix(p[0],r[a+1][k][0],f),mix(p[1],r[a+1][k][1],f)])};
export const hx2=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),cl(k))).toString(16).padStart(2,'0')).join('');
export const path=f=>{const p=new Path2D();f(p);return p},poly=a=>path(q=>{a.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath()}),box=(x,y,w,h)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),rbox=(x,y,w,h,r)=>path(q=>q.roundRect(x,y,w,h,r));
// the colours of the world, from far to near; LT = steel
export const F0='#080b13',F1='#0a0e18',RD='#0d121d',OB='#161e31',OB2='#212c47',LT='#9aa6c4';
export function stage(g,seed=77){
const ctx={};                                                                // the light as seen from the layer being drawn
// choose a layer: d = depth (1 = the road, less = further away), hx,hy = his heart on screen, gl = its strength, env = light far from him
function lay(c,d,hx,hy,gl,env){const zf=d===1?c.z:c.z*(.42+.4*d)+60*(1-d),ox=W/2-c.x*d*zf,oy=GY+(c.y*(d===1?1:.35+.4*d))*zf;const m=q=>g.setTransform(zf,0,0,-zf,q?q[0]*zf+ox:ox,q?oy-q[1]*zf:oy),lx=(hx-ox)/zf,ly=(oy-hy)/zf,G=(x,y,r)=>g.createRadialGradient(x,y,0,x,y,r);
 const R=Math.max(.05,Math.min(1.35,gl)),k=300/zf,ln=(x,y)=>{const q=G(x,y,3.4*k*(.55+.55*R));q.addColorStop(0,hx2('#1a2338','#ffd08a',R));q.addColorStop(.24,hx2('#1a2338','#ff9d4d',R));q.addColorStop(.5,hx2('#18223a','#8d86c8',R*.9));q.addColorStop(.78,hx2('#16203a','#5f8fe0',env));q.addColorStop(1,hx2('#101829','#3a5c98',env));return q},wm=(x,y)=>{const q=G(x,y,2.3*k);q.addColorStop(0,`rgba(255,160,75,${.52*R})`);q.addColorStop(.4,`rgba(255,145,60,${.22*R})`);q.addColorStop(1,'rgba(255,140,50,0)');return q};
 Object.assign(ctx,{zf,ox,oy,m,lx,ly,ln,wm,al:1,w:3.4/zf,base:ln(lx,ly),warm:wm(lx,ly)});m()}
// one shape: dark fill, his light on it, a lit outline. at = [x, y, turn]
function ob(q,fill,{at,al=1,w=1,line=1,nofill=0}={}){g.save();let L=ctx.base,M=ctx.warm;if(at){g.translate(at[0],at[1]);if(at[2])g.rotate(at[2]);const dx=ctx.lx-at[0],dy=ctx.ly-at[1],c=Math.cos(-(at[2]||0)),s=Math.sin(-(at[2]||0)),x=dx*c-dy*s,y=dx*s+dy*c;L=ctx.ln(x,y);M=ctx.wm(x,y)}g.globalAlpha=al;if(!nofill){g.fillStyle=fill;g.fill(q,'evenodd');if(M){g.fillStyle=M;g.fill(q,'evenodd')}}if(line){g.lineWidth=ctx.w*w;g.lineJoin=g.lineCap='round';g.strokeStyle=L;g.globalAlpha=al*line*ctx.al;g.stroke(q)}g.restore()}
// metres to pixels
const S=(x,y)=>[ctx.ox+x*ctx.zf,ctx.oy-y*ctx.zf];
// ---- things that fly apart and then lie on the road
// piece(shape, colour, x, y, start, speed x, speed y, spin, {floor, land: resting turn, life, front, r, line, al})
const PC=[],R=F.rng(seed),piece=(q,fill,x,y,t0,vx,vy,w,o={})=>{const G=o.g??9.8,fl=o.floor===undefined?0:o.floor,tl=fl===null?99:(vy+Math.sqrt(Math.max(0,vy*vy+2*G*(y-fl))))/G;PC.push({q,fill,x,y,t0,vx,vy,w,G,tl,r:o.r||0,life:o.life||99,front:o.front,land:o.land,line:o.line??1,al:o.al||1})};
const drawP=(t,front)=>{for(const p of PC){const q=t-p.t0;if(q<0||q>p.life||!!p.front!==front)continue;const k=Math.min(q,p.tl),s=q>p.tl?(1-Math.exp(-(q-p.tl)*7))*p.vx*.07:0,x=p.x+p.vx*k+s,y=p.y+p.vy*k-.5*p.G*k*k;if(Math.abs(S(x,y)[0]-W/2)>1100)continue;ob(p.q,p.fill,{at:[x,y,p.r+(p.land!==undefined&&q>p.tl?p.land-p.r:p.w*k)],al:p.al*(p.life<99?1-(q/p.life)**3:1),line:p.line})}};
const shard=(r)=>{const n=3+(R()*2|0);return poly([...Array(n)].map((_,i)=>{const a=i/n*T2+R()*.8,k=r*(.55+R()*.6);return[Math.cos(a)*k,Math.sin(a)*k]}))};
const smoke=(x,y,r,a,col='150,170,215')=>{const[p,q]=S(x,y);F.light(g,p,q,r*ctx.zf,a,col,'lighter')};
// a small word over a thing; window.BARE = true hides them all (the "clear without its label?" test)
const label=(s,x,y,a,col='#c6d2ee',size=38)=>{if(a<.01||globalThis.BARE)return;const p=S(x,y);g.save();g.globalAlpha=a;F.label(g,s,p[0],p[1],col,size);g.restore()};
// an arm and its hand drawn once more ON TOP of what they hold, in the character's own look. P = a pose from full(); from = 1: from the shoulder; dark = 1: only a warm edge, for the black; grip = direction of the fingers; only = 1: the hand without the arm
const PALA={hero:['#7db0ff','#4b68a8','#3f6fd0','#293f74'],shade:['#565e76','#565e76','#3d4458','#3d4458']},D=Math.PI/180;
function armTop(P,w,{sc=1,from=0,dark=0,al=1,grip=null,only=0}={}){const Q=P.raw,i=w==='n'?4:6,A0=Q[i]*D,A1=A0+Q[i+1]*D,h=hand(Q,w),u=p=>[P.X+P.dir*p[0]*sc,P.Y+p[1]*sc],el=[h[0]-Math.sin(A1)*60*U,h[1]+Math.cos(A1)*60*U],sh=[el[0]-Math.sin(A0)*58*U,el[1]+Math.cos(A0)*58*U],c=PALA[P.col||'hero'],me=(P.col||'hero')==='hero',k=me?1-cl(P.glow):0,col=dark?'#1b2a4c':hx2(c[w==='n'?0:2],c[w==='n'?1:3],k),ink=dark?'#c98a4e':'#0b1126',bw=dark?2:3.4,L=(p,q,r)=>{g.beginPath();g.moveTo(...u(p));g.lineTo(...u(q));g.lineWidth=r*2*U*sc;g.stroke()};
 g.save();g.globalAlpha=al;g.lineCap='round';for(const[s,o]of[[ink,bw],[col,0]]){g.strokeStyle=g.fillStyle=s;if(from)L(sh,el,14.5+o);if(!only)L(el,h,12.6+o);g.beginPath();g.arc(...u(h),(15+o)*U*sc,0,T2);g.fill()}
 if(grip!==null){g.strokeStyle=ink;g.lineWidth=2.2*U*sc;const p=u(h);for(const q of[-.55,0,.55]){const b=grip+q;g.beginPath();g.moveTo(p[0]+Math.cos(b)*6*U*sc,p[1]+Math.sin(b)*6*U*sc);g.lineTo(p[0]+Math.cos(b)*14.5*U*sc,p[1]+Math.sin(b)*14.5*U*sc);g.stroke()}}g.restore()}
return{ctx,lay,ob,S,PC,R,piece,drawP,shard,smoke,label,armTop}}

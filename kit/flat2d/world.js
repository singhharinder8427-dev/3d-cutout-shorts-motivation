// A full 2D world on a canvas: layers at different depths, warm light from his heart on everything, bold flat shapes. Metres in, pixels out.
export const W=1080,H=1920,GY=.655;
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
export const layer=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')};
export const px=(c,x,y,d=1)=>[W/2+(x-c.x)*c.z*d,H*GY-(y-(c.y-.98))*c.z*(d>1?1:d===1?1:.5+.5*d)];
export function light(g,x,y,r,a=1,col='255,150,62',mode='source-atop'){g.save();g.globalCompositeOperation=mode;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(.35,`rgba(${col},${a*.42})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()}
export function sky(g){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#05070c');q.addColorStop(.5,'#111827');q.addColorStop(.62,'#0c111c');q.addColorStop(1,'#030407');g.fillStyle=q;g.fillRect(0,0,W,H)}
// far shapes: columns, beams, cog wheels, hardly lighter than the dark
export function far(g,c,d,col,seed,step,k=1){const r=rng(seed),x0=Math.floor((c.x*d-6)/step);for(let i=-3;i<26;i++){const j=i,q=rng(seed+j*77+999),X=j*step+q()*step*.5,w=(.5+q()*.9)*k,x=W/2+(X-c.x*d)*300*k,ty=q();g.fillStyle=col;if(x<-900||x>W+900)continue;const base=H*GY+40;
 if(ty<.6){g.fillRect(x,-10,w*230,base+400);g.fillRect(x-18,base-560*q()-300,w*230+36,26)}else{const R=(150+q()*170)*k,cy=base-420-q()*700;g.beginPath();for(let n=0;n<48;n++){const a=n/48*6.283,rr=R*(n%4<2?1:.86);g.lineTo(x+Math.cos(a)*rr,cy+Math.sin(a)*rr)}g.closePath();g.arc(x,cy,R*.42,0,7,true);g.fill('evenodd');g.fillRect(x-14,-10,28,cy)}}}
export function beam(g,x,w,a){g.save();g.globalCompositeOperation='lighter';g.filter='blur(26px)';const q=g.createLinearGradient(0,0,0,H*GY);q.addColorStop(0,`rgba(140,170,235,${a})`);q.addColorStop(1,'rgba(140,170,235,0)');g.fillStyle=q;g.beginPath();g.moveTo(x-w*.18,-30);g.lineTo(x+w*.18,-30);g.lineTo(x+w,H*GY);g.lineTo(x-w,H*GY);g.fill();g.restore()}
// the way he runs on: a bright thin edge, plates, and darkness below
export function ground(g,c){const y=px(c,0,0)[1],s=1.6;g.fillStyle='#232a3a';g.fillRect(0,y,W,H-y);const q=g.createLinearGradient(0,y,0,y+c.z*1.5);q.addColorStop(0,'rgba(8,10,16,0)');q.addColorStop(.12,'rgba(8,10,16,.35)');q.addColorStop(1,'rgba(3,4,7,1)');g.fillStyle=q;g.fillRect(0,y,W,H-y);
 for(let i=Math.floor(c.x/s)-3;i<c.x/s+4;i++){const x=px(c,i*s,0)[0];g.fillStyle='#0a0d14';g.fillRect(x-3,y,6,c.z*1.1);g.fillStyle='#39425a';for(const k of[.14,s-.14]){g.beginPath();g.arc(x+k*c.z,y+.17*c.z,.028*c.z,0,7);g.fill()}}g.fillStyle='#6b7898';g.fillRect(0,y,W,5)}
// black shapes that rush past the lens
export function near(g,c,d,seed){g.save();g.filter='blur(16px)';g.fillStyle='#020306';for(let i=-1;i<12;i++){const q=rng(seed+i*131+7),X=i*5.2+q()*2.6,x=W/2+(X-c.x*d)*330,w=70+q()*150;if(x<-400||x>W+400)continue;g.fillRect(x,H*.90,w*3.4,H);g.beginPath();g.arc(x+w*1.6,H*.93,w*.9,0,7);g.fill();if(q()<.4)g.fillRect(x+w,H*.80,w*.28,H)}g.restore()}
export function label(g,t,x,y,col='#fff',size=30){g.save();g.font=`700 ${size}px Arial`;g.letterSpacing='5px';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=14;g.fillStyle=col;g.fillText(t,x+2,y);g.fillText(t,x+2,y);g.restore()}
export function vignette(g){const v=g.createRadialGradient(W/2,H*.47,H*.24,W/2,H*.47,H*.66);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.8)');g.fillStyle=v;g.fillRect(0,0,W,H)}
export {rng};

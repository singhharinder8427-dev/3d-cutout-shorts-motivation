// Flat Glow Heart with a scarf, far limbs one shade darker. node flat.mjs -> out/flat.jpg (still pictures)
// hero(phase, look) draws one moment of a run (0..1), so the same code can animate later.
import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const D=Math.PI/180,N=x=>x.toFixed(1);
const cyc=(K,p)=>{p=((p%1)+1)%1*K.length;const i=p|0,f=p-i,g=j=>K[(i+j+K.length)%K.length];return .5*(2*g(0)+(g(1)-g(-1))*f+(2*g(-1)-5*g(0)+4*g(1)-g(2))*f*f+(3*g(0)-g(-1)-3*g(1)+g(2))*f*f*f)};
const HIP=[34,22,0,-26,-34,-8,34,50],KNEE=[14,40,30,12,58,108,104,56],LIFT=[2,0,0,3,14,0,0,3];
// a limb: circles joined by straight sides, thick to thin
const seg=(a,b,r,q)=>{const t=Math.atan2(b[1]-a[1],b[0]-a[0]),d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.acos(Math.max(-1,Math.min(1,(r-q)/d))),P=(c,R,s)=>[c[0]+R*Math.cos(t+s*k),c[1]+R*Math.sin(t+s*k)];const A=P(a,r,1),B=P(b,q,1),C=P(b,q,-1),E=P(a,r,-1);return`M${A.map(N)}L${B.map(N)}A${q} ${q} 0 0 0 ${C.map(N)}L${E.map(N)}A${r} ${r} 0 ${r>q?1:0} 0 ${A.map(N)}Z`};
const part=(ds,fill,ink)=>`<g stroke="${ink}" stroke-width="7" stroke-linejoin="round" fill="${ink}">${ds.map(d=>`<path d="${d}"/>`).join('')}</g><g fill="${fill}">${ds.map(d=>`<path d="${d}"/>`).join('')}</g>`;
export function hero(p,c,glow=1){
 const lean=15*D,hip=[0,0],T=122,up=(h,s=0)=>[Math.sin(lean)*h+Math.cos(lean)*s,-Math.cos(lean)*h+Math.sin(lean)*s],go=(a,ang,l)=>[a[0]+Math.sin(ang)*l,a[1]+Math.cos(ang)*l];
 const leg=(q)=>{const h=cyc(HIP,q)*D,k=cyc(KNEE,q)*D,a=go(hip,h,84),b=go(a,h-k,84),t=h-k+(78-22*Math.max(0,Math.sin((q-.3)*6.28)))*D,f=go(b,t,30);return{ds:[seg(hip,a,23,17.5),seg(a,b,17.5,12.5),seg(b,f,12.5,9.5)],low:Math.max(b[1]+12.5,f[1]+9.5)}};
 const arm=(q,sho)=>{const s=(-58*Math.cos(q*6.283)-6)*D,e=(88+16*Math.cos(q*6.283+3.1))*D,a=go(sho,s,58),b=go(a,s+e,52);return[seg(sho,a,15.5,13.5),seg(a,b,13.5,11.5),seg(b,go(b,s+e,8),15.5,15)]};
 const L=leg(p),F=leg(p+.5),low=Math.max(L.low,F.low),lift=cyc(LIFT.map((x,i)=>Math.max(x,LIFT[(i+4)%8])),p),hd=up(T+62,9),nk=up(T+8,2),ht=up(T-36,17),sn=up(T-15,-13),sf=up(T-15,13);
 const w=q=>Math.sin(p*12.566+q),tail=(o,l,wd)=>{const a=[nk[0]-16,nk[1]+o],P=[0,1,2,3].map(i=>[a[0]-i*l/3,a[1]-i*5+w(i*1.7+o)*(3+i*4)]);const top=P.map((q,i)=>[q[0],q[1]-wd*(.55+i*.17)]),bot=P.map((q,i)=>[q[0]+(i==3?-5:0),q[1]+wd*(.55+i*.17)]).reverse(),cu=Q=>`C${N(Q[0][0]-l/6)} ${N(Q[0][1])} ${N(Q[1][0]+l/6)} ${N(Q[1][1])} ${N(Q[1][0])} ${N(Q[1][1])} S${N(Q[2][0]+l/6)} ${N(Q[2][1])} ${N(Q[2][0])} ${N(Q[2][1])} S${N(Q[3][0]+l/8)} ${N(Q[3][1])} ${N(Q[3][0])} ${N(Q[3][1])}`,cb=Q=>`L${N(Q[0][0])} ${N(Q[0][1])} C${N(Q[0][0]+l/6)} ${N(Q[0][1])} ${N(Q[1][0]-l/6)} ${N(Q[1][1])} ${N(Q[1][0])} ${N(Q[1][1])} S${N(Q[2][0]-l/6)} ${N(Q[2][1])} ${N(Q[2][0])} ${N(Q[2][1])} S${N(Q[3][0]-l/8)} ${N(Q[3][1])} ${N(Q[3][0])} ${N(Q[3][1])}Z`;return`M${N(top[0][0])} ${N(top[0][1])}${cu(top)}${cb(bot)}`};
 const a=lean/D,heart='M0 13C-20 -1 -15 -15 -7 -14C-3 -14 0 -10 0 -8C0 -10 3 -14 7 -14C15 -15 20 -1 0 13Z';
 return`<g transform="translate(0 ${N(-low-lift)})">
 ${part(F.ds,c.far,c.ink)}${part(arm(p+.5,sf),c.far,c.ink)}
 ${part([tail(5,88,10)],c.scarf2,c.ink)}
 ${part([seg(up(2),up(T-28),24,34),seg(up(T-28),up(T-10),34,24),seg(up(T-10),nk,13,12),...L.ds],c.near,c.ink)}
 <circle cx="${N(ht[0])}" cy="${N(ht[1])}" r="${62*glow}" fill="url(#g)"/><path d="${heart}" fill="${c.heart}" transform="translate(${N(ht[0])} ${N(ht[1])}) rotate(${a}) scale(${1.2*glow})"/>
 <circle cx="${N(hd[0])}" cy="${N(hd[1])}" r="44" fill="${c.near}" stroke="${c.ink}" stroke-width="3.5"/>
 <g transform="translate(${N(hd[0])} ${N(hd[1])}) rotate(${a*.35})" fill="${c.eye}"><ellipse cx="13" cy="-3" rx="5.4" ry="8.5"/><ellipse cx="32" cy="-3" rx="4.6" ry="8.2"/><path d="M12 15Q23 22 33 14" fill="none" stroke="${c.eye}" stroke-width="3.4" stroke-linecap="round"/></g>
 ${part([tail(-3,112,11)],c.scarf,c.ink)}${part([seg([nk[0]-19,nk[1]-1],[nk[0]+18,nk[1]+7],12.5,12.5)],c.scarf,c.ink)}
 ${part(arm(p,sn),c.near,c.ink)}</g>`}
export const looks={
 navy:{near:'#33406e',far:'#1f2849',ink:'#121830',scarf:'#ff7a3d',scarf2:'#c9532a',heart:'#ffd36b',eye:'#ffffff',bg:'#9db9c9',ground:'#7f9fb2'},
 white:{near:'#f7f5ef',far:'#a3a8b8',ink:'#141a2e',scarf:'#ff7a3d',scarf2:'#c9532a',heart:'#ff8a2b',eye:'#1b2340',bg:'#1f2b4d',ground:'#17203b'},
 blue:{near:'#6fa3ff',far:'#3a5fae',ink:'#0f1630',scarf:'#ff7a3d',scarf2:'#c9532a',heart:'#ffe08a',eye:'#ffffff',bg:'#1f2b4d',ground:'#17203b'}};
const defs='<defs><radialGradient id="g"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset=".45" stop-color="#ff9a3c" stop-opacity=".32"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs>';
const big=(k,l)=>{const c=looks[k];return`<div><svg viewBox="0 0 700 760" style="display:block;border-radius:22px;background:${c.bg}">${defs}<path d="M0 690L700 560V760H0Z" fill="${c.ground}"/><g transform="translate(350 625) rotate(-10.5) scale(1.42)">${hero(.86,c)}</g></svg><p>${l}</p></div>`};
const strip=k=>{const c=looks[k];return`<svg viewBox="0 0 2160 430" style="display:block;border-radius:22px;background:${c.bg}">${defs}<rect y="372" width="2160" height="58" fill="${c.ground}"/>${[0,1,2,3,4,5,6,7].map(i=>`<g transform="translate(${165+i*262} 374) scale(.86)">${hero(i/8,c)}</g>`).join('')}</svg>`};
if(import.meta.filename===process.argv[1]){const {chromium}=createRequire('/')('playwright'),out=path.join(import.meta.dirname,'out');fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:2240,height:1500}});
 await p.setContent(`<style>body{margin:0;background:#f4f1ea;font:900 40px Arial;color:#1c1a1e}p{margin:14px 6px 22px}</style><main style="padding:28px"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:28px">${big('navy','1  NAVY')}${big('white','2  WHITE')}${big('blue','3  BRIGHT BLUE')}</div>${strip('white')}<p style="margin-bottom:0">ONE FULL RUN, STEP BY STEP</p></main>`);await p.locator('main').screenshot({path:out+'/flat.jpg',quality:90});await b.close()}

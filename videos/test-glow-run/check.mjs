import * as M from './motion.js';let bad=[],mx=0,slip=0,clear=9,reach=0,last={};
for(let i=0;i<=M.DUR*240;i++){const t=i/240,P=M.pose(t);for(const k of['N','F']){const f=P[k];reach=Math.max(reach,Math.hypot(f.x-P.x,f.y-P.y)/(M.TH+M.SH));const toe=[f.x+Math.cos(f.a)*M.FOOT,f.y+Math.sin(f.a)*M.FOOT];
 for(const[q,r]of[[[f.x,f.y],.054],[toe,.041]]){const n=Math.floor(q[0]/M.RUN),g=q[1]-r-n*M.RISE;if(g<clear){clear=g;last.c=[t,k,g,f.down]}}
 if(f.down){const o=last[k];if(o&&o.down&&o.n===f.n)slip=Math.max(slip,Math.hypot(toe[0]-o.toe[0],toe[1]-o.toe[1]));last[k]={down:1,n:f.n,toe}}else last[k]=null}
 if(i){mx=Math.max(mx,Math.abs(P.y-last.y)*240)}last.y=P.y}
const C=[...Array(M.NF)].map((_,i)=>M.camera(i/30)),dy=C.slice(1).map((c,i)=>c.ty-C[i].ty);
console.log({toeSlip_mm:(slip*1000).toFixed(2),lowestFoot_cm:(clear*100).toFixed(1),where:last.c,legReach:reach.toFixed(3),hipSpeed:mx.toFixed(2),cameraDown:dy.filter(d=>d<-1e-4).length,startU:M.steps(0).toFixed(2),stopU:M.steps(4).toFixed(2),endU:M.steps(6).toFixed(2)});
for(const t of[4])console.log(['N','F'].map(k=>M.pose(t)[k]));

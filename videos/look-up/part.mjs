// only some frames drawn anew after a small repair: node part.mjs 572-770 950-1517, then the film is put together again
import {shoot} from '../../kit/flat2d/film.mjs';import * as M from './motion.js';import fs from 'fs';import {execFileSync} from 'child_process';
const V=import.meta.dirname,L=[];for(const r of process.argv.slice(2)){const[a,b]=r.split("-").map(Number);for(let i=a;i<=Math.min(M.NF-1,b);i++)L.push(i)}await shoot(V,L,(i,d)=>fs.writeFileSync(`${V}/out/f/${String(i).padStart(4,'0')}.jpg`,d));
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','30','-i',V+'/out/f/%04d.jpg','-c:v','libx264','-crf',String(M.CRF),'-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',V+'/out/look-up.mp4']);console.log(L.length,'frames');

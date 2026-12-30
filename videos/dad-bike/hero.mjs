// the big sounds and the hits, for inspector/film_check.py -> hero.json
import * as M from './motion.js';import fs from 'fs';const F=t=>+M.film(t).toFixed(2),E=M.E,L=(name,a,d=.7)=>({name,from:+(F(a)-.05).toFixed(2),to:+(F(a)+d).toFixed(2)});
fs.writeFileSync(import.meta.dirname+'/hero.json',JSON.stringify({loud:[L('the third lamp, the whole band',E.lamp3),L('the crash',E.crash,.5),L('she rides alone',30.8,1),L('three steps alone',E.third),L('the end',47.4,1)],quiet:[],black:[],moments:[E.lamp1,E.lamp2,E.lamp3,E.meet,E.grab,E.crash,E.wait,E.go,E.hand,E.free,E.first,E.third].map(F)},null,1));

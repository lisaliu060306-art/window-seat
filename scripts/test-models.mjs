// Builds all the landmark models without a browser and reports any that fail.
import {ALL} from '../src/wild.js';import {Kit,reseed} from '../src/kit.js';import {readFileSync as R} from 'fs';
let bad=0,mx=[],tot=0;for(const [i,l] of R('src/places.txt','utf8').trim().split('\n').entries()){const a=l.split('|');const [t,q='']=a[3].split(':');const p={};if(q)for(const s of q.split(',')){const j=s.indexOf('=');const v=s.slice(j+1);p[s.slice(0,j)]=v!==''&&!isNaN(v)?+v:v}
reseed(i*977+3);const k=new Kit();const t0=performance.now();try{const r=ALL[t](k,p);if(!r||r.some(v=>!isFinite(v)))throw Error('ret '+r);const v=[...k.s,...k.g].reduce((n,g)=>{for(const x of g.attributes.position.array)if(!isFinite(x))throw Error('NaN');return n+g.attributes.position.count},0);k.done(null,1);mx.push([v,a[0],Math.round(performance.now()-t0)]);tot+=v;if(k.st.length)throw Error('stack')}catch(e){bad++;console.log(a[0],a[3],e.message.slice(0,120), e.stack.split('\n')[1])}}
mx.sort((a,b)=>b[0]-a[0]);console.log('bad',bad,'avg',tot/mx.length|0,mx.slice(0,12),mx.slice(-6));
process.exit(bad ? 1 : 0);
